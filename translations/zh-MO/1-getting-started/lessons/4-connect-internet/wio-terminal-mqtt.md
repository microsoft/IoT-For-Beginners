# 透過互聯網控制夜燈 - Wio Terminal

IoT 裝置需要編寫程式，以便與 *test.mosquitto.org* 使用 MQTT 傳送包含光線感應器讀數的遙測值，並接收控制 LED 的指令。

在本課程的這個部分，你將把 Wio Terminal 連接至 MQTT 訊息代理程式。

## 安裝 WiFi 和 MQTT Arduino 程式庫

要與 MQTT 訊息代理程式通訊，你需要安裝一些 Arduino 程式庫，以使用 Wio Terminal 中的 WiFi 晶片並透過 MQTT 通訊。開發 Arduino 裝置時，你可以使用各式各樣的程式庫，它們包含開放原始碼，並實現大量功能。Seeed 發佈了適用於 Wio Terminal 的程式庫，讓它可以透過 WiFi 通訊。其他開發者也發佈了可與 MQTT 訊息代理程式通訊的程式庫，你將在裝置上使用這些程式庫。

這些程式庫以原始碼形式提供，可自動匯入 PlatformIO，並為你的裝置編譯。這樣一來，Arduino 程式庫就能用於任何支援 Arduino 架構的裝置，前提是該裝置具備程式庫所需的特定硬件。有些程式庫（例如 Seeed WiFi 程式庫）只適用於特定硬件。

程式庫可以全域安裝，並在需要時編譯；也可以安裝到特定專案中。對於這項作業，程式庫將安裝到專案中。

✅ 你可以在以下文件中進一步了解程式庫管理，以及如何尋找和安裝程式庫： [PlatformIO 程式庫文件](https://docs.platformio.org/en/latest/librarymanager/index.html).

### 任務 - 安裝 WiFi 和 MQTT Arduino 程式庫

安裝 Arduino 程式庫。

1. 在 VS Code 中開啟夜燈專案。

1. 在以下檔案的末尾加入下列內容： `platformio.ini` 檔案：

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    這會匯入 Seeed WiFi 程式庫。 `@ <number>` 語法表示指定程式庫的特定版本號碼。

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. 在以下檔案中加入下列內容： `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    這會匯入 [PubSubClient](https://github.com/knolleary/pubsubclient)，一個 Arduino MQTT 用戶端

## 連接至 WiFi

現在可以將 Wio Terminal 連接至 WiFi。

### 任務 - 連接至 WiFi

將 Wio Terminal 連接至 WiFi。

1. 在以下資料夾中建立新檔案： `src` 資料夾，並命名為 `config.h`。你可以選取 `src` 資料夾，或其中的 `main.cpp` 檔案，然後在檔案總管中選取 <strong>新增檔案</strong> 按鈕。只有當游標移至檔案總管上方時，這個按鈕才會顯示。

    ![新增檔案按鈕](../../../../../translated_images/zh-MO/vscode-new-file-button.182702340fe6723c.webp)

1. 在此檔案中加入以下程式碼，以定義 WiFi 憑證常數：

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    將 `<SSID>` 替換為你的 WiFi SSID。將 `<PASSWORD>` 替換為你的 WiFi 密碼。

1. 開啟 `main.cpp` 檔案

1. 在檔案頂部加入以下 `#include` 指示：

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    這會引入你先前加入的程式庫標頭檔，以及設定標頭檔。這些標頭檔可讓 PlatformIO 知道要引入程式庫中的程式碼。若未明確引入這些標頭檔，部分程式碼將不會被編譯，並會出現編譯器錯誤。

1. 在以下內容上方加入下列程式碼： `setup` 函式：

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

    當裝置尚未連接至 WiFi 時，這段程式碼會持續執行迴圈，並使用設定標頭檔中的 SSID 和密碼嘗試連接。

1. 在以下函式的底部加入對此函式的呼叫： `setup` 函式，在設定好各個接腳之後。

    ```cpp
    connectWiFi();
    ```

1. 將這段程式碼上載至裝置，檢查 WiFi 連線是否正常。你應該會在序列監視器中看到以下內容。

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

Wio Terminal 連接至 WiFi 後，就可以連接至 MQTT 訊息代理程式。

### 任務 - 連接至 MQTT

連接至 MQTT 訊息代理程式。

1. 在以下檔案的底部加入下列程式碼，以定義 MQTT 訊息代理程式的連線詳細資料： `config.h` 檔案，以定義 MQTT 訊息代理程式的連線詳細資料：

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    將 `<ID>` 替換為唯一 ID，這個 ID 將用作此裝置用戶端的名稱，之後也會用於此裝置發佈和訂閱的主題。 *test.mosquitto.org* 訊息代理程式是公開的，很多人都會使用，包括其他正在完成這項作業的學生。使用唯一的 MQTT 用戶端名稱和主題名稱，可確保你的程式碼不會與其他人的衝突。稍後在這項作業中建立伺服器程式碼時，也會用到這個 ID。

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. 開啟 `main.cpp` 檔案，並在以下函式下方加入下列程式碼： `connectWiFi` 函式上方，以及 `setup` 函式：

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    這段程式碼使用 Wio Terminal WiFI 程式庫建立 WiFi 用戶端，並以此建立 MQTT 用戶端。

1. 在這段程式碼下方加入以下內容：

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

    此函式會測試與 MQTT 訊息代理程式的連線，並在未連接時重新連接。只要尚未連接，它就會不斷執行迴圈，並使用設定標頭檔中定義的唯一用戶端名稱嘗試連接。

    If the connection fails, it retries after 5 seconds.

1. 在以下函式下方加入下列程式碼： `reconnectMQTTClient` 函式：

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    這段程式碼會為用戶端設定 MQTT 訊息代理程式，並設定收到訊息時的回呼函式，然後嘗試連接至訊息代理程式。

1. 呼叫 `createMQTTClient` 函式，並在 `setup` 函式中於 WiFi 連接後執行。

1. 將整個 `loop` 函式替換為以下內容：

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    這段程式碼首先會重新連接至 MQTT 訊息代理程式。這些連線很容易中斷，因此值得定期檢查，並在有需要時重新連接。然後，它會呼叫 MQTT 用戶端上的 `loop` 方法，處理訂閱主題上收到的訊息。這個應用程式採用單執行緒，因此無法在背景執行緒中接收訊息；因此需要在主執行緒中安排時間，以處理網絡連線上等候中的訊息。

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. 將程式碼上載至 Wio Terminal，並使用序列監視器查看裝置連接至 WiFi 和 MQTT 的情況。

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

> 💁 你可以在以下位置找到這段程式碼： [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) 資料夾。

😀 你已成功將裝置連接至 MQTT 訊息代理程式。

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->