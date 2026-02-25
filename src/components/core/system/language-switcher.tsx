import { Globe } from "lucide-react";
import { useTranslation } from "react-i18next";

import { changeAppLanguage, supportedLanguages } from "@/i18n";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { SupportedLanguageCode } from "@/config/i18n";

export function LanguageSwitcher() {
	const { i18n, t } = useTranslation();
	const current = (i18n.language || "en").split("-")[0] as SupportedLanguageCode;

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<Button variant="ghost" size="sm" className="h-9 gap-2 px-3">
					<Globe className="h-4 w-4" />
					<span className="hidden text-sm md:inline">{t("language.label")}</span>
					<span className="text-xs font-semibold uppercase">{current}</span>
				</Button>
			</DropdownMenuTrigger>
			<DropdownMenuContent align="end" className="w-40">
				{supportedLanguages.map((lang) => (
					<DropdownMenuItem
						key={lang.code}
						onClick={() => changeAppLanguage(lang.code)}
						className={lang.code === current ? "font-semibold" : undefined}
					>
						<span className="mr-2 w-6 text-xs uppercase">{lang.code}</span>
						<span className="flex-1">{lang.label}</span>
					</DropdownMenuItem>
				))}
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
