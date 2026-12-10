// Captures portfolio screenshots (4:3, 2048x1536) and a demo video (1080p MP4)
// of the live site, using the locally installed Chrome and ffmpeg.
//
//   node scripts/capture-portfolio.mjs [shots|video|all]
//
// Env: BASE_URL (default: live GitHub Pages site), OUT_DIR, CHROME_CHANNEL.
import { chromium } from "playwright-core"
import { mkdirSync, writeFileSync, readFileSync, rmSync } from "node:fs"
import { execFileSync } from "node:child_process"
import path from "node:path"

const BASE = (process.env.BASE_URL || "https://nonoking123456.github.io/kinfold-site").replace(/\/$/, "")
const OUT = path.resolve(process.env.OUT_DIR || "../../portfolio-assets/kinfold")
const CHANNEL = process.env.CHROME_CHANNEL || "chrome"
const mode = process.argv[2] || "all"

mkdirSync(OUT, { recursive: true })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const toDataUrl = (file) => `data:image/png;base64,${readFileSync(file).toString("base64")}`

async function newContext(browser, { width, height, scale, mobile = false }) {
  return browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: scale,
    isMobile: mobile,
    hasTouch: mobile,
    locale: "en-US",
    colorScheme: "light",
  })
}

/** Scrolls an element to the top of the viewport (minus offset) and lets reveal animations finish. */
async function scrollTo(page, selector, offset = 0, ms = 1100) {
  await page.evaluate(
    ([sel, off]) => {
      const el = document.querySelector(sel)
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - off, behavior: "instant" })
    },
    [selector, offset],
  )
  await page.mouse.move(2, 2)
  await sleep(ms)
}

/** Marks every reveal block as visible (for shots that jump straight to a section). */
const revealAll = (page) => page.evaluate(() => document.querySelectorAll("[data-reveal]").forEach((e) => (e.dataset.reveal = "in")))
const hidePill = (page, hide = true) =>
  page.evaluate((h) => document.querySelectorAll("[data-dev-overlay]").forEach((e) => (e.style.visibility = h ? "hidden" : "")), hide)

async function open(page, route) {
  await page.goto(`${BASE}${route}`)
  await page.waitForLoadState("networkidle")
  await revealAll(page)
  await sleep(900)
}

// ---------------------------------------------------------------- screenshots
async function shots(browser) {
  const desk = { width: 1440, height: 1080, scale: 2048 / 1440 }
  const ctx = await newContext(browser, desk)
  const page = await ctx.newPage()
  const save = (name) => page.screenshot({ path: path.join(OUT, name) })

  await open(page, "/")
  await hidePill(page)
  await save("01-home.png")
  await page.screenshot({ path: path.join(OUT, "_home.png"), clip: { x: 0, y: 0, width: 1440, height: 900 } })

  // Grid overlay on the home page (press G), with the breakpoint pill
  await hidePill(page, false)
  await page.keyboard.press("g")
  await sleep(400)
  await save("03-grid-overlay.png")
  await page.keyboard.press("g")

  // Design system: colour + type
  await open(page, "/styleguide/")
  await hidePill(page)
  await scrollTo(page, "#colour", 110, 500)
  await save("02-design-system.png")
  await scrollTo(page, "#typography", 110, 500)
  await save("04-typography.png")

  // Inner pages for the "multi-page" collage
  const thumbs = []
  for (const r of ["/features/", "/pricing/", "/about/", "/blog/"]) {
    await open(page, r)
    await hidePill(page)
    const f = path.join(OUT, `_page-${thumbs.length}.png`)
    await page.screenshot({ path: f, clip: { x: 0, y: 0, width: 1440, height: 1000 } })
    thumbs.push(f)
  }
  await ctx.close()
  await compose(browser, "05-pages.png", pagesHtml(thumbs.map(toDataUrl)))

  // Mobile: three screens on one canvas
  const m = await newContext(browser, { width: 390, height: 844, scale: 3, mobile: true })
  const p = await m.newPage()
  const phones = []
  const phoneShot = async () => {
    const f = path.join(OUT, `_phone-${phones.length}.png`)
    await p.screenshot({ path: f })
    phones.push(f)
  }
  await open(p, "/")
  await phoneShot()
  await open(p, "/pricing/")
  await scrollTo(p, "[role=radiogroup]", 90, 500)
  await phoneShot()
  await open(p, "/")
  await p.getByRole("button", { name: /menu/i }).click()
  await sleep(900)
  await phoneShot()
  await m.close()
  await compose(browser, "06-mobile.png", mobileHtml(phones.map(toDataUrl)))

  await compose(browser, "00-cover.png", coverHtml(toDataUrl(path.join(OUT, "_home.png")), toDataUrl(phones[0])))
  ;[...phones, ...thumbs, path.join(OUT, "_home.png")].forEach((f) => rmSync(f))
}

