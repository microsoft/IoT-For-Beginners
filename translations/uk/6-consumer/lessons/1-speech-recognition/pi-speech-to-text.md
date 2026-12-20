# Перетворення мовлення на текст — Raspberry Pi

У цій частині уроку ви напишете код для перетворення мовлення із записаного аудіо на текст за допомогою служби розпізнавання мовлення.

## Надсилання аудіо до служби розпізнавання мовлення

Аудіо можна надіслати до служби розпізнавання мовлення за допомогою REST API. Щоб скористатися цією службою, спочатку потрібно запросити маркер доступу, а потім використовувати його для доступу до REST API. Термін дії цих маркерів доступу становить 10 хвилин, тому ваш код має регулярно запитувати їх, щоб вони завжди були актуальними.

### Завдання — отримати маркер доступу

1. Відкрийте `smart-timer` проєкт на своєму Pi.

1. Видаліть `play_audio` функцію. Вона більше не потрібна, оскільки вам не потрібно, щоб розумний таймер повторював сказане вами.

1. Додайте такий оператор імпорту на початок `app.py` файлу:

    ```python
    import requests
    ```

1. Додайте наведений нижче код перед циклом `while True` щоб оголосити параметри служби розпізнавання мовлення:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    Замініть `<key>` на ключ API ресурсу служби розпізнавання мовлення. Замініть `<location>` на розташування, яке ви вказали під час створення ресурсу служби розпізнавання мовлення.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. Нижче додайте таку функцію для отримання маркера доступу:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Вона викликає кінцеву точку видачі маркерів, передаючи ключ API в заголовку. У відповідь повертається маркер доступу, який можна використовувати для виклику служб розпізнавання мовлення.

1. Нижче оголосіть функцію для перетворення мовлення із записаного аудіо на текст за допомогою REST API:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. Усередині цієї функції налаштуйте URL-адресу та заголовки REST API:

    ```python
    url = f'https://{location}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1'

    headers = {
        'Authorization': 'Bearer ' + get_access_token(),
        'Content-Type': f'audio/wav; codecs=audio/pcm; samplerate={rate}',
        'Accept': 'application/json;text/xml'
    }

    params = {
        'language': language
    }
    ```

    Тут формується URL-адреса з використанням розташування ресурсу служб розпізнавання мовлення. Потім у заголовки додається маркер доступу з функції `get_access_token` а також частота дискретизації, використана для запису аудіо. Нарешті, визначаються параметри для передавання разом із URL-адресою, що містять мову аудіо.

1. Нижче додайте такий код для виклику REST API й отримання тексту у відповідь:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    Цей код викликає URL-адресу та декодує значення JSON, отримане у відповіді. Значення `RecognitionStatus` у відповіді показує, чи вдалося під час виклику успішно перетворити мовлення на текст; якщо це `Success` так, функція повертає текст, інакше — порожній рядок.

1. Над циклом `while True:` оголосіть функцію для обробки тексту, повернутого службою перетворення мовлення на текст. Поки що ця функція просто виводитиме текст у консоль.

    ```python
    def process_text(text):
        print(text)
    ```

1. Нарешті замініть виклик `play_audio` у циклі `while True` на виклик функції `convert_speech_to_text` передавши текст функції `process_text` :

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. Запустіть код. Натисніть кнопку й говоріть у мікрофон. Коли закінчите, відпустіть кнопку: аудіо буде перетворено на текст, який виведеться в консоль.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    Спробуйте вимовляти речення різних типів, зокрема такі, у яких слова звучать однаково, але мають різні значення. Наприклад, якщо ви говорите англійською, скажіть «I want to buy two bananas and an apple too» і зверніть увагу, як програма вибирає правильне слово — to, two чи too — з огляду на контекст, а не лише на звучання.

> 💁 Цей код можна знайти в папці [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) .

😀 Ваша програма перетворення мовлення на текст працює успішно!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->