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

const BASE = (process.env.BASE_URL || "https://nonoking123456.github.io/wordloom-ai").replace(/\/$/, "")
const OUT = path.resolve(process.env.OUT_DIR || "../../portfolio-assets/wordloom")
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

const waitForCopy = (page) => page.getByRole("button", { name: "Regenerate" }).waitFor({ timeout: 20000 })

// ---------------------------------------------------------------- screenshots
async function shots(browser) {
  const desk = { width: 1440, height: 1080, scale: 2048 / 1440 }
  const save = (page, name) => page.screenshot({ path: path.join(OUT, name) })

  const ctx = await newContext(browser, desk)
  const page = await ctx.newPage()
  await page.goto(`${BASE}/`)
  await page.waitForLoadState("networkidle")
  await sleep(1500)
  await save(page, "01-hero.png")

  // AI demo with a finished generation
  await scrollTo(page, "#demo-widget", 150, 400)
  await waitForCopy(page)
  await page.getByRole("button", { name: "Face serum" }).click()
  await waitForCopy(page)
  await scrollTo(page, "#demo-widget", 150, 600)
  await page.locator("#demo-widget").screenshot({ path: path.join(OUT, "_widget.png") })
  await ctx.close()

  // Demo close-up: crop a 4:3 area around the widget, rendered at 2048x1536
  const crop = { width: 1320, height: 990 }
  const cctx = await newContext(browser, { width: 1440, height: 1200, scale: 2048 / crop.width })
  const cpage = await cctx.newPage()
  await cpage.goto(`${BASE}/`)
  await cpage.waitForLoadState("networkidle")
  await scrollTo(cpage, "#demo-widget", 200, 400)
  await waitForCopy(cpage)
  await cpage.getByRole("button", { name: "Face serum" }).click()
  await waitForCopy(cpage)
  await scrollTo(cpage, "#demo-widget", 200, 600)
  const box = await cpage.locator("#demo-widget").boundingBox()
  await cpage.screenshot({
    path: path.join(OUT, "02-ai-demo.png"),
    clip: { x: (1440 - crop.width) / 2, y: box.y - 40, ...crop },
  })
  await cctx.close()

  const ctx2 = await newContext(browser, desk)
  const page2 = await ctx2.newPage()
  await page2.goto(`${BASE}/`)
  await page2.waitForLoadState("networkidle")
  await shotsRest(page2, save)
  await ctx2.close()

  // Mobile: three phone screens composed onto one 4:3 canvas
  const m = await newContext(browser, { width: 390, height: 844, scale: 3, mobile: true })
  const p = await m.newPage()
  await p.goto(`${BASE}/`)
  await p.waitForLoadState("networkidle")
  await sleep(1500)
  const phones = []
  const phoneShot = async (i) => {
    const f = path.join(OUT, `_phone-${i}.png`)
    await p.screenshot({ path: f })
    phones.push(f)
  }
  await phoneShot(0)
  await scrollTo(p, "#demo-widget", 80, 300)
  await waitForCopy(p)
  await scrollTo(p, "#demo-widget form + div", 70, 500)
  await phoneShot(1)
  await scrollTo(p, "#pricing", -200)
  await scrollTo(p, "#pricing .lg\\:-my-3", 90, 900)
  await phoneShot(2)
  await m.close()
  await compose(browser, "06-mobile.png", mobileHtml(phones.map(toDataUrl)))

  // Cover: the AI widget + hero on a phone, on a branded background
  const widget = path.join(OUT, "_widget.png")
  await compose(browser, "00-cover.png", coverHtml(toDataUrl(widget), toDataUrl(phones[0])))
  ;[...phones, widget].forEach((f) => rmSync(f))
}

