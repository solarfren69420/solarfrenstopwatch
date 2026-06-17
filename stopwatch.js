// ==UserScript==
// @name         SolarFren's Stopwatch
// @namespace    solarfren.stopwatch.overlay
// @version      2.0
// @description  Floating draggable SolarFren stopwatch with analog display, base64 graphic, and palette switcher
// @match        *://*/*
// @grant        GM_registerMenuCommand
// ==/UserScript==

(function () {
    "use strict";

    const SOLARFREN_IMG =
        "data:image/webp;base64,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";

    const STORAGE_KEY = "solarfren_stopwatch_state_v2";

    const palettes = {
        gold: {
            name: "Gold",
            accent: "#f5c542",
            accent2: "#ffdd6b",
            bg1: "rgba(14,14,12,0.97)",
            bg2: "rgba(3,3,3,0.95)",
            glow: "rgba(245,197,66,0.55)"
        },
        green: {
            name: "Slime",
            accent: "#51e85f",
            accent2: "#adff8f",
            bg1: "rgba(8,18,10,0.97)",
            bg2: "rgba(2,8,3,0.95)",
            glow: "rgba(81,232,95,0.55)"
        },
        blue: {
            name: "Blue",
            accent: "#3397ff",
            accent2: "#7fd1ff",
            bg1: "rgba(7,12,22,0.97)",
            bg2: "rgba(2,4,10,0.95)",
            glow: "rgba(51,151,255,0.55)"
        },
        purple: {
            name: "Void",
            accent: "#a855f7",
            accent2: "#d8b4fe",
            bg1: "rgba(17,9,26,0.97)",
            bg2: "rgba(6,2,10,0.95)",
            glow: "rgba(168,85,247,0.55)"
        },
        red: {
            name: "Alarm",
            accent: "#ff4d4d",
            accent2: "#ff9a9a",
            bg1: "rgba(24,8,8,0.97)",
            bg2: "rgba(8,2,2,0.95)",
            glow: "rgba(255,77,77,0.55)"
        },
        orange: {
            name: "Solar",
            accent: "#ff8a1c",
            accent2: "#ffd08a",
            bg1: "rgba(24,13,4,0.97)",
            bg2: "rgba(8,4,1,0.95)",
            glow: "rgba(255,138,28,0.55)"
        },
        mono: {
            name: "Mono",
            accent: "#e8e8e8",
            accent2: "#ffffff",
            bg1: "rgba(17,17,17,0.97)",
            bg2: "rgba(2,2,2,0.95)",
            glow: "rgba(255,255,255,0.35)"
        }
    };

    let saved = {};
    try {
        saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
        saved = {};
    }

    let running = false;
    let startTime = 0;
    let elapsed = Number(saved.elapsed || 0);
    let interval = null;
    let currentPalette = saved.palette || "gold";

    const style = document.createElement("style");
    style.textContent = `
        #sf-sw-wrap, #sf-sw-wrap * {
            box-sizing: border-box !important;
        }

        #sf-sw-wrap {
            position: fixed;
            top: ${saved.top || 80}px;
            left: ${saved.left || "auto"};
            right: ${saved.left ? "auto" : "30px"};
            z-index: 2147483647;
            width: 360px;
            color: white;
            font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", monospace;
            border-radius: 22px;
            overflow: hidden;
            user-select: none;
            backdrop-filter: blur(12px);
            -webkit-backdrop-filter: blur(12px);
            cursor: grab;
        }

        #sf-sw-inner {
            padding: 15px;
            border-radius: 22px;
            background:
                radial-gradient(circle at 22% 20%, var(--sf-glow), transparent 24%),
                linear-gradient(180deg, var(--sf-bg1), var(--sf-bg2));
            border: 1px solid color-mix(in srgb, var(--sf-accent) 75%, transparent);
            box-shadow:
                0 22px 70px rgba(0,0,0,0.62),
                0 0 30px var(--sf-glow),
                inset 0 0 0 1px rgba(255,255,255,0.10);
        }

        #sf-sw-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            padding: 2px 2px 12px;
            border-bottom: 1px solid rgba(255,255,255,0.10);
        }

        #sf-sw-title {
            color: var(--sf-accent);
            font-size: 19px;
            font-weight: 950;
            letter-spacing: 0.01em;
            text-shadow: 0 0 16px var(--sf-glow);
            white-space: nowrap;
        }

        #sf-sw-header-buttons {
            display: flex;
            gap: 7px;
            align-items: center;
        }

        .sf-sw-mini {
            width: 30px;
            height: 30px;
            border: 0;
            border-radius: 10px;
            color: white;
            background: rgba(255,255,255,0.10);
            box-shadow: inset 0 0 0 1px rgba(255,255,255,0.10);
            cursor: pointer;
            font-size: 16px;
            font-weight: 900;
            line-height: 30px;
            padding: 0;
        }

        .sf-sw-mini:hover {
            background: rgba(255,255,255,0.18);
        }

        #sf-sw-main {
            display: grid;
            grid-template-columns: 1fr 160px;
            gap: 12px;
            align-items: center;
            padding-top: 14px;
        }

        #sf-sw-pepe-card {
            position: relative;
            height: 160px;
            border-radius: 18px;
            overflow: hidden;
            background: rgba(0,0,0,0.28);
            border: 1px solid rgba(255,255,255,0.10);
            box-shadow: inset 0 0 22px rgba(0,0,0,0.42);
        }

        #sf-sw-pepe {
            position: absolute;
            inset: 0;
            width: 100%;
            height: 100%;
            object-fit: cover;
            filter: drop-shadow(0 0 15px var(--sf-glow));
        }

        #sf-sw-badge {
            position: absolute;
            left: 8px;
            bottom: 8px;
            padding: 5px 8px;
            border-radius: 999px;
            background: rgba(0,0,0,0.58);
            color: var(--sf-accent2);
            font-size: 10px;
            font-weight: 900;
            letter-spacing: 0.08em;
            text-transform: uppercase;
            border: 1px solid rgba(255,255,255,0.13);
        }

        #sf-sw-analog {
            width: 160px;
            height: 160px;
            display: block;
            border-radius: 999px;
            background: radial-gradient(circle, rgba(255,255,255,0.09), rgba(255,255,255,0.01));
            box-shadow:
                inset 0 0 0 1px rgba(255,255,255,0.10),
                0 0 22px rgba(0,0,0,0.45);
        }

        #sf-sw-time {
            margin-top: 12px;
            padding: 12px 10px;
            border-radius: 16px;
            text-align: center;
            color: var(--sf-accent);
            background:
                linear-gradient(180deg, rgba(255,255,255,0.09), rgba(255,255,255,0.035));
            border: 1px solid color-mix(in srgb, var(--sf-accent) 45%, transparent);
            box-shadow:
                inset 0 0 0 1px rgba(255,255,255,0.08),
                0 0 22px var(--sf-glow);
            font-size: 33px;
            line-height: 1;
            font-weight: 950;
            letter-spacing: 0.02em;
            text-shadow: 0 0 18px var(--sf-glow);
        }

        #sf-sw-controls {
            display: grid;
            grid-template-columns: 1fr 1fr 1fr;
            gap: 9px;
            margin-top: 12px;
        }

        .sf-sw-btn {
            appearance: none;
            border: 0;
            border-radius: 14px;
            padding: 11px 8px;
            color: white;
            font-family: inherit;
            font-size: 13px;
            font-weight: 950;
            cursor: pointer;
            background: rgba(255,255,255,0.12);
            box-shadow:
                inset 0 0 0 1px rgba(255,255,255,0.13),
                0 7px 16px rgba(0,0,0,0.30);
            transition: transform 120ms ease, filter 120ms ease, background 120ms ease;
        }

        .sf-sw-btn:hover {
            transform: translateY(-1px);
            filter: brightness(1.10);
        }

        .sf-sw-btn:active {
            transform: translateY(1px) scale(0.985);
        }

        #sf-sw-start {
            color: #111;
            background: linear-gradient(180deg, var(--sf-accent2), var(--sf-accent));
        }

        #sf-sw-start.sf-running {
            color: white;
            background: linear-gradient(180deg, #ff7777, #d92f2f);
        }

        #sf-sw-reset {
            background: linear-gradient(180deg, rgba(46,145,255,0.95), rgba(15,82,210,0.95));
        }

        #sf-sw-hide {
            background: linear-gradient(180deg, rgba(170,80,245,0.95), rgba(115,35,190,0.95));
        }

        #sf-sw-palette-wrap {
            margin-top: 12px;
            padding: 11px;
            border-radius: 17px;
            background: rgba(0,0,0,0.25);
            border: 1px solid rgba(255,255,255,0.10);
        }

        #sf-sw-palette-label {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 9px;
            margin-bottom: 10px;
            color: rgba(255,255,255,0.88);
            font-size: 13px;
            font-weight: 950;
        }

        #sf-sw-palette-label:before,
        #sf-sw-palette-label:after {
            content: "";
            height: 1px;
            flex: 1;
            background: color-mix(in srgb, var(--sf-accent) 55%, transparent);
        }

        #sf-sw-palettes {
            display: flex;
            justify-content: center;
            gap: 9px;
            flex-wrap: wrap;
        }

        .sf-palette-dot {
            width: 30px;
            height: 30px;
            border-radius: 999px;
            border: 2px solid rgba(255,255,255,0.25);
            cursor: pointer;
            box-shadow: inset 0 0 12px rgba(255,255,255,0.16), 0 4px 12px rgba(0,0,0,0.32);
            transition: transform 120ms ease, box-shadow 120ms ease, border 120ms ease;
        }

        .sf-palette-dot:hover {
            transform: translateY(-1px) scale(1.06);
        }

        .sf-palette-dot.sf-active {
            border-color: white;
            box-shadow:
                0 0 0 3px var(--sf-accent),
                0 0 18px var(--sf-glow),
                inset 0 0 12px rgba(255,255,255,0.22);
        }

        #sf-sw-footer {
            margin-top: 11px;
            padding: 10px 4px 0;
            display: flex;
            justify-content: space-between;
            align-items: center;
            color: color-mix(in srgb, var(--sf-accent2) 80%, white);
            font-size: 11px;
            border-top: 1px solid rgba(255,255,255,0.08);
        }

        #sf-sw-status {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            font-weight: 900;
        }

        #sf-sw-status-light {
            width: 8px;
            height: 8px;
            border-radius: 999px;
            background: #777;
            box-shadow: 0 0 8px rgba(255,255,255,0.35);
        }

        #sf-sw-wrap.sf-hidden {
            display: none !important;
        }

        @media (max-width: 520px) {
            #sf-sw-wrap {
                width: calc(100vw - 24px);
                left: 12px !important;
                right: 12px !important;
            }

            #sf-sw-main {
                grid-template-columns: 1fr;
            }

            #sf-sw-pepe-card {
                height: 135px;
            }

            #sf-sw-analog {
                margin: 0 auto;
            }

            #sf-sw-time {
                font-size: 28px;
            }
        }
    `;
    document.head.appendChild(style);

    const wrap = document.createElement("div");
    wrap.id = "sf-sw-wrap";
    wrap.innerHTML = `
        <div id="sf-sw-inner">
            <div id="sf-sw-header">
                <div id="sf-sw-title">SolarFren's Stopwatch</div>
                <div id="sf-sw-header-buttons">
                    <button id="sf-sw-minimize" class="sf-sw-mini" title="Compact">−</button>
                    <button id="sf-sw-x" class="sf-sw-mini" title="Hide">×</button>
                </div>
            </div>

            <div id="sf-sw-body">
                <div id="sf-sw-main">
                    <div id="sf-sw-pepe-card">
                        <img id="sf-sw-pepe" src="${SOLARFREN_IMG}" alt="SolarFren">
                        <div id="sf-sw-badge">Solar Mode</div>
                    </div>

                    <canvas id="sf-sw-analog" width="160" height="160"></canvas>
                </div>

                <div id="sf-sw-time">00:00:00.0</div>

                <div id="sf-sw-controls">
                    <button id="sf-sw-start" class="sf-sw-btn">▶ Start</button>
                    <button id="sf-sw-reset" class="sf-sw-btn">↻ Reset</button>
                    <button id="sf-sw-hide" class="sf-sw-btn">◉ Hide</button>
                </div>

                <div id="sf-sw-palette-wrap">
                    <div id="sf-sw-palette-label">Color Palette</div>
                    <div id="sf-sw-palettes"></div>
                </div>

                <div id="sf-sw-footer">
                    <span>Tip: drag me around</span>
                    <span id="sf-sw-status">
                        <span id="sf-sw-status-light"></span>
                        <span id="sf-sw-status-text">Idle</span>
                    </span>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(wrap);

    const canvas = wrap.querySelector("#sf-sw-analog");
    const ctx = canvas.getContext("2d");
    const timeEl = wrap.querySelector("#sf-sw-time");
    const startBtn = wrap.querySelector("#sf-sw-start");
    const resetBtn = wrap.querySelector("#sf-sw-reset");
    const hideBtn = wrap.querySelector("#sf-sw-hide");
    const xBtn = wrap.querySelector("#sf-sw-x");
    const minimizeBtn = wrap.querySelector("#sf-sw-minimize");
    const statusLight = wrap.querySelector("#sf-sw-status-light");
    const statusText = wrap.querySelector("#sf-sw-status-text");
    const body = wrap.querySelector("#sf-sw-body");
    const paletteContainer = wrap.querySelector("#sf-sw-palettes");

    function saveState() {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({
                elapsed,
                palette: currentPalette,
                left: wrap.style.left || saved.left || "",
                top: parseInt(wrap.style.top, 10) || saved.top || 80
            })
        );
    }

    function applyPalette(key) {
        currentPalette = palettes[key] ? key : "gold";
        const p = palettes[currentPalette];

        wrap.style.setProperty("--sf-accent", p.accent);
        wrap.style.setProperty("--sf-accent2", p.accent2);
        wrap.style.setProperty("--sf-bg1", p.bg1);
        wrap.style.setProperty("--sf-bg2", p.bg2);
        wrap.style.setProperty("--sf-glow", p.glow);

        for (const dot of paletteContainer.querySelectorAll(".sf-palette-dot")) {
            dot.classList.toggle("sf-active", dot.dataset.palette === currentPalette);
        }

        drawAnalog(currentTime());
        saveState();
    }

    function buildPaletteDots() {
        paletteContainer.innerHTML = "";

        for (const [key, p] of Object.entries(palettes)) {
            const dot = document.createElement("button");
            dot.className = "sf-palette-dot";
            dot.dataset.palette = key;
            dot.title = p.name;
            dot.style.background = `linear-gradient(135deg, ${p.accent2}, ${p.accent})`;
            dot.addEventListener("click", () => applyPalette(key));
            paletteContainer.appendChild(dot);
        }
    }

    function format(ms) {
        const total = Math.floor(ms / 1000);
        const h = String(Math.floor(total / 3600)).padStart(2, "0");
        const m = String(Math.floor((total % 3600) / 60)).padStart(2, "0");
        const s = String(total % 60).padStart(2, "0");
        const d = Math.floor((ms % 1000) / 100);

        return `${h}:${m}:${s}.${d}`;
    }

    function currentTime() {
        return running ? elapsed + (Date.now() - startTime) : elapsed;
    }

    function hexToRgba(hex, alpha) {
        const clean = hex.replace("#", "");
        const value = parseInt(clean, 16);
        const r = (value >> 16) & 255;
        const g = (value >> 8) & 255;
        const b = value & 255;

        return `rgba(${r},${g},${b},${alpha})`;
    }

    function drawHand(cx, cy, angle, length, width, color) {
        ctx.strokeStyle = color;
        ctx.lineWidth = width;
        ctx.lineCap = "round";

        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(cx + Math.cos(angle) * length, cy + Math.sin(angle) * length);
        ctx.stroke();
    }

    function drawAnalog(ms) {
        const p = palettes[currentPalette] || palettes.gold;
        const w = canvas.width;
        const h = canvas.height;
        const cx = w / 2;
        const cy = h / 2;
        const r = 66;

        ctx.clearRect(0, 0, w, h);

        const face = ctx.createRadialGradient(cx, cy, 5, cx, cy, r);
        face.addColorStop(0, hexToRgba(p.accent2, 0.16));
        face.addColorStop(0.65, "rgba(255,255,255,0.035)");
        face.addColorStop(1, "rgba(0,0,0,0.45)");

        ctx.fillStyle = face;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = hexToRgba(p.accent, 0.95);
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = "rgba(255,255,255,0.14)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(cx, cy, r - 8, 0, Math.PI * 2);
        ctx.stroke();

        for (let i = 0; i < 60; i++) {
            const a = (i / 60) * Math.PI * 2 - Math.PI / 2;
            const major = i % 5 === 0;
            const inner = major ? r - 13 : r - 7;

            ctx.strokeStyle = major ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,0.42)";
            ctx.lineWidth = major ? 2.5 : 1.1;
            ctx.lineCap = "round";

            ctx.beginPath();
            ctx.moveTo(cx + Math.cos(a) * inner, cy + Math.sin(a) * inner);
            ctx.lineTo(cx + Math.cos(a) * (r - 1), cy + Math.sin(a) * (r - 1));
            ctx.stroke();
        }

        const seconds = (ms / 1000) % 60;
        const minutes = (ms / 60000) % 60;
        const hours = (ms / 3600000) % 12;

        const secondAngle = (seconds / 60) * Math.PI * 2 - Math.PI / 2;
        const minuteAngle = (minutes / 60) * Math.PI * 2 - Math.PI / 2;
        const hourAngle = (hours / 12) * Math.PI * 2 - Math.PI / 2;

        drawHand(cx, cy, hourAngle, r - 34, 5.5, hexToRgba(p.accent2, 0.97));
        drawHand(cx, cy, minuteAngle, r - 22, 4, "rgba(80,210,255,0.96)");
        drawHand(cx, cy, secondAngle, r - 10, 2.4, "rgba(255,75,75,0.98)");

        ctx.fillStyle = hexToRgba(p.accent, 1);
        ctx.beginPath();
        ctx.arc(cx, cy, 7, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "rgba(0,0,0,0.75)";
        ctx.beginPath();
        ctx.arc(cx, cy, 3, 0, Math.PI * 2);
        ctx.fill();
    }

    function update() {
        const current = currentTime();

        timeEl.textContent = format(current);
        drawAnalog(current);

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({
                elapsed: current,
                palette: currentPalette,
                left: wrap.style.left || saved.left || "",
                top: parseInt(wrap.style.top, 10) || saved.top || 80
            })
        );
    }

    function setRunningState(isRunning) {
        running = isRunning;

        if (running) {
            startTime = Date.now();
            startBtn.textContent = "⏸ Pause";
            startBtn.classList.add("sf-running");
            statusLight.style.background = "#ff4d4d";
            statusLight.style.boxShadow = "0 0 12px rgba(255,77,77,0.95)";
            statusText.textContent = "Running";

            if (!interval) {
                interval = setInterval(update, 40);
            }
        } else {
            startBtn.textContent = "▶ Start";
            startBtn.classList.remove("sf-running");
            statusLight.style.background = "#777";
            statusLight.style.boxShadow = "0 0 8px rgba(255,255,255,0.35)";
            statusText.textContent = "Idle";

            clearInterval(interval);
            interval = null;
            update();
        }
    }

    function toggleOverlay() {
        wrap.classList.toggle("sf-hidden");
    }

    startBtn.addEventListener("click", () => {
        if (running) {
            elapsed += Date.now() - startTime;
            setRunningState(false);
        } else {
            setRunningState(true);
        }
    });

    resetBtn.addEventListener("click", () => {
        elapsed = 0;
        startTime = 0;
        setRunningState(false);
        update();
        saveState();
    });

    hideBtn.addEventListener("click", toggleOverlay);
    xBtn.addEventListener("click", toggleOverlay);

    minimizeBtn.addEventListener("click", () => {
        const hidden = body.style.display === "none";
        body.style.display = hidden ? "block" : "none";
        minimizeBtn.textContent = hidden ? "−" : "+";
    });

    let dragging = false;
    let offsetX = 0;
    let offsetY = 0;

    wrap.addEventListener("mousedown", (e) => {
        if (e.target.closest("button")) return;

        dragging = true;
        wrap.style.cursor = "grabbing";

        const rect = wrap.getBoundingClientRect();
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;
    });

    document.addEventListener("mousemove", (e) => {
        if (!dragging) return;

        const left = Math.max(0, Math.min(window.innerWidth - wrap.offsetWidth, e.clientX - offsetX));
        const top = Math.max(0, Math.min(window.innerHeight - 40, e.clientY - offsetY));

        wrap.style.left = `${left}px`;
        wrap.style.top = `${top}px`;
        wrap.style.right = "auto";

        saveState();
    });

    document.addEventListener("mouseup", () => {
        dragging = false;
        wrap.style.cursor = "grab";
    });

    document.addEventListener("keydown", (e) => {
        if (e.altKey && e.key.toLowerCase() === "s") {
            toggleOverlay();
        }
    });

    if (typeof GM_registerMenuCommand === "function") {
        GM_registerMenuCommand("Toggle SolarFren's Stopwatch", toggleOverlay);
        GM_registerMenuCommand("Reset SolarFren's Stopwatch", () => {
            elapsed = 0;
            startTime = 0;
            setRunningState(false);
            update();
        });
    }

    buildPaletteDots();
    applyPalette(currentPalette);
    update();
})();
