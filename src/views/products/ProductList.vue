<script setup lang="ts">
import { computed, ref } from 'vue'
import { useQuasar, type QTableColumn } from 'quasar'
import AdminBreadcrumbs from '@/components/AdminBreadcrumbs.vue'
import { useI18n } from 'vue-i18n'
import {
  deleteProduct,
  listProducts,
  saveProduct,
  type Product,
  type ProductInput,
} from './productRepository'

const $q = useQuasar()
const { t, locale } = useI18n()
const products = ref<Product[]>(listProducts())
const search = ref('')
const statusFilter = ref('all')
const dialogOpen = ref(false)
const editingId = ref<number>()
const form = ref<ProductInput>({ name: '', sku: '', price: 0, status: 'active' })
const statusOptions = computed(() => [
  { label: t('products.allStatuses'), value: 'all' },
  { label: t('products.active'), value: 'active' },
  { label: t('products.draft'), value: 'draft' },
])
const formStatusOptions = computed(() => statusOptions.value.slice(1))
const columns = computed<QTableColumn<Product>[]>(() => [
  { name: 'name', label: t('products.name'), field: 'name', align: 'left', sortable: true },
  { name: 'sku', label: t('products.sku'), field: 'sku', align: 'left' },
  { name: 'price', label: t('products.price'), field: 'price', align: 'right', sortable: true },
  { name: 'status', label: t('products.status'), field: 'status', align: 'left' },
  {
    name: 'createdAt',
    label: t('products.createdAt'),
    field: 'createdAt',
    align: 'left',
    sortable: true,
  },
  { name: 'actions', label: t('products.actions'), field: 'id', align: 'right' },
])
function formatPrice(value: number): string {
  return new Intl.NumberFormat(locale.value, {
    style: 'currency',
    currency: 'TWD',
    maximumFractionDigits: 0,
  }).format(value)
}
const filteredProducts = computed(() =>
  products.value.filter((product) => {
    const query = search.value.trim().toLowerCase()
    return (
      (!query || `${product.name} ${product.sku}`.toLowerCase().includes(query)) &&
      (statusFilter.value === 'all' || product.status === statusFilter.value)
    )
  }),
)

function refresh() {
  products.value = listProducts()
}
function openCreate() {
  editingId.value = undefined
  form.value = { name: '', sku: '', price: 0, status: 'active' }
  dialogOpen.value = true
}
function openEdit(product: Product) {
  editingId.value = product.id
  form.value = {
    name: product.name,
    sku: product.sku,
    price: product.price,
    status: product.status,
  }
  dialogOpen.value = true
}
function submit() {
  if (!form.value.name.trim() || !form.value.sku.trim() || form.value.price < 0) return
  if (
    products.value.some(
      (product) => product.sku === form.value.sku.trim() && product.id !== editingId.value,
    )
  ) {
    $q.notify({ type: 'negative', message: t('products.duplicateSku') })
    return
  }
  saveProduct(
    { ...form.value, name: form.value.name.trim(), sku: form.value.sku.trim() },
    editingId.value,
  )
  refresh()
  dialogOpen.value = false
  $q.notify({
    type: 'positive',
    message: t(editingId.value === undefined ? 'products.created' : 'products.updated'),
  })
}
function confirmDelete(product: Product) {
  $q.dialog({
    title: t('products.delete'),
    message: t('products.deleteConfirm', { name: product.name }),
    cancel: true,
    persistent: true,
  }).onOk(() => {
    deleteProduct(product.id)
    refresh()
    $q.notify({ type: 'positive', message: t('products.deleted') })
  })
}
</script>

