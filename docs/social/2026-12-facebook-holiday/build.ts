import { join } from 'node:path'
import { chromium } from 'playwright-core'

/* Renders post.html (1080×1350, 4:5) to post.png at 2× with Playwright's Chromium.

   Run: bun docs/social/2026-12-facebook-holiday/build.ts */

const CARD_WIDTH = 1080
const CARD_HEIGHT = 1350
const SCALE = 2
const OUT_DIR = import.meta.dir

const browser = await chromium.launch()
const page = await browser.newPage({
    viewport: { width: CARD_WIDTH, height: CARD_HEIGHT },
    deviceScaleFactor: SCALE,
})
await page.goto(`file://${join(OUT_DIR, 'post.html')}`)
await page.waitForLoadState('networkidle')
await page.screenshot({ path: join(OUT_DIR, 'post.png') })
await browser.close()
