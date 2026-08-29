import { createFileRoute } from "@tanstack/react-router";
import { useState, useRef } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/careers")({
  head: () => ({
    meta: [
      { title: "Careers — Rugre Bakery | Food Quality & Operations Roles" },
      {
        name: "description",
        content:
          "Join Rugre Bakery. Open roles in food quality assurance, safety, bakery production, supply chain and more. Various locations. Market-rate pay with healthcare and benefits.",
      },
      { property: "og:title", content: "Careers at Rugre Bakery" },
      {
        property: "og:description",
        content:
          "Open roles across food quality, safety, and operations. Various locations. Market-rate pay with benefits.",
      },
    ],
  }),
  component: CareersPage,
});

const ROLES = [
  {
    group: "Quality & Safety",
    items: [
      {
        title: "Food Quality Assurance Officer",
        summary: "Monitors product quality across bakery and food production lines.",
        responsibilities: [
          "Inspect baked goods and packaged foods",
          "Check hygiene and sanitation standards",
          "Record quality test results",
          "Ensure products meet company specifications",
          "Support food safety audits",
        ],
        skills: ["Attention to detail", "Knowledge of HACCP", "Food inspection procedures"],
      },
      {
        title: "Food Safety & Compliance Manager",
        summary: "Leads company-wide food safety systems and regulatory compliance.",
        responsibilities: [
          "Implement food safety policies",
          "Manage inspections and certifications",
          "Ensure compliance with APQA and local regulations",
          "Handle recalls or contamination investigations",
          "Train staff on safety procedures",
        ],
        skills: ["HACCP", "ISO 22000", "Food Safety Management"],
      },
      {
        title: "Bakery Production Quality Supervisor",
        summary: "Ensures bakery products maintain consistency and standards.",
        responsibilities: [
          "Monitor dough preparation and baking quality",
          "Control ingredient standards",
          "Reduce waste and defects",
          "Supervise bakery quality staff",
          "Maintain production records",
        ],
      },
      {
        title: "Farm Foods Standards Coordinator",
        summary: "Works with agricultural suppliers and fresh food handling teams.",
        responsibilities: [
          "Inspect farm produce quality",
          "Verify storage temperatures",
          "Monitor packaging standards",
          "Coordinate supplier audits",
          "Improve freshness control systems",
        ],
      },
      {
        title: "Beverage Quality Technician",
        summary: "Tests drinks, juices, dairy, or bottled products for quality.",
        responsibilities: [
          "Conduct taste and safety tests",
          "Monitor filling and sealing systems",
          "Inspect labeling accuracy",
          "Track shelf-life performance",
        ],
      },
    ],
  },
  {
    group: "Engineering & Fleet",
    items: [
      {
        title: "Engineering Manager — Electric Fleet",
        summary:
          "Leads our fleet of electric delivery vehicles and the platform that monitors their efficiency, range and uptime.",
        responsibilities: [
          "Oversee the electric vehicle fleet across all delivery routes",
          "Own the monitoring platform tracking battery health, range and energy use",
          "Optimize routes and dispatch to maximize vehicle utilization",
          "Analyze telemetry to predict maintenance and reduce downtime",
          "Coordinate with drivers, logistics and engineering teams",
          "Drive the transition from combustion to electric delivery",
        ],
        skills: [
          "EV Fleet Operations",
          "Telematics & IoT",
          "Route Optimization",
          "Data Analytics",
          "Team Leadership",
        ],
      },
      {
        title: "Charging Infrastructure Lead",
        summary:
          "Owns the depot charging network that keeps our electric fleet on the road — from station deployment to load balancing and uptime.",
        responsibilities: [
          "Plan and deploy charging stations across depots and routes",
          "Manage load balancing and energy sourcing to minimize cost",
          "Monitor charger uptime and resolve faults quickly",
          "Scale capacity as the fleet grows",
          "Coordinate with utilities, facilities and the fleet team",
        ],
        skills: [
          "EV Charging Systems",
          "Power Distribution",
          "Vendor Management",
          "Facilities Planning",
          "Energy Management",
        ],
      },
    ],
  },
  {
    group: "Operations & Improvement",
    items: [
      {
        title: "Supply Chain Quality Analyst",
        summary: "Tracks product quality across warehouses and suppliers.",
        responsibilities: [
          "Analyze supplier performance",
          "Investigate damaged goods",
          "Improve transportation standards",
          "Create quality reports and KPIs",
        ],
      },
      {
        title: "Hygiene & Sanitation Supervisor",
        summary: "Oversees cleanliness and contamination prevention.",
        responsibilities: [
          "Inspect kitchens and production areas",
          "Manage cleaning schedules",
          "Verify sanitation chemicals and procedures",
          "Train hygiene staff",
        ],
      },
      {
        title: "Packaging Standards Officer",
        summary: "Focuses on food packaging safety and presentation.",
        responsibilities: [
          "Test packaging durability",
          "Ensure labeling compliance",
          "Monitor sealing and storage quality",
          "Support sustainable packaging initiatives",
        ],
      },
      {
        title: "Product Testing & Development Assistant",
        summary: "Supports creation and testing of new bakery or food products.",
        responsibilities: [
          "Assist in recipe testing",
          "Record product feedback",
          "Monitor consistency and shelf life",
          "Coordinate sample production",
        ],
      },
      {
        title: "Quality Documentation & Audit Coordinator",
        summary: "Manages records required for inspections and certifications.",
        responsibilities: [
          "Maintain audit documentation",
          "Organize compliance reports",
          "Track corrective actions",
          "Support external auditors",
        ],
      },
    ],
  },
  {
    group: "People & Operations",
    items: [
      {
        title: "Bakery Shift Supervisor",
        summary:
          "Leads a production shift, managing bakers and ensuring output meets quality and timing targets.",
        responsibilities: [
          "Coordinate daily baking schedules",
          "Supervise and support bakery staff on shift",
          "Monitor dough preparation and oven performance",
          "Ensure products meet quality and quantity targets",
          "Maintain a safe and clean production floor",
        ],
        skills: ["Team Leadership", "Production Planning", "Food Safety", "Time Management"],
      },
      {
        title: "Sustainability & Sourcing Coordinator",
        summary:
          "Tracks local ingredient sourcing, waste reduction, and environmental compliance across the supply chain.",
        responsibilities: [
          "Identify and vet local ingredient suppliers",
          "Track and reduce production waste",
          "Monitor environmental compliance and reporting",
          "Coordinate sustainability initiatives with farms and vendors",
          "Prepare sustainability performance reports",
        ],
        skills: ["Sustainability Reporting", "Supplier Relations", "Environmental Compliance", "Data Analysis"],
      },
      {
        title: "Customer Experience Lead",
        summary:
          "Owns the counter experience, handles feedback, and trains front-of-house staff across all locations.",
        responsibilities: [
          "Define and uphold counter service standards",
          "Handle customer feedback and resolve complaints",
          "Train and mentor front-of-house staff",
          "Coordinate promotions and counter merchandising",
          "Track customer satisfaction across locations",
        ],
        skills: ["Customer Service", "Staff Training", "Communication", "Problem Solving"],
      },
    ],
  },
];

