# Hatchlane Admin 開發規則

本專案是 Vue 3 + Vite + Quasar 2 管理後台。所有新功能使用 TypeScript、Vue SFC 與 Quasar 元件。圖示統一使用 Font Awesome v7，格式例如 `fa-solid fa-box`，不要使用 Material Icons 名稱。

介面支援繁體中文與英文。新增或修改可見文案時，更新 `src/i18n/index.ts` 的兩種語系；路由使用 `meta.titleKey`，選單使用 `labelKey` 和 `captionKey`。使用者產生的資料內容無須翻譯。
Vue I18n 訊息中的 `@`、`{`、`}` 等保留字要使用 literal interpolation，例如 `name{'@'}company.com`，避免執行時編譯錯誤。

建立或修改 CRUD 管理模組時使用 `.agents/skills/quasar-admin-crud/SKILL.md`。選單支援 `children` 多層分類，依照目前路由自動展開；列表頁用 `AdminBreadcrumbs.vue` 顯示階層。延續現有深色 sidebar 與內容頁樣式。

調整整體配色、明暗模式或登入頁視覺時使用 `.agents/skills/quasar-admin-theme/SKILL.md`。主題變數集中在 `src/theme.css`。
