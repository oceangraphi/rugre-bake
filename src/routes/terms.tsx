import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { useLanguage } from "@/lib/language";
import { translations } from "@/lib/translations";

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
  const { language } = useLanguage();
  const t = translations[language].legal;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader />
      <main className="max-w-3xl mx-auto px-6 py-24 md:py-32">
        <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-6">
          {t.badge}
        </p>
        <h1 className="font-display font-black text-5xl md:text-7xl tracking-[-0.05em] leading-[0.9] mb-12">
          {t.termsHeadingA}
          <br />
          {t.termsHeadingB}
        </h1>
        <div className="space-y-8 text-foreground/80 leading-relaxed">
          <p>{t.termsIntro}</p>

          {t.termsSections.map((s) => (
            <Section key={s.title} title={s.title}>
              {s.body}
              {s.email && (
                <>
                  {" "}
                  <a href={`mailto:${s.email}`} className="underline">
                    {s.email}
                  </a>
                  .
                </>
              )}
            </Section>
          ))}

          <p className="font-mono text-xs text-muted-foreground pt-8 border-t border-border">
            {t.lastUpdated.replace(
              "{x}",
              new Date().toLocaleDateString(language === "sn" ? "sn-ZW" : "en-US", {
                year: "numeric",
                month: "long",
              }),
            )}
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
