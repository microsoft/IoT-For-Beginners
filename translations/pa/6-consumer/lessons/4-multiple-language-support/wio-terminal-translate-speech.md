# ਬੋਲੀ ਦਾ ਅਨੁਵਾਦ ਕਰੋ - Wio Terminal

ਇਸ ਪਾਠ ਦੇ ਇਸ ਭਾਗ ਵਿੱਚ, ਤੁਸੀਂ ਅਨੁਵਾਦ ਸੇਵਾ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਟੈਕਸਟ ਦਾ ਅਨੁਵਾਦ ਕਰਨ ਲਈ ਕੋਡ ਲਿਖੋਗੇ।

## ਅਨੁਵਾਦ ਸੇਵਾ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਟੈਕਸਟ ਨੂੰ ਬੋਲੀ ਵਿੱਚ ਬਦਲੋ

ਬੋਲੀ ਸੇਵਾ REST API ਸਿੱਧੇ ਅਨੁਵਾਦਾਂ ਦਾ ਸਮਰਥਨ ਨਹੀਂ ਕਰਦੀ। ਇਸ ਦੀ ਬਜਾਏ, ਤੁਸੀਂ ਬੋਲੀ ਤੋਂ ਟੈਕਸਟ ਸੇਵਾ ਦੁਆਰਾ ਤਿਆਰ ਕੀਤੇ ਟੈਕਸਟ ਅਤੇ ਬੋਲੇ ਗਏ ਜਵਾਬ ਦੇ ਟੈਕਸਟ ਦਾ ਅਨੁਵਾਦ ਕਰਨ ਲਈ Translator ਸੇਵਾ ਦੀ ਵਰਤੋਂ ਕਰ ਸਕਦੇ ਹੋ। ਇਸ ਸੇਵਾ ਵਿੱਚ ਇੱਕ REST API ਹੈ ਜਿਸ ਦੀ ਵਰਤੋਂ ਤੁਸੀਂ ਟੈਕਸਟ ਦਾ ਅਨੁਵਾਦ ਕਰਨ ਲਈ ਕਰ ਸਕਦੇ ਹੋ, ਪਰ ਇਸਨੂੰ ਵਰਤਣਾ ਆਸਾਨ ਬਣਾਉਣ ਲਈ ਤੁਹਾਡੇ ਫੰਕਸ਼ਨ ਐਪ ਵਿੱਚ ਇੱਕ ਹੋਰ HTTP ਟ੍ਰਿਗਰ ਦੇ ਅੰਦਰ ਰੱਖਿਆ ਜਾਵੇਗਾ।

### ਕੰਮ - ਟੈਕਸਟ ਦਾ ਅਨੁਵਾਦ ਕਰਨ ਲਈ ਸਰਵਰਲੈੱਸ ਫੰਕਸ਼ਨ ਬਣਾਓ

1. ਆਪਣਾ `smart-timer-trigger` VS Code ਵਿੱਚ ਪ੍ਰੋਜੈਕਟ ਖੋਲ੍ਹੋ ਅਤੇ ਟਰਮੀਨਲ ਖੋਲ੍ਹੋ। ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਵਰਚੁਅਲ ਇਨਵਾਇਰਨਮੈਂਟ ਸਰਗਰਮ ਹੈ। ਜੇ ਨਹੀਂ, ਤਾਂ ਟਰਮੀਨਲ ਬੰਦ ਕਰਕੇ ਮੁੜ ਬਣਾਓ।

1. ਖੋਲ੍ਹੋ `local.settings.json` ਫਾਈਲ ਅਤੇ Translator API ਕੁੰਜੀ ਤੇ ਟਿਕਾਣੇ ਲਈ ਸੈਟਿੰਗਾਂ ਜੋੜੋ:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    ਬਦਲੋ `<key>` ਆਪਣੇ Translator ਸੇਵਾ ਸਰੋਤ ਦੀ API ਕੁੰਜੀ ਨਾਲ। ਬਦਲੋ `<location>` ਉਸ ਟਿਕਾਣੇ ਨਾਲ ਜੋ ਤੁਸੀਂ Translator ਸੇਵਾ ਸਰੋਤ ਬਣਾਉਂਦੇ ਸਮੇਂ ਵਰਤਿਆ ਸੀ।

