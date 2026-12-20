# 音声の翻訳 - Wio Terminal

このレッスンでは、翻訳サービスを使ってテキストを翻訳するコードを作成します。

## 翻訳サービスを使ってテキストを音声に変換する

音声サービスの REST API は直接の翻訳をサポートしていません。その代わりに、Translator サービスを使って、音声テキスト変換サービスが生成したテキストと、読み上げる応答のテキストを翻訳できます。このサービスには、テキストの翻訳に使用できる REST API がありますが、使いやすくするために、関数アプリ内の別の HTTP トリガーでラップします。

### タスク - テキストを翻訳するサーバーレス関数を作成する

1. お使いの `smart-timer-trigger` プロジェクトを VS Code で開き、仮想環境が有効になっていることを確認しながらターミナルを開きます。有効でない場合は、ターミナルを終了して再作成してください。

1. 次の `local.settings.json` ファイルを開き、Translator API キーとリージョンの設定を追加します：

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    次の値を `<key>` Translator サービス リソースの API キーに置き換えます。次の値を `<location>` Translator サービス リソースの作成時に使用したリージョンに置き換えます。

1. このアプリに、次の名前の新しい HTTP トリガーを追加します： `translate-text` 関数アプリ プロジェクトのルート フォルダーにある VS Code ターミナル内で、次のコマンドを実行します：

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    これにより、次の名前の HTTP トリガーが作成されます： `translate-text`.

1. 次の `__init__.py` フォルダーにある `translate-text` ファイルの内容を、以下のものに置き換えます：

    ```python
    import logging
    import os
    import requests
    
    import azure.functions as func
    
    location = os.environ['TRANSLATOR_LOCATION']
    translator_key = os.environ['TRANSLATOR_KEY']
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        from_language = req_body['from_language']
        to_language = req_body['to_language']
        text = req_body['text']
        
        logging.info(f'Translating {text} from {from_language} to {to_language}')
    
        url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'
    
        headers = {
            'Ocp-Apim-Subscription-Key': translator_key,
            'Ocp-Apim-Subscription-Region': location,
            'Content-type': 'application/json'
        }
    
        params = {
            'from': from_language,
            'to': to_language
        }
    
        body = [{
            'text' : text
        }]
        
        response = requests.post(url, headers=headers, params=params, json=body)
        return func.HttpResponse(response.json()[0]['translations'][0]['text'])
    ```

    このコードは、HTTP リクエストからテキストと言語を抽出します。次に、言語を URL のパラメーターとして、翻訳するテキストを本文として渡し、Translator REST API にリクエストを送信します。最後に、翻訳結果を返します。

1. 関数アプリをローカルで実行します。その後、テキストを翻訳するには、テストしたときと同じように curl などのツールを使って、次の `text-to-timer` HTTP トリガーを呼び出せます。翻訳するテキストと言語を JSON 本文に含めてください：

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    この例では、次の文を翻訳します：「 *30秒のタイマーを設定する* 」をフランス語から米国英語に翻訳します。結果は次のとおりです：「 *30秒のタイマーを設定する*.

> 💁 このコードは、 [code/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) フォルダーにあります。

### タスク - Translator 関数を使ってテキストを翻訳する

1. 次の `smart-timer` プロジェクトを、まだ開いていない場合は VS Code で開きます。

1. スマートタイマーには 2 つの言語が設定されます。1 つは LUIS のトレーニングに使用したサーバーの言語 (（ユーザーに読み上げるメッセージの作成にも同じ言語を使用します）)。もう 1 つはユーザーが話す言語です。次の `LANGUAGE` 定数を `config.h` ヘッダー ファイル内でユーザーが話す言語に設定し、LUIS のトレーニングに使用した言語を表す新しい定数を `SERVER_LANGUAGE` 追加します：

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    次の値を `<user language>` 話す言語のロケール名に置き換えます。たとえば、 `fr-FR` フランス語の場合、または `zn-HK` 広東語の場合です。

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/ja/bing-translate.348aa796d6efe2a9.webp)

1. Translator API キーとリージョンを、次の項目の下に追加します： `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    次の値を `<KEY>` Translator サービス リソースの API キーに置き換えます。次の値を `<LOCATION>` Translator サービス リソースの作成時に使用したリージョンに置き換えます。

1. Translator トリガーの URL を、次の項目の下に追加します： `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    次の値を `<URL>` 関数アプリの `translate-text` HTTP トリガーの URL に置き換えます。これは、 `TEXT_TO_TIMER_FUNCTION_URL`の値と同じですが、関数名が `translate-text` ではなく `text-to-timer`.

