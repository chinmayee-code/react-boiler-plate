import { ThemeProvider as NextThemesProvider, type ThemeProviderProps } from "next-themes";

/**
 * Global theme provider powered by next-themes.
 * Keeps light/dark/system state and applies a `class` on the root element
 * so our CSS variables (see global.css) can switch seamlessly.
 */
export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
	return (
		<NextThemesProvider
			attribute="class"
			defaultTheme="system"
			enableSystem
			disableTransitionOnChange
			{...props}
		>
			{children}
		</NextThemesProvider>
	);
}
