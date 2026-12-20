# ಮಾತನ್ನು ಅನುವಾದಿಸಿ - Wio Terminal

ಈ ಪಾಠದ ಭಾಗದಲ್ಲಿ, ಅನುವಾದಕ ಸೇವೆಯನ್ನು ಬಳಸಿಕೊಂಡು ಪಠ್ಯವನ್ನು ಅನುವಾದಿಸಲು ನೀವು ಕೋಡ್ ಬರೆಯುತ್ತೀರಿ.

## ಅನುವಾದಕ ಸೇವೆಯನ್ನು ಬಳಸಿಕೊಂಡು ಪಠ್ಯವನ್ನು ಮಾತಾಗಿ ಪರಿವರ್ತಿಸಿ

ಸ್ಪೀಚ್ ಸೇವೆಯ REST API ನೇರ ಅನುವಾದಗಳನ್ನು ಬೆಂಬಲಿಸುವುದಿಲ್ಲ. ಬದಲಾಗಿ, ಸ್ಪೀಚ್-ಟು-ಟೆಕ್ಸ್ಟ್ ಸೇವೆಯಿಂದ ಸೃಷ್ಟಿಯಾದ ಪಠ್ಯವನ್ನೂ, ಮಾತನಾಡಿದ ಪ್ರತಿಕ್ರಿಯೆಯ ಪಠ್ಯವನ್ನೂ ಅನುವಾದಿಸಲು ನೀವು ಅನುವಾದಕ ಸೇವೆಯನ್ನು ಬಳಸಬಹುದು. ಈ ಸೇವೆಯು ಪಠ್ಯವನ್ನು ಅನುವಾದಿಸಲು ಬಳಸಬಹುದಾದ REST API ಹೊಂದಿದೆ. ಆದರೆ ಇದನ್ನು ಬಳಸಲು ಸುಲಭವಾಗುವಂತೆ, ನಿಮ್ಮ functions ಆಪ್‌ನಲ್ಲಿರುವ ಮತ್ತೊಂದು HTTP ಟ್ರಿಗರ್‌ನಲ್ಲಿ ಸುತ್ತುವರಿಯಲಾಗುತ್ತದೆ.

### ಕಾರ್ಯ - ಪಠ್ಯವನ್ನು ಅನುವಾದಿಸಲು ಸರ್ವರ್‌ಲೆಸ್ ಫಂಕ್ಷನ್ ರಚಿಸಿ

1. ನಿಮ್ಮ `smart-timer-trigger` VS Code ನಲ್ಲಿ ಪ್ರಾಜೆಕ್ಟ್ ತೆರೆಯಿರಿ ಮತ್ತು ವರ್ಚುವಲ್ ಪರಿಸರ ಸಕ್ರಿಯವಾಗಿದೆ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಂಡು ಟರ್ಮಿನಲ್ ತೆರೆಯಿರಿ. ಸಕ್ರಿಯವಾಗಿಲ್ಲದಿದ್ದರೆ, ಟರ್ಮಿನಲ್ ಅನ್ನು ಮುಚ್ಚಿ ಮತ್ತೆ ರಚಿಸಿ.

1. ಫೈಲ್ ತೆರೆಯಿರಿ `local.settings.json` ಮತ್ತು ಅನುವಾದಕ API ಕೀ ಹಾಗೂ ಸ್ಥಳಕ್ಕಾಗಿ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಸೇರಿಸಿ:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    ಇದನ್ನು ಬದಲಾಯಿಸಿ `<key>` ನಿಮ್ಮ ಅನುವಾದಕ ಸೇವೆಯ ಸಂಪನ್ಮೂಲದ API ಕೀಯಿಂದ. ಇದನ್ನು ಬದಲಾಯಿಸಿ `<location>` ಅನುವಾದಕ ಸೇವೆಯ ಸಂಪನ್ಮೂಲವನ್ನು ರಚಿಸಿದಾಗ ನೀವು ಬಳಸಿದ ಸ್ಥಳದಿಂದ.

