# 在边缘设备上运行其他服务

## 说明

不仅图像分类器可以在边缘设备上运行，任何可以打包到容器中的内容都可以部署到 IoT Edge 设备上。作为 Azure Functions 运行的无服务器代码（例如你在前几课中创建的触发器）可以在容器中运行，因此也可以在 IoT Edge 上运行。

选择前面任意一课，并尝试在 IoT Edge 容器中运行 Azure Functions 应用。你可以在 [教程：将 Azure Functions 部署为 IoT Edge 模块（Microsoft 文档）](https://docs.microsoft.com/azure/iot-edge/tutorial-deploy-function?WT.mc_id=academic-17441-jabenn&view=iotedge-2020-11).

## 评分标准

| 评估标准 | 优秀 | 合格 | 有待改进 |
| -------- | --------- | -------- | ----------------- |
| 将 Azure Functions 应用部署到 IoT Edge | 能够将 Azure Functions 应用部署到 IoT Edge，并将其与 IoT 设备配合使用，以根据 IoT 数据触发触发器 | 能够将 Functions 应用部署到 IoT Edge，但无法触发触发器 | 无法将 Functions 应用部署到 IoT Edge |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->