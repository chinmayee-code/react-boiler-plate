import { FALLBACK_LANGUAGE, type SupportedLanguageCode } from "@/config/i18n";
import { create } from "zustand";
import { createJSONStorage, persist, type StateStorage } from "zustand/middleware";

type LanguageState = {
	language: SupportedLanguageCode;
	setLanguage: (language: SupportedLanguageCode) => void;
};

// When window/localStorage are unavailable (e.g., SSR), use a no-op storage to avoid crashes.
const fallbackStorage: StateStorage = {
	getItem: () => null,
	setItem: () => {},
	removeItem: () => {}
};

export const useLanguageStore = create<LanguageState>()(
	persist(
		(set) => ({
			language: FALLBACK_LANGUAGE,
			setLanguage: (language) => set({ language })
		}),
		{
			name: "language-store",
			storage: createJSONStorage(() =>
				typeof window === "undefined" ? fallbackStorage : localStorage
			),
			partialize: (state) => ({ language: state.language })
		}
	)
);

export const languageState = () => useLanguageStore.getState();