1. ಈ ಆಪ್‌ಗೆ ಎಂಬ ಹೆಸರಿನ ಹೊಸ HTTP ಟ್ರಿಗರ್ ಸೇರಿಸಿ `translate-text` functions ಆಪ್ ಪ್ರಾಜೆಕ್ಟ್‌ನ ಮೂಲ ಫೋಲ್ಡರ್‌ನಲ್ಲಿರುವ VS Code ಟರ್ಮಿನಲ್‌ನಿಂದ ಈ ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಬಳಸಿ:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    ಇದು ಎಂಬ ಹೆಸರಿನ HTTP ಟ್ರಿಗರ್ ಅನ್ನು ರಚಿಸುತ್ತದೆ `translate-text`.

1. ಇದರ ವಿಷಯವನ್ನು ಬದಲಾಯಿಸಿ `__init__.py` ಫೋಲ್ಡರ್‌ನಲ್ಲಿರುವ ಫೈಲ್ ಅನ್ನು `translate-text` ಕೆಳಗಿನಂತೆ:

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

    ಈ ಕೋಡ್ HTTP ವಿನಂತಿಯಿಂದ ಪಠ್ಯ ಮತ್ತು ಭಾಷೆಗಳನ್ನು ಹೊರತೆಗೆಯುತ್ತದೆ. ನಂತರ, ಭಾಷೆಗಳನ್ನು URL ಗಾಗಿ ನಿಯತಾಂಕಗಳಾಗಿ ಮತ್ತು ಅನುವಾದಿಸಬೇಕಾದ ಪಠ್ಯವನ್ನು ಮುಖ್ಯ ಭಾಗವಾಗಿ ಒದಗಿಸಿ, ಅನುವಾದಕ REST API ಗೆ ವಿನಂತಿ ಮಾಡುತ್ತದೆ. ಕೊನೆಗೆ, ಅನುವಾದವನ್ನು ಹಿಂತಿರುಗಿಸಲಾಗುತ್ತದೆ.

1. ನಿಮ್ಮ function ಆಪ್ ಅನ್ನು ಸ್ಥಳೀಯವಾಗಿ ಚಲಾಯಿಸಿ. ನಂತರ, ನಿಮ್ಮ `text-to-timer` HTTP ಟ್ರಿಗರ್ ಅನ್ನು ಪರೀಕ್ಷಿಸಿದ ರೀತಿಯಲ್ಲೇ curl ನಂತಹ ಸಾಧನವನ್ನು ಬಳಸಿಕೊಂಡು ಇದನ್ನು ಕರೆಯಬಹುದು. ಅನುವಾದಿಸಬೇಕಾದ ಪಠ್ಯ ಮತ್ತು ಭಾಷೆಗಳನ್ನು JSON ಮುಖ್ಯ ಭಾಗವಾಗಿ ಒದಗಿಸಿ:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    ಈ ಉದಾಹರಣೆಯು *30 ಸೆಕೆಂಡುಗಳ ಟೈಮರ್ ಹೊಂದಿಸಿ* ಫ್ರೆಂಚ್‌ನಿಂದ US ಇಂಗ್ಲಿಷ್‌ಗೆ ಅನುವಾದಿಸುತ್ತದೆ. ಇದು ಹಿಂತಿರುಗಿಸುವುದು *30 ಸೆಕೆಂಡುಗಳ ಟೈಮರ್ ಹೊಂದಿಸಿ*.

