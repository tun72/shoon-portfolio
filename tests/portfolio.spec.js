import { test, expect } from '@playwright/test'
import { readFile } from 'node:fs/promises'
import { projects, profile } from '../src/content.js'
import { emailDraft } from '../src/mail.js'

test.beforeEach(async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(profile.name)
  await page.evaluate(() => document.fonts.ready)
})

test('Navigation and responsive layout at phone, tablet and laptop widths', async ({ page }) => {
  for (const width of [320, 340, 375, 430, 600, 768, 861, 1024, 1440]) {
    await page.setViewportSize({ width, height: width < 900 ? 812 : 900 })
    const header = page.getByRole('navigation', { name: 'Main' })
    if (width <= 860) await header.getByRole('button', { name: 'Open menu' }).click()
    await header.getByRole('link', { name: 'Projects' }).click()
    await expect(page.getByRole('heading', { name: 'My projects' })).toBeInViewport()
    await expect(page.locator('#main-nav.is-open')).toHaveCount(0)
    const top = await page.locator('#projects').boundingBox()
    expect(top.y).toBeGreaterThanOrEqual((await header.boundingBox()).height - 1)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
    await page.locator('.project').first().click()
    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    expect(await dialog.evaluate(el => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1)
    await dialog.getByRole('button', { name: 'Close details' }).click()
    await header.getByRole('link', { name: /back to top/i }).click()
  }
})

test('Theme follows the device by default and remembers both explicit choices', async ({ page }) => {
  const root = page.locator('html')
  const background = () => page.locator('body').evaluate(el => getComputedStyle(el).backgroundColor)
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.reload()
  await expect(root).toHaveAttribute('data-theme', 'dark')
  await expect(page.getByRole('button', { name: 'Switch to light mode' })).toBeVisible()
  const dark = await background()
  await page.emulateMedia({ colorScheme: 'light' })
  await expect(root).toHaveAttribute('data-theme', 'light')
  const light = await background()
  expect(light).not.toBe(dark)

  await page.setViewportSize({ width: 340, height: 740 })
  await page.getByRole('button', { name: 'Switch to dark mode' }).click()
  await page.reload()
  await expect(root).toHaveAttribute('data-theme', 'dark')
  await expect.poll(background).toBe(dark)
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.getByRole('button', { name: 'Switch to light mode' }).click()
  await page.reload()
  await expect(root).toHaveAttribute('data-theme', 'light')
  await expect.poll(background).toBe(light)
})

test('A recruiter can download the supplied CV and reach all profile channels', async ({page}) => {
  const download = page.waitForEvent('download')
  await page.getByRole('link', { name: 'Download CV' }).click()
  const pdf = await download
  expect(pdf.suggestedFilename()).toBe('shoon-lae-htoo-cv.pdf')
  const buffer = await (await pdf.createReadStream()).toArray()
  expect(Buffer.concat(buffer).equals(await readFile('public/shoon-lae-htoo-cv.pdf'))).toBe(true)
  const links = page.locator('#about .socials a')
  expect(await links.evaluateAll(els => els.map(a => a.href))).toEqual([profile.github, profile.linkedin, 'mailto:' + profile.email])
  await expect(page.locator('a[href^="tel:"]')).toHaveCount(0)
})

test('Reduced motion keeps section content visible and disables scroll effects', async ({page}) => {
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto')
  await expect(page.locator('[data-reveal]')).toHaveCount(0)
  await expect(page.locator('.service').first()).toHaveCSS('opacity', '1')
  for (const selector of ['.code-tag', '.availability', '.project', '.preview img']) {
    await expect(page.locator(selector).first()).toHaveCSS('animation-name', 'none')
  }
})

test('Top bar tracks scrolling in both directions and adapts to changing page height', async ({ page }) => {
  const bar = page.getByRole('progressbar', { name: 'Page scroll progress' })
  const scrollTo = fraction => page.evaluate(n => {
    window.scrollTo(0, (document.documentElement.scrollHeight - innerHeight) * n)
  }, fraction)
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 800 })
    for (const position of [0, 1, .5]) {
      await scrollTo(position)
      await expect(bar).toHaveAttribute('aria-valuenow', String(position * 100))
      expect((await bar.boundingBox()).y).toBe(0)
      const scale = await bar.evaluate(el => new DOMMatrix(getComputedStyle(el, '::after').transform).a)
      expect(scale).toBeCloseTo(position, 2)
    }
    // Change the number of projects without scrolling the filter into view.
    await page.getByRole('button', { name: 'Desktop', exact: true }).evaluate(el => el.click())
    await expect.poll(async () => Number(await bar.getAttribute('aria-valuenow'))).toBeGreaterThan(50)
    await page.getByRole('button', { name: 'All', exact: true }).evaluate(el => el.click())
    await expect(bar).toHaveAttribute('aria-valuenow', '50')
  }
})

