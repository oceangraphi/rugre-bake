import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useLanguage } from "@/lib/language";
import { translations } from "@/lib/translations";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Mabasa — Rugre Bakery | Mabasa eHunhu hweChikafu neKushanda" },
      {
        name: "description",
        content:
          "Joina Rugre Bakery. Mabasa aripo ehunhu hwechikafu, kuchengetedza, kugadzira chingwa, supply chain nezvimwe. Nzvimbo dzakasiyana. Mari yemusika nehealthcare nemabenefiti.",
      },
      { property: "og:title", content: "Mabasa paRugre Bakery" },
      {
        property: "og:description",
        content:
          "Mabasa aripo ehunhu hwechikafu, kuchengetedza, nekushanda. Nzvimbo dzakasiyana. Mari yemusika nemabenefiti.",
      },
    ],
  }),
  component: CareersPage,
});

function CareersPage() {
  const { language } = useLanguage();
  const copy = translations[language].careers;
  const formRef = useRef<HTMLFormElement>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    role: "",
    location: "",
    coverLetter: "",
    cvFileName: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  const cvSchema = z.object({
    name: z.string().trim().min(1, copy.errName).max(100),
    email: z.string().trim().email(copy.errEmail).max(255),
    phone: z.string().trim().min(5, copy.errPhone).max(30),
    role: z.string().trim().min(1, copy.errRole).max(120),
    location: z.string().trim().min(1, copy.errLocation).max(120),
    coverLetter: z.string().trim().max(2000).optional().or(z.literal("")),
    cvFileName: z.string().trim().min(1, copy.errCv).max(255),
  });

  const scrollToForm = (role: string) => {
    setForm((f) => ({ ...f, role }));
    setTimeout(() => {
      document.getElementById("apply")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 50);
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = cvSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.issues.forEach((i) => {
        if (i.path[0]) fieldErrors[i.path[0] as string] = i.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      const res = await fetch("/api/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "careers",
          name: result.data.name,
          email: result.data.email,
          phone: result.data.phone,
          role: result.data.role,
          location: result.data.location,
          coverLetter: result.data.coverLetter,
        }),
      });
      if (!res.ok) {
        const text = await res.text().catch(() => copy.serverError);
        throw new Error(text || copy.serverError);
      }
      toast.success(copy.submitted);
      setForm({
        name: "",
        email: "",
        phone: "",
        role: "",
        location: "",
        coverLetter: "",
        cvFileName: "",
      });
    } catch (err) {
      toast.error(err instanceof Error ? err.message : copy.somethingWrong);
    } finally {
      setSubmitting(false);
    }
  };

  // English titles are the stable values submitted with the form; labels
  // display in the active language at the same index.
  const roleOptions = copy.groups.flatMap((g, gi) =>
    g.items.map((item, ri) => ({
      value: translations.en.careers.groups[gi].items[ri].title,
      label: item.title,
    })),
  );

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-foreground selection:text-background">
      <SiteHeader />

      {/* HERO */}
      <section className="px-6 pt-16 pb-20 md:pt-24 md:pb-32 border-b border-border">
        <div className="max-w-[1400px] mx-auto">
          <span className="inline-block font-mono text-[10px] uppercase tracking-[0.25em] border border-foreground/20 px-3 py-1.5 mb-10">
            {copy.badge}
          </span>
          <h1 className="font-display font-black text-[3.5rem] sm:text-[5rem] md:text-[7rem] lg:text-[9rem] leading-[0.82] tracking-[-0.06em]">
            {copy.heroA}
            <br />
            {copy.heroB}
            <br />
            <span className="italic font-light">{copy.heroC}</span>
          </h1>
          <div className="grid md:grid-cols-3 gap-8 mt-16 max-w-4xl">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground mb-2">
                {copy.statLocations}
              </p>
              <p className="font-display font-bold text-2xl">{copy.statLocationsValue}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground mb-2">
                {copy.statComp}
              </p>
              <p className="font-display font-bold text-2xl">{copy.statCompValue}</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground mb-2">
                {copy.statRoles}
              </p>
              <p className="font-display font-bold text-2xl">
                {copy.statRolesValue.replace("{n}", String(roleOptions.length))}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OPEN ROLES */}
      <section className="px-6 py-24 md:py-32 border-b border-border">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-16">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-4">
              {copy.rolesLabel}
            </p>
            <h2 className="font-display font-black text-5xl md:text-7xl tracking-[-0.05em] leading-[0.9]">
              {copy.rolesHeadingA}
              <br />
              {copy.rolesHeadingB}
            </h2>
          </div>

          {copy.groups.map((group, gi) => (
            <div key={group.group} className="mb-20">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground border-t border-foreground pt-6 mb-10">
                {group.group}
              </p>
              <div className="grid md:grid-cols-2 gap-x-10 gap-y-14">
                {group.items.map((role, i) => {
                  const enTitle = translations.en.careers.groups[gi].items[i].title;
                  return (
                    <article key={enTitle} className="space-y-5">
                      <div className="flex items-baseline justify-between gap-4">
                        <h3 className="font-display font-bold text-2xl md:text-3xl tracking-tight">
                          {role.title}
                        </h3>
                        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground whitespace-nowrap">
                          0{i + 1}
                        </span>
                      </div>
                      <p className="text-base text-foreground/80 max-w-[55ch]">{role.summary}</p>
                      <div className="grid sm:grid-cols-2 gap-4 text-xs">
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground mb-1">
                            {copy.locationLabel}
                          </p>
                          <p>{role.remote ? copy.locationRemote : copy.locationVarious}</p>
                        </div>
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground mb-1">
                            {copy.payLabel}
                          </p>
                          <p>{copy.payValue}</p>
                        </div>
                      </div>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground mb-2">
                          {copy.respLabel}
                        </p>
                        <ul className="space-y-1 text-sm text-foreground/80 list-disc pl-5">
                          {role.responsibilities.map((r) => (
                            <li key={r}>{r}</li>
                          ))}
                        </ul>
                      </div>
                      {role.skills && (
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground mb-2">
                            {enTitle.includes("Manager") ? copy.certsLabel : copy.skillsLabel}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {role.skills.map((s) => (
                              <span
                                key={s}
                                className="text-[11px] font-mono uppercase tracking-[0.18em] border border-foreground/20 px-2.5 py-1"
                              >
                                {s}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                      <button
                        onClick={() => scrollToForm(enTitle)}
                        className="inline-flex items-center gap-3 bg-foreground text-background px-6 py-3 text-[11px] font-bold uppercase tracking-[0.22em] hover:bg-foreground/85 transition-colors"
                      >
                        {copy.apply}
                      </button>
                    </article>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PACKS & BENEFITS */}
      <section className="px-6 py-24 md:py-32 bg-foreground text-background border-b border-border">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid md:grid-cols-12 gap-12 mb-16">
            <div className="md:col-span-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] opacity-60 mb-4">
                {copy.benefitsLabel}
              </p>
              <h2 className="font-display font-black text-5xl md:text-8xl tracking-[-0.05em] leading-[0.85]">
                {copy.benefitsHeadingA}
                <br />
                {copy.benefitsHeadingB}
                <br />
                <span className="italic font-light">{copy.benefitsHeadingC}</span>
              </h2>
            </div>
            <p className="md:col-span-5 md:pt-8 text-base opacity-70 max-w-md">
              {copy.benefitsBody}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-background/10">
            {copy.benefits.map((b) => (
              <div
                key={b.title}
                className="bg-foreground p-8 md:p-10 space-y-5 min-h-[220px] flex flex-col"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] opacity-50">
                  {b.tag}
                </span>
                <h3 className="font-display font-black text-2xl md:text-3xl tracking-tight">
                  {b.title}
                </h3>
                <p className="text-sm opacity-70 leading-relaxed mt-auto">{b.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APPLY FORM */}
      <section id="apply" className="px-6 py-24 md:py-32 border-b border-border">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-4">
              {copy.applyLabel}
            </p>
            <h2 className="font-display font-black text-5xl md:text-7xl tracking-[-0.05em] leading-[0.9]">
              {copy.applyHeadingA}
              <br />
              <span className="italic font-light">{copy.applyHeadingB}</span>
            </h2>
            <p className="text-sm text-muted-foreground mt-6 max-w-sm">{copy.applyBody}</p>
          </div>

          <form ref={formRef} onSubmit={onSubmit} className="lg:col-span-7 space-y-8" noValidate>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label
                  htmlFor="name"
                  className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground block mb-2"
                >
                  {copy.fullName}
                </label>
                <input
                  id="name"
                  type="text"
                  maxLength={100}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-transparent border-b border-foreground py-3 text-lg focus:outline-none focus:border-b-2"
                />
                {errors.name && <p className="text-xs text-destructive mt-2">{errors.name}</p>}
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground block mb-2"
                >
                  {copy.email}
                </label>
                <input
                  id="email"
                  type="email"
                  maxLength={255}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-transparent border-b border-foreground py-3 text-lg focus:outline-none focus:border-b-2"
                />
                {errors.email && <p className="text-xs text-destructive mt-2">{errors.email}</p>}
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label
                  htmlFor="phone"
                  className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground block mb-2"
                >
                  {copy.phone}
                </label>
                <input
                  id="phone"
                  type="tel"
                  maxLength={30}
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full bg-transparent border-b border-foreground py-3 text-lg focus:outline-none focus:border-b-2"
                />
                {errors.phone && <p className="text-xs text-destructive mt-2">{errors.phone}</p>}
              </div>
              <div>
                <label
                  htmlFor="location"
                  className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground block mb-2"
                >
                  {copy.prefLocation}
                </label>
                <select
                  id="location"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full bg-transparent border-b border-foreground py-3 text-lg focus:outline-none focus:border-b-2"
                >
                  <option value="">{copy.selectLocation}</option>
                  {copy.locations.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                  <option value="Remote">{copy.locationRemote}</option>
                </select>
                {errors.location && (
                  <p className="text-xs text-destructive mt-2">{errors.location}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="role"
                className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground block mb-2"
              >
                {copy.role}
              </label>
              <select
                id="role"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full bg-transparent border-b border-foreground py-3 text-lg focus:outline-none focus:border-b-2"
              >
                <option value="">{copy.selectRole}</option>
                {roleOptions.map((r) => (
                  <option key={r.value} value={r.value}>
                    {r.label}
                  </option>
                ))}
              </select>
              {errors.role && <p className="text-xs text-destructive mt-2">{errors.role}</p>}
            </div>

            <div>
              <label
                htmlFor="cv"
                className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground block mb-2"
              >
                {copy.cvLabel}
              </label>
              <input
                id="cv"
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(e) => setForm({ ...form, cvFileName: e.target.files?.[0]?.name || "" })}
                className="w-full bg-transparent border-b border-foreground py-3 text-sm file:mr-4 file:py-2 file:px-4 file:border file:border-foreground file:bg-transparent file:text-[10px] file:font-bold file:uppercase file:tracking-[0.2em] file:cursor-pointer hover:file:bg-foreground hover:file:text-background"
              />
              {form.cvFileName && (
                <p className="text-xs text-muted-foreground mt-2">
                  {copy.attached.replace("{x}", form.cvFileName)}
                </p>
              )}
              {errors.cvFileName && (
                <p className="text-xs text-destructive mt-2">{errors.cvFileName}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="cover"
                className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground block mb-2"
              >
                {copy.coverLetter}
              </label>
              <textarea
                id="cover"
                rows={5}
                maxLength={2000}
                value={form.coverLetter}
                onChange={(e) => setForm({ ...form, coverLetter: e.target.value })}
                className="w-full bg-transparent border-b border-foreground py-3 text-base focus:outline-none focus:border-b-2 resize-none"
              />
            </div>

            <p className="text-[11px] text-muted-foreground leading-relaxed">{copy.applyNote}</p>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-3 bg-foreground text-background px-10 py-5 text-[11px] font-bold uppercase tracking-[0.25em] hover:bg-foreground/85 transition-colors disabled:opacity-50"
            >
              {submitting ? copy.sending : copy.submit}
            </button>
          </form>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
