# 測驗

以下是 [IoT for Beginners](https://aka.ms/iot-beginners)的課前及課後測驗。此應用程式使用 Vue 3、Vue Router 4 和 Vue I18n 11，並以 Vite 進行開發及正式環境建置。

測驗題目打包自 `src/assets/translations`。編輯題目時，請保留原有的 JSON 格式；題目文字會以純文字顯示，不會當作 HTML 或翻譯訊息運算式處理。

## 專案設定

請安裝 Node.js 22.12 或更新的 Node 22 系列版本，或 Node 24 或更新版本。請在 `quiz-app` 資料夾中安裝鎖定檔記錄的確切版本：

```sh
npm ci
```

啟動開發伺服器，然後開啟終端機中顯示的 localhost URL：

```sh
npm run serve
```

開發伺服器會繫結至 `127.0.0.1`。請只在本機使用：這不是正式環境伺服器，不應向互聯網公開。

## 建置及檢查

在 `dist`中建置靜態正式環境檔案，然後使用 ESLint 檢查原始碼：

```sh
npm run build
npm run lint
```

如要在本機試用正式環境建置版本，請執行 `npm run preview`。開發和預覽指令都只供本機使用。

瀏覽器迴歸測試涵蓋全部四種支援的語系、測驗答案及完成狀態、導覽，以及不支援的語系輸入。完成上述測驗應用程式的建置後，請在儲存庫根目錄執行以下指令，以安裝測試依賴項和瀏覽器，然後執行測試：

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## 部署至 Azure

請部署 `quiz-app/dist`的內容，而非原始碼樹或開發伺服器。在 [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started)中，連接你的 fork，並使用以下建置設定：

| 設定 | 值 |
| --- | --- |
| 應用程式位置 | `quiz-app` |
| API 位置 | 留空 |
| 輸出位置 | `dist` |
| Node.js | 適用於 `package.json` |

讓 Azure 產生部署工作流程，並將部署權杖儲存為 GitHub Actions 密碼。切勿將權杖放入原始碼。

隨附的 `public/staticwebapp.config.json` 會重寫用戶端路由，例如 `/quiz/1` 改寫為 `index.html`，因此重新整理測驗 URL 也能正常運作。其他靜態託管服務亦需要相同的 history fallback。如要部署至子目錄，請在 Vite 的 `base` 選項中設定 `vite.config.mjs`；路由器會自動使用該基底路徑。

鳴謝：本專案以 [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->