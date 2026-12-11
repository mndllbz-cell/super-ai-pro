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
		"mtime": "2026-12-11T13:25:13.582Z",
		"size": 160,
		"path": "../public/robots.txt"
	},
	"/favicon.svg": {
		"type": "image/svg+xml",
		"etag": "\"15c-yPurf7IjzvQNCYc2Xrg1P0x/stM\"",
		"mtime": "2026-12-11T13:25:13.581Z",
		"size": 348,
		"path": "../public/favicon.svg"
	},
	"/assets/AppShell-C4uLcgQi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"37b7-CvWwhJhVxtk+nbWg7CXFjhEJbq4\"",
		"mtime": "2026-12-11T13:25:12.600Z",
		"size": 14263,
		"path": "../public/assets/AppShell-C4uLcgQi.js"
	},
	"/assets/ChatWelcome-BYKsXBAt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"227b1-dwtOuz7XH8To0gEVjddkKx/zGRA\"",
		"mtime": "2026-12-11T13:25:12.600Z",
		"size": 141233,
		"path": "../public/assets/ChatWelcome-BYKsXBAt.js"
	},
	"/assets/TopControls-D6UdZGdD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"21bd9-LoNwS2mjxfe8g5SGssxdy6nUNsY\"",
		"mtime": "2026-12-11T13:25:12.600Z",
		"size": 138201,
		"path": "../public/assets/TopControls-D6UdZGdD.js"
	},
	"/assets/account-C30BX9Gf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bc7-QBfoeQlz5ZrIhB4+bWHjPlBVNRU\"",
		"mtime": "2026-12-11T13:25:12.600Z",
		"size": 3015,
		"path": "../public/assets/account-C30BX9Gf.js"
	},
	"/assets/arrow-left-BmkL_Q-C.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a0-DcONxHlw12HQytqvsiyQhoP1IIQ\"",
		"mtime": "2026-12-11T13:25:12.600Z",
		"size": 160,
		"path": "../public/assets/arrow-left-BmkL_Q-C.js"
	},
	"/assets/auth-BNLePsOl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4997-jmOB8PEncCk7CWPNjp2QNPFCG+k\"",
		"mtime": "2026-12-11T13:25:12.600Z",
		"size": 18839,
		"path": "../public/assets/auth-BNLePsOl.js"
	},
	"/assets/chat-CSF6MAYe.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a46-V5vvqJRcPEVkqKbkom9QKMz/IwM\"",
		"mtime": "2026-12-11T13:25:12.600Z",
		"size": 6726,
		"path": "../public/assets/chat-CSF6MAYe.js"
	},
	"/assets/chat-Mx-0SSu1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19e6-LA9RQA0eoVT2pPZGtPJisHalsII\"",
		"mtime": "2026-12-11T13:25:12.600Z",
		"size": 6630,
		"path": "../public/assets/chat-Mx-0SSu1.js"
	},
	"/assets/chat-queries-C8aa3vBG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"40f6-ybTPOORmanuLldbj9nRpAy3i5lY\"",
		"mtime": "2026-12-11T13:25:12.600Z",
		"size": 16630,
		"path": "../public/assets/chat-queries-C8aa3vBG.js"
	},
	"/assets/client-BCYkkf3L.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"369f2-uupMsx9gE6RaHWI5yrwYLTQRg+M\"",
		"mtime": "2026-12-11T13:25:12.600Z",
		"size": 223730,
		"path": "../public/assets/client-BCYkkf3L.js"
	},
	"/assets/create-Br791cgm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8a38-1C2lutfs0uBBM9otWNkM8Lu7iWQ\"",
		"mtime": "2026-12-11T13:25:12.601Z",
		"size": 35384,
		"path": "../public/assets/create-Br791cgm.js"
	},
	"/assets/crown-Nn8N3UbW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"165-coEKdRRESSiT6ssF8bON1szHpAw\"",
		"mtime": "2026-12-11T13:25:12.601Z",
		"size": 357,
		"path": "../public/assets/crown-Nn8N3UbW.js"
	},
	"/assets/debug-error-DJ7LAi8J.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"26-SoFMfAHVJ5oqB5t+mpFRoQvFIoc\"",
		"mtime": "2026-12-11T13:25:12.601Z",
		"size": 38,
		"path": "../public/assets/debug-error-DJ7LAi8J.js"
	},
	"/assets/guest-DebcXU41.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2275-EbW5LyHujk3CQ8VLsUtUHWDdqFk\"",
		"mtime": "2026-12-11T13:25:12.601Z",
		"size": 8821,
		"path": "../public/assets/guest-DebcXU41.js"
	},
	"/assets/image-generation-Jk1NOjNg.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4d9b7-vI+VZRcqsJTdfIxD48FwdDKAyzs\"",
		"mtime": "2026-12-11T13:25:12.601Z",
		"size": 317879,
		"path": "../public/assets/image-generation-Jk1NOjNg.js"
	},
	"/assets/index-l6nVeVWQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"45937-NFvbINLlORApBMsQADz788VtRzc\"",
		"mtime": "2026-12-11T13:25:12.600Z",
		"size": 284983,
		"path": "../public/assets/index-l6nVeVWQ.js"
	},
	"/assets/label-Cw2QmPBz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"486-A4eFEctSGefuYBFIb9F/JWZ2f30\"",
		"mtime": "2026-12-11T13:25:12.601Z",
		"size": 1158,
		"path": "../public/assets/label-Cw2QmPBz.js"
	},
	"/assets/matchContext-CL_VVrKh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"10b36-1jwWzg5Hkuck6v0l/Js+N32YB5E\"",
		"mtime": "2026-12-11T13:25:12.601Z",
		"size": 68406,
		"path": "../public/assets/matchContext-CL_VVrKh.js"
	},
	"/assets/plans-ByYo0RWz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"328-gJ0qG8VFlHzf1sRtvaTHpB70UjM\"",
		"mtime": "2026-12-11T13:25:12.601Z",
		"size": 808,
		"path": "../public/assets/plans-ByYo0RWz.js"
	},
	"/assets/reset-password-CAiJoq9l.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ba4-IK29C5dwPVkPV2wv02G/rDZUG8E\"",
		"mtime": "2026-12-11T13:25:12.601Z",
		"size": 2980,
		"path": "../public/assets/reset-password-CAiJoq9l.js"
	},
	"/assets/route-C_1uF2l8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"89-cnQAsUam290ra6AK7H5WML3Vn7I\"",
		"mtime": "2026-12-11T13:25:12.601Z",
		"size": 137,
		"path": "../public/assets/route-C_1uF2l8.js"
	},
	"/assets/sparkles-DFZDP8WM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e9-PEDMsK1NtOCp4/ta2PpQrXwr/dY\"",
		"mtime": "2026-12-11T13:25:12.601Z",
		"size": 489,
		"path": "../public/assets/sparkles-DFZDP8WM.js"
	},
	"/assets/styles-nFAqXVV6.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1bd24-c31n1LjDoJG5LVOQF+Kxc4sDPec\"",
		"mtime": "2026-12-11T13:25:12.601Z",
		"size": 113956,
		"path": "../public/assets/styles-nFAqXVV6.css"
	},
	"/assets/theme-1SVOIIxS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"157c1-P4dF5hI3ok6VToCxm1asIofnRaw\"",
		"mtime": "2026-12-11T13:25:12.601Z",
		"size": 88001,
		"path": "../public/assets/theme-1SVOIIxS.js"
	},
	"/assets/upgrade-3O25juyD.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"113a-NmlYCNHti+uM1WV7Ix4BWvnkzXA\"",
		"mtime": "2026-12-11T13:25:12.601Z",
		"size": 4410,
		"path": "../public/assets/upgrade-3O25juyD.js"
	},
	"/assets/useSelector-CZcLtMaP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"761-dL295F788va0er/Tq/JPAIRRhnI\"",
		"mtime": "2026-12-11T13:25:12.601Z",
		"size": 1889,
		"path": "../public/assets/useSelector-CZcLtMaP.js"
	},
	"/assets/wand-sparkles-BLvyqtJc.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1fc-pRgCZaxYeAcfIVc80P64XySzLHM\"",
		"mtime": "2026-12-11T13:25:12.601Z",
		"size": 508,
		"path": "../public/assets/wand-sparkles-BLvyqtJc.js"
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
