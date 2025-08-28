
import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en/translation.json";
import fr from "./locales/en/fr/translation.json";
import ar from "./locales/en/fr/ar/translation.json";

const saved = localStorage.getItem("lng");
const guess =
  saved ||
  (navigator.language || "en").slice(0, 2); // "en", "fr", "ar" if possible

i18n
  .use(initReactI18next)
  .init({
    resources: { en: { translation: en }, fr: { translation: fr }, ar: { translation: ar } },
    lng: ["en", "fr", "ar"].includes(guess) ? guess : "en",
    fallbackLng: "en",
    interpolation: { escapeValue: false },
  });

// handle direction for Arabic
const setDir = (lng) => {
  const dir = lng === "ar" ? "rtl" : "ltr";
  document.documentElement.dir = dir;
  document.documentElement.lang = lng;
};
setDir(i18n.language);
i18n.on("languageChanged", (lng) => {
  localStorage.setItem("lng", lng);
  setDir(lng);
});

export default i18n;
