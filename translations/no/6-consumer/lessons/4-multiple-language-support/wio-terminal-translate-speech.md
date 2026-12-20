# Oversett tale – Wio Terminal

I denne delen av leksjonen skal du skrive kode for å oversette tekst ved hjelp av oversettingstjenesten.

## Konverter tekst til tale ved hjelp av oversettingstjenesten

REST-API-et for taletjenesten støtter ikke direkte oversettelser. I stedet kan du bruke oversettingstjenesten til å oversette teksten som genereres av tale-til-tekst-tjenesten, og teksten i det muntlige svaret. Denne tjenesten har et REST-API som du kan bruke til å oversette teksten, men for å gjøre det enklere å bruke den, pakkes den inn i en annen HTTP-utløser i Functions-appen din.

### Oppgave – opprett en serverløs funksjon for å oversette tekst

1. Åpne `smart-timer-trigger` -prosjektet i VS Code, og åpne terminalen. Kontroller at det virtuelle miljøet er aktivert. Hvis ikke, avslutt terminalen og opprett den på nytt.

1. Åpne `local.settings.json` -filen og legg til innstillinger for API-nøkkelen og plasseringen til oversetteren:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    Erstatt `<key>` med API-nøkkelen for oversetterressursen din. Erstatt `<location>` med plasseringen du brukte da du opprettet oversetterressursen.

1. Legg til en ny HTTP-utløser i denne appen med navnet `translate-text` ved å bruke følgende kommando i VS Code-terminalen, fra rotmappen til Functions-app-prosjektet:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    Dette oppretter en HTTP-utløser med navnet `translate-text`.

1. Erstatt innholdet i `__init__.py` -filen i mappen `translate-text` med følgende:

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

    Denne koden henter ut teksten og språkene fra HTTP-forespørselen. Deretter sender den en forespørsel til oversetterens REST-API, med språkene som parametere i URL-adressen og teksten som skal oversettes, i brødteksten. Til slutt returneres oversettelsen.

1. Kjør Functions-appen lokalt. Du kan deretter kalle den ved hjelp av et verktøy som curl, på samme måte som da du testet HTTP-utløseren for `text-to-timer` . Sørg for å sende teksten som skal oversettes, og språkene som en JSON-brødtekst:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    Dette eksemplet oversetter *Définir une minuterie de 30 secondes* fra fransk til amerikansk engelsk. Det returnerer *Set a 30-second timer*.

> 💁 Du finner denne koden i mappen [kode/funksjoner](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) .

### Oppgave – bruk oversetterfunksjonen til å oversette tekst

1. Åpne `smart-timer` -prosjektet i VS Code hvis det ikke allerede er åpent.

1. Den smarte timeren din har to angitte språk – språket til serveren som ble brukt til å lære opp LUIS ((det samme språket brukes også til å lage meldingene som skal leses opp for brukeren)), og språket som brukeren snakker. Oppdater konstanten `LANGUAGE` i `config.h` -headerfilen til å være språket brukeren skal snakke, og legg til en ny konstant kalt `SERVER_LANGUAGE` for språket som ble brukt til å lære opp LUIS:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    Erstatt `<user language>` med språkets nasjonale innstillinger for språket du skal snakke, for eksempel `fr-FR` for fransk eller `zn-HK` for kantonesisk.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/no/bing-translate.348aa796d6efe2a9.webp)

1. Legg til API-nøkkelen og plasseringen til oversetteren under `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    Erstatt `<KEY>` med API-nøkkelen for oversetterressursen din. Erstatt `<LOCATION>` med plasseringen du brukte da du opprettet oversetterressursen.

1. Legg til URL-adressen til oversetterutløseren under `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    Erstatt `<URL>` med URL-adressen til `translate-text` HTTP-utløseren i Functions-appen din. Denne er den samme som verdien for `TEXT_TO_TIMER_FUNCTION_URL`, bortsett fra at funksjonsnavnet er `translate-text` i stedet for `text-to-timer`.

1. Legg til en ny fil i mappen `src` med navnet `text_translator.h`.

1. Denne nye `text_translator.h` headerfilen inneholder en klasse for å oversette tekst. Legg til følgende i denne filen for å deklarere klassen:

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

    Dette deklarerer klassen `TextTranslator` , sammen med en forekomst av denne klassen. Klassen har ett enkelt felt for Wi-Fi-klienten.

1. I `public` -delen av denne klassen legger du til en metode for å oversette tekst:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    Denne metoden tar språket det skal oversettes fra, og språket det skal oversettes til. Når tale behandles, oversettes talen fra brukerens språk til språket på LUIS-serveren. Når svar gis, oversettes teksten fra språket på LUIS-serveren til brukerens språk.

1. I denne metoden legger du til kode for å konstruere en JSON-brødtekst som inneholder teksten som skal oversettes, og språkene:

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

1. Nedenfor legger du til følgende kode for å sende brødteksten til den serverløse Functions-appen:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Deretter legger du til kode for å hente svaret:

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

1. Til slutt legger du til kode for å lukke tilkoblingen og returnere den oversatte teksten:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### Oppgave – oversett den gjenkjente talen og svarene

1. Åpne `main.cpp` -filen.

1. Legg til et include-direktiv øverst i filen for `TextTranslator` -klassens headerfil:

    ```cpp
    #include "text_translator.h"
    ```

1. Teksten som sies når en timer stilles inn eller utløper, må oversettes. For å gjøre dette legger du til følgende som den første linjen i `say` -funksjonen:

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Dette oversetter teksten til brukerens språk.

1. I `processAudio` -funksjonen hentes teksten fra det innspilte lydopptaket med `String text = speechToText.convertSpeechToText();` -kallet. Oversett teksten etter dette kallet:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Dette oversetter teksten fra brukerens språk til språket som brukes på serveren.

1. Bygg denne koden, last den opp til Wio Terminal og test den via seriemonitoren. Når du ser `Ready` i seriemonitoren, trykker du på C-knappen ((den til venstre, nærmest strømbryteren)), og snakker. Sørg for at Functions-appen kjører, og be om en timer på brukerspråket, enten ved å snakke språket selv eller ved å bruke en oversettelsesapp.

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

> 💁 Du finner denne koden i mappen [kode/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) .

😀 Flerspråklig timerprogrammet ditt fungerte!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->