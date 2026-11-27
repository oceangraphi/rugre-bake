import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ContactSection } from "@/components/ContactSection";
import { PRODUCTS } from "@/lib/products";
import { useLanguage } from "@/lib/language";
import { translations, productName, productBlurb } from "@/lib/translations";
import heroLoaf from "@/assets/hero-loaf.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "Rugre — Bhekari re-Organic. Kuvimbika kwechingwa chedu chinobikwa padombo.",
      },
      {
        name: "description",
        content:
          "Sourdough yehukasha, mukaka mubisi, mapastry, masandwichi, majusi matsva nekofi yemapura maduku — zvinobikwa zuva nezuva munharaunda.",
      },
      { property: "og:title", content: "Rugre — Bhekari re-Organic" },
      {
        property: "og:description",
        content:
          "Kuvimbiswa zvishomo. Chakabikwa padombo. Odha online, click & collect, kana kuendeswa kumba.",
      },
      { property: "og:image", content: heroLoaf },
      { name: "twitter:image", content: heroLoaf },
    ],
  }),
  component: Index,
});

function Index() {
  const { language } = useLanguage();
  const copy = translations[language].home;

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-foreground selection:text-background">
      <SiteHeader />

      {/* HERO */}
      <section className="relative px-6 pt-16 pb-24 md:pt-24 md:pb-40 border-b border-border overflow-hidden">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-7 space-y-10 animate-fade-up">
            <span className="inline-block font-mono text-[10px] uppercase tracking-[0.25em] border border-foreground/20 px-3 py-1.5">
              {copy.badge}
            </span>
            <h1 className="font-display font-black text-[3.5rem] sm:text-[5rem] md:text-[7rem] lg:text-[9rem] leading-[0.82] tracking-[-0.06em]">
              {copy.heroA}
              <br />
              {copy.heroB}
              <br />
              <span className="italic font-light">{copy.heroC}</span>
            </h1>
            <p className="max-w-[52ch] text-lg text-muted-foreground">{copy.heroBody}</p>
            <div className="flex flex-wrap gap-3" id="order">
              <a
                href="#products"
                className="group inline-flex items-center gap-3 bg-foreground text-background px-7 py-4 text-[11px] font-bold uppercase tracking-[0.22em] hover:bg-foreground/85 transition-colors"
              >
                {copy.viewBake}
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </a>
              <a
                href="#locations"
                className="inline-flex items-center gap-3 border border-foreground px-7 py-4 text-[11px] font-bold uppercase tracking-[0.22em] hover:bg-foreground hover:text-background transition-colors"
              >
                {copy.findCounter}
              </a>
            </div>
          </div>
          <div className="lg:col-span-5 animate-fade-up [animation-delay:200ms]">
            <div className="relative">
              <img
                src={heroLoaf}
                alt="Freshly baked organic sourdough loaf dusted with flour"
                width={1200}
                height={1500}
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="absolute -bottom-4 -left-4 bg-background border border-foreground/15 px-4 py-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Loaf №42
                </p>
                <p className="font-display font-bold text-sm">Country Levain · 36h</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE STRIP */}
      <section className="border-b border-border py-6 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 flex flex-wrap gap-x-12 gap-y-2 justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          {copy.marquee.map((m, i) => (
            <span key={m}>
              {i > 0 && "· "}
              {m}
            </span>
          ))}
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="px-6 py-24 md:py-32 border-b border-border">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 mb-16 md:mb-24">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-4">
                {copy.prodLabel}
              </p>
              <h2 className="font-display font-black text-5xl md:text-7xl tracking-[-0.05em] leading-[0.9] max-w-3xl">
                {copy.prodHeading}
              </h2>
            </div>
            <p className="max-w-sm text-sm text-muted-foreground">{copy.prodBody}</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {PRODUCTS.map((p, i) => {
              const Icon = p.icon;
              return (
                <article key={p.name} className="group hover-grow">
                  <Link
                    to="/bake/$productId"
                    params={{ productId: p.id }}
                    className="block"
                    aria-label={p.name}
                  >
                    <div className="aspect-square overflow-hidden bg-muted mb-5 flex items-center justify-center">
                      <Icon
                        strokeWidth={1.25}
                        className="w-24 h-24 text-foreground group-hover:scale-110 transition-transform duration-500"
                        aria-hidden
                      />
                    </div>
                    <div className="flex items-baseline justify-between gap-4 mb-2">
                      <h3 className="font-display font-bold text-2xl tracking-tight">
                        {productName(language, p.id)}
                      </h3>
                      <span className="font-mono text-xs text-muted-foreground whitespace-nowrap">
                        {p.price}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed max-w-[40ch]">
                      {productBlurb(language, p.id)}
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground mt-3">
                      {copy.item} · {String(i + 1).padStart(2, "0")}
                    </p>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SERVICES — inverted */}
      <section id="services" className="px-6 py-24 md:py-32 bg-foreground text-background">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid md:grid-cols-12 gap-12 mb-20">
            <div className="md:col-span-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] opacity-60 mb-4">
                {copy.servLabel}
              </p>
              <h2 className="font-display font-black text-5xl md:text-8xl tracking-[-0.05em] leading-[0.85]">
                {copy.servHeadingA}
                <br />
                {copy.servHeadingB}
                <br />
                <span className="italic font-light">{copy.servHeadingC}</span>
              </h2>
            </div>
            <p className="md:col-span-5 md:pt-8 text-base opacity-70 max-w-md">{copy.servBody}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-background/10">
            {copy.services.map((s) => (
              <div
                key={s.title}
                className="bg-foreground p-8 md:p-10 space-y-6 min-h-[280px] flex flex-col"
              >
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] opacity-50">
                  {s.tag}
                </span>
                <h3 className="font-display font-black text-3xl md:text-4xl tracking-tight">
                  {s.title}
                </h3>
                <p className="text-sm opacity-70 leading-relaxed mt-auto">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="px-6 py-24 md:py-32 border-b border-border">
        <div className="max-w-[1400px] mx-auto">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-12">
            {copy.saidLabel}
          </p>
          <div className="grid md:grid-cols-3 gap-12">
            {copy.testimonials.map((t) => (
              <figure key={t.who} className="border-t border-foreground pt-6">
                <blockquote className="font-display font-bold text-2xl tracking-tight leading-snug">
                  &ldquo;{t.q}&rdquo;
                </blockquote>
                <figcaption className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground mt-6">
                  — {t.who}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATIONS */}
      <section id="locations" className="px-6 py-24 md:py-32 border-b border-border">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-16">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-4">
              {copy.locLabel}
            </p>
            <h2 className="font-display font-black text-5xl md:text-7xl tracking-[-0.05em] leading-[0.9]">
              {copy.locHeadingA}
              <br />
              {copy.locHeadingB}
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-2">
              {copy.locations.map((loc, i) => (
                <div key={loc.name} className="border-t border-foreground py-6 group">
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-3">
                    0{i + 1}
                  </p>
                  <h3 className="font-display font-bold text-2xl tracking-tight mb-2">
                    {loc.name}
                  </h3>
                  <p className="text-base text-foreground/80">{loc.address}</p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground mt-2">
                    {loc.hours}
                  </p>
                </div>
              ))}
              <div className="border-t border-foreground pt-6">
                <p className="text-xs text-muted-foreground">{copy.locNote}</p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="aspect-[4/5] lg:aspect-auto lg:h-full min-h-[500px] border border-foreground overflow-hidden bg-muted">
                <iframe
                  title="Rugre Bakery locations map"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=30.16%2C-17.38%2C30.24%2C-17.32&amp;layer=mapnik"
                  className="w-full h-full grayscale contrast-125"
                  loading="lazy"
                />
              </div>
            </div>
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
          <a
            href="#order"
            className="inline-flex items-center gap-3 mt-12 bg-foreground text-background px-10 py-5 text-[11px] font-bold uppercase tracking-[0.25em] hover:bg-foreground/85 transition-colors"
          >
            {copy.ctaBtn}
          </a>
        </div>
      </section>

      <ContactSection />

      <SiteFooter />
    </div>
  );
}
