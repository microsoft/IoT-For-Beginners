# Beszéd fordítása – Wio Terminal

A lecke ezen részében kódot írsz, amellyel a fordítószolgáltatás segítségével szöveget fordíthatsz.

## Szöveg beszéddé alakítása a fordítószolgáltatással

A beszédszolgáltatás REST API-ja nem támogatja a közvetlen fordítást. Ehelyett a Translator szolgáltatással fordíthatod le a beszéd-szöveg átalakító szolgáltatás által előállított szöveget és az elhangzó választ. Ez a szolgáltatás REST API-val rendelkezik, amellyel lefordíthatod a szöveget, de a használat megkönnyítése érdekében ezt egy másik HTTP-trigger mögé rejtjük a függvényalkalmazásodban.

### Feladat – kiszolgáló nélküli függvény létrehozása szöveg fordításához

1. Nyisd meg a `smart-timer-trigger` projektet a VS Code-ban, majd nyisd meg a terminált, és ellenőrizd, hogy aktiválva van-e a virtuális környezet. Ha nincs, zárd be, majd nyisd meg újra a terminált.

1. Nyisd meg a `local.settings.json` fájlt, és add meg benne a Translator API-kulcsát és a helyét:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    Cseréld le a `<key>` értéket a Translator-szolgáltatás erőforrásához tartozó API-kulcsra. Cseréld le a `<location>` értéket arra a helyre, amelyet a Translator-szolgáltatás erőforrásának létrehozásakor használtál.

1. Adj hozzá egy új HTTP-triggert az alkalmazáshoz, ennek neve legyen `translate-text` Ehhez futtasd a következő parancsot a VS Code termináljában, a függvényalkalmazás projektjének gyökérmappájából:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    Ez létrehoz egy HTTP-triggert a következő néven: `translate-text`.

1. Cseréld le a `__init__.py` fájl tartalmát a `translate-text` mappában a következőre:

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

    Ez a kód kinyeri a szöveget és a nyelveket a HTTP-kérésből. Ezután kérést küld a Translator REST API-nak: a nyelveket az URL paramétereiként, a fordítandó szöveget pedig a kérés törzsében adja meg. Végül visszaadja a fordítást.

1. Futtasd helyben a függvényalkalmazást. Ezután egy olyan eszközzel, mint a curl, ugyanúgy meghívhatod, ahogyan a `text-to-timer` HTTP-triggert is tesztelted. Ne felejtsd el a fordítandó szöveget és a nyelveket JSON-törzsben megadni:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    Ez a példa lefordítja a következőt: *Définir une minuterie de 30 secondes* franciáról amerikai angolra. A visszaadott eredmény: *Set a 30-second timer*.

> 💁 Ezt a kódot a következő helyen találod: [code/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) mappa.

### Feladat – a fordítófüggvény használata szöveg fordításához

1. Nyisd meg a `smart-timer` projektet a VS Code-ban, ha még nincs megnyitva.

1. Az okos időzítőben két nyelv lesz beállítva: a kiszolgáló nyelve, amelyen a LUIS betanítása történt ((ezt a nyelvet használjuk a felhasználónak szóló üzenetek megfogalmazásához is), valamint a felhasználó által beszélt nyelv. Módosítsd a `LANGUAGE` konstanst a `config.h` fejlécfájlban úgy, hogy a felhasználó által beszélt nyelvet adja meg, és adj hozzá egy új, a LUIS betanításához használt nyelvet meghatározó `SERVER_LANGUAGE` konstanst:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    Cseréld le a `<user language>` értéket a beszédhez használt nyelv területi beállításának nevére, például `fr-FR` francia esetén, vagy `zn-HK` kantoni esetén.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/hu/bing-translate.348aa796d6efe2a9.webp)

1. Add meg a Translator API-kulcsát és helyét a következő alá: `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    Cseréld le a `<KEY>` értéket a Translator-szolgáltatás erőforrásához tartozó API-kulcsra. Cseréld le a `<LOCATION>` értéket arra a helyre, amelyet a Translator-szolgáltatás erőforrásának létrehozásakor használtál.

1. Add meg a fordítótrigger URL-címét a következő alá: `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    Cseréld le a `<URL>` értéket a következőhöz tartozó URL-címre: `translate-text` HTTP-trigger a függvényalkalmazásodban. Ez ugyanaz lesz, mint a `TEXT_TO_TIMER_FUNCTION_URL`érték, kivéve, hogy a függvény neve `translate-text` lesz a `text-to-timer`.

1. helyett. `src` Hozz létre egy új fájlt a `text_translator.h`.

1. mappában, ennek neve legyen `text_translator.h` Ez az új fejlécfájl egy szövegfordító osztályt fog tartalmazni. Az osztály deklarálásához add hozzá a következőket ehhez a fájlhoz:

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

    Ez deklarálja a `TextTranslator` osztályt, és létrehoz egy példányt is belőle. Az osztálynak egyetlen mezője van, amely a WiFi-klienst tárolja.

1. Ennek az osztálynak a `public` szakaszában adj hozzá egy szövegfordító metódust:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    Ez a metódus a fordítás forrásnyelvét és célnyelvét kapja meg. Beszéd feldolgozásakor a felhasználó nyelvéről fordít a LUIS-kiszolgáló nyelvére, válaszadáskor pedig a LUIS-kiszolgáló nyelvéről a felhasználó nyelvére.

1. Ebben a metódusban adj hozzá kódot egy olyan JSON-törzs összeállításához, amely a fordítandó szöveget és a nyelveket tartalmazza:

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

1. Ez alá add hozzá a következő kódot, amely elküldi a törzset a kiszolgáló nélküli függvényalkalmazásnak:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Ezután adj hozzá kódot a válasz lekéréséhez:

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

1. Végül adj hozzá kódot a kapcsolat lezárásához és a lefordított szöveg visszaadásához:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### Feladat – a felismert beszéd és a válaszok lefordítása

1. Nyisd meg a `main.cpp` fájlt.

1. A fájl tetején adj hozzá egy include direktívát a `TextTranslator` osztály fejlécfájljához:

    ```cpp
    #include "text_translator.h"
    ```

1. Az időzítő beállításakor vagy lejártakor elhangzó szöveget le kell fordítani. Ehhez add hozzá a következőt a `say` függvény első soraként:

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Ezzel a szöveget a felhasználó nyelvére fordítod.

1. A `processAudio` függvényben a rögzített hanganyagból a `String text = speechToText.convertSpeechToText();` hívással nyered ki a szöveget. A hívás után fordítsd le a szöveget:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Ezzel a felhasználó nyelvéről a kiszolgálón használt nyelvre fordítod a szöveget.

1. Fordítsd le ezt a kódot, töltsd fel a Wio Terminalra, majd teszteld a soros monitoron. Amikor megjelenik a következő: `Ready` a soros monitoron, nyomd meg a C gombot ((a bal oldali gombot, amely közelebb van a tápkapcsolóhoz)), majd beszélj. Győződj meg arról, hogy fut a függvényalkalmazás, és kérj időzítőt a felhasználó nyelvén: beszélhetsz te magad ezen a nyelven, vagy használhatsz egy fordítóalkalmazást.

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

> 💁 Ezt a kódot a következő helyen találod: [code/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) mappa.

😀 Sikerült létrehoznod a többnyelvű időzítőprogramot!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->