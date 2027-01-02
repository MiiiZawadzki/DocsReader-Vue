import { createRouter, createWebHistory } from 'vue-router'
import WelcomeView from '@/views/WelcomeView.vue'
import HomeView from '@/views/HomeView.vue'
import { useAuthStore } from '@/stores/auth.store'
import LoginView from '@/views/LoginView.vue'
import RegisterView from '@/views/RegisterView.vue'
import DocumentsView from '@/views/DocumentsView.vue'
import ManageDocumentsView from '@/views/ManageDocumentsView.vue'
import PreviewView from '@/views/PreviewView.vue'
import CreateDocumentView from '@/views/CreateDocumentView.vue'
import ManagePreviewView from '@/views/manage/PreviewView.vue'
import ManageEditView from '@/views/manage/EditView.vue'
import ManageUsersView from '@/views/manage/UsersView.vue'
import SettingsView from '@/views/SettingsView.vue'
import HistoryView from '@/views/HistoryView.vue'
import StatisticsView from '@/views/StatisticsView.vue'
import ManageStatisticsView from '@/views/manage/ManageStatisticsView.vue'
import ManageDocumentStatisticsView from '@/views/manage/ManageDocumentStatisticsView.vue'
import DeleteView from '@/views/manage/DeleteView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior: (to, from, savedPosition) => {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash }

    // Filters change the URL too, but shouldn't move the list
    const view = (route) => route.matched[0]?.components.default
    return view(to) === view(from) ? false : { top: 0 }
  },
  routes: [
    {
      path: '/',
      component: WelcomeView,
      meta: { guestPage: true },
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
      meta: { guestPage: true },
    },
    {
      path: '/register',
      name: 'register',
      component: RegisterView,
      meta: { guestPage: true },
    },
    {
      path: '/home',
      name: 'home',
      component: HomeView,
      meta: { requiresAuth: true },
    },
    {
      path: '/documents',
      name: 'documents',
      component: DocumentsView,
      meta: { requiresAuth: true },
    },
    {
      path: '/manage/documents',
      name: 'manage_documents',
      component: ManageDocumentsView,
      meta: { requiresAuth: true, requiresPermission: 'manage-documents' },
    },
    {
      path: '/manage/documents/statistics',
      name: 'manage_documents_statistics',
      component: ManageStatisticsView,
      meta: {
        parent: 'manage_documents',
        requiresAuth: true,
        requiresPermission: 'manage-documents',
      },
    },
    {
      path: '/manage/documents/create',
      name: 'manage_documents_create',
      component: CreateDocumentView,
      meta: {
        parent: 'manage_documents',
        requiresAuth: true,
        requiresPermission: 'manage-documents',
      },
    },
    {
      path: '/manage/documents/:uuid',
      name: 'manage_documents_preview',
      component: ManagePreviewView,
      meta: {
        parent: 'manage_documents',
        requiresAuth: true,
        requiresPermission: 'manage-documents',
      },
    },
    {
      path: '/manage/documents/:uuid/edit',
      name: 'manage_documents_edit',
      component: ManageEditView,
      meta: {
        parent: 'manage_documents',
        requiresAuth: true,
        requiresPermission: 'manage-documents',
      },
    },
    {
      path: '/manage/documents/:uuid/users',
      name: 'manage_documents_users',
      component: ManageUsersView,
      meta: {
        parent: 'manage_documents',
        requiresAuth: true,
        requiresPermission: 'manage-documents',
      },
    },
    {
      path: '/manage/documents/:uuid/statistics',
      name: 'manage_documents_document_statistics',
      component: ManageDocumentStatisticsView,
      meta: {
        parent: 'manage_documents',
        requiresAuth: true,
        requiresPermission: 'manage-documents',
      },
    },
    {
      path: '/manage/documents/:uuid/delete',
      name: 'manage_documents_document_delete',
      component: DeleteView,
      meta: {
        parent: 'manage_documents',
        requiresAuth: true,
        requiresPermission: 'manage-documents',
      },
    },
    {
      path: '/documents/history',
      name: 'document_history',
      component: HistoryView,
      meta: { parent: 'documents', requiresAuth: true },
    },
    {
      path: '/documents/statistics',
      name: 'statistics',
      component: StatisticsView,
      meta: { parent: 'documents', requiresAuth: true },
    },
    {
      path: '/documents/:status(unread|read)',
      name: 'documents_filtered',
      component: DocumentsView,
      meta: { requiresAuth: true, titleKey: 'documents' },
    },
    {
      path: '/documents/:uuid',
      name: 'document_preview',
      component: PreviewView,
      meta: { parent: 'documents', requiresAuth: true },
    },
    {
      path: '/settings',
      name: 'settings',
      component: SettingsView,
      meta: { requiresAuth: true },
    },
  ],
})

router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return next('/login')
  }

  if (to.meta.guestPage && authStore.isAuthenticated) {
    return next('/home')
  }
  if (
    to.meta.requiresPermission &&
    !authStore.user.permissions.includes(to.meta.requiresPermission)
  ) {
    console.log('err')
    return next('/home')
  }

  next()
})

export default router
