import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service — Rugre Bakery" },
      {
        name: "description",
        content:
          "The terms under which Rugre Bakery sells products and operates its online ordering, delivery and click & collect services.",
      },
      { property: "og:title", content: "Terms of Service — Rugre Bakery" },
      {
        property: "og:description",
        content: "Terms for ordering and using Rugre Bakery services.",
      },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="max-w-3xl mx-auto px-6 py-24 md:py-32">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-6">
          Legal
        </p>
        <h1 className="font-display font-black text-5xl md:text-7xl tracking-[-0.05em] leading-[0.9] mb-12">
          TERMS OF
          <br />
          SERVICE.
        </h1>
        <div className="space-y-8 text-foreground/80 leading-relaxed">
          <p>
            By placing an order with Rugre Bakery — in-store, by phone, or online — you agree to the
            following terms. We've kept them plain and honest, like our bread.
          </p>

          <Section title="Orders & availability">
            All products are baked in small batches and subject to daily availability. We reserve
            the right to refuse or refund orders we cannot fulfill.
          </Section>

          <Section title="Pricing">
            Prices are displayed in local currency and include applicable taxes. We may adjust
            prices seasonally based on the cost of organic ingredients.
          </Section>

          <Section title="Delivery & collection">
            Delivery windows are best-effort and depend on weather, traffic, and the bake schedule.
            For click & collect orders, we hold your bag for up to 4 hours after the chosen pickup
            time.
          </Section>

          <Section title="Allergens">
            Our kitchen handles wheat, rye, dairy, eggs and nuts. While we follow strict procedures,
            we cannot guarantee zero cross-contact. Please check the allergen note on each product
            page.
          </Section>

          <Section title="Refunds">
            If anything you receive isn't fresh or doesn't match your order, write to us within 24
            hours and we'll make it right — a replacement, store credit, or refund. Your choice.
          </Section>

          <Section title="Liability">
            Our liability is limited to the value of the order placed. Nothing in these terms limits
            rights you may have under applicable consumer law.
          </Section>

          <p className="font-mono text-xs text-muted-foreground pt-8 border-t border-border">
            Last updated:{" "}
            {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long" })}
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-border pt-8">
      <h2 className="font-display font-bold text-2xl tracking-tight mb-4">{title}</h2>
      <div className="text-base">{children}</div>
    </div>
  );
}
