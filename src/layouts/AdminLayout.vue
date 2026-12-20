<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { navigation } from '@/config/navigation'
import SidebarNavItem from './SidebarNavItem.vue'
import LocaleSwitcher from '@/components/LocaleSwitcher.vue'
import { useI18n } from 'vue-i18n'
import { isDark, toggleTheme } from '@/theme'

const route = useRoute()
const router = useRouter()
const drawerOpen = ref(true)
const accountMenuOpen = ref(false)
const { t } = useI18n()

async function logout() {
  accountMenuOpen.value = false
  await router.replace({ name: 'login' })
}
</script>

<template>
  <q-layout view="hHh Lpr lFf" class="admin-layout">
    <q-header class="admin-header">
      <q-toolbar class="admin-toolbar">
        <q-btn
          flat
          round
          dense
          icon="fa-solid fa-bars"
          :aria-label="t('nav.toggleMenu')"
          @click="drawerOpen = !drawerOpen"
        />
        <q-toolbar-title class="header-title">{{
          route.meta.titleKey ? t(String(route.meta.titleKey)) : ''
        }}</q-toolbar-title>
        <div class="header-actions">
          <q-chip outline color="primary" icon="fa-solid fa-wand-magic-sparkles" class="ai-chip">{{
            t('nav.aiReady')
          }}</q-chip>
          <LocaleSwitcher />
          <q-btn
            flat
            round
            dense
            class="admin-theme-toggle"
            :icon="isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon'"
            :aria-label="isDark ? t('login.light') : t('login.dark')"
            :aria-pressed="isDark"
            @click="toggleTheme"
          >
            <q-tooltip>{{ isDark ? t('login.light') : t('login.dark') }}</q-tooltip>
          </q-btn>
          <q-btn flat round dense class="account-trigger" :aria-label="t('nav.openAccountMenu')">
            <q-avatar color="primary" text-color="white" size="34px">A</q-avatar>
            <q-menu
              v-model="accountMenuOpen"
              anchor="bottom right"
              self="top right"
              :offset="[0, 10]"
              class="account-menu"
            >
              <q-list padding>
                <q-item clickable @click="logout">
                  <q-item-section avatar
                    ><q-icon name="fa-solid fa-arrow-right-from-bracket" size="17px"
                  /></q-item-section>
                  <q-item-section>{{ t('nav.logout') }}</q-item-section>
                </q-item>
              </q-list>
            </q-menu>
          </q-btn>
        </div>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="drawerOpen" show-if-above bordered :width="248" class="admin-drawer">
      <div class="brand">
        <div class="brand-mark"><q-icon name="fa-solid fa-layer-group" size="19px" /></div>
        <div>
          <div class="brand-name">{{ t('common.brand') }}</div>
          <div class="brand-subtitle">{{ t('nav.workspaceSubtitle') }}</div>
        </div>
      </div>
      <div class="nav-label">{{ t('nav.workspace') }}</div>
      <q-list padding class="nav-list">
        <SidebarNavItem v-for="item in navigation" :key="item.to ?? item.label" :item="item" />
      </q-list>
      <div class="drawer-bottom">
        <q-icon name="fa-solid fa-circle-info" size="16px" />
        <span>{{ t('nav.sidebarHint') }}</span>
      </div>
    </q-drawer>

    <q-page-container><router-view /></q-page-container>
  </q-layout>
</template>
