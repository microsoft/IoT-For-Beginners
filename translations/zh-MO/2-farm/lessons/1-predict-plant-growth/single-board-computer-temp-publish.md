# 發佈溫度 - 虛擬 IoT 硬件及 Raspberry Pi

在本課程的這部分，你會透過 MQTT 發佈由 Raspberry Pi 或虛擬 IoT 裝置偵測到的溫度值，以便稍後用於計算 GDD。

## 發佈溫度

讀取溫度後，可以透過 MQTT 將其發佈到某些「伺服器」程式碼，這些程式碼會讀取數值並儲存起來，以供 GDD 計算使用。

### 任務 - 發佈溫度

編寫裝置程式，以發佈溫度資料。

1. 開啟 `temperature-sensor` app 專案（如果尚未開啟）

1. 重複第 4 課中連接 MQTT 和傳送遙測資料的步驟，你會使用相同的公開 Mosquitto 訊息代理程式。

    步驟如下：

    - 加入 MQTT pip 套件
    - 加入連接 MQTT 訊息代理程式的程式碼
    - 加入發佈遙測資料的程式碼

    > ⚠️ 如有需要，請參閱 [連接 MQTT 的指示](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) 以及 [傳送遙測資料的指示](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) （第 4 課）。

1. 確保 `client_name` 反映這個專案的名稱：

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. 對於遙測資料，請不要傳送光照值，而是將從 DHT 感應器讀取的溫度值傳送到 JSON 文件中名為 `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. 溫度值不需要經常讀取——短時間內不會有太大變化，因此請將 `time.sleep` 設定為 10 分鐘：

    ```cpp
    time.sleep(10 * 60);
    ```

    > 💁 這個 `sleep` 函式以秒為單位計時，因此為方便閱讀，傳入的值是計算結果。一分鐘有 60 秒，因此 10 x (一分鐘有 60 秒) 會得出 10 分鐘的延遲。

1. 以與執行上一部分作業程式碼相同的方式執行程式碼。如果你使用虛擬 IoT 裝置，請確保 CounterFit app 正在執行，並且已在正確的引腳上建立濕度和溫度感應器。

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> 💁 你可以在 [code-publish-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) 資料夾中，或在 [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) 資料夾中找到這段程式碼。

😀 你已成功將溫度作為遙測資料從裝置發佈。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->