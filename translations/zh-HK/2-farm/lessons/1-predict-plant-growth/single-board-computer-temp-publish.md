# 發佈溫度 - 虛擬 IoT 硬件及 Raspberry Pi

在本課程的這部分，你會透過 MQTT 發佈 Raspberry Pi 或虛擬 IoT 裝置偵測到的溫度值，以便稍後用來計算 GDD。

## 發佈溫度

讀取溫度後，便可透過 MQTT 將其發佈至某些「伺服器」程式碼；這些程式碼會讀取並儲存數值，供計算 GDD 時使用。

### 任務 - 發佈溫度

編寫裝置程式以發佈溫度資料。

1. 開啟 `temperature-sensor` 應用程式專案（如果尚未開啟）

1. 重複你在第 4 課中連接 MQTT 並傳送遙測資料的步驟。你會使用同一個公開的 Mosquitto broker。

    步驟如下：

    - 加入 MQTT pip 套件
    - 加入連接 MQTT broker 的程式碼
    - 加入發佈遙測資料的程式碼

    > ⚠️ 如有需要，請參閱第 4 課的 [連接 MQTT 的指示](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) 以及 [傳送遙測資料的指示](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) 。

1. 確保 `client_name` 反映此專案的名稱：

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. 至於遙測資料，請不要傳送光線值，而是將從 DHT 感應器讀取的溫度值，放在 JSON 文件中名為 `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. 溫度值不需要經常讀取——短時間內變化不大，因此請將 `time.sleep` 設定為 10 分鐘：

    ```cpp
    time.sleep(10 * 60);
    ```

    > 💁 此 `sleep` 函式的時間單位是秒，因此為了方便讀取數值，會將計算結果傳入。1 分鐘有 60 秒，所以 10 x (1 分鐘有 60 秒) 就會產生 10 分鐘的延遲。

1. 請按照上一部分作業中執行程式碼的相同方式執行程式碼。如果你使用的是虛擬 IoT 裝置，請確保 CounterFit 應用程式正在執行，而且已在正確的接腳上建立濕度及溫度感應器。

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> 💁 你可以在以下位置找到此程式碼： [code-publish-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) 資料夾，或 [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) 資料夾。

😀 你已成功將溫度作為遙測資料從裝置發佈出去。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->