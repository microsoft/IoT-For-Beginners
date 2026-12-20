# Превод на реч — Raspberry Pi

В тази част на урока ще напишете код за превод на текст с помощта на услугата за превод.

## Преобразуване на текст в реч с помощта на услугата за превод

REST API на услугата за реч не поддържа директен превод. Вместо това можете да използвате услугата Translator, за да преведете текста, генериран от услугата за преобразуване на реч в текст, както и текста на произнесения отговор. Тази услуга има REST API, което можете да използвате за превод на текста.

### Задача — използване на ресурса Translator за превод на текст

1. Вашият интелигентен таймер ще бъде настроен на 2 езика — езика на сървъра, използван за обучението на LUIS (същият език се използва и за създаване на съобщенията, които ще бъдат произнесени на потребителя), както и езика, на който говори потребителят. Актуализирайте `language` променливата така, че да съдържа езика, на който ще говори потребителят, и добавете нова променлива, наречена `server_language` за езика, използван за обучението на LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Заменете `<user language>` с регионалното име на езика, на който ще говорите, например `fr-FR` за френски или `zn-HK` за кантонски.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/bg/bing-translate.348aa796d6efe2a9.webp)

1. Добавете API ключа на Translator под `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Заменете `<key>` с API ключа за ресурса на услугата Translator.

1. Над `say` функцията дефинирайте `translate_text` функция, която ще превежда текста от езика на сървъра на езика на потребителя:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    Езиците източник и цел се подават на тази функция — приложението ви трябва да преобразува от езика на потребителя към езика на сървъра при разпознаване на реч и от езика на сървъра към езика на потребителя при предоставяне на гласова обратна връзка.

1. Вътре във функцията дефинирайте URL адреса и заглавките за извикването на REST API:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL адресът на този API не е специфичен за местоположението; вместо това местоположението се подава като заглавка. API ключът се използва директно, така че за разлика от услугата за реч не е необходимо да получавате токен за достъп от API за издаване на токени.

1. Под това дефинирайте параметрите и тялото на извикването:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    Параметърът `params` задава параметрите, които да бъдат предадени на извикването на API, като подава езиците източник и цел. Това извикване ще преведе текста от езика `from` на езика `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Извикайте REST API и получете отговора:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Върнатият отговор е JSON масив с един елемент, съдържащ преводите. Този елемент има масив с преводите на всички елементи, подадени в тялото.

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

1. Върнете `test` свойството от първия превод на първия елемент в масива:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Актуализирайте `while True` цикъла, за да превежда текста от извикването на `convert_speech_to_text` от езика на потребителя към езика на сървъра:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    Този код извежда в конзолата и оригиналния, и преведения текст.

1. Актуализирайте `say` функцията, за да превежда текста за произнасяне от езика на сървъра към езика на потребителя:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    Този код извежда в конзолата и оригиналния, и преведения текст.

1. Стартирайте кода си. Уверете се, че приложението ви за функции работи, и задайте таймер на езика на потребителя — като говорите сами на този език или използвате приложение за превод.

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

    > 💁 Тъй като различните езици използват различни начини за изразяване, преводите може леко да се различават от примерите, които сте предоставили на LUIS. Ако това се случи, добавете още примери в LUIS, обучете модела отново и го публикувайте повторно.

> 💁 Можете да намерите този код в папката [с код/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) .

😀 Програмата ви за многоезичен таймер работи успешно!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->