1. ਇਸ ਐਪ ਵਿੱਚ ਇੱਕ ਨਵਾਂ HTTP ਟ੍ਰਿਗਰ ਜੋੜੋ, ਜਿਸਦਾ ਨਾਮ `translate-text` ਹੋਵੇ। ਇਸ ਲਈ ਫੰਕਸ਼ਨ ਐਪ ਪ੍ਰੋਜੈਕਟ ਦੇ ਰੂਟ ਫੋਲਡਰ ਵਿੱਚ VS Code ਟਰਮੀਨਲ ਤੋਂ ਹੇਠਾਂ ਦਿੱਤੀ ਕਮਾਂਡ ਵਰਤੋ:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    ਇਸ ਨਾਲ ਇੱਕ HTTP ਟ੍ਰਿਗਰ ਬਣੇਗਾ, ਜਿਸਦਾ ਨਾਮ `translate-text`.

1. ਦੀ ਸਮੱਗਰੀ ਬਦਲੋ `__init__.py` ਫਾਈਲ, ਜੋ `translate-text` ਫੋਲਡਰ ਵਿੱਚ ਹੈ, ਹੇਠਾਂ ਦਿੱਤੇ ਕੋਡ ਨਾਲ:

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

    ਇਹ ਕੋਡ HTTP ਬੇਨਤੀ ਵਿੱਚੋਂ ਟੈਕਸਟ ਅਤੇ ਭਾਸ਼ਾਵਾਂ ਕੱਢਦਾ ਹੈ। ਫਿਰ ਇਹ Translator REST API ਨੂੰ ਬੇਨਤੀ ਭੇਜਦਾ ਹੈ, URL ਲਈ ਪੈਰਾਮੀਟਰਾਂ ਵਜੋਂ ਭਾਸ਼ਾਵਾਂ ਅਤੇ ਬਾਡੀ ਵਜੋਂ ਅਨੁਵਾਦ ਲਈ ਟੈਕਸਟ ਦਿੰਦਾ ਹੈ। ਅੰਤ ਵਿੱਚ, ਅਨੁਵਾਦ ਵਾਪਸ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।

1. ਆਪਣਾ ਫੰਕਸ਼ਨ ਐਪ ਸਥਾਨਕ ਤੌਰ 'ਤੇ ਚਲਾਓ। ਫਿਰ ਤੁਸੀਂ ਇਸਨੂੰ curl ਵਰਗੇ ਟੂਲ ਨਾਲ ਉਸੇ ਤਰ੍ਹਾਂ ਕਾਲ ਕਰ ਸਕਦੇ ਹੋ, ਜਿਵੇਂ ਤੁਸੀਂ ਆਪਣੇ `text-to-timer` HTTP ਟ੍ਰਿਗਰ ਦੀ ਜਾਂਚ ਕੀਤੀ ਸੀ। ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਟੈਕਸਟ ਅਤੇ ਭਾਸ਼ਾਵਾਂ ਅਨੁਵਾਦ ਲਈ JSON ਬਾਡੀ ਵਜੋਂ ਦਿੱਤੀਆਂ ਗਈਆਂ ਹਨ:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    ਇਹ ਉਦਾਹਰਨ ਅਨੁਵਾਦ ਕਰਦੀ ਹੈ *Définir une minuterie de 30 secondes* ਫਰਾਂਸੀਸੀ ਤੋਂ ਅਮਰੀਕੀ ਅੰਗਰੇਜ਼ੀ ਵਿੱਚ। ਇਹ ਵਾਪਸ ਕਰੇਗੀ *Set a 30-second timer*.

> 💁 ਇਹ ਕੋਡ ਤੁਸੀਂ [ਕੋਡ/ਫੰਕਸ਼ਨ](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) ਫੋਲਡਰ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ।

### ਕੰਮ - ਟੈਕਸਟ ਦਾ ਅਨੁਵਾਦ ਕਰਨ ਲਈ Translator ਫੰਕਸ਼ਨ ਵਰਤੋ

1. ਖੋਲ੍ਹੋ `smart-timer` ਜੇ ਇਹ ਪਹਿਲਾਂ ਤੋਂ ਖੁੱਲ੍ਹਾ ਨਹੀਂ ਹੈ, ਤਾਂ VS Code ਵਿੱਚ ਪ੍ਰੋਜੈਕਟ ਖੋਲ੍ਹੋ।

