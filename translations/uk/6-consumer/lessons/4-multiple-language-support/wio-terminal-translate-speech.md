# Переклад мовлення — Wio Terminal

У цій частині уроку ви напишете код для перекладу тексту за допомогою служби перекладу.

## Перетворення тексту на мовлення за допомогою служби перекладу

REST API служби мовлення не підтримує безпосередній переклад. Натомість ви можете скористатися службою Translator, щоб перекласти текст, отриманий службою перетворення мовлення на текст, і текст озвученої відповіді. Ця служба має REST API для перекладу тексту, але для зручності роботи з нею ми обгорнемо її в інший HTTP-тригер у застосунку Functions.

### Завдання — створити безсерверну функцію для перекладу тексту

1. Відкрийте свій `smart-timer-trigger` проєкт у VS Code і відкрийте термінал, переконавшись, що віртуальне середовище активовано. Якщо це не так, закрийте термінал і створіть його знову.

1. Відкрийте файл `local.settings.json` і додайте параметри для ключа API та розташування служби перекладу:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    Замініть `<key>` на ключ API ресурсу служби перекладу. Замініть `<location>` на розташування, яке ви вказали під час створення ресурсу служби перекладу.

1. Додайте до цього застосунку новий HTTP-тригер із назвою `translate-text` за допомогою такої команди, запущеної в терміналі VS Code з кореневої папки проєкту застосунку Functions:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    Буде створено HTTP-тригер із назвою `translate-text`.

1. Замініть вміст файлу `__init__.py` у папці `translate-text` на наведений нижче:

    ```python
    import logging
    import os
    import requests
    
    import azure.functions as func
    
    location = os.environ['TRANSLATOR_LOCATION']
    translator_key = os.environ['TRANSLATOR_KEY']
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        from_language = req_body['from_language']
        to_language = req_body['to_language']
        text = req_body['text']
        
        logging.info(f'Translating {text} from {from_language} to {to_language}')
    
        url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'
    
        headers = {
            'Ocp-Apim-Subscription-Key': translator_key,
            'Ocp-Apim-Subscription-Region': location,
            'Content-type': 'application/json'
        }
    
        params = {
            'from': from_language,
            'to': to_language
        }
    
        body = [{
            'text' : text
        }]
        
        response = requests.post(url, headers=headers, params=params, json=body)
        return func.HttpResponse(response.json()[0]['translations'][0]['text'])
    ```

    Цей код отримує текст і мови з HTTP-запиту. Потім він надсилає запит до REST API Translator, передаючи мови як параметри URL, а текст для перекладу — у тілі запиту. Нарешті повертається переклад.

1. Запустіть застосунок Functions локально. Тепер ви можете викликати його за допомогою такого інструмента, як curl, так само, як ви тестували HTTP-тригер `text-to-timer` . Не забудьте передати текст для перекладу та мови в тілі запиту у форматі JSON:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    У цьому прикладі перекладається *Définir une minuterie de 30 secondes* з французької на американську англійську. У відповідь буде отримано *Set a 30-second timer*.

> 💁 Цей код можна знайти в папці [code/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) .

### Завдання — використати функцію перекладу для перекладу тексту

1. Відкрийте `smart-timer` проєкт у VS Code, якщо його ще не відкрито.

1. Для вашого розумного таймера буде задано 2 мови: мову сервера, яка використовувалася для навчання LUIS (цю саму мову використовують для створення повідомлень, які озвучуватимуться користувачеві), і мову, якою розмовляє користувач. Змініть константу `LANGUAGE` у файлі заголовка `config.h` на мову, якою розмовлятиме користувач, і додайте нову константу з назвою `SERVER_LANGUAGE` для мови, яка використовувалася для навчання LUIS:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    Замініть `<user language>` на назву локалі мови, якою ви розмовлятимете, наприклад `fr-FR` для французької або `zn-HK` для кантонської.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/uk/bing-translate.348aa796d6efe2a9.webp)

