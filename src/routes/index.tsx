import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { ContactSection } from "@/components/ContactSection";
import heroLoaf from "@/assets/hero-loaf.jpg";
import productBread from "@/assets/product-bread.jpg";
import productPastries from "@/assets/IMG_3538.jpeg";
import productMilk from "@/assets/IMG_3540.jpeg";
import productSandwich from "@/assets/product-sandwich.jpg";
import productJuice from "@/assets/IMG_3541.jpeg";
import productYogurt from "@/assets/rugre-yogurts.jpg";
import productCoffee from "@/assets/rugre-coffee-tea.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rugre — Organic Bakery. Slow fermented. Stone baked." },
      { name: "description", content: "Heritage sourdough, raw dairy, pastries, sandwiches, fresh juices and small-batch coffee — baked daily in the neighborhood." },
      { property: "og:title", content: "Rugre — Organic Bakery" },
      { property: "og:description", content: "Slow fermented. Stone baked. Order online, click & collect, or local delivery." },
      { property: "og:image", content: heroLoaf },
      { name: "twitter:image", content: heroLoaf },
    ],
  }),
  component: Index,
});

const PRODUCTS: Array<{ name: string; price: string; img: string; blurb: string }> = [
  { name: "Organic Farm Bread", price: "$9.00", img: productBread, blurb: "Ancient grains, 36-hour ferment, thick blistered crust." },
  { name: "Morning Pastries", price: "From $5", img: productPastries, blurb: "Cultured butter laminations, seasonal fruit, hand-folded at 4am." },
  { name: "Organic Milk", price: "$6.50", img: productMilk, blurb: "Raw, unhomogenized grass-fed milk from local pastures." },
  { name: "Artisan Yogurts", price: "$8.00", img: productYogurt, blurb: "Small-batch cultured yogurts in vanilla bean, wild berry, honey oat and mango passionfruit." },
  { name: "Artisan Sandwiches", price: "$12.00", img: productSandwich, blurb: "Heritage charcuterie and crisp greens on fresh baguette." },
  { name: "Fresh Pressed Juice", price: "$8.00", img: productJuice, blurb: "Cold-pressed ginger, turmeric, citrus and local orchard apples." },
  { name: "Teas & Coffees", price: "$14.00", img: productCoffee, blurb: "Direct-trade beans roasted in-house. Loose-leaf rituals." },
];

const SERVICES: Array<{ tag: string; title: string; body: string }> = [
  { tag: "01 / Order Ahead", title: "Online Ordering", body: "Reserve our special batch loaves up to 48 hours in advance. Real-time stock updates from the oven." },
  { tag: "02 / At Your Door", title: "Home Delivery", body: "Sourdough and fresh milk delivered before sunrise. Currently serving the metro area, six days a week." },
  { tag: "03 / Click & Collect", title: "Drive-Thru Lane", body: "Pull in, pick up. Your warm bag is ready in the dedicated lane — no leaving the car required." },
];

const LOCATIONS: Array<{ name: string; address: string; hours: string }> = [
  { name: "The Main Oven — Flagship", address: "142 N1 Highway, Musina CBD", hours: "Mon–Sun · 06:00 – 19:00" },
  { name: "North Workshop", address: "88 R525 Road, Nancefield", hours: "Mon–Fri · 07:00 – 17:00" },
  { name: "Westside Counter", address: "12 Baobab Street, Musina West", hours: "Tue–Sun · 07:30 – 16:00" },
];

