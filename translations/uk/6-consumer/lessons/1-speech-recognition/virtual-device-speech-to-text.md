# Перетворення мовлення на текст — віртуальний пристрій IoT

У цій частині уроку ви напишете код для перетворення мовлення, записаного з мікрофона, на текст за допомогою служби розпізнавання мовлення.

## Перетворення мовлення на текст

У Windows, Linux і macOS для прослуховування мікрофона та перетворення виявленого мовлення на текст можна використовувати Python SDK служб розпізнавання мовлення. SDK постійно прослуховуватиме аудіо, визначатиме його рівень і надсилатиме мовлення на перетворення на текст, коли рівень аудіо знизиться, наприклад наприкінці фрагмента мовлення.

### Завдання — перетворити мовлення на текст

1. Створіть на комп’ютері нову програму Python у папці з назвою `smart-timer` з одним файлом під назвою `app.py` і віртуальним середовищем Python.

1. Установіть пакет Pip для служб розпізнавання мовлення. Переконайтеся, що встановлюєте його з термінала, у якому активовано віртуальне середовище.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ Якщо ви отримаєте таку помилку:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > Вам потрібно оновити Pip. Виконайте цю команду, а потім спробуйте встановити пакет ще раз
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Додайте такі імпорти до файлу `app.py` :

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    Це імпортує кілька класів, які використовуються для розпізнавання мовлення.

1. Додайте такий код, щоб оголосити деякі параметри конфігурації:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    Замініть `<key>` на ключ API вашої служби розпізнавання мовлення. Замініть `<location>` на розташування, яке ви вказали під час створення ресурсу служби розпізнавання мовлення.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. Додайте такий код, щоб створити розпізнавач мовлення:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. Розпізнавач мовлення працює у фоновому потоці, прослуховує аудіо та перетворює мовлення в ньому на текст. Отримати текст можна за допомогою функції зворотного виклику — функції, яку ви визначаєте та передаєте розпізнавачу. Щоразу, коли виявляється мовлення, викликається ця функція. Додайте такий код, щоб визначити функцію зворотного виклику й передати її розпізнавачу, а також визначити функцію для обробки тексту та його виведення в консоль:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. Розпізнавач починає прослуховування лише після того, як ви явно запустите його. Додайте такий код, щоб почати розпізнавання. Він працює у фоновому режимі, тому вашій програмі також потрібен нескінченний цикл із затримкою, щоб вона продовжувала працювати.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. Запустіть цю програму. Говоріть у мікрофон, і аудіо, перетворене на текст, виводитиметься в консоль.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    Спробуйте вимовляти різні речення, зокрема такі, у яких слова звучать однаково, але мають різні значення. Наприклад, якщо ви говорите англійською, скажіть: «I want to buy two bananas and an apple too» і зверніть увагу, як програма вибирає правильне to, two або too на основі контексту слова, а не лише його звучання.

> 💁 Цей код можна знайти в папці [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) .

😀 Програму перетворення мовлення на текст успішно створено!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->