> 💁 ಈ ಕೋಡ್ ಅನ್ನು [code/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ಕಾಣಬಹುದು.

### ಕಾರ್ಯ - ಪಠ್ಯವನ್ನು ಅನುವಾದಿಸಲು ಅನುವಾದಕ ಫಂಕ್ಷನ್ ಬಳಸಿ

1. ತೆರೆಯಿರಿ `smart-timer` ಈಗಾಗಲೇ ತೆರೆಯದಿದ್ದರೆ, VS Code ನಲ್ಲಿ ಪ್ರಾಜೆಕ್ಟ್ ತೆರೆಯಿರಿ.

1. ನಿಮ್ಮ ಸ್ಮಾರ್ಟ್ ಟೈಮರ್‌ನಲ್ಲಿ 2 ಭಾಷೆಗಳನ್ನು ಹೊಂದಿಸಿರಲಾಗುತ್ತದೆ - LUIS ಗೆ ತರಬೇತಿ ನೀಡಲು ಬಳಸಿದ ಸರ್ವರ್‌ನ ಭಾಷೆ (ಬಳಕೆದಾರರಿಗೆ ಹೇಳುವ ಸಂದೇಶಗಳನ್ನು ರಚಿಸಲೂ ಇದೇ ಭಾಷೆಯನ್ನು ಬಳಸಲಾಗುತ್ತದೆ), ಮತ್ತು ಬಳಕೆದಾರರು ಮಾತನಾಡುವ ಭಾಷೆ. `LANGUAGE` ಹೆಡರ್ ಫೈಲ್‌ನಲ್ಲಿರುವ `config.h` ಸ್ಥಿರಾಂಕವನ್ನು ಬಳಕೆದಾರರು ಮಾತನಾಡುವ ಭಾಷೆಗೆ ಹೊಂದಿಸಿ, ಮತ್ತು LUIS ಗೆ ತರಬೇತಿ ನೀಡಲು ಬಳಸಿದ ಭಾಷೆಗಾಗಿ ಎಂಬ ಹೊಸ ಸ್ಥಿರಾಂಕವನ್ನು ಸೇರಿಸಿ `SERVER_LANGUAGE` :

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    ಇದನ್ನು ಬದಲಾಯಿಸಿ `<user language>` ನೀವು ಮಾತನಾಡುವ ಭಾಷೆಯ ಸ್ಥಳೀಯ ಹೆಸರುಗೆ, ಉದಾಹರಣೆಗೆ `fr-FR` ಫ್ರೆಂಚ್‌ಗಾಗಿ, ಅಥವಾ `zn-HK` ಕ್ಯಾಂಟನೀಸ್‌ಗಾಗಿ.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/kn/bing-translate.348aa796d6efe2a9.webp)

1. ಅನುವಾದಕ API ಕೀ ಮತ್ತು ಸ್ಥಳವನ್ನು ಇದರ ಕೆಳಗೆ ಸೇರಿಸಿ `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    ಇದನ್ನು ಬದಲಾಯಿಸಿ `<KEY>` ನಿಮ್ಮ ಅನುವಾದಕ ಸೇವೆಯ ಸಂಪನ್ಮೂಲದ API ಕೀಯಿಂದ. ಇದನ್ನು ಬದಲಾಯಿಸಿ `<LOCATION>` ಅನುವಾದಕ ಸೇವೆಯ ಸಂಪನ್ಮೂಲವನ್ನು ರಚಿಸಿದಾಗ ನೀವು ಬಳಸಿದ ಸ್ಥಳದಿಂದ.

1. ಅನುವಾದಕ ಟ್ರಿಗರ್ URL ಅನ್ನು ಇದರ ಕೆಳಗೆ ಸೇರಿಸಿ `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    ಇದನ್ನು ಬದಲಾಯಿಸಿ `<URL>` ಇದಕ್ಕಾಗಿ ಇರುವ URL ನಿಂದ `translate-text` ನಿಮ್ಮ function ಆಪ್‌ನಲ್ಲಿರುವ HTTP ಟ್ರಿಗರ್. ಇದು ಇದರ ಮೌಲ್ಯಕ್ಕೆ ಸಮನಾಗಿರುತ್ತದೆ `TEXT_TO_TIMER_FUNCTION_URL`, ಆದರೆ function ಹೆಸರಿನ ಬದಲು `translate-text` ಇರುತ್ತದೆ `text-to-timer`.