const BENEFITS = [
  {
    tag: "01",
    title: "Healthcare",
    body: "Comprehensive medical, dental and vision cover for you and your dependents.",
  },
  {
    tag: "02",
    title: "Paid Time Off",
    body: "Generous annual leave, sick days, and paid public holidays to rest and reset.",
  },
  {
    tag: "03",
    title: "Parental Leave",
    body: "Fully paid maternity, paternity and adoption leave to support new families.",
  },
  {
    tag: "04",
    title: "Retirement Plan",
    body: "Employer-matched pension contributions to build long-term financial security.",
  },
  {
    tag: "05",
    title: "Training & Certifications",
    body: "Sponsored HACCP, ISO 22000 and food-safety certifications, plus continued learning.",
  },
  {
    tag: "06",
    title: "Daily Fresh Bread",
    body: "A daily allowance of bread, pastries and beverages from our counters.",
  },
  {
    tag: "07",
    title: "Performance Bonuses",
    body: "Annual performance and team bonuses tied to quality and safety outcomes.",
  },
  {
    tag: "08",
    title: "Wellness Support",
    body: "Mental health resources, employee assistance program and wellness stipends.",
  },
  {
    tag: "09",
    title: "Transport Allowance",
    body: "Commuter support for shift workers and field-based roles.",
  },
];

const cvSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  phone: z.string().trim().min(5, "Phone is required").max(30),
  role: z.string().trim().min(1, "Please select a role").max(120),
  location: z.string().trim().min(1, "Location is required").max(120),
  coverLetter: z.string().trim().max(2000).optional().or(z.literal("")),
  cvFileName: z.string().trim().min(1, "Please attach your CV").max(255),
});

