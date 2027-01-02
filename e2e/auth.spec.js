import { expect, json, test } from './support/fixtures'
import { user } from './support/data'

test.beforeEach(({ guest }) => guest)

test('signs in and opens the home page', async ({ page, api }) => {
  api.on('POST /api/login', () => json({ user }))

  await page.goto('/login')
  await page.getByLabel('Email').fill('dev@example.com')
  await page.getByLabel('Password').fill('secret')
  await page.getByRole('button', { name: 'Sign in' }).click()

  await expect(page).toHaveURL('/home')
  await expect(page.getByRole('heading', { level: 1 })).toContainText(user.name)
  expect(api.calls('POST', '/api/login')[0].request.postDataJSON()).toEqual({
    email: 'dev@example.com',
    password: 'secret',
  })
})

test('shows why signing in failed', async ({ page, api }) => {
  api.on('POST /api/login', () => json({ message: 'Invalid credentials' }, 401))

  await page.goto('/login')
  await page.getByLabel('Email').fill('dev@example.com')
  await page.getByLabel('Password').fill('wrong')
  await page.getByRole('button', { name: 'Sign in' }).click()

  await expect(page.getByText('Invalid credentials')).toBeVisible()
  await expect(page).toHaveURL('/login')
})

test('sends guests from a protected page to the login page', async ({
  page,
}) => {
  await page.goto('/documents')

  await expect(page).toHaveURL('/login')
})
