# 使用 Twilio 发送通知

## 说明

到目前为止，你的代码只是记录了到地理围栏的距离。在本次作业中，当 GPS 坐标位于地理围栏内时，你需要添加通知，可以是短信或电子邮件。

Azure Functions 提供了许多绑定选项，包括绑定到 Twilio 等第三方服务。Twilio 是一个通信平台。

* 注册免费账户，访问 [Twilio.com](https://www.twilio.com)
* 阅读有关将 Azure Functions 绑定到 Twilio SMS 的文档，参见 [Microsoft 文档中的 Azure Functions Twilio 绑定页面](https://docs.microsoft.com/azure/azure-functions/functions-bindings-twilio?WT.mc_id=academic-17441-jabenn&tabs=python).
* 阅读有关将 Azure Functions 绑定到 Twilio SendGrid 以发送电子邮件的文档，参见 [Microsoft 文档中的 Azure Functions SendGrid 绑定页面](https://docs.microsoft.com/azure/azure-functions/functions-bindings-sendgrid?WT.mc_id=academic-17441-jabenn&tabs=python).
* 在 Functions 应用中添加绑定，以便在 GPS 坐标位于地理围栏内或外时收到通知——不能两种情况都通知。

## 评分标准

| 标准 | 优秀 | 合格 | 需要改进 |
| -------- | --------- | -------- | ----------------- |
| 配置 Functions 绑定并接收电子邮件或短信 | 能够配置 Functions 绑定，并在 GPS 坐标位于地理围栏内或外时接收电子邮件或短信，但不能两种情况都接收 | 能够配置绑定，但无法发送电子邮件或短信；或者只有在 GPS 坐标同时位于地理围栏内和外时才能发送 | 无法配置绑定并发送电子邮件或短信 |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->