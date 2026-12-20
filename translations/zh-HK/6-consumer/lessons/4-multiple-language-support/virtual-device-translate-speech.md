# 翻譯語音 - Virtual IoT Device

在本部分課程中，你會編寫程式碼，使用語音服務將語音轉換成文字時翻譯語音，然後使用 Translator 服務翻譯文字，再產生語音回應。

## 使用語音服務翻譯語音

語音服務不但可以將語音轉換成相同語言的文字，亦可以將輸出翻譯成其他語言。

### 工作 - 使用語音服務翻譯語音

1. 開啟 `smart-timer` 專案，並確保終端機已載入虛擬環境。

1. 在現有的匯入陳述式下方加入以下匯入陳述式：

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    這會匯入用於翻譯語音的類別，以及一個 `requests` 程式庫，稍後會在本課程中用來呼叫 Translator 服務。

1. 你的智能計時器會設定兩種語言 - 用來訓練 LUIS 的伺服器語言 (同一種語言亦會用來建立要向使用者說出的訊息)，以及使用者所說的語言。更新 `language` 變數，將其設為使用者會說的語言，並新增一個名為 `server_language` 的變數，用來設定訓練 LUIS 時使用的語言：

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    將 `<user language>` 替換成你會用來說話的語言地區設定名稱，例如 `fr-FR` 法文的 `zn-HK` 或廣東話的

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/zh-HK/bing-translate.348aa796d6efe2a9.webp)

1. 將 `recognizer_config` 和 `recognizer` 宣告替換成以下內容：

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    這會建立翻譯設定，以識別使用者語言的語音，並建立使用者語言和伺服器語言的翻譯。然後，它會使用此設定建立翻譯辨識器 - 一種可以將語音辨識輸出翻譯成多種語言的語音辨識器。

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. 更新 `recognized` 函式，將函式的全部內容替換成以下內容：

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    此程式碼會檢查已辨識事件是否因語音已翻譯而觸發 (此事件亦可能在其他情況下觸發，例如語音已被辨識但未有翻譯)。如果語音已翻譯，它會在 `args.result.translations` 字典中找出符合伺服器語言的翻譯。

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. 執行此程式碼以測試翻譯。確保函式應用程式正在執行，然後使用者語言提出計時器要求；你可以親自說出該語言，或使用翻譯應用程式。

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## 使用翻譯工具服務翻譯文字

語音服務不支援將文字翻譯成語音，因此你可以使用 Translator 服務來翻譯文字。此服務提供 REST API，可用來翻譯文字。

### 工作 - 使用 Translator 資源翻譯文字

1. 在 `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    下方加入 Translator API 金鑰 `<key>` 替換成 Translator 服務資源的 API 金鑰。

1. 在 `say` 函式上方，定義一個 `translate_text` 函式，用來將文字由伺服器語言翻譯成使用者語言：

    ```python
    def translate_text(text):
    ```

1. 在此函式內，定義 REST API 呼叫的 URL 和標頭：

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    此 API 的 URL 不會因位置而異，而是透過標頭傳入位置。API 金鑰會直接使用，因此與語音服務不同，無須從權杖發行者 API 取得存取權杖。

1. 在此下方定義呼叫所需的參數和本文：

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    此 `params` 會定義要傳入 API 呼叫的參數，並傳入來源語言和目標語言。此呼叫會將 `from` 語言的文字翻譯成 `to` 語言。

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. 呼叫 REST API 並取得回應：

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    傳回的回應是 JSON 陣列，其中有一個項目包含翻譯內容。此項目包含一個陣列，列出本文中傳入的所有項目的翻譯。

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

1. 傳回 `test` 陣列中第一個項目的第一個翻譯的屬性：

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. 更新 `say` 函式，在產生 SSML 前翻譯要說出的文字：

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    此程式碼亦會在主控台列印原文和譯文。

1. 執行程式碼。確保函式應用程式正在執行，然後使用者語言提出計時器要求；你可以親自說出該語言，或使用翻譯應用程式。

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

    > 💁 由於不同語言的表達方式各異，你可能會得到與提供給 LUIS 的範例稍有不同的翻譯。如果遇到這種情況，請在 LUIS 加入更多範例，重新訓練，然後重新發佈模型。

> 💁 你可以在 [程式碼/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) 資料夾中找到此程式碼。

😀 你的多語言計時器程式已成功完成!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**免責聲明**：
本文件由 AI 翻譯服務 [Co-op Translator](https://github.com/Azure/co-op-translator) 翻譯而成。雖然我們致力於確保準確性，但請注意，機器自動翻譯可能包含錯誤或不準確之處。原始文件的母語版本應被視為權威來源。對於重要資訊，建議進行專業人工翻譯。我們不對因使用本翻譯而產生的任何誤解或誤釋承擔責任。
<!-- CO-OP TRANSLATOR DISCLAIMER END -->