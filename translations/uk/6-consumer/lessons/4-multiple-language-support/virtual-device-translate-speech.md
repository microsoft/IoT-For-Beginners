# Перекладення мовлення — віртуальний IoT-пристрій

У цій частині уроку ви напишете код для перекладу мовлення під час перетворення його на текст за допомогою служби мовлення, а потім перекладатимете текст за допомогою служби Translator, перш ніж генерувати усну відповідь.

## Використання служби мовлення для перекладу мовлення

Служба мовлення може не лише перетворювати мовлення на текст тією самою мовою, а й перекладати результат іншими мовами.

### Завдання — перекласти мовлення за допомогою служби мовлення

1. Відкрийте `smart-timer` проєкт у VS Code і переконайтеся, що в терміналі завантажено віртуальне середовище.

1. Додайте наведені нижче інструкції імпорту після наявних інструкцій імпорту:

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    Це імпортує класи, які використовуються для перекладу мовлення, і бібліотеку `requests` яка знадобиться пізніше в цьому уроці для виклику служби Translator.

1. У вашому розумному таймері буде встановлено 2 мови — мову сервера, за допомогою якої навчали LUIS ((цю саму мову також використовують для створення повідомлень, які озвучуватимуться користувачу)), і мову, якою говорить користувач. Змініть `language` змінну `server_language` на мову, якою говоритиме користувач, і додайте нову змінну з назвою для мови, використаної для навчання LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Замініть `<user language>` на назву локалі мови, якою ви будете говорити, наприклад `fr-FR` для французької `zn-HK` або для кантонської.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/uk/bing-translate.348aa796d6efe2a9.webp)

1. Замініть `recognizer_config` і `recognizer` оголошення наведеними нижче:

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    Це створює конфігурацію перекладу для розпізнавання мовлення мовою користувача та перекладу мовами користувача й сервера. Потім ця конфігурація використовується для створення розпізнавача перекладу — розпізнавача мовлення, який може перекладати результат розпізнавання мовлення кількома мовами.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. Оновіть `recognized` функцію, замінивши весь її вміст наведеним нижче:

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    Цей код перевіряє, чи подію розпізнавання було викликано через переклад мовлення (ця подія може виникати й в інші моменти, наприклад, коли мовлення розпізнано, але не перекладено). Якщо мовлення перекладено, код знаходить переклад у `args.result.translations` словнику, який відповідає мові сервера.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. Запустіть цей код, щоб перевірити переклади. Переконайтеся, що ваша функція app запущена, і попросіть встановити таймер мовою користувача: або промовте цією мовою самостійно, або скористайтеся застосунком для перекладу.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Перекладення тексту за допомогою служби Translator

Служба мовлення не підтримує переклад тексту назад у мовлення. Натомість для перекладу тексту можна скористатися службою Translator. Ця служба має REST API, який можна використовувати для перекладу тексту.

### Завдання — перекласти текст за допомогою ресурсу Translator

1. Додайте ключ API Translator нижче `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Замініть `<key>` на ключ API ресурсу Translator.

1. Вище `say` функції визначте `translate_text` функцію, яка перекладатиме текст із мови сервера мовою користувача:

    ```python
    def translate_text(text):
    ```

1. Усередині цієї функції визначте URL-адресу та заголовки для виклику REST API:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL-адреса цього API не залежить від розташування; натомість розташування передається в заголовку. Ключ API використовується безпосередньо, тому, на відміну від служби мовлення, отримувати маркер доступу від API видавця маркерів не потрібно.

1. Нижче визначте параметри й тіло запиту:

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    Об’єкт `params` визначає параметри, які потрібно передати у виклику API, зокрема мови оригіналу й перекладу. Цей виклик перекладатиме текст із мови `from` на мову `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Викличте REST API та отримайте відповідь:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Відповідь повертається як масив JSON з одним елементом, що містить переклади. Цей елемент має масив із перекладами всіх елементів, переданих у тілі запиту.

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

1. Поверніть властивість `test` із першого перекладу першого елемента масиву:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Оновіть `say` функцію, щоб перекласти текст, який потрібно озвучити, перш ніж буде згенеровано SSML:

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    Цей код також виводить початкову й перекладену версії тексту в консоль.

1. Запустіть код. Переконайтеся, що ваша функція app запущена, і попросіть встановити таймер мовою користувача: або промовте цією мовою самостійно, або скористайтеся застосунком для перекладу.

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

    > 💁 Через відмінності у способах висловлення думок різними мовами переклади можуть дещо відрізнятися від прикладів, які ви надали LUIS. Якщо так станеться, додайте до LUIS більше прикладів, повторно навчіть модель, а потім опублікуйте її знову.

> 💁 Цей код можна знайти в папці [коду/віртуального IoT-пристрою](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) .

😀 Ваша багатомовна програма таймера працює успішно!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->