1. ಇದಕ್ಕೆ ಹೊಸ ಫೈಲ್ ಸೇರಿಸಿ `src` ಫೋಲ್ಡರ್‌ಗೆ, ಅದರ ಹೆಸರು `text_translator.h`.

1. ಈ ಹೊಸ `text_translator.h` ಹೆಡರ್ ಫೈಲ್‌ನಲ್ಲಿ ಪಠ್ಯವನ್ನು ಅನುವಾದಿಸುವ ವರ್ಗವಿರುತ್ತದೆ. ಈ ವರ್ಗವನ್ನು ಘೋಷಿಸಲು ಕೆಳಗಿನುದನ್ನು ಈ ಫೈಲ್‌ಗೆ ಸೇರಿಸಿ:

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

    ಇದು `TextTranslator` ವರ್ಗವನ್ನು ಘೋಷಿಸುವುದರ ಜೊತೆಗೆ ಈ ವರ್ಗದ ಒಂದು ಇನ್‌ಸ್ಟನ್ಸ್ ಅನ್ನು ರಚಿಸುತ್ತದೆ. ಈ ವರ್ಗವು WiFi ಕ್ಲೈಂಟ್‌ಗಾಗಿ ಒಂದೇ ಒಂದು ಫೀಲ್ಡ್ ಹೊಂದಿದೆ.

1. ಈ ವರ್ಗದ `public` ವಿಭಾಗಕ್ಕೆ, ಪಠ್ಯವನ್ನು ಅನುವಾದಿಸುವ ವಿಧಾನವನ್ನು ಸೇರಿಸಿ:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    ಈ ವಿಧಾನವು ಯಾವ ಭಾಷೆಯಿಂದ ಯಾವ ಭಾಷೆಗೆ ಅನುವಾದಿಸಬೇಕೆಂಬುದನ್ನು ಪಡೆಯುತ್ತದೆ. ಮಾತನ್ನು ನಿರ್ವಹಿಸುವಾಗ, ಮಾತನ್ನು ಬಳಕೆದಾರರ ಭಾಷೆಯಿಂದ LUIS ಸರ್ವರ್‌ನ ಭಾಷೆಗೆ ಅನುವಾದಿಸಲಾಗುತ್ತದೆ. ಪ್ರತಿಕ್ರಿಯೆಗಳನ್ನು ನೀಡುವಾಗ, LUIS ಸರ್ವರ್‌ನ ಭಾಷೆಯಿಂದ ಬಳಕೆದಾರರ ಭಾಷೆಗೆ ಅನುವಾದಿಸಲಾಗುತ್ತದೆ.

1. ಈ ವಿಧಾನದಲ್ಲಿ, ಅನುವಾದಿಸಬೇಕಾದ ಪಠ್ಯ ಮತ್ತು ಭಾಷೆಗಳನ್ನು ಒಳಗೊಂಡ JSON ಮುಖ್ಯ ಭಾಗವನ್ನು ರಚಿಸುವ ಕೋಡ್ ಸೇರಿಸಿ:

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

1. ಇದರ ಕೆಳಗೆ, ಸರ್ವರ್‌ಲೆಸ್ function ಆಪ್‌ಗೆ ಮುಖ್ಯ ಭಾಗವನ್ನು ಕಳುಹಿಸಲು ಈ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. ಮುಂದೆ, ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ಪಡೆಯಲು ಕೋಡ್ ಸೇರಿಸಿ:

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

1. ಕೊನೆಗೆ, ಸಂಪರ್ಕವನ್ನು ಮುಚ್ಚಿ ಅನುವಾದಿತ ಪಠ್ಯವನ್ನು ಹಿಂತಿರುಗಿಸಲು ಕೋಡ್ ಸೇರಿಸಿ:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### ಕಾರ್ಯ - ಗುರುತಿಸಿದ ಮಾತು ಮತ್ತು ಪ್ರತಿಕ್ರಿಯೆಗಳನ್ನು ಅನುವಾದಿಸಿ

