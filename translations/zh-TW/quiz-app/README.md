# 測驗

以下是《 [IoT for Beginners](https://aka.ms/iot-beginners)》的課前與課後測驗。此應用程式使用 Vue 3、Vue Router 4 和 Vue I18n 11，並使用 Vite 進行開發與正式環境建置。

測驗題目打包自 `src/assets/translations`。編輯題目時請保留原有的 JSON 格式；題目文字會以純文字顯示，不會作為 HTML 或翻譯訊息運算式處理。

## 專案設定

請在 Node 22 系列中安裝 Node.js 22.12 或更新版本，或安裝 Node 24 或更新版本。請從 `quiz-app` 資料夾安裝鎖定檔中記錄的確切版本：

```sh
npm ci
```

啟動開發伺服器，然後開啟終端機中顯示的 localhost 網址：

```sh
npm run serve
```

開發伺服器會繫結至 `127.0.0.1`。請僅在本機使用：這不是正式環境伺服器，不應公開至網際網路。

## 建置與檢查

在 `dist`中建置正式環境的靜態檔案，然後使用 ESLint 檢查原始碼：

```sh
npm run build
npm run lint
```

若要在本機試用正式環境建置版本，請執行 `npm run preview`。開發和預覽指令都僅限本機使用。

瀏覽器回歸測試涵蓋所有四種支援的語言環境、測驗作答與完成、導覽，以及不支援的語言環境輸入。在上方建置測驗應用程式後，請從儲存庫根目錄執行以下指令，安裝測試相依套件與瀏覽器，然後執行測試：

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## 部署至 Azure

請部署 `quiz-app/dist`的內容，而非原始碼樹或開發伺服器。在 [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started)中連結你的分支，並使用以下建置設定：

| 設定 | 值 |
| --- | --- |
| 應用程式位置 | `quiz-app` |
| API 位置 | 留白 |
| 輸出位置 | `dist` |
| Node.js | 支援的版本 `package.json` |

讓 Azure 產生部署工作流程，並將部署權杖儲存為 GitHub Actions 密碼。切勿將權杖放入原始碼。

隨附的 `public/staticwebapp.config.json` 會將用戶端路由（例如 `/quiz/1` ）改寫為 `index.html`，因此重新整理測驗網址也能正常運作。其他靜態主機也需要相同的 history fallback。若要部署至子目錄，請在 `base` 中設定 Vite 的 `vite.config.mjs`選項；路由器會自動使用該基底路徑。

致謝：改編自 [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->