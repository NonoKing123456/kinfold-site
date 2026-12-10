// Gig gallery images that explain the service: "design file -> live website".
//   00-cover.png        design-tool mock (from the real page) -> live site
//   03-pixel-proof.png  grid overlay with redlines measured from the live DOM
//
//   node scripts/capture-gallery.mjs
import { chromium } from "playwright-core"
import { mkdirSync, readFileSync, rmSync } from "node:fs"
import path from "node:path"

const BASE = (process.env.BASE_URL || "https://nonoking123456.github.io/kinfold-site").replace(/\/$/, "")
const OUT = path.resolve(process.env.OUT_DIR || "../../portfolio-assets/kinfold")
mkdirSync(OUT, { recursive: true })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const dataUrl = (f) => `data:image/png;base64,${readFileSync(f).toString("base64")}`
const VW = 1440
const VH = 900

const browser = await chromium.launch({ channel: process.env.CHROME_CHANNEL || "chrome" })
const ctx = await browser.newContext({ viewport: { width: VW, height: VH }, deviceScaleFactor: 2, locale: "en-US" })
const page = await ctx.newPage()
await page.goto(`${BASE}/`)
await page.waitForLoadState("networkidle")
await page.evaluate(() => {
  document.querySelectorAll("[data-reveal]").forEach((e) => (e.dataset.reveal = "in"))
  document.querySelectorAll("[data-dev-overlay]").forEach((e) => (e.style.visibility = "hidden"))
})
await page.mouse.move(2, 2)
await sleep(1000)

const homeFile = path.join(OUT, "_g-home.png")
await page.screenshot({ path: homeFile })

await page.keyboard.press("g")
await sleep(400)
const gridFile = path.join(OUT, "_g-grid.png")
await page.screenshot({ path: gridFile })

