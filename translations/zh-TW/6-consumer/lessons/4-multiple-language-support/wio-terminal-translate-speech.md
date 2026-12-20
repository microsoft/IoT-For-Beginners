# 翻譯語音 - Wio Terminal

在本課程的這個部分，你將編寫程式碼，使用翻譯工具服務翻譯文字。

## 使用翻譯工具服務將文字轉換為語音

語音服務 REST API 不支援直接翻譯，因此你可以使用翻譯工具服務，翻譯語音轉文字服務產生的文字，以及口述回應的文字。此服務提供 REST API，可用來翻譯文字；為了讓使用方式更簡單，我們會在 Functions 應用程式中再以另一個 HTTP 觸發程序包裝此 API。

### 任務 - 建立無伺服器函式來翻譯文字

1. 開啟你的 `smart-timer-trigger` 專案，並在 VS Code 中開啟終端機，確認虛擬環境已啟用。如果尚未啟用，請關閉並重新建立終端機。

1. 開啟 `local.settings.json` 檔案，並新增翻譯工具 API 金鑰和位置的設定：

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    將 `<key>` 取代為翻譯工具服務資源的 API 金鑰。將 `<location>` 取代為你建立翻譯工具服務資源時使用的位置。

1. 在此應用程式中新增名為 `translate-text` 的 HTTP 觸發程序，請在 Functions 應用程式專案的根資料夾中，於 VS Code 終端機執行下列命令：

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    這會建立名為 `translate-text`.

1. 的 HTTP 觸發程序。請將 `__init__.py` 資料夾中的 `translate-text` 檔案內容替換為以下內容：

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

    此程式碼會從 HTTP 要求中擷取文字和語言。接著，它會向翻譯工具 REST API 發出要求，將語言做為 URL 參數，並將要翻譯的文字放在本文中。最後會傳回翻譯結果。

1. 在本機執行 Functions 應用程式。接著，你可以像測試 `text-to-timer` HTTP 觸發程序時一樣，使用 curl 等工具呼叫此函式。請務必以 JSON 本文傳入要翻譯的文字和語言：

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    此範例會將 *Définir une minuterie de 30 secondes* 從法文翻譯成美式英文。它會傳回 *Set a 30-second timer*.

> 💁 你可以在 [程式碼/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) 資料夾中找到此程式碼。

### 任務 - 使用翻譯工具函式翻譯文字

1. 如果尚未開啟，請在 VS Code 中開啟 `smart-timer` 專案。

1. 你的智慧計時器會設定兩種語言：用來訓練 LUIS 的伺服器語言 (相同的語言也會用來建立要對使用者說出的訊息)，以及使用者所說的語言。請更新 `LANGUAGE` 中的常數，將其設為使用者所說的語言，並新增名為 `config.h` 的常數，代表用來訓練 LUIS 的語言。這些常數位於 `SERVER_LANGUAGE` 標頭檔中：

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    將 `<user language>` 取代為你將使用的語言地區設定名稱，例如 `fr-FR` 代表法文，或 `zn-HK` 代表粵語。

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/zh-TW/bing-translate.348aa796d6efe2a9.webp)

1. 在 `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    下方新增翻譯工具 API 金鑰和位置。將 `<KEY>` 取代為翻譯工具服務資源的 API 金鑰。將 `<LOCATION>` 取代為你建立翻譯工具服務資源時使用的位置。

1. 在 `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    下方新增翻譯工具觸發程序 URL。將 `<URL>` 取代為你函式應用程式中 `translate-text` HTTP 觸發程序的 URL。這會與 `TEXT_TO_TIMER_FUNCTION_URL`的值相同，但函式名稱會是 `translate-text` 而不是 `text-to-timer`.

1. 在 `src` 資料夾中新增名為 `text_translator.h`.

1. 的新 `text_translator.h` 標頭檔，這個檔案會包含用來翻譯文字的類別。請在此檔案中加入以下內容來宣告此類別：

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

    此處宣告了 `TextTranslator` 類別，以及此類別的一個執行個體。此類別有一個欄位，用來存放 WiFi 用戶端。

1. 在此類別的 `public` 區段中，新增一個翻譯文字的方法：

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    此方法會接收要翻譯的來源語言和目標語言。處理語音時，語音會從使用者語言翻譯為 LUIS 伺服器語言；提供回應時，則會從 LUIS 伺服器語言翻譯為使用者的語言。

1. 在此方法中，新增程式碼來建構 JSON 本文，其中包含要翻譯的文字和語言：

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

1. 在下方新增以下程式碼，將本文傳送至無伺服器函式應用程式：

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. 接著，新增取得回應的程式碼：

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

1. 最後，新增關閉連線並傳回翻譯文字的程式碼：

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### 任務 - 翻譯辨識出的語音和回應

1. 開啟 `main.cpp` 檔案。

1. 在檔案頂端新增 include 指示詞，以納入 `TextTranslator` 類別的標頭檔：

    ```cpp
    #include "text_translator.h"
    ```

1. 設定或計時器到期時所說的文字需要翻譯。若要完成這項操作，請將以下內容新增為 `say` 函式的第一行：

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    這會將文字翻譯成使用者的語言。

1. 在 `processAudio` 函式中，會透過 `String text = speechToText.convertSpeechToText();` 呼叫從擷取的音訊中取得文字。在此呼叫之後，請翻譯文字：

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    這會將文字從使用者的語言翻譯成伺服器使用的語言。

1. 建置此程式碼，將它上傳到 Wio Terminal，並透過序列監視器進行測試。當你在序列監視器中看到 `Ready` 時，按下 C 按鈕 (也就是左側、最靠近電源開關的按鈕)，然後說話。請確保你的函式應用程式正在執行，並以使用者的語言要求設定計時器；你可以親自說出該語言，也可以使用翻譯應用程式。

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

> 💁 你可以在 [程式碼/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) 資料夾中找到此程式碼。

😀 你的多語言計時器程式大功告成!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->