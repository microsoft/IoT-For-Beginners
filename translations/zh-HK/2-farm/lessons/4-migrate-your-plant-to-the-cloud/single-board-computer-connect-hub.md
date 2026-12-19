# 將 IoT 裝置連接至雲端 - 虛擬 IoT 硬件及 Raspberry Pi

在本課程的這部分，你會將虛擬 IoT 裝置或 Raspberry Pi 連接至 IoT Hub，以傳送遙測資料及接收命令。

## 將裝置連接至 IoT Hub

下一步是將裝置連接至 IoT Hub。

### 工作 - 連接至 IoT Hub

1. 在 VS Code 中開啟 `soil-moisture-sensor` 資料夾。如果你使用虛擬 IoT 裝置，請確保終端機中正在執行虛擬環境。

1. 安裝一些額外的 Pip 套件：

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` 是用來與 IoT Hub 通訊的程式庫。

1. 在 `app.py` 檔案頂部現有的匯入陳述式下方，加入以下匯入陳述式：

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    此程式碼會匯入用來與 IoT Hub 通訊的 SDK。

1. 移除 `import paho.mqtt.client as mqtt` 這一行，因為不再需要此程式庫。移除所有 MQTT 程式碼，包括主題名稱，以及所有使用 `mqtt_client` 和 `handle_command`的程式碼。保留 `while True:` 迴圈，只需刪除迴圈中的 `mqtt_client.publish` 這一行。

1. 在匯入陳述式下方加入以下程式碼：

    ```python
    connection_string = "<connection string>"
    ```

    將 `<connection string>` 替換為你在本課程較早前為裝置取得的連接字串。

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. 在此程式碼下方，加入以下內容以建立可與 IoT Hub 通訊的裝置用戶端物件，並連接它：

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. 執行此程式碼。你會看到裝置已連接。

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## 傳送遙測資料

裝置連接後，你便可以將遙測資料傳送至 IoT Hub，而非 MQTT 訊息代理程式。

### 工作 - 傳送遙測資料

1. 在 `while True` 迴圈內、sleep 之前加入以下程式碼：

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    此程式碼會建立一個 IoT Hub `Message` ，其中包含以 JSON 字串表示的土壤濕度讀數，然後將它作為裝置到雲端訊息傳送至 IoT Hub。

## 處理命令

裝置需要處理來自伺服器程式碼的命令，以控制繼電器。這會以直接方法要求的形式傳送。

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

    這會定義一個方法， `handle_method_request`，當 IoT Hub 呼叫直接方法時便會呼叫此方法。每個直接方法都有名稱，而此程式碼預期有一個名為 `relay_on` 的方法用來開啟繼電器，以及一個 `relay_off` 用來關閉繼電器的方法。

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. 直接方法需要回應，以通知呼叫程式碼已處理要求。在 `handle_method_request` 函式的結尾加入以下程式碼，以建立要求的回應：

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    此程式碼會以 HTTP 狀態碼 200 回應直接方法要求，並將回應傳回 IoT Hub。

1. 在此函式定義下方加入以下程式碼：

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    此程式碼會指示 IoT Hub 用戶端在呼叫直接方法時呼叫 `handle_method_request` 函式。

> 💁 你可以在 [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) 或 [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) 資料夾中找到此程式碼。

😀 土壤濕度感應器程式現已連接至 IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->