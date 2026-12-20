# Translate speech - Wio Terminal

For dis part of di lesson, you go write code to translate text wit di translator service.

## Convert text to speech wit di translator service

Di speech service REST API no dey support direct translation. Instead, you fit use di Translator service to translate di text wey di speech to text service generate, and di text of di spoken response. Dis service get REST API wey you fit use to translate di text, but to make am easier to use, we go wrap am inside another HTTP trigger for your functions app.

### Task - create serverless function to translate text

1. Open your `smart-timer-trigger` project for VS Code, and open di terminal make sure say di virtual environment dey active. If e no dey active, close and create di terminal again.

1. Open di `local.settings.json` file and add settings for di translator API key and location:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    Change `<key>` to di API key for your translator service resource. Change `<location>` to di location wey you use wen you create di translator service resource.

1. Add new HTTP trigger to dis app wey dem call `translate-text` using dis command from inside di VS Code terminal for di root folder of di functions app project:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    Dis go create HTTP trigger wey dem call `translate-text`.

1. Change di contents of di `__init__.py` file wey dey inside di `translate-text` folder to dis:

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

    Dis code dey extract di text and languages from di HTTP request. E come send request to di translator REST API, pass di languages as parameters for di URL and di text to translate as di body. Finally, e return di translation.

1. Run your function app locally. You fit then call am wit tool like curl, the same way wey you test your `text-to-timer` HTTP trigger. Make sure say you pass di text to translate and di languages as JSON body:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    Dis example dey translate *Set timer for 30 seconds* from French to US English. E go return *Set timer for 30 seconds*.

> 💁 You fit find dis code for di [code/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) folder.

### Task - use di translator function to translate text

1. Open di `smart-timer` project for VS Code if e no don open already.

1. Your smart timer go get 2 languages set - di language of di server wey dem use train LUIS (dem also use di same language to build di messages wey dem go speak to di user), plus di language wey di user dey speak. Update di `LANGUAGE` constant for di `config.h` header file make e be di language wey di user go speak, and add new constant wey dem call `SERVER_LANGUAGE` for di language wey dem use train LUIS:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    Change `<user language>` to di locale name for di language wey you go speak, for example `fr-FR` for French, or `zn-HK` for Cantonese.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/pcm/bing-translate.348aa796d6efe2a9.webp)

1. Add di translator API key and location under di `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    Change `<KEY>` to di API key for your translator service resource. Change `<LOCATION>` to di location wey you use wen you create di translator service resource.

1. Add di translator trigger URL under di `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    Change `<URL>` to di URL for di `translate-text` HTTP trigger for your function app. E go be di same as di value for `TEXT_TO_TIMER_FUNCTION_URL`, but di function name go be `translate-text` instead of `text-to-timer`.

1. Add new file to di `src` folder wey dem call `text_translator.h`.

1. Dis new `text_translator.h` header file go get class wey dey translate text. Add dis to di file to declare dis class:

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

    Dis dey declare di `TextTranslator` class, together wit one instance of dis class. Di class get just one field for di WiFi client.

1. For di `public` section of dis class, add method to translate text:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    Dis method dey take di language to translate from and di language to translate to. Wen e dey handle speech, e go translate speech from di user language to di LUIS server language; wen e dey give responses, e go translate from di LUIS server language to di users' language.

1. For dis method, add code to build JSON body wey contain di text to translate and di languages:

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

1. Under dis, add dis code to send di body to di serverless function app:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Next, add code to get di response:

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

1. Finally, add code to close di connection and return di translated text:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### Task - translate di speech wey e recognize and di responses

1. Open di `main.cpp` file.

1. Add include directive for di top of di file for di `TextTranslator` class header file:

    ```cpp
    #include "text_translator.h"
    ```

1. Di text wey dem dey talk wen dem set timer or wen e expire need translation. To do dis, add dis as di first line of di `say` function:

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Dis go translate di text to di users' language.

1. Inside di `processAudio` function, e dey collect text from di audio wey dem capture wit di `String text = speechToText.convertSpeechToText();` call. After dis call, translate di text:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Dis go translate di text from di users' language enter di language wey dem dey use for di server.

1. Build dis code, upload am go your Wio Terminal and test am through di serial monitor. Once you see `Ready` for di serial monitor, press di C button (di one wey dey for di left side, nearest to di power switch), and talk. Make sure say your function app dey run, then request timer for di user language, either by speaking di language yourself, or by using translation app.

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

> 💁 You fit find dis code for di [code/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) folder.

😀 Your multilingual timer program don succeed!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->