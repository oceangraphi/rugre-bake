import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useEffect } from "react";
import { toast } from "sonner";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useCart } from "@/lib/cart";
import { PRODUCT_BY_ID, PRODUCT_INDEX, type Product } from "@/lib/products";
import { useLanguage } from "@/lib/language";
import { translations, productName, productBlurb } from "@/lib/translations";

export const Route = createFileRoute("/bake/$productId")({
  head: () => ({
    meta: [
      { title: "Chakabikwa — Rugre Bakery" },
      { name: "description", content: "Chakabikwa chinonhuta mangwanani ano." },
    ],
  }),
  component: ProductPage,
});

function ProductPage() {
  const { productId } = Route.useParams();
  const product = PRODUCT_BY_ID[productId];
  if (!product) throw notFound();
  return <ProductView product={product} />;
}

function ProductView({ product }: { product: Product }) {
  const { add } = useCart();
  const { language } = useLanguage();
  const copy = translations[language].product;
  const displayName = productName(language, product.id);
  const index = PRODUCT_INDEX[product.id];
  const Icon = product.icon;

  useEffect(() => {
    document.title = `${displayName} — Rugre Bakery`;
  }, [displayName]);

  const onAdd = () => {
    add(product.name);
    toast.success(copy.added.replace("{x}", displayName));
  };

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-foreground selection:text-background">
      <SiteHeader />

      <section className="px-6 py-8 border-b border-border">
        <div className="max-w-[1400px] mx-auto">
          <Link
            to="/order"
            className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground hover:text-foreground transition-colors"
          >
            {copy.back}
          </Link>
        </div>
      </section>

      <section className="px-6 py-16 md:py-24">
        <div className="max-w-[1400px] mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Visual */}
          <div className="aspect-square border border-border bg-muted flex items-center justify-center relative overflow-hidden">
            <Icon
              strokeWidth={1}
              className="w-40 h-40 md:w-56 md:h-56 text-foreground"
              aria-hidden
            />
            <span className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              {copy.item} · {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          {/* Details */}
          <div className="flex flex-col justify-center max-w-lg">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-4">
              {copy.todaysBake}
            </p>
            <h1 className="font-display font-black text-5xl md:text-7xl tracking-[-0.05em] leading-[0.9]">
              {displayName}
            </h1>
            <div className="font-mono text-lg mt-6">{product.price}</div>
            <p className="text-sm text-muted-foreground leading-relaxed mt-6">
              {productBlurb(language, product.id)}
            </p>

            <div className="mt-10 flex gap-3">
              <button
                type="button"
                onClick={onAdd}
                className="flex-1 bg-foreground text-background px-6 py-4 text-[11px] font-bold uppercase tracking-[0.22em] hover:bg-foreground/85 transition-colors"
              >
                {copy.addToBasket}
              </button>
              <Link
                to="/cart"
                className="border border-foreground px-6 py-4 text-[11px] font-bold uppercase tracking-[0.22em] hover:bg-foreground hover:text-background transition-colors"
              >
                {copy.cart}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Goes well with — curated pairings from the catalogue */}
      {product.pairs.length > 0 && (
        <section className="px-6 py-16 md:py-24 border-t border-border">
          <div className="max-w-[1400px] mx-auto">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-12">
              {copy.goesWellWith}
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
              {product.pairs.map((pairId) => {
                const pair = PRODUCT_BY_ID[pairId];
                if (!pair) return null;
                const PairIcon = pair.icon;
                return (
                  <Link
                    key={pair.id}
                    to="/bake/$productId"
                    params={{ productId: pair.id }}
                    className="group"
                  >
                    <div className="aspect-square overflow-hidden bg-muted mb-4 flex items-center justify-center">
                      <PairIcon
                        strokeWidth={1.25}
                        className="w-16 h-16 text-foreground group-hover:scale-110 transition-transform duration-500"
                        aria-hidden
                      />
                    </div>
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display font-bold text-lg tracking-tight">
                        {productName(language, pair.id)}
                      </h3>
                      <span className="font-mono text-xs text-muted-foreground whitespace-nowrap">
                        {pair.price}
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      )}

      <SiteFooter />
    </div>
  );
}
