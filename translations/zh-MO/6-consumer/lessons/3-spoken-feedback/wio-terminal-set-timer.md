# 設定計時器 - Wio Terminal

在本課程的這部分，你會呼叫無伺服器程式碼來理解語音，並根據結果在 Wio Terminal 上設定計時器。

## 設定計時器

語音轉文字呼叫傳回的文字需要傳送至無伺服器程式碼，由 LUIS 處理，並取得計時器的秒數。這個秒數可用來設定計時器。

Arduino 中的微控制器原生並不支援多執行緒，因此沒有標準的計時器類別，例如在 Python 或其他較高階語言中可能會找到的類別。相反，你可以使用計時器程式庫，透過量度在 `loop` 函數中經過的時間，並在時間到達時呼叫函數。

### 工作 - 將文字傳送至無伺服器函數

1. 開啟 `smart-timer` 專案（如果尚未在 VS Code 中開啟）。

1. 開啟 `config.h` 標頭檔，並加入你的函數應用程式 URL：

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    將 `<URL>` 替換為你在上一課最後一步取得的函數應用程式 URL，並指向執行函數應用程式的本機電腦 IP 位址。

1. 在 `src` 資料夾中建立一個新檔案，名為 `language_understanding.h`。此檔案將用來定義一個類別，將已識別的語音傳送至函數應用程式，並使用 LUIS 將其轉換為秒數。

1. 在此檔案頂部加入以下內容：

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    這會包含一些必要的標頭檔。

1. 定義一個名為 `LanguageUnderstanding`的類別，並宣告此類別的一個實例：

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. 要呼叫函數應用程式，你需要宣告一個 WiFi 用戶端。將以下內容加入類別的 `private` 部分：

    ```cpp
    WiFiClient _client;
    ```

1. 在 `public` 部分，宣告一個名為 `GetTimerDuration` 的方法，以呼叫函數應用程式：

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. 在 `GetTimerDuration` 方法中，加入以下程式碼，以建立要傳送至函數應用程式的 JSON：

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    這會將傳入 `GetTimerDuration` 方法的文字轉換為以下 JSON：

    ```json
    {
        "text" : "<text>"
    }
    ```

    其中 `<text>` 是傳入函數的文字。

1. 在此下方加入以下程式碼，以呼叫函數應用程式：

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    這會向函數應用程式發出 POST 要求，傳送 JSON 主體並取得回應碼。

1. 在下方加入以下程式碼：

    ```cpp
    int seconds = 0;
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonObject obj = doc.as<JsonObject>();
        seconds = obj["seconds"].as<int>();
    }
    else
    {
        Serial.print("Failed to understand text - error ");
        Serial.println(httpResponseCode);
    }
    ```

    此程式碼會檢查回應碼。如果是 200 (成功)，便會從回應主體取得計時器的秒數。否則，錯誤訊息會傳送至序列監視器，而秒數會設為 0。

1. 在此方法的結尾加入以下程式碼，以關閉 HTTP 連線並傳回秒數：

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. 在 `main.cpp` 檔案中，加入這個新標頭：

    ```cpp
    #include "speech_to_text.h"
    ```

1. 在 `processAudio` 函數的末尾，呼叫 `GetTimerDuration` 方法以取得計時器的持續時間：

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    這會將呼叫 `SpeechToText` 類別所傳入的文字轉換為計時器的秒數。

### 工作 - 設定計時器

秒數可用來設定計時器。

1. 在 `platformio.ini` 檔案中加入以下程式庫相依項目，以加入設定計時器的程式庫：

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. 在 `main.cpp` 檔案中加入此程式庫的 include 指示詞：

    ```cpp
    #include <arduino-timer.h>
    ```

1. 在 `processAudio` 函數上方加入以下程式碼：

    ```cpp
    auto timer = timer_create_default();
    ```

    此程式碼會宣告一個名為 `timer`.

1. 的計時器。在下方加入以下程式碼：

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    這個 `say` 函數最終會將文字轉換為語音，但目前只會將傳入的文字寫入序列監視器。

1. 在 `say` 函數下方加入以下程式碼：

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    這是一個回呼函數，會在計時器到期時呼叫。它會接收一則在計時器到期時要說出的訊息。計時器可以重複執行，而這可由此回呼的傳回值控制；此函數會傳回 `false`，以告知計時器不要再次執行。

1. 在 `processAudio` 函數的結尾加入以下程式碼：

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    此程式碼會檢查總秒數；如果是 0，便會結束函數呼叫，不設定任何計時器。接着會將總秒數轉換為分鐘和秒數。

1. 在此程式碼下方加入以下內容，以建立一則在計時器開始時說出的訊息：

    ```cpp
    String begin_message;
    if (minutes > 0)
    {
        begin_message += minutes;
        begin_message += " minute ";
    }
    if (seconds > 0)
    {
        begin_message += seconds;
        begin_message += " second ";
    }

    begin_message += "timer started.";
    ```

1. 在此下方加入類似的程式碼，以建立一則在計時器到期時說出的訊息：

    ```cpp
    String end_message("Times up on your ");
    if (minutes > 0)
    {
        end_message += minutes;
        end_message += " minute ";
    }
    if (seconds > 0)
    {
        end_message += seconds;
        end_message += " second ";
    }

    end_message += "timer.";
    ```

1. 之後，說出計時器已開始的訊息：

    ```cpp
    say(begin_message);
    ```

1. 在此函數的結尾，啟動計時器：

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    這會觸發計時器。計時器以毫秒為單位設定，因此總秒數會乘以 1,000 轉換為毫秒。 `timerExpired` 函數會作為回呼傳入，而 `end_message` 會作為引數傳入，以傳遞給回呼。此回呼只接受 `void *` 個引數，因此字串會轉換為合適的格式。

1. 最後，計時器需要 <em>計時</em>, 而這會在 `loop` 函數中完成。在 `loop` 函數的結尾加入以下程式碼：

    ```cpp
    timer.tick();
    ```

1. 建置此程式碼，將它上載至 Wio Terminal，並透過序列監視器進行測試。當你在序列監視器中看到 `Ready` 時，按下 C 按鈕 (即左側、最靠近電源開關的按鈕)，然後說話。系統會錄取 4 秒的音訊，將其轉換為文字，然後傳送至你的函數應用程式，並設定計時器。請確保函數應用程式正在本機執行。

    你會看到計時器開始和結束的提示。

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Set a 2 minute and 27 second timer.","Offset":4700000,"Duration":35300000}
    Set a 2 minute and 27 second timer.
    {"seconds": 147}
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 你可以在 [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) 資料夾中找到此程式碼。

😀 你的計時器程式成功運作!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->