<script setup lang="ts">
import { computed, ref, onMounted } from 'vue'
import { listProducts } from '@/views/products/productRepository'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const productCount = ref(0)
onMounted(() => {
  productCount.value = listProducts().length
})
const stats = computed(() => [
  {
    label: t('dashboard.productCount'),
    value: productCount.value,
    icon: 'fa-solid fa-box',
    tone: 'blue',
  },
  { label: t('dashboard.moduleCount'), value: 1, icon: 'fa-solid fa-layer-group', tone: 'purple' },
  {
    label: t('dashboard.dataSource'),
    value: t('dashboard.localDemo'),
    icon: 'fa-solid fa-database',
    tone: 'green',
  },
])
const steps = computed(() => [
  {
    n: '01',
    title: t('dashboard.step1'),
    icon: 'fa-solid fa-list-check',
    text: t('dashboard.step1Desc'),
  },
  {
    n: '02',
    title: t('dashboard.step2'),
    icon: 'fa-solid fa-code',
    text: t('dashboard.step2Desc'),
  },
  {
    n: '03',
    title: t('dashboard.step3'),
    icon: 'fa-solid fa-plug',
    text: t('dashboard.step3Desc'),
  },
])
</script>

<template>
  <q-page class="page-wrap">
    <div class="page-heading">
      <div class="eyebrow">{{ t('dashboard.overline') }}</div>
      <h1>{{ t('dashboard.title') }}</h1>
      <p>{{ t('dashboard.intro') }}</p>
    </div>
    <div class="stats-grid">
      <q-card v-for="stat in stats" :key="stat.label" flat class="stat-card">
        <q-card-section
          ><div class="stat-top">
            <span>{{ stat.label }}</span><span class="stat-icon" :class="stat.tone"
              ><q-icon :name="stat.icon"
            /></span>
          </div>
          <div class="stat-value">{{ stat.value }}</div></q-card-section
        >
      </q-card>
    </div>
    <q-card flat class="welcome-card">
      <q-card-section class="welcome-content">
        <div>
          <div class="eyebrow">{{ t('dashboard.quickStart') }}</div>
          <h2>{{ t('dashboard.quickTitle') }}</h2>
          <p>{{ t('dashboard.quickDescription') }}</p>
          <q-btn
            unelevated
            color="primary"
            icon="fa-solid fa-arrow-right"
            :label="t('dashboard.viewProducts')"
            to="/products"
            no-caps
          />
        </div>
        <div class="welcome-art"><q-icon name="fa-solid fa-wand-magic-sparkles" size="70px" /></div>
      </q-card-section>
    </q-card>
    <div class="section-heading">
      <h2>{{ t('dashboard.process') }}</h2>
      <span>{{ t('dashboard.processCaption') }}</span>
    </div>
    <div class="steps-grid">
      <div v-for="step in steps" :key="step.n" class="step-card">
        <div class="step-number">{{ step.n }} <q-icon :name="step.icon" /></div>
        <h3>{{ step.title }}</h3>
        <p>{{ step.text }}</p>
      </div>
    </div>
  </q-page>
</template>
