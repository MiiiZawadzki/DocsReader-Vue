// Shapes follow the API resources in DocsReader-Laravel.
export const user = {
  id: 1,
  name: 'Dev Ramanathan',
  email: 'dev@example.com',
  permissions: ['manage-documents'],
}

const document = (id, name, description, dateTag, readDate, extra = {}) => ({
  id,
  name,
  description,
  userTag: 'Margaret Pyle',
  authorId: 2,
  dateTag,
  requiresConfirmation: false,
  buttonText: 'Go to document',
  status: {
    read: !!readDate,
    name: readDate ? 'Read' : 'New',
    date: readDate ?? null,
  },
  ...extra,
})

export const documents = [
  document(
    'doc-microwave',
    'Kitchen Microwave Usage Policy',
    'Supersedes Rev. 6 in its entirety.',
    '2026-11-13',
    null,
    { requiresConfirmation: true }
  ),
  document(
    'doc-plant',
    'Acceptable Use of the Office Plant',
    'Concerning the ficus in the north-east corner.',
    '2026-11-28',
    '2026-12-28'
  ),
  document(
    'doc-rooms',
    'Meeting Room Booking Etiquette',
    'Includes the ghost booking amnesty.',
    '2026-10-29',
    null
  ),
]

export const documentDetails = (id) => {
  const item = documents.find((d) => d.id === id)
  return {
    ...item,
    declaration: 'I have read this policy and will follow it.',
    delay: 1,
    dateFrom: item.dateTag,
    dateTo: '',
    isRead: item.status.read,
    readDate: item.status.date,
    certificateId: null,
    fileUrl: `/api/files/${id}`,
  }
}

export const assignableUsers = [
  { id: 1, name: 'Dev Ramanathan', assign: true },
  { id: 3, name: 'Femi Adeyemi', assign: true },
  { id: 4, name: 'Aoife Brennan', assign: false },
]

export const engagement = {
  summary: {
    total_sessions: 12,
    avg_total_seconds: 37,
    avg_pages_viewed: 3.5,
    completion_rate: 0.55,
    skim_rate: 0,
    min_seconds_per_page: 10,
    total_pages: 2,
  },
  heatmap: {
    pages: [
      { page_number: 1, avg_seconds: 11, viewer_count: 10 },
      { page_number: 2, avg_seconds: 12, viewer_count: 8 },
    ],
    total_pages: 2,
    min_seconds_per_page: 10,
  },
  sessions: {
    data: [
      {
        session_uuid: 'session-a',
        user_id: 1,
        user_name: 'Dev Ramanathan',
        started_at: '2026-12-01T03:18:00Z',
        last_tick_at: '2026-12-01T03:19:00Z',
        ended_at: '2026-12-01T03:19:00Z',
        total_active_seconds: 25,
        last_page: 2,
        furthest_page: 2,
        confirmed_at: '2026-12-03T04:18:00Z',
        user_has_confirmed: true,
      },
      {
        session_uuid: 'session-b',
        user_id: 3,
        user_name: 'Femi Adeyemi',
        started_at: '2026-11-29T02:18:00Z',
        last_tick_at: '2026-11-29T02:19:00Z',
        ended_at: '2026-11-29T02:19:00Z',
        total_active_seconds: 12,
        last_page: 1,
        furthest_page: 1,
        confirmed_at: null,
        user_has_confirmed: false,
      },
    ],
    meta: { current_page: 1, last_page: 1, per_page: 20, total: 2 },
  },
}
