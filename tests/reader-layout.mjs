import assert from 'node:assert/strict'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'

// Mirror the zero-width spaces and tabs used by Markdown editors.
const body = [
  '## 基本概念',
  '策略定义：$\\pi(a|s) = p(A_t = a | S_t = s)$',
  '\u200b\t\t状态给定时，选择各个动作的概率分布。',
  'S:state\tA:action\tR:reward',
  '另一种表现形式：$V_\\pi(s) = \\mathbb{E}_\\pi [R_t + \\gamma V_\\pi(S_{t+1}) | S_t = s]$（带状态值）',
  '\u200b\t\t\t     $V_\\pi(S_t) = \\mathbb{E}_\\pi [R_t + \\gamma V_\\pi(S_{t+1}) | S_t]$（简写）',
  '## 推导',
  '$$V_\\pi(s) = \\mathbb{E}_\\pi [G_t | S_t = s]$$',
  '\u200b\t  $$= \\mathbb{E}_\\pi [R_t | S_t = s] + \\gamma \\mathbb{E}_\\pi [G_{t+1} | S_t = s]$$（期望的线性性质，分别计算即时奖励的期望和下一步回报的期望）',
  '\u200b\t\t        ①\t   +$\\gamma$       ·      ②',
  '![](/images/layout-test.svg)',
  '![配图说明](/images/layout-test.svg)',
  '间距样例甲\n\n间距样例乙\n\n\n间距样例丙\n\n\n\n间距样例丁',
].join('\n\n')

