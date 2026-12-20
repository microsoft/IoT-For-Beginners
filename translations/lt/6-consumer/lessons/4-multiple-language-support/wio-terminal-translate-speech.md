# Kalbos vertimas – Wio Terminal

Šioje pamokos dalyje parašysite kodą tekstui versti naudojant vertimo paslaugą.

## Teksto vertimas į kalbą naudojant vertimo paslaugą

Kalbos paslaugos REST API nepalaiko tiesioginio vertimo, todėl vietoj jos galite naudoti vertimo paslaugą tekstui, gautam iš kalbos į tekstą paslaugos, ir sakytinio atsakymo tekstui versti. Ši paslauga turi REST API, kurį galite naudoti tekstui versti, tačiau, kad naudotis ja būtų paprasčiau, ji bus apgaubta kitu HTTP trigeriu jūsų funkcijų programoje.

### Užduotis – sukurti bepserverę funkciją tekstui versti

1. Atidarykite savo `smart-timer-trigger` projektą naudodami VS Code ir atidarykite terminalą įsitikinę, kad aktyvinta virtualioji aplinka. Jei ne, uždarykite terminalą ir sukurkite jį iš naujo.

1. Atidarykite `local.settings.json` failą ir pridėkite vertimo API rakto bei vietos nustatymus:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    Pakeiskite `<key>` savo vertimo paslaugos ištekliaus API raktu. Pakeiskite `<location>` vieta, kurią naudojote kurdami vertimo paslaugos išteklių.

1. Pridėkite prie šios programos naują HTTP trigerį, pavadintą `translate-text` naudodami šią komandą funkcijų programos projekto šakniniame aplanke atidarytame VS Code terminale:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    Taip bus sukurtas HTTP trigeris, pavadintas `translate-text`.

1. Pakeiskite failo `__init__.py` turinį aplanke `translate-text` toliau pateiktu turiniu:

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

    Šis kodas iš HTTP užklausos ištraukia tekstą ir kalbas. Tada jis siunčia užklausą vertimo REST API, perduoda kalbas kaip URL parametrus, o verčiamą tekstą – užklausos turinyje. Galiausiai grąžinamas vertimas.

1. Paleiskite funkcijų programą savo kompiuteryje. Tada galite ją iškviesti naudodami tokį įrankį kaip curl, taip pat, kaip bandėte savo `text-to-timer` HTTP trigerį. Nepamirškite JSON užklausos turinyje perduoti verčiamo teksto ir kalbų:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    Šiame pavyzdyje verčiama *Définir une minuterie de 30 secondes* iš prancūzų kalbos į JAV anglų kalbą. Bus grąžintas tekstas *Set a 30-second timer*.

> 💁 Šį kodą rasite aplanke [kodo/funkcijų](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) .

### Užduotis – naudoti vertimo funkciją tekstui versti

1. Atidarykite `smart-timer` projektą naudodami VS Code, jei jis dar neatidarytas.

1. Jūsų išmaniajame laikmatyje bus nustatytos 2 kalbos – serverio kalba, naudota LUIS mokymui, (ta pati kalba taip pat naudojama kuriant naudotojui skirtus pranešimus,)ir naudotojo kalba. Atnaujinkite `LANGUAGE` konstantą faile `config.h` antraštės, kad joje būtų nurodyta naudotojo kalba, ir pridėkite naują konstantą, pavadintą `SERVER_LANGUAGE` LUIS mokymui naudota kalba:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    Pakeiskite `<user language>` kalbos, kuria kalbėsite, lokalės pavadinimu, pavyzdžiui, `fr-FR` prancūzų kalbai arba `zn-HK` kantoniečių kalbai.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/lt/bing-translate.348aa796d6efe2a9.webp)

1. Po `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    pridėkite vertimo API raktą ir vietą. `<KEY>` Pakeiskite `<LOCATION>` savo vertimo paslaugos ištekliaus API raktu. Pakeiskite vieta, kurią naudojote kurdami vertimo paslaugos išteklių.

1. Po `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    pridėkite vertimo trigerio URL. `<URL>` Pakeiskite `translate-text` savo funkcijų programos HTTP trigerio URL. Jis bus toks pat kaip reikšmė `TEXT_TO_TIMER_FUNCTION_URL`, tik funkcijos pavadinimas bus `translate-text` vietoj `text-to-timer`.

1. Aplanke `src` sukurkite naują failą, pavadintą `text_translator.h`.

1. Šiame naujame `text_translator.h` antraštės faile bus klasė tekstui versti. Įtraukite į šį failą toliau pateiktą kodą, kad deklaruotumėte šią klasę:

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

    Taip deklaruojama `TextTranslator` klasė ir sukuriamas šios klasės egzempliorius. Klasėje yra vienas laukas WiFi klientui.

1. Šios klasės `public` skiltyje pridėkite teksto vertimo metodą:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    Šis metodas priima kalbą, iš kurios verčiama, ir kalbą, į kurią verčiama. Apdorojant kalbą, ji bus verčiama iš naudotojo kalbos į LUIS serverio kalbą, o teikiant atsakymus – iš LUIS serverio kalbos į naudotojo kalbą.

1. Šiame metode pridėkite kodą, kuris sukurs JSON turinį su verčiamu tekstu ir kalbomis:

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

1. Po šiuo kodu pridėkite toliau pateiktą kodą, kuris nusiųs turinį į bepserverę funkcijų programą:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Tada pridėkite kodą atsakymui gauti:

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

1. Galiausiai pridėkite kodą ryšiui uždaryti ir išverstam tekstui grąžinti:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### Užduotis – išversti atpažintą kalbą ir atsakymus

1. Atidarykite `main.cpp` failą.

1. Failo pradžioje pridėkite įtraukimo direktyvą, skirtą `TextTranslator` klasės antraštės failui:

    ```cpp
    #include "text_translator.h"
    ```

1. Tekstą, pasakomą nustačius arba pasibaigus laikmačiui, reikia išversti. Tam pridėkite toliau pateiktą kodą kaip pirmąją `say` funkcijos eilutę:

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Taip tekstas bus išverstas į naudotojo kalbą.

1. Funkcijoje `processAudio` tekstas gaunamas iš įrašyto garso naudojant `String text = speechToText.convertSpeechToText();` iškvietimą. Po šio iškvietimo išverskite tekstą:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Taip tekstas bus išverstas iš naudotojo kalbos į serveryje naudojamą kalbą.

1. Sukompiliuokite šį kodą, įkelkite jį į Wio Terminal ir išbandykite naudodami nuosekliojo prievado monitorių. Kai nuosekliojo prievado monitoriuje pamatysite `Ready` , paspauskite C mygtuką (esantį kairėje pusėje, arčiausiai maitinimo jungiklio,)ir kalbėkite. Įsitikinkite, kad funkcijų programa veikia, ir paprašykite nustatyti laikmatį naudotojo kalba – kalbėkite patys ta kalba arba naudokite vertimo programą.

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

> 💁 Šį kodą rasite aplanke [kodo/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) .

😀 Jūsų daugiakalbė laikmačio programa veikia sėkmingai!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->