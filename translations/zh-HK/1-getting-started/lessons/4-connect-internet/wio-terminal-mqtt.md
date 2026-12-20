# 透過互聯網控制你的夜燈 - Wio Terminal

IoT 裝置需要編寫程式碼，以便與 *test.mosquitto.org* 使用 MQTT 傳送包含光線感應器讀數的遙測值，並接收控制 LED 的指令。

本課程的這部分會將 Wio Terminal 連接至 MQTT broker。

## 安裝 WiFi 和 MQTT Arduino 程式庫

要與 MQTT broker 通訊，你需要安裝一些 Arduino 程式庫，以使用 Wio Terminal 中的 WiFi 晶片並透過 MQTT 通訊。開發 Arduino 裝置時，你可以使用各式各樣的程式庫，當中包含開放原始碼，並提供各種功能。Seeed 為 Wio Terminal 發佈了可讓它透過 WiFi 通訊的程式庫。其他開發者則發佈了可與 MQTT broker 通訊的程式庫，而你會在裝置上使用這些程式庫。

這些程式庫以原始碼形式提供，可自動匯入 PlatformIO，並為你的裝置編譯。這樣一來，只要裝置具備程式庫所需的特定硬件，Arduino 程式庫便可在任何支援 Arduino framework 的裝置上使用。有些程式庫（例如 Seeed WiFi 程式庫）則只適用於特定硬件。

程式庫可以全域安裝，並在需要時編譯；也可以安裝到特定專案中。這項作業會將程式庫安裝到專案中。

✅ 你可以在以下文件中進一步了解程式庫管理，以及如何尋找和安裝程式庫： [PlatformIO 程式庫文件](https://docs.platformio.org/en/latest/librarymanager/index.html).

### 任務 - 安裝 WiFi 和 MQTT Arduino 程式庫

安裝 Arduino 程式庫。

1. 在 VS Code 中開啟夜燈專案。

1. 在以下檔案的末尾加入以下內容 `platformio.ini` 檔案：

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    這會匯入 Seeed WiFi 程式庫。 `@ <number>` 語法會指明程式庫的特定版本號碼。

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. 在以下項目中加入以下內容 `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    這會匯入 [PubSubClient](https://github.com/knolleary/pubsubclient)，一個 Arduino MQTT 用戶端

## 連接至 WiFi

現在可以將 Wio Terminal 連接至 WiFi。

### 任務 - 連接至 WiFi

將 Wio Terminal 連接至 WiFi。

1. 在以下資料夾中建立新檔案 `src` 名為 `config.h`。你可以選取 `src` 資料夾，或其中的 `main.cpp` 檔案，然後在檔案總管中選取 <strong>新增檔案</strong> 按鈕。只有當游標移到檔案總管上時，這個按鈕才會顯示。

    ![新增檔案按鈕](../../../../../translated_images/zh-HK/vscode-new-file-button.182702340fe6723c.webp)

1. 在此檔案中加入以下程式碼，以定義 WiFi 認證資料的常數：

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    將 `<SSID>` 取代為你的 WiFi SSID。將 `<PASSWORD>` 取代為你的 WiFi 密碼。

1. 開啟 `main.cpp` 檔案

1. 在檔案頂部加入以下 `#include` 指示：

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    這會包含你之前加入的程式庫標頭檔，以及設定標頭檔。這些標頭檔可讓 PlatformIO 知道要從程式庫載入程式碼。若沒有明確包含這些標頭檔，部分程式碼便不會編譯，並會出現編譯器錯誤。

1. 在以下項目上方加入以下程式碼 `setup` 函式：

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

    這段程式碼會在裝置尚未連接至 WiFi 時持續循環，並使用設定標頭檔中的 SSID 和密碼嘗試連接。

1. 在以下項目的底部加入對此函式的呼叫 `setup` 函式，並放在設定好 pins 之後。

    ```cpp
    connectWiFi();
    ```

1. 將此程式碼上載至裝置，檢查 WiFi 連線是否正常。你應該會在序列監視器中看到以下內容。

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## 連接至 MQTT

Wio Terminal 連接至 WiFi 後，便可以連接至 MQTT broker。

### 任務 - 連接至 MQTT

連接至 MQTT broker。

1. 在以下檔案的底部加入以下程式碼，以定義 MQTT broker 的連線詳細資料： `config.h` 檔案，以定義 MQTT broker 的連線詳細資料：

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    將 `<ID>` 取代為唯一 ID，這個 ID 會用作此裝置用戶端的名稱，以及之後此裝置發佈和訂閱的主題名稱。 *test.mosquitto.org* broker 是公開的，許多人都會使用，包括其他正在完成這項作業的學生。使用唯一的 MQTT 用戶端名稱和主題名稱，可確保你的程式碼不會與其他人的衝突。之後在這項作業中建立伺服器程式碼時，你也會需要這個 ID。

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. 開啟 `main.cpp` 檔案，並在以下項目之下加入以下程式碼 `connectWiFi` 函式之下，以及以下項目之上 `setup` 函式：

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    這段程式碼會使用 Wio Terminal WiFi 程式庫建立 WiFi 用戶端，並用它建立 MQTT 用戶端。

1. 在這段程式碼之下加入以下內容：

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

    此函式會測試與 MQTT broker 的連線，並在未連線時重新連接。未連線時，程式會不斷循環，並使用設定標頭檔中定義的唯一用戶端名稱嘗試連接。

    If the connection fails, it retries after 5 seconds.

1. 在以下項目之下加入以下程式碼 `reconnectMQTTClient` 函式：

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    這段程式碼會為用戶端設定 MQTT broker，並設定收到訊息時要呼叫的回呼函式，然後嘗試連接至 broker。

1. 呼叫 `createMQTTClient` 函式，並在以下項目中的 `setup` WiFi 連線後呼叫該函式。

1. 以下列內容取代整個 `loop` 函式：

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    這段程式碼會先重新連接至 MQTT broker。連線很容易中斷，因此定期檢查並在有需要時重新連接是值得的。然後，它會呼叫 MQTT 用戶端上的 `loop` 方法，處理訂閱主題上收到的訊息。此應用程式採用單執行緒，因此無法在背景執行緒接收訊息，所以必須在主執行緒中分配時間，處理網絡連線上等待接收的訊息。

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. 將程式碼上載至 Wio Terminal，並使用序列監視器查看裝置連接至 WiFi 和 MQTT。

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

> 💁 你可以在 [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) 資料夾中找到此程式碼。

😀 你已成功將裝置連接至 MQTT broker。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->