1. ਤੁਹਾਡੇ ਸਮਾਰਟ ਟਾਈਮਰ ਵਿੱਚ 2 ਭਾਸ਼ਾਵਾਂ ਸੈੱਟ ਹੋਣਗੀਆਂ - ਉਸ ਸਰਵਰ ਦੀ ਭਾਸ਼ਾ ਜਿਸਦੀ ਵਰਤੋਂ LUIS ਨੂੰ ਸਿਖਲਾਈ ਦੇਣ ਲਈ ਕੀਤੀ ਗਈ ਸੀ (ਇਹੀ ਭਾਸ਼ਾ ਵਰਤੋਂਕਾਰ ਨੂੰ ਸੁਣਾਏ ਜਾਣ ਵਾਲੇ ਸੁਨੇਹੇ ਬਣਾਉਣ ਲਈ ਵੀ ਵਰਤੀ ਜਾਂਦੀ ਹੈ), ਅਤੇ ਵਰਤੋਂਕਾਰ ਦੁਆਰਾ ਬੋਲੀ ਜਾਣ ਵਾਲੀ ਭਾਸ਼ਾ। `LANGUAGE` ਵਿੱਚ `config.h` ਕਾਂਸਟੈਂਟ ਨੂੰ ਵਰਤੋਂਕਾਰ ਦੁਆਰਾ ਬੋਲੀ ਜਾਣ ਵਾਲੀ ਭਾਸ਼ਾ ਬਣਾਉਣ ਲਈ ਹੈਡਰ ਫਾਈਲ ਅਪਡੇਟ ਕਰੋ, ਅਤੇ LUIS ਨੂੰ ਸਿਖਲਾਈ ਦੇਣ ਲਈ ਵਰਤੀ ਗਈ ਭਾਸ਼ਾ ਵਾਸਤੇ `SERVER_LANGUAGE` ਨਾਮ ਦਾ ਨਵਾਂ ਕਾਂਸਟੈਂਟ ਜੋੜੋ:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    ਬਦਲੋ `<user language>` ਉਸ ਭਾਸ਼ਾ ਦੇ ਲੋਕੇਲ ਨਾਮ ਨਾਲ ਜਿਸ ਵਿੱਚ ਤੁਸੀਂ ਬੋਲੋਗੇ, ਉਦਾਹਰਨ ਲਈ `fr-FR` ਫਰਾਂਸੀਸੀ ਲਈ, ਜਾਂ `zn-HK` ਕੈਂਟੋਨੀਜ਼ ਲਈ।

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/pa/bing-translate.348aa796d6efe2a9.webp)

1. Translator API ਕੁੰਜੀ ਅਤੇ ਟਿਕਾਣਾ, ਇਸਦੇ ਹੇਠਾਂ ਜੋੜੋ `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    ਬਦਲੋ `<KEY>` ਆਪਣੇ Translator ਸੇਵਾ ਸਰੋਤ ਦੀ API ਕੁੰਜੀ ਨਾਲ। ਬਦਲੋ `<LOCATION>` ਉਸ ਟਿਕਾਣੇ ਨਾਲ ਜੋ ਤੁਸੀਂ Translator ਸੇਵਾ ਸਰੋਤ ਬਣਾਉਂਦੇ ਸਮੇਂ ਵਰਤਿਆ ਸੀ।

1. Translator ਟ੍ਰਿਗਰ URL, ਇਸਦੇ ਹੇਠਾਂ ਜੋੜੋ `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    ਬਦਲੋ `<URL>` ਦੇ URL ਨਾਲ `translate-text` ਤੁਹਾਡੇ ਫੰਕਸ਼ਨ ਐਪ ਵਿੱਚ HTTP ਟ੍ਰਿਗਰ। ਇਹ ਉਸੇ ਮੁੱਲ ਵਰਗਾ ਹੋਵੇਗਾ ਜੋ `TEXT_TO_TIMER_FUNCTION_URL`ਲਈ ਹੈ, ਪਰ ਫੰਕਸ਼ਨ ਦਾ ਨਾਮ `translate-text` ਦੀ ਥਾਂ ਵਰਤਿਆ ਗਿਆ ਹੋਵੇ। `text-to-timer`.

