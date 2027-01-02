import { expect, json, test } from './support/fixtures'
import { documentDetails } from './support/data'

const ID = 'doc-microwave'
const CONFIRM = `/api/document-reads/${ID}`

const readToTheEnd = async (page) => {
  const next = page.getByRole('button', { name: 'Next page' })
  const confirm = page.getByRole('button', { name: 'Confirm' })

  await page.goto(`/documents/${ID}`)
  await expect(next).toBeDisabled()
  await expect(confirm).toBeDisabled()

  await next.click() // waits until the page has had its reading time
  await expect(confirm).toBeEnabled()

  return confirm
}

test('unlocks the confirmation after every page has been read', async ({
  page,
  api,
}) => {
  api.on(`POST ${CONFIRM}`, () => {
    api.on(`GET /api/documents/${ID}`, () =>
      json({
        document: {
          ...documentDetails(ID),
          isRead: true,
          readDate: '2027-01-02',
          certificateId: 'cert-123',
        },
      })
    )
    return json({ certificateId: 'cert-123' })
  })

  const confirm = await readToTheEnd(page)
  await confirm.click()

  await expect(
    page.getByText('Familiarization with the Document confirmed')
  ).toBeVisible()
  await expect(page.getByText('cert-123')).toBeVisible()

  expect(api.calls('POST', CONFIRM)[0].request.postDataJSON()).toEqual({
    session_uuid: 'session-1',
  })
  const ticks = api
    .calls('POST', '/api/reading-sessions/session-1/ticks')
    .flatMap(({ request }) => request.postDataJSON().ticks)
  expect(new Set(ticks.map((tick) => tick.pageNumber))).toEqual(new Set([1, 2]))
})

test('names the pages the server still wants read', async ({ page, api }) => {
  api.on(`POST ${CONFIRM}`, () =>
    json({ missing_pages: [2], min_seconds_per_page: 1 }, 422)
  )

  const confirm = await readToTheEnd(page)
  await confirm.click()

  await expect(page.getByText('Pages still needing attention: 2')).toBeVisible()
})