<template>
  <q-page class="page-wrap">
    <AdminBreadcrumbs />
    <div class="page-heading page-heading-row">
      <div>
        <div class="eyebrow">{{ t('products.overline') }}</div>
        <h1>{{ t('products.title') }}</h1>
        <p>{{ t('products.intro') }}</p>
      </div>
      <q-btn
        unelevated
        color="primary"
        icon="fa-solid fa-plus"
        :label="t('products.add')"
        no-caps
        @click="openCreate"
      />
    </div>
    <q-card flat class="table-card">
      <div class="table-toolbar">
        <div class="table-title">
          {{ t('products.list') }}
          <span>{{ t('products.count', { count: filteredProducts.length }) }}</span>
        </div>
        <div class="filters">
          <q-input
            v-model="search"
            outlined
            dense
            clearable
            :placeholder="t('products.search')"
            class="search-input"
            ><template #prepend
              ><q-icon name="fa-solid fa-magnifying-glass" size="15px" /></template></q-input
          ><q-select
            v-model="statusFilter"
            :options="statusOptions"
            emit-value
            map-options
            outlined
            dense
            class="status-select"
          />
        </div>
      </div>
      <q-table
        :rows="filteredProducts"
        :columns="columns"
        row-key="id"
        flat
        :pagination="{ rowsPerPage: 10 }"
        :no-data-label="t('products.noData')"
        class="product-table"
      >
        <template #body-cell-name="props"
          ><q-td :props="props"
            ><div class="product-name">
              <span class="product-avatar"><q-icon name="fa-solid fa-box" /></span
              >{{ props.row.name }}
            </div></q-td
          ></template
        >
        <template #body-cell-price="props"
          ><q-td :props="props">{{ formatPrice(props.row.price) }}</q-td></template
        >
        <template #body-cell-status="props"
          ><q-td :props="props"
            ><q-badge :class="props.row.status === 'active' ? 'badge-active' : 'badge-draft'">{{
              t(props.row.status === 'active' ? 'products.active' : 'products.draft')
            }}</q-badge></q-td
          ></template
        >
        <template #body-cell-actions="props"
          ><q-td :props="props"
            ><q-btn
              flat
              round
              dense
              color="primary"
              icon="fa-solid fa-pen"
              :aria-label="t('products.edit')"
              @click="openEdit(props.row)" /><q-btn
              flat
              round
              dense
              color="negative"
              icon="fa-solid fa-trash"
              :aria-label="t('products.delete')"
              @click="confirmDelete(props.row)" /></q-td
        ></template>
      </q-table>
    </q-card>
    <q-dialog v-model="dialogOpen"
      ><q-card class="form-dialog"
        ><q-card-section class="dialog-heading"
          ><div>
            <div class="eyebrow">{{ t('products.details') }}</div>
            <h2>{{ t(editingId === undefined ? 'products.add' : 'products.edit') }}</h2>
          </div>
          <q-btn
            flat
            round
            dense
            icon="fa-solid fa-xmark"
            v-close-popup
            :aria-label="t('common.close')" /></q-card-section
        ><q-separator /><q-form @submit.prevent="submit"
          ><q-card-section class="dialog-fields"
            ><q-input
              v-model="form.name"
              outlined
              :label="`${t('products.name')} *`"
              :rules="[(value) => !!String(value).trim() || t('products.nameRequired')]" /><q-input
              v-model="form.sku"
              outlined
              :label="`${t('products.sku')} *`"
              :rules="[(value) => !!String(value).trim() || t('products.skuRequired')]" /><q-input
              v-model.number="form.price"
              outlined
              type="number"
              min="0"
              :label="`${t('products.price')} (TWD) *`"
              :rules="[(value) => Number(value) >= 0 || t('products.priceInvalid')]" /><q-select
              v-model="form.status"
              :options="formStatusOptions"
              emit-value
              map-options
              outlined
              :label="t('products.status')" /></q-card-section
          ><q-card-actions align="right" class="dialog-actions"
            ><q-btn flat :label="t('common.cancel')" v-close-popup /><q-btn
              unelevated
              color="primary"
              :label="t('common.save')"
              type="submit" /></q-card-actions></q-form></q-card
    ></q-dialog>
  </q-page>
</template>
