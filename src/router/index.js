import { createRouter, createWebHistory } from 'vue-router'
import WelcomeView from '@/views/WelcomeView.vue'
import HomeView from '@/views/HomeView.vue'
import { useAuthStore } from '@/stores/auth.store';
import LoginView from '@/views/LoginView.vue';
import RegisterView from '@/views/RegisterView.vue';
import DocumentsView from '@/views/DocumentsView.vue';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'welcome',
      component: WelcomeView,
      meta: { guestPage: true }
    },
    {
      path: '/login',
      name: 'login',
      component: LoginView,
      meta: { guestPage: true }
    },
    {
      path: '/register',
      name: 'register',
      component: RegisterView,
      meta: { guestPage: true }
    },
    {
      path: '/home',
      name: 'home',
      component: HomeView,
      meta: { requiresAuth: true }
    },
    {
      path: '/documents',
      name: 'documents',
      component: DocumentsView,
      meta: { requiresAuth: true }
    },
  ]
})

router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore();

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return next('/login')
  }

  if (to.meta.guestPage && authStore.isAuthenticated) {
    return next('/home')
  }

  next()
});

export default router
