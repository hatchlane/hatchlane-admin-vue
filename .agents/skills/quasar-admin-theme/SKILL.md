---
name: quasar-admin-theme
description: 客製化 Hatchlane Admin 專案的主題配色、登入頁、側欄、表面與明暗模式。使用者要求品牌色、深色主題或整體視覺風格調整時使用。
---

# Hatchlane Admin Theme

此 Skill 用於調整本專案現有介面的整體主題。先讀 `AGENTS.md`、`src/theme.css`、`src/style.css` 和 `src/views/LoginView.vue`，確認目前的變數與元件。若需求只指定單一頁面的局部樣式，限縮到該頁；不要順便修改其他頁面或新增主題切換器。

## 主題來源

- `src/theme.css` 是明暗兩套調色盤。`--q-primary`、`--q-secondary`、`--q-accent`、`--q-dark` 供 Quasar 元件使用；`--qa-*` 供後台頁面、側欄、卡片和登入頁使用。改品牌色時，同時檢查這兩組變數是否一致。
- `src/theme.ts` 管理整站明暗偏好；`src/main.ts` 同步 Quasar Dark plugin 與根節點的 `data-theme`。登入頁和後台頂欄都使用同一個狀態。
- `src/style.css` 處理後台版型與細節；`src/views/LoginView.vue` 的 scoped CSS 處理登入頁。新色彩若會在多處重用，先加入語意明確的 token，再在元件引用；單一裝飾細節可以留在元件內。
- 保留 Font Awesome v7 圖示規則與現有 RWD 行為。不要以任意全域覆寫 Quasar 元件，導致表單、對話框或狀態色失去辨識度。

## 客製化流程

1. 從需求確認目標配色、範圍，以及是否要讓使用者在執行時切換。未要求切換時只修改預設主題；要求切換時才新增持久化狀態和切換入口。
2. 調整 token，檢查登入頁、總覽、CRUD 列表、側欄選取狀態和 Quasar 按鈕。維持文字、焦點、表單錯誤與狀態標籤的可讀對比。
3. 調整深色模式時，使用 `src/theme.css` 的 `:root[data-theme='dark']` 管理共用 token；若只需局部配色，則在該頁引用 token。檢查 Quasar 元件的自動 dark 狀態、傳送到 `body` 的選單／對話框，以及自訂卡片與表格配色。
4. 執行 `npm run build` 與 `npx eslint .`。完成時說明改了哪些 token、影響哪些頁面，以及是否提供執行時切換。

## 切換注意事項

- 登入頁與後台頂欄共用 `src/theme.ts`，偏好以 `quasar-admin-theme` 存在 localStorage；舊版 `quasar-admin-login-theme` 僅用於讀取既有偏好。只儲存 `light` 或 `dark`，不要儲存帳號、密碼或假登入狀態；localStorage 不可用時仍須能在當前頁切換。
- 切換鈕需有可辨識的 `aria-label` 與狀態，鍵盤可操作。檢查窄螢幕版、輸入欄位、placeholder、驗證錯誤、焦點、連結與主要按鈕在兩種模式下都可讀。
- 同時檢查總覽卡片、商品表格、篩選器、建立／編輯表單、刪除確認框與選單的文字和背景對比；切換後再跨路由確認偏好一致。
- 登入頁目前是 DEMO；主題切換不代表已驗證身分，也不應改變 `/dashboard`、`/products` 的可達性或登入流程。

## 範例需求

> 使用 `$quasar-admin-theme` 把主色改成墨綠，側欄維持深色但不要藍調，登入頁漸層跟著調整；不需要執行時切換。
