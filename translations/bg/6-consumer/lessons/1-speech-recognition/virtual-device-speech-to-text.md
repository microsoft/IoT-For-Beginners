# Разпознаване на реч – виртуално IoT устройство

В тази част на урока ще напишете код за преобразуване на речта, записана от микрофона ви, в текст с помощта на услугата за разпознаване на реч.

## Преобразуване на реч в текст

В Windows, Linux и macOS Python SDK за услугите за разпознаване на реч може да се използва за слушане през микрофона и преобразуване в текст на всяка разпозната реч. То ще слуша непрекъснато, ще открива нивата на звука и ще изпраща речта за преобразуване в текст, когато нивото на звука спадне, например в края на речев откъс.

### Задача – преобразуване на реч в текст

1. Създайте ново Python приложение на компютъра си в папка, наречена `smart-timer` с един файл, наречен `app.py` и виртуална среда на Python.

1. Инсталирайте пакета Pip за услугите за разпознаване на реч. Уверете се, че го инсталирате от терминал с активирана виртуална среда.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ Ако получите следната грешка:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > Ще трябва да актуализирате Pip. Направете го със следната команда, след което опитайте да инсталирате пакета отново
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Добавете следните импортирания към `app.py` файл:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    Това импортира някои класове, използвани за разпознаване на реч.

1. Добавете следния код, за да декларирате някои настройки:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    Заменете `<key>` с API ключа за услугата за разпознаване на реч. Заменете `<location>` с местоположението, което сте използвали при създаването на ресурса на услугата за разпознаване на реч.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. Добавете следния код, за да създадете разпознавател на реч:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. Разпознавателят на реч работи във фонов поток, като слуша за аудио и преобразува всяка реч в него в текст. Можете да получите текста чрез функция за обратно извикване — функция, която дефинирате и подавате на разпознавателя. Всеки път, когато бъде разпозната реч, функцията за обратно извикване се извиква. Добавете следния код, за да дефинирате функция за обратно извикване и да я подадете на разпознавателя, както и да дефинирате функция за обработване на текста и извеждането му в конзолата:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. Разпознавателят започва да слуша само когато изрично го стартирате. Добавете следния код, за да започнете разпознаването. Той работи във фонов режим, така че приложението ви също ще се нуждае от безкраен цикъл, който изчаква, за да поддържа приложението активно.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. Стартирайте това приложение. Говорете в микрофона си и преобразуваното в текст аудио ще се изведе в конзолата.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    Опитайте различни видове изречения, включително такива, в които думите звучат еднакво, но имат различни значения. Например, ако говорите на английски, кажете „I want to buy two bananas and an apple too“ и забележете как системата ще използва правилните думи to, two и too въз основа на контекста, а не само на звученето им.

> 💁 Можете да намерите този код в папката [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) папка.

😀 Програмата ви за преобразуване на реч в текст работи успешно!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->