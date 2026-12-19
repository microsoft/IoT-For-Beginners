# 透過網際網路控制夜燈 - 虛擬 IoT 硬體與 Raspberry Pi

在本課程的這個部分，您將從 Raspberry Pi 或虛擬 IoT 裝置傳送包含光照強度的遙測資料至 MQTT 訊息代理程式。

## 發布遙測資料

下一步是建立包含遙測資料的 JSON 文件，並將其傳送至 MQTT 訊息代理程式。

### 工作

將遙測資料發布至 MQTT 訊息代理程式。

1. 在 VS Code 中開啟夜燈專案。

1. 如果您使用虛擬 IoT 裝置，請確認終端機正在執行虛擬環境。如果您使用 Raspberry Pi，則不會使用虛擬環境。

1. 在 `app.py` 檔案頂端加入以下匯入：

    ```python
    import json
    ```

    此 `json` 程式庫用於將遙測資料編碼為 JSON 文件。

1. 在 `client_name` 宣告後加入以下內容：

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    此 `client_telemetry_topic` 是裝置用來發布光照強度的 MQTT 主題。

1. 將 `while True:` 檔案結尾的迴圈內容替換為以下內容：

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    此程式碼會將光照強度封裝為 JSON 文件，並發布至 MQTT 訊息代理程式。接著會暫停，以降低傳送訊息的頻率。

1. 按照上一個作業部分的相同方式執行程式碼。如果您使用虛擬 IoT 裝置，請確認 CounterFit 應用程式正在執行，而且光線感測器和 LED 已建立在正確的接腳上。

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 您可以在 [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) 資料夾或 [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) 資料夾中找到這段程式碼。

😀 您已成功從裝置傳送遙測資料。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->