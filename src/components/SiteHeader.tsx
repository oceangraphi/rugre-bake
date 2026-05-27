import { Link } from "@tanstack/react-router";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-border">
      <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="font-display text-2xl font-black tracking-tighter">
          RUGRE<span className="text-foreground/30">.</span>
        </Link>
        <nav className="hidden md:flex gap-10 text-[11px] font-bold uppercase tracking-[0.2em]">
          <a href="/#products" className="hover:opacity-60 transition-opacity">Products</a>
          <a href="/#services" className="hover:opacity-60 transition-opacity">Services</a>
          <a href="/#locations" className="hover:opacity-60 transition-opacity">Locations</a>
          <Link to="/careers" className="hover:opacity-60 transition-opacity">Careers</Link>
        </nav>
        <a
          href="/#order"
          className="bg-foreground text-background px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.22em] hover:bg-foreground/80 transition-colors"
        >
          Order Online →
        </a>
      </div>
    </header>
  );
}
