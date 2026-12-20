---
name: quasar-admin-crud
description: 在 Hatchlane Admin 專案建立或修改管理後台 CRUD 模組，包含列表、表單、資料層、路由、多層選單與麵包屑。適用於商品、訂單、使用者等資料管理頁面。
---

# Hatchlane Admin CRUD

此 Skill 用於本專案的管理模組開發。先讀取 `AGENTS.md`，並查看現有的 `src/views/products/`、`src/router/index.ts`、`src/config/navigation.ts`，沿用實際程式結構與視覺樣式。若使用者只要求規劃，先交付具體規格，不自行建立頁面。

## 需求轉換

從使用者需求取得模組名稱與路徑、欄位與型別、必填和驗證、列表欄位、搜尋與篩選、表單呈現方式、資料來源。未指明的細節可採合理預設，完成時標明；會影響資料正確性或後端契約的缺口則先確認。若有 API 文件，依其端點、分頁、錯誤與欄位格式實作，不猜測未提供的契約。

## 建立模組

- 在 `src/views/<module>/` 放列表頁、表單及資料層。可依複雜度拆元件，避免每個模組複製整個頁面。列表提供需求指定的搜尋、篩選、分頁與操作；新增、編輯、刪除提供驗證、確認或結果回饋。
- API 資料與本機範例資料使用相同的頁面介面。有 API 時接實際 API；沒有 API 時用 localStorage 建立可操作的示範資料，明確標示為本機範例。不要把畫面上的權限控制當作後端授權。
- 在 `src/router/index.ts` 設定路由與 `meta.titleKey`；在 `src/config/navigation.ts` 加入選單及 `labelKey`、`captionKey`。分類節點使用 `children`，可繼續巢狀；可導頁的葉節點使用 `to`。保持路徑、標題和目前頁的選取狀態一致。
- 所有新增的介面文案、表單驗證訊息和操作回饋，必須同時加入 `src/i18n/index.ts` 的 `zh-TW` 與 `en-US`。以 `useI18n()` 讀取翻譯；不要在元件中直接寫單一語言的介面文案。表格欄位與篩選選項需隨語言切換重新計算。業務資料由 API 或使用者提供，不當成介面文案翻譯。
- Vue I18n 對 `@` 等字元有特殊語法；Email 範例等訊息要用 literal interpolation（如 `name{'@'}company.com`），並在兩種語言下實際呼叫 `t()` 檢查執行時編譯。
- 每個 CRUD 列表頁在標題上方放 `src/components/AdminBreadcrumbs.vue`。麵包屑由選單樹導出，顯示「總覽 / 上層分類 / 目前頁」；上層可導頁的節點可點擊，目前頁不可點擊。若建立選單以外的詳情頁，須讓麵包屑仍能辨識上層路徑與目前頁名稱。
- 所有新圖示使用 Font Awesome v7 的 Quasar 名稱，例如 `fa-solid fa-receipt`。沿用深色 sidebar 與 `src/theme.css` 的明暗內容頁樣式；表格、表單和對話框需在兩種模式下可讀，並檢查窄螢幕可用性。
- 更新 README 中新模組的使用方式與資料來源。執行 `npm run build` 和 `npx eslint .`，修正相關錯誤後回報結果。

## 可直接使用的需求

> 建立「訂單管理」模組，路徑 `/orders`，放在「營運管理」分類。欄位有訂單編號（必填且唯一）、客戶姓名（必填）、金額（非負數）、狀態（待處理／完成／取消）、建立日期。列表可依編號與姓名搜尋、依狀態篩選；新增與編輯用彈窗。先用本機範例資料。選單圖示用 `fa-solid fa-receipt`。
