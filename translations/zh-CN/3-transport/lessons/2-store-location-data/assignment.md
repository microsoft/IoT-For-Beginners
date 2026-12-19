# 调查函数绑定

## 说明

函数绑定允许你的代码通过从 `main` 函数中返回它们来将 blob 保存到 blob 存储中。Azure Storage 帐户、集合及其他详细信息在 `function.json` 文件中配置。

在使用 Azure 或其他 Microsoft 技术时，获取信息的最佳来源是 [docs.com 上的 Microsoft 文档](https://docs.microsoft.com/?WT.mc_id=academic-17441-jabenn)。在本作业中，你需要阅读 Azure Functions 绑定文档，了解如何设置输出绑定。

以下是一些入门时可以查看的页面：

* [Azure Functions 触发器和绑定概念](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python)
* [Azure Functions 的 Azure Blob 存储绑定概述](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob?WT.mc_id=academic-17441-jabenn)
* [Azure Functions 的 Azure Blob 存储输出绑定](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob-output?WT.mc_id=academic-17441-jabenn&tabs=python)

## 评分标准

| 评估标准 | 优秀 | 合格 | 需要改进 |
| -------- | --------- | -------- | ----------------- |
| 配置 Blob 存储输出绑定 | 能够配置输出绑定并返回 blob，且成功将其存储在 blob 存储中 | 能够配置输出绑定，或返回 blob，但未能成功将其存储在 blob 存储中 |  无法配置输出绑定 |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->