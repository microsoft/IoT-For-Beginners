# 添加手动中继控制

## 说明

无服务器代码可以由许多不同的事件触发，包括 HTTP 请求。你可以使用 HTTP 触发器为中继控制添加手动覆盖功能，让用户通过 Web 请求打开或关闭中继。

在本次作业中，你需要向 Functions App 添加两个 HTTP 触发器来打开和关闭中继，并运用本课程中学到的知识向设备发送命令。

一些提示：

* 你可以使用以下命令向现有的 Functions App 添加 HTTP 触发器：

    ```sh
    func new --name <trigger name> --template "HTTP trigger"
    ```

    将 `<trigger name>` 替换为你的 HTTP 触发器名称。可以使用类似 `relay_on` 和 `relay_off`

* HTTP 触发器可以设置访问控制。默认情况下，运行触发器时必须在 URL 中传入特定于函数的 API 密钥。对于本次作业，你可以移除此限制，让任何人都能运行该函数。为此，请将 HTTP 触发器的 `authLevel` 设置在 `function.json` 文件中更新为以下内容：

    ```json
    "authLevel": "anonymous"
    ```

    > 💁 你可以在 [函数访问密钥文档](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn#authorization-keys).

* HTTP 触发器默认支持 GET 和 POST 请求。这意味着你可以通过 Web 浏览器调用它们，因为 Web 浏览器会发送 GET 请求。

    在本地运行 Functions App 时，你会看到触发器的 URL：

    ```output
    Functions:

        relay_off: [GET,POST] http://localhost:7071/api/relay_off

        relay_on: [GET,POST] http://localhost:7071/api/relay_on

        iot-hub-trigger: eventHubTrigger
    ```

    将 URL 粘贴到浏览器中并按下 `return`，或者 `Ctrl+click` (`Cmd+click` 在 macOS 上) 单击 VS Code 终端窗口中的链接，即可在默认浏览器中打开它。这样就会运行触发器。

    > 💁 Notice that the URL has `/api` in it - HTTP triggers are by default in the `api` subdomain.

* 部署 Functions App 后，HTTP 触发器的 URL 将为：

    `https://<functions app name>.azurewebsites.net/api/<trigger name>`

    其中 `<functions app name>` 是你的 Functions App 的名称，而 `<trigger name>` 是触发器的名称。

## 评分标准

| 标准 | 优秀 | 合格 | 有待改进 |
| -------- | --------- | -------- | ----------------- |
| 创建 HTTP 触发器 | 创建了 2 个用于打开和关闭中继的触发器，且名称恰当 | 创建了一个名称恰当的触发器 | 未能创建任何触发器 |
| 通过 HTTP 触发器控制中继 | 成功将两个触发器连接到 IoT Hub，并正确控制中继 | 成功将一个触发器连接到 IoT Hub，并正确控制中继 | 未能将触发器连接到 IoT Hub |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->