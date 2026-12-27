# in-nps-ppf 接手紀錄

## 專案定位與地區標記
- **產品名稱**：IN PPF vs NPS Tax Calc（印度 PPF vs NPS 退休節稅比較）
- **Slug / 預期 Repo**：`in-nps-ppf` / `peterkuo/in-nps-ppf`
- **地區分類**：**(A) 類硬法規／硬格式地區限定 App**，ISO 3166-1 alpha-2 地區代碼：**`IN`**（India，公開清單 `webApps` 標記 `data-region="IN"`）。
- **語系政策**：產品內文 UI 支援 `hi`（印地文）＋ `en`（英文），其餘首選語系依規範自動回退 `en`；`tools/directory-names.json` 已填齊全部 18 語系簡短名稱並標示印度（IN）。
- **目前版本**：`v001 · Beta`（`version.js` 為 `v001`，頁首純文字低調顯示 `v001 · Beta by TaiOne`）。

## 預覽編號與離線單檔
- 已執行 `node tools/icons.mjs` 產生 `icons/app-180.png`、`192.png`、`512.png`。
- 已執行 `node tools/prepare-preview.mjs` 確認 `v001` 並產出零 CDN 單檔 `offline.html`。
- `offline.html` 與 `index.html` 皆嚴格遵守雙導流規則：`#share` 位於主頁結果區（依 R053），`#moreApps`（`https://peterkuo.github.io/webApps/`）與 `#feedback`（`https://peterkuo.github.io/webApps/feedback/`）僅位於「？」彈窗底部並列入 `tools/verify.mjs` 與 `tools/history.mjs` 精確白名單。

## 本機預覽、測試與發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
共用庫品質閘門：
```sh
node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs in-nps-ppf --strict
node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs in-nps-ppf
```

## GitHub 儲存庫、Pages 與公開目錄狀態
- **本機 Git 狀態**：已初始化獨立 Git（分支 `main`）並完成本機 `v001` 提交；**尚未建立 GitHub 遠端倉、未推送、未啟用 Pages**。
- **待辦交接**：**待 GH 發布員統一建倉（`peterkuo/in-nps-ppf`）、推送 `main`、啟用 GitHub Pages（`main` `/` 根目錄）並投遞 `directory-queue`（標註 `data-region="IN"`、`Beta` 標籤）**。
- **Pages 預期正式網址**：`https://peterkuo.github.io/in-nps-ppf/`
- **Local 測試清單**：已透過 `catalog.mjs --add in-nps-ppf "IN PPF vs NPS Tax Calc"` 登記。

## 已測項目與結果
- `node tools/icons.mjs`：PASS（產出 180 / 192 / 512 PNG 圖示）
- `node tools/prepare-preview.mjs`：PASS（`v001`，同步建置 `offline.html`）
- `node --test tools/verify.mjs`：19/19 PASS（含 `calc.js` PPF 15 年 EEE 7.1% ₹1.5L 上限與 NPS 80CCD(1B) ₹50k／新制雇主 80CCD(2) 14%／60-40 領取比例驗證、`hi`+`en` 語系回退、18 語 `directory-names.json`、雙導流與離線白名單、SW 一致性與零孤兒控件）
- `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs in-nps-ppf --strict`：PASS（0 error(s), 0 warn(s)）
- `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs in-nps-ppf`（併發閘門保護下執行）：PASS（5/5 gates：桌面與手機橫直向零溢位、可見按鈕實點與 Hit-Test、損毀 `localStorage` 容錯重載、`file://offline.html` 互動檢查）

## 免責與法規常數依據
- 主畫面結果區與「？」說明頁均明示「僅供本機試算參考，非正式法律／稅務／財務意見」。
- 法規依據（India FY 2025–2026 / AY 2026–27）：PPF 15 年閉鎖期（可 5 年期展延）、7.1% 年利率、₹1,50,000 年度上限、EEE 免稅（僅 Old Regime 享 80C 扣抵）；NPS Tier-I 享 Old Regime 80CCD(1B) ₹50,000 額外扣抵、New Regime 雇主 80CCD(2) 最高 Basic+DA 之 14% 扣抵（Old Regime 民營 10%）、到期依 Sec 10(12A) 60% 一次領免稅＋40% 強制購買年金（年金給付依退休稅級課稅）。

## 已知限制與下一步
- 本試算以年度期初複利、標準邊際稅級（含 4% Cess 可切換）與預設 6.0% 年金殖利率為基準，不含個人 HRA/LTA 等薪資細項與退休後各年度年金所得稅扣除。
- 待 GH 發布員單線建倉與上線；未來由 `Beta` 轉正式版前須補跑 5 角色黑盒假人驗貨（Persona QA）並評估擴充全 18 語系 UI。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-27T02:46:31.358Z
- **GitHub 儲存庫**：https://github.com/peterkuo/in-nps-ppf（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/in-nps-ppf/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs in-nps-ppf --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。
