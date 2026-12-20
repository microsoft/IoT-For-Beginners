# Превод на речта – Виртуално IoT устройство

В тази част от урока ще напишете код за превод на реч при преобразуването ѝ в текст с помощта на услугата за реч, а след това ще преведете текста с услугата Translator, преди да генерирате отговор, произнесен на глас.

## Използване на услугата за реч за превод на реч

Услугата за реч може не само да преобразува реч в текст на същия език, но и да превежда резултата на други езици.

### Задача – използване на услугата за реч за превод на реч

1. Отворете `smart-timer` проекта във VS Code и се уверете, че виртуалната среда е заредена в терминала.

1. Добавете следните оператори за импортиране след съществуващите импортирания:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    Това импортира класове, използвани за превод на реч, и библиотека `requests` която ще се използва по-късно в този урок за извикване на услугата Translator.

1. Вашият интелигентен таймер ще има зададени 2 езика – езика на сървъра, използван за обучение на LUIS (същият език се използва и за съставяне на съобщенията, които се произнасят на потребителя), и езика, на който говори потребителят. Актуализирайте `language` променливата, така че да задава езика, на който ще говори потребителят, и добавете нова променлива, наречена `server_language` за езика, използван за обучение на LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Заменете `<user language>` с името на езиковата локализация, на която ще говорите, например `fr-FR` за френски или `zn-HK` за кантонски.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/bg/bing-translate.348aa796d6efe2a9.webp)

1. Заменете `recognizer_config` и `recognizer` декларациите със следното:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    Това създава конфигурация за превод, която разпознава реч на езика на потребителя и създава преводи на езика на потребителя и на сървъра. След това използва тази конфигурация, за да създаде разпознавател за превод – разпознавател на реч, който може да превежда резултата от разпознаването на реч на няколко езика.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. Актуализирайте `recognized` функцията, като замените цялото ѝ съдържание със следното:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    Този код проверява дали събитието за разпознаване е било задействано, защото речта е била преведена (това събитие може да се задейства и в други случаи, например когато речта е разпозната, но не е преведена). Ако речта е била преведена, кодът намира превода в `args.result.translations` речника, който съответства на езика на сървъра.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. Стартирайте този код, за да тествате преводите. Уверете се, че приложението на функцията ви работи, и поискайте таймер на езика на потребителя, като говорите сами на този език или използвате приложение за превод.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Превод на текст с услугата Translator

Услугата за реч не поддържа превод на текст обратно в реч. Вместо това можете да използвате услугата Translator, за да преведете текста. Тази услуга има REST API, което можете да използвате за превод на текста.

### Задача – използване на ресурса Translator за превод на текст

1. Добавете ключа на API на Translator под `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Заменете `<key>` с ключа на API за ресурса на услугата Translator.

1. Над `say` функцията дефинирайте `translate_text` функция, която ще превежда текст от езика на сървъра на езика на потребителя:

    ```python
    def translate_text(text):
    ```

1. Вътре в тази функция дефинирайте URL адреса и заглавките за извикването на REST API:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL адресът на този API не зависи от местоположението; вместо това местоположението се подава в заглавка. Ключът на API се използва директно, така че за разлика от услугата за реч не е необходимо да се получава токен за достъп от API за издаване на токени.

1. Под това дефинирайте параметрите и тялото на извикването:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    Параметърът `params` задава параметрите, които да се предадат на извикването на API, включително езиците източник и цел. Това извикване ще преведе текст от езика `from` на езика `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Извикайте REST API и получете отговора:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Полученият отговор е JSON масив с един елемент, съдържащ преводите. Този елемент има масив с преводите на всички елементи, подадени в тялото на заявката.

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

1. Върнете `test` свойството от първия превод в първия елемент на масива:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Актуализирайте `say` функцията, така че да превежда текста, който трябва да се произнесе, преди да се генерира SSML:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    Този код също отпечатва оригиналната и преведената версия на текста в конзолата.

1. Стартирайте кода си. Уверете се, че приложението на функцията ви работи, и поискайте таймер на езика на потребителя, като говорите сами на този език или използвате приложение за превод.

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

    > 💁 Поради различните начини, по които се изразяват нещата на различните езици, преводите може да се различават леко от примерите, които сте дали на LUIS. Ако това се случи, добавете още примери в LUIS, обучете отново и след това публикувайте отново модела.

> 💁 Можете да намерите този код в папката [код/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) .

😀 Програмата ви за многоезичен таймер работи успешно!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->