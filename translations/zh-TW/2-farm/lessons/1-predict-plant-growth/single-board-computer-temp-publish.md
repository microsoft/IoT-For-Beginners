# 發布溫度 - 虛擬 IoT 硬體與 Raspberry Pi

在本課程的這個部分，您將透過 MQTT 發布 Raspberry Pi 或虛擬 IoT 裝置偵測到的溫度值，以便稍後用來計算 GDD。

## 發布溫度

讀取溫度後，就可以透過 MQTT 將它發布給某些「伺服器」程式碼，讓這些程式碼讀取並儲存數值，以備計算 GDD 時使用。

### 任務 - 發布溫度

為裝置撰寫程式，發布溫度資料。

1. 開啟 `temperature-sensor` 應用程式專案（如果尚未開啟）

1. 重複第 4 課中連線至 MQTT 並傳送遙測資料的步驟。您將使用相同的公開 Mosquitto 訊息代理伺服器。

    步驟如下：

    - 新增 MQTT pip 套件
    - 新增連線至 MQTT 訊息代理伺服器的程式碼
    - 新增發布遙測資料的程式碼

    > ⚠️ 如有需要，請參閱 [連線至 MQTT 的操作說明](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) 以及 [傳送遙測資料的操作說明](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) （請參閱第 4 課）。

1. 請確認 `client_name` 反映此專案的名稱：

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. 遙測資料方面，請勿傳送光照值，而是將從 DHT 感測器讀取的溫度值傳送至 JSON 文件中名為 `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. 不需要太常讀取溫度值，因為短時間內變化不大，因此請將 `time.sleep` 設為 10 分鐘：

    ```cpp
    time.sleep(10 * 60);
    ```

    > 💁 `sleep` 函式以秒為單位指定時間，因此為了方便閱讀，傳入的值會是計算結果。1 分鐘有 60 秒，因此 10 乘以 (1 分鐘有 60 秒) 即可得到 10 分鐘的延遲。

1. 請以與上一個作業部分相同的方式執行程式碼。如果您使用的是虛擬 IoT 裝置，請確認 CounterFit 應用程式正在執行，且已在正確的接腳上建立濕度和溫度感測器。

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> 💁 您可以在 [code-publish-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) 資料夾中找到這段程式碼，或在 [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) 資料夾中找到。

😀 您已成功將溫度作為遙測資料從裝置發布。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->