1. フォルダーに新しいファイルを `src` という名前で追加します。 `text_translator.h`.

1. この新しい `text_translator.h` ヘッダー ファイルには、テキストを翻訳するクラスが含まれます。このファイルに以下を追加して、このクラスを宣言します：

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    
    class TextTranslator
    {
    public:   
    private:
        WiFiClient _client;
    };
    
    TextTranslator textTranslator;
    ```

    これは `TextTranslator` クラスを宣言し、このクラスのインスタンスも定義します。このクラスには、Wi-Fi クライアント用のフィールドが 1 つあります。

1. このクラスの `public` セクションに、テキストを翻訳するメソッドを追加します：

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    このメソッドは、翻訳元の言語と翻訳先の言語を受け取ります。音声を処理するときはユーザーの言語から LUIS サーバーの言語に翻訳し、応答を返すときは LUIS サーバーの言語からユーザーの言語に翻訳します。

1. このメソッドに、翻訳するテキストと言語を含む JSON 本文を構築するコードを追加します：

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;
    doc["from_language"] = from_language;
    doc["to_language"] = to_language;

    String body;
    serializeJson(doc, body);

    Serial.print("Translating ");
    Serial.print(text);
    Serial.print(" from ");
    Serial.print(from_language);
    Serial.print(" to ");
    Serial.print(to_language);
    ```

1. この下に、本文をサーバーレス関数アプリに送信する次のコードを追加します：

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. 次に、応答を取得するコードを追加します：

    ```cpp
    String translated_text = "";

    if (httpResponseCode == 200)
    {
        translated_text = httpClient.getString();
        Serial.print("Translated: ");
        Serial.println(translated_text);
    }
    else
    {
        Serial.print("Failed to translate text - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. 最後に、接続を閉じて翻訳されたテキストを返すコードを追加します：

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### タスク - 認識した音声と応答を翻訳する

1. 次の `main.cpp` ファイルを開きます。

1. ファイルの先頭に、次のクラスの `TextTranslator` ヘッダー ファイルに対する include ディレクティブを追加します：

    ```cpp
    #include "text_translator.h"
    ```

1. タイマーの設定時やタイマーの期限切れ時に読み上げるテキストは、翻訳する必要があります。そのため、次のコードを `say` 関数の最初の行として追加します：

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    これにより、テキストがユーザーの言語に翻訳されます。

1. 次の `processAudio` 関数では、キャプチャした音声から、次の `String text = speechToText.convertSpeechToText();` 呼び出しを使ってテキストを取得します。この呼び出しの後に、テキストを翻訳します：

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    これにより、テキストがユーザーの言語からサーバーで使用される言語に翻訳されます。

1. このコードをビルドして Wio Terminal にアップロードし、シリアル モニターからテストします。シリアル モニターに `Ready` が表示されたら、C ボタンを押します。 (電源スイッチに最も近い、左側のボタンです)。関数アプリが実行中であることを確認し、ユーザーの言語でタイマーをリクエストします。その言語を自分で話すか、翻訳アプリを使ってください。

    ```output
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Définir une minuterie de 2 minutes 27 secondes.","Offset":9600000,"Duration":40400000}
    Translating Définir une minuterie de 2 minutes 27 secondes. from fr-FR to en-US
    Translated: Set a timer of 2 minutes 27 seconds.
    Set a timer of 2 minutes 27 seconds.
    {"seconds": 147}
    Translating 2 minute 27 second timer started. from en-US to fr-FR
    Translated: 2 minute 27 seconde minute a commencé.
    2 minute 27 seconde minute a commencé.
    Translating Times up on your 2 minute 27 second timer. from en-US to fr-FR
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

> 💁 このコードは、 [code/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) フォルダーにあります。

😀 多言語対応タイマー プログラムが完成しました!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責事項**：
本書類は AI 翻訳サービス [Co-op Translator](https://github.com/Azure/co-op-translator) を使用して翻訳されています。正確性を期していますが、自動翻訳には誤りや不正確な部分が含まれる可能性があることをご承知おきください。原文の原語版が正式な情報源とみなされるべきです。重要な情報については、専門の人間による翻訳を推奨します。本翻訳の利用により生じたいかなる誤解や解釈違いについても、当方は責任を負いかねます。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->