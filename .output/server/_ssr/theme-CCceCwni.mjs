import { r as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/theme-CCceCwni.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var THEME_STORAGE_KEY = "super_ai_theme";
var ThemeContext = (0, import_react.createContext)({
	theme: "dark",
	setTheme: () => {},
	toggle: () => {}
});
function ThemeProvider({ children }) {
	const [theme, setThemeState] = (0, import_react.useState)(() => {
		if (typeof window === "undefined") return "dark";
		try {
			const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
			if (saved === "dark" || saved === "light") return saved;
		} catch {}
		return "dark";
	});
	(0, import_react.useEffect)(() => {
		document.documentElement.classList.toggle("dark", theme === "dark");
		try {
			window.localStorage.setItem(THEME_STORAGE_KEY, theme);
		} catch {}
	}, [theme]);
	const setTheme = (next) => setThemeState(next);
	const toggle = () => setThemeState((t) => t === "dark" ? "light" : "dark");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ThemeContext.Provider, {
		value: {
			theme,
			setTheme,
			toggle
		},
		children
	});
}
function useTheme() {
	return (0, import_react.useContext)(ThemeContext);
}
//#endregion
export { useTheme as n, ThemeProvider as t };
