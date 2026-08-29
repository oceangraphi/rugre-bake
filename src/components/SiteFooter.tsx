import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="max-w-[1400px] mx-auto px-6 py-20">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-6">
            <div className="font-display text-6xl md:text-8xl font-black tracking-[-0.06em] leading-[0.85]">
              BAKED
              <br />
              AT DAWN.
            </div>
            <p className="text-sm text-muted-foreground mt-6 max-w-sm">
              Rugre Organic Bakery — heritage grains, honest hands, neighborhood ovens.
            </p>
          </div>
          <div className="md:col-span-3 space-y-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
              Visit
            </p>
            <Link to="/about" className="block text-sm hover:opacity-60">
              About
            </Link>
            <a href="/#locations" className="block text-sm hover:opacity-60">
              Locations
            </a>
            <a href="/#services" className="block text-sm hover:opacity-60">
              Services
            </a>
            <a href="/#order" className="block text-sm hover:opacity-60">
              Order Online
            </a>
            <Link to="/careers" className="block text-sm hover:opacity-60">
              Careers
            </Link>
          </div>
          <div className="md:col-span-3 space-y-3">
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted-foreground">
              Legal
            </p>
            <Link to="/privacy" className="block text-sm hover:opacity-60">
              Privacy Policy
            </Link>
            <Link to="/terms" className="block text-sm hover:opacity-60">
              Terms of Service
            </Link>
            <a href="mailto:hello@rugre.bakery" className="block text-sm hover:opacity-60">
              hello@rugre.bakery
            </a>
          </div>
        </div>
        <div className="mt-16 pt-8 border-t border-border flex flex-col md:flex-row justify-between gap-4 text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground">
          <span>© {new Date().getFullYear()} Rugre Bakery</span>
          <span>Sourced with respect. Baked with patience.</span>
        </div>
      </div>
    </footer>
  );
}
