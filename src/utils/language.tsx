import { useEffect, useState, type ReactNode } from "react";
import { LanguageContext, type Language } from "./languageContext";

const STORAGE_KEY = "clinique-denticare-lang";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    if (typeof window === "undefined") return "fr";
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "fr") return saved;
    } catch {
      // Ignore storage access errors
    }
    return "fr";
  });

  useEffect(() => {
    document.documentElement.lang = lang === "fr" ? "fr-CA" : "en-CA";
    document.title =
      lang === "fr"
        ? "Clinique Denticare | Dentiste à Westmount, Montréal"
        : "Clinique Denticare | Dental Clinic in Westmount, Montreal";
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore storage access errors
    }
  }, [lang]);

  const setLang = (next: Language) => setLangState(next);
  const toggleLang = () => setLangState((prev) => (prev === "fr" ? "en" : "fr"));

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}
