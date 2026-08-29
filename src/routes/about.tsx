import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ContactSection } from "@/components/ContactSection";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Rugre Bakery | From Farm to Loaf Since 1990" },
      {
        name: "description",
        content:
          "Rugre began as a farm in Chinhoyi in 1990. Three decades later, we're a bakery feeding neighborhoods — with over 3,000 hands across the supply chain.",
      },
      { property: "og:title", content: "About Rugre Bakery" },
      {
        property: "og:description",
        content:
          "From a Chinhoyi farm in 1990 to a bakery employing 3,000+ across the supply chain. Our story, our hands, our bread.",
      },
    ],
  }),
  component: AboutPage,
});

const TIMELINE = [
  {
    year: "1990",
    title: "The First Furrow",
    body: "It started with soil. A family farm in Chinhoyi — maize, sunflowers, and a few head of cattle. No bakery, no ovens. Just a belief that good land grows good food.",
  },
  {
    year: "2003",
    title: "Flour Meets Fire",
    body: "Thirteen years in, we planted wheat beside the maize and milled our own flour. A single wood-fired oven was built behind the mil. The first loaves went to neighbors. They came back the next morning for more.",
  },
  {
    year: "Today",
    title: "Three Thousand Hands",
    body: "That one oven became a chain of counters, a fleet of delivery vans, and a supply chain that feeds thousands daily. Over 3,000 people — farmers, millers, bakers, drivers — earn their living keeping Rugre on the table.",
  },
];

const VALUES = [
  {
    tag: "01",
    title: "Soil First",
    body: "Everything we bake begins underground. We farm regeneratively, rotate crops, and give the land time to recover. Healthy soil is the only secret ingredient.",
  },
  {
    tag: "02",
    title: "Slow by Design",
    body: "We don't rush fermentation, and we don't rush growth. A 36-hour levain and a 30-year plan have the same logic: give it the time it needs.",
  },
  {
    tag: "03",
    title: "Hands, Not Machines",
    body: "Our bread is shaped by people, not production lines. We employ over 3,000 across the chain because we believe a livelihood is the most valuable thing we can bake.",
  },
  {
    tag: "04",
    title: "Rooted in Chinhoyi",
    body: "We grew here. We stayed here. The town that fed our first farm still feeds our flagship oven. Expansion never meant leaving home.",
  },
];

const STATS = [
  { value: "1990", label: "Founded as a farm" },
  { value: "2003", label: "First loaf baked" },
  { value: "3,000+", label: "People in the supply chain" },
  { value: "3", label: "Counters across Chinhoyi" },
  { value: "10", label: "Counters far & beyond" },
];

function AboutPage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-foreground selection:text-background">
      <SiteHeader />

      {/* HERO */}
      <section className="px-6 pt-16 pb-24 md:pt-24 md:pb-40 border-b border-border">
        <div className="max-w-[1400px] mx-auto">
          <span className="inline-block font-mono text-[10px] uppercase tracking-[0.25em] border border-foreground/20 px-3 py-1.5 mb-10">
            Est. 1990 · Chinhoyi · From Farm to Loaf
          </span>
          <h1 className="font-display font-black text-[3.5rem] sm:text-[5rem] md:text-[7rem] lg:text-[9rem] leading-[0.82] tracking-[-0.06em]">
            BEFORE
            <br />
            THE BREAD,
            <br />
            <span className="italic font-light">there was soil.</span>
          </h1>
          <div className="grid md:grid-cols-3 gap-8 mt-16 max-w-4xl">
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="font-display font-black text-3xl md:text-4xl tracking-tight">
                  {s.value}
                </p>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground mt-2">
                  {s.label}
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
              Section (01) — Our Story
            </p>
            <h2 className="font-display font-black text-5xl md:text-7xl tracking-[-0.05em] leading-[0.9] max-w-3xl">
              THREE ACTS,
              <br />
              <span className="italic font-light">one field.</span>
            </h2>
          </div>

          <div className="space-y-0">
            {TIMELINE.map((t, i) => (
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
                Section (02) — What We Stand For
              </p>
              <h2 className="font-display font-black text-5xl md:text-8xl tracking-[-0.05em] leading-[0.85]">
                FOUR
                <br />
                CONVICTIONS,
                <br />
                <span className="italic font-light">no compromises.</span>
              </h2>
            </div>
            <p className="md:col-span-5 md:pt-8 text-base opacity-70 max-w-md">
              The principles haven't changed since the first furrow in 1990. Only the scale has.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-px bg-background/10">
            {VALUES.map((v) => (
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
              Section (03) — The Hands
            </p>
            <h2 className="font-display font-black text-5xl md:text-7xl tracking-[-0.05em] leading-[0.9]">
              3,000
              <br />
              <span className="italic font-light">and counting.</span>
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-6">
            <p className="text-lg text-foreground/80 leading-relaxed max-w-[55ch]">
              A loaf of Rugre bread passes through many hands before it reaches yours. The farmer
              who sows the wheat. The miller who grinds the flour. The baker who shapes the dough at
              4am. The driver who carries it to your counter before sunrise.
            </p>
            <p className="text-lg text-foreground/80 leading-relaxed max-w-[55ch]">
              Over three thousand people earn their living along that chain — and we know most of
              them by name. Growth was never the goal. Feeding people, and feeding the people who
              feed them, was.
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-muted-foreground pt-4">
              Farmers · Millers · Bakers · Drivers · Counter staff · Quality teams
            </p>
          </div>
        </div>
      </section>

      {/* MASTERS — inverted */}
      <section className="px-6 py-24 md:py-32 bg-foreground text-background border-b border-border">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] opacity-60 mb-4">
              Section (04) — The Masters
            </p>
            <h2 className="font-display font-black text-5xl md:text-7xl tracking-[-0.05em] leading-[0.9]">
              THE
              <br />
              18.
            </h2>
          </div>
          <div className="lg:col-span-7 space-y-6">
            <p className="text-lg opacity-80 leading-relaxed max-w-[55ch]">
              Rugre has empowered eighteen businesses — small and big — to supply the products and
              services that keep our brand running well. From organic food producers to technology
              and innovation partners, each one operates independently under our standards.
            </p>
            <p className="text-lg opacity-80 leading-relaxed max-w-[55ch]">
              We don't acquire them. We don't own them. We choose them, we trust them, and we hold
              them to the same soil-first principles we were built on. Eighteen earned a seat — and
              the door stays open for the next one that makes the cut.
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] opacity-50 pt-4">
              Organic foods · Milling · Packaging · Logistics · Technology · Innovation
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-24 md:py-40 border-b border-border">
        <div className="max-w-[1400px] mx-auto text-center">
          <h2 className="font-display font-black text-6xl md:text-[10rem] tracking-[-0.06em] leading-[0.85]">
            TASTE
            <br />
            <span className="italic font-light">the history.</span>
          </h2>
          <div className="flex flex-wrap justify-center gap-3 mt-12">
            <Link
              to="/order"
              className="inline-flex items-center gap-3 bg-foreground text-background px-10 py-5 text-[11px] font-bold uppercase tracking-[0.25em] hover:bg-foreground/85 transition-colors"
            >
              Order Today's Bake →
            </Link>
            <Link
              to="/#locations"
              className="inline-flex items-center gap-3 border border-foreground px-10 py-5 text-[11px] font-bold uppercase tracking-[0.25em] hover:bg-foreground hover:text-background transition-colors"
            >
              Find a Counter
            </Link>
          </div>
        </div>
      </section>

      <ContactSection />
      <SiteFooter />
    </div>
  );
}
