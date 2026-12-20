# 在设备代码中使用 X.509 证书 - 虚拟 IoT 硬件和 Raspberry Pi

在本课的这一部分，你将使用 X.509 证书将虚拟 IoT 设备或 Raspberry Pi 连接到 IoT Hub。

## 将设备连接到 IoT Hub

下一步是使用 X.509 证书将设备连接到 IoT Hub。

### 任务 - 连接到 IoT Hub

1. 将密钥和证书文件复制到包含 IoT 设备代码的文件夹中。如果你通过 VS Code Remote SSH 使用 Raspberry Pi，并且在 PC 或 Mac 上创建了密钥，可以将文件拖放到 VS Code 的资源管理器中进行复制。

1. 打开 `app.py` 文件

1. 要使用 X.509 证书进行连接，你需要 IoT Hub 的主机名和 X.509 证书。首先，在创建设备客户端之前添加以下代码，以创建一个包含主机名的变量：

    ```python
    host_name = "<host_name>"
    ```

    将 `<host_name>` 替换为 IoT Hub 的主机名。你可以在 `HostName` 部分中找到它，该部分位于 `connection_string`。它就是 IoT Hub 的名称，以 `.azure-devices.net`

1. 在此下方，声明一个包含设备 ID 的变量：

    ```python
    device_id = "soil-moisture-sensor-x509"
    ```

1. 你需要一个 `X509` 类的实例，其中包含 X.509 文件。将 `X509` 添加到从 `azure.iot.device` 模块导入的类列表中：

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse, X509
    ```

1. 创建一个 `X509` 类实例，使用你的证书和密钥文件，在 `host_name` 声明下方添加以下代码：

    ```python
    x509 = X509("./soil-moisture-sensor-x509-cert.pem", "./soil-moisture-sensor-x509-key.pem")
    ```

    这将创建 `X509` 类，并使用 `soil-moisture-sensor-x509-cert.pem` 和 `soil-moisture-sensor-x509-key.pem` 之前创建的文件。

1. 将创建 `device_client` 所用连接字符串的那行代码替换为以下代码：

    ```python
    device_client = IoTHubDeviceClient.create_from_x509_certificate(x509, host_name, device_id)
    ```

    这将使用 X.509 证书而不是连接字符串进行连接。
    
1. 删除包含 `connection_string` 变量的那一行。

1. 运行代码。监视发送到 IoT Hub 的消息，并像之前一样发送直接方法请求。你会看到设备连接并发送土壤湿度读数，同时接收直接方法请求。

> 你可以在 [代码/pi](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/pi) 或 [代码/virtual-device](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/virtual-device) 文件夹中找到此代码。

😀 你的土壤湿度传感器程序已使用 X.509 证书连接到 IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->