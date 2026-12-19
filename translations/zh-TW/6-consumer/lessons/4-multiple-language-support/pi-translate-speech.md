# 翻譯語音 - Raspberry Pi

在本課程的這個部分，您將撰寫程式碼，使用翻譯工具服務翻譯文字。

## 使用翻譯工具服務將文字轉換成語音

語音服務 REST API 不支援直接翻譯；您可以改用翻譯工具服務，翻譯語音轉文字服務產生的文字，以及語音回應的文字。此服務提供 REST API，可供您翻譯文字。

### 任務 - 使用翻譯工具資源翻譯文字

1. 您的智慧計時器會設定兩種語言：用來訓練 LUIS 的伺服器語言 (相同的語言也用於建立要對使用者說出的訊息)，以及使用者所說的語言。更新 `language` 變數，使其成為使用者所說的語言，並新增名為 `server_language` 的變數，代表用來訓練 LUIS 的語言：

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    將 `<user language>` 替換為您將使用的語言的地區設定名稱，例如 `fr-FR` 代表法文，或 `zn-HK` 代表廣東話。

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/zh-TW/bing-translate.348aa796d6efe2a9.webp)

1. 在 `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    將 `<key>` 替換為翻譯工具服務資源的 API 金鑰。

1. 在 `say` 函式上方，定義一個 `translate_text` 函式，將文字從伺服器語言翻譯成使用者語言：

    ```python
    def translate_text(text, from_language, to_language):
    ```

    此函式會接收來源語言和目標語言；您的應用程式在辨識語音時需要將文字從使用者語言轉換成伺服器語言，並在提供語音回饋時將文字從伺服器語言轉換成使用者語言。

1. 在此函式中，定義 REST API 呼叫的 URL 和標頭：

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    此 API 的 URL 不限定特定位置，而是透過標頭傳入位置。API 金鑰會直接使用，因此不同於語音服務，無須向權杖發行 API 取得存取權杖。

1. 在下方定義呼叫的參數和本文：

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    此 `params` 會定義要傳遞給 API 呼叫的參數，並傳入來源語言和目標語言。這個呼叫會將 `from` 語言的文字翻譯成 `to` 語言。

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. 呼叫 REST API 並取得回應：

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    傳回的回應是 JSON 陣列，其中有一個項目包含翻譯內容。此項目包含一個陣列，內有本文中傳入所有項目的翻譯。

    ```json
    [
        {
            "translations": [
                {
                    "text": "Set a 2 minute 27 second timer.",
                    "to": "en"
                }
            ]
        }
    ]
    ```

1. 傳回陣列中第一個項目的第一筆翻譯中的 `test` 屬性：

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. 更新 `while True` 迴圈，將呼叫 `convert_speech_to_text` 所取得的文字從使用者語言翻譯成伺服器語言：

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    此程式碼也會將文字的原文和譯文列印到主控台。

1. 更新 `say` 函式，將要說出的文字從伺服器語言翻譯成使用者語言：

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    此程式碼也會將文字的原文和譯文列印到主控台。

1. 執行程式碼。確認函式應用程式正在執行，然後以使用者語言提出計時器要求；您可以自己說出該語言，也可以使用翻譯應用程式。

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py
    Connecting
    Connected
    Using voice fr-FR-DeniseNeural
    Original: Définir une minuterie de 2 minutes et 27 secondes.
    Translated: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 由於不同語言的表達方式各異，翻譯結果可能會與您提供給 LUIS 的範例略有不同。如果是這種情況，請在 LUIS 中新增更多範例、重新訓練，然後重新發佈模型。

> 您可以在 [code/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) 資料夾中找到這段程式碼。

😀 您的多語言計時器程式大功告成!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
此文件已使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們努力追求準確性，但請注意自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應視為權威來源。對於關鍵資訊，建議採用專業人工翻譯。我們不對因使用此翻譯所產生的任何誤解或誤譯承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->