async function check(browser, url, width) {
  const mobile = width < 600
  const page = await browser.newPage({
    viewport: { width, height: 900 }, reducedMotion: 'reduce', isMobile: mobile, hasTouch: mobile,
  })
  // Keep the guide and its artwork independent of the published posts.
  const fixture = '---\nslug: test\ntitle: 排版测试\nvolume: Guide\nissueNum: 1\nreadingMins: 1\ntags: [测试]\n---\n' + body
  await page.route('**/src/content/examples/diagrams.md*', route => route.fulfill({
    contentType: 'text/javascript', body: 'export default ' + JSON.stringify(fixture),
  }))
  await page.route('**/images/layout-test.svg', route => route.fulfill({
    contentType: 'image/svg+xml',
    body: '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><rect width="100%" height="100%" fill="navy"/></svg>',
  }))
  if (mobile) {
    // Opening an article must still typeset math if follow-up KaTeX requests fail.
    await page.goto(url + '#/home')
    await page.locator('.ledger').first().waitFor()
    await page.route(/\/katex[./-]/i, route =>
      route.request().resourceType() === 'font' ? route.continue() : route.abort())
  }
  await page.goto(url + '#/examples/diagrams')
  const toggle = page.locator('.toc-toggle')
  for (const expanded of [true, false]) {
    await toggle.click()
    assert.equal(await toggle.getAttribute('aria-expanded'), String(expanded))
    assert.equal(await page.locator('.toc-sections button:visible').count(), expanded ? 2 : 0)
  }
  await page.locator('.term-key').waitFor()
  await page.waitForFunction(() => [...document.querySelectorAll('.math-inline, .math-block')]
    .every(el => el.querySelector('.katex-html') || el.classList.contains('math-error')))
  assert.equal(await page.locator('.math-error').count(), 0, 'Formula fell back to raw LaTeX')
  assert.equal(await page.locator('.math-block .katex').count(), 2)
  assert.equal(await page.locator('.inline-steps .math-inline .katex').count(), 2)
  await page.evaluate(() => document.fonts.ready)
  await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))))
  const m = await page.evaluate(() => {
    const all = (selector, el = document) => [...el.querySelectorAll(selector)]
    const box = el => el.getBoundingClientRect()
    const center = (a, b = a) => (box(a).left + box(b).right) / 2
    const rows = all('.equation-row .math-block')
    const atoms = selector => all('.katex-html > .base > ' + selector, rows[1])
    const starts = atoms('.mopen').map(open => open.previousElementSibling)
    const ends = atoms('.mclose')
    const keys = all('.term-key > *')
    const note = document.querySelector('.equation-note')
    const viewport = note.closest('.equation-scroll')
    const bounds = box(viewport)
    const fragments = [...note.getClientRects()]
    return {
      inline: all('.inline-steps p').map(p => box(p.querySelector('.math-inline')).left),
      gaps: all('.source-gap').map(el => box(el).width),
      equals: rows.map(row => center(row.querySelector('.katex-html > .base > .mrel'))),
      clipped: !fragments.length || fragments.some(r => r.top < bounds.top - 1 || r.bottom > bounds.bottom + 1 ||
        r.left < bounds.left - 1 || r.right > bounds.right + 1),
      below: box(keys[0]).top >= box(rows[1]).bottom - 1,
      key: keys.map(el => center(el)),
      target: [center(starts[0], ends[0]), center(atoms('.mbin')[0]),
        center(atoms('.mord.mathnormal').find(n => n.textContent === 'γ')), null, center(starts[1], ends[1])],
      overflow: document.documentElement.scrollWidth > innerWidth,
    }
  })
  const near = (a, b, label) => assert(Math.abs(a - b) <= 1, [width, label, a, b].join(' '))
  near(...m.inline, 'inline equations')
  near(...m.equals, 'equals signs')
  assert(m.gaps.length >= 3 && m.gaps.every(w => w > 0), 'Missing tab spacing')
  assert(!m.clipped && !m.overflow, 'Clipped note or page overflow')
  assert.equal(m.key.length, 5)
  assert(m.below, 'Term key is not below the expression')
  for (const i of [0, 1, 2, 4]) near(m.key[i], m.target[i], '①+γ·②'[i])

  // Measure the text itself so padding and collapsed margins are both accounted for.
  const samples = page.locator('.essay-prose p').filter({ hasText: /^间距样例/ })
  assert.equal(await samples.count(), 4)
  for (const [i, size] of ['sm', 'md', 'lg'].entries()) {
    await page.locator('.sizes button').nth(i).click()
    await page.waitForFunction(value => document.documentElement.dataset.size === value, size)
    const { tops, line, gap } = await samples.evaluateAll(ps => {
      const style = getComputedStyle(ps[0])
      const tops = ps.map(p => {
        const range = document.createRange()
        range.selectNodeContents(p)
        return range.getBoundingClientRect().top
      })
      return { tops, line: parseFloat(style.lineHeight), gap: parseFloat(style.marginBottom) }
    })
    for (let n = 1; n <= 3; n++) {
      near(tops[n] - tops[n - 1], gap + n * line, size + ' blank lines: ' + n)
    }
  }

  // A short viewport exposes letterboxing when the preview is capped by vh.
  await page.setViewportSize({ width, height: 640 })
  const figures = page.locator('.essay-prose figure.article-image')
  assert.equal(await figures.count(), 2)
  for (const [index, caption] of ['', '配图说明'].entries()) {
    const figure = figures.nth(index)
    const image = figure.locator('img')
    await image.scrollIntoViewIfNeeded()
    await image.evaluate(img => img.decode())
    assert.deepEqual(await figure.locator('figcaption').allTextContents(), caption ? [caption] : [])
    const frame = await figure.boundingBox()
    const pic = await image.boundingBox()
    if (caption) {
      const label = await figure.locator('figcaption').boundingBox()
      assert(label.height > 0 && label.y >= pic.y + pic.height - 1, 'Caption overlaps image')
    } else {
      near(pic.height, pic.width * 2 / 3, 'image aspect ratio')
      near(frame.width, pic.width, 'blank image sides')
      near(frame.height, pic.height, 'blank image footer')
    }
    await image.click()
    const dialog = page.locator('dialog.zoom-dialog[open]')
    await dialog.locator('img').evaluate(img => img.decode())
    await page.keyboard.press('Escape')
    await dialog.waitFor({ state: 'hidden' })
  }
  console.log('PASS reader layout', width)
  await page.close()
}

const server = await createServer({ server: { host: '127.0.0.1', port: 0 }, logLevel: 'error' })
let browser
try {
  await server.listen()
  browser = await chromium.launch({ channel: 'chrome', headless: true })
  for (const width of [390, 1440]) await check(browser, server.resolvedUrls.local[0], width)
} finally {
  await browser?.close()
  await server.close()
}
