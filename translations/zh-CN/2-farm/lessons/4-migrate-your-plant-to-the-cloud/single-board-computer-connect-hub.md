# 将 IoT 设备连接到云端 - 虚拟 IoT 硬件和 Raspberry Pi

在本课的这一部分，你将把虚拟 IoT 设备或 Raspberry Pi 连接到 IoT Hub，以发送遥测数据并接收命令。

## 将设备连接到 IoT Hub

下一步是将设备连接到 IoT Hub。

### 任务 - 连接到 IoT Hub

1. 打开 `soil-moisture-sensor` 文件夹（在 VS Code 中）。如果你使用的是虚拟 IoT 设备，请确保终端中的虚拟环境正在运行。

1. 安装一些额外的 Pip 包：

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` 是一个用于与 IoT Hub 通信的库。

1. 在 `app.py` 文件现有导入语句下方的顶部添加以下导入语句：

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    此代码导入用于与 IoT Hub 通信的 SDK。

1. 删除 `import paho.mqtt.client as mqtt` 行，因为不再需要此库。删除所有 MQTT 代码，包括主题名称，以及所有使用 `mqtt_client` 的代码和 `handle_command`。保留 `while True:` 循环，只需删除此循环中的 `mqtt_client.publish` 行。

1. 在导入语句下方添加以下代码：

    ```python
    connection_string = "<connection string>"
    ```

    将 `<connection string>` 替换为你在本课前面获取的设备连接字符串。

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. 在此代码下方添加以下内容，以创建可与 IoT Hub 通信的设备客户端对象并连接它：

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. 运行此代码。你会看到设备已连接。

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## 发送遥测数据

现在设备已连接，你可以将遥测数据发送到 IoT Hub，而不是 MQTT 代理。

### 任务 - 发送遥测数据

1. 在 `while True` 循环中、sleep 语句之前添加以下代码：

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    此代码会创建一个 IoT Hub `Message` ，其中包含以 JSON 字符串表示的土壤湿度读数，然后将其作为设备到云端的消息发送到 IoT Hub。

## 处理命令

设备需要处理服务器代码发送的命令，以控制继电器。此命令通过直接方法请求发送。

## 任务 - 处理直接方法请求

1. 在 `while True` 循环之前添加以下代码：

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    这定义了一个方法， `handle_method_request`；IoT Hub 调用直接方法时就会调用此方法。每个直接方法都有一个名称，此代码预期方法名为 `relay_on` 时打开继电器，而方法名为 `relay_off` 时关闭继电器。

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. 直接方法需要发送响应，以告知调用代码已处理该方法。在 `handle_method_request` 函数末尾添加以下代码，以创建对此请求的响应：

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    此代码会向直接方法请求发送响应，HTTP 状态代码为 200，并将响应发送回 IoT Hub。

1. 在此函数定义下方添加以下代码：

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    此代码会告知 IoT Hub 客户端，在调用直接方法时调用 `handle_method_request` 函数。

> 💁 你可以在 [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) 或 [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) 文件夹中找到此代码。

😀 土壤湿度传感器程序已连接到 IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免责声明**：
本文件由 AI 翻译服务 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻译完成。尽管我们力求准确，但请注意，自动翻译可能包含错误或不准确之处。原始语言版文件应视为权威来源。对于重要信息，建议使用专业人工翻译。我们对因使用本翻译而产生的任何误解或误释不承担责任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->