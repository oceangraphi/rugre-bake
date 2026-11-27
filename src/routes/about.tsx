import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ContactSection } from "@/components/ContactSection";
import { useLanguage } from "@/lib/language";
import { translations } from "@/lib/translations";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Nezvedu — Rugre Bakery | Yakatangira paPurazi kubva 1990." },
      {
        name: "description",
        content:
          "Rugre yakatanga sepurazi muChinhoyi muna 1990. Makumi matatu emakore gare gare, tiri bhekari rinodysa nharaunda — nevanopfuura zviuru zvitatu pachinjaniswa.",
      },
      { property: "og:title", content: "NezvaRugre Bakery" },
      {
        property: "og:description",
        content:
          "Kubva kupurazi reChinhoyi muna 1990 kusvika kuvabhekari rinoshandisa vanopfuura zviuru zvitatu. Ngano yedu, maoko edu, chingwa chedu.",
      },
    ],
  }),
  component: AboutPage,
});

const STAT_VALUES = ["1990", "2003", "3,000+", "3", "10"];

function AboutPage() {
  const { language } = useLanguage();
  const copy = translations[language].about;

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-foreground selection:text-background">
      <SiteHeader />

      {/* HERO */}
      <section className="px-6 pt-16 pb-24 md:pt-24 md:pb-40 border-b border-border">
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
            {copy.stats.map((label, i) => (
              <div key={label}>
                <p className="font-display font-black text-3xl md:text-4xl tracking-tight">
                  {STAT_VALUES[i]}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground mt-2">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STORY / TIMELINE */}
      <section className="px-6 py-24 md:py-32 border-b border-border">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-16 md:mb-24">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-4">
              {copy.storyLabel}
            </p>
            <h2 className="font-display font-black text-5xl md:text-7xl tracking-[-0.05em] leading-[0.9] max-w-3xl">
              {copy.storyHeadingA}
              <br />
              <span className="italic font-light">{copy.storyHeadingB}</span>
            </h2>
          </div>

          <div className="space-y-0">
            {copy.timeline.map((t, i) => (
              <div
                key={t.year}
                className="border-t border-foreground py-10 md:py-14 grid md:grid-cols-12 gap-8 group"
              >
                <div className="md:col-span-3">
                  <p className="font-display font-black text-5xl md:text-6xl tracking-tight">
                    {t.year}
                  </p>
                </div>
                <div className="md:col-span-8 md:col-start-5 space-y-4">
                  <h3 className="font-display font-bold text-2xl md:text-3xl tracking-tight">
                    {t.title}
                  </h3>
                  <p className="text-base text-foreground/80 leading-relaxed max-w-[55ch]">
                    {t.body}
                  </p>
                </div>
                <div className="md:col-span-1 flex md:justify-end">
                  <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                    0{i + 1}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUES — inverted */}
      <section className="px-6 py-24 md:py-32 bg-foreground text-background border-b border-border">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid md:grid-cols-12 gap-12 mb-16 md:mb-20">
            <div className="md:col-span-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] opacity-60 mb-4">
                {copy.valuesLabel}
              </p>
              <h2 className="font-display font-black text-5xl md:text-8xl tracking-[-0.05em] leading-[0.85]">
                {copy.valuesHeadingA}
                <br />
                {copy.valuesHeadingB}
                <br />
                <span className="italic font-light">{copy.valuesHeadingC}</span>
              </h2>
            </div>
            <p className="md:col-span-5 md:pt-8 text-base opacity-70 max-w-md">{copy.valuesBody}</p>
          </div>

          <div className="grid md:grid-cols-2 gap-px bg-background/10">
            {copy.values.map((v) => (
              <div
                key={v.title}
                className="bg-foreground p-8 md:p-10 space-y-5 min-h-[220px] flex flex-col"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] opacity-50">
                  {v.tag}
                </span>
                <h3 className="font-display font-black text-2xl md:text-3xl tracking-tight">
                  {v.title}
                </h3>
                <p className="text-sm opacity-70 leading-relaxed mt-auto">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PEOPLE */}
      <section className="px-6 py-24 md:py-32 border-b border-border">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-4">
              {copy.peopleLabel}
            </p>
            <h2 className="font-display font-black text-5xl md:text-7xl tracking-[-0.05em] leading-[0.9]">
              {copy.peopleHeadingA}
              <br />
              <span className="italic font-light">{copy.peopleHeadingB}</span>
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-6">
            <p className="text-lg text-foreground/80 leading-relaxed max-w-[55ch]">
              {copy.peopleBody1}
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed max-w-[55ch]">
              {copy.peopleBody2}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground pt-4">
              {copy.peopleRoles}
            </p>
          </div>
        </div>
      </section>

      {/* MASTERS — inverted */}
      <section className="px-6 py-24 md:py-32 bg-foreground text-background border-b border-border">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] opacity-60 mb-4">
              {copy.mastersLabel}
            </p>
            <h2 className="font-display font-black text-5xl md:text-7xl tracking-[-0.05em] leading-[0.9]">
              {copy.mastersHeadingA}
              <br />
              {copy.mastersHeadingB}
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-6">
            <p className="text-lg opacity-80 leading-relaxed max-w-[55ch]">{copy.mastersBody1}</p>
            <p className="text-lg opacity-80 leading-relaxed max-w-[55ch]">{copy.mastersBody2}</p>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] opacity-50 pt-4">
              {copy.mastersRoles}
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 md:py-40 border-b border-border">
        <div className="max-w-[1400px] mx-auto text-center">
          <h2 className="font-display font-black text-6xl md:text-[10rem] tracking-[-0.06em] leading-[0.85]">
            {copy.ctaA}
            <br />
            <span className="italic font-light">{copy.ctaB}</span>
          </h2>
          <div className="flex flex-wrap justify-center gap-3 mt-12">
            <Link
              to="/order"
              className="inline-flex items-center gap-3 bg-foreground text-background px-10 py-5 text-[11px] font-bold uppercase tracking-[0.25em] hover:bg-foreground/85 transition-colors"
            >
              {copy.ctaOrder}
            </Link>
            <Link
              to="/#locations"
              className="inline-flex items-center gap-3 border border-foreground px-10 py-5 text-[11px] font-bold uppercase tracking-[0.25em] hover:bg-foreground hover:text-background transition-colors"
            >
              {copy.ctaCounter}
            </Link>
          </div>
        </div>
      </section>

      <ContactSection />
      <SiteFooter />
    </div>
  );
}