const TESTIMONIALS: Array<{ q: string; who: string }> = [
  { q: "The crust on the country loaf is something I'd walk across the city for. You can taste the time.", who: "Léa M., regular since 2019" },
  { q: "We do the school run via the drive-thru every Friday. The kids ask for the almond croissants by name.", who: "The Okafor family" },
  { q: "Their raw milk and morning sourdough have replaced three trips to three different shops.", who: "Daniel R., neighbor" },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-foreground selection:text-background">
      <SiteHeader />

      {/* HERO */}
      <section className="relative px-6 pt-16 pb-24 md:pt-24 md:pb-40 border-b border-border overflow-hidden">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-7 space-y-10 animate-fade-up">
            <span className="inline-block font-mono text-[10px] uppercase tracking-[0.25em] border border-foreground/20 px-3 py-1.5">
              Est. 2014 · Certified Organic
            </span>
            <h1 className="font-display font-black text-[3.5rem] sm:text-[5rem] md:text-[7rem] lg:text-[9rem] leading-[0.82] tracking-[-0.06em]">
              SLOW
              <br />
              FERMENTED.
              <br />
              <span className="italic font-light">stone&nbsp;baked.</span>
            </h1>
            <p className="max-w-[52ch] text-lg text-muted-foreground">
              The scent of flour dust and rising yeast at dawn. We honor the old ways — heritage
              grains, natural ferments, wood-stoked ovens — for bread that nourishes the body and
              the neighborhood.
            </p>
            <div className="flex flex-wrap gap-3" id="order">
              <a
                href="#products"
                className="group inline-flex items-center gap-3 bg-foreground text-background px-7 py-4 text-[11px] font-bold uppercase tracking-[0.22em] hover:bg-foreground/85 transition-colors"
              >
                View Today's Bake
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </a>
              <a
                href="#locations"
                className="inline-flex items-center gap-3 border border-foreground px-7 py-4 text-[11px] font-bold uppercase tracking-[0.22em] hover:bg-foreground hover:text-background transition-colors"
              >
                Find a Counter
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
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Loaf №42</p>
                <p className="font-display font-bold text-sm">Country Levain · 36h</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE STRIP */}
      <section className="border-b border-border py-6 overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 flex flex-wrap gap-x-12 gap-y-2 justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
          <span>Organic Flour</span>
          <span>·</span>
          <span>Wood-Fired Oven</span>
          <span>·</span>
          <span>Local Dairy</span>
          <span>·</span>
          <span>Zero Additives</span>
          <span>·</span>
          <span>Baked Daily 4am</span>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="px-6 py-24 md:py-32 border-b border-border">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between md:items-end gap-6 mb-16 md:mb-24">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-4">
                Section (01) — Provisions
              </p>
              <h2 className="font-display font-black text-5xl md:text-7xl tracking-[-0.05em] leading-[0.9] max-w-3xl">
                THE COUNTER, BAKED THIS MORNING.
              </h2>
            </div>
            <p className="max-w-sm text-sm text-muted-foreground">
              Six staples, made from scratch, every single day. Sourced from farms we know by name.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {PRODUCTS.map((p, i) => (
              <article key={p.name} className="group hover-grow">
                <div className="aspect-square overflow-hidden bg-muted mb-5">
                  <img
                    src={p.img}
                    alt={p.name}
                    width={800}
                    height={800}
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-baseline justify-between gap-4 mb-2">
                  <h3 className="font-display font-bold text-2xl tracking-tight">{p.name}</h3>
                  <span className="font-mono text-xs text-muted-foreground whitespace-nowrap">{p.price}</span>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-[40ch]">{p.blurb}</p>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground mt-3">
                  Item · 0{i + 1}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES — inverted */}
      <section id="services" className="px-6 py-24 md:py-32 bg-foreground text-background">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid md:grid-cols-12 gap-12 mb-20">
            <div className="md:col-span-7">
              <p className="font-mono text-[10px] uppercase tracking-[0.25em] opacity-60 mb-4">
                Section (02) — Services
              </p>
              <h2 className="font-display font-black text-5xl md:text-8xl tracking-[-0.05em] leading-[0.85]">
                THREE WAYS
                <br />
                TO GET IT
                <br />
                <span className="italic font-light">while it's warm.</span>
              </h2>
            </div>
            <p className="md:col-span-5 md:pt-8 text-base opacity-70 max-w-md">
              Built around how you actually live. Order from your phone, swing by the drive-thru,
              or wake up to a paper bag at your door.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-px bg-background/10">
            {SERVICES.map((s) => (
              <div key={s.title} className="bg-foreground p-8 md:p-10 space-y-6 min-h-[280px] flex flex-col">
                <span className="font-mono text-[10px] uppercase tracking-[0.25em] opacity-50">{s.tag}</span>
                <h3 className="font-display font-black text-3xl md:text-4xl tracking-tight">{s.title}</h3>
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
            Section (03) — Said by the neighborhood
          </p>
          <div className="grid md:grid-cols-3 gap-12">
            {TESTIMONIALS.map((t) => (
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
              Section (04) — Locations
            </p>
            <h2 className="font-display font-black text-5xl md:text-7xl tracking-[-0.05em] leading-[0.9]">
              OUR OVENS
              <br />
              AROUND TOWN.
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-2">
              {LOCATIONS.map((loc, i) => (
                <div key={loc.name} className="border-t border-foreground py-6 group">
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-3">
                    0{i + 1}
                  </p>
                  <h3 className="font-display font-bold text-2xl tracking-tight mb-2">{loc.name}</h3>
                  <p className="text-base text-foreground/80">{loc.address}</p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground mt-2">
                    {loc.hours}
                  </p>
                </div>
              ))}
              <div className="border-t border-foreground pt-6">
                <p className="text-xs text-muted-foreground">
                  More counters opening soon. Featured locations are editable from the map config.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="aspect-[4/5] lg:aspect-auto lg:h-full min-h-[500px] border border-foreground overflow-hidden bg-muted">
                <iframe
                  title="Rugre Bakery locations map"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=30.00%2C-22.37%2C30.08%2C-22.30&amp;layer=mapnik"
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
            BREAD,
            <br />
            <span className="italic font-light">on your terms.</span>
          </h2>
          <a
            href="#order"
            className="inline-flex items-center gap-3 mt-12 bg-foreground text-background px-10 py-5 text-[11px] font-bold uppercase tracking-[0.25em] hover:bg-foreground/85 transition-colors"
          >
            Start Your Order →
          </a>
        </div>
      </section>

      <ContactSection />

      <SiteFooter />
    </div>
  );
}
