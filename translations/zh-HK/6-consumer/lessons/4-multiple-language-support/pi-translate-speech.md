# 翻譯語音 - Raspberry Pi

在本部分課程中，你會編寫程式碼，使用翻譯工具服務翻譯文字。

## 使用翻譯工具服務將文字轉換為語音

語音服務 REST API 不支援直接翻譯，因此你可以使用 Translator 服務，翻譯語音轉文字服務產生的文字，以及口頭回應的文字。此服務提供可用來翻譯文字的 REST API。

### 工作 - 使用 Translator 資源翻譯文字

1. 你的智能計時器會設定兩種語言：用來訓練 LUIS 的伺服器語言 (同一種語言亦會用來建立要向使用者說出的訊息)，以及使用者所講的語言。更新 `language` 變數，令它代表使用者會使用的語言，並新增一個名為 `server_language` 的變數，代表用來訓練 LUIS 的語言：

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    將 `<user language>` 取代為你將會使用的語言所對應的地區設定名稱，例如 `fr-FR` 法文的 `zn-HK` 或廣東話的。

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/zh-HK/bing-translate.348aa796d6efe2a9.webp)

1. 在以下位置新增 Translator API 金鑰： `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    將 `<key>` 取代為 Translator 服務資源的 API 金鑰。

1. 在 `say` 函式上方，定義一個 `translate_text` 函式，將文字由伺服器語言翻譯成使用者語言：

    ```python
    def translate_text(text, from_language, to_language):
    ```

    這個函式會接收來源語言和目標語言作為參數。你的應用程式需要在識別語音時，將文字由使用者語言轉換成伺服器語言；提供語音回饋時，則將文字由伺服器語言轉換成使用者語言。

1. 在此函式中，定義 REST API 呼叫的 URL 和標頭：

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    此 API 的 URL 不受位置影響，而是透過標頭傳入位置。API 金鑰會直接使用，因此與語音服務不同，無須從權杖簽發者 API 取得存取權杖。

1. 在以下位置定義呼叫的參數和主體：

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    此 `params` 會定義要傳入 API 呼叫的參數，並傳入來源語言和目標語言。此呼叫會將 `from` 語言的文字翻譯成 `to` 語言。

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. 呼叫 REST API，並取得回應：

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    傳回的回應是一個 JSON 陣列，其中有一個項目包含翻譯結果。此項目有一個陣列，內含主體中所有項目的翻譯結果。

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

1. 傳回 `test` 屬性，即陣列中第一個項目的第一個翻譯結果：

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. 更新 `while True` 迴圈，將呼叫傳入的文字由使用者語言翻譯成 `convert_speech_to_text` 伺服器語言：

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    此程式碼亦會在主控台列印原文和譯文。

1. 更新 `say` 函式，將要說出的文字由伺服器語言翻譯成使用者語言：

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    此程式碼亦會在主控台列印原文和譯文。

1. 執行程式碼。確保函式應用程式正在執行，然後以使用者語言要求設定計時器；你可以親自說出該語言，亦可使用翻譯應用程式。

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

    > 💁 由於不同語言有不同的表達方式，你得到的譯文可能會與提供給 LUIS 的範例略有不同。如果是這樣，請在 LUIS 加入更多範例、重新訓練，然後重新發佈模型。

> 💁 你可以在 [程式碼/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) 資料夾中找到此程式碼。

😀 你的多語言計時器程式成功了!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->