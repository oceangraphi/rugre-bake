import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Rugre Bakery" },
      {
        name: "description",
        content: "How Rugre Bakery handles your personal information, orders and communications.",
      },
      { property: "og:title", content: "Privacy Policy — Rugre Bakery" },
      {
        property: "og:description",
        content: "How Rugre Bakery handles your personal information.",
      },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="max-w-3xl mx-auto px-6 py-24 md:py-32">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-6">
          Legal
        </p>
        <h1 className="font-display font-black text-5xl md:text-7xl tracking-[-0.05em] leading-[0.9] mb-12">
          PRIVACY
          <br />
          POLICY.
        </h1>
        <div className="prose-style space-y-8 text-foreground/80 leading-relaxed">
          <p>
            At Rugre Bakery, we believe trust is the most important ingredient. This policy explains
            what information we collect when you visit our shops, order online, or sign up for our
            newsletter — and how we protect it.
          </p>

          <Section title="What we collect">
            When you place an order or create an account, we collect your name, contact details,
            delivery address, and order history. For drive-thru and in-store visits we don't track
            you personally.
          </Section>

          <Section title="How we use it">
            To bake and deliver your order, to send order confirmations, to follow up on questions,
            and — only if you opt in — to send occasional news about seasonal bakes.
          </Section>

          <Section title="What we never do">
            We do not sell your data. We do not share it with advertisers. We do not store payment
            card numbers on our servers — payments are handled by trusted processors.
          </Section>

          <Section title="Your rights">
            You may request a copy of your data, ask us to correct it, or delete your account at any
            time by writing to{" "}
            <a href="mailto:hello@rugre.bakery" className="underline">
              hello@rugre.bakery
            </a>
            .
          </Section>

          <Section title="Cookies">
            We use only the cookies required to make our site work, plus anonymous analytics to
            understand which loaves you love.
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