1. ತೆರೆಯಿರಿ `main.cpp` ಫೈಲ್.

1. ಫೈಲ್‌ನ ಮೇಲ್ಭಾಗದಲ್ಲಿ, ಇದಕ್ಕಾಗಿ include ನಿರ್ದೇಶನವನ್ನು ಸೇರಿಸಿ `TextTranslator` ವರ್ಗದ ಹೆಡರ್ ಫೈಲ್:

    ```cpp
    #include "text_translator.h"
    ```

1. ಟೈಮರ್ ಹೊಂದಿಸಿದಾಗ ಅಥವಾ ಅವಧಿ ಮುಗಿದಾಗ ಹೇಳುವ ಪಠ್ಯವನ್ನು ಅನುವಾದಿಸಬೇಕಾಗುತ್ತದೆ. ಇದಕ್ಕಾಗಿ, ಇದರ ಮೊದಲ ಸಾಲಾಗಿ ಈ ಕೆಳಗಿನುದನ್ನು ಸೇರಿಸಿ `say` ಫಂಕ್ಷನ್:

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    ಇದು ಪಠ್ಯವನ್ನು ಬಳಕೆದಾರರ ಭಾಷೆಗೆ ಅನುವಾದಿಸುತ್ತದೆ.

1. ನಲ್ಲಿ `processAudio` ಫಂಕ್ಷನ್, ಸೆರೆಹಿಡಿದ ಆಡಿಯೊದಿಂದ ಪಠ್ಯವನ್ನು ಇದರೊಂದಿಗೆ ಪಡೆಯಲಾಗುತ್ತದೆ `String text = speechToText.convertSpeechToText();` ಕಾಲ್. ಈ ಕಾಲ್‌ನ ನಂತರ, ಪಠ್ಯವನ್ನು ಅನುವಾದಿಸಿ:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    ಇದು ಪಠ್ಯವನ್ನು ಬಳಕೆದಾರರ ಭಾಷೆಯಿಂದ ಸರ್ವರ್‌ನಲ್ಲಿ ಬಳಸಿದ ಭಾಷೆಗೆ ಅನುವಾದಿಸುತ್ತದೆ.

1. ಈ ಕೋಡ್ ಅನ್ನು ನಿರ್ಮಿಸಿ, ನಿಮ್ಮ Wio Terminal ಗೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಮತ್ತು ಸೀರಿಯಲ್ ಮಾನಿಟರ್ ಮೂಲಕ ಪರೀಕ್ಷಿಸಿ. ಸೀರಿಯಲ್ ಮಾನಿಟರ್‌ನಲ್ಲಿ `Ready` ಕಾಣಿಸಿಕೊಂಡಾಗ, C ಬಟನ್ ಒತ್ತಿ (ಅದು ಎಡಭಾಗದಲ್ಲಿರುವ, ಪವರ್ ಸ್ವಿಚ್‌ಗೆ ಅತಿ ಹತ್ತಿರದ ಬಟನ್), ನಂತರ ಮಾತನಾಡಿ. ನಿಮ್ಮ function ಆಪ್ ಚಾಲನೆಯಲ್ಲಿದೆಯೇ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಂಡು, ಬಳಕೆದಾರರ ಭಾಷೆಯಲ್ಲಿ ಟೈಮರ್ ಕೇಳಿ; ಆ ಭಾಷೆಯನ್ನು ನೀವೇ ಮಾತನಾಡಬಹುದು ಅಥವಾ ಅನುವಾದ ಆಪ್ ಬಳಸಬಹುದು.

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

> 💁 ಈ ಕೋಡ್ ಅನ್ನು [code/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ಕಾಣಬಹುದು.

😀 ನಿಮ್ಮ ಬಹುಭಾಷಾ ಟೈಮರ್ ಪ್ರೋಗ್ರಾಂ ಯಶಸ್ವಿಯಾಗಿದೆ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->