test.describe('Scroll animations', () => {
  test.use({ reducedMotion: 'no-preference' })
  test('Mobile availability badge stays aligned with the portrait while scrolling', async ({ page }) => {
    const width = 340
    await page.setViewportSize({ width, height: 730 })
    const portrait = page.locator('.portrait')
    const badge = page.locator('.availability')
    await portrait.evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }))
    await expect(portrait).toHaveCSS('opacity', '1')
    await expect(badge).toHaveCSS('opacity', '1')
    const position = async () => {
      const frame = await portrait.boundingBox()
      const label = await badge.boundingBox()
      for (const box of [frame, label]) {
        expect(box.x).toBeGreaterThanOrEqual(0)
        expect(box.x + box.width).toBeLessThanOrEqual(width)
      }
      return label.y - frame.y
    }
    const offset = await position()
    for (const top of [90, -180, 90]) {
      await page.evaluate(distance => window.scrollBy({ top: distance, behavior: 'instant' }), top)
      await expect(badge).toBeInViewport()
      expect(Math.abs(await position() - offset)).toBeLessThan(2)
    }
  })

  for (const width of [390, 1440]) {
    test(`Reveal cards once as they enter the viewport at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 })
      if (width > 760) await expect(page.locator('.code-tag')).toHaveCSS('animation-name', /float-tile/)
      const first = page.locator('.skill').first()
      await expect(first).toHaveAttribute('data-reveal', 'pending')
      await first.evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }))
      await expect(first).toHaveAttribute('data-reveal', 'shown')
      if (width > 760) {
        await expect(first).toHaveCSS('animation-name', 'rise-in')
        await expect(first.locator('li').last()).toHaveCSS('animation-name', 'rise-in')
      }
      await expect(first).toHaveCSS('opacity', '1')
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
      await expect(first).not.toBeInViewport()
      await expect(first).toHaveAttribute('data-reveal', 'shown')

      const more = page.getByRole('button', { name: 'Load more' })
      await more.evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }))
      await more.click()
      const added = page.locator('.project').nth(6)
      await expect(added).toBeFocused()
      await expect(added).toHaveCSS('opacity', '1')
      const last = page.locator('.project').last()
      await last.evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }))
      await expect(last).toHaveAttribute('data-reveal', 'shown')
      if (width > 760) await expect(last).toHaveCSS('animation-name', 'preview-in')
      await expect(last).toHaveCSS('opacity', '1')
      await expect(page.locator('body')).toHaveJSProperty('scrollWidth', width)
    })
  }
})

test('Service dialogs stay open until the close button is activated and return focus', async ({page}) => {
  const buttons = page.locator('.service')
  const dialog = page.getByRole('dialog')
  const close = dialog.getByRole('button', { name: 'Close details' })
  for (const button of await buttons.all()) {
    await button.focus()
    await page.keyboard.press('Enter')
    await expect(dialog).toBeVisible()
    await expect(dialog.getByRole('listitem')).toHaveCount(3)
    await page.keyboard.press('Escape')
    await expect(dialog).toBeVisible()
    await close.press('Enter')
    await expect(dialog).toHaveCount(0)
    await expect(button).toBeFocused()
  }
  await buttons.nth(1).click()
  await expect(dialog).toContainText('appointment')
  await page.mouse.click(16,22)
  await expect(dialog).toBeVisible()
  await close.click()
  await expect(dialog).toHaveCount(0)
  await expect(buttons.nth(1)).toBeFocused()
})

test('Small phone project dialog pins its close button and scrolls independently of the page', async ({ page }) => {
  await page.setViewportSize({ width: 340, height: 440 })
  const trigger = page.getByRole('button', { name: /Smart Kids Learning/ })
  await trigger.evaluate(el => el.scrollIntoView({ block: 'center' }))
  const initialScroll = await page.evaluate(() => window.scrollY)
  const triggerY = (await trigger.boundingBox()).y
  await trigger.click()
  const dialog = page.getByRole('dialog', { name: 'Smart Kids Learning' })
  const close = dialog.getByRole('button', { name: 'Close details' })
  const source = dialog.getByRole('link', { name: 'View on GitHub' })
  await expect(close).toBeInViewport()
  await expect(source).not.toBeInViewport()
  const closeY = (await close.boundingBox()).y
  await page.keyboard.press('Escape')
  await expect(dialog).toBeVisible()
  await page.mouse.click(2, 2)
  await expect(dialog).toBeVisible()
  await page.mouse.wheel(0, 450)

  await page.mouse.move(170, 220)
  await page.mouse.wheel(0, 900)
  await expect(source).toBeInViewport()
  await expect(close).toBeInViewport()
  expect((await close.boundingBox()).y).toBeCloseTo(closeY, 0)
  // The native modal makes background controls inert, so inspect the card by CSS.
  const card = page.locator('.project').filter({ hasText: 'Smart Kids Learning' })
  expect((await card.boundingBox()).y).toBeCloseTo(triggerY, 0)
  await close.click()
  await expect(dialog).toHaveCount(0)
  await expect(trigger).toBeFocused()
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(initialScroll)
})

test('Education and coursework can be compared', async ({page}) => {
  await page.getByRole('button', { name: 'Project experience' }).click()
  await expect(page.locator('.timeline')).toContainText('Hospital Management System')
  await expect(page.locator('.timeline')).toContainText('2025')
  await page.getByRole('button', { name: 'Education' }).click()
  await expect(page.locator('.timeline')).toContainText('Polytechnic University Kyaing Tong')
  await expect(page.locator('.timeline')).toContainText('Nov 2022')
})

test('All nine project dialogs have matching source links and working galleries', async ({page}) => {
  const cards = page.locator('.project')
  const more = page.getByRole('button', { name: 'Load more' })
  await expect(cards).toHaveCount(6)
  await more.click()
  await expect(cards).toHaveCount(9)
  await expect(more).toHaveCount(0)
  for (const [i, project] of projects.entries()) {
    await cards.nth(i).click()
    const modal = page.getByRole('dialog')
    await expect(modal.getByRole('heading')).toHaveText(project.title)
    await expect(modal.getByRole('link', { name: 'View on GitHub' })).toHaveAttribute('href', profile.github + '/' + project.slug)
    for (let n = 0; n < 3; n++) {
      const image = modal.getByRole('img')
      await expect(image).toHaveAttribute('alt', project.screens[n])
      await image.evaluate(el => el.decode())
      expect(await image.evaluate(el => el.naturalWidth)).toBeGreaterThan(1000)
      await modal.getByLabel('Next screenshot').click()
    }
    await expect(modal.getByRole('img')).toHaveAttribute('alt', project.screens[0])
    await modal.getByLabel('Previous screenshot').click()
    await expect(modal.getByRole('img')).toHaveAttribute('alt', project.screens[2])
    await modal.getByRole('button', {name: 'Close details'}).click()
    await expect(cards.nth(i)).toBeFocused()
  }
  for (const [name,total] of [['Web apps',6],['Desktop',1],['Data & AI',2]]) {
    await page.getByRole('button', { name, exact: true }).click()
    await expect(cards).toHaveCount(total)
    await expect(more).toHaveCount(0)
  }
  await page.getByRole('button', { name: /Color Classifier/ }).click()
  await page.getByLabel('Next screenshot').click()
  await page.getByLabel('Next screenshot').click()
  await expect(page.getByRole('dialog')).toContainText('Blue sample incorrectly classified as silver')
  await page.getByRole('button', { name: 'Close details' }).click()
  await expect(cards).toHaveCount(2)
  await expect(cards.nth(1)).toBeFocused()
})

test('Incomplete drafts stay in the browser with the invalid field focused', async ({page}) => {
  const send = page.getByRole('button', {name: 'Open email draft'})
  const email = page.getByLabel('Email address', {exact:true})
  const message = page.getByLabel('Message', {exact:true})
  await page.getByLabel('Your name').fill('Jo')
  await email.fill('jo@')
  await message.fill('Interview')
  await send.click()
  await expect(email).toBeFocused()
  await expect(message).toHaveValue('Interview')
  await email.fill('jo@example.org')
  await message.fill('   ')
  await send.click()
  await expect(message).toBeFocused()
  await expect(page.getByLabel('Your name')).toHaveValue('Jo')
  await expect(page.locator('.notice')).toBeEmpty()
})

test('Draft has a fixed recipient and preserves contact details and punctuation', () => {
  const target = new URL(emailDraft({ name: 'Jo', reply: 'jo@example.org', message: 'R&D + engineering?' }))
  expect(target.protocol).toBe('mailto:')
  expect(target.pathname).toBe(profile.email)
  expect(target.searchParams.get('subject')).toContain('Jo')
  expect(target.searchParams.get('body')).toEqual('R&D + engineering?\r\n\r\nJo\r\njo@example.org')
})
