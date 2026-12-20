# Перекладення мовлення — Raspberry Pi

У цій частині уроку ви напишете код для перекладу тексту за допомогою служби перекладу.

## Перетворення тексту на мовлення за допомогою служби перекладу

REST API служби мовлення не підтримує прямий переклад. Натомість для перекладу тексту, отриманого від служби перетворення мовлення на текст, і тексту озвученої відповіді можна скористатися службою Translator. Ця служба має REST API, за допомогою якого можна перекладати текст.

### Завдання — використати ресурс Translator для перекладу тексту

1. У вашого розумного таймера буде дві задані мови: мова сервера, яку використовували для навчання LUIS (цією самою мовою також формуються повідомлення для озвучення користувачеві), а також мова, якою говорить користувач. Оновіть `language` змінну, щоб вона містила мову, якою говоритиме користувач, і додайте нову змінну з назвою `server_language` для мови, якою навчали LUIS:

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Замініть `<user language>` назвою локалі мови, якою ви говоритимете, наприклад `fr-FR` для французької або `zn-HK` для кантонської.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/uk/bing-translate.348aa796d6efe2a9.webp)

1. Додайте ключ API Translator нижче `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Замініть `<key>` ключем API ресурсу служби Translator.

1. Над `say` функцією визначте `translate_text` функцію, яка перекладатиме текст з мови сервера мовою користувача:

    ```python
    def translate_text(text, from_language, to_language):
    ```

    Мови оригіналу й перекладу передаються цій функції — ваш застосунок має перетворювати мовлення з мови користувача на мову сервера під час розпізнавання, а під час надання озвученого відгуку — з мови сервера на мову користувача.

1. У цій функції визначте URL-адресу та заголовки для виклику REST API:

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    URL-адреса цього API не залежить від розташування; натомість розташування передається в заголовку. Ключ API використовується безпосередньо, тому, на відміну від служби мовлення, отримувати маркер доступу з API видачі маркерів не потрібно.

1. Нижче визначте параметри й тіло запиту:

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    Об’єкт `params` визначає параметри для передавання у виклику API, зокрема мови оригіналу й перекладу. Цей виклик перекладатиме текст із мови `from` на мову `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Виконайте виклик REST API й отримайте відповідь:

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    Відповідь надходить у вигляді масиву JSON з одним елементом, який містить переклади. У цьому елементі є масив перекладів для всіх елементів, переданих у тілі запиту.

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

1. Поверніть `test` властивість першого перекладу з першого елемента масиву:

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Оновіть цикл `while True` , щоб перекладати текст із виклику `convert_speech_to_text` з мови користувача на мову сервера:

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    Цей код також виводить у консоль оригінальну й перекладену версії тексту.

1. Оновіть `say` функцію, щоб перекладати текст для озвучення з мови сервера на мову користувача:

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    Цей код також виводить у консоль оригінальну й перекладену версії тексту.

1. Запустіть код. Переконайтеся, що ваш застосунок-функція працює, і попросіть встановити таймер мовою користувача — промовте цією мовою самі або скористайтеся застосунком для перекладу.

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

    > 💁 Через відмінності у способах висловлення думок різними мовами переклади можуть дещо відрізнятися від прикладів, які ви надали LUIS. Якщо так станеться, додайте до LUIS більше прикладів, повторно навчіть модель, а потім опублікуйте її знову.

> 💁 Цей код можна знайти в папці [code/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) .

😀 Ваш багатомовний таймер успішно запрацював!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->