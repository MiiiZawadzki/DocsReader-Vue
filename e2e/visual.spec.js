import { expect, json, test } from './support/fixtures'

const DOC = '/manage/documents/doc-microwave'

const views = [
  { name: 'welcome', path: '/', guest: true, counter: '40%' },
  { name: 'login', path: '/login', guest: true },
  { name: 'register', path: '/register', guest: true },
  { name: 'home', path: '/home', ready: /^1$/ },
  { name: 'documents', path: '/documents', ready: 'Up next' },
  { name: 'history', path: '/documents/history', ready: 'Margaret Pyle' },
  { name: 'reader', path: '/documents/doc-microwave', pdf: true },
  { name: 'statistics', path: '/documents/statistics', ready: 'Not read' },
  { name: 'settings', path: '/settings', ready: 'dev@example.com' },
  { name: 'manage', path: '/manage/documents', ready: 'Margaret Pyle' },
  {
    name: 'manage-statistics',
    path: '/manage/documents/statistics',
    ready: 'Not read',
  },
  { name: 'manage-create', path: '/manage/documents/create' },
  { name: 'manage-preview', path: DOC, pdf: true },
  { name: 'manage-edit', path: `${DOC}/edit`, ready: 'Visibility window' },
  { name: 'manage-users', path: `${DOC}/users`, ready: 'Aoife Brennan' },
  {
    name: 'manage-document-statistics',
    path: `${DOC}/statistics`,
    ready: 'Femi Adeyemi',
  },
  { name: 'manage-delete', path: `${DOC}/delete`, ready: 'Danger zone' },
]

for (const view of views) {
  test(view.name, async ({ page, api }) => {
    if (view.guest) {
      api.on('GET /api/user', () => json({}, 401))
    }
    // Pages already read, so the countdown doesn't change between runs
    api.on('POST /api/reading-sessions', () =>
      json({
        data: {
          session_uuid: 'session-1',
          resume_page: 1,
          min_seconds_per_page: 1,
          page_progress: [
            { page_number: 1, total_active_seconds: 1 },
            { page_number: 2, total_active_seconds: 1 },
          ],
        },
      })
    )
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.clock.setFixedTime(new Date('2027-01-02T10:00:00+01:00'))

    await page.goto(view.path)
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    if (view.ready) {
      const ready = page.getByText(view.ready).filter({ visible: true })
      await expect(ready.first()).toBeVisible()
    }
    if (view.counter) {
      // Where the animated counter stops; phones don't show it
      await expect(page.getByText(view.counter)).toBeAttached()
    }
    if (view.pdf) {
      // The canvas gets the page's size once pdf.js draws it
      await expect(page.locator('canvas')).toHaveAttribute('width', '630')
    }
    await page.evaluate(() => document.fonts.ready)

    await expect(page).toHaveScreenshot(`${view.name}.png`)
  })
}
