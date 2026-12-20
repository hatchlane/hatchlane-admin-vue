import { createRouter, createWebHistory } from 'vue-router'
import AdminLayout from '@/layouts/AdminLayout.vue'
import { watch } from 'vue'
import { i18n } from '@/i18n'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      alias: '/login',
      name: 'login',
      component: () => import('@/views/LoginView.vue'),
      meta: { titleKey: 'nav.login' },
    },
    {
      path: '/dashboard',
      component: AdminLayout,
      children: [
        {
          path: '',
          name: 'dashboard',
          component: () => import('@/views/DashboardView.vue'),
          meta: { titleKey: 'nav.dashboard' },
        },
        {
          path: '/products',
          name: 'products',
          component: () => import('@/views/products/ProductList.vue'),
          meta: { titleKey: 'nav.products' },
        },
      ],
    },
  ],
})

function updateTitle() {
  const key = router.currentRoute.value.meta.titleKey
  document.title = `${key ? i18n.global.t(String(key)) : i18n.global.t('common.brand')} · ${i18n.global.t('common.brand')}`
}
router.afterEach(updateTitle)
watch(i18n.global.locale, updateTitle)

export default router
