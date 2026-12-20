# 發布溫度 - Wio Terminal

在本課程的這個部分，你將透過 MQTT 發布 Wio Terminal 偵測到的溫度值，以便稍後用於計算 GDD。

## 發布溫度

讀取溫度後，可以透過 MQTT 將其發布到某些「伺服器」程式碼，由該程式碼讀取這些值並儲存，以供 GDD 計算使用。微控制器開箱後不會從網際網路讀取時間，也不會透過即時時鐘追蹤時間；必須為裝置編寫程式來執行這些操作，前提是它具備必要的硬體。

為了簡化本課程的內容，感測器資料不會附帶時間，而是在伺服器程式碼收到訊息時再加上時間。

### 任務

設定裝置程式，發布溫度資料。

1. 開啟 `temperature-sensor` Wio Terminal 專案

1. 重複第 4 課中連線至 MQTT 並傳送遙測資料的步驟。你將使用相同的公開 Mosquitto broker。

    步驟如下：

    - 將 Seeed WiFi 和 MQTT 程式庫加入 `.ini` 檔案
    - 新增設定檔和連線至 WiFi 的程式碼
    - 新增連線至 MQTT broker 的程式碼
    - 新增發布遙測資料的程式碼

    > ⚠️ 如有需要，請參閱第 4 課的 [MQTT 連線說明](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) 以及 [傳送遙測資料的說明](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) 。

1. 確認 `CLIENT_NAME` 中的 `config.h` 標頭檔反映此專案：

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. 對於遙測資料，不要傳送光線值，而是將從 DHT 感測器讀取的溫度值，作為 JSON 文件中名為 `temperature` 的屬性，方法是修改 `loop` 函式（位於 `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. 溫度值不需要經常讀取——短時間內變化不大，因此請將 `delay` 函式中的 `loop` 設為 10 分鐘：

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 `delay` 函式接受以毫秒為單位的時間，因此為了讓數值更容易閱讀，這裡將其設為計算結果。1 秒有 1,000 毫秒，1 分鐘有 60 秒，因此 10 × (每分鐘 60 秒) × (每秒 1,000 毫秒) 即可得到 10 分鐘的延遲。

1. 將此程式上傳至 Wio Terminal，並使用序列監視器查看傳送至 MQTT broker 的溫度。

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"temperature":25}
    Sending telemetry {"temperature":25}
    ```

> 💁 你可以在 [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) 資料夾中找到這段程式碼。

😀 你已成功將裝置的溫度發布為遙測資料。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->