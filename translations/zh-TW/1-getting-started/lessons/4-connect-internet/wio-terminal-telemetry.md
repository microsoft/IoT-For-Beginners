# 透過網際網路控制夜燈 - Wio Terminal

在本課程的這個部分，您將把 Wio Terminal 的光照程度遙測資料傳送至 MQTT 訊息代理程式。

## 安裝 JSON Arduino 程式庫

使用 JSON 傳送 MQTT 訊息是一種常見的方式。Arduino 有一個 JSON 程式庫，能讓讀取和寫入 JSON 文件更容易。

### 任務

安裝 Arduino JSON 程式庫。

1. 在 VS Code 中開啟夜燈專案。

1. 將下列內容新增為 `lib_deps` 清單中的一行 `platformio.ini` 檔案：

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    這會匯入 [ArduinoJson](https://arduinojson.org)，這是一個 Arduino JSON 程式庫。

## 發布遙測資料

下一步是建立包含遙測資料的 JSON 文件，並將它傳送至 MQTT 訊息代理程式。

### 任務 - 發布遙測資料

將遙測資料發布至 MQTT 訊息代理程式。

1. 將下列程式碼新增至 `config.h` 檔案的底部，以定義 MQTT 訊息代理程式的遙測主題名稱：

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    這個 `CLIENT_TELEMETRY_TOPIC` 是裝置將光照程度發布至的主題。

1. 開啟 `main.cpp` 檔案

1. 新增下列 `#include` 指示詞至檔案頂端：

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. 在 `loop` 函式中，緊接在 `delay`:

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

    這段程式碼會讀取光照程度，並使用 ArduinoJson 建立包含此程度的 JSON 文件。接著，它會將文件序列化為字串，並由 MQTT 用戶端發布至遙測 MQTT 主題。

1. 將程式碼上傳至 Wio Terminal，並使用序列埠監控視窗查看傳送至 MQTT 訊息代理程式的光照程度。

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 您可以在 [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) 資料夾中找到這段程式碼。

😀 您已成功從裝置傳送遙測資料。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->