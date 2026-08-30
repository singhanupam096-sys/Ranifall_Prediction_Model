import { useState, useEffect, useRef } from "react";

const STEPS = [
  { id: 0, label: "Images = Numbers", emoji: "🔢" },
  { id: 1, label: "Filters Find Patterns", emoji: "🔍" },
  { id: 2, label: "ReLU & MaxPool", emoji: "⚡" },
  { id: 3, label: "Layers Go Deeper", emoji: "📚" },
  { id: 4, label: "Final Decision", emoji: "🎯" },
  { id: 5, label: "Your Full CNN", emoji: "🧠" },
];

const palette = {
  bg: "#0f1117",
  card: "#1a1d27",
  border: "#2a2d3a",
  accent: "#4f9cf9",
  accentDim: "#1e3a5f",
  green: "#34d399",
  greenDim: "#0d3327",
  purple: "#a78bfa",
  purpleDim: "#2d1f5e",
  coral: "#f87171",
  coralDim: "#3b1a1a",
  amber: "#fbbf24",
  text: "#e2e8f0",
  textMuted: "#8892a4",
  textDim: "#4a5568",
};

/* ── shared tiny components ── */
const Callout = ({ children }) => (
  <div style={{
    background: palette.accentDim, borderLeft: `3px solid ${palette.accent}`,
    borderRadius: "0 8px 8px 0", padding: "10px 14px",
    fontSize: 12, color: palette.accent, marginTop: 12, lineHeight: 1.6,
  }}>{children}</div>
);

const Tag = ({ children, color = palette.accent, bg = palette.accentDim }) => (
  <span style={{
    background: bg, color, borderRadius: 4, padding: "2px 8px",
    fontSize: 11, fontWeight: 600, letterSpacing: "0.04em",
  }}>{children}</span>
);

