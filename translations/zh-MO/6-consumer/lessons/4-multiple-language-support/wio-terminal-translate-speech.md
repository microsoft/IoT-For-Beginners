# 翻譯語音 - Wio Terminal

在本課程的這部分，您將編寫程式碼，使用翻譯器服務翻譯文字。

## 使用翻譯器服務將文字轉換為語音

語音服務 REST API 不支援直接翻譯，因此您可以使用 Translator 服務，翻譯語音轉文字服務產生的文字，以及語音回應的文字。此服務提供可用於翻譯文字的 REST API，但為了方便使用，我們會在函式應用程式中將它包裝在另一個 HTTP 觸發程序內。

### 工作 - 建立無伺服器函式以翻譯文字

1. 開啟您的 `smart-timer-trigger` VS Code 專案，並開啟終端機，確保虛擬環境已啟用。如果沒有，請終止並重新建立終端機。

1. 開啟 `local.settings.json` 檔案，並加入 Translator API 金鑰和位置的設定：

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    將 `<key>` 替換為 Translator 服務資源的 API 金鑰。將 `<location>` 替換為建立 Translator 服務資源時使用的位置。

1. 為此應用程式新增一個名為 `translate-text` 的 HTTP 觸發程序，請在函式應用程式專案的根資料夾中，使用 VS Code 終端機執行以下命令：

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    這會建立名為 `translate-text`.

1. 的 HTTP 觸發程序。將 `__init__.py` 資料夾中的 `translate-text` 檔案內容替換為以下內容：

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

    此程式碼會從 HTTP 要求擷取文字和語言。接着，它會向 Translator REST API 傳送要求，將語言作為 URL 參數，並將要翻譯的文字作為主體。最後會傳回翻譯結果。

1. 在本機執行函式應用程式。然後，您可以使用 curl 等工具呼叫它，方式與測試您的 `text-to-timer` HTTP 觸發程序相同。請確保以 JSON 主體傳送要翻譯的文字和語言：

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    此範例會將 *設定 30 秒計時器* 由法文翻譯為美式英文。它會傳回 *設定 30 秒計時器*.

> 💁 您可以在 [程式碼/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) 資料夾中找到此程式碼。

### 工作 - 使用 Translator 函式翻譯文字

1. 如果尚未開啟，請在 VS Code 中開啟 `smart-timer` 專案。

1. 您的智能計時器會設定兩種語言 - 用於訓練 LUIS 的伺服器語言 (同一種語言也用於建立要向使用者說出的訊息)，以及使用者所說的語言。更新 `LANGUAGE` 常數，將 `config.h` 標頭檔案中的語言設定為使用者所說的語言，並新增名為 `SERVER_LANGUAGE` 的常數，以指定用於訓練 LUIS 的語言：

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    將 `<user language>` 替換為您要說話所用語言的地區名稱，例如 `fr-FR` 代表法文，或 `zn-HK` 代表廣東話。

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/zh-MO/bing-translate.348aa796d6efe2a9.webp)

1. 在 `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    下方加入 Translator API 金鑰和位置。將 `<KEY>` 替換為 Translator 服務資源的 API 金鑰。將 `<LOCATION>` 替換為建立 Translator 服務資源時使用的位置。

1. 在 `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    下方加入 Translator 觸發程序 URL。將 `<URL>` 替換為您函式應用程式中 `translate-text` HTTP 觸發程序的 URL。這會與 `TEXT_TO_TIMER_FUNCTION_URL`的值相同，但函式名稱為 `translate-text` 而不是 `text-to-timer`.

1. 在 `src` 資料夾中新增名為 `text_translator.h`.

1. 的新 `text_translator.h` 標頭檔案，當中會包含用於翻譯文字的類別。請在此檔案中加入以下內容以宣告此類別：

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

    這會宣告 `TextTranslator` 類別，以及此類別的一個實例。此類別只有一個 WiFi 用戶端欄位。

1. 在此類別的 `public` 部分，加入一個翻譯文字的方法：

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    此方法會接收來源語言和目標語言。處理語音時，語音會由使用者語言翻譯成 LUIS 伺服器語言；回應時，則會由 LUIS 伺服器語言翻譯成使用者語言。

1. 在此方法中，加入程式碼以建立 JSON 主體，當中包含要翻譯的文字和語言：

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

1. 在此程式碼下方，加入以下程式碼，將主體傳送至無伺服器函式應用程式：

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. 接着，加入取得回應的程式碼：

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

1. 最後，加入關閉連線並傳回翻譯文字的程式碼：

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### 工作 - 翻譯識別出的語音和回應

1. 開啟 `main.cpp` 檔案。

1. 在檔案頂部加入 include 指示詞，以引用 `TextTranslator` 類別的標頭檔案：

    ```cpp
    #include "text_translator.h"
    ```

1. 設定或到期計時器時所說出的文字需要翻譯。為此，請將以下內容加入 `say` 函式的第一行：

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    這會將文字翻譯成使用者的語言。

1. 在 `processAudio` 函式中，會透過 `String text = speechToText.convertSpeechToText();` 呼叫從擷取的音訊中取得文字。在此呼叫之後，翻譯文字：

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    這會將文字由使用者的語言翻譯成伺服器所用的語言。

1. 建置此程式碼，將它上載至 Wio Terminal，然後透過序列監視器進行測試。當您在序列監視器中看到 `Ready` 時，按下 C 按鈕 (即最靠近電源開關的左側按鈕)，然後說話。確保您的函式應用程式正在執行，並以使用者語言提出計時器要求；您可以自行說該語言，或使用翻譯應用程式。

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

> 💁 您可以在 [程式碼/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) 資料夾中找到此程式碼。

😀 您的多語言計時器程式成功了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->