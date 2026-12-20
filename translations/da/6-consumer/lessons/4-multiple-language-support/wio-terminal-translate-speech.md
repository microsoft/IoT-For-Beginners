# Oversæt tale – Wio Terminal

I denne del af lektionen skriver du kode til at oversætte tekst ved hjælp af oversættelsestjenesten.

## Konvertér tekst til tale ved hjælp af oversættelsestjenesten

REST API'et for taletjenesten understøtter ikke direkte oversættelser. I stedet kan du bruge Translator-tjenesten til at oversætte teksten, der er genereret af tjenesten til tale til tekst, samt teksten i det talte svar. Denne tjeneste har en REST API, du kan bruge til at oversætte teksten, men for at gøre den nemmere at bruge pakkes den ind i en anden HTTP-trigger i din funktionsapp.

### Opgave – opret en serverløs funktion til at oversætte tekst

1. Åbn dit `smart-timer-trigger` projekt i VS Code, og åbn terminalen. Sørg for, at det virtuelle miljø er aktiveret. Hvis ikke, skal du lukke terminalen og oprette den igen.

1. Åbn `local.settings.json` filen, og tilføj indstillinger for Translator API-nøglen og placeringen:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    Erstat `<key>` med API-nøglen til din Translator-tjenesteressource. Erstat `<location>` med den placering, du brugte, da du oprettede Translator-tjenesteressourcen.

1. Tilføj en ny HTTP-trigger til denne app med navnet `translate-text` ved hjælp af følgende kommando i VS Code-terminalen i rodmappen for funktionsappens projekt:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    Dette opretter en HTTP-trigger med navnet `translate-text`.

1. Erstat indholdet af `__init__.py` filen i `translate-text` mappen med følgende:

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

    Denne kode udtrækker teksten og sprogene fra HTTP-anmodningen. Derefter sender den en anmodning til Translator REST API'en, hvor sprogene sendes som parametre i URL'en, og teksten, der skal oversættes, sendes som body. Til sidst returneres oversættelsen.

1. Kør din funktionsapp lokalt. Du kan derefter kalde den med et værktøj som curl på samme måde, som du testede din `text-to-timer` HTTP-trigger. Sørg for at sende teksten, der skal oversættes, og sprogene som en JSON-body:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    Dette eksempel oversætter *Définir une minuterie de 30 secondes* fra fransk til amerikansk engelsk. Den returnerer *Set a 30-second timer*.

> 💁 Du kan finde denne kode i mappen [kode/funktioner](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) .

### Opgave – brug oversættelsesfunktionen til at oversætte tekst

1. Åbn `smart-timer` projektet i VS Code, hvis det ikke allerede er åbent.

1. Din smarte timer har to sprog indstillet – sproget på den server, der blev brugt til at træne LUIS ((det samme sprog bruges også til at opbygge de beskeder, der skal siges til brugeren)), og det sprog, som brugeren taler. Opdater `LANGUAGE` konstanten i `config.h` headerfilen til at være det sprog, som brugeren taler, og tilføj en ny konstant med navnet `SERVER_LANGUAGE` for det sprog, der blev brugt til at træne LUIS:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    Erstat `<user language>` med lokalitetsnavnet for det sprog, du vil tale, f.eks. `fr-FR` for fransk eller `zn-HK` for kantonesisk.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/da/bing-translate.348aa796d6efe2a9.webp)

1. Tilføj Translator API-nøglen og placeringen under `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    Erstat `<KEY>` med API-nøglen til din Translator-tjenesteressource. Erstat `<LOCATION>` med den placering, du brugte, da du oprettede Translator-tjenesteressourcen.

1. Tilføj URL'en til Translator-triggeren under `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    Erstat `<URL>` med URL'en til `translate-text` HTTP-triggeren i din funktionsapp. Den er den samme som værdien for `TEXT_TO_TIMER_FUNCTION_URL`, bortset fra at funktionsnavnet er `translate-text` i stedet for `text-to-timer`.

1. Tilføj en ny fil i `src` mappen med navnet `text_translator.h`.

1. Denne nye `text_translator.h` headerfil indeholder en klasse til at oversætte tekst. Tilføj følgende i denne fil for at erklære klassen:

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

    Dette erklærer `TextTranslator` klassen sammen med en instans af denne klasse. Klassen har ét felt til WiFi-klienten.

1. Tilføj i `public` sektionen af denne klasse en metode til at oversætte tekst:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    Denne metode modtager sproget, der skal oversættes fra, og sproget, der skal oversættes til. Når tale behandles, oversættes talen fra brugerens sprog til LUIS-serverens sprog, og når svar gives, oversættes de fra LUIS-serverens sprog til brugerens sprog.

1. Tilføj i denne metode kode til at konstruere en JSON-body, der indeholder teksten, der skal oversættes, og sprogene:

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

1. Tilføj nedenstående følgende kode for at sende bodyen til den serverløse funktionsapp:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Tilføj derefter kode til at hente svaret:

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

1. Tilføj til sidst kode til at lukke forbindelsen og returnere den oversatte tekst:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### Opgave – oversæt den genkendte tale og svarene

1. Åbn `main.cpp` filen.

1. Tilføj et include-direktiv øverst i filen for `TextTranslator` klassens headerfil:

    ```cpp
    #include "text_translator.h"
    ```

1. Teksten, der siges, når en timer indstilles eller udløber, skal oversættes. For at gøre dette skal du tilføje følgende som den første linje i `say` funktionen:

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Dette oversætter teksten til brugerens sprog.

1. I `processAudio` funktionen hentes teksten fra den optagede lyd med `String text = speechToText.convertSpeechToText();` kaldet. Oversæt teksten efter dette kald:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Dette oversætter teksten fra brugerens sprog til det sprog, der bruges på serveren.

1. Byg denne kode, upload den til din Wio Terminal, og test den via den serielle skærm. Når du ser `Ready` på den serielle skærm, skal du trykke på knappen C ((den til venstre, nærmest afbryderen)), og tale. Sørg for, at din funktionsapp kører, og bed om en timer på brugerens sprog – enten ved selv at tale sproget eller ved at bruge en oversættelsesapp.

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

> 💁 Du kan finde denne kode i mappen [kode/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) .

😀 Dit flersprogede timerprogram lykkedes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->