// Real measurements from the rendered page.
const m = await page.evaluate(() => {
  const r = (el) => {
    const b = el.getBoundingClientRect()
    return { x: b.left, y: b.top, w: b.width, h: b.height }
  }
  const h1 = document.querySelector("main h1")
  const hs = getComputedStyle(h1)
  const cta = h1.parentElement.querySelector("a")
  const cs = getComputedStyle(cta)
  const gridWrap = document.querySelector(".fixed.inset-0 .mx-auto")
  const cols = [...gridWrap.children]
  // Computed colours are OKLCH here; let a canvas convert them to sRGB.
  const cx = document.createElement("canvas").getContext("2d", { willReadFrequently: true })
  const toHex = (c) => {
    cx.clearRect(0, 0, 1, 1)
    cx.fillStyle = c
    cx.fillRect(0, 0, 1, 1)
    const [r, g, b] = cx.getImageData(0, 0, 1, 1).data
    return "#" + [r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase()
  }
  return {
    h1: r(h1),
    h1Font: hs.fontFamily.split(",")[0].replace(/["']/g, "").trim(),
    h1Size: Math.round(parseFloat(hs.fontSize)),
    h1Weight: hs.fontWeight,
    h1Color: toHex(hs.color),
    cta: r(cta),
    ctaRadius: parseFloat(cs.borderTopLeftRadius) >= cta.getBoundingClientRect().height / 2 ? "full" : Math.round(parseFloat(cs.borderTopLeftRadius)),
    ctaBg: toHex(cs.backgroundColor),
    container: r(gridWrap),
    col: r(cols[0]),
    gap: Math.round(r(cols[1]).x - (r(cols[0]).x + r(cols[0]).w)),
    pad: Math.round(parseFloat(getComputedStyle(gridWrap).paddingLeft)),
  }
})
console.log(m)

const base = `*{box-sizing:border-box;margin:0}
body{width:1024px;height:768px;overflow:hidden;font-family:"Segoe UI",system-ui,sans-serif;position:relative}
.browser{border-radius:10px;overflow:hidden;background:#fff;box-shadow:0 30px 70px -28px rgba(0,0,0,.6),0 0 0 1px rgba(255,255,255,.08)}
.bar{height:22px;background:#ebe7da;display:flex;align-items:center;gap:6px;padding:0 10px}
.bar i{width:8px;height:8px;border-radius:50%;background:#cfc9b8}
.bar b{margin-left:10px;flex:1;height:13px;border-radius:4px;background:#fff;font:500 8.5px/13px system-ui;color:#6b6b6b;padding-left:7px}
.browser img{display:block;width:100%}`

async function compose(name, html) {
  const c = await browser.newContext({ viewport: { width: 1024, height: 768 }, deviceScaleFactor: 2 })
  const p = await c.newPage()
  await p.setContent(html, { waitUntil: "load" })
  await sleep(300)
  await p.screenshot({ path: path.join(OUT, name) })
  await c.close()
}

// ------------------------------------------------------------------ cover
{
  const CW = 246 // design frame width on the canvas
  const s = CW / VW
  const h = m.h1
  const px = (v) => (v * s).toFixed(1)
  const layers = [
    ["▢", "Home — Desktop", 0],
    ["▤", "Header", 1],
    ["▤", "Hero", 1],
    ["T", "Heading", 2, true],
    ["▭", "Button", 2],
    ["▤", "Stats", 1],
    ["▤", "Pillars", 1],
    ["▤", "How it works", 1],
    ["▤", "Footer", 1],
  ]
  const html = `<!doctype html><html><head><style>${base}
  body{background:#0e2a20;color:#fff}
  .top{position:absolute;left:0;right:0;top:48px;text-align:center}
  .top small{display:inline-block;font-size:13px;font-weight:600;color:#0e2a20;background:#c8f060;padding:5px 13px;border-radius:999px}
  .top h1{margin-top:14px;font-size:44px;line-height:1.05;font-weight:700;letter-spacing:-.03em}
  .top h1 span{color:#c8f060}
  .top p{margin-top:10px;font-size:15.5px;opacity:.7}
  .lbl{position:absolute;top:232px;font-size:11px;font-weight:700;letter-spacing:.14em;color:#c8f060;opacity:.9}
  .ed{position:absolute;left:36px;top:254px;width:448px;height:372px;border-radius:10px;overflow:hidden;background:#1e1e1e;box-shadow:0 30px 70px -28px rgba(0,0,0,.7),0 0 0 1px rgba(255,255,255,.08);font-family:system-ui,sans-serif}
  .tb{height:26px;background:#2c2c2c;display:flex;align-items:center;gap:9px;padding:0 10px;border-bottom:1px solid #3a3a3a}
  .tb i{width:12px;height:12px;border-radius:3px;background:#4a4a4a}
  .tb i.on{background:#0d99ff}
  .tb span{margin-left:auto;font-size:9px;color:#aaa}
  .ly{position:absolute;left:0;top:26px;bottom:0;width:96px;background:#2c2c2c;border-right:1px solid #3a3a3a;padding:8px 0;font-size:8.5px;color:#ccc}
  .ly div{height:17px;display:flex;align-items:center;gap:5px;white-space:nowrap;overflow:hidden}
  .ly div em{font-style:normal;color:#888;width:9px;text-align:center}
  .ly .sel{background:#0d99ff33;color:#fff}
  .ly h6{font-size:8px;color:#888;font-weight:600;padding:0 8px 5px;letter-spacing:.05em}
  .in{position:absolute;right:0;top:26px;bottom:0;width:96px;background:#2c2c2c;border-left:1px solid #3a3a3a;padding:9px 8px;font-size:8.5px;color:#ddd}
  .in h6{font-size:8px;color:#888;font-weight:600;margin:6px 0 5px;letter-spacing:.05em}
  .in .row{display:flex;justify-content:space-between;background:#383838;border-radius:3px;padding:3px 5px;margin-bottom:4px}
  .in .row b{font-weight:500;color:#fff}
  .sw{display:inline-block;width:8px;height:8px;border-radius:2px;vertical-align:-1px;margin-right:3px}
  .cv{position:absolute;left:96px;right:96px;top:26px;bottom:0;background:#1e1e1e}
  .fr{position:absolute;left:5px;top:44px;width:${CW}px}
  .fr small{position:absolute;top:-13px;left:0;font-size:8px;color:#999}
  .fr img{display:block;width:100%;box-shadow:0 0 0 1px #444}
  .selb{position:absolute;border:1.5px solid #0d99ff}
  .selb i{position:absolute;width:5px;height:5px;background:#fff;border:1px solid #0d99ff}
  .tag{position:absolute;font-size:7.5px;font-weight:600;background:#0d99ff;color:#fff;padding:1px 4px;border-radius:2px;white-space:nowrap}
  .rl{position:absolute;background:#f24e8a}
  .rlt{position:absolute;font-size:7.5px;font-weight:700;background:#f24e8a;color:#fff;padding:1px 3px;border-radius:2px}
  .arrow{position:absolute;left:487px;top:405px;width:50px;height:50px;border-radius:50%;background:#c8f060;color:#0e2a20;display:grid;place-items:center;font:800 17px/1 ui-monospace,Consolas,monospace;box-shadow:0 0 0 6px #0e2a20}
  .site{position:absolute;left:540px;top:254px;width:448px}
  .ok{position:absolute;right:46px;top:580px;background:#fff;color:#0e2a20;border-radius:999px;padding:6px 12px 6px 8px;font-size:12px;font-weight:700;display:flex;gap:6px;align-items:center;box-shadow:0 10px 30px -10px rgba(0,0,0,.6)}
  .ok i{width:18px;height:18px;border-radius:50%;background:#1f9d55;color:#fff;font-style:normal;display:grid;place-items:center;font-size:11px}
  .chips{position:absolute;left:0;right:0;top:672px;display:flex;justify-content:center;gap:9px;flex-wrap:wrap;padding:0 60px}
  .chips span{font-size:13px;padding:6px 13px;border-radius:999px;border:1px solid rgba(255,255,255,.22);color:#e9f0ea}
  .chips span.k{background:rgba(200,240,96,.12);border-color:rgba(200,240,96,.45);color:#c8f060}
  </style></head><body>
  <div class="top"><small>Figma · XD · Sketch · PSD &nbsp;&rarr;&nbsp; React / Next.js</small>
    <h1>Your design, coded <span>pixel-perfect</span></h1>
    <p>Same spacing, type and colours — responsive on every screen</p></div>

  <div class="lbl" style="left:38px">YOUR DESIGN FILE</div>
  <div class="lbl" style="left:542px">LIVE WEBSITE · NEXT.JS + TAILWIND</div>

  <div class="ed">
    <div class="tb"><i class="on"></i><i></i><i></i><i></i><i></i><span>Kinfold — Website</span></div>
    <div class="ly"><h6>LAYERS</h6>${layers
      .map(([ic, n, d, sel]) => `<div class="${sel ? "sel" : ""}" style="padding-left:${6 + d * 9}px"><em>${ic}</em>${n}</div>`)
      .join("")}</div>
    <div class="cv">
      <div class="fr"><small>Home — Desktop · 1440</small><img src="${dataUrl(homeFile)}">
        <div class="selb" style="left:${px(h.x)}px;top:${px(h.y)}px;width:${px(h.w)}px;height:${px(h.h)}px">
          <i style="left:-3px;top:-3px"></i><i style="right:-3px;top:-3px"></i><i style="left:-3px;bottom:-3px"></i><i style="right:-3px;bottom:-3px"></i>
        </div>
        <div class="tag" style="left:${px(h.x)}px;top:${(h.y + h.h) * s + 4}px">${Math.round(h.w)} × ${Math.round(h.h)}</div>
        <div class="rl" style="left:0;top:${px(h.y + h.h / 2)}px;width:${px(h.x)}px;height:1px"></div>
        <div class="rlt" style="left:${(h.x * s) / 2 - 9}px;top:${(h.y + h.h / 2) * s - 13}px">${Math.round(h.x)}</div>
      </div>
    </div>
    <div class="in">
      <h6>TEXT</h6>
      <div class="row">${m.h1Font}</div>
      <div class="row"><span>Size</span><b>${m.h1Size}</b></div>
      <div class="row"><span>Weight</span><b>${m.h1Weight}</b></div>
      <h6>FILL</h6>
      <div class="row"><span><i class="sw" style="background:${m.h1Color}"></i>${m.h1Color}</span></div>
      <h6>LAYOUT</h6>
      <div class="row"><span>Grid</span><b>12 col</b></div>
      <div class="row"><span>Gutter</span><b>${m.gap}</b></div>
      <div class="row"><span>Max W</span><b>${Math.round(m.container.w)}</b></div>
      <h6>BUTTON</h6>
      <div class="row"><span>Radius</span><b>${m.ctaRadius}</b></div>
      <div class="row"><span><i class="sw" style="background:${m.ctaBg}"></i>${m.ctaBg}</span></div>
    </div>
  </div>

  <div class="arrow">&lt;/&gt;</div>

  <div class="site"><div class="browser"><div class="bar"><i></i><i></i><i></i><b>kinfold-site · live</b></div><img src="${dataUrl(homeFile)}"></div></div>
  <div class="ok"><i>✓</i>Checked against your design</div>

  <div class="chips"><span class="k">Pixel-perfect</span><span>Responsive</span><span>Design tokens</span><span>Reusable components</span><span>React</span><span>Next.js</span><span>Tailwind CSS</span><span>TypeScript</span></div>
  </body></html>`
  await compose("00-cover.png", html)
}

// ------------------------------------------------------------ pixel proof
{
  const FW = 860
  const s = FW / VW
  const top = 132 + 22 // frame top + browser bar
  const left = 82
  const c = m.container
  const h = m.h1
  const k = m.cta
  const X = (v) => left + v * s
  const Y = (v) => top + v * s
  const html = `<!doctype html><html><head><style>${base}
  body{background:#f6f3e8;color:#0e2a20}
  h2{position:absolute;top:28px;width:100%;text-align:center;font-size:27px;font-weight:700;letter-spacing:-.02em}
  p.sub{position:absolute;top:70px;width:100%;text-align:center;font-size:14.5px;opacity:.65}
  .fr{position:absolute;left:${left}px;top:132px;width:${FW}px}
  .rl{position:absolute;background:#e5246b}
  .rlv{position:absolute;width:1px;background:#e5246b}
  .t{position:absolute;font:700 11px/1 system-ui,sans-serif;background:#e5246b;color:#fff;padding:3px 6px;border-radius:4px;white-space:nowrap}
  .box{position:absolute;border:1.5px dashed #e5246b;border-radius:4px}
  .note{position:absolute;background:#0e2a20;color:#fff;font-size:12px;line-height:1.35;padding:8px 11px;border-radius:9px;box-shadow:0 12px 30px -12px rgba(14,42,32,.6)}
  .note b{color:#c8f060;display:block;font-size:10px;letter-spacing:.1em;margin-bottom:2px}
  .foot{position:absolute;bottom:26px;width:100%;display:flex;justify-content:center;gap:10px}
  .foot span{font-size:13px;padding:6px 13px;border-radius:999px;background:#fff;box-shadow:0 0 0 1px rgba(14,42,32,.12)}
  </style></head><body>
  <h2>Built on the grid, checked against your design</h2>
  <p class="sub">Every page is compared with the design file using a 12-column overlay before delivery</p>
  <div class="fr"><div class="browser"><div class="bar"><i></i><i></i><i></i><b>Grid overlay · press G</b></div><img src="${dataUrl(gridFile)}"></div></div>

  <!-- container width -->
  <div class="rl" style="left:${X(c.x + m.pad)}px;top:118px;width:${(c.w - 2 * m.pad) * s}px;height:1.5px"></div>
  <div class="rlv" style="left:${X(c.x + m.pad)}px;top:112px;height:13px"></div>
  <div class="rlv" style="left:${X(c.x + c.w - m.pad)}px;top:112px;height:13px"></div>
  <div class="t" style="left:${X(c.x + c.w / 2) - 60}px;top:108px">Content ${Math.round(c.w - 2 * m.pad)}px · 12 cols</div>

  <!-- side margin -->
  <div class="rl" style="left:${X(0)}px;top:${Y(h.y + h.h + 40)}px;width:${(c.x + m.pad) * s}px;height:1.5px"></div>
  <div class="t" style="left:${X((c.x + m.pad) / 2) - 18}px;top:${Y(h.y + h.h + 40) - 20}px">${Math.round(c.x + m.pad)}px</div>

  <!-- heading box -->
  <div class="box" style="left:${X(h.x) - 3}px;top:${Y(h.y) - 3}px;width:${h.w * s + 6}px;height:${h.h * s + 6}px"></div>
  <div class="note" style="right:24px;top:${Y(h.y) - 6}px;width:150px"><b>HEADING</b>${m.h1Font}<br>${m.h1Size}px · weight ${m.h1Weight}<br>${m.h1Color}</div>

  <!-- button -->
  <div class="box" style="left:${X(k.x) - 3}px;top:${Y(k.y) - 3}px;width:${k.w * s + 6}px;height:${k.h * s + 6}px"></div>
  <div class="note" style="right:24px;top:${Y(k.y) - 8}px;width:150px"><b>BUTTON</b>${Math.round(k.w)} × ${Math.round(k.h)}px<br>radius ${m.ctaRadius} · ${m.ctaBg}</div>

  <!-- gutter -->
  <div class="note" style="left:20px;top:${Y(120)}px;width:132px"><b>GRID</b>12 columns<br>${m.gap}px gutter<br>${Math.round(m.col.w)}px column</div>

  <div class="foot"><span>Spacing from the design</span><span>Exact type scale</span><span>Colour tokens</span><span>Every breakpoint checked</span></div>
  </body></html>`
  await compose("03-pixel-proof.png", html)
}

await browser.close()
rmSync(homeFile)
rmSync(gridFile)
console.log("done ->", OUT)
