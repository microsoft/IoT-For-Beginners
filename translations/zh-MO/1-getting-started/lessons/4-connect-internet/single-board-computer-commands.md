# 透過互聯網控制夜燈－虛擬 IoT 硬件及 Raspberry Pi

在本課程的這部分，你將訂閱從 MQTT broker 傳送至 Raspberry Pi 或虛擬 IoT 裝置的指令。

## 訂閱指令

下一步是訂閱從 MQTT broker 傳送的指令，並對其作出回應。

### 任務

訂閱指令。

1. 在 VS Code 中開啟夜燈專案。

1. 如果你使用虛擬 IoT 裝置，請確保終端機正在執行虛擬環境。如果你使用 Raspberry Pi，則不會使用虛擬環境。

1. 在以下項目的定義之後加入以下程式碼 `client_telemetry_topic`:

    ```python
    server_command_topic = id + '/commands'
    ```

    這個 `server_command_topic` 是裝置將會訂閱以接收 LED 指令的 MQTT 主題。

1. 在主迴圈正上方、 `mqtt_client.loop_start()` 行之後加入以下程式碼：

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

    此程式碼定義一個函式， `handle_command`，它會將訊息讀取為 JSON 文件，並查找 `led_on` 屬性。如果其值設定為 `True` LED 便會亮起，否則便會熄滅。

    The MQTT client subscribes on the topic that the server will send messages on and sets the `handle_command` function to be called when a message is received.

    > 💁 The `on_message` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `message` object passed to the handler function.

1. 按照執行上一部分作業程式碼的相同方式執行程式碼。如果你使用虛擬 IoT 裝置，請確保 CounterFit app 正在執行，而且光線感應器和 LED 已建立在正確的接腳上。

1. 調整實體或虛擬裝置偵測到的光線強度。接收到的訊息和傳送的指令會顯示在終端機中。LED 亦會根據光線強度亮起或熄滅。

> 💁 你可以在 [code-commands/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/virtual-device) 資料夾或 [code-commands/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/pi) 資料夾中找到此程式碼。

😀 你已成功編寫裝置程式，使其能回應 MQTT broker 傳送的指令。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->