async function compose(browser, name, html) {
  const ctx = await browser.newContext({ viewport: { width: 1024, height: 768 }, deviceScaleFactor: 2 })
  const page = await ctx.newPage()
  await page.setContent(html, { waitUntil: "load" })
  await sleep(300)
  await page.screenshot({ path: path.join(OUT, name) })
  await ctx.close()
}

const baseCss = `
  *{box-sizing:border-box;margin:0}
  body{width:1024px;height:768px;overflow:hidden;font-family:"Segoe UI",system-ui,sans-serif;color:#0e2a20;background:#f6f3e8;position:relative}
  .blob{position:absolute;border-radius:50%}
  .phone{border-radius:38px;padding:8px;background:#0e2a20;box-shadow:0 30px 60px -24px rgba(14,42,32,.55)}
  .phone img{display:block;border-radius:30px}
  .browser{border-radius:12px;overflow:hidden;background:#fff;box-shadow:0 30px 70px -28px rgba(14,42,32,.55),0 0 0 1px rgba(14,42,32,.1)}
  .bar{height:24px;background:#ebe7da;display:flex;align-items:center;gap:6px;padding:0 11px}
  .bar i{width:9px;height:9px;border-radius:50%;background:#cfc9b8}
  .browser img{display:block;width:100%}
`
const browserFrame = (src, cls = "") => `<div class="browser ${cls}"><div class="bar"><i></i><i></i><i></i></div><img src="${src}"></div>`

function coverHtml(home, phone) {
  return `<!doctype html><html><head><style>${baseCss}
    body{background:#0e2a20;color:#fff}
    .t{position:absolute;left:52px;top:50px}
    .t small{display:inline-block;font-size:13px;font-weight:600;color:#0e2a20;background:#c8f060;padding:5px 12px;border-radius:999px}
    .t h1{margin-top:16px;font-size:46px;line-height:1.02;font-weight:700;letter-spacing:-.03em}
    .t h1 span{color:#c8f060}
    .t p{margin-top:12px;font-size:16px;opacity:.72}
    .sw{position:absolute;left:52px;top:268px;display:flex;gap:8px}
    .sw i{width:30px;height:30px;border-radius:50%;box-shadow:0 0 0 2px rgba(255,255,255,.15)}
    .site{position:absolute;left:52px;top:330px;width:720px}
    .phone{position:absolute;right:56px;top:300px}
    .phone img{width:196px}
    .tags{position:absolute;right:48px;top:52px;display:flex;flex-direction:column;align-items:flex-end;gap:7px}
    .tags span{font-size:12.5px;padding:5px 11px;border-radius:999px;border:1px solid rgba(255,255,255,.22)}
  </style></head><body>
    <div class="t"><small>Figma / XD / PSD &rarr; Code</small><h1>Pixel-perfect<br><span>Next.js</span> website</h1><p>Responsive · multi-page · built from a design system</p></div>
    <div class="sw"><i style="background:#0f4a36"></i><i style="background:#c8f060"></i><i style="background:#f4b896"></i><i style="background:#b9dcf2"></i><i style="background:#d6c2f0"></i><i style="background:#f6f3e8"></i></div>
    <div class="tags"><span>React</span><span>Next.js</span><span>Tailwind CSS</span><span>TypeScript</span></div>
    <div class="site">${browserFrame(home)}</div>
    <div class="phone"><img src="${phone}"></div>
  </body></html>`
}

function pagesHtml(imgs) {
  return `<!doctype html><html><head><style>${baseCss}
    h2{position:absolute;top:30px;width:100%;text-align:center;font-size:24px;font-weight:700;letter-spacing:-.02em}
    p{position:absolute;top:66px;width:100%;text-align:center;font-size:14px;opacity:.65}
    .g{z-index:1;position:absolute;left:60px;right:60px;top:106px;display:grid;grid-template-columns:1fr 1fr;gap:22px}
  </style></head><body>
    <div class="blob" style="width:420px;height:420px;background:#c8f060;left:-120px;bottom:-160px"></div>
    <div class="blob" style="width:300px;height:300px;background:#f4b896;right:-80px;top:-120px"></div>
    <h2>8 pages, one design system</h2><p>Features · Pricing · About · Journal — plus Home, Contact, Article and Style guide</p>
    <div class="g">${imgs.map((s) => browserFrame(s)).join("")}</div>
  </body></html>`
}

