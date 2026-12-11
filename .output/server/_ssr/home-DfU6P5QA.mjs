import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { i as useLanguage } from "./i18n-D1N4rWb0.mjs";
import { y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/home-DfU6P5QA.js
var import_jsx_runtime = require_jsx_runtime();
function HomePage() {
	const { t } = useLanguage();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "דף הבית של SUPER AI" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "ברוכים הבאים לבינה המלאכותית בעברית" }),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
			to: "/chat",
			className: "btn btn-primary",
			children: "פתח צ'אט"
		})
	] });
}
//#endregion
export { HomePage as component };
