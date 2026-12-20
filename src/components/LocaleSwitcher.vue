<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { setAppLocale, type AppLocale } from '@/i18n'

const { locale, t } = useI18n()
const options: { value: AppLocale; labelKey: string }[] = [
  { value: 'zh-TW', labelKey: 'locale.zh' },
  { value: 'en-US', labelKey: 'locale.en' },
]
</script>

<template>
  <q-btn-dropdown
    flat
    dense
    no-caps
    icon="fa-solid fa-globe"
    :label="locale === 'zh-TW' ? '繁中' : 'EN'"
    :aria-label="t('locale.label')"
    class="locale-switcher"
  >
    <q-list>
      <q-item
        v-for="option in options"
        :key="option.value"
        clickable
        v-close-popup
        :active="locale === option.value"
        @click="setAppLocale(option.value)"
      >
        <q-item-section>{{ t(option.labelKey) }}</q-item-section>
      </q-item>
    </q-list>
  </q-btn-dropdown>
</template>