function mobileHtml(imgs) {
  return `<!doctype html><html><head><style>${baseCss}
    .wrap{position:relative;z-index:1;display:flex;gap:34px;justify-content:center;align-items:center;height:100%;padding-top:44px}
    .phone img{width:228px}
    .phone:nth-child(2){transform:translateY(-24px)}
    h2{position:absolute;top:30px;width:100%;text-align:center;font-size:24px;font-weight:700;letter-spacing:-.02em}
    p{position:absolute;top:66px;width:100%;text-align:center;font-size:14px;opacity:.65}
  </style></head><body>
    <div class="blob" style="width:460px;height:460px;background:#c8f060;left:-140px;bottom:-200px"></div>
    <div class="blob" style="width:320px;height:320px;background:#b9dcf2;right:-90px;top:-90px"></div>
    <h2>Fully responsive, mobile-first</h2><p>Every page adapts from 360px phones to wide desktops</p>
    <div class="wrap">${imgs.map((src) => `<div class="phone"><img src="${src}"></div>`).join("")}</div>
  </body></html>`
}

// ---------------------------------------------------------------------- video
const cursorScript = () => {
  const add = () => {
    if (document.getElementById("__cursor")) return
    const c = document.createElement("div")
    c.id = "__cursor"
    c.style.cssText =
      "position:fixed;left:0;top:0;width:22px;height:22px;z-index:2147483647;pointer-events:none;transform:translate(-100px,-100px);transition:transform .02s linear"
    c.innerHTML =
      '<svg width="22" height="22" viewBox="0 0 24 24"><path d="M4 2l15 10.5-6.6 1.3L16 21l-3 1.4-3.6-7.3L4 19.5z" fill="#111" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></svg>'
    document.documentElement.appendChild(c)
    addEventListener("mousemove", (e) => (c.style.transform = `translate(${e.clientX - 3}px,${e.clientY - 2}px)`), true)
    addEventListener(
      "mousedown",
      (e) => {
        const r = document.createElement("div")
        r.style.cssText = `position:fixed;left:${e.clientX - 18}px;top:${e.clientY - 18}px;width:36px;height:36px;border-radius:50%;background:rgba(15,74,54,.3);z-index:2147483646;pointer-events:none;transition:transform .45s ease-out,opacity .45s ease-out`
        document.documentElement.appendChild(r)
        requestAnimationFrame(() => ((r.style.transform = "scale(1.8)"), (r.style.opacity = "0")))
        setTimeout(() => r.remove(), 500)
      },
      true,
    )
  }
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", add)
  else add()
}