1. ਵਿੱਚ ਇੱਕ ਨਵੀਂ ਫਾਈਲ ਜੋੜੋ `src` ਨਾਮ ਨਾਲ `text_translator.h`.

1. ਇਹ ਨਵੀਂ `text_translator.h` ਹੈਡਰ ਫਾਈਲ ਵਿੱਚ ਟੈਕਸਟ ਦਾ ਅਨੁਵਾਦ ਕਰਨ ਵਾਲੀ ਕਲਾਸ ਹੋਵੇਗੀ। ਇਸ ਕਲਾਸ ਦੀ ਘੋਸ਼ਣਾ ਕਰਨ ਲਈ ਇਸ ਫਾਈਲ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜੋ:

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

    ਇਹ ਘੋਸ਼ਿਤ ਕਰਦਾ ਹੈ `TextTranslator` ਕਲਾਸ ਅਤੇ ਇਸ ਕਲਾਸ ਦਾ ਇੱਕ ਇੰਸਟੈਂਸ। ਕਲਾਸ ਵਿੱਚ WiFi ਕਲਾਇੰਟ ਲਈ ਇੱਕ ਹੀ ਫੀਲਡ ਹੈ।

1. ਇਸ ਕਲਾਸ ਦੇ `public` ਸੈਕਸ਼ਨ ਵਿੱਚ ਟੈਕਸਟ ਦਾ ਅਨੁਵਾਦ ਕਰਨ ਲਈ ਇੱਕ ਮੈਥਡ ਜੋੜੋ:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    ਇਹ ਮੈਥਡ ਅਨੁਵਾਦ ਕਰਨ ਲਈ ਮੂਲ ਭਾਸ਼ਾ ਅਤੇ ਮੰਜ਼ਿਲ ਭਾਸ਼ਾ ਲੈਂਦਾ ਹੈ। ਬੋਲੀ ਸੰਭਾਲਦੇ ਸਮੇਂ, ਬੋਲੀ ਦਾ ਅਨੁਵਾਦ ਵਰਤੋਂਕਾਰ ਦੀ ਭਾਸ਼ਾ ਤੋਂ LUIS ਸਰਵਰ ਦੀ ਭਾਸ਼ਾ ਵਿੱਚ ਕੀਤਾ ਜਾਵੇਗਾ; ਅਤੇ ਜਵਾਬ ਦਿੰਦੇ ਸਮੇਂ, ਅਨੁਵਾਦ LUIS ਸਰਵਰ ਦੀ ਭਾਸ਼ਾ ਤੋਂ ਵਰਤੋਂਕਾਰਾਂ ਦੀ ਭਾਸ਼ਾ ਵਿੱਚ ਕੀਤਾ ਜਾਵੇਗਾ।

1. ਇਸ ਮੈਥਡ ਵਿੱਚ, ਅਨੁਵਾਦ ਲਈ ਟੈਕਸਟ ਅਤੇ ਭਾਸ਼ਾਵਾਂ ਵਾਲੀ JSON ਬਾਡੀ ਬਣਾਉਣ ਲਈ ਕੋਡ ਜੋੜੋ:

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

1. ਇਸ ਤੋਂ ਹੇਠਾਂ, ਬਾਡੀ ਨੂੰ ਸਰਵਰਲੈੱਸ ਫੰਕਸ਼ਨ ਐਪ ਨੂੰ ਭੇਜਣ ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜੋ:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. ਅੱਗੇ, ਜਵਾਬ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਕੋਡ ਜੋੜੋ:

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

1. ਅੰਤ ਵਿੱਚ, ਕਨੈਕਸ਼ਨ ਬੰਦ ਕਰਨ ਅਤੇ ਅਨੁਵਾਦ ਕੀਤਾ ਟੈਕਸਟ ਵਾਪਸ ਕਰਨ ਲਈ ਕੋਡ ਜੋੜੋ:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### ਕੰਮ - ਪਛਾਣੀ ਗਈ ਬੋਲੀ ਅਤੇ ਜਵਾਬਾਂ ਦਾ ਅਨੁਵਾਦ ਕਰੋ

1. ਖੋਲ੍ਹੋ `main.cpp` ਫਾਈਲ।

