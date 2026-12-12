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
		"mtime": "2026-12-12T20:05:57.991Z",
		"size": 348,
		"path": "../public/favicon.svg"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"a0-CKGXSIe7TSsqDTmGm/nY1t/o5d0\"",
		"mtime": "2026-12-12T20:05:57.991Z",
		"size": 160,
		"path": "../public/robots.txt"
	},
	"/assets/AppShell-wdto2eZ0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36be-3BGXgtxkK1LYWGFF/qGrjXkCgZo\"",
		"mtime": "2026-12-12T20:05:57.052Z",
		"size": 14014,
		"path": "../public/assets/AppShell-wdto2eZ0.js"
	},
	"/assets/BentoGrid-C_CFymdN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c02-nK1olGRrfcv9ze8NuJX4rePrANs\"",
		"mtime": "2026-12-12T20:05:57.053Z",
		"size": 7170,
		"path": "../public/assets/BentoGrid-C_CFymdN.js"
	},
	"/assets/TopControls-I1UOYSgK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"18e7a-nt7MCUBTA4C5V1EDn/0Yawe2ViY\"",
		"mtime": "2026-12-12T20:05:57.053Z",
		"size": 102010,
		"path": "../public/assets/TopControls-I1UOYSgK.js"
	},
	"/assets/account-B1480EyE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"be8-jxQkKCj7vFGHxgiccnNG0Jj983w\"",
		"mtime": "2026-12-12T20:05:57.053Z",
		"size": 3048,
		"path": "../public/assets/account-B1480EyE.js"
	},
	"/assets/arrow-left-CJtbkZK3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"9b-NoxkzOHvzrb6dc8Gi3VzUimeVsg\"",
		"mtime": "2026-12-12T20:05:57.053Z",
		"size": 155,
		"path": "../public/assets/arrow-left-CJtbkZK3.js"
	},
	"/assets/auth-BFDqFPEI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"49d9-5yPnjNqOIQ8XYqbuIc09fRCs2Yg\"",
		"mtime": "2026-12-12T20:05:57.053Z",
		"size": 18905,
		"path": "../public/assets/auth-BFDqFPEI.js"
	},
	"/assets/button-BnIf2Qi9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8d24-xXXLxTDo2l14xQMF0cMctCmMUAs\"",
		"mtime": "2026-12-12T20:05:57.053Z",
		"size": 36132,
		"path": "../public/assets/button-BnIf2Qi9.js"
	},
	"/assets/chat-CQPRTu5F.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a45-1nFXzgLXTr2Cvobir8rw8CG92TM\"",
		"mtime": "2026-12-12T20:05:57.053Z",
		"size": 6725,
		"path": "../public/assets/chat-CQPRTu5F.js"
	},
	"/assets/chat-D8LB1u-v.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1aaf-Bue6Ro+GT5nwCCFTwx6E+k6kb8o\"",
		"mtime": "2026-12-12T20:05:57.053Z",
		"size": 6831,
		"path": "../public/assets/chat-D8LB1u-v.js"
	},
	"/assets/chat-queries-CcGODAWJ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"40f5-xKFYo2nDcW6BIhKtEBJ5E59O/rE\"",
		"mtime": "2026-12-12T20:05:57.053Z",
		"size": 16629,
		"path": "../public/assets/chat-queries-CcGODAWJ.js"
	},
	"/assets/client-DL1ghrti.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"36a14-55RKeaVVRyrFcbmHgRmYttR82kY\"",
		"mtime": "2026-12-12T20:05:57.053Z",
		"size": 223764,
		"path": "../public/assets/client-DL1ghrti.js"
	},
	"/assets/create-BjssKTrt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8a5e-xZAjQLRuSg5MzOM6XH/4bg+Ps9w\"",
		"mtime": "2026-12-12T20:05:57.054Z",
		"size": 35422,
		"path": "../public/assets/create-BjssKTrt.js"
	},
	"/assets/crown-DsGcirty.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"160-i2vBKYORO2MzPN82xKowb3+QQAA\"",
		"mtime": "2026-12-12T20:05:57.054Z",
		"size": 352,
		"path": "../public/assets/crown-DsGcirty.js"
	},
	"/assets/debug-error-DJ7LAi8J.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"26-SoFMfAHVJ5oqB5t+mpFRoQvFIoc\"",
		"mtime": "2026-12-12T20:05:57.054Z",
		"size": 38,
		"path": "../public/assets/debug-error-DJ7LAi8J.js"
	},
	"/assets/guest-SQosSk08.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2273-YHLF1hb6yum2clypn7dHGnLUyC0\"",
		"mtime": "2026-12-12T20:05:57.054Z",
		"size": 8819,
		"path": "../public/assets/guest-SQosSk08.js"
	},
	"/assets/home-HJhXTpBP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"126-TxtM/Wnib7S8UWRPpNPXR/UL/B8\"",
		"mtime": "2026-12-12T20:05:57.054Z",
		"size": 294,
		"path": "../public/assets/home-HJhXTpBP.js"
	},
	"/assets/image-generation-CsTcRFgf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d9d3-DgxMdYHRNyK7FTchamGpy8wwKKY\"",
		"mtime": "2026-12-12T20:05:57.054Z",
		"size": 317907,
		"path": "../public/assets/image-generation-CsTcRFgf.js"
	},
	"/assets/index-Ct2t8rgl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"514be-aRUrq4pW8zvKiyvZRwI5v6Rxx5I\"",
		"mtime": "2026-12-12T20:05:57.052Z",
		"size": 332990,
		"path": "../public/assets/index-Ct2t8rgl.js"
	},
	"/assets/jsx-runtime-CXCudH8Z.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"22c5-fGora6XZT3AEeoV3pg8TOqypOPo\"",
		"mtime": "2026-12-12T20:05:57.054Z",
		"size": 8901,
		"path": "../public/assets/jsx-runtime-CXCudH8Z.js"
	},
	"/assets/label-Be-hcJWZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4a7-JGK8hTPOZcVybiaE5z2wrAC5f6w\"",
		"mtime": "2026-12-12T20:05:57.054Z",
		"size": 1191,
		"path": "../public/assets/label-Be-hcJWZ.js"
	},
	"/assets/matchContext-DfisxKJd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e877-yU2o2B2dniVw3HS5Mxwg4GLncu0\"",
		"mtime": "2026-12-12T20:05:57.054Z",
		"size": 59511,
		"path": "../public/assets/matchContext-DfisxKJd.js"
	},
	"/assets/plans-ByYo0RWz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"328-gJ0qG8VFlHzf1sRtvaTHpB70UjM\"",
		"mtime": "2026-12-12T20:05:57.054Z",
		"size": 808,
		"path": "../public/assets/plans-ByYo0RWz.js"
	},
	"/assets/ChatWelcome-4oSnS6Zh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"227e6-1b3Bk7Ur2pUtJWpIZvbypowX0+M\"",
		"mtime": "2026-12-12T20:05:57.053Z",
		"size": 141286,
		"path": "../public/assets/ChatWelcome-4oSnS6Zh.js"
	},
	"/assets/reset-password-B6r2c_Lf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"be6-HU4BG6c2JVyIoLZII7OINka31Ig\"",
		"mtime": "2026-12-12T20:05:57.054Z",
		"size": 3046,
		"path": "../public/assets/reset-password-B6r2c_Lf.js"
	},
	"/assets/route-VHD6Zb84.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8d-whwgkxZ+fazWrImUDrpBzyk0ySU\"",
		"mtime": "2026-12-12T20:05:57.054Z",
		"size": 141,
		"path": "../public/assets/route-VHD6Zb84.js"
	},
	"/assets/routes-CLc609wd.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8c-DlcHDqhkmnrcLmpfSjNjaBKXhhE\"",
		"mtime": "2026-12-12T20:05:57.054Z",
		"size": 140,
		"path": "../public/assets/routes-CLc609wd.js"
	},
	"/assets/sparkles-4_WYorq2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e4-s5hel2lwNxATjW/hiT0aQ+D2UpA\"",
		"mtime": "2026-12-12T20:05:57.054Z",
		"size": 484,
		"path": "../public/assets/sparkles-4_WYorq2.js"
	},
	"/assets/styles-DNOJ8v_8.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1ccbf-Yy5oYpOglbGs5lfbf6TjLlarQJc\"",
		"mtime": "2026-12-12T20:05:57.054Z",
		"size": 117951,
		"path": "../public/assets/styles-DNOJ8v_8.css"
	},
	"/assets/upgrade-D09PS95v.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1156-oWC2n0JmCRy2UNmHaqwTg9wliHk\"",
		"mtime": "2026-12-12T20:05:57.054Z",
		"size": 4438,
		"path": "../public/assets/upgrade-D09PS95v.js"
	},
	"/assets/useSelector-DoFJYpky.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"760-zCZRjnLARkTBvD2x0kUGTerjuUQ\"",
		"mtime": "2026-12-12T20:05:57.054Z",
		"size": 1888,
		"path": "../public/assets/useSelector-DoFJYpky.js"
	},
	"/assets/user-B5C4ptj7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16e-r+pCC5ZfUgDwrFfPRFX8SctABBM\"",
		"mtime": "2026-12-12T20:05:57.054Z",
		"size": 366,
		"path": "../public/assets/user-B5C4ptj7.js"
	},
	"/assets/theme-Bv_rKylR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a85d-dURmA9sjrxNf4YEhyp8k37Cmbcg\"",
		"mtime": "2026-12-12T20:05:57.054Z",
		"size": 43101,
		"path": "../public/assets/theme-Bv_rKylR.js"
	},
	"/assets/wand-sparkles-D0za0j43.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f7-E1IUa8bCF5Zn3bCLMeMquP9knrI\"",
		"mtime": "2026-12-12T20:05:57.054Z",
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
