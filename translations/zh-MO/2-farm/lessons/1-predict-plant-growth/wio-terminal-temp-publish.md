# 發佈溫度 - Wio Terminal

在本課程的這部分，你會透過 MQTT 發佈 Wio Terminal 偵測到的溫度值，以便稍後用來計算 GDD。

## 發佈溫度

讀取溫度後，可以透過 MQTT 將其發佈至某些「伺服器」程式碼；這些程式碼會讀取數值並儲存起來，供 GDD 計算使用。微控制器通常不會從互聯網讀取時間，也不會自動透過即時時鐘追蹤時間；你需要為裝置編寫程式來執行這些操作，前提是裝置具備所需的硬件。

為簡化本課程的內容，不會連同感應器資料傳送時間，而是在伺服器程式碼收到訊息後才將時間加入。

### 任務

編寫程式，讓裝置發佈溫度資料。

1. 開啟 `temperature-sensor` Wio Terminal 專案

1. 重複第 4 課中連接 MQTT 並傳送遙測資料的步驟。你會使用相同的 Mosquitto 公用代理程式。

    步驟如下：

    - 將 Seeed WiFi 和 MQTT 程式庫加入至 `.ini` 檔案
    - 加入設定檔和連接 WiFi 的程式碼
    - 加入連接 MQTT 代理程式的程式碼
    - 加入發佈遙測資料的程式碼

    > ⚠️ 如有需要，請參閱第 4 課的 [連接至 MQTT 的指示](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) 以及 [傳送遙測資料的指示](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) 。

1. 確保 `CLIENT_NAME` 位於 `config.h` 標頭檔中的內容反映此專案：

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. 傳送遙測資料時，不要傳送光線值，而要將從 DHT 感應器讀取的溫度值，作為 JSON 文件中名為 `temperature` 的屬性，方法是修改 `loop` 函式（位於 `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. 溫度值不需要經常讀取——短時間內不會有太大變化，因此請將 `delay` 在 `loop` 函式中的值設為 10 分鐘：

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 `delay` 函式以毫秒為單位傳入時間，因此為方便閱讀，傳入的值是計算結果。每秒有 1,000ms，每分鐘有 60s，因此 10 x (每分鐘 60s) x (每秒 1000ms) 即可得到 10 分鐘的延遲。

1. 將此程式上載至 Wio Terminal，並使用序列監控視窗查看正在傳送至 MQTT 代理程式的溫度。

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

> 💁 你可以在 [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) 資料夾中找到此程式碼。

😀 你已成功將溫度作為遙測資料從裝置發佈出去。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->