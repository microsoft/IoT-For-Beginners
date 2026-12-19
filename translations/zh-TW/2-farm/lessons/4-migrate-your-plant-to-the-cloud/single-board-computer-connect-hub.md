# 將 IoT 裝置連線至雲端 - 虛擬 IoT 硬體與 Raspberry Pi

在本課程的這個部分，您將把虛擬 IoT 裝置或 Raspberry Pi 連線至 IoT Hub，以傳送遙測資料並接收命令。

## 將裝置連線至 IoT Hub

下一步是將裝置連線至 IoT Hub。

### 工作 - 連線至 IoT Hub

1. 在 VS Code 中開啟 `soil-moisture-sensor` 資料夾。如果您使用的是虛擬 IoT 裝置，請確認終端機中的虛擬環境正在執行。

1. 安裝其他一些 Pip 套件：

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` 是用來與 IoT Hub 通訊的程式庫。

1. 在 `app.py` 檔案中現有匯入項目下方加入以下匯入項目：

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    這段程式碼會匯入用來與 IoT Hub 通訊的 SDK。

1. 移除 `import paho.mqtt.client as mqtt` 這一行，因為不再需要這個程式庫。移除所有 MQTT 程式碼，包括主題名稱，以及所有使用 `mqtt_client` 和 `handle_command`。保留 `while True:` 迴圈，只要刪除 `mqtt_client.publish` 這個迴圈中的那一行即可。

1. 在匯入陳述式下方加入以下程式碼：

    ```python
    connection_string = "<connection string>"
    ```

    將 `<connection string>` 替換為您在本課程稍早為裝置取得的連線字串。

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. 在這段程式碼下方加入以下內容，以建立可與 IoT Hub 通訊的裝置用戶端物件，並連線至 IoT Hub：

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. 執行這段程式碼。您會看到裝置已連線。

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## 傳送遙測資料

現在裝置已連線，您可以將遙測資料傳送至 IoT Hub，而不是 MQTT 中介者。

### 工作 - 傳送遙測資料

1. 在 `while True` 迴圈中、sleep 前加入以下程式碼：

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    這段程式碼會建立一則 IoT Hub `Message` 訊息，其中包含以 JSON 字串表示的土壤濕度讀數，接著將此訊息作為裝置到雲端訊息傳送至 IoT Hub。

## 處理命令

您的裝置需要處理伺服器程式碼傳來、用來控制繼電器的命令。此命令會以直接方法要求的形式傳送。

## 工作 - 處理直接方法要求

1. 在 `while True` 迴圈之前加入以下程式碼：

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    這會定義一個方法， `handle_method_request`，當 IoT Hub 呼叫直接方法時，就會呼叫此方法。每個直接方法都有名稱，而這段程式碼預期會有一個名為 `relay_on` 可開啟繼電器，而名為 `relay_off` 可關閉繼電器的方法。

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. 直接方法需要傳回回應，告知呼叫端程式碼已處理該方法。在 `handle_method_request` 函式結尾加入以下程式碼，以建立對要求的回應：

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    這段程式碼會傳送直接方法要求的回應，HTTP 狀態碼為 200，並將回應傳回 IoT Hub。

1. 在這個函式定義下方加入以下程式碼：

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    這段程式碼會讓 IoT Hub 用戶端在呼叫直接方法時呼叫 `handle_method_request` 函式。

> 💁 您可以在 [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) 或 [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) 資料夾中找到這段程式碼。

😀 您的土壤濕度感測器程式已連線至 IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->