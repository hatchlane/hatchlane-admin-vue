<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { findNavigationTrail, navigation } from '@/config/navigation'
import { useI18n } from 'vue-i18n'

const route = useRoute()
const { t } = useI18n()
const crumbs = computed(() => {
  const trail = findNavigationTrail(route.path)
  const home = navigation.find((item) => item.to === '/dashboard')
  const items = home && route.path !== '/dashboard' ? [home, ...trail] : [...trail]
  const title = route.meta.titleKey
    ? t(String(route.meta.titleKey))
    : String(route.meta.title ?? '')
  const last = items.at(-1)
  const lastLabel = last?.labelKey ? t(last.labelKey) : last?.label
  if (title && lastLabel !== title) items.push({ label: title, icon: '' })
  return items
})
</script>

<template>
  <nav aria-label="麵包屑導覽" class="breadcrumb-wrap">
    <q-breadcrumbs class="admin-breadcrumbs" separator="/">
      <q-breadcrumbs-el
        v-for="(crumb, index) in crumbs"
        :key="crumb.to ?? `${crumb.label}-${index}`"
        :label="crumb.labelKey ? t(crumb.labelKey) : crumb.label"
        :to="index < crumbs.length - 1 ? crumb.to : undefined"
        :class="{ 'breadcrumb-current': index === crumbs.length - 1 }"
        :aria-current="index === crumbs.length - 1 ? 'page' : undefined"
      />
    </q-breadcrumbs>
  </nav>
</template>
