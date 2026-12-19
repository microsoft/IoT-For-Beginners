# Перевод речи — Wio Terminal

В этой части урока вы напишете код для перевода текста с помощью службы перевода.

## Преобразование текста в речь с помощью службы перевода

REST API службы распознавания речи не поддерживает прямой перевод. Вместо этого можно использовать службу перевода, чтобы переводить текст, полученный службой преобразования речи в текст, а также текст произносимого ответа. У этой службы есть REST API для перевода текста, но для удобства мы обернём его в ещё один HTTP-триггер приложения функций.

### Задание — создание бессерверной функции для перевода текста

1. Откройте свой `smart-timer-trigger` проект в VS Code и откройте терминал, убедившись, что виртуальная среда активирована. Если это не так, закройте терминал и создайте его заново.

1. Откройте `local.settings.json` файл и добавьте параметры ключа API и региона службы перевода:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    Замените `<key>` ключом API ресурса службы перевода. Замените `<location>` регионом, который вы указали при создании ресурса службы перевода.

1. Добавьте в это приложение новый HTTP-триггер с именем `translate-text` с помощью следующей команды, выполнив её в терминале VS Code из корневой папки проекта приложения функций:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    Эта команда создаст HTTP-триггер с именем `translate-text`.

1. Замените содержимое `__init__.py` файла в папке `translate-text` следующим кодом:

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

    Этот код извлекает текст и языки из HTTP-запроса. Затем он отправляет запрос к REST API службы перевода, передавая языки в качестве параметров URL, а текст для перевода — в теле запроса. Наконец, возвращается перевод.

1. Запустите приложение функций локально. Затем вы можете вызвать эту функцию с помощью такого инструмента, как curl, точно так же, как при тестировании своего `text-to-timer` триггера HTTP. Обязательно передайте текст для перевода и языки в теле запроса в формате JSON:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    В этом примере переводится фраза *Установить таймер на 30 секунд* с французского на американский английский. В ответе будет *Установить таймер на 30 секунд*.

> 💁 Этот код можно найти в папке [code/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) .

### Задание — использование функции перевода для перевода текста

1. Откройте `smart-timer` проект в VS Code, если он ещё не открыт.

1. Для интеллектуального таймера будут заданы два языка: язык сервера, который использовался для обучения LUIS (тот же язык используется и для создания сообщений, произносимых пользователю), а также язык, на котором говорит пользователь. Обновите `LANGUAGE` константу в `config.h` файле заголовка, указав язык, на котором будет говорить пользователь, и добавьте новую константу с именем `SERVER_LANGUAGE` для языка, на котором обучалась LUIS:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    Замените `<user language>` названием локали языка, на котором вы будете говорить, например `fr-FR` для французского или `zn-HK` для кантонского диалекта.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/ru/bing-translate.348aa796d6efe2a9.webp)

1. Добавьте ключ API и регион службы перевода под `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    Замените `<KEY>` ключом API ресурса службы перевода. Замените `<LOCATION>` регионом, который вы указали при создании ресурса службы перевода.

1. Добавьте URL триггера службы перевода под `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    Замените `<URL>` на URL-адрес `translate-text` HTTP-триггера в приложении функций. Он будет таким же, как значение для `TEXT_TO_TIMER_FUNCTION_URL`, за исключением того, что имя функции будет `translate-text` вместо `text-to-timer`.

1. Добавьте новый файл в папку `src` с именем `text_translator.h`.

1. Этот новый `text_translator.h` файл заголовка будет содержать класс для перевода текста. Добавьте в этот файл следующий код, чтобы объявить этот класс:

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

    Этот код объявляет класс `TextTranslator` и его экземпляр. В классе есть одно поле для Wi-Fi-клиента.

1. В секцию `public` этого класса добавьте метод для перевода текста:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    Этот метод принимает язык исходного текста и язык перевода. При обработке речи она будет переводиться с языка пользователя на язык сервера LUIS, а при формировании ответов текст будет переводиться с языка сервера LUIS на язык пользователя.

1. Добавьте в этот метод код для создания тела запроса в формате JSON, содержащего текст для перевода и языки:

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

1. Ниже добавьте следующий код, чтобы отправить тело запроса в приложение бессерверной функции:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Затем добавьте код для получения ответа:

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

1. Наконец, добавьте код для закрытия соединения и возврата переведённого текста:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### Задание — перевод распознанной речи и ответов

1. Откройте `main.cpp` файл.

1. В начале файла добавьте директиву include для `TextTranslator` файла заголовка класса:

    ```cpp
    #include "text_translator.h"
    ```

1. Текст, произносимый при установке таймера или по истечении его времени, нужно переводить. Для этого добавьте следующую строку в начало функции `say` :

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Это переведёт текст на язык пользователя.

1. В функции `processAudio` текст извлекается из записанного аудио с помощью вызова `String text = speechToText.convertSpeechToText();` . После этого вызова переведите текст:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Это переведёт текст с языка пользователя на язык, используемый на сервере.

1. Скомпилируйте этот код, загрузите его на Wio Terminal и проверьте работу через последовательный монитор. Когда в последовательном мониторе появится `Ready` , нажмите кнопку C (— ту, что слева, ближе всего к переключателю питания), и говорите. Убедитесь, что приложение функций запущено, и попросите установить таймер на языке пользователя: произнесите фразу сами или воспользуйтесь приложением для перевода.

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

> 💁 Этот код можно найти в папке [code/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) .

😀 Программа многоязычного таймера успешно создана!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->