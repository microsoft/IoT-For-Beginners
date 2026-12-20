# 翻譯語音 - 虛擬 IoT 裝置

在本課程的這部分，您將編寫程式碼，使用語音服務將語音轉換為文字時翻譯語音，然後使用 Translator 服務翻譯文字，再產生語音回應。

## 使用語音服務翻譯語音

語音服務不但可以將語音轉換為相同語言的文字，也可以將輸出翻譯成其他語言。

### 工作 - 使用語音服務翻譯語音

1. 在 VS Code 中開啟 `smart-timer` 專案，並確保終端機已載入虛擬環境。

1. 在現有的匯入陳述式下方加入以下匯入陳述式：

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    這會匯入用於翻譯語音的類別，以及一個 `requests` 程式庫，稍後在本課程中會用來呼叫 Translator 服務。

1. 您的智能計時器會設定 2 種語言 - 用來訓練 LUIS 的伺服器語言 (也會使用相同語言來建立向使用者說出的訊息)，以及使用者所說的語言。請更新 `language` 變數，將其設為使用者所說的語言，並新增一個名為 `server_language` 的變數，用來指定訓練 LUIS 時使用的語言：

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    將 `<user language>` 替換為您將使用的語言的地區名稱，例如 `fr-FR` 代表法語，或 `zn-HK` 代表廣東話。

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/zh-MO/bing-translate.348aa796d6efe2a9.webp)

1. 將 `recognizer_config` 和 `recognizer` 宣告替換為以下內容：

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    這會建立翻譯設定，以辨識使用者語言的語音，並建立使用者語言和伺服器語言的翻譯。接著，它會使用此設定建立翻譯辨識器，即一種可將語音辨識輸出翻譯成多種語言的語音辨識器。

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. 更新 `recognized` 函數，將函數的全部內容替換為以下內容：

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    此程式碼會檢查辨識事件是否因語音已翻譯而觸發 (此事件也可能在其他情況下觸發，例如語音已辨識但未翻譯時)。如果語音已翻譯，程式碼便會在 `args.result.translations` 字典中找出與伺服器語言相符的翻譯。

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. 執行此程式碼來測試翻譯。確保函數應用程式正在執行，然後以使用者語言要求設定計時器；您可以親自說出該語言，或使用翻譯應用程式。

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## 使用 Translator 服務翻譯文字

語音服務不支援將文字翻譯回語音，因此您可以使用 Translator 服務翻譯文字。此服務提供 REST API，供您翻譯文字。

### 工作 - 使用 Translator 資源翻譯文字

1. 在 `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    下方加入 Translator API 金鑰 `<key>` 替換為 Translator 服務資源的 API 金鑰。

1. 在 `say` 函數上方，定義一個 `translate_text` 函數，用來將文字從伺服器語言翻譯成使用者語言：

    ```python
    def translate_text(text):
    ```

1. 在此函數內，定義 REST API 呼叫的 URL 和標頭：

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    此 API 的 URL 並不會因位置而異，而是透過標頭傳入位置。API 金鑰會直接使用，因此不像語音服務，無需從權杖簽發者 API 取得存取權杖。

1. 在這段程式碼下方，定義呼叫的參數和本文：

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    此 `params` 會定義要傳遞給 API 呼叫的參數，並傳入來源語言和目標語言。此呼叫會將 `from` 語言的文字翻譯成 `to` 語言。

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. 呼叫 REST API 並取得回應：

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    傳回的回應是 JSON 陣列，其中有一個項目包含翻譯內容。此項目包含一個陣列，列出本文中所有項目的翻譯。

    ```json
    [
        {
            "translations": [
                {
                    "text": "Chronométrant votre minuterie de 2 minutes 27 secondes.",
                    "to": "fr"
                }
            ]
        }
    ]
    ```

1. 傳回陣列中第一個項目的第一個翻譯的 `test` 屬性：

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. 更新 `say` 函數，在產生 SSML 之前先翻譯要說出的文字：

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    此程式碼也會將原文和譯文列印到主控台。

1. 執行程式碼。確保函數應用程式正在執行，然後以使用者語言要求設定計時器；您可以親自說出該語言，或使用翻譯應用程式。

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 由於不同語言表達同一意思的方式各異，您取得的翻譯可能會與提供給 LUIS 的範例稍有不同。如果出現這種情況，請在 LUIS 加入更多範例，重新訓練模型，然後再次發佈模型。

> 💁 您可以在 [程式碼/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) 資料夾中找到此程式碼。

😀 您的多語言計時器程式已成功完成!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件使用 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 進行翻譯。雖然我們力求準確，但請注意，自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議尋求專業人工翻譯。我們不對因使用本翻譯而引起的任何誤解或曲解承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->