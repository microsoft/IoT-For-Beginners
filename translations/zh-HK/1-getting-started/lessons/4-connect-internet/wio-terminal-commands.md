# 透過互聯網控制夜燈 - Wio Terminal

在本課程的這部分，你會訂閱由 MQTT broker 傳送到 Wio Terminal 的指令。

## 訂閱指令

下一步是訂閱由 MQTT broker 傳送的指令，並作出回應。

### 任務

訂閱指令。

1. 在 VS Code 中開啟夜燈專案。

1. 將以下程式碼加入 `config.h` 檔案底部，以定義指令的主題名稱：

    ```cpp
    const string SERVER_COMMAND_TOPIC = ID + "/commands";
    ```

    此 `SERVER_COMMAND_TOPIC` 是裝置為接收 LED 指令而訂閱的主題。

1. 在 `reconnectMQTTClient` 函式的結尾加入以下一行，以便在 MQTT 用戶端重新連線時訂閱指令主題：

    ```cpp
    client.subscribe(SERVER_COMMAND_TOPIC.c_str());
    ```

1. 在 `reconnectMQTTClient` 函式下方加入以下程式碼。

    ```cpp
    void clientCallback(char *topic, uint8_t *payload, unsigned int length)
    {
        char buff[length + 1];
        for (int i = 0; i < length; i++)
        {
            buff[i] = (char)payload[i];
        }
        buff[length] = '\0';
    
        Serial.print("Message received:");
        Serial.println(buff);
    
        DynamicJsonDocument doc(1024);
        deserializeJson(doc, buff);
        JsonObject obj = doc.as<JsonObject>();
    
        bool led_on = obj["led_on"];
    
        if (led_on)
            digitalWrite(D0, HIGH);
        else
            digitalWrite(D0, LOW);
    }
    ```

    當 MQTT 用戶端收到伺服器的訊息時，便會呼叫此函式作為回呼函式。

    The message is received as an array of unsigned 8-bit integers, so needs to be converted to a character array to be treated as text.

    The message contains a JSON document, and is decoded using the ArduinoJson library. The `led_on` property of the JSON document is read, and depending on the value the LED is turned on or off.

1. 將以下程式碼加入 `createMQTTClient` 函式：

    ```cpp
    client.setCallback(clientCallback);
    ```

    此程式碼會將 `clientCallback` 設定為收到 MQTT broker 的訊息時要呼叫的回呼函式。

    > 💁 The `clientCallback` handler is called for all topics subscribed to. If you later write code that listens to multiple topics, you can get the topic that the message was sent to from the `topic` parameter passed to the callback function.

1. 將程式碼上載到 Wio Terminal，並使用序列監控視窗查看傳送到 MQTT broker 的光照度。

1. 調整實體或虛擬裝置偵測到的光照度。你會在終端機看到接收到的訊息和傳送的指令。你亦會看到 LED 根據光照度亮起和熄滅。

> 💁 你可以在 [code-commands/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/wio-terminal) 資料夾中找到這段程式碼。

😀 你已成功編寫裝置程式，讓它能回應 MQTT broker 傳送的指令。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->