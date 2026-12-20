# Превод на реч - Wio Terminal

В тази част на урока ще напишете код за превод на текст с помощта на услугата за превод.

## Преобразуване на текст в реч с помощта на услугата за превод

REST API на услугата за реч не поддържа директни преводи. Вместо това можете да използвате услугата Translator, за да преведете текста, получен от услугата за преобразуване на реч в текст, както и текста на произнесения отговор. Тази услуга има REST API, което можете да използвате за превод на текста, но за по-лесна употреба то ще бъде обвито в друг HTTP тригер във вашето приложение за функции.

### Задача – създаване на безсървърна функция за превод на текст

1. Отворете своя `smart-timer-trigger` проект във VS Code и отворете терминала, като се уверите, че виртуалната среда е активирана. Ако не е, затворете терминала и създайте нов.

1. Отворете файла `local.settings.json` и добавете настройки за ключа на API и местоположението на услугата Translator:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    Заменете `<key>` с ключа за API на вашия ресурс на услугата Translator. Заменете `<location>` с местоположението, което сте използвали при създаването на ресурса на услугата Translator.

1. Добавете към това приложение нов HTTP тригер с име `translate-text` като изпълните следната команда в терминала на VS Code, от основната папка на проекта на приложението за функции:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    Това ще създаде HTTP тригер с име `translate-text`.

1. Заменете съдържанието на файла `__init__.py` в папката `translate-text` със следното:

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

    Този код извлича текста и езиците от HTTP заявката. След това изпраща заявка към REST API на Translator, като предава езиците като параметри в URL адреса, а текста за превод — в тялото на заявката. Накрая се връща преводът.

1. Изпълнете приложението си за функции локално. След това можете да го извикате с инструмент като curl, по същия начин, по който тествахте своя HTTP тригер `text-to-timer` . Не забравяйте да подадете текста за превод и езиците като JSON тяло:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    В този пример се превежда текстът *Définir une minuterie de 30 secondes* от френски на американски английски. Резултатът ще бъде *Set a 30-second timer*.

> 💁 Можете да намерите този код в папката [code/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) .

### Задача – използване на функцията Translator за превод на текст

1. Отворете проекта `smart-timer` във VS Code, ако все още не е отворен.

1. Вашият интелигентен таймер ще използва 2 езика — езика на сървъра, който е използван за обучение на LUIS (и същия език за съставяне на съобщенията, които ще бъдат произнасяни на потребителя), както и езика, на който говори потребителят. Актуализирайте константата `LANGUAGE` във файла `config.h` с езика, на който ще говори потребителят, и добавете нова константа с име `SERVER_LANGUAGE` за езика, използван за обучение на LUIS:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    Заменете `<user language>` с името на локализацията за езика, на който ще говорите, например `fr-FR` за френски или `zn-HK` за кантонски.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/bg/bing-translate.348aa796d6efe2a9.webp)

1. Добавете ключа за API и местоположението на Translator под `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    Заменете `<KEY>` с ключа за API на вашия ресурс на услугата Translator. Заменете `<LOCATION>` с местоположението, което сте използвали при създаването на ресурса на услугата Translator.

1. Добавете URL адреса на тригера Translator под `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    Заменете `<URL>` с URL адреса на HTTP тригера `translate-text` във вашето приложение за функции. Той ще бъде същият като стойността за `TEXT_TO_TIMER_FUNCTION_URL`, но с име на функцията `translate-text` вместо `text-to-timer`.

1. Добавете нов файл в папката `src` с име `text_translator.h`.

1. Този нов `text_translator.h` хедър файл ще съдържа клас за превод на текст. Добавете следното във файла, за да декларирате този клас:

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

    Това декларира класа `TextTranslator` , както и екземпляр на този клас. Класът съдържа едно поле за WiFi клиента.

1. В раздела `public` на този клас добавете метод за превод на текст:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    Този метод приема езика, от който трябва да се преведе, и езика, на който трябва да се преведе. При обработката на речта тя ще се превежда от езика на потребителя на езика на сървъра LUIS, а при изговаряне на отговорите — от езика на сървъра LUIS на езика на потребителя.

1. В този метод добавете код за съставяне на JSON тяло, съдържащо текста за превод и езиците:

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

1. Под него добавете следния код, за да изпратите тялото на заявката към безсървърното приложение за функции:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. След това добавете код за получаване на отговора:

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

1. Накрая добавете код за затваряне на връзката и връщане на преведения текст:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### Задача – превод на разпознатата реч и отговорите

1. Отворете файла `main.cpp` .

1. Добавете в началото на файла директивата include за `TextTranslator` хедър файла на класа:

    ```cpp
    #include "text_translator.h"
    ```

1. Текстът, който се произнася при задаване или изтичане на таймер, трябва да бъде преведен. За целта добавете следното като първи ред на функцията `say` :

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Това ще преведе текста на езика на потребителя.

1. Във функцията `processAudio` текстът се извлича от записаното аудио с извикването `String text = speechToText.convertSpeechToText();` . След това извикване преведете текста:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Това ще преведе текста от езика на потребителя на езика, използван на сървъра.

1. Компилирайте този код, качете го на Wio Terminal и го тествайте чрез серийния монитор. Когато видите `Ready` в серийния монитор, натиснете бутона C (— бутона отляво, най-близо до превключвателя на захранването)— и говорете. Уверете се, че приложението ви за функции работи, и задайте таймер на езика на потребителя, като говорите сами на този език или използвате приложение за превод.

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

> 💁 Можете да намерите този код в папката [code/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) .

😀 Програмата ви за многоезичен таймер работи успешно!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->