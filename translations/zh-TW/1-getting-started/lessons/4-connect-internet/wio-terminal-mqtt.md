# 透過網際網路控制夜燈 - Wio Terminal

IoT 裝置需要編寫程式碼，才能與 *test.mosquitto.org* 透過 MQTT 傳送包含光感測器讀值的遙測資料，並接收控制 LED 的命令。

在本課程的這個部分，您將把 Wio Terminal 連線至 MQTT broker。

## 安裝 WiFi 和 MQTT Arduino 程式庫

若要與 MQTT broker 通訊，您需要安裝一些 Arduino 程式庫，以使用 Wio Terminal 中的 WiFi 晶片並與 MQTT 通訊。開發 Arduino 裝置時，您可以使用各式各樣的程式庫；這些程式庫包含開放原始碼，並實作了大量功能。Seeed 發布了可讓 Wio Terminal 透過 WiFi 通訊的程式庫。其他開發人員則發布了可與 MQTT broker 通訊的程式庫，您將在裝置上使用這些程式庫。

這些程式庫以原始碼形式提供，可自動匯入 PlatformIO，並為您的裝置進行編譯。如此一來，只要裝置具備程式庫所需的特定硬體，Arduino 程式庫就能在任何支援 Arduino 架構的裝置上運作。有些程式庫（例如 Seeed WiFi 程式庫）則專為特定硬體設計。

程式庫可以全域安裝，並在需要時進行編譯，也可以安裝到特定專案中。本次作業會將程式庫安裝到專案中。

✅ 您可以在以下文件中，進一步了解程式庫管理，以及如何尋找和安裝程式庫： [PlatformIO 程式庫文件](https://docs.platformio.org/en/latest/librarymanager/index.html).

### 任務 - 安裝 WiFi 和 MQTT Arduino 程式庫

安裝 Arduino 程式庫。

1. 在 VS Code 中開啟 nightlight 專案。

1. 將下列內容新增至 `platformio.ini` 檔案的末尾：

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    這會匯入 Seeed WiFi 程式庫。 `@ <number>` 語法會參照程式庫的特定版本號。

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. 將下列內容新增至 `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    這會匯入 [PubSubClient](https://github.com/knolleary/pubsubclient)，一個 Arduino MQTT 用戶端

## 連線至 WiFi

現在可以將 Wio Terminal 連線至 WiFi。

### 任務 - 連線至 WiFi

將 Wio Terminal 連線至 WiFi。

1. 在 `src` 資料夾中建立一個新檔案，命名為 `config.h`。您可以選取 `src` 資料夾，或其中的 `main.cpp` 檔案，然後選取 Explorer 中的 <strong>新增檔案</strong> 按鈕。只有當游標移到 Explorer 上方時，才會顯示此按鈕。

    ![新增檔案按鈕](../../../../../translated_images/zh-TW/vscode-new-file-button.182702340fe6723c.webp)

1. 將下列程式碼新增至此檔案，以定義 WiFi 認證資訊的常數：

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    將 `<SSID>` 取代為您 WiFi 的 SSID。將 `<PASSWORD>` 取代為您的 WiFi 密碼。

1. 開啟 `main.cpp` 檔案

1. 在檔案頂端新增下列 `#include` 指示詞：

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    這會引入您先前新增的程式庫標頭檔，以及設定標頭檔。PlatformIO 需要這些標頭檔，才能納入程式庫中的程式碼。若未明確引入這些標頭檔，部分程式碼將不會編譯，因此會出現編譯器錯誤。

1. 在 `setup` 函式上方新增下列程式碼：

    ```cpp
    void connectWiFi()
    {
        while (WiFi.status() != WL_CONNECTED)
        {
            Serial.println("Connecting to WiFi..");
            WiFi.begin(SSID, PASSWORD);
            delay(500);
        }
    
        Serial.println("Connected!");
    }
    ```

    只要裝置尚未連線至 WiFi，這段程式碼就會持續執行迴圈，並使用設定標頭檔中的 SSID 和密碼嘗試連線。

1. 在 `setup` 函式的末尾，設定完接腳後，加入對此函式的呼叫。

    ```cpp
    connectWiFi();
    ```

1. 將此程式碼上傳至裝置，確認 WiFi 連線正常。您應該會在序列監控視窗中看到下列內容。

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## 連線至 MQTT

Wio Terminal 連線至 WiFi 後，就可以連線至 MQTT broker。

### 任務 - 連線至 MQTT

連線至 MQTT broker。

1. 在 `config.h` 檔案的末尾新增下列程式碼，以定義 MQTT broker 的連線詳細資料：

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    將 `<ID>` 取代為一個唯一 ID，做為此裝置用戶端的名稱，之後也會用於此裝置發布及訂閱的主題。 *test.mosquitto.org* broker 是公開的，許多人都會使用，包括其他正在完成本次作業的學生。使用唯一的 MQTT 用戶端名稱和主題名稱，可確保您的程式碼不會與其他人的程式碼衝突。稍後在本次作業中建立伺服器程式碼時，也會需要這個 ID。

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. 開啟 `main.cpp` 檔案，並在 `connectWiFi` 函式下方、 `setup` 函式上方新增下列程式碼：

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    這段程式碼使用 Wio Terminal WiFi 程式庫建立 WiFi 用戶端，並以此建立 MQTT 用戶端。

1. 在這段程式碼下方，新增下列內容：

    ```cpp
    void reconnectMQTTClient()
    {
        while (!client.connected())
        {
            Serial.print("Attempting MQTT connection...");
    
            if (client.connect(CLIENT_NAME.c_str()))
            {
                Serial.println("connected");
            }
            else
            {
                Serial.print("Retying in 5 seconds - failed, rc=");
                Serial.println(client.state());
                
                delay(5000);
            }
        }
    }
    ```

    此函式會測試與 MQTT broker 的連線，若尚未連線則重新連線。只要尚未連線，它就會持續執行迴圈，並使用設定標頭檔中定義的唯一用戶端名稱嘗試連線。

    If the connection fails, it retries after 5 seconds.

1. 在 `reconnectMQTTClient` 函式下方新增下列程式碼：

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    這段程式碼會為用戶端設定 MQTT broker，並設定收到訊息時要呼叫的回呼函式。接著會嘗試連線至 broker。

1. 在 WiFi 連線後，於 `createMQTTClient` 函式中呼叫 `setup` 函式。

1. 將整個 `loop` 函式替換為下列內容：

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    這段程式碼會先重新連線至 MQTT broker。連線很容易中斷，因此值得定期檢查，並在必要時重新連線。接著，它會呼叫 MQTT 用戶端上的 `loop` 方法，以處理透過已訂閱主題收到的訊息。此應用程式採用單執行緒，因此無法在背景執行緒中接收訊息；所以必須在主執行緒中分配時間，處理網路連線上等待中的訊息。

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. 將程式碼上傳至 Wio Terminal，並使用序列監控視窗查看裝置連線至 WiFi 和 MQTT 的情況。

    ```output
    > Executing task: platformio device monitor <
    
    source /Users/jimbennett/GitHub/IoT-For-Beginners/1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal/nightlight/.venv/bin/activate
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    ```

> 💁 您可以在 [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) 資料夾中找到此程式碼。

😀 您已成功將裝置連線至 MQTT broker。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->