# Перевод речи — виртуальное устройство IoT

В этой части урока вы напишете код для перевода речи при преобразовании её в текст с помощью службы распознавания речи, а затем переведёте текст с помощью службы Translator перед созданием голосового ответа.

## Использование службы распознавания речи для перевода речи

Служба распознавания речи может не только преобразовывать речь в текст на том же языке, но и переводить полученный текст на другие языки.

### Задание — используйте службу распознавания речи для перевода речи

1. Откройте `smart-timer` проект в VS Code и убедитесь, что виртуальная среда активирована в терминале.

1. Добавьте следующие инструкции импорта после существующих:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    Это импортирует классы, используемые для перевода речи, и библиотеку `requests` которая будет использоваться позже в этом уроке для вызова службы Translator.

1. Для вашего умного таймера будут заданы 2 языка: язык сервера, использованный для обучения LUIS (этот же язык также используется для формирования сообщений, которые будут произноситься пользователю), и язык, на котором говорит пользователь. Измените `language` переменную, чтобы в ней был указан язык, на котором будет говорить пользователь, и добавьте новую переменную с именем `server_language` для языка, использованного для обучения LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Замените `<user language>` на название локали языка, на котором вы будете говорить, например `fr-FR` для французского языка или `zn-HK` для кантонского языка.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/ru/bing-translate.348aa796d6efe2a9.webp)

1. Замените `recognizer_config` и `recognizer` объявления следующим кодом:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    Так создаётся конфигурация перевода для распознавания речи на языке пользователя и создания переводов на языках пользователя и сервера. Затем эта конфигурация используется для создания распознавателя перевода — распознавателя речи, который может переводить результаты распознавания речи на несколько языков.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. Обновите `recognized` функцию, заменив её содержимое целиком следующим кодом:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    Этот код проверяет, было ли событие распознанной речи вызвано тем, что речь была переведена (это событие может срабатывать и в других случаях, например, когда речь распознана, но не переведена). Если речь была переведена, он находит перевод в словаре `args.result.translations` для языка сервера.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. Запустите этот код, чтобы проверить переводы. Убедитесь, что приложение-функция запущено, и запросите таймер на языке пользователя — либо говорите на этом языке сами, либо воспользуйтесь приложением для перевода.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Перевод текста с помощью службы Translator

Служба распознавания речи не поддерживает перевод текста с последующим преобразованием в речь. Вместо этого для перевода текста можно использовать службу Translator. У этой службы есть REST API, который можно использовать для перевода текста.

### Задание — используйте ресурс Translator для перевода текста

1. Добавьте ключ API Translator под `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Замените `<key>` на ключ API ресурса службы Translator.

1. Над `say` функцией определите `translate_text` функцию, которая будет переводить текст с языка сервера на язык пользователя:

    ```python
    def translate_text(text):
    ```

1. Внутри этой функции задайте URL-адрес и заголовки для вызова REST API:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL-адрес этого API не зависит от расположения, вместо этого расположение передаётся в заголовке. Ключ API используется напрямую, поэтому, в отличие от службы распознавания речи, получать маркер доступа от API выдачи маркеров не требуется.

1. Ниже задайте параметры и тело запроса:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    Объект `params` задаёт параметры для вызова API, включая языки исходного и целевого текста. Этот вызов переведёт текст с языка `from` на язык `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Вызовите REST API и получите ответ:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Ответ представляет собой массив JSON с одним элементом, содержащим переводы. В этом элементе находится массив переводов для всех элементов, переданных в теле запроса.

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

1. Верните свойство `test` из первого перевода первого элемента массива:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Обновите функцию `say` так, чтобы текст переводился до создания SSML:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    Этот код также выводит исходный и переведённый варианты текста в консоль.

1. Запустите код. Убедитесь, что приложение-функция запущено, и запросите таймер на языке пользователя — либо говорите на этом языке сами, либо воспользуйтесь приложением для перевода.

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

    > 💁 Из-за различий в том, как выражают мысли на разных языках, полученные переводы могут немного отличаться от примеров, которые вы предоставили LUIS. В этом случае добавьте в LUIS дополнительные примеры, переобучите модель, а затем опубликуйте её заново.

> 💁 Этот код можно найти в папке [кода/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) .

😀 Программа многоязычного таймера работает успешно!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->