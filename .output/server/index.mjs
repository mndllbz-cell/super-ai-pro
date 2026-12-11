globalThis.__nitro_main__ = import.meta.url;
import { r as FastResponse } from "./_libs/h3-v2+rou3+srvx+unenv.mjs";
import { i as HTTPError, n as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/favicon.svg": {
		"type": "image/svg+xml",
		"etag": "\"15c-yPurf7IjzvQNCYc2Xrg1P0x/stM\"",
		"mtime": "2026-12-11T13:48:00.100Z",
		"size": 348,
		"path": "../public/favicon.svg"
	},
	"/assets/AppShell-jzj30Gix.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"37d7-7cdVZUmlcNp9G4k+Zi4ajfevWHg\"",
		"mtime": "2026-12-11T13:47:59.012Z",
		"size": 14295,
		"path": "../public/assets/AppShell-jzj30Gix.js"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0\"",
		"mtime": "2026-12-11T13:48:00.100Z",
		"size": 160,
		"path": "../public/robots.txt"
	},
	"/assets/ChatWelcome-DWc4pZIm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"227d6-3EC2H+QWeughu3ktOGyvI6IgNV4\"",
		"mtime": "2026-12-11T13:47:59.012Z",
		"size": 141270,
		"path": "../public/assets/ChatWelcome-DWc4pZIm.js"
	},
	"/assets/account-6WXfiCTS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"be7-h2HvTlxkBJH5dEp7+o2flnym3r0\"",
		"mtime": "2026-12-11T13:47:59.012Z",
		"size": 3047,
		"path": "../public/assets/account-6WXfiCTS.js"
	},
	"/assets/TopControls-pCDbYhpb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21bf4-tqOhqTFRq4Pw7nePkNCNT2Tz6I0\"",
		"mtime": "2026-12-11T13:47:59.012Z",
		"size": 138228,
		"path": "../public/assets/TopControls-pCDbYhpb.js"
	},
	"/assets/arrow-left-B13E2PTz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a0-oVlb7PJwjoVVIaumZtSZRbTsClM\"",
		"mtime": "2026-12-11T13:47:59.012Z",
		"size": 160,
		"path": "../public/assets/arrow-left-B13E2PTz.js"
	},
	"/assets/auth-CcNw9O9K.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"49b7-rrEhmMAwO4QwlhXcivuAGuzoDZA\"",
		"mtime": "2026-12-11T13:47:59.012Z",
		"size": 18871,
		"path": "../public/assets/auth-CcNw9O9K.js"
	},
	"/assets/chat-B46OrYnw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a46-AVzYqBFN8Y/e0wxLwYammf/AOE0\"",
		"mtime": "2026-12-11T13:47:59.012Z",
		"size": 6726,
		"path": "../public/assets/chat-B46OrYnw.js"
	},
	"/assets/chat-BGsK2Dip.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a02-4bUEAVandjgPHH0tPCXve0+wppQ\"",
		"mtime": "2026-12-11T13:47:59.012Z",
		"size": 6658,
		"path": "../public/assets/chat-BGsK2Dip.js"
	},
	"/assets/chat-queries-Cvp0XDdy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"40f6-7IrtjTWk+t5an7mi0TWN7VP8xY8\"",
		"mtime": "2026-12-11T13:47:59.012Z",
		"size": 16630,
		"path": "../public/assets/chat-queries-Cvp0XDdy.js"
	},
	"/assets/client-DBvxEcL3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"369f2-/HzxjPuSkjEKvb7N88To7T8tO6Y\"",
		"mtime": "2026-12-11T13:47:59.012Z",
		"size": 223730,
		"path": "../public/assets/client-DBvxEcL3.js"
	},
	"/assets/create-B430Tcih.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8a58-hzmJaJtIk1gVObLymgbLQp1pN3I\"",
		"mtime": "2026-12-11T13:47:59.012Z",
		"size": 35416,
		"path": "../public/assets/create-B430Tcih.js"
	},
	"/assets/crown-f2d53xOR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"165-1XJNRP4obJZ/96GL23aVvE2NQcU\"",
		"mtime": "2026-12-11T13:47:59.012Z",
		"size": 357,
		"path": "../public/assets/crown-f2d53xOR.js"
	},
	"/assets/debug-error-DJ7LAi8J.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"26-SoFMfAHVJ5oqB5t+mpFRoQvFIoc\"",
		"mtime": "2026-12-11T13:47:59.012Z",
		"size": 38,
		"path": "../public/assets/debug-error-DJ7LAi8J.js"
	},
	"/assets/guest-YWiuuuIW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2295-vSs6noYlAzqOchLWwfJvBUnrOks\"",
		"mtime": "2026-12-11T13:47:59.012Z",
		"size": 8853,
		"path": "../public/assets/guest-YWiuuuIW.js"
	},
	"/assets/home-joK1mD6-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a5-7ByuOgPBvrYx+UL49PiKoEX1/S4\"",
		"mtime": "2026-12-11T13:47:59.012Z",
		"size": 421,
		"path": "../public/assets/home-joK1mD6-.js"
	},
	"/assets/image-generation-CJ-wgIgC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d9b2-VDmDCcVIz2vTIZEIuOD7b4sTfvE\"",
		"mtime": "2026-12-11T13:47:59.012Z",
		"size": 317874,
		"path": "../public/assets/image-generation-CJ-wgIgC.js"
	},
	"/assets/index-C57Ii3aQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"45bc7-g0Hh93wFKd1Cp4Lx16EX9xebw8Y\"",
		"mtime": "2026-12-11T13:47:59.011Z",
		"size": 285639,
		"path": "../public/assets/index-C57Ii3aQ.js"
	},
	"/assets/label-DMoKfeRn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"486-P987UWFic1nHUmFu9ixra6C6M9U\"",
		"mtime": "2026-12-11T13:47:59.013Z",
		"size": 1158,
		"path": "../public/assets/label-DMoKfeRn.js"
	},
	"/assets/matchContext-CL_VVrKh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10b36-1jwWzg5Hkuck6v0l/Js+N32YB5E\"",
		"mtime": "2026-12-11T13:47:59.013Z",
		"size": 68406,
		"path": "../public/assets/matchContext-CL_VVrKh.js"
	},
	"/assets/plans-ByYo0RWz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"328-gJ0qG8VFlHzf1sRtvaTHpB70UjM\"",
		"mtime": "2026-12-11T13:47:59.013Z",
		"size": 808,
		"path": "../public/assets/plans-ByYo0RWz.js"
	},
	"/assets/reset-password-BjbWqkE-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bc4-+VbaHAHXzlyO0lUY3mwn2btH4pw\"",
		"mtime": "2026-12-11T13:47:59.013Z",
		"size": 3012,
		"path": "../public/assets/reset-password-BjbWqkE-.js"
	},
	"/assets/route-9yNrRQHv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"89-NfrIJBbJPkTAxtZ61KxdNhwAXTo\"",
		"mtime": "2026-12-11T13:47:59.013Z",
		"size": 137,
		"path": "../public/assets/route-9yNrRQHv.js"
	},
	"/assets/i18n-CBFXSqgi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bf9e-GsZO1B1XWxwolWkr+PLf3gCa+7I\"",
		"mtime": "2026-12-11T13:47:59.012Z",
		"size": 49054,
		"path": "../public/assets/i18n-CBFXSqgi.js"
	},
	"/assets/sparkles-BeaVS8m_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e9-AX1pF9lJ1DwKeDrBfWb3BYcwu7Y\"",
		"mtime": "2026-12-11T13:47:59.013Z",
		"size": 489,
		"path": "../public/assets/sparkles-BeaVS8m_.js"
	},
	"/assets/styles-nFAqXVV6.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1bd24-c31n1LjDoJG5LVOQF+Kxc4sDPec\"",
		"mtime": "2026-12-11T13:47:59.013Z",
		"size": 113956,
		"path": "../public/assets/styles-nFAqXVV6.css"
	},
	"/assets/theme-C7UAXHwH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9839-0zIL6cq9IujDeIOPOZF3r4Q7Vc8\"",
		"mtime": "2026-12-11T13:47:59.013Z",
		"size": 38969,
		"path": "../public/assets/theme-C7UAXHwH.js"
	},
	"/assets/upgrade-D6HRuMHe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"115a-UAqEvGyPCY9RRjcdKh3Ow9fykiM\"",
		"mtime": "2026-12-11T13:47:59.013Z",
		"size": 4442,
		"path": "../public/assets/upgrade-D6HRuMHe.js"
	},
	"/assets/useSelector-CZcLtMaP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"761-dL295F788va0er/Tq/JPAIRRhnI\"",
		"mtime": "2026-12-11T13:47:59.013Z",
		"size": 1889,
		"path": "../public/assets/useSelector-CZcLtMaP.js"
	},
	"/assets/wand-sparkles-DzL21lKv.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1fc-E1EcSwQC+W+aPm6hKz+u/dcrKPw\"",
		"mtime": "2026-12-11T13:47:59.013Z",
		"size": 508,
		"path": "../public/assets/wand-sparkles-DzL21lKv.js"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_25EwQ6 = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_25EwQ6
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
