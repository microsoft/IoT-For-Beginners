# 使用基于 IoT Edge 的图像分类器对图像进行分类 - Wio Terminal

在本课的这一部分，你将使用运行在 IoT Edge 设备上的图像分类器。

## 使用 IoT Edge 分类器

可以将 IoT 设备重定向为使用 IoT Edge 图像分类器。图像分类器的 URL 为 `http://<IP address or name>/image`，将 `<IP address or name>` 替换为运行 IoT Edge 的计算机的 IP 地址或主机名。

### 任务 - 使用 IoT Edge 分类器

1. 打开 `fruit-quality-detector` 应用项目（如果尚未打开）。

1. 图像分类器作为 REST API 运行，使用的是 HTTP，而不是 HTTPS，因此调用时需要使用仅支持 HTTP 调用的 WiFi 客户端。这意味着不需要证书。删除 `CERTIFICATE` 文件中的 `config.h` 。

1. 需要将 `config.h` 文件中的预测 URL 更新为新的 URL。你也可以删除 `PREDICTION_KEY` ，因为不需要它。

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    将 `<URL>` 替换为分类器的 URL。

1. 在 `main.cpp`中，将 WiFi Client Secure 的导入指令改为导入标准 HTTP 版本：

    ```cpp
    #include <WiFiClient.h>
    ```

1. 将 `WiFiClient` 的声明改为 HTTP 版本：

    ```cpp
    WiFiClient client;
    ```

1. 选中用于在 WiFi 客户端上设置证书的那一行。删除 `client.setCACert(CERTIFICATE);` 文件中的 `connectWiFi` 函数。

1. 在 `classifyImage` 函数中，删除 `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` 这一行，它用于在标头中设置预测密钥。

1. 上传并运行代码。将摄像头对准一些水果，然后按 C 按钮。你将在串行监视器中看到输出：

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 你可以在 [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) 文件夹中找到此代码。

😀 你的水果品质分类器程序运行成功!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->