/* ══════════════════════════════════════════════════════════════════
   STEP 1 — Images = Numbers
══════════════════════════════════════════════════════════════════ */
function Step1() {
  const [hovered, setHovered] = useState(null);
  const grid = [
    [220,215,200,190,185,195,210,225],
    [210,150,100,80,85,105,155,215],
    [200,100,60,30,35,65,110,205],
    [195,85,35,10,12,40,90,200],
    [198,90,40,12,15,42,92,202],
    [205,105,65,32,38,68,115,210],
    [215,158,108,88,90,112,162,218],
    [225,218,205,198,200,210,220,228],
  ];
  const label = (v) =>
    v < 40 ? "☁️ Dark cloud core" : v < 100 ? "🌧 Cloud shadow" : v < 170 ? "🌥 Grey cloud" : "☀️ Bright sky";

  return (
    <div>
      <p style={{ color: palette.textMuted, fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
        Your camera captures light. Your CNN only understands numbers. Every image is just a
        <strong style={{ color: palette.text }}> grid of numbers</strong> — 0 = black, 255 = white.
        Hover any pixel below to inspect its value.
      </p>
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap", alignItems: "flex-start" }}>
        {/* pixel grid */}
        <div>
          <p style={{ color: palette.textMuted, fontSize: 12, marginBottom: 6 }}>Cloud photo (hover to inspect)</p>
          <div style={{ display: "inline-grid", gridTemplateColumns: "repeat(8,28px)", gap: 2 }}>
            {grid.flat().map((v, i) => {
              const r = Math.floor(i / 8), c = i % 8;
              const hot = hovered && hovered[0] === r && hovered[1] === c;
              return (
                <div key={i}
                  onMouseEnter={() => setHovered([r, c])}
                  onMouseLeave={() => setHovered(null)}
                  style={{
                    width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center",
                    background: hot ? palette.accent : `rgb(${v},${v},${v})`,
                    borderRadius: 3, fontSize: 9, fontWeight: 700, cursor: "crosshair",
                    color: hot ? "#fff" : v > 140 ? "#222" : "#eee",
                    outline: hot ? `2px solid ${palette.accent}` : "none",
                    transition: "all .1s",
                  }}
                >{hot ? v : ""}</div>
              );
            })}
          </div>
          {hovered ? (
            <p style={{ color: palette.accent, fontSize: 12, marginTop: 6, minHeight: 18 }}>
              Pixel ({hovered[0]},{hovered[1]}) = <strong>{grid[hovered[0]][hovered[1]]}</strong> → {label(grid[hovered[0]][hovered[1]])}
            </p>
          ) : <p style={{ color: palette.textDim, fontSize: 12, marginTop: 6, minHeight: 18 }}>Hover a pixel…</p>}
        </div>
        {/* info panel */}
        <div style={{ flex: 1, minWidth: 200 }}>
          <p style={{ color: palette.textMuted, fontSize: 12, marginBottom: 6 }}>Numbers inside (brightness values)</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(8,1fr)", gap: 2, fontFamily: "monospace", fontSize: 10, marginBottom: 16 }}>
            {grid.flat().map((v, i) => {
              const r = Math.floor(i / 8), c = i % 8;
              const hot = hovered && hovered[0] === r && hovered[1] === c;
              return (
                <span key={i} style={{
                  textAlign: "center", padding: "2px 0", borderRadius: 2,
                  color: hot ? palette.accent : `hsl(0,0%,${Math.round(v / 255 * 45 + 25)}%)`,
                  background: hot ? palette.accentDim : "transparent",
                  fontWeight: hot ? 700 : 400,
                }}>{v}</span>
              );
            })}
          </div>
          <div style={{ background: palette.card, borderRadius: 8, padding: 12, border: `1px solid ${palette.border}` }}>
            <p style={{ fontWeight: 600, fontSize: 13, color: palette.text, margin: "0 0 4px" }}>RGB adds colour</p>
            <p style={{ color: palette.textMuted, fontSize: 12, margin: "0 0 4px" }}>Each pixel has <strong style={{ color: palette.text }}>3</strong> values: Red, Green, Blue.</p>
            <p style={{ color: palette.textMuted, fontSize: 12, margin: 0 }}>
              Sky pixel: <span style={{ color: "#f87171" }}>R=80</span>, <span style={{ color: "#34d399" }}>G=140</span>, <span style={{ color: "#4f9cf9" }}>B=220</span>
            </p>
          </div>
          <Callout>
            <strong>Your project:</strong> 128×128 image × 3 channels = <strong>49,152 numbers</strong> enter your CNN every prediction.
          </Callout>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   STEP 2 — Convolution / Filters
══════════════════════════════════════════════════════════════════ */
function Step2() {
  const [pos, setPos] = useState(-1);
  const timerRef = useRef(null);
  const canvasRef = useRef(null);
  const img = [[20,22,25,200,210],[18,20,28,195,205],[22,25,30,198,208],[20,18,22,202,212],[25,22,28,200,215]];
  const kern = [[-1,0,1],[-1,0,1],[-1,0,1]];
  const outVals = [];
  for (let r = 0; r <= 2; r++) for (let c = 0; c <= 2; c++) {
    let s = 0;
    for (let dr = 0; dr < 3; dr++) for (let dc = 0; dc < 3; dc++) s += img[r+dr][c+dc] * kern[dr][dc];
    outVals.push({ r, c, v: Math.max(0, Math.min(510, s)) });
  }

  useEffect(() => {
    let p = 0;
    timerRef.current = setInterval(() => {
      setPos(p % 10 < 9 ? p % 10 : -1);
      p++;
    }, 800);
    return () => clearInterval(timerRef.current);
  }, []);

  useEffect(() => {
    const cvs = canvasRef.current;
    if (!cvs) return;
    const ctx = cvs.getContext("2d");
    const SZ = 28, OX = 8, OY = 22;
    ctx.fillStyle = "#111318"; ctx.fillRect(0, 0, 160, 155);
    img.forEach((row, r) => row.forEach((v, c) => {
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(OX + c * SZ, OY + r * SZ, SZ - 2, SZ - 2);
      ctx.fillStyle = v > 100 ? "#111" : "#eee";
      ctx.font = "8px monospace"; ctx.textAlign = "center";
      ctx.fillText(v, OX + c * SZ + SZ/2 - 1, OY + r * SZ + SZ/2 + 3);
    }));
    if (pos >= 0 && pos < 9) {
      const kr = Math.floor(pos / 3), kc = pos % 3;
      ctx.strokeStyle = palette.accent; ctx.lineWidth = 2;
      ctx.strokeRect(OX + kc * SZ - 1, OY + kr * SZ - 1, SZ * 3, SZ * 3);
    }
    ctx.fillStyle = palette.textDim; ctx.font = "10px sans-serif"; ctx.textAlign = "left";
    ctx.fillText("5×5 input image", OX, 14);
  }, [pos]);

  const currentResult = pos >= 0 && pos < 9 ? outVals[pos] : null;

  return (
    <div>
      <p style={{ color: palette.textMuted, fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
        A <strong style={{ color: palette.text }}>filter (kernel)</strong> is a tiny 3×3 grid of numbers
        that slides across the image. At each position it multiplies with pixels beneath and sums the result —
        detecting a specific visual pattern. Watch it animate below.
      </p>
      <div style={{ display: "flex", gap: 20, flexWrap: "wrap", alignItems: "flex-start" }}>
        <div>
          <canvas ref={canvasRef} width={160} height={155} style={{ borderRadius: 6, display: "block", border: `1px solid ${palette.border}` }} />
          <p style={{ color: palette.textMuted, fontSize: 11, marginTop: 6, fontFamily: "monospace", minHeight: 20 }}>
            {currentResult ? `Sum = ${Math.round(currentResult.v)} → cell (${currentResult.r},${currentResult.c})` : "Watching kernel sweep…"}
          </p>
        </div>
        <div style={{ flex: 1, minWidth: 210 }}>
          <p style={{ color: palette.textMuted, fontSize: 12, marginBottom: 6 }}>Kernel: vertical edge detector</p>
          <div style={{ display: "inline-grid", gridTemplateColumns: "repeat(3,36px)", gap: 3, marginBottom: 14 }}>
            {kern.flat().map((v, i) => (
              <div key={i} style={{
                width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 15, fontWeight: 700,
                background: palette.card, borderRadius: 6, border: `1px solid ${palette.border}`,
                color: v > 0 ? palette.green : v < 0 ? palette.coral : palette.textDim,
              }}>{v}</div>
            ))}
          </div>
          <p style={{ color: palette.textMuted, fontSize: 12, marginBottom: 6 }}>Feature map output (animating)</p>
          <div style={{ display: "inline-grid", gridTemplateColumns: "repeat(3,52px)", gap: 4 }}>
            {outVals.map(({ r, c, v }) => {
              const active = pos >= 0 && outVals.findIndex(o => o.r === r && o.c === c) < pos;
              return (
                <div key={`${r}${c}`} style={{
                  width: 52, height: 52, display: "flex", alignItems: "center", justifyContent: "center",
                  fontFamily: "monospace", fontSize: 13, fontWeight: 600, borderRadius: 8,
                  background: active ? `rgba(79,156,249,${v/510 * 0.6 + 0.1})` : palette.card,
                  border: `1px solid ${active ? palette.accent : palette.border}`,
                  color: active ? palette.accent : palette.textDim,
                  transition: "all .3s",
                }}>{active ? Math.round(v) : "?"}</div>
              );
            })}
          </div>
          <Callout>
            <strong>Intuition:</strong> Left column is dark (≈20), right is bright (≈200). This kernel outputs HIGH values at dark-to-bright boundaries — detecting the vertical edge. The CNN <em>learns</em> which kernels to use.
          </Callout>
        </div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   STEP 3 — ReLU + MaxPool
══════════════════════════════════════════════════════════════════ */
function Step3() {
  const reluPoints = [-120,-87,-50,-30,-10,0,10,30,60,100,143,180];
  const pool4 = [[12,8,200,180],[5,3,170,195],[15,20,10,8],[18,12,6,4]];
  const maxVals = [[12,200],[20,10]];
  const isMax = (r,c) =>
    (r<2&&c<2&&pool4[r][c]===12)||(r<2&&c>=2&&pool4[r][c]===200)||
    (r>=2&&c<2&&pool4[r][c]===20)||(r>=2&&c>=2&&pool4[r][c]===10);

  return (
    <div>
      <p style={{ color: palette.textMuted, fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
        After every convolution, two more operations run.{" "}
        <strong style={{ color: palette.green }}>ReLU</strong> kills negative noise.{" "}
        <strong style={{ color: palette.amber }}>MaxPooling</strong> shrinks the map while keeping only the strongest signals.
      </p>
      <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
        {/* ReLU */}
        <div style={{ flex: 1, minWidth: 220, background: palette.card, border: `1px solid ${palette.border}`, borderRadius: 12, padding: 14 }}>
          <p style={{ fontWeight: 600, fontSize: 13, color: palette.green, margin: "0 0 6px" }}>1. ReLU — the "keep positives" switch</p>
          <p style={{ color: palette.textMuted, fontSize: 12, lineHeight: 1.6, margin: "0 0 12px" }}>
            Any negative number → becomes 0. Positive → unchanged. Lets the network express "I found something" vs "nothing here".
          </p>
          <p style={{ fontFamily: "monospace", fontSize: 13, fontWeight: 700, textAlign: "center", marginBottom: 8, color: palette.text }}>f(x) = max(0, x)</p>
          {/* simple bar chart */}
          <div style={{ display: "flex", gap: 3, alignItems: "flex-end", height: 80, marginBottom: 4 }}>
            {reluPoints.map((v, i) => {
              const pos2 = v >= 0;
              return (
                <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "flex-end" }}>
                  {pos2 ? (
                    <div style={{ width: "100%", height: Math.round(v / 1.8), background: palette.green, borderRadius: "3px 3px 0 0", minHeight: 2 }} />
                  ) : (
                    <div style={{ width: "100%", height: 2, background: palette.coral, borderRadius: 2 }} />
                  )}
                </div>
              );
            })}
          </div>
          <div style={{ display: "flex", gap: 12, fontSize: 12, justifyContent: "center" }}>
            <span><span style={{ color: palette.coral }}>●</span> Negative → <strong style={{ color: palette.coral }}>0</strong></span>
            <span><span style={{ color: palette.green }}>●</span> Positive → <strong style={{ color: palette.green }}>kept</strong></span>
          </div>
        </div>

        {/* MaxPool */}
        <div style={{ flex: 1, minWidth: 220, background: palette.card, border: `1px solid ${palette.border}`, borderRadius: 12, padding: 14 }}>
          <p style={{ fontWeight: 600, fontSize: 13, color: palette.amber, margin: "0 0 6px" }}>2. MaxPool — shrink, keep the best</p>
          <p style={{ color: palette.textMuted, fontSize: 12, lineHeight: 1.6, margin: "0 0 10px" }}>
            Divide into 2×2 blocks. Pick the maximum from each. Result: half the size, same important info. Makes the network robust to small shifts.
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            {/* 4×4 grid */}
            <div>
              <p style={{ color: palette.textDim, fontSize: 10, marginBottom: 4 }}>4×4 input</p>
              <div style={{ display: "inline-grid", gridTemplateColumns: "repeat(4,28px)", gap: 2 }}>
                {pool4.flat().map((v, i) => {
                  const r = Math.floor(i/4), c = i%4;
                  const m = isMax(r, c);
                  const blockBorder = `1px solid ${r<2&&c<2||r>=2&&c>=2 ? palette.amber : palette.accent}`;
                  return (
                    <div key={i} style={{
                      width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center",
                      background: m ? "rgba(251,191,36,0.25)" : "#111318",
                      border: m ? `1px solid ${palette.amber}` : `1px solid ${palette.border}`,
                      borderRadius: 4, fontSize: 11, fontWeight: m ? 700 : 400,
                      color: m ? palette.amber : palette.textDim,
                    }}>{v}</div>
                  );
                })}
              </div>
            </div>
            <span style={{ fontSize: 20, color: palette.textDim }}>→</span>
            {/* 2×2 output */}
            <div>
              <p style={{ color: palette.textDim, fontSize: 10, marginBottom: 4 }}>2×2 output</p>
              <div style={{ display: "inline-grid", gridTemplateColumns: "repeat(2,38px)", gap: 2 }}>
                {maxVals.flat().map((v, i) => (
                  <div key={i} style={{
                    width: 38, height: 38, display: "flex", alignItems: "center", justifyContent: "center",
                    background: "rgba(251,191,36,0.2)", border: `1px solid ${palette.amber}`,
                    borderRadius: 6, fontSize: 14, fontWeight: 700, color: palette.amber,
                  }}>{v}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Callout>
        <strong>Your CNN:</strong> Each of the 3 blocks runs Conv → <Tag>BatchNorm</Tag>{" → "}
        <Tag color={palette.green} bg={palette.greenDim}>ReLU</Tag>{" → "}
        <Tag color={palette.amber} bg="#332a10">MaxPool</Tag>.
        {" "}BatchNorm auto-adjusts the scale of activations between steps so training stays stable and fast.
      </Callout>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   STEP 4 — Layers go deeper
══════════════════════════════════════════════════════════════════ */
function Step4() {
  const blocks = [
    {
      n: 1, label: "Block 1 — raw features", filters: 32, mapSize: "64×64",
      color: palette.accent, bg: palette.accentDim,
      what: "Detects edges, colour transitions, brightness gradients.",
      cloud: "Edge between white cloud and blue sky. Sudden dark patches. Brightness blotches.",
    },
    {
      n: 2, label: "Block 2 — textures & shapes", filters: 64, mapSize: "32×32",
      color: palette.green, bg: palette.greenDim,
      what: "Combines edges into textures — rough, smooth, layered, fluffy.",
      cloud: "Fluffy rounded bumps (cumulus). Flat grey sheets (stratus). Rough dark patches (nimbus).",
    },
    {
      n: 3, label: "Block 3 — cloud-type signatures", filters: 128, mapSize: "16×16",
      color: palette.purple, bg: palette.purpleDim,
      what: "Combines textures into full cloud identities — complete scene understanding.",
      cloud: "Thin wispy streaks (No Rain) → scattered grey clumps (Low) → solid grey ceiling (Moderate) → dark dense wall (High).",
    },
  ];

  return (
    <div>
      <p style={{ color: palette.textMuted, fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
        Each conv block builds on the previous one. The deeper you go, the more{" "}
        <em>abstract</em> and <em>meaningful</em> the patterns become — automatically,
        without any human labelling.
      </p>

      {/* hierarchy visualisation */}
      <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 16, flexWrap: "wrap" }}>
        {["128×128\nRaw pixels", "64×64\nEdges", "32×32\nTextures", "16×16\nCloud types", "Output\n5 classes"].map((label, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{
              background: [palette.card, palette.accentDim, palette.greenDim, palette.purpleDim, palette.coralDim][i],
              border: `1px solid ${[palette.border, palette.accent, palette.green, palette.purple, palette.coral][i]}`,
              borderRadius: 8, padding: "6px 10px", textAlign: "center", minWidth: 60,
            }}>
              {label.split("\n").map((l, j) => (
                <p key={j} style={{ margin: 0, fontSize: j === 0 ? 11 : 10, fontWeight: j === 0 ? 600 : 400, color: [palette.textDim, palette.accent, palette.green, palette.purple, palette.coral][i] }}>{l}</p>
              ))}
            </div>
            {i < 4 && <span style={{ color: palette.textDim, fontSize: 16 }}>→</span>}
          </div>
        ))}
      </div>

      {blocks.map(b => (
        <div key={b.n} style={{
          border: `1px solid ${palette.border}`, borderLeft: `3px solid ${b.color}`,
          borderRadius: 10, padding: 14, marginBottom: 10, display: "flex", gap: 14, alignItems: "flex-start",
          background: palette.card,
        }}>
          <div style={{
            width: 40, height: 40, borderRadius: "50%", background: b.bg,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 16, fontWeight: 700, color: b.color, flexShrink: 0,
          }}>{b.n}</div>
          <div style={{ flex: 1 }}>
            <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 4, flexWrap: "wrap" }}>
              <p style={{ fontWeight: 600, fontSize: 13, color: palette.text, margin: 0 }}>{b.label}</p>
              <Tag color={b.color} bg={b.bg}>{b.filters} filters</Tag>
              <Tag color={palette.textMuted} bg={palette.border}>map: {b.mapSize}</Tag>
            </div>
            <p style={{ color: palette.textMuted, fontSize: 12, lineHeight: 1.6, margin: "0 0 4px" }}>{b.what}</p>
            <p style={{ color: palette.textDim, fontSize: 12, lineHeight: 1.5, margin: 0 }}>
              <span style={{ color: b.color, fontWeight: 600 }}>For clouds → </span>{b.cloud}
            </p>
          </div>
        </div>
      ))}
      <Callout>
        <strong>Key insight:</strong> You never tell the CNN what edges or textures to look for. It discovers the right filters automatically by adjusting millions of numbers (weights) to minimise mistakes on your training images.
      </Callout>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   STEP 5 — Final Decision (Dense + Softmax)
══════════════════════════════════════════════════════════════════ */
function Step5() {
  const [animated, setAnimated] = useState(false);
  useEffect(() => { const t = setTimeout(() => setAnimated(true), 200); return () => clearTimeout(t); }, []);

  const classes = [
    { name: "No Rain",       pct: 4,  color: palette.accent },
    { name: "Low Rainfall",  pct: 8,  color: palette.green },
    { name: "Moderate",      pct: 12, color: palette.amber },
    { name: "High Rainfall", pct: 72, color: palette.coral },
    { name: "Not A Cloud",   pct: 4,  color: palette.textMuted },
  ];

  return (
    <div>
      <p style={{ color: palette.textMuted, fontSize: 14, lineHeight: 1.7, marginBottom: 16 }}>
        After 3 conv blocks the feature map is <strong style={{ color: palette.text }}>flattened</strong> into
        a single list and fed through fully-connected (dense) layers. The final layer applies{" "}
        <strong style={{ color: palette.purple }}>Softmax</strong> — converting raw scores into 5 probabilities that always sum to 100%.
      </p>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", alignItems: "flex-start" }}>
        {/* probability bars */}
        <div style={{ flex: 1, minWidth: 220 }}>
          <p style={{ color: palette.textMuted, fontSize: 12, marginBottom: 10 }}>Example: dark, dense storm cloud input</p>
          {classes.map(c => (
            <div key={c.name} style={{ marginBottom: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, marginBottom: 4 }}>
                <span style={{ color: palette.textMuted }}>{c.name}</span>
                <span style={{ fontWeight: 700, color: c.color }}>{c.pct}%</span>
              </div>
              <div style={{ background: "#1a1d27", borderRadius: 4, height: 8, overflow: "hidden" }}>
                <div style={{
                  height: "100%", borderRadius: 4, background: c.color,
                  width: animated ? `${c.pct}%` : "0%",
                  transition: "width 1s cubic-bezier(.4,0,.2,1)",
                }} />
              </div>
            </div>
          ))}
          <p style={{ color: palette.textDim, fontSize: 11, marginTop: 6 }}>All bars always sum to 100% — that's what Softmax guarantees.</p>
        </div>
        {/* info cards */}
        <div style={{ minWidth: 180 }}>
          <div style={{ background: palette.coralDim, border: `1px solid ${palette.coral}`, borderRadius: 10, padding: 14, textAlign: "center", marginBottom: 10 }}>
            <p style={{ color: palette.textDim, fontSize: 11, margin: "0 0 4px" }}>PREDICTION</p>
            <p style={{ fontSize: 20, fontWeight: 700, color: palette.coral, margin: "0 0 4px" }}>High Rainfall</p>
            <p style={{ color: palette.textMuted, fontSize: 12, margin: 0 }}>72% confidence</p>
          </div>
          <div style={{ background: palette.card, border: `1px solid ${palette.border}`, borderRadius: 10, padding: 12 }}>
            <p style={{ fontWeight: 600, fontSize: 13, color: palette.purple, margin: "0 0 4px" }}>Dropout (0.5)</p>
            <p style={{ color: palette.textMuted, fontSize: 12, lineHeight: 1.6, margin: 0 }}>
              During training, randomly turns off 50% of dense neurons each step — forces the network to learn multiple independent paths, preventing memorisation.
            </p>
          </div>
        </div>
      </div>
      <Callout>
        <strong>Dense layers explained:</strong> Flatten converts the 16×16×128 feature map into one long vector (32,768 numbers). A fully-connected layer then learns which combinations of those numbers signal each rainfall class. Dropout makes this generalise better.
      </Callout>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   STEP 6 — Full CNN Architecture
══════════════════════════════════════════════════════════════════ */
function Step6() {
  const [selected, setSelected] = useState(null);
  const blocks = [
    {
      id: "input", x: 8, w: 72, label: "Input", sub: ["128×128", "RGB image", "49,152 nums"], color: palette.accent, bg: palette.accentDim,
      detail: "Your 128×128 RGB cloud photo. Each of the 3 colour channels is a 128×128 grid of values 0–255. Stacked together: 49,152 numbers flow into the first convolutional block.",
    },
    {
      id: "cb1", x: 96, w: 106, label: "Conv Block 1", sub: ["Conv2D (32)", "BatchNorm", "ReLU", "MaxPool 2×2", "→ 64×64"], color: palette.green, bg: palette.greenDim,
      detail: "32 filters slide across the image detecting edges and brightness transitions. BatchNorm normalises activations. ReLU kills negatives. MaxPool halves the spatial size from 128→64.",
    },
    {
      id: "cb2", x: 218, w: 106, label: "Conv Block 2", sub: ["Conv2D (64)", "BatchNorm", "ReLU", "MaxPool 2×2", "→ 32×32"], color: palette.green, bg: palette.greenDim,
      detail: "64 filters combine the edges from block 1 into textures and shapes: fluffy cumulus bumps, flat stratus sheets, rough nimbus patches. Map halves again: 64→32.",
    },
    {
      id: "cb3", x: 340, w: 106, label: "Conv Block 3", sub: ["Conv2D (128)", "BatchNorm", "ReLU", "MaxPool 2×2", "→ 16×16"], color: palette.purple, bg: palette.purpleDim,
      detail: "128 filters recognise complete cloud-type signatures: the wispy pattern of cirrus, the dark wall of cumulonimbus. Map halves again: 32→16.",
    },
    {
      id: "dense", x: 462, w: 88, label: "Dense", sub: ["Flatten", "FC layer", "Dropout 0.5", "ReLU"], color: palette.amber, bg: "#332a10",
      detail: "Flatten converts 16×16×128 feature maps into one vector of 32,768 numbers. A fully-connected layer learns which combinations signal each class. Dropout (50%) randomly drops neurons during training to prevent overfitting.",
    },
    {
      id: "out", x: 566, w: 66, label: "Output", sub: ["Softmax", "No Rain", "Low", "Moderate", "High", "Not Cloud"], color: palette.coral, bg: palette.coralDim,
      detail: "Softmax converts 5 raw scores into 5 probabilities that sum to exactly 100%. The class with the highest probability is the prediction: No Rain / Low / Moderate / High Rainfall / Not A Cloud.",
    },
  ];
  const selBlock = blocks.find(b => b.id === selected);

  return (
    <div>
      <p style={{ color: palette.textMuted, fontSize: 14, lineHeight: 1.7, marginBottom: 12 }}>
        Your complete model — click any block to see what it does. Each stage transforms the image from raw pixels into a confident rainfall prediction.
      </p>
      {/* SVG diagram */}
      <div style={{ overflowX: "auto", marginBottom: 12 }}>
        <svg width="660" height="260" viewBox="0 0 660 260" style={{ display: "block", minWidth: 600 }}>
          <defs>
            <marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M2 1L8 5L2 9" fill="none" stroke="#4a5568" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </marker>
          </defs>

          <text x="330" y="18" textAnchor="middle" style={{ fill: palette.text, fontSize: 13, fontWeight: 600 }}>Your CNN: cloud image → rainfall prediction</text>
          <text x="330" y="34" textAnchor="middle" style={{ fill: palette.textDim, fontSize: 11 }}>Click any block to learn more</text>

          {/* arrows */}
          {[80,202,324,446,550].map((x, i) => (
            <line key={i} x1={x} y1={156} x2={x+16} y2={156} stroke="#4a5568" strokeWidth={1.5} markerEnd="url(#arr)"/>
          ))}

          {/* blocks */}
          {blocks.map(b => {
            const mid = b.x + b.w / 2;
            const lineH = 14;
            const totalH = b.sub.length * lineH + 34;
            const yStart = Math.max(60, 156 - totalH / 2);
            const isSel = selected === b.id;
            return (
              <g key={b.id} onClick={() => setSelected(isSel ? null : b.id)} style={{ cursor: "pointer" }}>
                <rect x={b.x} y={yStart} width={b.w} height={totalH} rx={8}
                  fill={isSel ? b.bg : "#1a1d27"}
                  stroke={isSel ? b.color : "#2a2d3a"}
                  strokeWidth={isSel ? 2 : 1}
                />
                <text x={mid} y={yStart + 18} textAnchor="middle"
                  style={{ fill: b.color, fontSize: 12, fontWeight: 600 }}>{b.label}</text>
                {b.sub.map((s, i) => (
                  <text key={i} x={mid} y={yStart + 32 + i * lineH} textAnchor="middle"
                    style={{ fill: isSel ? b.color : palette.textDim, fontSize: 10 }}>{s}</text>
                ))}
              </g>
            );
          })}

          {/* bottom annotations */}
          {[
            [149, "Learns edges"],
            [271, "Learns textures"],
            [393, "Learns cloud types"],
            [506, "Combines all"],
            [599, "5 classes"],
          ].map(([x, label]) => (
            <text key={x} x={x} y={240} textAnchor="middle"
              style={{ fill: palette.textDim, fontSize: 10 }}>{label}</text>
          ))}
          <text x="330" y="256" textAnchor="middle" style={{ fill: palette.textDim, fontSize: 10 }}>
            Feature map shrinks 128→64→32→16px · Filters grow 32→64→128 (more patterns per level)
          </text>
        </svg>
      </div>

      {/* detail panel */}
      {selBlock && (
        <div style={{
          background: selBlock.bg, border: `1px solid ${selBlock.color}`,
          borderRadius: 10, padding: 14,
          animation: "fadeIn .2s ease",
        }}>
          <p style={{ fontWeight: 700, fontSize: 13, color: selBlock.color, margin: "0 0 6px" }}>{selBlock.label}</p>
          <p style={{ color: palette.text, fontSize: 13, lineHeight: 1.7, margin: 0 }}>{selBlock.detail}</p>
        </div>
      )}

      {!selBlock && (
        <Callout>
          <strong>Training loop:</strong> Show the CNN a cloud image → it predicts a class → compare to the real label → calculate the error (Cross-Entropy loss) → backpropagation adjusts every weight slightly to reduce the error → repeat 1000s of times. After training, the filters contain all the cloud knowledge.
        </Callout>
      )}
      <style>{`@keyframes fadeIn{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:translateY(0)}}`}</style>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════
   MAIN APP
══════════════════════════════════════════════════════════════════ */
const stepComponents = [Step1, Step2, Step3, Step4, Step5, Step6];

export default function App() {
  const [cur, setCur] = useState(0);
  const StepContent = stepComponents[cur];

  return (
    <div style={{ background: palette.bg, minHeight: "100vh", padding: "20px 16px", fontFamily: "'Segoe UI', system-ui, sans-serif", color: palette.text }}>
      <div style={{ maxWidth: 780, margin: "0 auto" }}>
        {/* header */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
            <span style={{ fontSize: 24 }}>☁️</span>
            <h1 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>CNN Rainfall Predictor — Intuition Guide</h1>
          </div>
          <p style={{ color: palette.textMuted, fontSize: 13, margin: 0 }}>
            A beginner-friendly walkthrough of how your cloud classification model works, step by step.
          </p>
        </div>

        {/* step nav */}
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 20 }}>
          {STEPS.map((s, i) => (
            <button key={i} onClick={() => setCur(i)} style={{
              display: "flex", alignItems: "center", gap: 5, padding: "5px 12px",
              borderRadius: 20, fontSize: 12, fontWeight: i === cur ? 600 : 400, cursor: "pointer",
              background: i === cur ? palette.accent : i < cur ? palette.accentDim : palette.card,
              color: i === cur ? "#fff" : i < cur ? palette.accent : palette.textMuted,
              border: `1px solid ${i === cur ? palette.accent : i < cur ? palette.accent + "55" : palette.border}`,
              transition: "all .15s",
            }}>
              {i < cur ? "✓" : `${i+1}.`} {s.emoji} {s.label}
            </button>
          ))}
        </div>

        {/* content card */}
        <div style={{
          background: palette.card, border: `1px solid ${palette.border}`,
          borderRadius: 14, padding: 20, minHeight: 380,
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 16, paddingBottom: 14, borderBottom: `1px solid ${palette.border}` }}>
            <span style={{ fontSize: 20 }}>{STEPS[cur].emoji}</span>
            <h2 style={{ fontSize: 17, fontWeight: 700, margin: 0 }}>Step {cur+1}: {STEPS[cur].label}</h2>
            <span style={{ marginLeft: "auto", color: palette.textDim, fontSize: 12 }}>{cur+1} / 6</span>
          </div>
          <StepContent />
        </div>

        {/* nav buttons */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 16 }}>
          <button
            onClick={() => setCur(c => Math.max(0, c-1))}
            disabled={cur === 0}
            style={{
              padding: "8px 18px", borderRadius: 8, fontSize: 13, fontWeight: 500,
              background: cur === 0 ? palette.card : palette.accentDim,
              color: cur === 0 ? palette.textDim : palette.accent,
              border: `1px solid ${cur === 0 ? palette.border : palette.accent}`,
              cursor: cur === 0 ? "default" : "pointer",
            }}
          >← Back</button>

          {/* progress */}
          <div style={{ flex: 1, margin: "0 16px", background: palette.border, borderRadius: 4, height: 4 }}>
            <div style={{ width: `${((cur+1)/6)*100}%`, height: "100%", background: palette.accent, borderRadius: 4, transition: "width .3s" }} />
          </div>

          <button
            onClick={() => setCur(c => Math.min(5, c+1))}
            disabled={cur === 5}
            style={{
              padding: "8px 18px", borderRadius: 8, fontSize: 13, fontWeight: 500,
              background: cur === 5 ? palette.card : palette.accent,
              color: cur === 5 ? palette.textDim : "#fff",
              border: `1px solid ${cur === 5 ? palette.border : palette.accent}`,
              cursor: cur === 5 ? "default" : "pointer",
            }}
          >{cur === 5 ? "Done ✓" : "Next →"}</button>
        </div>
      </div>
    </div>
  );
}
