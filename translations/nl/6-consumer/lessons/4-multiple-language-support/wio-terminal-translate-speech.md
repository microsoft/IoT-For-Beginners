# Spraak vertalen - Wio Terminal

In dit deel van de les schrijf je code om tekst te vertalen met de Translator-service.

## Tekst naar spraak omzetten met de Translator-service

De REST API van de spraakservice ondersteunt geen directe vertalingen. Je kunt in plaats daarvan de Translator-service gebruiken om de tekst te vertalen die wordt gegenereerd door de spraak-naar-tekst-service, en de tekst van het gesproken antwoord. Deze service heeft een REST API waarmee je tekst kunt vertalen, maar om het gebruik ervan eenvoudiger te maken, wordt deze ingepakt in een andere HTTP-trigger in je functions-app.

### Opdracht - maak een serverloze functie om tekst te vertalen

1. Open je `smart-timer-trigger` project in VS Code en open de terminal. Controleer of de virtuele omgeving is geactiveerd. Zo niet, sluit de terminal dan af en maak een nieuwe aan.

1. Open het `local.settings.json` bestand en voeg instellingen toe voor de API-sleutel en locatie van de Translator-service:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    Vervang `<key>` door de API-sleutel van de resource van je Translator-service. Vervang `<location>` door de locatie die je hebt gebruikt toen je de resource van de Translator-service maakte.

1. Voeg aan deze app een nieuwe HTTP-trigger toe met de naam `translate-text` met de volgende opdracht in de VS Code-terminal, vanuit de hoofdmap van het functions-app-project:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    Hiermee wordt een HTTP-trigger gemaakt met de naam `translate-text`.

1. Vervang de inhoud van het `__init__.py` bestand in de map `translate-text` door het volgende:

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

    Deze code haalt de tekst en de talen uit het HTTP-verzoek. Vervolgens wordt een verzoek gedaan aan de REST API van Translator, waarbij de talen als parameters in de URL worden meegegeven en de te vertalen tekst als hoofdtekst. Tot slot wordt de vertaling teruggestuurd.

1. Voer je functions-app lokaal uit. Vervolgens kun je deze aanroepen met een hulpprogramma zoals curl, op dezelfde manier als waarop je je `text-to-timer` HTTP-trigger hebt getest. Geef de te vertalen tekst en de talen mee als JSON-hoofdtekst:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    Dit voorbeeld vertaalt *Définir une minuterie de 30 secondes* van het Frans naar Amerikaans Engels. Het resultaat is *Set a 30-second timer*.

> 💁 Je vindt deze code in de map [code/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) .

### Opdracht - gebruik de Translator-functie om tekst te vertalen

1. Open het `smart-timer` project in VS Code als het nog niet is geopend.

1. Je slimme timer gebruikt twee talen: de taal van de server waarop LUIS is getraind ((dezelfde taal wordt ook gebruikt om de berichten op te stellen die tegen de gebruiker worden gezegd), en de taal die door de gebruiker wordt gesproken. Werk de `LANGUAGE` constante in het `config.h` headerbestand bij zodat deze de taal bevat die de gebruiker spreekt, en voeg een nieuwe constante met de naam `SERVER_LANGUAGE` toe voor de taal die is gebruikt om LUIS te trainen:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    Vervang `<user language>` door de localenaam van de taal die je gaat spreken, bijvoorbeeld `fr-FR` voor Frans of `zn-HK` voor Kantonees.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/nl/bing-translate.348aa796d6efe2a9.webp)

1. Voeg de API-sleutel en locatie van Translator toe onder de `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    Vervang `<KEY>` door de API-sleutel van de resource van je Translator-service. Vervang `<LOCATION>` door de locatie die je hebt gebruikt toen je de resource van de Translator-service maakte.

1. Voeg de URL van de Translator-trigger toe onder de `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    Vervang `<URL>` door de URL van de `translate-text` HTTP-trigger in je functions-app. Deze is hetzelfde als de waarde voor `TEXT_TO_TIMER_FUNCTION_URL`, maar met de functienaam `translate-text` in plaats van `text-to-timer`.

1. Voeg een nieuw bestand toe aan de map `src` met de naam `text_translator.h`.

1. Dit nieuwe `text_translator.h` headerbestand bevat een klasse om tekst te vertalen. Voeg het volgende aan dit bestand toe om deze klasse te declareren:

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

    Hiermee wordt de klasse `TextTranslator` gedeclareerd, samen met een instantie van deze klasse. De klasse heeft één veld voor de WiFi-client.

1. Voeg aan de `public` sectie van deze klasse een methode toe om tekst te vertalen:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    Deze methode gebruikt de taal waaruit en de taal waarnaar moet worden vertaald. Bij het verwerken van spraak wordt de spraak vertaald van de taal van de gebruiker naar de taal van de LUIS-server. Bij het geven van antwoorden wordt tekst vertaald van de taal van de LUIS-server naar de taal van de gebruiker.

1. Voeg in deze methode code toe om een JSON-hoofdtekst samen te stellen met de te vertalen tekst en de talen:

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

1. Voeg hierna de volgende code toe om de hoofdtekst naar de serverloze functions-app te versturen:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Voeg vervolgens code toe om het antwoord op te halen:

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

1. Voeg tot slot code toe om de verbinding te sluiten en de vertaalde tekst terug te sturen:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### Opdracht - vertaal de herkende spraak en de antwoorden

1. Open het `main.cpp` bestand.

1. Voeg bovenaan het bestand een include-richtlijn toe voor het `TextTranslator` headerbestand van de klasse:

    ```cpp
    #include "text_translator.h"
    ```

1. De tekst die wordt uitgesproken wanneer een timer wordt ingesteld of afloopt, moet worden vertaald. Voeg hiervoor de volgende regel toe als eerste regel van de `say` functie:

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Hiermee wordt de tekst vertaald naar de taal van de gebruiker.

1. In de `processAudio` functie wordt tekst opgehaald uit de opgenomen audio met de `String text = speechToText.convertSpeechToText();` aanroep. Vertaal de tekst na deze aanroep:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Hiermee wordt de tekst vanuit de taal van de gebruiker vertaald naar de taal die op de server wordt gebruikt.

1. Bouw deze code, upload deze naar je Wio Terminal en test hem via de seriële monitor. Zodra je `Ready` ziet in de seriële monitor, druk je op de C-knop (die aan de linkerkant zit, het dichtst bij de aan-uitknop), en spreek je. Zorg dat je functions-app actief is en vraag in de taal van de gebruiker om een timer in te stellen. Je kunt die taal zelf spreken of een vertaalapp gebruiken.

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

> 💁 Je vindt deze code in de map [code/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) .

😀 Je meertalige timerprogramma is geslaagd!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->