import { r as __toESM } from "../_runtime.mjs";
import { i as performance_default } from "../_libs/h3-v2+rou3+srvx+unenv.mjs";
import { t as supabase } from "./client-CQuGXNsB.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { a as useQueryClient, n as useSuspenseQuery, r as useQuery } from "../_libs/tanstack__react-query.mjs";
import { s as require_jsx_runtime } from "../_libs/@radix-ui/react-collection+[...].mjs";
import { i as toolUsageQuery, r as profileQuery } from "./chat-queries-CkeGjrWC.mjs";
import { i as planOf, t as PLANS } from "./plans-rLs6Pf4F.mjs";
import { B as Image$1, D as Music2, E as Music, G as Gamepad2, R as LoaderCircle, S as Play, V as ImagePlus, W as Globe, Z as Download, _ as Share2, a as VolumeX, b as Presentation, l as Upload, m as Sparkles, n as X, o as Volume2, p as Square, q as FileImage, r as WandSparkles, tt as Clapperboard, w as Pause, y as RotateCcw } from "../_libs/lucide-react.mjs";
import { t as Button } from "./TopControls-B2cbXzHd.mjs";
import { b as useNavigate, y as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as AppShell } from "./AppShell-BsyEqr-V.mjs";
import { i as extractHtml, s as readChatAttachment } from "./studio-Br1nkbQ0.mjs";
import { i as generateClientImage, n as LiveCodePreview, r as LiveProjectPlanner } from "./image-generation-BOmeZgRK.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/create-B6AARH8K.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CANVAS_W = 1280;
var CANVAS_H = 720;
function createParticles(count = 28) {
	return Array.from({ length: count }, () => ({
		x: Math.random() * CANVAS_W,
		y: Math.random() * CANVAS_H,
		r: 1.5 + Math.random() * 3.5,
		vx: (Math.random() - .5) * .35,
		vy: -.15 - Math.random() * .4,
		alpha: .15 + Math.random() * .4
	}));
}
function loadCanvasImage(src) {
	return new Promise((resolve, reject) => {
		const img = new Image();
		if (!src.startsWith("blob:") && !src.startsWith("data:")) img.crossOrigin = "anonymous";
		img.onload = () => resolve(img);
		img.onerror = () => reject(/* @__PURE__ */ new Error("canvas_image_failed"));
		img.src = src;
	});
}
function wrapTextLines(ctx, text, maxWidth) {
	const words = text.trim().split(/\s+/).filter(Boolean);
	if (!words.length) return [];
	const lines = [];
	let line = words[0];
	for (let i = 1; i < words.length; i += 1) {
		const candidate = `${line} ${words[i]}`;
		if (ctx.measureText(candidate).width <= maxWidth) line = candidate;
		else {
			lines.push(line);
			line = words[i];
		}
	}
	lines.push(line);
	return lines;
}
function drawRoundedRect(ctx, x, y, w, h, r) {
	ctx.beginPath();
	ctx.moveTo(x + r, y);
	ctx.lineTo(x + w - r, y);
	ctx.quadraticCurveTo(x + w, y, x + w, y + r);
	ctx.lineTo(x + w, y + h - r);
	ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
	ctx.lineTo(x + r, y + h);
	ctx.quadraticCurveTo(x, y + h, x, y + h - r);
	ctx.lineTo(x, y + r);
	ctx.quadraticCurveTo(x, y, x + r, y);
	ctx.closePath();
}
function drawCoverKenBurns(ctx, img, progress, sceneIdx, alpha) {
	const iw = img.naturalWidth || CANVAS_W;
	const ih = img.naturalHeight || CANVAS_H;
	const baseScale = Math.max(CANVAS_W / iw, CANVAS_H / ih);
	const zoom = sceneIdx % 2 === 0 ? 1.02 + progress * .1 : 1.12 - progress * .1;
	const panDirX = sceneIdx % 3 === 0 ? 1 : -1;
	const panDirY = sceneIdx % 2 === 0 ? -1 : 1;
	const drawW = iw * baseScale * zoom;
	const drawH = ih * baseScale * zoom;
	const overflowX = Math.max(0, drawW - CANVAS_W);
	const overflowY = Math.max(0, drawH - CANVAS_H);
	const offsetX = -overflowX / 2 + panDirX * (progress - .5) * Math.min(overflowX * .6, 44);
	const offsetY = -overflowY / 2 + panDirY * (progress - .5) * Math.min(overflowY * .6, 28);
	ctx.save();
	ctx.globalAlpha = alpha;
	ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
	ctx.restore();
}
function drawSceneFrame(ctx, opts) {
	const { currentImg, prevImg, fadeAlpha, kenBurnsProgress, sceneIndex, totalScenes, title, caption, particles, animateParticles } = opts;
	ctx.fillStyle = "#0a0d14";
	ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
	if (prevImg && fadeAlpha < 1) drawCoverKenBurns(ctx, prevImg, 1, Math.max(0, sceneIndex - 1), 1 - fadeAlpha);
	if (currentImg) drawCoverKenBurns(ctx, currentImg, kenBurnsProgress, sceneIndex, fadeAlpha);
	else {
		const grad = ctx.createLinearGradient(0, 0, CANVAS_W, CANVAS_H);
		grad.addColorStop(0, "#141b2d");
		grad.addColorStop(1, "#0b0f19");
		ctx.fillStyle = grad;
		ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
	}
	const bottomGrad = ctx.createLinearGradient(0, CANVAS_H * .45, 0, CANVAS_H);
	bottomGrad.addColorStop(0, "rgba(0,0,0,0)");
	bottomGrad.addColorStop(1, "rgba(5,8,15,0.78)");
	ctx.fillStyle = bottomGrad;
	ctx.fillRect(0, CANVAS_H * .45, CANVAS_W, CANVAS_H * .55);
	for (const p of particles) {
		if (animateParticles) {
			p.x += p.vx;
			p.y += p.vy;
			if (p.y < -10) {
				p.y = 730;
				p.x = Math.random() * CANVAS_W;
			}
			if (p.x < -10) p.x = 1290;
			if (p.x > 1290) p.x = -10;
		}
		ctx.save();
		ctx.beginPath();
		ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
		ctx.fillStyle = `rgba(255, 224, 150, ${p.alpha})`;
		ctx.shadowColor = "rgba(255, 210, 120, 0.6)";
		ctx.shadowBlur = 10;
		ctx.fill();
		ctx.restore();
	}
	ctx.save();
	ctx.direction = "rtl";
	ctx.font = "600 22px Heebo, Arial, sans-serif";
	const badgeText = `סצנה ${sceneIndex + 1}/${totalScenes} · ${title}`;
	const badgeMetrics = ctx.measureText(badgeText);
	const badgePadX = 20;
	const badgeW = Math.min(1208, badgeMetrics.width + 40);
	const badgeH = 44;
	const badgeX = 1244 - badgeW;
	const badgeY = 28;
	ctx.fillStyle = "rgba(10, 14, 24, 0.72)";
	drawRoundedRect(ctx, badgeX, badgeY, badgeW, badgeH, 22);
	ctx.fill();
	ctx.strokeStyle = "rgba(235, 195, 110, 0.35)";
	ctx.lineWidth = 1.5;
	ctx.stroke();
	ctx.fillStyle = "#f8fafc";
	ctx.textAlign = "right";
	ctx.textBaseline = "middle";
	ctx.fillText(badgeText, badgeX + badgeW - badgePadX, 50, badgeW - 40);
	ctx.restore();
	if (caption.trim()) {
		ctx.save();
		ctx.direction = "rtl";
		ctx.font = "600 30px Heebo, Arial, sans-serif";
		const lines = wrapTextLines(ctx, caption, 1120).slice(0, 3);
		const lineHeight = 40;
		const padY = 18;
		const boxH = lines.length * lineHeight + 36;
		const widest = Math.max(...lines.map((l) => ctx.measureText(l).width), 220);
		const boxW = Math.min(1200, widest + 64);
		const boxX = (CANVAS_W - boxW) / 2;
		const boxY = 688 - boxH;
		ctx.fillStyle = "rgba(8, 12, 20, 0.78)";
		drawRoundedRect(ctx, boxX, boxY, boxW, boxH, 18);
		ctx.fill();
		ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
		ctx.lineWidth = 1;
		ctx.stroke();
		ctx.fillStyle = "#ffffff";
		ctx.textAlign = "center";
		ctx.textBaseline = "middle";
		lines.forEach((line, idx) => {
			const y = boxY + padY + lineHeight * idx + lineHeight / 2;
			ctx.fillText(line, CANVAS_W / 2, y, boxW - 64);
		});
		ctx.restore();
	}
}
function VideoPlayer({ script, initialImages }) {
	const [scenes, setScenes] = (0, import_react.useState)(script.scenes);
	const [title, setTitle] = (0, import_react.useState)(script.title);
	const [imageUrls, setImageUrls] = (0, import_react.useState)(() => script.scenes.map((_, i) => initialImages?.[i] ?? null));
	const [loadedCount, setLoadedCount] = (0, import_react.useState)(initialImages ? initialImages.length : 0);
	const [generatingImages, setGeneratingImages] = (0, import_react.useState)(!initialImages);
	const [index, setIndex] = (0, import_react.useState)(0);
	const [playing, setPlaying] = (0, import_react.useState)(false);
	const [bgMusic, setBgMusic] = (0, import_react.useState)(true);
	const [mutedVoice, setMutedVoice] = (0, import_react.useState)(false);
	const [exporting, setExporting] = (0, import_react.useState)(false);
	const [exportProgress, setExportProgress] = (0, import_react.useState)(0);
	const canvasRef = (0, import_react.useRef)(null);
	const uploadInputRef = (0, import_react.useRef)(null);
	const loadedImgsRef = (0, import_react.useRef)([]);
	const particlesRef = (0, import_react.useRef)(createParticles(28));
	const playingRef = (0, import_react.useRef)(false);
	const indexRef = (0, import_react.useRef)(0);
	const prevIndexRef = (0, import_react.useRef)(0);
	const sceneStartRef = (0, import_react.useRef)(performance_default.now());
	const nextTimerRef = (0, import_react.useRef)(null);
	const rafRef = (0, import_react.useRef)(null);
	const musicCtxRef = (0, import_react.useRef)(null);
	const musicTimerRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		setScenes(script.scenes);
		setTitle(script.title);
		setIndex(0);
		indexRef.current = 0;
		prevIndexRef.current = 0;
		setPlaying(false);
		playingRef.current = false;
		if (initialImages && initialImages.length > 0) {
			setImageUrls(script.scenes.map((_, i) => initialImages[i] ?? null));
			setGeneratingImages(false);
			setLoadedCount(initialImages.length);
			return;
		}
		const controller = new AbortController();
		setImageUrls(script.scenes.map(() => null));
		setLoadedCount(0);
		setGeneratingImages(true);
		(async () => {
			let done = 0;
			for (let i = 0; i < script.scenes.length; i += 1) {
				if (controller.signal.aborted) return;
				const sc = script.scenes[i];
				const visualPrompt = sc.imagePrompt || `${script.title}. ${sc.title}. ${sc.caption}. ${sc.narration}`;
				try {
					const res = await generateClientImage(visualPrompt, {
						size: "1280x720",
						enhanceForVideo: true,
						signal: controller.signal
					});
					if (controller.signal.aborted) return;
					setImageUrls((prev) => prev.map((val, idx) => idx === i ? res.imageUrl : val));
				} catch {}
				done += 1;
				setLoadedCount(done);
			}
			if (!controller.signal.aborted) setGeneratingImages(false);
		})();
		return () => controller.abort();
	}, [script, initialImages]);
	(0, import_react.useEffect)(() => {
		let active = true;
		loadedImgsRef.current = new Array(scenes.length).fill(null);
		imageUrls.forEach((url, idx) => {
			if (!url) return;
			loadCanvasImage(url).then((img) => {
				if (active) loadedImgsRef.current[idx] = img;
			}).catch(() => {});
		});
		return () => {
			active = false;
		};
	}, [imageUrls, scenes.length]);
	const stopMusic = (0, import_react.useCallback)(() => {
		if (musicTimerRef.current) {
			window.clearInterval(musicTimerRef.current);
			musicTimerRef.current = null;
		}
		musicCtxRef.current?.close();
		musicCtxRef.current = null;
	}, []);
	const startMusic = (0, import_react.useCallback)(() => {
		if (!bgMusic) return;
		stopMusic();
		try {
			const ctx = new AudioContext();
			musicCtxRef.current = ctx;
			const chords = [
				[
					220,
					261.63,
					329.63
				],
				[
					174.61,
					220,
					261.63
				],
				[
					261.63,
					329.63,
					392
				],
				[
					196,
					246.94,
					293.66
				]
			];
			let step = 0;
			const playChord = () => {
				if (!musicCtxRef.current) return;
				const notes = chords[step % chords.length];
				const now = ctx.currentTime;
				for (const freq of notes) {
					const osc = ctx.createOscillator();
					const gain = ctx.createGain();
					osc.type = "sine";
					osc.frequency.value = freq;
					gain.gain.setValueAtTime(0, now);
					gain.gain.linearRampToValueAtTime(.035, now + .3);
					gain.gain.exponentialRampToValueAtTime(.001, now + 2.4);
					osc.connect(gain);
					gain.connect(ctx.destination);
					osc.start(now);
					osc.stop(now + 2.5);
				}
				step += 1;
			};
			ctx.resume();
			playChord();
			musicTimerRef.current = window.setInterval(playChord, 2400);
		} catch {}
	}, [bgMusic, stopMusic]);
	const stopPlayback = (0, import_react.useCallback)(() => {
		playingRef.current = false;
		setPlaying(false);
		if (nextTimerRef.current) {
			window.clearTimeout(nextTimerRef.current);
			nextTimerRef.current = null;
		}
		if ("speechSynthesis" in window) window.speechSynthesis.cancel();
		stopMusic();
	}, [stopMusic]);
	const narrateAndAdvance = (0, import_react.useCallback)((sceneIdx) => {
		if (!playingRef.current) return;
		const sc = scenes[sceneIdx];
		if (!sc) {
			stopPlayback();
			return;
		}
		const scheduleNext = () => {
			if (!playingRef.current) return;
			nextTimerRef.current = window.setTimeout(() => {
				if (!playingRef.current) return;
				if (sceneIdx < scenes.length - 1) {
					const next = sceneIdx + 1;
					prevIndexRef.current = sceneIdx;
					indexRef.current = next;
					sceneStartRef.current = performance_default.now();
					setIndex(next);
					narrateAndAdvance(next);
				} else stopPlayback();
			}, 500);
		};
		const narrationText = sc.narration?.trim();
		if (!mutedVoice && narrationText && "speechSynthesis" in window) try {
			window.speechSynthesis.cancel();
			const utterance = new SpeechSynthesisUtterance(narrationText);
			utterance.lang = "he-IL";
			const voices = window.speechSynthesis.getVoices();
			const hebrew = voices.filter((v) => v.lang.toLowerCase().startsWith("he"));
			const pool = hebrew.length ? hebrew : voices;
			if (pool.length) utterance.voice = pool[sceneIdx % pool.length];
			utterance.pitch = .95 + sceneIdx % 2 * .08;
			utterance.rate = .85;
			let handled = false;
			const finish = () => {
				if (handled) return;
				handled = true;
				scheduleNext();
			};
			utterance.onend = finish;
			utterance.onerror = () => {
				if (!handled) {
					handled = true;
					nextTimerRef.current = window.setTimeout(() => scheduleNext(), 3500);
				}
			};
			window.speechSynthesis.speak(utterance);
			return;
		} catch {}
		const fallbackMs = Math.max(3200, Math.min(7e3, (narrationText?.length ?? 20) * 65));
		nextTimerRef.current = window.setTimeout(scheduleNext, fallbackMs);
	}, [
		mutedVoice,
		scenes,
		stopPlayback
	]);
	function play() {
		if (exporting) return;
		if (index >= scenes.length - 1 && !playing) {
			prevIndexRef.current = 0;
			indexRef.current = 0;
			setIndex(0);
		}
		playingRef.current = true;
		setPlaying(true);
		sceneStartRef.current = performance_default.now();
		startMusic();
		narrateAndAdvance(indexRef.current);
	}
	function pause() {
		stopPlayback();
	}
	function restart() {
		stopPlayback();
		prevIndexRef.current = 0;
		indexRef.current = 0;
		setIndex(0);
		sceneStartRef.current = performance_default.now();
		playingRef.current = true;
		setPlaying(true);
		startMusic();
		narrateAndAdvance(0);
	}
	(0, import_react.useEffect)(() => {
		let mounted = true;
		const render = (now) => {
			if (!mounted) return;
			const canvas = canvasRef.current;
			if (canvas) {
				const ctx = canvas.getContext("2d");
				if (ctx) {
					const curIdx = indexRef.current;
					const elapsed = now - sceneStartRef.current;
					const progress = playingRef.current ? Math.min(1, elapsed / 5500) : .25;
					const fadeAlpha = prevIndexRef.current !== curIdx ? Math.min(1, elapsed / 700) : 1;
					const sc = scenes[curIdx] ?? scenes[0];
					if (sc) drawSceneFrame(ctx, {
						currentImg: loadedImgsRef.current[curIdx] ?? null,
						prevImg: prevIndexRef.current !== curIdx ? loadedImgsRef.current[prevIndexRef.current] ?? null : null,
						fadeAlpha,
						kenBurnsProgress: progress,
						sceneIndex: curIdx,
						totalScenes: scenes.length,
						title: sc.title,
						caption: sc.caption,
						particles: particlesRef.current,
						animateParticles: playingRef.current || exporting
					});
				}
			}
			rafRef.current = window.requestAnimationFrame(render);
		};
		rafRef.current = window.requestAnimationFrame(render);
		return () => {
			mounted = false;
			if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
		};
	}, [scenes, exporting]);
	(0, import_react.useEffect)(() => () => stopPlayback(), [stopPlayback]);
	function handleMorePhotosUpload(files) {
		if (!files || files.length === 0) return;
		const imgs = Array.from(files).filter((f) => f.type.startsWith("image/")).slice(0, 12);
		if (!imgs.length) {
			toast.error("נא לבחור קובצי תמונה (JPG, PNG, WebP).");
			return;
		}
		stopPlayback();
		const urls = imgs.map((f) => URL.createObjectURL(f));
		const nextScenes = imgs.map((f, i) => {
			const cleanName = f.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
			return {
				title: `תמונה ${i + 1}`,
				caption: cleanName && cleanName.length <= 48 ? cleanName : `רגע מיוחד #${i + 1}`,
				narration: cleanName && cleanName.length <= 48 ? cleanName : `תמונה מספר ${i + 1} במצגת`
			};
		});
		setTitle("מצגת התמונות שלי");
		setScenes(nextScenes);
		setImageUrls(urls);
		setLoadedCount(urls.length);
		setGeneratingImages(false);
		setIndex(0);
		indexRef.current = 0;
		prevIndexRef.current = 0;
		toast.success(`נטענו ${urls.length} תמונות למצגת!`);
	}
	async function downloadWebM() {
		if (exporting) return;
		const canvas = canvasRef.current;
		if (!canvas) return;
		if (typeof MediaRecorder === "undefined") {
			toast.error("הדפדפן הזה אינו תומך בהקלטת סרטון WebM.");
			return;
		}
		stopPlayback();
		setExporting(true);
		setExportProgress(0);
		try {
			const imgs = await Promise.all(imageUrls.map((url, idx) => loadedImgsRef.current[idx] ? Promise.resolve(loadedImgsRef.current[idx]) : url ? loadCanvasImage(url).catch(() => null) : Promise.resolve(null)));
			const videoStream = canvas.captureStream(30);
			let audioCtx = null;
			let combinedStream = videoStream;
			if (bgMusic) try {
				audioCtx = new AudioContext();
				const dest = audioCtx.createMediaStreamDestination();
				const chords = [
					[
						220,
						261.63,
						329.63
					],
					[
						174.61,
						220,
						261.63
					],
					[
						261.63,
						329.63,
						392
					],
					[
						196,
						246.94,
						293.66
					]
				];
				const totalSec = scenes.length * 4;
				for (let t = 0, s = 0; t < totalSec; t += 2.2, s += 1) {
					const notes = chords[s % chords.length];
					for (const freq of notes) {
						const osc = audioCtx.createOscillator();
						const gain = audioCtx.createGain();
						osc.type = "sine";
						osc.frequency.value = freq;
						const start = audioCtx.currentTime + t;
						gain.gain.setValueAtTime(0, start);
						gain.gain.linearRampToValueAtTime(.04, start + .25);
						gain.gain.exponentialRampToValueAtTime(.001, start + 2.1);
						osc.connect(gain);
						gain.connect(dest);
						osc.start(start);
						osc.stop(start + 2.2);
					}
				}
				combinedStream = new MediaStream([...videoStream.getVideoTracks(), ...dest.stream.getAudioTracks()]);
			} catch {
				combinedStream = videoStream;
			}
			const mimeType = [
				"video/webm;codecs=vp9,opus",
				"video/webm;codecs=vp8,opus",
				"video/webm;codecs=vp9",
				"video/webm"
			].find((m) => MediaRecorder.isTypeSupported(m)) ?? "video/webm";
			const recorder = new MediaRecorder(combinedStream, { mimeType });
			const chunks = [];
			recorder.ondataavailable = (e) => {
				if (e.data.size > 0) chunks.push(e.data);
			};
			const stoppedPromise = new Promise((resolve) => {
				recorder.onstop = () => resolve();
			});
			recorder.start(200);
			const sceneDurationMs = 3800;
			const totalDurationMs = scenes.length * sceneDurationMs;
			const ctx = canvas.getContext("2d");
			const startTime = performance_default.now();
			await new Promise((resolve) => {
				const tick = () => {
					const elapsed = performance_default.now() - startTime;
					if (elapsed >= totalDurationMs) {
						setExportProgress(100);
						resolve();
						return;
					}
					const sIdx = Math.min(scenes.length - 1, Math.floor(elapsed / sceneDurationMs));
					const localElapsed = elapsed - sIdx * sceneDurationMs;
					const progress = Math.min(1, localElapsed / sceneDurationMs);
					const fadeAlpha = sIdx > 0 ? Math.min(1, localElapsed / 650) : 1;
					const sc = scenes[sIdx] ?? scenes[0];
					setExportProgress(Math.round(elapsed / totalDurationMs * 100));
					if (sc) drawSceneFrame(ctx, {
						currentImg: imgs[sIdx] ?? null,
						prevImg: sIdx > 0 ? imgs[sIdx - 1] ?? null : null,
						fadeAlpha,
						kenBurnsProgress: progress,
						sceneIndex: sIdx,
						totalScenes: scenes.length,
						title: sc.title,
						caption: sc.caption,
						particles: particlesRef.current,
						animateParticles: true
					});
					window.requestAnimationFrame(tick);
				};
				window.requestAnimationFrame(tick);
			});
			recorder.stop();
			await stoppedPromise;
			audioCtx?.close();
			const blob = new Blob(chunks, { type: "video/webm" });
			const url = URL.createObjectURL(blob);
			const anchor = document.createElement("a");
			anchor.href = url;
			anchor.download = "super-ai-video.webm";
			anchor.click();
			window.setTimeout(() => URL.revokeObjectURL(url), 4e3);
			toast.success("הסרטון (WebM) נשמר בהצלחה! אפשר לשתף מיד בוואטסאפ.");
		} catch {
			toast.error("ייצוא הווידאו נכשל בדפדפן זה.");
		} finally {
			setExporting(false);
			setExportProgress(0);
		}
	}
	function shareWhatsApp() {
		const summary = `${title}\n${scenes.map((s, i) => `${i + 1}. ${s.caption}`).join("\n")}`;
		window.open(`https://wa.me/?text=${encodeURIComponent(summary)}`, "_blank", "noopener,noreferrer");
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex h-full flex-col bg-card",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "relative aspect-video overflow-hidden bg-background",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("canvas", {
						ref: canvasRef,
						width: CANVAS_W,
						height: CANVAS_H,
						className: "size-full object-contain"
					}),
					generatingImages && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "absolute left-3 top-3 flex items-center gap-2 rounded-full border border-primary/30 bg-background/85 px-3 py-1.5 text-xs backdrop-blur",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3.5 animate-spin text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"יוצר תמונות AI לסצנות (",
							loadedCount,
							"/",
							scenes.length,
							")"
						] })]
					}),
					exporting && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "absolute inset-0 grid place-items-center bg-background/75 backdrop-blur-sm",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "rounded-2xl border border-border bg-card p-5 text-center shadow-xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "mx-auto size-8 animate-spin text-primary" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "mt-2 font-medium",
									children: [
										"מייצא סרטון WebM איכותי… ",
										exportProgress,
										"%"
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-1 text-xs text-muted-foreground",
									children: "אל תסגרו את החלון עד סיום הרינדור"
								})
							]
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-3 border-t border-border p-4",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "truncate font-semibold",
						children: title
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "flex items-center gap-1.5 text-xs text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "size-3.5" }),
							"סצנה ",
							index + 1,
							" מתוך ",
							scenes.length,
							" · תנועת Ken Burns, קריינות איטית (0.85x) וייצוא WebM"
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap items-center gap-2",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: uploadInputRef,
							type: "file",
							multiple: true,
							accept: "image/jpeg,image/png,image/webp",
							className: "hidden",
							onChange: (e) => {
								handleMorePhotosUpload(e.target.files);
								e.target.value = "";
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "outline",
							size: "sm",
							disabled: exporting,
							onClick: () => uploadInputRef.current?.click(),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "size-4" }), "העלה תמונות מהמכשיר"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: bgMusic ? "secondary" : "ghost",
							size: "icon",
							title: bgMusic ? "השתק מוזיקת רקע" : "הפעל מוזיקת רקע",
							onClick: () => {
								const next = !bgMusic;
								setBgMusic(next);
								if (!next) stopMusic();
								else if (playing) startMusic();
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music, { className: `size-4 ${bgMusic ? "text-primary" : "text-muted-foreground"}` })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: !mutedVoice ? "secondary" : "ghost",
							size: "icon",
							title: mutedVoice ? "הפעל קריינות" : "השתק קריינות",
							onClick: () => setMutedVoice((m) => !m),
							children: mutedVoice ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VolumeX, { className: "size-4 text-muted-foreground" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Volume2, { className: "size-4 text-primary" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "outline",
							size: "icon",
							"aria-label": "התחלה מחדש",
							disabled: exporting,
							onClick: restart,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							className: "bg-gold text-primary-foreground",
							disabled: exporting,
							onClick: playing ? pause : play,
							children: [playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pause, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-4" }), playing ? "השהיה" : "ניגון"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "default",
							disabled: exporting,
							onClick: () => void downloadWebM(),
							children: [exporting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4" }), "הורד סרטון (WebM)"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							type: "button",
							variant: "ghost",
							size: "icon",
							title: "שיתוף טקסט לוואטסאפ",
							onClick: shareWhatsApp,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Share2, { className: "size-4" })
						})
					]
				})]
			}),
			scenes.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex gap-2 overflow-x-auto border-t border-border/60 bg-background/40 px-4 py-2.5",
				children: scenes.map((sc, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					onClick: () => {
						if (exporting) return;
						prevIndexRef.current = indexRef.current;
						indexRef.current = i;
						sceneStartRef.current = performance_default.now();
						setIndex(i);
						if (playingRef.current) narrateAndAdvance(i);
					},
					className: `flex shrink-0 items-center gap-2 rounded-xl border px-2.5 py-1.5 text-xs transition-colors ${i === index ? "border-primary bg-primary/15 text-foreground" : "border-border bg-card/70 text-muted-foreground hover:text-foreground"}`,
					children: [imageUrls[i] ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: imageUrls[i],
						alt: sc.title,
						className: "size-7 rounded object-cover"
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "grid size-7 place-items-center rounded bg-secondary text-[10px]",
						children: generatingImages ? "…" : i + 1
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "max-w-[110px] truncate",
						children: sc.title
					})]
				}, i))
			})
		]
	});
}
var CHORDS = {
	C: [
		261.63,
		329.63,
		392
	],
	D: [
		293.66,
		369.99,
		440
	],
	E: [
		329.63,
		415.3,
		493.88
	],
	F: [
		349.23,
		440,
		523.25
	],
	G: [
		392,
		493.88,
		587.33
	],
	A: [
		440,
		554.37,
		659.25
	],
	B: [
		493.88,
		622.25,
		739.99
	],
	Am: [
		220,
		261.63,
		329.63
	],
	Dm: [
		293.66,
		349.23,
		440
	],
	Em: [
		329.63,
		392,
		493.88
	],
	Gm: [
		392,
		466.16,
		587.33
	],
	Fmaj7: [
		349.23,
		440,
		523.25,
		659.25
	]
};
function scheduleTone(ctx, destination, frequency, start, duration, type, volume) {
	const osc = ctx.createOscillator();
	const gain = ctx.createGain();
	osc.type = type;
	osc.frequency.value = frequency;
	gain.gain.setValueAtTime(0, start);
	gain.gain.linearRampToValueAtTime(volume, start + .03);
	gain.gain.exponentialRampToValueAtTime(.001, start + duration);
	osc.connect(gain);
	gain.connect(destination);
	osc.start(start);
	osc.stop(start + duration);
}
function scheduleBar(ctx, destination, chordName, start, barDuration) {
	const notes = CHORDS[chordName.replace(/\s.*$/, "")] ?? CHORDS["C"];
	notes.forEach((freq) => scheduleTone(ctx, destination, freq, start, barDuration * .92, "sine", .075));
	scheduleTone(ctx, destination, (notes[0] ?? 220) / 2, start, barDuration * .85, "triangle", .14);
	notes.forEach((freq, i) => {
		const arpStart = start + barDuration / Math.max(3, notes.length) * i;
		scheduleTone(ctx, destination, freq * 2, arpStart, .35, "sine", .045);
	});
	scheduleTone(ctx, destination, 68, start, .16, "triangle", .2);
	scheduleTone(ctx, destination, 92, start + barDuration * .5, .12, "triangle", .13);
}
function audioBufferToWavBlob(buffer) {
	const numChannels = buffer.numberOfChannels;
	const sampleRate = buffer.sampleRate;
	const numFrames = buffer.length;
	const blockAlign = numChannels * 2;
	const dataByteLength = numFrames * blockAlign;
	const arrayBuffer = new ArrayBuffer(44 + dataByteLength);
	const view = new DataView(arrayBuffer);
	const writeStr = (offset, str) => {
		for (let i = 0; i < str.length; i += 1) view.setUint8(offset + i, str.charCodeAt(i));
	};
	writeStr(0, "RIFF");
	view.setUint32(4, 36 + dataByteLength, true);
	writeStr(8, "WAVE");
	writeStr(12, "fmt ");
	view.setUint32(16, 16, true);
	view.setUint16(20, 1, true);
	view.setUint16(22, numChannels, true);
	view.setUint32(24, sampleRate, true);
	view.setUint32(28, sampleRate * blockAlign, true);
	view.setUint16(32, blockAlign, true);
	view.setUint16(34, 16, true);
	writeStr(36, "data");
	view.setUint32(40, dataByteLength, true);
	const channels = Array.from({ length: numChannels }, (_, ch) => buffer.getChannelData(ch));
	let offset = 44;
	for (let i = 0; i < numFrames; i += 1) for (let ch = 0; ch < numChannels; ch += 1) {
		const sample = Math.max(-1, Math.min(1, channels[ch][i] ?? 0));
		view.setInt16(offset, sample < 0 ? sample * 32768 : sample * 32767, true);
		offset += 2;
	}
	return new Blob([arrayBuffer], { type: "audio/wav" });
}
function MusicPlayer({ script }) {
	const [playing, setPlaying] = (0, import_react.useState)(false);
	const [activeChord, setActiveChord] = (0, import_react.useState)(-1);
	const [exporting, setExporting] = (0, import_react.useState)(false);
	const context = (0, import_react.useRef)(null);
	const timer = (0, import_react.useRef)(null);
	const step = (0, import_react.useRef)(0);
	const barMs = 6e4 / script.tempo * 2;
	function stop() {
		if (timer.current) window.clearInterval(timer.current);
		timer.current = null;
		context.current?.close();
		context.current = null;
		setPlaying(false);
		setActiveChord(-1);
	}
	function beat() {
		if (!context.current) return;
		const index = step.current % script.chords.length;
		setActiveChord(index);
		const name = script.chords[index];
		scheduleBar(context.current, context.current.destination, name, context.current.currentTime, barMs / 1e3);
		step.current += 1;
	}
	async function play() {
		if (playing) {
			stop();
			return;
		}
		const audio = new AudioContext();
		context.current = audio;
		await audio.resume();
		setPlaying(true);
		step.current = 0;
		beat();
		timer.current = window.setInterval(beat, barMs);
	}
	async function downloadWav() {
		if (exporting) return;
		setExporting(true);
		try {
			const sampleRate = 44100;
			const barSec = barMs / 1e3;
			const totalBars = script.chords.length * 2;
			const totalSec = totalBars * barSec + 1;
			const offline = new OfflineAudioContext(2, Math.ceil(sampleRate * totalSec), sampleRate);
			for (let i = 0; i < totalBars; i += 1) {
				const chordName = script.chords[i % script.chords.length];
				scheduleBar(offline, offline.destination, chordName, i * barSec, barSec);
			}
			const wavBlob = audioBufferToWavBlob(await offline.startRendering());
			const url = URL.createObjectURL(wavBlob);
			const anchor = document.createElement("a");
			anchor.href = url;
			anchor.download = "super-ai-music.wav";
			anchor.click();
			window.setTimeout(() => URL.revokeObjectURL(url), 2e3);
			toast.success("קובץ השמע (WAV) נשמר בהצלחה!");
		} catch {
			toast.error("שמירת קובץ ה-WAV נכשלה בדפדפן זה.");
		} finally {
			setExporting(false);
		}
	}
	(0, import_react.useEffect)(() => () => {
		if (timer.current) window.clearInterval(timer.current);
		context.current?.close();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-5 p-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "rounded-2xl border border-primary/20 bg-primary/5 p-5 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Music2, { className: "mx-auto size-9 text-primary" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
					className: "mt-3 font-display text-2xl",
					children: script.title
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "mt-1 text-sm text-muted-foreground",
					children: [
						"מנגינה ומקצב דיגיטליים · ",
						script.tempo,
						" BPM"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-5 flex flex-wrap justify-center gap-2",
					children: script.chords.map((chord, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: `rounded-lg border px-3 py-2 font-mono ${index === activeChord ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card"}`,
						children: chord
					}, `${index}-${chord}`))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-5 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						onClick: () => void play(),
						className: "bg-gold text-primary-foreground",
						children: [playing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Square, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { className: "size-4" }), playing ? "עצירה" : "ניגון המנגינה"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
						variant: "outline",
						disabled: exporting,
						onClick: () => void downloadWav(),
						children: [exporting ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-4 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4" }), "הורד שמע (WAV)"]
					})]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "rounded-2xl border border-border bg-background/50 p-5",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "font-semibold",
				children: "מילים ואקורדים"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-3 whitespace-pre-wrap leading-8",
				children: script.lyrics
			})]
		})]
	});
}
var KINDS = [
	{
		id: "image",
		title: "תמונות",
		description: "תמונת AI אמיתית להורדה",
		icon: Image$1
	},
	{
		id: "flyer",
		title: "עלונים",
		description: "פוסטר 3:4 להורדה כתמונה (PNG)",
		icon: FileImage
	},
	{
		id: "website",
		title: "אתרים",
		description: "בנייה חיה ועריכה מתמשכת",
		icon: Globe
	},
	{
		id: "game",
		title: "משחקים",
		description: "משחק חי בגרפיקה משודרגת",
		icon: Gamepad2
	},
	{
		id: "video",
		title: "וידאו מונפש",
		description: "סצנות AI, מצגת תמונות ו-WebM",
		icon: Clapperboard
	},
	{
		id: "music",
		title: "מוזיקה",
		description: "מנגינה, אקורדים והורדת WAV",
		icon: Music
	}
];
var PLACEHOLDERS = {
	image: "לדוגמה: רקע יוקרתי לחנות קפה, אור חם וקפה על שולחן עץ…",
	flyer: "לדוגמה: עלון מבצע לחנות קפה עם כותרת בולטת, 20% הנחה ופרטי קשר…",
	website: "לדוגמה: אתר למשרד עורכי דין עם שירותים, יצירת קשר ווואטסאפ…",
	game: "לדוגמה: משחק חלל מהיר בעברית עם חללית, לייזרים, ניקוד ושלבים…",
	video: "לדוגמה: סרטון קצר על מסע בין כוכבים של אסטרונאוטית צעירה, או העלו תמונות משלכם למטה…",
	music: "לדוגמה: שיר מקצבי ומלא תקווה על התחלה חדשה בבוקר…"
};
function CreatePage() {
	const navigate = useNavigate();
	const qc = useQueryClient();
	const { data: profile } = useSuspenseQuery(profileQuery());
	const { data: used = 0 } = useQuery(toolUsageQuery());
	const [kind, setKind] = (0, import_react.useState)("image");
	const [prompt, setPrompt] = (0, import_react.useState)("");
	const [size, setSize] = (0, import_react.useState)("1024x1024");
	const [busy, setBusy] = (0, import_react.useState)(false);
	const [enhancing, setEnhancing] = (0, import_react.useState)(false);
	const [buildRunId, setBuildRunId] = (0, import_react.useState)(0);
	const [lastBuildPrompt, setLastBuildPrompt] = (0, import_react.useState)("");
	const [imageUrl, setImageUrl] = (0, import_react.useState)("");
	const [html, setHtml] = (0, import_react.useState)("");
	const [video, setVideo] = (0, import_react.useState)(null);
	const [userSlideImages, setUserSlideImages] = (0, import_react.useState)(void 0);
	const [music, setMusic] = (0, import_react.useState)(null);
	const [inspiration, setInspiration] = (0, import_react.useState)(null);
	const inspirationInputRef = (0, import_react.useRef)(null);
	const slideUploadInputRef = (0, import_react.useRef)(null);
	const plan = planOf(profile?.plan);
	const limit = PLANS[plan].advancedUses;
	function clearOutput() {
		setImageUrl("");
		setHtml("");
		setVideo(null);
		setUserSlideImages(void 0);
		setMusic(null);
		setLastBuildPrompt("");
	}
	function switchKind(next) {
		setKind(next);
		setPrompt("");
		setInspiration(null);
		clearOutput();
	}
	async function attachInspiration(file) {
		if (!file) return;
		try {
			const parsed = await readChatAttachment(file);
			if (parsed.kind !== "image") {
				toast.error("ניתן לצרף תמונת JPG, PNG או WebP בלבד.");
				return;
			}
			setInspiration({
				name: parsed.name,
				data: parsed.data
			});
		} catch (error) {
			toast.error(error instanceof Error ? error.message : "לא ניתן לקרוא את התמונה.");
		}
	}
	function handleUserSlidesUpload(files) {
		if (!files || files.length === 0) return;
		const validFiles = Array.from(files).filter((file) => file.type.startsWith("image/"));
		if (validFiles.length === 0) {
			toast.error("נא לבחור קובצי תמונה (JPG, PNG, WebP).");
			return;
		}
		const urls = validFiles.slice(0, 12).map((file) => URL.createObjectURL(file));
		const scenes = validFiles.slice(0, 12).map((file, idx) => {
			const cleanName = file.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim();
			return {
				title: `תמונה ${idx + 1}`,
				caption: cleanName && cleanName.length <= 48 ? cleanName : `רגע מיוחד #${idx + 1}`,
				narration: cleanName && cleanName.length <= 48 ? cleanName : `תמונה מספר ${idx + 1} במצגת`
			};
		});
		clearOutput();
		setUserSlideImages(urls);
		setVideo({
			title: prompt.trim() || "מצגת התמונות שלי",
			scenes
		});
		toast.success(`נטענו ${urls.length} תמונות למצגת וידאו קולנועית!`);
	}
	async function generate() {
		if (busy || prompt.trim().length < 3) return;
		const activePrompt = prompt.trim();
		setBusy(true);
		clearOutput();
		if (kind === "website" || kind === "game" || kind === "flyer") {
			setLastBuildPrompt(activePrompt);
			setBuildRunId((id) => id + 1);
		}
		if (kind === "image") {
			if (!profile?.isAdmin && used >= limit) {
				setBusy(false);
				navigate({ to: "/upgrade" });
				return;
			}
			try {
				const res = await generateClientImage(prompt, { size });
				setImageUrl(res.imageUrl);
				const { data: userData } = await supabase.auth.getUser();
				if (userData.user?.id) {
					await supabase.from("tool_usage").insert({
						user_id: userData.user.id,
						tool: "image"
					});
					await qc.invalidateQueries({ queryKey: ["tool-usage"] });
				}
				toast.success("התמונה נוצרה בהצלחה ומוכנה להורדה!");
			} catch {
				toast.error("יצירת התמונה נכשלה כרגע. נסו לנסח מחדש או לנסות שוב בעוד רגע.");
			} finally {
				setBusy(false);
			}
			return;
		}
		try {
			const { data: session } = await supabase.auth.getSession();
			const response = await fetch("/api/studio", {
				method: "POST",
				headers: {
					"content-type": "application/json",
					authorization: `Bearer ${session.session?.access_token ?? ""}`
				},
				body: JSON.stringify({
					kind,
					prompt,
					...inspiration ? { imageData: inspiration.data } : {}
				})
			});
			const result = await response.json().catch(() => ({}));
			if (!response.ok) {
				if (result.error === "tool_limit") {
					navigate({ to: "/upgrade" });
					return;
				}
				toast.error({
					missing_openrouter_key: "חיבור OpenRouter אינו מוגדר.",
					invalid_openrouter_key: "מפתח OpenRouter אינו תקף.",
					openrouter_credits: "נדרש טיפול בקרדיטים של OpenRouter.",
					image_unavailable: "שירות התמונות אינו זמין כרגע.",
					rate_limit: "יותר מדי בקשות כרגע. נסו מאוחר יותר.",
					model_unavailable: "המודל החינמי אינו זמין כרגע."
				}[result.error ?? ""] ?? "היצירה לא הושלמה. לא נוצרה תוצאה.");
				return;
			}
			if (result.type === "code" && result.html) {
				const extracted = extractHtml(result.html);
				if (!extracted) {
					toast.error("לא התקבל קוד HTML תקין, ולכן אין תצוגה.");
					return;
				}
				setHtml(extracted);
				toast.success("התוצאה מוכנה לשימוש בתצוגה החיה!");
			} else if (result.type === "video" && result.video) {
				setUserSlideImages(void 0);
				setVideo(result.video);
				toast.success("התסריט מוכן — יוצר תמונות AI לסצנות!");
			} else if (result.type === "music" && result.music) {
				setMusic(result.music);
				toast.success("המנגינה מוכנה לניגון ולהורדת WAV!");
			} else toast.error("לא התקבלה תוצאה תקינה.");
			await qc.invalidateQueries({ queryKey: ["tool-usage"] });
		} catch {
			toast.error("החיבור נקטע. לא ניתן לאשר שהיצירה הושלמה.");
		} finally {
			setBusy(false);
		}
	}
	async function enhancePrompt() {
		if (enhancing || busy || prompt.trim().length < 2) return;
		setEnhancing(true);
		try {
			const { data: session } = await supabase.auth.getSession();
			const response = await fetch("/api/studio", {
				method: "POST",
				headers: {
					"content-type": "application/json",
					authorization: `Bearer ${session.session?.access_token ?? ""}`
				},
				body: JSON.stringify({
					kind: "enhance",
					prompt: prompt.trim(),
					targetKind: kind
				})
			});
			const result = await response.json().catch(() => ({}));
			if (!response.ok || !result.enhanced) {
				toast.error("לא ניתן לשדרג את הבקשה כרגע.");
				return;
			}
			setPrompt(result.enhanced);
			toast.success("הבקשה שודרגה לרמה מקצועית!");
		} catch {
			toast.error("החיבור נקטע בעת שדרוג הבקשה.");
		} finally {
			setEnhancing(false);
		}
	}
	async function updateCodeCreation(improvementPrompt, currentHtml, inspirationImageData, autoFix = false) {
		if (kind !== "website" && kind !== "game" && kind !== "flyer") return null;
		try {
			const { data: session } = await supabase.auth.getSession();
			const response = await fetch("/api/studio", {
				method: "POST",
				headers: {
					"content-type": "application/json",
					authorization: `Bearer ${session.session?.access_token ?? ""}`
				},
				body: JSON.stringify({
					kind,
					prompt: improvementPrompt,
					existingHtml: currentHtml,
					...autoFix ? { autoFix: true } : {},
					...inspirationImageData ? { imageData: inspirationImageData } : {}
				})
			});
			const result = await response.json().catch(() => ({}));
			if (!response.ok || !result.html) {
				if (result.error === "tool_limit") {
					navigate({ to: "/upgrade" });
					return null;
				}
				toast.error("לא ניתן לעדכן את היצירה כרגע. נסו שוב.");
				return null;
			}
			const extracted = extractHtml(result.html);
			if (!extracted) {
				toast.error("לא התקבל קוד HTML תקין בעדכון.");
				return null;
			}
			await qc.invalidateQueries({ queryKey: ["tool-usage"] });
			return extracted;
		} catch {
			toast.error("החיבור נקטע במהלך העדכון.");
			return null;
		}
	}
	const generateLabel = kind === "image" ? "יצירת תמונה" : kind === "flyer" ? "עיצוב עלון" : kind === "game" ? "בניית משחק" : kind === "website" ? "בניית אתר" : kind === "video" ? "יצירת וידאו AI" : "כתיבת מילים ומנגינה";
	const showInspirationAttach = kind === "website" || kind === "game" || kind === "flyer";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppShell, {
		title: "אולפן יצירה",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex-1 overflow-y-auto",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mx-auto max-w-6xl px-4 py-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-end justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "font-display text-3xl font-bold sm:text-4xl",
							children: ["אולפן ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gold",
								children: "יצירה מלא"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-muted-foreground",
							children: "יוצרים, עורכים בזמן אמת ומורידים תוצאות אמיתיות — תמונות, עלונים, אתרים, משחקים, וידאו ומוזיקה."
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "rounded-full border border-border bg-card px-4 py-2 text-sm text-muted-foreground",
							children: profile?.isAdmin ? "מנהל מערכת 👑 · ללא הגבלה" : `נותרו ${Math.max(0, limit - used)} מתוך ${limit} שימושי יצירה היום`
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3",
						children: KINDS.map(({ id, title, description, icon: Icon }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => switchKind(id),
							"aria-pressed": kind === id,
							className: `flex items-center gap-3 rounded-2xl border p-4 text-start transition-colors ${kind === id ? "border-primary bg-primary/10" : "border-border bg-card/60 hover:border-primary/40"}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "size-6 shrink-0 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "block font-semibold",
								children: title
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-sm text-muted-foreground",
								children: description
							})] })]
						}, id))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-5 grid gap-5 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "h-fit rounded-3xl border border-border bg-card/70 p-5",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center justify-between gap-2",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
										className: "text-lg font-semibold",
										children: "מה ניצור?"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "button",
										variant: "outline",
										size: "sm",
										disabled: busy || enhancing || prompt.trim().length < 2,
										onClick: () => void enhancePrompt(),
										title: "שדרג רעיון קצר להוראת עיצוב ופיתוח מקצועית",
										className: "rounded-full border-primary/35 bg-primary/10 px-3 text-xs font-medium text-primary hover:bg-primary/20",
										children: [enhancing ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "size-3.5 animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(WandSparkles, { className: "size-3.5" }), enhancing ? "משדרג…" : "שדרג בקשה"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									value: prompt,
									disabled: enhancing,
									onChange: (event) => setPrompt(event.target.value),
									rows: 7,
									maxLength: 4e3,
									placeholder: PLACEHOLDERS[kind],
									className: "mt-3 w-full resize-none rounded-2xl border border-input bg-background/60 p-4 outline-hidden focus:border-primary/60"
								}),
								kind === "image" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "mt-3 flex flex-wrap gap-2",
									children: [
										{
											id: "1024x1024",
											label: "מרובע"
										},
										{
											id: "1536x1024",
											label: "רוחבי"
										},
										{
											id: "1024x1536",
											label: "אנכי"
										}
									].map((option) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										type: "button",
										variant: size === option.id ? "default" : "outline",
										size: "sm",
										onClick: () => setSize(option.id),
										children: option.label
									}, option.id))
								}),
								showInspirationAttach && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										ref: inspirationInputRef,
										type: "file",
										accept: "image/jpeg,image/png,image/webp",
										className: "hidden",
										onChange: (e) => {
											attachInspiration(e.target.files?.[0]);
											e.target.value = "";
										}
									}), inspiration ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "inline-flex items-center gap-2 rounded-xl border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
												src: inspiration.data,
												alt: "השראה",
												className: "size-6 rounded object-cover"
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "max-w-[160px] truncate",
												children: inspiration.name
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
												type: "button",
												onClick: () => setInspiration(null),
												"aria-label": "הסר תמונת השראה",
												className: "text-muted-foreground hover:text-foreground",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3.5" })
											})
										]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
										type: "button",
										variant: "outline",
										size: "sm",
										onClick: () => inspirationInputRef.current?.click(),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ImagePlus, { className: "size-4" }), " צרף תמונת השראה (אופציונלי)"]
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
									onClick: () => void generate(),
									disabled: busy || enhancing || prompt.trim().length < 3,
									className: "mt-5 h-12 w-full bg-gold text-base text-primary-foreground",
									children: [busy ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LoaderCircle, { className: "animate-spin" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, {}), busy ? "יוצר בפועל…" : generateLabel]
								}),
								kind === "video" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "mt-3",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											ref: slideUploadInputRef,
											type: "file",
											multiple: true,
											accept: "image/jpeg,image/png,image/webp",
											className: "hidden",
											onChange: (e) => {
												handleUserSlidesUpload(e.target.files);
												e.target.value = "";
											}
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
											type: "button",
											variant: "outline",
											onClick: () => slideUploadInputRef.current?.click(),
											className: "h-12 w-full border-primary/40 bg-primary/10 text-base font-semibold text-primary hover:bg-primary/20",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Upload, { className: "size-5" }), "העלה תמונות מהמכשיר"]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
											className: "mt-2 text-xs text-muted-foreground",
											children: "בחרו כמה תמונות מהמכשיר להפיכה מיידית לסרטון מצגת קולנועי עם תנועה, מוזיקה והורדת WebM."
										})
									]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-3 text-xs leading-relaxed text-muted-foreground",
									children: "השימוש נספר רק כשמתקבלת תוצאה. התוצאות נשמרות בעמוד זה עד לרענון."
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
							className: "min-h-[420px] overflow-hidden rounded-3xl border border-border bg-background/50",
							children: [
								!imageUrl && !html && !video && !music && !(busy && (kind === "website" || kind === "game" || kind === "flyer")) && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid min-h-[420px] place-items-center p-8 text-center text-muted-foreground",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { className: "mx-auto size-9 text-primary" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
										className: "mt-3",
										children: "התוצאה שנוצרה תופיע כאן."
									})] })
								}),
								imageUrl && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "grid h-full place-items-center p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: imageUrl,
										alt: prompt,
										className: "max-h-[65vh] w-auto max-w-full rounded-2xl object-contain shadow-lg"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
										href: imageUrl,
										download: "super-ai-image.jpg",
										className: "mt-4 inline-flex items-center gap-2 rounded-md border border-input px-4 py-2 text-sm hover:bg-accent",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Download, { className: "size-4" }), " הורדת התמונה"]
									})]
								}),
								(kind === "website" || kind === "game" || kind === "flyer") && (busy || html) && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "space-y-3 p-3 sm:p-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveProjectPlanner, {
										prompt: lastBuildPrompt || prompt,
										kind,
										active: busy,
										completed: !busy && Boolean(html),
										streamedCode: html || void 0
									}, buildRunId), html && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LiveCodePreview, {
										initialHtml: html,
										kind,
										onUpdateRequest: updateCodeCreation
									})]
								}),
								video && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(VideoPlayer, {
									script: video,
									initialImages: userSlideImages
								}),
								music && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MusicPlayer, { script: music })
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card/50 p-4 text-sm text-muted-foreground",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "flex items-center gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Presentation, { className: "size-4 text-primary" }), " מצגות זמינות כרגע כתוכן ותסריט בצ'אט, לא כקובץ מצגת."]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							asChild: true,
							variant: "outline",
							size: "sm",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
								to: "/chat",
								search: { q: "עזור לי לבנות תוכן ותסריט למצגת. שאל אותי קודם מה המטרה ולמי היא מיועדת." },
								children: "מעבר לצ'אט"
							})
						})]
					})
				]
			})
		})
	});
}
//#endregion
export { CreatePage as component };
