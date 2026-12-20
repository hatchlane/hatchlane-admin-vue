<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import LocaleSwitcher from '@/components/LocaleSwitcher.vue'
import { isDark, toggleTheme } from '@/theme'

const router = useRouter()
const { t } = useI18n()
const email = ref('')
const password = ref('')
const showPassword = ref(false)
function submit() {
  void router.push('/dashboard')
}

function enterDemo() {
  void router.push('/dashboard')
}
</script>

<template>
  <main class="auth-shell" :data-login-theme="isDark ? 'dark' : 'light'">
    <section class="auth-hero" :aria-label="t('common.brand')">
      <div class="auth-hero-lines" aria-hidden="true"></div>
      <div class="auth-hero-content">
        <div class="hero-symbol"><q-icon name="fa-solid fa-asterisk" /></div>
        <div class="hero-copy">
          <div class="hero-kicker">{{ t('login.heroKicker') }}</div>
          <h1>
            {{ t('login.heroTitle1') }}<br />{{ t('login.heroTitle2')
            }}<span class="hero-wave">✦</span>
          </h1>
          <p>{{ t('login.heroDescription') }}</p>
        </div>
        <div class="hero-footer">
          {{ t('common.brand') }} <span>© {{ new Date().getFullYear() }}</span>
        </div>
      </div>
    </section>

    <section class="auth-panel" aria-labelledby="login-title">
      <div class="auth-panel-inner">
        <div class="auth-panel-header">
          <router-link to="/" class="auth-brand" :aria-label="t('login.home')">
            <span class="auth-brand-mark"><q-icon name="fa-solid fa-layer-group" /></span>
            <span>{{ t('common.brand') }}</span>
          </router-link>
          <div class="auth-header-actions">
            <LocaleSwitcher /><q-btn
              flat
              round
              class="theme-toggle"
              :icon="isDark ? 'fa-solid fa-sun' : 'fa-solid fa-moon'"
              :aria-label="isDark ? t('login.light') : t('login.dark')"
              :aria-pressed="isDark"
              @click="toggleTheme"
            >
              <q-tooltip>{{ isDark ? t('login.light') : t('login.dark') }}</q-tooltip>
            </q-btn>
          </div>
        </div>

        <div class="auth-form-area">
          <div class="auth-overline">{{ t('login.overline') }}</div>
          <h2 id="login-title">{{ t('login.welcome') }}</h2>
          <p class="auth-intro">{{ t('login.intro') }}</p>

          <q-form class="auth-form" @submit.prevent="submit">
            <label class="auth-label" for="login-email">{{ t('login.email') }}</label>
            <q-input
              id="login-email"
              v-model.trim="email"
              outlined
              :dark="isDark"
              type="email"
              autocomplete="username"
              :placeholder="t('login.emailPlaceholder')"
              class="auth-input"
              :rules="[
                (value) => !!value || t('login.emailRequired'),
                (value) =>
                  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value)) || t('login.emailInvalid'),
              ]"
              lazy-rules
            >
              <template #prepend><q-icon name="fa-regular fa-envelope" size="17px" /></template>
            </q-input>

            <div class="auth-password-row">
              <label class="auth-label" for="login-password">{{ t('login.password') }}</label>
              <span>{{ t('login.passwordHint') }}</span>
            </div>
            <q-input
              id="login-password"
              v-model="password"
              outlined
              :dark="isDark"
              :type="showPassword ? 'text' : 'password'"
              autocomplete="current-password"
              :placeholder="t('login.passwordPlaceholder')"
              class="auth-input"
              :rules="[(value) => !!value || t('login.passwordRequired')]"
              lazy-rules
            >
              <template #prepend><q-icon name="fa-solid fa-lock" size="16px" /></template>
              <template #append>
                <q-btn
                  flat
                  round
                  dense
                  :icon="showPassword ? 'fa-regular fa-eye-slash' : 'fa-regular fa-eye'"
                  :aria-label="showPassword ? t('login.hidePassword') : t('login.showPassword')"
                  @click="showPassword = !showPassword"
                />
              </template>
            </q-input>

            <q-btn
              unelevated
              type="submit"
              class="auth-submit"
              :label="t('login.submit')"
              icon-right="fa-solid fa-arrow-right"
              no-caps
            />
          </q-form>
          <q-btn
            flat
            no-caps
            class="auth-demo-link"
            :label="t('login.skip')"
            icon="fa-solid fa-bolt"
            @click="enterDemo"
          />
          <p class="auth-demo-note">
            <q-icon name="fa-solid fa-circle-info" /> {{ t('login.demoNote') }}
          </p>
        </div>

        <div class="auth-panel-footer">{{ t('login.footer') }}</div>
      </div>
    </section>
  </main>
</template>

