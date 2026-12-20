# Hatchlane Admin

以 Vue 3、Vite、Quasar 與 Font Awesome v7 建立的管理後台起點。參考 Fantastic-admin 將常見後台工作寫成 AI 可遵循的專案規則。

## 啟動

```sh
npm install
npm run dev
```

`npm run build` 會執行型別檢查與正式建置。

提交 PR 前執行 `npm run format` 格式化程式碼，再執行 `npm run format:check`、`npm run lint`、`npm test` 與 `npm run build`。GitHub Actions 會在發往 `main` 的 PR 及 `main` 更新時執行相同的檢查；CI 只檢查格式，不會自動改寫程式碼。

## 快速生成新模組

把需求交給 AI 編碼助手，並指定使用 [`$quasar-admin-crud`](.agents/skills/quasar-admin-crud/SKILL.md)。請至少提供：模組名稱、路由、欄位型別、必填規則、搜尋／篩選條件及資料來源。Skill 內有可直接複製的訂單管理提示詞；[AGENTS.md](AGENTS.md) 保留整個專案的共通規則。

商品管理是完整範例：`src/views/products/ProductList.vue` 處理列表和表單，`src/views/products/productRepository.ts` 處理資料。範例資料保存在瀏覽器 localStorage；接上後端時替換資料層即可。路由在 `src/router/index.ts`，選單在 `src/config/navigation.ts`。選單可用 `children` 巢狀建立多層分類，當前頁的上層分類會自動展開；`src/components/AdminBreadcrumbs.vue` 會依選單層級顯示麵包屑。

圖示已設定為 Font Awesome v7，包含 Quasar 元件內部圖示與應用程式圖示。

## 多國語言

登入頁與後台右上角可切換繁體中文、English；選擇儲存在 localStorage。介面翻譯與語系設定在 `src/i18n/index.ts`，Quasar 元件內建文字也會同步切換。新增模組時，頁面、表單訊息、選單與路由標題都要補齊兩種語言。商品名稱等範例資料屬於資料內容，不會自動翻譯。

## 主題客製化

主題變數集中在 `src/theme.css`。要調整品牌色、側欄、登入頁或明暗模式，可讓 AI 使用 [`$quasar-admin-theme`](.agents/skills/quasar-admin-theme/SKILL.md)。登入頁和後台頂欄可切換整站明暗模式；偏好儲存在本機，跨頁面保持一致。

## 登入頁

首頁 `/` 是 RWD 登入展示頁，`/login` 也是相同畫面。可輸入任意有效 Email 和密碼按「進入 DEMO 後台」，或按「免填資料，直接體驗」前往 `/dashboard`。商品範例位於 `/products`。這是展示流程：沒有登入 API、Session 或路由保護，帳密不會送出或儲存。正式接入驗證服務時需替換展示流程並保護管理路由。

## 授權 / License

**繁體中文：** Hatchlane Admin 專案原始碼採用 [MIT 授權](LICENSE)。您可以使用、複製、修改與散布本專案，包括商業用途；散布時須保留原有的著作權聲明與授權條款。本軟體依現狀提供，不附帶任何保證。第三方套件與素材仍適用各自的授權條款。

**English:** Hatchlane Admin's original source code is licensed under the [MIT License](LICENSE). You may use, copy, modify, and distribute it, including for commercial purposes, provided that you retain the copyright and license notices. The software is provided as is, without warranty. Third-party packages and assets remain subject to their own licenses.
