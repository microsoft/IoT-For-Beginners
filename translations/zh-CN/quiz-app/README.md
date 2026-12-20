# 测验

以下是 [面向初学者的物联网](https://aka.ms/iot-beginners)的课前和课后测验。该应用使用 Vue 3、Vue Router 4 和 Vue I18n 11，并使用 Vite 进行开发和生产构建。

测验题目打包在 `src/assets/translations`中。编辑题目时请保留现有 JSON 格式；题目文本会作为纯文本显示，而不是 HTML 或翻译消息表达式。

## 项目设置

请安装 Node 22 系列中 22.12 或更高版本的 Node.js，或 Node 24 或更高版本。在 `quiz-app` 目录中，安装锁文件中记录的确切版本：

```sh
npm ci
```

启动开发服务器，然后打开终端中显示的 localhost URL：

```sh
npm run serve
```

开发服务器绑定到 `127.0.0.1`。请仅在本地使用：它不是生产服务器，不应暴露到互联网。

## 构建与检查

在 `dist`中构建静态生产文件，然后使用 ESLint 检查源代码：

```sh
npm run build
npm run lint
```

若要在本地试用生产构建，请运行 `npm run preview`。开发和预览命令都仅限本地使用。

浏览器回归测试涵盖所有四种受支持的区域设置、测验答案与完成情况、导航，以及不受支持的区域设置输入。完成上述测验应用的构建后，请在仓库根目录运行以下命令，以安装测试依赖项和浏览器，然后运行测试：

```sh
npm ci
npx playwright install chromium
npm run test:quiz
```

## 部署到 Azure

部署 `quiz-app/dist`的内容，而不是源代码树或开发服务器。在 [Azure Static Web Apps](https://learn.microsoft.com/azure/static-web-apps/getting-started)中，连接你的 fork 并使用以下构建设置：

| 设置 | 值 |
| --- | --- |
| 应用位置 | `quiz-app` |
| API 位置 | 留空 |
| 输出位置 | `dist` |
| Node.js | 受支持的版本 `package.json` |

让 Azure 生成部署工作流，并将部署令牌保存为 GitHub Actions 密钥。切勿将令牌放入源代码中。

随附的 `public/staticwebapp.config.json` 会重写客户端路由，例如 `/quiz/1` 为 `index.html`，因此刷新测验 URL 后页面仍可正常显示。其他静态托管服务也需要相同的 history fallback。若要部署到子目录，请在 `base` 中设置 Vite 的 `vite.config.mjs`选项；路由器会自动使用该基础路径。

鸣谢：基于 [simple-quiz-vue](https://github.com/arpan45/simple-quiz-vue).

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->