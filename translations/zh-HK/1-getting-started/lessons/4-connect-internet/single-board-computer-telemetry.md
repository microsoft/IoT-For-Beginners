# 透過互聯網控制你的夜燈 - 虛擬 IoT 硬件和 Raspberry Pi

在本課程的這部分，你會將 Raspberry Pi 或虛擬 IoT 裝置的光線亮度遙測資料傳送至 MQTT 訊息代理程式。

## 發佈遙測資料

下一步是建立包含遙測資料的 JSON 文件，並將其傳送至 MQTT 訊息代理程式。

### 任務

將遙測資料發佈至 MQTT 訊息代理程式。

1. 在 VS Code 中開啟夜燈專案。

1. 如果你使用虛擬 IoT 裝置，請確保終端機正在執行虛擬環境。如果你使用 Raspberry Pi，則不會使用虛擬環境。

1. 在 `app.py` 檔案頂部加入以下匯入：

    ```python
    import json
    ```

    此 `json` 程式庫用於將遙測資料編碼為 JSON 文件。

1. 在以下內容後加入 `client_name` 宣告：

    ```python
    client_telemetry_topic = id + '/telemetry'
    ```

    此 `client_telemetry_topic` 是裝置用來發佈光線亮度的 MQTT 主題。

1. 將 `while True:` 檔案結尾的迴圈內容替換為以下內容：

    ```python
    while True:
        light = light_sensor.light
        telemetry = json.dumps({'light' : light})

        print("Sending telemetry ", telemetry)
    
        mqtt_client.publish(client_telemetry_topic, telemetry)
    
        time.sleep(5)
    ```

    此程式碼會將光線亮度封裝成 JSON 文件，並將其發佈至 MQTT 訊息代理程式。然後程式會暫停，以降低傳送訊息的頻率。

1. 按照上一部分作業中執行程式碼的方式執行此程式碼。如果你使用虛擬 IoT 裝置，請確保 CounterFit 應用程式正在執行，並且已在正確的引腳上建立光線感應器和 LED。

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Sending telemetry  {"light": 0}
    Sending telemetry  {"light": 0}
    ```

> 💁 你可以在 [code-telemetry/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/virtual-device) 資料夾或 [code-telemetry/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/pi) 資料夾中找到此程式碼。

😀 你已成功從裝置傳送遙測資料。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->