function CareersPage() {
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
        const text = await res.text().catch(() => "Server error");
        throw new Error(text || "Server error");
      }
      toast.success("Application submitted! We'll reply within two weeks.");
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
      toast.error(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const allRoles = ROLES.flatMap((g) => g.items.map((i) => i.title));

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-foreground selection:text-background">
      <SiteHeader />

      {/* HERO */}
      <section className="px-6 pt-16 pb-20 md:pt-24 md:pb-32 border-b border-border">
        <div className="max-w-[1400px] mx-auto">
          <span className="inline-block font-mono text-[10px] uppercase tracking-[0.25em] border border-foreground/20 px-3 py-1.5 mb-10">
            Careers · Now Hiring
          </span>
          <h1 className="font-display font-black text-[3.5rem] sm:text-[5rem] md:text-[7rem] lg:text-[9rem] leading-[0.82] tracking-[-0.06em]">
            BUILD
            <br />
            WITH US.
            <br />
            <span className="italic font-light">bread &amp; beyond.</span>
          </h1>
          <div className="grid md:grid-cols-3 gap-8 mt-16 max-w-4xl">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground mb-2">
                Locations
              </p>
              <p className="font-display font-bold text-2xl">Various</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground mb-2">
                Compensation
              </p>
              <p className="font-display font-bold text-2xl">$Market Rates</p>
            </div>
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground mb-2">
                Open Roles
              </p>
              <p className="font-display font-bold text-2xl">{allRoles.length} positions</p>
            </div>
          </div>
        </div>
      </section>

      {/* OPEN ROLES */}
      <section className="px-6 py-24 md:py-32 border-b border-border">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-16">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-4">
              Section (01) — Open Roles
            </p>
            <h2 className="font-display font-black text-5xl md:text-7xl tracking-[-0.05em] leading-[0.9]">
              ROLES ON
              <br />
              THE COUNTER.
            </h2>
          </div>

          {ROLES.map((group) => (
            <div key={group.group} className="mb-20">
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted-foreground border-t border-foreground pt-6 mb-10">
                {group.group}
              </p>
              <div className="grid md:grid-cols-2 gap-x-10 gap-y-14">
                {group.items.map((role, i) => (
                  <article key={role.title} className="space-y-5">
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
                          Location
                        </p>
                        <p>Various</p>
                      </div>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground mb-1">
                          Pay
                        </p>
                        <p>$Market Rates</p>
                      </div>
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground mb-2">
                        Responsibilities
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
                          {role.title.includes("Manager") ? "Certifications" : "Useful skills"}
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
                      onClick={() => scrollToForm(role.title)}
                      className="inline-flex items-center gap-3 bg-foreground text-background px-6 py-3 text-[11px] font-bold uppercase tracking-[0.22em] hover:bg-foreground/85 transition-colors"
                    >
                      Apply →
                    </button>
                  </article>
                ))}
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
                Section (02) — Packs &amp; Benefits
              </p>
              <h2 className="font-display font-black text-5xl md:text-8xl tracking-[-0.05em] leading-[0.85]">
                LOOKED
                <br />
                AFTER,
                <br />
                <span className="italic font-light">end to end.</span>
              </h2>
            </div>
            <p className="md:col-span-5 md:pt-8 text-base opacity-70 max-w-md">
              Healthcare, time off, learning budgets, and the daily bread you helped bake. The full
              package, with no fine print.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-background/10">
            {BENEFITS.map((b) => (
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
              Section (03) — Apply
            </p>
            <h2 className="font-display font-black text-5xl md:text-7xl tracking-[-0.05em] leading-[0.9]">
              SEND
              <br />
              <span className="italic font-light">your CV.</span>
            </h2>
            <p className="text-sm text-muted-foreground mt-6 max-w-sm">
              Fill out the form and attach your CV. We read every application and reply within two
              weeks of submission.
            </p>
          </div>

          <form ref={formRef} onSubmit={onSubmit} className="lg:col-span-7 space-y-8" noValidate>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <label
                  htmlFor="name"
                  className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground block mb-2"
                >
                  Full Name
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
                  Email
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
                  Phone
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
                  Preferred Location
                </label>
                <select
                  id="location"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full bg-transparent border-b border-foreground py-3 text-lg focus:outline-none focus:border-b-2"
                >
                  <option value="">Select a location…</option>
                  <option value="Torwa Rd">Torwa Rd</option>
                  <option value="Mandara Park">Mandara Park</option>
                  <option value="Kwashava">Kwashava</option>
                  <option value="Karoi Gardens">Karoi Gardens</option>
                  <option value="Kadoma Inn">Kadoma Inn</option>
                  <option value="Kariba">Kariba</option>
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
                Role
              </label>
              <select
                id="role"
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                className="w-full bg-transparent border-b border-foreground py-3 text-lg focus:outline-none focus:border-b-2"
              >
                <option value="">Select a role…</option>
                {allRoles.map((r) => (
                  <option key={r} value={r}>
                    {r}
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
                CV / Resume (PDF, DOC, DOCX)
              </label>
              <input
                id="cv"
                type="file"
                accept=".pdf,.doc,.docx"
                onChange={(e) => setForm({ ...form, cvFileName: e.target.files?.[0]?.name || "" })}
                className="w-full bg-transparent border-b border-foreground py-3 text-sm file:mr-4 file:py-2 file:px-4 file:border file:border-foreground file:bg-transparent file:text-[10px] file:font-bold file:uppercase file:tracking-[0.2em] file:cursor-pointer hover:file:bg-foreground hover:file:text-background"
              />
              {form.cvFileName && (
                <p className="text-xs text-muted-foreground mt-2">Attached: {form.cvFileName}</p>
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
                Cover Letter (optional)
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

            <p className="text-[11px] text-muted-foreground leading-relaxed">
              We read every application and reply within two weeks of submission.
            </p>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-3 bg-foreground text-background px-10 py-5 text-[11px] font-bold uppercase tracking-[0.25em] hover:bg-foreground/85 transition-colors disabled:opacity-50"
            >
              {submitting ? "Sending…" : "Submit Application →"}
            </button>
          </form>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
