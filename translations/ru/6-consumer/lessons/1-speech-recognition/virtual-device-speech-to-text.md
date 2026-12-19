# Преобразование речи в текст — виртуальное IoT-устройство

В этой части урока вы напишете код для преобразования речи, записанной с помощью микрофона, в текст с помощью службы распознавания речи.

## Преобразование речи в текст

В Windows, Linux и macOS Python SDK служб распознавания речи можно использовать для прослушивания микрофона и преобразования обнаруженной речи в текст. Приложение будет непрерывно прослушивать звук, определять его уровень и отправлять речь на преобразование в текст, когда уровень звука падает, например в конце фразы.

### Задание — преобразовать речь в текст

1. Создайте на компьютере новое приложение Python в папке с именем `smart-timer` с одним файлом с именем `app.py` и виртуальным окружением Python.

1. Установите пакет Pip для служб распознавания речи. Убедитесь, что устанавливаете его из терминала с активированным виртуальным окружением.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ Если вы получили следующую ошибку:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > Вам нужно обновить Pip. Выполните следующую команду, а затем попробуйте установить пакет ещё раз
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Добавьте следующие импорты в `app.py` файл:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    Это импортирует несколько классов, используемых для распознавания речи.

1. Добавьте следующий код, чтобы объявить параметры конфигурации:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    Замените `<key>` ключом API для службы распознавания речи. Замените `<location>` расположением, которое вы использовали при создании ресурса службы распознавания речи.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. Добавьте следующий код для создания распознавателя речи:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. Распознаватель речи работает в фоновом потоке: он прослушивает звук и преобразует содержащуюся в нём речь в текст. Получить текст можно с помощью функции обратного вызова — функции, которую вы определяете и передаёте распознавателю. Каждый раз, когда обнаруживается речь, вызывается функция обратного вызова. Добавьте следующий код, чтобы определить функцию обратного вызова и передать её распознавателю, а также определить функцию обработки текста, которая выводит его в консоль:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. Распознаватель начинает прослушивание только после явного запуска. Добавьте следующий код, чтобы запустить распознавание. Оно выполняется в фоновом режиме, поэтому в приложении также потребуется бесконечный цикл с задержкой, чтобы оно продолжало работать.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. Запустите это приложение. Говорите в микрофон, и преобразованный в текст звук будет выводиться в консоль.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    Попробуйте произнести разные фразы, в том числе такие, в которых слова звучат одинаково, но имеют разные значения. Например, если вы говорите по-английски, произнесите: «I want to buy two bananas and an apple too» и обратите внимание, как приложение выбирает правильные варианты to, two и too исходя из контекста, а не только из звучания.

> 💁 Этот код можно найти в папке [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) .

😀 Программа преобразования речи в текст успешно создана!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->