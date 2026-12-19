# Превод говора — Wio Terminal

У овом делу лекције написаћете код за превођење текста помоћу услуге за превођење.

## Претварање текста у говор помоћу услуге за превођење

REST API услуге за говор не подржава директно превођење. Уместо тога, можете да користите услугу Translator за превођење текста добијеног од услуге за претварање говора у текст и текста говорног одговора. Ова услуга има REST API који можете да користите за превођење текста, али да бисмо олакшали његово коришћење, обмотаћемо га другим HTTP окидачем у апликацији функција.

### Задатак — креирајте функцију без сервера за превођење текста

1. Отворите свој `smart-timer-trigger` пројекат у програму VS Code и отворите терминал, водећи рачуна да је виртуелно окружење активирано. Ако није, затворите терминал и поново га отворите.

1. Отворите датотеку `local.settings.json` и додајте поставке за кључ API-ја и локацију услуге Translator:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    Замените `<key>` кључем API-ја ресурса услуге Translator. Замените `<location>` локацијом коју сте користили приликом креирања ресурса услуге Translator.

1. Додајте нови HTTP окидач у ову апликацију под називом `translate-text` помоћу следеће команде у терминалу програма VS Code, из основне фасцикле пројекта апликације функција:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    Овим ће бити креиран HTTP окидач под називом `translate-text`.

1. Замените садржај датотеке `__init__.py` у фасцикли `translate-text` следећим кодом:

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

    Овај код издваја текст и језике из HTTP захтева. Затим шаље захтев REST API-ју услуге Translator, прослеђујући језике као параметре URL адресе, а текст за превођење као тело захтева. На крају се враћа превод.

1. Покрените апликацију функција локално. Затим је можете позвати алатком као што је curl, на исти начин на који сте тестирали свој `text-to-timer` HTTP окидач. Обавезно проследите текст за превођење и језике у JSON телу захтева:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    Овај пример преводи *Définir une minuterie de 30 secondes* са француског на амерички енглески. Вратиће *Set a 30-second timer*.

> 💁 Овај код можете да пронађете у фасцикли [кода/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) .

### Задатак — користите функцију за превођење текста

1. Отворите свој `smart-timer` пројекат у програму VS Code ако већ није отворен.

1. Ваш паметни тајмер ће имати подешена два језика — језик сервера који је коришћен за обучавање услуге LUIS (исти језик се такође користи за састављање порука које се изговарају кориснику), као и језик којим говори корисник. Ажурирајте константу `LANGUAGE` у датотеци заглавља `config.h` тако да представља језик којим ће корисник говорити и додајте нову константу под називом `SERVER_LANGUAGE` за језик коришћен за обучавање услуге LUIS:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    Замените `<user language>` називом локализације за језик којим ћете говорити, на пример `fr-FR` за француски или `zn-HK` за кантонски.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/sr/bing-translate.348aa796d6efe2a9.webp)

1. Додајте кључ API-ја и локацију услуге Translator испод `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    Замените `<KEY>` кључем API-ја ресурса услуге Translator. Замените `<LOCATION>` локацијом коју сте користили приликом креирања ресурса услуге Translator.

1. Додајте URL адресу окидача услуге Translator испод `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    Замените `<URL>` URL адресом за `translate-text` HTTP окидач у апликацији функција. Она ће бити иста као вредност за `TEXT_TO_TIMER_FUNCTION_URL`, али са именом функције `translate-text` уместо `text-to-timer`.

1. Додајте нову датотеку у фасциклу `src` под називом `text_translator.h`.

1. Ова нова `text_translator.h` датотека заглавља садржаће класу за превођење текста. Додајте следеће у ову датотеку да бисте декларисали ту класу:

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

    Овим се декларише `TextTranslator` класа, као и једна инстанца те класе. Класа има једно поље за Wi-Fi клијент.

1. У одељак `public` ове класе додајте метод за превођење текста:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    Овај метод прима језик са којег се преводи и језик на који се преводи. При обради говора преводиће се са језика корисника на језик LUIS сервера, а при слању одговора са језика LUIS сервера на језик корисника.

1. У овај метод додајте код за састављање JSON тела које садржи текст за превођење и језике:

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

1. Испод овога додајте следећи код за слање тела захтева апликацији функција без сервера:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Затим додајте код за преузимање одговора:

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

1. На крају додајте код за затварање везе и враћање преведеног текста:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### Задатак — преведите препознати говор и одговоре

1. Отворите датотеку `main.cpp` .

1. Додајте директиву include на врх датотеке за `TextTranslator` датотеку заглавља класе:

    ```cpp
    #include "text_translator.h"
    ```

1. Текст који се изговара када се тајмер подеси или истекне треба превести. Да бисте то урадили, додајте следеће као први ред функције `say` :

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Овим ће се текст превести на језик корисника.

1. У функцији `processAudio` текст се преузима из снимљеног звука помоћу позива `String text = speechToText.convertSpeechToText();` . После овог позива преведите текст:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Овим ће се текст превести са језика корисника на језик који се користи на серверу.

1. Изградите овај код, отпремите га на Wio Terminal и тестирајте га помоћу серијског монитора. Када у серијском монитору видите `Ready` , притисните дугме C (— оно са леве стране, најближе прекидачу за напајање)— и говорите. Уверите се да је апликација функција покренута и затражите тајмер на језику корисника, било да сами говорите тим језиком или користите апликацију за превођење.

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

> 💁 Овај код можете да пронађете у фасцикли [кода/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) .

😀 Ваш програм за вишејезични тајмер успешно је направљен!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->