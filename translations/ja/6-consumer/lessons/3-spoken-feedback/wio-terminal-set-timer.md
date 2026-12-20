# タイマーを設定する - Wio Terminal

このレッスンでは、サーバーレスコードを呼び出して音声の内容を理解し、その結果に基づいて Wio Terminal にタイマーを設定します。

## タイマーを設定する

音声テキスト変換の呼び出しから返されるテキストをサーバーレスコードに送信し、LUIS で処理してタイマーの秒数を取得する必要があります。この秒数を使ってタイマーを設定できます。

マイクロコントローラーの Arduino では複数のスレッドが標準でサポートされていないため、Python などの高水準言語でコーディングするときに使えるような標準のタイマークラスはありません。代わりに、経過時間を測定するためのタイマーライブラリを使用できます。 `loop` 関数を使い、時間が来たら関数を呼び出します。

### タスク - テキストをサーバーレス関数に送信する

1. 次の `smart-timer` プロジェクトを、まだ開いていない場合は VS Code で開いてください。

1. 次の `config.h` ヘッダーファイルを開き、関数アプリの URL を追加します：

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    次の `<URL>` 前のレッスンの最後の手順で取得した関数アプリの URL に置き換えてください。URL は、関数アプリを実行しているローカルマシンの IP アドレスを指定する必要があります。

1. フォルダーに新しいファイル `src` という名前で `language_understanding.h`作成します。このファイルでは、認識した音声を関数アプリに送信し、LUIS を使って秒数に変換するクラスを定義します。

1. このファイルの先頭に、次の内容を追加します：

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    必要なヘッダーファイルをいくつかインクルードします。

1. というクラスを定義し、 `LanguageUnderstanding`このクラスのインスタンスを宣言します：

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. 関数アプリを呼び出すには、WiFi クライアントを宣言する必要があります。クラスの `private` セクションに次の内容を追加します：

    ```cpp
    WiFiClient _client;
    ```

1. の `public` セクションで、次のメソッドを宣言します： `GetTimerDuration` 関数アプリを呼び出すための

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. の `GetTimerDuration` メソッドに、関数アプリに送信する JSON を作成する次のコードを追加します：

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    渡されたテキストを `GetTimerDuration` メソッドで次の JSON に変換します：

    ```json
    {
        "text" : "<text>"
    }
    ```

    ここで、 `<text>` は関数に渡されるテキストです。

1. この下に、関数アプリを呼び出す次のコードを追加します：

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    このコードは、JSON 本文を渡して関数アプリに POST リクエストを送信し、レスポンスコードを取得します。

1. この下に次のコードを追加します：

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

    このコードはレスポンスコードを確認します。値が 200、つまり (成功)の場合、レスポンス本文からタイマーの秒数を取得します。それ以外の場合は、シリアルモニターにエラーを出力し、秒数を 0 に設定します。

1. このメソッドの最後に次のコードを追加して、HTTP 接続を閉じ、秒数を返します：

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. の `main.cpp` ファイルに、新しいヘッダーをインクルードします：

    ```cpp
    #include "speech_to_text.h"
    ```

1. の `processAudio` 関数の最後で `GetTimerDuration` メソッドを呼び出し、タイマーの時間を取得します：

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    これにより、 `SpeechToText` クラスの呼び出しから得られたテキストが、タイマーの秒数に変換されます。

### タスク - タイマーを設定する

秒数を使ってタイマーを設定できます。

1. タイマーを設定するライブラリを追加するため、次のライブラリ依存関係を `platformio.ini` ファイルに追加します：

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. このライブラリの include ディレクティブを `main.cpp` ファイルに追加します：

    ```cpp
    #include <arduino-timer.h>
    ```

1. 関数の `processAudio` 上に、次のコードを追加します：

    ```cpp
    auto timer = timer_create_default();
    ```

    このコードは、 `timer`.

1. というタイマーを宣言します。この下に次のコードを追加します：

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    この `say` 関数は最終的にはテキストを音声に変換しますが、今のところは渡されたテキストをシリアルモニターに出力するだけです。

1. 関数の `say` 下に、次のコードを追加します：

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    これは、タイマーの期限が切れたときに呼び出されるコールバック関数です。タイマーの期限が切れたときに伝えるメッセージが渡されます。タイマーは繰り返し実行できますが、これはコールバックの戻り値で制御できます。この関数は `false`を返し、タイマーが再度実行されないようにします。

1. 関数の `processAudio` 最後に次のコードを追加します：

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    このコードは合計秒数を確認し、0 の場合は関数呼び出しから戻ってタイマーを設定しません。次に、合計秒数を分と秒に変換します。

1. このコードの下に、タイマー開始時に伝えるメッセージを作成するため、次の内容を追加します：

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

1. この下に同様のコードを追加し、タイマーの期限が切れたときに伝えるメッセージを作成します：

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

1. その後、タイマー開始メッセージを伝えます：

    ```cpp
    say(begin_message);
    ```

1. この関数の最後で、タイマーを開始します：

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    これによりタイマーが開始されます。タイマーはミリ秒単位で設定されるため、合計秒数に 1,000 を掛けてミリ秒に変換します。 `timerExpired` 次の関数をコールバックとして渡し、 `end_message` をコールバックに渡す引数として渡します。このコールバックが受け取る引数は `void *` つだけなので、文字列は適切な形式に変換されます。

1. 最後に、タイマーを <em>刻む</em>, 必要があります。これは `loop` 関数で行います。次のコードを `loop` 関数の最後に追加します：

    ```cpp
    timer.tick();
    ```

1. このコードをビルドして Wio Terminal にアップロードし、シリアルモニターで動作を確認してください。シリアルモニターに `Ready` と表示されたら、C ボタン (電源スイッチに最も近い、左側のボタン)を押して話してください。4 秒間の音声が録音され、テキストに変換された後、関数アプリに送信されてタイマーが設定されます。関数アプリがローカルで実行されていることを確認してください。

    タイマーの開始時と終了時に、そのことが表示されます。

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

> 💁 このコードは [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) フォルダーにあります。

😀 タイマープログラムは正常に動作しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->