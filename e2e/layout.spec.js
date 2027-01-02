import { expect, json, test } from './support/fixtures'
import { user } from './support/data'

const mobile = { width: 390, height: 800 }
const menu = (page) => page.getByRole('navigation', { name: 'Main navigation' })

test('remembers that the sidebar was expanded', async ({ page }) => {
  await page.goto('/home')
  const sidebar = page.locator('[data-slot=sidebar]')
  await expect(sidebar).toHaveAttribute('data-state', 'collapsed')

  await page.getByRole('button', { name: 'Toggle menu' }).click()
  await expect(sidebar).toHaveAttribute('data-state', 'expanded')

  await page.reload()
  await expect(sidebar).toHaveAttribute('data-state', 'expanded')
})

test('marks the section of a nested page and links back to it', async ({
  page,
}) => {
  await page.goto('/manage/documents/doc-microwave/users')
  await expect(
    menu(page).getByRole('link', { name: 'Manage Documents' })
  ).toHaveAttribute('data-active', 'true')
  await expect(menu(page).locator('[data-active=true]')).toHaveCount(1)

  const breadcrumbs = page.getByRole('navigation', { name: 'Breadcrumbs' })
  await expect(breadcrumbs).toContainText('Users Assignment')
  await breadcrumbs.getByRole('link', { name: 'Manage Documents' }).click()
  await expect(page).toHaveURL('/manage/documents')
})

test('hides document management without the permission', async ({
  page,
  api,
}) => {
  api.on('GET /api/user', () => json({ ...user, permissions: [] }))

  await page.goto('/home')
  await expect(menu(page).getByRole('link', { name: 'Settings' })).toBeVisible()
  await expect(
    menu(page).getByRole('link', { name: 'Manage Documents' })
  ).toHaveCount(0)
})

test('opens the menu on a phone and closes it after choosing a page', async ({
  page,
}) => {
  await page.setViewportSize(mobile)
  await page.goto('/home')
  await page.getByRole('button', { name: 'Toggle menu' }).click()

  const drawer = page.getByRole('dialog', { name: 'Main navigation' })
  await expect(drawer.getByText(user.email)).toBeVisible()
  await expect(drawer.getByRole('button', { name: 'Sign out' })).toBeVisible()
  await expect(page).toHaveScreenshot('mobile-menu.png')

  await drawer.getByRole('link', { name: 'Documents', exact: true }).click()
  await expect(page).toHaveURL('/documents')
  await expect(drawer).toBeHidden()
})

test('opens a page scrolled to the top', async ({ page }) => {
  await page.setViewportSize(mobile)
  await page.goto('/documents')
  await page.getByRole('link', { name: 'Statistics' }).waitFor()
  await page.evaluate(() => window.scrollTo(0, 300))
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(300)

  await page.getByRole('button', { name: 'Toggle menu' }).click()
  await page.getByRole('dialog').getByRole('link', { name: 'Settings' }).click()
  await expect(page).toHaveURL('/settings')
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0)
})
