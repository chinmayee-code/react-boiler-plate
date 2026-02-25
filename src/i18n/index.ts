import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import { en } from "./locales/en";
import { hi } from "./locales/hi";

import { languageState, useLanguageStore } from "@/hooks/store/language";
import { FALLBACK_LANGUAGE, SupportedLanguageCode } from "@/config/i18n";

export const supportedLanguages = [
	{ code: "en", label: en["language.english"], nativeLabel: "English" },
	{ code: "hi", label: hi["language.hindi"], nativeLabel: "हिन्दी" }
] as const;

const resources = {
	en: { translation: en },
	hi: { translation: hi }
};

const resolveInitialLanguage = (): SupportedLanguageCode => {
	if (typeof window === "undefined") return FALLBACK_LANGUAGE;

	const stored = languageState().language;
	if (stored && supportedLanguages.some((lang) => lang.code === stored)) {
		return stored;
	}

	const browserLang = window.navigator?.language?.split("-")[0] as
		| SupportedLanguageCode
		| undefined;
	if (browserLang && supportedLanguages.some((lang) => lang.code === browserLang)) {
		return browserLang;
	}

	return FALLBACK_LANGUAGE;
};

export const changeAppLanguage = (language: SupportedLanguageCode) => {
	const target = supportedLanguages.some((lang) => lang.code === language)
		? language
		: FALLBACK_LANGUAGE;
	void i18n.changeLanguage(target);
	useLanguageStore.getState().setLanguage(target);
};

i18n.use(initReactI18next).init({
	resources,
	lng: resolveInitialLanguage(),
	fallbackLng: FALLBACK_LANGUAGE,
	supportedLngs: supportedLanguages.map((lang) => lang.code),
	interpolation: {
		escapeValue: false
	},
	returnNull: false
});

export { i18n };
export default i18n;
