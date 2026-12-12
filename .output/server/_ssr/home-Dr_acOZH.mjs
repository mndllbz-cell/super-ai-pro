import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { i as useLanguage } from "./i18n-DxxBMpyU.mjs";
import { t as BentoGrid } from "./BentoGrid-Cg8sNpmT.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/home-Dr_acOZH.js
var import_jsx_runtime = require_jsx_runtime();
function HomePage() {
	const { t } = useLanguage();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-background text-foreground",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BentoGrid, {})
	});
}
//#endregion
export { HomePage as component };
