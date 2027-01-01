// Optional Chromium smoke test of production files at /solver/.
// Setup: yarn playwright install chromium (or set CHROMIUM_EXECUTABLE_PATH).
// Run: yarn build && yarn test:browser
// CRA fallback: yarn build:cra && yarn test:browser build
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { extname, relative, resolve } from 'node:path'
import { chromium } from 'playwright'
import { expect } from 'playwright/test'

const root = resolve(process.argv[2] ?? 'dist')
const { version } = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'))
await readFile(resolve(root, 'index.html')) // Fail early if no production build.
const types = {
   '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript',
   '.css': 'text/css', '.json': 'application/json', '.map': 'application/json',
   '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon',
   '.woff2': 'font/woff2',
}
const server = createServer(async (req, res) => {
   try {
      const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
      if (!path.startsWith('/solver/')) throw Error('Outside Pages base path')
      const file = resolve(root, path.slice('/solver/'.length) || 'index.html')
      assert(!relative(root, file).startsWith('..'))
      const data = await readFile(file)
      res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' })
      res.end(data)
   } catch {
      res.writeHead(404)
      res.end('Not found')
   }
})
await new Promise((done, fail) => {
   server.once('error', fail)
   server.listen(0, '127.0.0.1', done)
})
const origin = 'http://127.0.0.1:' + server.address().port
const errors = []
let browser
try {
   // Optional override for environments with an already provisioned Chromium.
   browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE_PATH })
   const page = await browser.newPage({ viewport: { width: 1280, height: 900 } })
   page.on('pageerror', error => errors.push(error.message))
   page.on('response', response => {
      if (response.url().startsWith(origin) && response.status() >= 400) {
         errors.push(response.status() + ' ' + response.url())
      }
   })
   await page.goto(origin + '/solver/')
   const board = page.getByRole('grid', { name: 'Sudoku' })
   const cell = (r, c) => board.getByRole('button', { name: 'Cell at row ' + r + ', column ' + c, exact: true })
   const button = name => page.getByRole('button', { name, exact: true })
   const tab = name => page.getByRole('tab', { name })
   const notice = page.getByRole('status').filter({ has: button('Ok') })
   const status = name => page.getByRole('status', { name: 'Status for ' + name })
   const aside = page.locator('.App-aside')
   await expect(board.getByRole('button')).toHaveCount(81)
   await expect(page.locator('.Version')).toHaveText('v' + version)

   // Real keyboard focus and a multi-cell edit.
   await cell(1, 1).click()
   await page.keyboard.press('ArrowRight')
   await expect(cell(1, 2)).toBeFocused()
   await page.keyboard.down('Control')
   await cell(1, 3).click()
   await page.keyboard.up('Control')
   await page.keyboard.press('2')
   await page.keyboard.press('Escape')
   await expect(cell(1, 2)).toHaveText('2')
   await expect(cell(1, 3)).toHaveText('2')

   // Prompt focus, cancellation, and the two queued export notices.
   async function importBoard(text, submit = true) {
      await button('import').click()
      const dialog = page.getByRole('alertdialog', { name: 'Import' })
      const input = dialog.getByRole('textbox', { name: 'Enter digits or candidates' })
      await expect(input).toBeFocused()
      await input.fill(text)
      await dialog.getByRole('button', { name: submit ? 'Submit' : 'Cancel' }).click()
      await expect(dialog).toHaveCount(0)
   }
   const oneGiven = '1' + '.'.repeat(80)
   await importBoard(oneGiven, false)
   await expect(cell(1, 2)).toHaveText('2')
   await importBoard(oneGiven)
   await expect(cell(1, 1)).toHaveText('1')
   await expect(cell(1, 2)).toHaveText('')
   await button('export').click()
   await expect(notice).toBeVisible()
   assert.equal(await notice.locator('p').innerText(), ['1........', ...Array(8).fill('.........')].join('\n'))
   await button('Ok').click()
   await expect(notice.locator('p')).toHaveText('1........' + '123456789'.repeat(80))
   await button('Ok').click()
   await expect(notice).toHaveCount(0)

   // Run Step, disable and revisit the strategies tab, then use Go.
   await tab('strategies').click()
   await button('step').click()
   await expect(status('Check for solved')).toHaveText('Yes')
   const toggle = page.getByRole('switch', { name: 'Toggle Update candidates' })
   await toggle.click()
   await tab('solving tools').click()
   await tab('strategies').click()
   await expect(toggle).not.toBeChecked()
   await button('go').click()
   await expect(status('XY Chain')).toHaveText('No')
   await expect(cell(1, 2)).toHaveText('')
   await toggle.click()
   await button('go').click()
   await expect(status('Update candidates')).toHaveText('20')
   await expect(cell(1, 2)).toHaveText('23456789')

   // Invalid board notice reaches the visible UI.
   await importBoard('11' + '.'.repeat(79))
   await button('step').click()
   await expect(notice).toBeVisible()
   await expect(notice).toHaveClass(/\berror\b/)
   await expect(status('Check for solved')).toHaveClass(/\berror\b/)
   await button('Ok').click()
   await importBoard(oneGiven)
   await tab('solving tools').click()

   // Exercise actual CSS and the Pages build, not pixel snapshots.
   const wideBoard = await board.boundingBox()
   const wideAside = await aside.boundingBox()
   assert(wideAside.x >= wideBoard.x + wideBoard.width - 1, 'Desktop columns should be side by side')
   await page.emulateMedia({ media: 'print' })
   await expect(board).toHaveCSS('border-top-color', 'rgb(0, 0, 0)')
   await expect(page.locator('.App')).toHaveCSS('background-color', 'rgb(255, 255, 255)')
   await page.emulateMedia({ media: 'screen' })
   await page.setViewportSize({ width: 390, height: 844 })
   const narrowBoard = await board.boundingBox()
   const narrowAside = await aside.boundingBox()
   assert(narrowAside.y >= narrowBoard.y + narrowBoard.height - 1, 'Mobile columns should stack')
   await expect(board.getByRole('button')).toHaveCount(81)
   await expect(button('import')).toBeVisible()
   assert.deepEqual(errors, [], 'Production page errors')
   console.log('Production smoke passed: keyboard, import/export, solver, notices, print and mobile.')
} finally {
   await browser?.close()
   await new Promise(done => server.close(done))
}
