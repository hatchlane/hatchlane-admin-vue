<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import type { NavigationItem } from '@/config/navigation'
import { useI18n } from 'vue-i18n'

const props = defineProps<{ item: NavigationItem; depth?: number }>()
const route = useRoute()
const { t } = useI18n()

function containsRoute(item: NavigationItem, path: string): boolean {
  return (
    (item.to !== undefined && (item.to === path || path.startsWith(`${item.to}/`))) ||
    (item.children?.some((child) => containsRoute(child, path)) ?? false)
  )
}

const branchActive = computed(() => containsRoute(props.item, route.path))
const expanded = ref(branchActive.value)
watch(branchActive, (active) => {
  if (active) expanded.value = true
})
</script>

<template>
  <q-expansion-item
    v-if="item.children?.length"
    v-model="expanded"
    :icon="item.icon"
    :label="item.labelKey ? t(item.labelKey) : item.label"
    expand-icon="fa-solid fa-chevron-down"
    :header-inset-level="(depth ?? 0) * 0.35"
    :class="['nav-group', { 'nav-branch-active': branchActive }]"
    header-class="nav-group-header"
  >
    <div class="nav-children">
      <SidebarNavItem
        v-for="child in item.children"
        :key="child.to ?? child.label"
        :item="child"
        :depth="(depth ?? 0) + 1"
      />
    </div>
  </q-expansion-item>
  <q-item
    v-else
    clickable
    v-ripple
    :to="item.to"
    :active="branchActive"
    active-class="nav-active"
    class="nav-item"
    :style="{ paddingLeft: `${12 + (depth ?? 0) * 16}px` }"
  >
    <q-item-section avatar><q-icon :name="item.icon" size="16px" /></q-item-section>
    <q-item-section>
      <q-item-label>{{ item.labelKey ? t(item.labelKey) : item.label }}</q-item-label>
      <q-item-label v-if="item.captionKey || item.caption" caption>{{
        item.captionKey ? t(item.captionKey) : item.caption
      }}</q-item-label>
    </q-item-section>
  </q-item>
</template>
