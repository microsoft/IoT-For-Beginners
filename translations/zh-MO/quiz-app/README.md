# 測驗

這些是「講座前」和「講座後」的測驗，供 [IoT for Beginners](https://aka.ms/iot-beginners)使用。此應用程式使用 Vue 3、Vue Router 4 和 Vue I18n 11，並以 Vite 進行開發及正式版建置。

測驗題目整合自 `src/assets/translations`。編輯題目時，請保留現有的 JSON 格式；題目文字會以純文字顯示，不會作為 HTML 或翻譯訊息運算式處理。

## 專案設定

請在 Node 22 系列中安裝 Node.js 22.12 或更新版本，或安裝 Node 24 或更新版本。請在 `quiz-app` 資料夾中，安裝鎖定檔記錄的指定版本：

```sh
npm ci
```

啟動開發伺服器，然後開啟終端機中顯示的 localhost 網址：

```sh
npm run serve
```

開發伺服器會綁定至 `127.0.0.1`。請只在本機使用：這並非正式版伺服器，不應公開連線至互聯網。

## 建置與檢查

在 `dist`中建置靜態正式版檔案，然後使用 ESLint 檢查原始碼：

```sh
npm run build
npm run lint
```

如要在本機試用正式版建置，請執行 `npm run preview`。開發及預覽指令都只限本機使用。

瀏覽器回歸測試涵蓋全部四種支援的語言環境、測驗答案及完成狀態、導覽，以及不支援的語言環境輸入。完成上述測驗應用程式的建置後，請在儲存庫根目錄執行以下指令，安裝測試相依項目和瀏覽器，然後執行測試：

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## 部署至 Azure

部署 `quiz-app/dist`的內容，而非原始碼樹或開發伺服器。在 [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started)中連接你的分支複本，並使用以下建置設定：

| 設定 | 值 |
| --- | --- |
| 應用程式位置 | `quiz-app` |
| API 位置 | 留空 |
| 輸出位置 | `dist` |
| Node.js | 受 `package.json` |

支援的版本

讓 Azure 產生部署工作流程，並將部署權杖儲存為 GitHub Actions 密碼。切勿將權杖放入原始碼。 `public/staticwebapp.config.json` 隨附的 `/quiz/1` 會將用戶端路由（例如 `index.html`）重寫至 `base` ，因此重新整理測驗網址時仍可正常運作。其他靜態網站代管服務也需要相同的 history fallback。如要部署至子目錄，請在 `vite.config.mjs`中設定 Vite 的選項；路由器會自動使用該基底路徑。

鳴謝：改編自 [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->