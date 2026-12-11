import { n as messagesQuery, t as conversationsQuery } from "./chat-queries-CkeGjrWC.mjs";
import { _ as createFileRoute, g as lazyRouteComponent } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/chat-rAcI_stT.js
var $$splitComponentImporter = () => import("./chat-Dii9hkn9.mjs");
var Route = createFileRoute("/_authenticated/chat")({
	validateSearch: (s) => ({
		...typeof s["c"] === "string" ? { c: s["c"] } : {},
		...typeof s["q"] === "string" ? { q: s["q"] } : {}
	}),
	loaderDeps: ({ search }) => ({ c: search.c }),
	loader: async ({ context, deps }) => {
		await Promise.all([context.queryClient.ensureQueryData(conversationsQuery()), context.queryClient.ensureQueryData(messagesQuery(deps.c))]);
	},
	head: () => ({ meta: [
		{ title: "צ'אט — SUPER AI" },
		{
			name: "description",
			content: "שיחה חכמה בעברית: כתיבה, תכנות, לימודים, ניתוח תמונות ומסמכים ומשימות."
		},
		{
			property: "og:title",
			content: "צ'אט — SUPER AI"
		},
		{
			property: "og:description",
			content: "שיחה חכמה בעברית: כתיבה, תכנות, לימודים, ניתוח תמונות ומסמכים ומשימות."
		},
		{
			property: "og:type",
			content: "website"
		},
		{
			name: "twitter:card",
			content: "summary"
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