1. Додайте ключ API та розташування служби перекладу нижче за `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    Замініть `<KEY>` на ключ API ресурсу служби перекладу. Замініть `<LOCATION>` на розташування, яке ви вказали під час створення ресурсу служби перекладу.

1. Додайте URL-адресу тригера Translator нижче за `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    Замініть `<URL>` на URL-адресу `translate-text` HTTP-тригера у вашому застосунку Functions. Вона буде такою самою, як значення для `TEXT_TO_TIMER_FUNCTION_URL`, але з назвою функції `translate-text` замість `text-to-timer`.

1. Додайте до папки `src` новий файл із назвою `text_translator.h`.

1. Цей новий `text_translator.h` файл заголовка міститиме клас для перекладу тексту. Додайте до цього файлу наведений нижче код, щоб оголосити цей клас:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    
    class TextTranslator
    {
    public:   
    private:
        WiFiClient _client;
    };
    
    TextTranslator textTranslator;
    ```

    Тут оголошується клас `TextTranslator` та його екземпляр. Клас містить одне поле для клієнта WiFi.

1. У розділі `public` цього класу додайте метод для перекладу тексту:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    Цей метод приймає мову, з якої потрібно перекласти, і мову, на яку потрібно перекласти. Під час обробки мовлення текст перекладатиметься з мови користувача мовою сервера LUIS, а під час відповідей — з мови сервера LUIS мовою користувача.

1. У цьому методі додайте код для створення тіла запиту JSON із текстом для перекладу та мовами:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;
    doc["from_language"] = from_language;
    doc["to_language"] = to_language;

    String body;
    serializeJson(doc, body);

    Serial.print("Translating ");
    Serial.print(text);
    Serial.print(" from ");
    Serial.print(from_language);
    Serial.print(" to ");
    Serial.print(to_language);
    ```

1. Нижче додайте наведений код, щоб надіслати тіло запиту до застосунку безсерверної функції:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Далі додайте код для отримання відповіді:

    ```cpp
    String translated_text = "";

    if (httpResponseCode == 200)
    {
        translated_text = httpClient.getString();
        Serial.print("Translated: ");
        Serial.println(translated_text);
    }
    else
    {
        Serial.print("Failed to translate text - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. Нарешті додайте код, щоб закрити з’єднання та повернути перекладений текст:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### Завдання — перекласти розпізнане мовлення та відповіді

1. Відкрийте файл `main.cpp` .

1. На початку файлу додайте директиву include для `TextTranslator` файлу заголовка класу:

    ```cpp
    #include "text_translator.h"
    ```

1. Текст, який промовляється під час запуску або завершення таймера, потрібно перекладати. Для цього додайте наведений нижче код першим рядком функції `say` :

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Цей код перекладе текст мовою користувача.

1. У функції `processAudio` текст отримується із записаного аудіо за допомогою виклику `String text = speechToText.convertSpeechToText();` . Після цього виклику перекладіть текст:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Цей код перекладе текст із мови користувача мовою, яка використовується на сервері.

1. Зберіть цей код, завантажте його на Wio Terminal і протестуйте через монітор послідовного порту. Коли в моніторі послідовного порту з’явиться `Ready` , натисніть кнопку C (ту, що ліворуч, найближче до перемикача живлення), і говоріть. Переконайтеся, що застосунок Functions запущено, і попросіть встановити таймер мовою користувача — розмовляючи цією мовою самостійно або скориставшись застосунком для перекладу.

    ```output
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Définir une minuterie de 2 minutes 27 secondes.","Offset":9600000,"Duration":40400000}
    Translating Définir une minuterie de 2 minutes 27 secondes. from fr-FR to en-US
    Translated: Set a timer of 2 minutes 27 seconds.
    Set a timer of 2 minutes 27 seconds.
    {"seconds": 147}
    Translating 2 minute 27 second timer started. from en-US to fr-FR
    Translated: 2 minute 27 seconde minute a commencé.
    2 minute 27 seconde minute a commencé.
    Translating Times up on your 2 minute 27 second timer. from en-US to fr-FR
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

> 💁 Цей код можна знайти в папці [code/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) .

😀 Ваша програма багатомовного таймера успішно працює!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->