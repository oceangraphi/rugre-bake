import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PRODUCTS } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { useLanguage } from "@/lib/language";
import { translations, productName, productBlurb } from "@/lib/translations";

export const Route = createFileRoute("/order")({
  head: () => ({
    meta: [
      { title: "Order Online — Rugre Bakery" },
      {
        name: "description",
        content:
          "Order today's bake online. Add items to your basket and check out for click & collect or delivery.",
      },
    ],
  }),
  component: OrderPage,
});

function OrderPage() {
  const { add, count } = useCart();
  const { language } = useLanguage();
  const copy = translations[language].order;

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-foreground selection:text-background">
      <SiteHeader />

      {/* HEADER */}
      <section className="px-6 pt-16 pb-12 md:pt-24 md:pb-16 border-b border-border">
        <div className="max-w-[1400px] mx-auto">
          <span className="inline-block font-mono text-[10px] uppercase tracking-[0.25em] border border-foreground/20 px-3 py-1.5 mb-8">
            {copy.badge}
          </span>
          <h1 className="font-display font-black text-[3.5rem] sm:text-[5rem] md:text-[7rem] lg:text-[9rem] leading-[0.82] tracking-[-0.06em]">
            {copy.headingA}
            <br />
            <span className="italic font-light">{copy.headingB}</span>
          </h1>
          <p className="max-w-[52ch] text-lg text-muted-foreground mt-8">{copy.intro}</p>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="px-6 py-24 md:py-32 border-b border-border">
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
              const displayName = productName(language, p.id);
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
                        {displayName}
                      </h3>
                      <span className="font-mono text-xs text-muted-foreground whitespace-nowrap">
                        {p.price}
                      </span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed max-w-[40ch]">
                      {productBlurb(language, p.id)}
                    </p>
                  </Link>
                  <div className="flex items-center justify-between gap-4 mt-4">
                    <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                      {copy.item} · {String(i + 1).padStart(2, "0")}
                    </p>
                    <button
                      onClick={() => {
                        add(p.name);
                        toast.success(copy.added.replace("{x}", displayName));
                      }}
                      className="inline-flex items-center gap-2 bg-foreground text-background px-4 py-2 text-[10px] font-bold uppercase tracking-[0.22em] hover:bg-foreground/85 transition-colors"
                    >
                      {copy.add}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CART CTA */}
      {count > 0 && (
        <section className="px-6 py-12 border-b border-border bg-foreground text-background">
          <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <p className="font-display font-bold text-2xl md:text-3xl tracking-tight">
              {copy.itemsInBasket
                .replace("{n}", String(count))
                .replace("{s}", count === 1 ? "" : "s")}
            </p>
            <Link
              to="/cart"
              className="inline-flex items-center gap-3 bg-background text-foreground px-8 py-4 text-[11px] font-bold uppercase tracking-[0.22em] hover:bg-background/85 transition-colors"
            >
              {copy.reviewCheckout}
            </Link>
          </div>
        </section>
      )}

      <SiteFooter />
    </div>
  );
}
