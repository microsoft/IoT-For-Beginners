# 透過網際網路控制夜燈－虛擬 IoT 硬體與 Raspberry Pi

在本課程的這個部分中，您將訂閱從 MQTT broker 傳送至 Raspberry Pi 或虛擬 IoT 裝置的命令。

## 訂閱命令

下一步是訂閱從 MQTT broker 傳送的命令並對其做出回應。

### 工作

訂閱命令。

1. 在 VS Code 中開啟夜燈專案。

1. 如果您使用虛擬 IoT 裝置，請確認終端機正在執行虛擬環境。如果您使用 Raspberry Pi，則不會使用虛擬環境。

1. 在以下定義之後新增下列程式碼： `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    這個 `server_command_topic` 是裝置將訂閱以接收 LED 命令的 MQTT 主題。

1. 在主迴圈上方、以下程式碼行之後新增下列程式碼： `mqtt_client.loop_start()` 行：

    ```python
    def handle_command(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['led_on']:
            led.on()
        else:
            led.off()
    
    mqtt_client.subscribe(server_command_topic)
    mqtt_client.on_message = handle_command
    ```

    這段程式碼定義了一個函式， `handle_command`，它會將訊息讀取為 JSON 文件，並尋找 `led_on` 屬性的值。如果它設為 `True` ，LED 就會亮起，否則會熄滅。

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. 按照執行作業前一部分程式碼的相同方式執行程式碼。如果您使用虛擬 IoT 裝置，請確認 CounterFit 應用程式正在執行，且光線感測器和 LED 已建立在正確的接腳上。

1. 調整實體或虛擬裝置偵測到的光線強度。接收到的訊息和傳送的命令會顯示在終端機中。LED 也會依據光線強度亮起或熄滅。

> 💁 您可以在 [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) 資料夾或 [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) 資料夾中找到這段程式碼。

😀 您已成功編寫裝置程式，使其能夠回應 MQTT broker 傳送的命令。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->