import { expect, json, test } from './support/fixtures'
import { buildPdf } from './support/pdf'

test('creates a document', async ({ page, api }) => {
  api.on('POST /api/documents', () => json({ message: 'Document created' }))

  await page.goto('/manage/documents/create')
  const create = page.getByRole('button', { name: 'Create' })
  await page.getByLabel('Title').fill('Desk policy')
  await page.getByLabel('Description').fill('Where the plants go')
  await expect(create).toBeDisabled()

  await page.locator('input[type=file]').setInputFiles({
    name: 'desk.pdf',
    mimeType: 'application/pdf',
    buffer: buildPdf(['Desk policy']),
  })
  await expect(page.getByText('desk.pdf')).toBeVisible()
  await page.getByText('Require read confirmation').click()
  await page.getByLabel('Declaration').fill('I have read it')
  await page.getByLabel('Page delay [s]').fill('10')
  await create.click()

  await expect(page.getByText('Document created')).toBeVisible()
  const body = api
    .calls('POST', '/api/documents')[0]
    .request.postDataBuffer()
    .toString('latin1')
  const field = (name) =>
    body.match(new RegExp(`name="${name}"\\r\\n\\r\\n(.*)\\r\\n`))?.[1]
  expect(field('title')).toBe('Desk policy')
  expect(field('description')).toBe('Where the plants go')
  expect(field('requires_confirmation')).toBe('1')
  expect(field('declaration')).toBe('I have read it')
  expect(field('delay')).toBe('10')
  expect(body).toContain('filename="desk.pdf"')
})

test('deletes a document only after its name is typed', async ({
  page,
  api,
}) => {
  const name = 'Kitchen Microwave Usage Policy'
  const url = '/api/manage/documents/doc-microwave/delete'
  api.on(`DELETE ${url}`, () => json({ message: 'Deleted' }))

  await page.goto('/manage/documents')
  await page.getByRole('link', { name: 'Delete' }).first().click()

  const remove = page.getByRole('button', { name: 'Delete' })
  const confirmation = page.getByLabel('To confirm, type the document name')
  await confirmation.fill('Kitchen')
  await expect(remove).toBeDisabled()
  await confirmation.fill(name)
  await remove.click()

  await expect(
    page.getByText('Document was successfully deleted')
  ).toBeVisible()
  await expect(page).toHaveURL('/manage/documents')
  expect(api.calls('DELETE', url)).toHaveLength(1)
})
