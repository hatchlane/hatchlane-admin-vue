import { createApp, watch } from 'vue'
import { Quasar, Dialog, Notify, Dark } from 'quasar'
import iconSet from 'quasar/icon-set/fontawesome-v7'
import '@quasar/extras/fontawesome-v7/fontawesome-v7.css'
import 'quasar/src/css/index.sass'
import './theme.css'
import './style.css'
import App from './App.vue'
import router from './router'
import { i18n, setAppLocale, type AppLocale } from './i18n'
import { isDark, applyTheme } from './theme'

const app = createApp(App)

app.use(Quasar, { iconSet, plugins: { Dialog, Notify, Dark } })
app.use(i18n)
app.use(router)
setAppLocale(i18n.global.locale.value as AppLocale)
watch(
  isDark,
  (dark) => {
    Dark.set(dark)
    applyTheme(dark)
  },
  { immediate: true },
)

app.mount('#app')