async function video(browser) {
  const W = 1280,
    H = 720
  const ctx = await newContext(browser, { width: W, height: H, scale: 1.5 })
  await ctx.addInitScript(cursorScript)
  const page = await ctx.newPage()

  const moveTo = (x, y, steps = 22) => page.mouse.move(x, y, { steps })
  const click = async (locator, pause = 350) => {
    await locator.scrollIntoViewIfNeeded()
    const b = await locator.boundingBox()
    await moveTo(b.x + b.width / 2, b.y + b.height / 2)
    await sleep(180)
    await page.mouse.down()
    await page.mouse.up()
    await sleep(pause)
  }
  const type = async (locator, text) => {
    await click(locator, 150)
    await locator.pressSequentially(text, { delay: 38 })
  }
  /** Eased scroll by a fraction of the page or to a selector. */
  const glide = async (target, offset = 0, duration = 1400) => {
    await page.evaluate(
      ([sel, off, dur]) =>
        new Promise((done) => {
          const start = window.scrollY
          const end = typeof sel === "number" ? sel : document.querySelector(sel).getBoundingClientRect().top + start - off
          const t0 = performance.now()
          const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
          const step = (now) => {
            const t = Math.min(1, (now - t0) / dur)
            window.scrollTo({ top: start + (end - start) * ease(t), behavior: "instant" })
            t < 1 ? requestAnimationFrame(step) : done()
          }
          requestAnimationFrame(step)
        }),
      [target, offset, duration],
    )
  }
  const nav = async (name) => {
    await glide(0, 0, 700)
    await click(page.locator("header nav a", { hasText: name }).first(), 200)
    await page.waitForLoadState("networkidle")
    await sleep(1300)
  }

  const cdp = await ctx.newCDPSession(page)
  const frames = []
  cdp.on("Page.screencastFrame", async ({ data, metadata, sessionId }) => {
    frames.push({ data, t: metadata.timestamp })
    await cdp.send("Page.screencastFrameAck", { sessionId }).catch(() => {})
  })

  await page.goto(`${BASE}/`)
  await page.waitForLoadState("networkidle")
  await page.mouse.move(W / 2, H / 2)
  await cdp.send("Page.startScreencast", { format: "jpeg", quality: 92, maxWidth: W * 1.5, maxHeight: H * 1.5 })
  await sleep(2000)

  // 1. Home tour
  await glide("main section:nth-of-type(3)", 40, 1800)
  await sleep(1400)
  await glide("section.bg-ink", 0, 1500)
  await sleep(1200)

  // 2. Grid overlay
  await glide(0, 0, 1200)
  await sleep(400)
  await click(page.getByRole("button", { name: /Grid/ }), 2200)
  await click(page.getByRole("button", { name: /Grid/ }), 500)

  // 3. Features
  await nav("Features")
  await glide(560, 0, 1400)
  await sleep(1200)

  // 4. Pricing toggle
  await nav("Pricing")
  await click(page.getByRole("radio", { name: "Monthly" }), 1100)
  await click(page.getByRole("radio", { name: /Yearly/ }), 1000)
  await glide("table", 120, 1300)
  await sleep(900)
  await glide("details", 200, 1000)
  await click(page.locator("summary").first(), 1400)

  // 5. Journal → article
  await nav("Journal")
  await click(page.locator('a[href*="/blog/fair-not-equal/"]').first(), 200)
  await page.waitForLoadState("networkidle")
  await sleep(1200)
  await glide("article h2", 120, 1600)
  await sleep(900)

  // 6. Contact form validation + submit
  await nav("Contact")
  await click(page.getByRole("button", { name: "Send message" }), 1400)
  await type(page.locator("#cf-name"), "Alex Morgan")
  await type(page.locator("#cf-email"), "alex@example.com")
  await type(page.locator("#cf-message"), "Hi! We'd love a demo for our household of four.")
  await click(page.getByText("Partnerships"), 300)
  await click(page.getByRole("button", { name: "Send message" }), 2400)

  // 7. Design system
  await glide(0, 0, 600)
  await click(page.locator("footer a", { hasText: "Design system" }), 200)
  await page.waitForLoadState("networkidle")
  await sleep(1200)
  await glide("#colour", 100, 1400)
  await sleep(1400)
  await glide("#typography", 100, 1300)
  await sleep(1400)

  await cdp.send("Page.stopScreencast")
  await ctx.close()
  encode(frames, path.join(OUT, "kinfold-demo.mp4"))
}

function encode(frames, outFile) {
  const tmp = path.join(OUT, "_frames")
  rmSync(tmp, { recursive: true, force: true })
  mkdirSync(tmp)
  let list = ""
  frames.forEach((f, i) => {
    const name = `f${String(i).padStart(5, "0")}.jpg`
    writeFileSync(path.join(tmp, name), Buffer.from(f.data, "base64"))
    const dur = i < frames.length - 1 ? frames[i + 1].t - f.t : 1.5
    list += `file '${name}'\nduration ${Math.max(0.001, dur).toFixed(4)}\n`
  })
  list += `file 'f${String(frames.length - 1).padStart(5, "0")}.jpg'\n`
  writeFileSync(path.join(tmp, "list.txt"), list)
  // prettier-ignore
  execFileSync(
    "ffmpeg",
    [
      "-y", "-loglevel", "error",
      "-f", "concat", "-safe", "0", "-i", path.join(tmp, "list.txt"),
      "-vf", "scale=1920:1080:flags=lanczos,fps=30,format=yuv420p",
      "-c:v", "libx264", "-preset", "slow", "-crf", "20", "-movflags", "+faststart",
      outFile,
    ],
    { stdio: "inherit" }
  )
  rmSync(tmp, { recursive: true, force: true })
  console.log(`video: ${outFile} (${frames.length} frames, ${(frames.at(-1).t - frames[0].t).toFixed(1)}s)`)
}

// ----------------------------------------------------------------------- main
const browser = await chromium.launch({ channel: CHANNEL, headless: true })
try {
  if (mode === "shots" || mode === "all") await shots(browser)
  if (mode === "video" || mode === "all") await video(browser)
  console.log(`done → ${OUT}`)
} finally {
  await browser.close()
}
