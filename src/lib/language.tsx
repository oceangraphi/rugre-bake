import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

export type Language = "en" | "sn";

type LanguageContextValue = {
  language: Language;
  setLanguage: (language: Language) => void;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Shona-only deploy — the `en` dict stays in translations.ts for local
  // use, but the live site always renders `sn`. Re-enable the toggle by
  // restoring the stored-language read + LanguageSwitch in SiteHeader.
  const [language, setLanguage] = useState<Language>("sn");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const storedLanguage = window.localStorage.getItem("rugre-language");
    if (storedLanguage === "en" || storedLanguage === "sn") {
      setLanguage(storedLanguage);
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    window.localStorage.setItem("rugre-language", language);
    document.documentElement.lang = language;
  }, [language, ready]);

  return (
    <LanguageContext.Provider value={{ language, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

// The refresh boundary can safely export hooks alongside provider components.
// eslint-disable-next-line react-refresh/only-export-components
export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}

export function LanguageSwitch() {
  const { language, setLanguage } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language / Mutauro"
      className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em]"
    >
      <button
        type="button"
        onClick={() => setLanguage("en")}
        aria-pressed={language === "en"}
        className={language === "en" ? "text-foreground" : "text-muted-foreground"}
      >
        EN
      </button>
      <span className="text-muted-foreground">/</span>
      <button
        type="button"
        onClick={() => setLanguage("sn")}
        aria-pressed={language === "sn"}
        className={language === "sn" ? "text-foreground" : "text-muted-foreground"}
      >
        SN
      </button>
    </div>
  );
}
