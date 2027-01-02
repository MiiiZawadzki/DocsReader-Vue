import { test as base, expect } from '@playwright/test'
import { buildPdf } from './pdf'
import {
  assignableUsers,
  documentDetails,
  documents,
  engagement,
  user,
} from './data'

const AVATAR =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 5 5"><path fill="#8e24aa" d="M1 1h3v3H1z"/></svg>'

const json = (body, status = 200) => ({ status, json: body })

const statistics = (prefix) => ({
  [`GET ${prefix}/stats`]: () =>
    json([
      {
        name: 'Total documents',
        description: 'All documents',
        url: '/api/e2e/total',
      },
      {
        name: 'Read documents',
        description: 'Documents already read',
        url: '/api/e2e/read',
      },
    ]),
  [`GET ${prefix}/charts`]: () =>
    json([
      {
        name: 'Read documents',
        description: 'Read and unread documents',
        url: '/api/e2e/chart',
      },
    ]),
})

const details = ({ params }) => json({ document: documentDetails(params[0]) })

const defaultHandlers = () => ({
  'GET /api/user': () => json(user),
  'GET /api/home': () => json({ data: { total: 3, read: 1 } }),
  'GET /api/settings': () =>
    json({
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        date: '2026-10-12',
      },
    }),

  'GET /api/documents': () =>
    json({ data: documents, counts: { all: 3, read: 1, unread: 2 } }),
  'GET /api/documents/history': () =>
    json({ data: documents.filter((d) => d.status.read) }),
  'GET /api/documents/*': details,
  'GET /api/files/*': () => ({
    contentType: 'application/pdf',
    body: buildPdf(['First page', 'Second page']),
  }),

  'POST /api/reading-sessions': () =>
    json({
      data: {
        session_uuid: 'session-1',
        resume_page: 1,
        total_pages: 2,
        min_seconds_per_page: 1,
        page_progress: [],
      },
    }),
  'POST /api/reading-sessions/*/ticks': () => json({}),
  'POST /api/reading-sessions/*/end': () => json({}),

  'GET /api/manage/documents': () => json({ data: documents }),
  'GET /api/manage/documents/*': details,
  'GET /api/manage/documents/*/users': () =>
    json({ data: assignableUsers, meta: { total: 3, assigned: 2 } }),

  ...statistics('/api/statistics/user'),
  ...statistics('/api/statistics/manage'),
  ...statistics('/api/statistics/manage/document/*'),
  'GET /api/statistics/manage/document/*/engagement/summary': () =>
    json({ data: engagement.summary }),
  'GET /api/statistics/manage/document/*/engagement/heatmap': () =>
    json({ data: engagement.heatmap }),
  'GET /api/statistics/manage/document/*/engagement/sessions': () =>
    json(engagement.sessions),
  'GET /api/e2e/total': () => json({ value: 3 }),
  'GET /api/e2e/read': () => json({ value: 1 }),
  'GET /api/e2e/chart': () =>
    json({
      chart_data: [
        { name: 'Read (33.33%)', value: 1 },
        { name: 'Not read (66.67%)', value: 2 },
      ],
    }),
})

const matchPath = (pattern, path) =>
  path.match(new RegExp(`^${pattern.replaceAll('*', '([^/]+)')}$`))

/**
 * `api` answers every backend call from memory. Handlers are keyed by
 * "METHOD /path", where `*` stands for one path segment; an exact path wins
 * over a pattern. A call without a handler fails the test.
 */
export const test = base.extend({
  api: [
    async ({ page, baseURL }, use) => {
      const handlers = defaultHandlers()
      const requests = []
      const unexpected = []

      const find = (method, path) => {
        const exact = handlers[`${method} ${path}`]
        if (exact) return { handler: exact, params: [] }
        for (const [key, handler] of Object.entries(handlers)) {
          const [keyMethod, pattern] = key.split(' ')
          const match = keyMethod === method && matchPath(pattern, path)
          if (match) return { handler, params: match.slice(1) }
        }
      }

      await page.route('**/*', (route) => {
        const request = route.request()
        const url = new URL(request.url())

        if (url.host === 'api.dicebear.com') {
          return route.fulfill({ contentType: 'image/svg+xml', body: AVATAR })
        }
        if (url.origin !== new URL(baseURL).origin) {
          unexpected.push(`${request.method()} ${url}`)
          return route.abort()
        }
        if (!url.pathname.startsWith('/api/')) return route.continue()

        const found = find(request.method(), url.pathname)
        if (!found) {
          unexpected.push(`${request.method()} ${url.pathname}`)
          return route.fulfill(json({ message: 'Not mocked' }, 500))
        }
        requests.push({
          method: request.method(),
          path: url.pathname,
          request,
        })
        return route.fulfill(found.handler({ request, params: found.params }))
      })
      // Keeps Laravel Echo on a socket that never answers
      await page.routeWebSocket(/\/app\//, () => {})

      await use({
        on: (key, handler) => {
          handlers[key] = handler
        },
        calls: (method, path) =>
          requests.filter((r) => r.method === method && r.path === path),
      })

      expect(unexpected, 'requests without a mock').toEqual([])
    },
    { auto: true },
  ],

  guest: async ({ api }, use) => {
    api.on('GET /api/user', () => json({ message: 'Unauthenticated.' }, 401))
    await use()
  },
})

export { expect, json }
