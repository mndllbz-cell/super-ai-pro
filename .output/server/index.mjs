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
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0\"",
		"mtime": "2026-12-12T19:23:02.316Z",
		"size": 160,
		"path": "../public/robots.txt"
	},
	"/favicon.svg": {
		"type": "image/svg+xml",
		"etag": "\"15c-yPurf7IjzvQNCYc2Xrg1P0x/stM\"",
		"mtime": "2026-12-12T19:23:02.315Z",
		"size": 348,
		"path": "../public/favicon.svg"
	},
	"/assets/AppShell-CCNLP65F.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36fc-EIhyObZHWBwtePlXMMUMhx87WlM\"",
		"mtime": "2026-12-12T19:23:01.343Z",
		"size": 14076,
		"path": "../public/assets/AppShell-CCNLP65F.js"
	},
	"/assets/BentoGrid-BEUIdGw-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c2c-P/XZnKM3g39u7T0A4qkZ0OWga+I\"",
		"mtime": "2026-12-12T19:23:01.343Z",
		"size": 7212,
		"path": "../public/assets/BentoGrid-BEUIdGw-.js"
	},
	"/assets/ChatWelcome-3PanNPig.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"227ee-ilRoKzTXBtNYOBsxovKcQ8ghOdI\"",
		"mtime": "2026-12-12T19:23:01.344Z",
		"size": 141294,
		"path": "../public/assets/ChatWelcome-3PanNPig.js"
	},
	"/assets/TopControls-DHqEAPLs.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"18e7a-Bg8WQuOIw3F/CZtxFacYjt6g0zQ\"",
		"mtime": "2026-12-12T19:23:01.344Z",
		"size": 102010,
		"path": "../public/assets/TopControls-DHqEAPLs.js"
	},
	"/assets/account-3VsdKfS6.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"be8-cX11tP8+/mVn2JZ/08HGhSZT4D8\"",
		"mtime": "2026-12-12T19:23:01.344Z",
		"size": 3048,
		"path": "../public/assets/account-3VsdKfS6.js"
	},
	"/assets/arrow-left-CJtbkZK3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9b-NoxkzOHvzrb6dc8Gi3VzUimeVsg\"",
		"mtime": "2026-12-12T19:23:01.344Z",
		"size": 155,
		"path": "../public/assets/arrow-left-CJtbkZK3.js"
	},
	"/assets/auth-wo3BuoTp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"49d9-n/KUiItFYs0p5n/YauT0ZyGJ03o\"",
		"mtime": "2026-12-12T19:23:01.344Z",
		"size": 18905,
		"path": "../public/assets/auth-wo3BuoTp.js"
	},
	"/assets/button-BnIf2Qi9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8d24-xXXLxTDo2l14xQMF0cMctCmMUAs\"",
		"mtime": "2026-12-12T19:23:01.344Z",
		"size": 36132,
		"path": "../public/assets/button-BnIf2Qi9.js"
	},
	"/assets/chat-CIKkzbgZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a45-dTsLZe0FhHKWCBTmv3hLdngIU80\"",
		"mtime": "2026-12-12T19:23:01.344Z",
		"size": 6725,
		"path": "../public/assets/chat-CIKkzbgZ.js"
	},
	"/assets/chat-queries-CcGODAWJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"40f5-xKFYo2nDcW6BIhKtEBJ5E59O/rE\"",
		"mtime": "2026-12-12T19:23:01.344Z",
		"size": 16629,
		"path": "../public/assets/chat-queries-CcGODAWJ.js"
	},
	"/assets/chat-zcz1OOgi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1aaf-Unuetwd4E/viUoDCjGmnspW/y/g\"",
		"mtime": "2026-12-12T19:23:01.344Z",
		"size": 6831,
		"path": "../public/assets/chat-zcz1OOgi.js"
	},
	"/assets/client-DL1ghrti.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36a14-55RKeaVVRyrFcbmHgRmYttR82kY\"",
		"mtime": "2026-12-12T19:23:01.344Z",
		"size": 223764,
		"path": "../public/assets/client-DL1ghrti.js"
	},
	"/assets/create-BpxpCe-S.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8a5e-8AXOKBWhrgOl+tK80leTd9wsw3E\"",
		"mtime": "2026-12-12T19:23:01.344Z",
		"size": 35422,
		"path": "../public/assets/create-BpxpCe-S.js"
	},
	"/assets/crown-DsGcirty.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"160-i2vBKYORO2MzPN82xKowb3+QQAA\"",
		"mtime": "2026-12-12T19:23:01.344Z",
		"size": 352,
		"path": "../public/assets/crown-DsGcirty.js"
	},
	"/assets/debug-error-DJ7LAi8J.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"26-SoFMfAHVJ5oqB5t+mpFRoQvFIoc\"",
		"mtime": "2026-12-12T19:23:01.344Z",
		"size": 38,
		"path": "../public/assets/debug-error-DJ7LAi8J.js"
	},
	"/assets/guest-D1Lcehnc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"22b2-Z6Iv8mUbboiz1z83kFdyy9S1Wb4\"",
		"mtime": "2026-12-12T19:23:01.344Z",
		"size": 8882,
		"path": "../public/assets/guest-D1Lcehnc.js"
	},
	"/assets/home-DMvE11zW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"126-lH93OvONWIK3qoyFnIaM6ubBAsc\"",
		"mtime": "2026-12-12T19:23:01.344Z",
		"size": 294,
		"path": "../public/assets/home-DMvE11zW.js"
	},
	"/assets/image-generation-CW_eLQka.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d9d3-QF3lSUGRbTLX3fJrfU7zNHd8Nk0\"",
		"mtime": "2026-12-12T19:23:01.344Z",
		"size": 317907,
		"path": "../public/assets/image-generation-CW_eLQka.js"
	},
	"/assets/index-GzZM_JhC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"514be-X3zCgzkmzRCUtlFNQuagq0Ja5uQ\"",
		"mtime": "2026-12-12T19:23:01.343Z",
		"size": 332990,
		"path": "../public/assets/index-GzZM_JhC.js"
	},
	"/assets/jsx-runtime-CXCudH8Z.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"22c5-fGora6XZT3AEeoV3pg8TOqypOPo\"",
		"mtime": "2026-12-12T19:23:01.345Z",
		"size": 8901,
		"path": "../public/assets/jsx-runtime-CXCudH8Z.js"
	},
	"/assets/label-C5XTH7HV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4a7-pAVE+S8SMMxcCftOfhu0HVngQtw\"",
		"mtime": "2026-12-12T19:23:01.345Z",
		"size": 1191,
		"path": "../public/assets/label-C5XTH7HV.js"
	},
	"/assets/matchContext-DfisxKJd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e877-yU2o2B2dniVw3HS5Mxwg4GLncu0\"",
		"mtime": "2026-12-12T19:23:01.345Z",
		"size": 59511,
		"path": "../public/assets/matchContext-DfisxKJd.js"
	},
	"/assets/plans-ByYo0RWz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"328-gJ0qG8VFlHzf1sRtvaTHpB70UjM\"",
		"mtime": "2026-12-12T19:23:01.345Z",
		"size": 808,
		"path": "../public/assets/plans-ByYo0RWz.js"
	},
	"/assets/reset-password-BtGhzAyV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"be6-UjYx+qGbIX3Do2wtHZPMZwuSxM8\"",
		"mtime": "2026-12-12T19:23:01.345Z",
		"size": 3046,
		"path": "../public/assets/reset-password-BtGhzAyV.js"
	},
	"/assets/route-CCQHGDVa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8d-ZUIBiv+PZ3xPTaUIHKsLqdmpPJM\"",
		"mtime": "2026-12-12T19:23:01.345Z",
		"size": 141,
		"path": "../public/assets/route-CCQHGDVa.js"
	},
	"/assets/routes-u8yQlTsV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8c-OUX4Zp8oNukbcN0UBq9h4GfHTIQ\"",
		"mtime": "2026-12-12T19:23:01.345Z",
		"size": 140,
		"path": "../public/assets/routes-u8yQlTsV.js"
	},
	"/assets/sparkles-4_WYorq2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e4-s5hel2lwNxATjW/hiT0aQ+D2UpA\"",
		"mtime": "2026-12-12T19:23:01.345Z",
		"size": 484,
		"path": "../public/assets/sparkles-4_WYorq2.js"
	},
	"/assets/styles-CSnSPwir.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1d2b4-N0e9dYSdxGOJ6mPSQG7LGlIyzKw\"",
		"mtime": "2026-12-12T19:23:01.345Z",
		"size": 119476,
		"path": "../public/assets/styles-CSnSPwir.css"
	},
	"/assets/theme-Bv_rKylR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a85d-dURmA9sjrxNf4YEhyp8k37Cmbcg\"",
		"mtime": "2026-12-12T19:23:01.345Z",
		"size": 43101,
		"path": "../public/assets/theme-Bv_rKylR.js"
	},
	"/assets/upgrade-DS1jfWNX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1156-59YlQSgWKbDMlLukIwpLypw2CEY\"",
		"mtime": "2026-12-12T19:23:01.345Z",
		"size": 4438,
		"path": "../public/assets/upgrade-DS1jfWNX.js"
	},
	"/assets/useSelector-DoFJYpky.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"760-zCZRjnLARkTBvD2x0kUGTerjuUQ\"",
		"mtime": "2026-12-12T19:23:01.345Z",
		"size": 1888,
		"path": "../public/assets/useSelector-DoFJYpky.js"
	},
	"/assets/user-B5C4ptj7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16e-r+pCC5ZfUgDwrFfPRFX8SctABBM\"",
		"mtime": "2026-12-12T19:23:01.345Z",
		"size": 366,
		"path": "../public/assets/user-B5C4ptj7.js"
	},
	"/assets/wand-sparkles-D0za0j43.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f7-E1IUa8bCF5Zn3bCLMeMquP9knrI\"",
		"mtime": "2026-12-12T19:23:01.345Z",
		"size": 503,
		"path": "../public/assets/wand-sparkles-D0za0j43.js"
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
