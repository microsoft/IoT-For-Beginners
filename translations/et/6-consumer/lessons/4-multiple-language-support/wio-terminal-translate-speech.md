# Kõne tõlkimine – Wio Terminal

Selles õppetunni osas kirjutad koodi teksti tõlkimiseks tõlketeenuse abil.

## Teisenda tekst kõneks tõlketeenuse abil

Kõneteenuse REST API ei toeta otsest tõlkimist. Selle asemel saad kasutada Translatori teenust, et tõlkida kõnetuvastusteenuse loodud teksti ja suulise vastuse teksti. Sellel teenusel on REST API, mida saad kasutada teksti tõlkimiseks, kuid kasutamise lihtsustamiseks lisame selle funktsioonirakendusse teise HTTP-päästikuna.

### Ülesanne – loo serverivaba funktsioon teksti tõlkimiseks

1. Ava oma `smart-timer-trigger` projekt VS Code'is ja ava terminal, veendudes, et virtuaalkeskkond on aktiveeritud. Kui see pole nii, sulge terminal ja loo uus.

1. Ava fail `local.settings.json` ja lisa Translatori API-võtme ja asukoha sätted:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    Asenda `<key>` oma Translatori teenuse ressursi API-võtmega. Asenda `<location>` asukohaga, mida kasutasid Translatori teenuse ressursi loomisel.

1. Lisa sellele rakendusele uus HTTP-päästik nimega `translate-text` kasutades järgmist käsku, mille käivitad VS Code'i terminalis funktsioonirakenduse projekti juurkaustas:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    See loob HTTP-päästiku nimega `translate-text`.

1. Asenda faili `__init__.py` faili sisu `translate-text` kaustas järgmisega:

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

    See kood eraldab HTTP-päringust teksti ja keeled. Seejärel saadab kood päringu Translatori REST API-le, edastades keeled URL-i parameetritena ja tõlgitava teksti päringu sisuna. Lõpuks tagastatakse tõlge.

1. Käivita funktsioonirakendus kohalikult. Seejärel saad seda kutsuda näiteks curl-i abil samamoodi, nagu testisid oma `text-to-timer` HTTP-päästikut. Lisa kindlasti tõlgitav tekst ja keeled JSON-sisuna:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    See näide tõlgib teksti *Définir une minuterie de 30 secondes* prantsuse keelest USA inglise keelde. Tulemuseks on *Set a 30-second timer*.

> Selle koodi leiad [koodi/funktsioonide](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) kaustast.

### Ülesanne – kasuta teksti tõlkimiseks tõlkefunktsiooni

1. Ava `smart-timer` projekt VS Code'is, kui see pole juba avatud.

1. Sinu nutikal taimeril on määratud kaks keelt – LUIS-i treenimiseks kasutatud serveri keel (sama keelt kasutatakse ka kasutajale öeldavate sõnumite koostamiseks)ning kasutaja räägitav keel. Määra `LANGUAGE` konstant failis `config.h` päisefailis kasutaja räägitavaks keeleks ja lisa uus konstant nimega `SERVER_LANGUAGE` LUIS-i treenimiseks kasutatud keele jaoks:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    Asenda `<user language>` keelega, milles räägid, näiteks `fr-FR` prantsuse keele puhul või `zn-HK` kantoni keele puhul.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/et/bing-translate.348aa796d6efe2a9.webp)

1. Lisa Translatori API-võti ja asukoht allpool `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    Asenda `<KEY>` oma Translatori teenuse ressursi API-võtmega. Asenda `<LOCATION>` asukohaga, mida kasutasid Translatori teenuse ressursi loomisel.

1. Lisa Translatori päästiku URL allpool `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    Asenda `<URL>` aadressiga, mis viitab `translate-text` HTTP-päästikule sinu funktsioonirakenduses. See on sama mis väärtus `TEXT_TO_TIMER_FUNCTION_URL`, kuid funktsiooni nimeks on `translate-text` mitte `text-to-timer`.

1. Lisa uus fail kausta `src` nimega `text_translator.h`.

1. See uus `text_translator.h` päisefail sisaldab teksti tõlkivat klassi. Lisa selle faili klassi deklareerimiseks järgmine kood:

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

    See deklareerib `TextTranslator` klassi koos selle klassi eksemplariga. Klassil on üks väli WiFi-kliendi jaoks.

1. Lisa selle klassi `public` ossa teksti tõlkiv meetod:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    See meetod võtab lähtekeele ja sihtkeele. Kõne töötlemisel tõlgitakse kõne kasutaja keelest LUIS-i serveri keelde; vastuste andmisel tõlgitakse tekst LUIS-i serveri keelest kasutaja keelde.

1. Lisa sellesse meetodisse kood, mis koostab JSON-sisu tõlgitava teksti ja keeltega:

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

1. Lisa selle alla järgmine kood, et saata sisu serverivabale funktsioonirakendusele:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Seejärel lisa kood vastuse saamiseks:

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

1. Lõpuks lisa kood ühenduse sulgemiseks ja tõlgitud teksti tagastamiseks:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### Ülesanne – tõlgi tuvastatud kõne ja vastused

1. Ava `main.cpp` fail.

1. Lisa faili algusesse include-direktiiv klassi päisefaili jaoks: `TextTranslator` klass

    ```cpp
    #include "text_translator.h"
    ```

1. Taimeri seadmisel või aegumisel öeldav tekst tuleb tõlkida. Selleks lisa järgmine kood `say` funktsiooni esimeseks reaks:

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    See tõlgib teksti kasutaja keelde.

1. Funktsioonis `processAudio` saadakse tekst salvestatud helist, kasutades `String text = speechToText.convertSpeechToText();` kutset. Tõlgi tekst pärast seda kutset:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    See tõlgib teksti kasutaja keelest serveris kasutatavasse keelde.

1. Koosta see kood, laadi see oma Wio Terminali üles ja testi jadamonitori kaudu. Kui näed jadamonitoris teksti `Ready` , vajuta nuppu C (vasakpoolset nuppu, mis asub toitelülitile kõige lähemal)ja räägi. Veendu, et funktsioonirakendus töötab, ning küsi kasutaja keeles taimerit, rääkides ise selles keeles või kasutades tõlkerakendust.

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

> Selle koodi leiad [koodi/Wio Terminali](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) kaustast.

😀 Sinu mitmekeelne taimeriprogramm töötas edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->