async function shotsRest(page, save) {
  await scrollTo(page, "section.bg-ink", 0)
  await save(page, "03-before-after.png")

  await scrollTo(page, "#features", -10)
  await scrollTo(page, "#features", 40)
  await save(page, "04-features.png")

  await scrollTo(page, "#pricing", 10)
  await save(page, "05-pricing.png")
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
  body{width:1024px;height:768px;overflow:hidden;font-family:"Segoe UI",system-ui,sans-serif;color:#fff;
    background:radial-gradient(900px 520px at 80% -10%,#f97316 0%,transparent 60%),
               radial-gradient(700px 500px at -10% 110%,#be123c 0%,transparent 55%),#1c1410}
  .phone{border-radius:38px;padding:9px;background:#0b0b0b;box-shadow:0 30px 60px -20px rgba(0,0,0,.65),0 0 0 1px rgba(255,255,255,.12)}
  .phone img{display:block;border-radius:30px}
  .browser{border-radius:12px;overflow:hidden;background:#fff;box-shadow:0 40px 80px -24px rgba(0,0,0,.6),0 0 0 1px rgba(255,255,255,.15)}
  .bar{height:28px;background:#f1ede8;display:flex;align-items:center;gap:6px;padding:0 12px}
  .bar i{width:10px;height:10px;border-radius:50%}
  .bar i:nth-child(1){background:#ff5f57}.bar i:nth-child(2){background:#febc2e}.bar i:nth-child(3){background:#28c840}
  .browser img{display:block;width:100%}
`

function mobileHtml(imgs) {
  return `<!doctype html><html><head><style>${baseCss}
    .wrap{display:flex;gap:34px;justify-content:center;align-items:center;height:100%;padding-top:40px}
    .phone img{width:236px}
    .phone:nth-child(2){transform:translateY(-26px)}
    h2{position:absolute;top:34px;width:100%;text-align:center;font-size:22px;font-weight:600;letter-spacing:-.01em}
    p{position:absolute;top:66px;width:100%;text-align:center;font-size:14px;opacity:.75}
  </style></head><body>
    <h2>Mobile-first and conversion-ready</h2><p>Hero, live AI demo and pricing — with a sticky call-to-action</p>
    <div class="wrap">${imgs.map((src) => `<div class="phone"><img src="${src}"></div>`).join("")}</div>
  </body></html>`
}

function coverHtml(widget, phone) {
  return `<!doctype html><html><head><style>${baseCss}
    .title{position:absolute;left:56px;top:52px}
    .title h1{font-size:42px;font-weight:700;letter-spacing:-.02em}
    .title h1 em{font-family:Georgia,serif;font-weight:400;color:#fdba74}
    .title p{margin-top:8px;font-size:17px;opacity:.8}
    .chips{position:absolute;left:56px;top:196px;display:flex;gap:8px}
    .chips span{font-size:12.5px;padding:6px 11px;border-radius:999px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.18)}
    .widget{position:absolute;left:56px;top:262px;width:700px;border-radius:14px;overflow:hidden;
      box-shadow:0 40px 80px -24px rgba(0,0,0,.65),0 0 0 1px rgba(255,255,255,.15)}
    .widget img{display:block;width:100%}
    .phone{position:absolute;right:44px;top:150px}
    .phone img{width:212px}
  </style></head><body>
    <div class="title"><h1>AI Landing Page<br><em>that converts</em></h1></div>
    <div class="chips"><span>Next.js</span><span>React</span><span>Tailwind</span><span>Live AI feature</span></div>
    <div class="widget"><img src="${widget}"></div>
    <div class="phone"><img src="${phone}"></div>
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
        r.style.cssText = `position:fixed;left:${e.clientX - 18}px;top:${e.clientY - 18}px;width:36px;height:36px;border-radius:50%;background:rgba(234,88,12,.35);z-index:2147483646;pointer-events:none;transition:transform .45s ease-out,opacity .45s ease-out`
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
    await page.keyboard.press("Control+a")
    await page.keyboard.press("Backspace")
    await locator.pressSequentially(text, { delay: 38 })
  }
  /** Eased scroll so the target ends up `offset` px below the top of the viewport. */
  const glide = async (selector, offset = 0, duration = 1400) => {
    await page.evaluate(
      ([sel, off, dur]) =>
        new Promise((done) => {
          const start = window.scrollY
          const end = document.querySelector(sel).getBoundingClientRect().top + start - off
          const t0 = performance.now()
          const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
          const step = (now) => {
            const t = Math.min(1, (now - t0) / dur)
            window.scrollTo({ top: start + (end - start) * ease(t), behavior: "instant" })
            t < 1 ? requestAnimationFrame(step) : done()
          }
          requestAnimationFrame(step)
        }),
      [selector, offset, duration],
    )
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
  await sleep(1800)

  // 1. Hero → live demo (auto-generates the first preset)
  await click(page.locator('a[href="#demo"]', { hasText: "Watch it write" }), 1400)
  await glide("#demo-widget", 70, 500)
  await waitForCopy(page)
  await sleep(1600)

  // 2. Write custom copy
  await type(page.locator("#ai-product"), "Ember pour-over kettle")
  await type(page.locator("#ai-details"), "precise temperature control, a gooseneck spout, boils in 3 minutes, a matte steel finish")
  await type(page.locator("#ai-audience"), "home coffee lovers")
  await click(page.getByRole("radio", { name: "Luxury" }), 300)
  await click(page.getByRole("button", { name: /Generate copy/ }), 200)
  await waitForCopy(page)
  await sleep(1500)

  // 3. Change tone and regenerate, copy result
  await click(page.getByRole("radio", { name: "Bold" }), 250)
  await click(page.getByRole("button", { name: /Generate copy/ }), 200)
  await waitForCopy(page)
  await sleep(1200)
  await click(page.getByRole("button", { name: "Copy all" }), 1400)

  // 4. Tour the conversion sections
  await glide("section.bg-ink", 0, 2200)
  await sleep(1800)
  await glide("#features", 40, 1800)
  await sleep(1800)
  await glide("#features .md\\:col-span-6", 260, 1400)
  await sleep(1000)
  await glide("figure", 200, 1400)
  await sleep(1600)

  // 5. Pricing toggle
  await glide("#pricing", 0, 1500)
  await sleep(600)
  await click(page.getByRole("button", { name: "Monthly" }), 1200)
  await click(page.getByRole("button", { name: "Yearly" }), 1200)

  // 6. FAQ
  await glide("#faq", 80, 1300)
  await click(page.getByRole("button", { name: "Is AI-written copy bad for SEO?" }), 1800)

  // 7. Final CTA signup
  await glide("#get-started", 120, 1300)
  await sleep(500)
  await type(page.getByLabel("Email address"), "hello@emberhome.co")
  await click(page.getByRole("button", { name: /Get 20 free descriptions/ }), 3000)

  await cdp.send("Page.stopScreencast")
  await ctx.close()
  encode(frames, path.join(OUT, "wordloom-demo.mp4"))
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
