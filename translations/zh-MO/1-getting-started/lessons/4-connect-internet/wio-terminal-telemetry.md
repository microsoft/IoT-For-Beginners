# 透過互聯網控制夜燈 - Wio Terminal

在本部分課程中，你會將 Wio Terminal 的光照度遙測資料傳送至 MQTT broker。

## 安裝 JSON Arduino 程式庫

透過 MQTT 傳送訊息的一種常見方式是使用 JSON。Arduino 有一個 JSON 程式庫，讓讀取和編寫 JSON 文件變得更簡單。

### 任務

安裝 Arduino JSON 程式庫。

1. 在 VS Code 中開啟夜燈專案。

1. 將以下內容新增為 `lib_deps` 清單中的另一行，位於 `platformio.ini` 檔案中：

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    這會匯入 [ArduinoJson](https://arduinojson.org)，一個 Arduino JSON 程式庫。

## 發佈遙測資料

下一步是建立包含遙測資料的 JSON 文件，並將其傳送至 MQTT broker。

### 任務 - 發佈遙測資料

將遙測資料發佈至 MQTT broker。

1. 在 `config.h` 檔案的底部加入以下程式碼，以定義 MQTT broker 的遙測主題名稱：

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    這個 `CLIENT_TELEMETRY_TOPIC` 是裝置用來發佈光照度的主題。

1. 開啟 `main.cpp` 檔案

1. 在檔案頂部加入以下 `#include` 指示詞：

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. 在 `loop` 函式中、緊接在 `delay`:

    ```cpp
    int light = analogRead(WIO_LIGHT);

    DynamicJsonDocument doc(1024);
    doc["light"] = light;

    string telemetry;
    serializeJson(doc, telemetry);

    Serial.print("Sending telemetry ");
    Serial.println(telemetry.c_str());

    client.publish(CLIENT_TELEMETRY_TOPIC.c_str(), telemetry.c_str());
    ```

    這段程式碼會讀取光照度，並使用 ArduinoJson 建立一份包含該光照度的 JSON 文件。接著，MQTT 用戶端會將其序列化為字串，並發佈至遙測 MQTT 主題。

1. 將程式碼上載至 Wio Terminal，並使用 Serial Monitor 查看傳送至 MQTT broker 的光照度。

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 你可以在 [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) 資料夾中找到這段程式碼。

😀 你已成功從裝置傳送遙測資料。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->