<style scoped>
.auth-shell {
  min-height: 100vh;
  min-height: 100svh;
  display: grid;
  grid-template-columns: minmax(0, 56%) minmax(420px, 44%);
  background: var(--qa-login-panel);
  color: var(--qa-login-text);
}
.auth-hero {
  position: relative;
  overflow: hidden;
  background: radial-gradient(
    circle at 64% 18%,
    var(--qa-login-hero-light) 0,
    var(--qa-login-hero-mid) 35%,
    var(--qa-hero-start) 72%,
    var(--qa-login-hero-dark) 100%
  );
  color: #fff;
}
.auth-hero::before {
  content: '';
  position: absolute;
  width: 620px;
  height: 620px;
  border-radius: 50%;
  background: #9aa4ff24;
  filter: blur(70px);
  right: -210px;
  top: -210px;
}
.auth-hero::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(145deg, #ffffff12, transparent 42%, #050c5225);
  pointer-events: none;
}
.auth-hero-lines {
  position: absolute;
  inset: 4% -35% -22% -20%;
  opacity: 0.24;
  transform: rotate(-29deg);
  background: repeating-linear-gradient(
    90deg,
    transparent 0,
    transparent 85px,
    #a4b3ff 86px,
    #a4b3ff 87px,
    transparent 88px,
    transparent 145px
  );
  mask-image: linear-gradient(90deg, transparent, #000 18%, #000 75%, transparent);
}
.auth-hero-content {
  position: relative;
  z-index: 1;
  min-height: 100%;
  padding: clamp(55px, 9vh, 100px) clamp(48px, 9vw, 180px) 48px;
  display: flex;
  flex-direction: column;
}
.hero-symbol {
  font-size: 82px;
  line-height: 1;
  filter: drop-shadow(0 15px 30px #0a146244);
}
.hero-copy {
  margin: auto 0;
  max-width: 650px;
}
.hero-kicker {
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 2.6px;
  color: #c8d2ff;
  margin-bottom: 29px;
}
.hero-copy h1 {
  font-size: clamp(48px, 4.9vw, 78px);
  line-height: 1.13;
  letter-spacing: -3px;
  margin: 0;
  font-weight: 800;
}
.hero-wave {
  font-size: 0.7em;
  color: #c8cbff;
  margin-left: 12px;
}
.hero-copy p {
  max-width: 450px;
  font-size: clamp(17px, 1.4vw, 22px);
  line-height: 1.65;
  color: #d9dfff;
  margin: 28px 0 0;
}
.hero-footer {
  display: flex;
  gap: 20px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 1.8px;
  color: #b7c1ff;
}
.hero-footer span {
  font-weight: 400;
  letter-spacing: 0;
}
.auth-panel {
  background: #fff;
}
.auth-panel-inner {
  min-height: 100%;
  padding: clamp(40px, 7vh, 74px) clamp(40px, 6vw, 104px) 35px;
  display: flex;
  flex-direction: column;
}
.auth-brand {
  display: inline-flex;
  align-items: center;
  gap: 11px;
  align-self: flex-start;
  color: #16223b;
  text-decoration: none;
  font-size: 20px;
  font-weight: 800;
  letter-spacing: -0.5px;
}
.auth-brand-mark {
  width: 35px;
  height: 35px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  background: #344ee4;
  color: #fff;
  font-size: 17px;
}
.auth-form-area {
  width: 100%;
  max-width: 405px;
  margin: auto;
}
.auth-overline {
  color: #5268d6;
  font-size: 11px;
  font-weight: 800;
  letter-spacing: 2.1px;
}
.auth-form-area h2 {
  font-size: clamp(30px, 2.7vw, 40px);
  letter-spacing: -1.3px;
  margin: 10px 0 7px;
  line-height: 1.25;
}
.auth-intro {
  color: #8792a6;
  font-size: 14px;
  margin: 0 0 39px;
  line-height: 1.6;
}
.auth-form {
  display: flex;
  flex-direction: column;
}
.auth-label {
  display: block;
  font-size: 13px;
  font-weight: 700;
  color: #33415c;
  margin-bottom: 9px;
}
.auth-input {
  margin-bottom: 21px;
}
.auth-input :deep(.q-field__control) {
  height: 54px;
  border-radius: 9px;
  background: #f9faff;
}
.auth-input :deep(.q-field__prepend),
.auth-input :deep(.q-field__append) {
  color: #9aa6bd;
}
.auth-input :deep(.q-field__native) {
  color: #1d2941;
  font-size: 14px;
}
.auth-input :deep(.q-field__native::placeholder) {
  color: #a5b0c1;
}
.auth-input :deep(.q-field__bottom) {
  padding-left: 0;
}
.auth-password-row {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}
.auth-password-row span {
  font-size: 11px;
  color: #a1aabd;
}
.auth-submit {
  height: 54px;
  border-radius: 9px;
  background: #19233a !important;
  color: #fff !important;
  font-size: 14px;
  font-weight: 700;
  margin-top: 5px;
  box-shadow: 0 10px 22px #17243b20;
}
.auth-submit:hover {
  background: #2c3f6d !important;
}
.auth-demo-note {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #9aa5b7;
  font-size: 12px;
  margin: 21px 0 0;
  line-height: 1.5;
}
.auth-demo-note .q-icon {
  color: #5870d8;
}
.auth-panel-footer {
  font-size: 11px;
  color: #acb5c4;
  text-align: center;
  margin-top: 45px;
}
.auth-demo-link {
  width: 100%;
  margin-top: 10px;
  color: #425ed6;
  font-size: 13px;
  font-weight: 700;
}
.auth-demo-link:hover {
  background: #f0f3ff;
}
.auth-demo-note {
  justify-content: center;
  margin-top: 11px;
}
.auth-panel {
  background: var(--qa-login-panel);
}
.auth-brand-mark {
  background: var(--q-primary);
}
.auth-submit {
  background: var(--qa-login-action) !important;
}
.auth-panel-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}
.auth-header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--qa-login-text);
}
.theme-toggle {
  flex: 0 0 auto;
  width: 40px;
  height: 40px;
  background: var(--qa-login-toggle);
  color: var(--qa-login-toggle-icon);
}
.theme-toggle:hover {
  background: var(--qa-login-link-hover);
}
.auth-brand {
  color: var(--qa-login-text);
}
.auth-overline {
  color: var(--qa-login-link);
}
.auth-intro,
.auth-password-row span,
.auth-demo-note,
.auth-panel-footer {
  color: var(--qa-login-muted);
}
.auth-label {
  color: var(--qa-login-label);
}
.auth-input :deep(.q-field__control) {
  background: var(--qa-login-field);
}
.auth-input :deep(.q-field__native) {
  color: var(--qa-login-input);
}
.auth-input :deep(.q-field__native::placeholder) {
  color: var(--qa-login-placeholder);
}
.auth-input :deep(.q-field__prepend),
.auth-input :deep(.q-field__append) {
  color: var(--qa-login-muted);
}
.auth-submit:hover {
  background: var(--qa-login-action-hover) !important;
}
.auth-demo-link {
  color: var(--qa-login-link);
}
.auth-demo-link:hover {
  background: var(--qa-login-link-hover);
}
.auth-demo-note .q-icon {
  color: var(--qa-login-link);
}
@media (max-width: 1000px) {
  .auth-shell {
    grid-template-columns: minmax(0, 50%) minmax(390px, 50%);
  }
  .auth-hero-content {
    padding-left: 60px;
    padding-right: 50px;
  }
  .hero-copy h1 {
    font-size: 54px;
  }
  .auth-panel-inner {
    padding-left: 55px;
    padding-right: 55px;
  }
}
@media (max-width: 860px) {
  .auth-shell {
    display: flex;
    flex-direction: column;
  }
  .auth-hero {
    min-height: 220px;
  }
  .auth-hero-content {
    min-height: 220px;
    padding: 30px 32px;
    justify-content: space-between;
  }
  .hero-symbol {
    font-size: 33px;
  }
  .hero-copy {
    margin: 0;
  }
  .hero-kicker {
    font-size: 9px;
    margin: 0 0 8px;
  }
  .hero-copy h1 {
    font-size: 31px;
    letter-spacing: -1px;
  }
  .hero-copy h1 br {
    display: none;
  }
  .hero-copy p {
    font-size: 12px;
    margin: 6px 0 0;
  }
  .hero-footer {
    display: none;
  }
  .auth-panel {
    flex: 1;
  }
  .auth-panel-inner {
    padding: 27px 30px 30px;
    min-height: calc(100svh - 220px);
  }
  .auth-brand {
    font-size: 17px;
  }
  .auth-brand-mark {
    width: 30px;
    height: 30px;
    font-size: 14px;
  }
  .auth-form-area {
    max-width: 480px;
    margin: 44px auto 25px;
  }
  .auth-form-area h2 {
    font-size: 32px;
  }
  .auth-intro {
    margin-bottom: 28px;
  }
  .auth-panel-footer {
    margin-top: auto;
  }
}
@media (max-width: 430px) {
  .auth-hero {
    min-height: 190px;
  }
  .auth-hero-content {
    min-height: 190px;
    padding: 24px;
  }
  .hero-copy h1 {
    font-size: 27px;
  }
  .hero-copy p {
    font-size: 11px;
  }
  .auth-panel-inner {
    min-height: calc(100svh - 190px);
    padding: 25px 24px 26px;
  }
  .auth-panel-header {
    gap: 6px;
  }
  .auth-brand {
    font-size: 14px;
    gap: 6px;
  }
  .auth-header-actions {
    gap: 2px;
  }
  .auth-form-area {
    margin-top: 38px;
  }
  .auth-form-area h2 {
    font-size: 29px;
  }
}
</style>
