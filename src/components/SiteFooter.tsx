import { Link } from "@tanstack/react-router";
import { useLanguage } from "@/lib/language";
import { translations } from "@/lib/translations";

export function SiteFooter() {
  const { language } = useLanguage();
  const copy = translations[language];

  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-[1400px] mx-auto px-6 py-20">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-6">
            <div className="font-display text-6xl md:text-8xl font-black tracking-[-0.06em] leading-[0.85]">
              {copy.footer.bakedA}
              <br />
              {copy.footer.bakedB}
            </div>
            <p className="text-sm text-muted-foreground mt-6 max-w-sm">{copy.footer.tagline}</p>
          </div>
          <div className="md:col-span-3 space-y-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
              {copy.footer.visit}
            </p>
            <Link to="/about" className="block text-sm hover:opacity-60">
              {copy.nav.about}
            </Link>
            <a href="/#locations" className="block text-sm hover:opacity-60">
              {copy.nav.locations}
            </a>
            <a href="/#services" className="block text-sm hover:opacity-60">
              {copy.nav.services}
            </a>
            <a href="/#order" className="block text-sm hover:opacity-60">
              {copy.header.orderOnline.replace(" →", "")}
            </a>
            <Link to="/careers" className="block text-sm hover:opacity-60">
              {copy.nav.careers}
            </Link>
          </div>
          <div className="md:col-span-3 space-y-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
              {copy.footer.legal}
            </p>
            <Link to="/privacy" className="block text-sm hover:opacity-60">
              {copy.footer.privacy}
            </Link>
            <Link to="/terms" className="block text-sm hover:opacity-60">
              {copy.footer.terms}
            </Link>
            <a href="mailto:hello@rugre.bakery" className="block text-sm hover:opacity-60">
              hello@rugre.bakery
            </a>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between gap-4 text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground">
          <span>© {new Date().getFullYear()} Rugre Bakery</span>
          <span>{copy.footer.motto}</span>
        </div>
      </div>
    </footer>
  );
}