1. ਫਾਈਲ ਦੇ ਸਿਖਰ 'ਤੇ `TextTranslator` ਕਲਾਸ ਦੀ ਹੈਡਰ ਫਾਈਲ ਲਈ include ਡਾਇਰੈਕਟਿਵ ਜੋੜੋ:

    ```cpp
    #include "text_translator.h"
    ```

1. ਟਾਈਮਰ ਸੈੱਟ ਜਾਂ ਸਮਾਪਤ ਹੋਣ 'ਤੇ ਬੋਲੇ ਜਾਣ ਵਾਲੇ ਟੈਕਸਟ ਦਾ ਅਨੁਵਾਦ ਕਰਨ ਦੀ ਲੋੜ ਹੈ। ਇਹ ਕਰਨ ਲਈ, `say` ਫੰਕਸ਼ਨ ਦੀ ਪਹਿਲੀ ਲਾਈਨ ਵਜੋਂ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜੋ:

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    ਇਹ ਟੈਕਸਟ ਦਾ ਅਨੁਵਾਦ ਵਰਤੋਂਕਾਰ ਦੀ ਭਾਸ਼ਾ ਵਿੱਚ ਕਰੇਗਾ।

1. ਵਿੱਚ `processAudio` ਫੰਕਸ਼ਨ, ਕੈਪਚਰ ਕੀਤੀ ਆਡੀਓ ਵਿੱਚੋਂ ਟੈਕਸਟ `String text = speechToText.convertSpeechToText();` ਕਾਲ ਨਾਲ ਪ੍ਰਾਪਤ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਇਸ ਕਾਲ ਤੋਂ ਬਾਅਦ, ਟੈਕਸਟ ਦਾ ਅਨੁਵਾਦ ਕਰੋ:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    ਇਹ ਟੈਕਸਟ ਦਾ ਅਨੁਵਾਦ ਵਰਤੋਂਕਾਰ ਦੀ ਭਾਸ਼ਾ ਤੋਂ ਸਰਵਰ 'ਤੇ ਵਰਤੀ ਗਈ ਭਾਸ਼ਾ ਵਿੱਚ ਕਰੇਗਾ।

1. ਇਹ ਕੋਡ ਬਣਾਓ, ਇਸਨੂੰ ਆਪਣੇ Wio Terminal 'ਤੇ ਅੱਪਲੋਡ ਕਰੋ ਅਤੇ ਸੀਰੀਅਲ ਮਾਨੀਟਰ ਰਾਹੀਂ ਜਾਂਚੋ। ਜਦੋਂ ਤੁਸੀਂ ਸੀਰੀਅਲ ਮਾਨੀਟਰ ਵਿੱਚ `Ready` ਵੇਖੋ, ਤਾਂ C ਬਟਨ ਦਬਾਓ (ਇਹ ਖੱਬੇ ਪਾਸੇ ਵਾਲਾ ਬਟਨ ਹੈ, ਪਾਵਰ ਸਵਿੱਚ ਦੇ ਸਭ ਤੋਂ ਨੇੜੇ)ਅਤੇ ਬੋਲੋ। ਯਕੀਨੀ ਬਣਾਓ ਕਿ ਤੁਹਾਡਾ ਫੰਕਸ਼ਨ ਐਪ ਚੱਲ ਰਿਹਾ ਹੈ, ਫਿਰ ਵਰਤੋਂਕਾਰ ਦੀ ਭਾਸ਼ਾ ਵਿੱਚ ਟਾਈਮਰ ਦੀ ਬੇਨਤੀ ਕਰੋ। ਤੁਸੀਂ ਉਹ ਭਾਸ਼ਾ ਖੁਦ ਬੋਲ ਸਕਦੇ ਹੋ ਜਾਂ ਅਨੁਵਾਦ ਐਪ ਵਰਤ ਸਕਦੇ ਹੋ।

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

> 💁 ਇਹ ਕੋਡ ਤੁਸੀਂ [ਕੋਡ/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) ਫੋਲਡਰ ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ।

😀 ਤੁਹਾਡਾ ਬਹੁ-ਭਾਸ਼ਾਈ ਟਾਈਮਰ ਪ੍ਰੋਗਰਾਮ ਸਫਲ ਰਿਹਾ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->