import { Link, useLocation } from "@tanstack/react-router";
import { UserRound } from "lucide-react";
import { useCart } from "@/lib/cart";
import { useAuth } from "@/lib/auth";
import { LanguageSwitch, useLanguage } from "@/lib/language";
import { translations } from "@/lib/translations";

export function SiteHeader() {
  const { count } = useCart();
  const { account } = useAuth();
  const { language } = useLanguage();
  const copy = translations[language];
  const location = useLocation();
  const isHome = location.pathname === "/";
  const showCart = !isHome;

  return (
    <header className="sticky top-0 z-50 bg-background/85 backdrop-blur-md border-b border-border">
      <div className="max-w-[1400px] mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="font-display text-2xl font-black tracking-tighter">
          RUGRE<span className="text-foreground/30">.</span>
        </Link>
        <nav className="hidden md:flex gap-10 text-[11px] font-bold uppercase tracking-[0.2em]">
          <a href="/#products" className="hover:opacity-60 transition-opacity">
            {copy.nav.products}
          </a>
          <a href="/#services" className="hover:opacity-60 transition-opacity">
            {copy.nav.services}
          </a>
          <a href="/#locations" className="hover:opacity-60 transition-opacity">
            {copy.nav.locations}
          </a>
          <Link to="/careers" className="hover:opacity-60 transition-opacity">
            {copy.nav.careers}
          </Link>
          <Link to="/about" className="hover:opacity-60 transition-opacity">
            {copy.nav.about}
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          {showCart && (
            <Link
              to="/cart"
              className="relative inline-flex items-center gap-2 border border-foreground px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.22em] hover:bg-foreground hover:text-background transition-colors"
            >
              {copy.header.cart}
              {count > 0 && (
                <span className="ml-1 inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 bg-foreground text-background text-[10px] font-bold leading-none">
                  {count}
                </span>
              )}
            </Link>
          )}
          <Link
            to="/account"
            className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-muted-foreground hover:text-foreground transition-colors"
          >
            <UserRound className="w-4 h-4" strokeWidth={1.5} aria-hidden />
            <span className="hidden sm:inline max-w-[10ch] truncate">
              {account ? account.name.split(" ")[0] : copy.header.account}
            </span>
          </Link>
          <Link
            to="/order"
            className="bg-foreground text-background px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.22em] hover:bg-foreground/80 transition-colors"
          >
            {copy.header.orderOnline}
          </Link>
          <LanguageSwitch />
        </div>
      </div>
    </header>
  );
}
