# Översätta tal – Wio Terminal

I den här delen av lektionen skriver du kod för att översätta text med översättningstjänsten.

## Omvandla text till tal med översättningstjänsten

Speech-tjänstens REST-API har inte stöd för direkta översättningar. I stället kan du använda Translator-tjänsten för att översätta texten som genereras av tjänsten för tal-till-text och texten i det talade svaret. Tjänsten har ett REST-API som du kan använda för att översätta texten, men för att göra den enklare att använda paketeras den i en annan HTTP-utlösare i din funktionsapp.

### Uppgift – skapa en serverlös funktion för att översätta text

1. Öppna ditt `smart-timer-trigger` projekt i VS Code och öppna terminalen. Kontrollera att den virtuella miljön är aktiverad. Om den inte är det stänger du terminalen och skapar en ny.

1. Öppna filen `local.settings.json` och lägg till inställningar för Translator-API-nyckeln och platsen:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    Ersätt `<key>` med API-nyckeln för din Translator-tjänstresurs. Ersätt `<location>` med platsen du använde när du skapade Translator-tjänstresursen.

1. Lägg till en ny HTTP-utlösare i den här appen med namnet `translate-text` med följande kommando i VS Code-terminalen från funktionsappens projektrotmapp:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    Detta skapar en HTTP-utlösare med namnet `translate-text`.

1. Ersätt innehållet i filen `__init__.py` i mappen `translate-text` med följande:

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

    Den här koden hämtar texten och språken från HTTP-begäran. Därefter skickar den en begäran till Translator REST-API:t och anger språken som parametrar i URL:en och texten som ska översättas i innehållet. Slutligen returneras översättningen.

1. Kör funktionsappen lokalt. Du kan sedan anropa den med ett verktyg som curl på samma sätt som när du testade din `text-to-timer` HTTP-utlösare. Se till att skicka texten som ska översättas och språken i en JSON-kropp:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    I det här exemplet översätts *Ställ in en timer på 30 sekunder* från franska till amerikansk engelska. Den returnerar *Ställ in en timer på 30 sekunder*.

> 💁 Du hittar den här koden i mappen [kod/funktioner](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) .

### Uppgift – använd Translator-funktionen för att översätta text

1. Öppna `smart-timer` projektet i VS Code om det inte redan är öppet.

1. Din smarta timer har två språk inställda – språket på servern som användes för att träna LUIS (samma språk används också för att skapa meddelandena som ska läsas upp för användaren), och språket som användaren talar. Uppdatera `LANGUAGE` konstanten i `config.h` headerfilen så att den anger språket som användaren kommer att tala, och lägg till en ny konstant med namnet `SERVER_LANGUAGE` för språket som användes för att träna LUIS:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    Ersätt `<user language>` med språkets lokalnamn för språket du kommer att tala, till exempel `fr-FR` för franska eller `zn-HK` för kantonesiska.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/sv/bing-translate.348aa796d6efe2a9.webp)

1. Lägg till Translator-API-nyckeln och platsen nedanför `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    Ersätt `<KEY>` med API-nyckeln för din Translator-tjänstresurs. Ersätt `<LOCATION>` med platsen du använde när du skapade Translator-tjänstresursen.

1. Lägg till URL:en för Translator-utlösaren nedanför `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    Ersätt `<URL>` med URL:en för `translate-text` HTTP-utlösaren i din funktionsapp. Den är samma som värdet för `TEXT_TO_TIMER_FUNCTION_URL`, men med funktionsnamnet `translate-text` i stället för `text-to-timer`.

1. Lägg till en ny fil i mappen `src` med namnet `text_translator.h`.

1. Den nya `text_translator.h` headerfilen innehåller en klass för att översätta text. Lägg till följande i filen för att deklarera klassen:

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

    Detta deklarerar klassen `TextTranslator` samt en instans av klassen. Klassen har ett enda fält för WiFi-klienten.

1. Lägg till en metod för att översätta text i klassens `public` avsnitt:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    Den här metoden tar språket som texten ska översättas från och språket som den ska översättas till. När tal hanteras översätts det från användarens språk till LUIS-serverns språk, och när svar ges översätts de från LUIS-serverns språk till användarens språk.

1. Lägg till kod i den här metoden för att skapa en JSON-kropp som innehåller texten som ska översättas och språken:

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

1. Lägg till följande kod nedanför för att skicka innehållet till den serverlösa funktionsappen:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Lägg sedan till kod för att hämta svaret:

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

1. Lägg slutligen till kod för att stänga anslutningen och returnera den översatta texten:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### Uppgift – översätt det igenkända talet och svaren

1. Öppna filen `main.cpp` .

1. Lägg till ett include-direktiv högst upp i filen för `TextTranslator` klassens headerfil:

    ```cpp
    #include "text_translator.h"
    ```

1. Texten som sägs när en timer ställs in eller går ut måste översättas. Lägg till följande som första raden i funktionen `say` :

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Detta översätter texten till användarens språk.

1. I funktionen `processAudio` hämtas text från det inspelade ljudet med anropet `String text = speechToText.convertSpeechToText();` . Översätt texten efter det här anropet:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Detta översätter texten från användarens språk till språket som används på servern.

1. Bygg koden, ladda upp den till din Wio Terminal och testa den i den seriella monitorn. När du ser `Ready` i den seriella monitorn trycker du på C-knappen (den till vänster, närmast strömbrytaren), och talar. Se till att funktionsappen körs och be om att en timer ställs in på användarens språk, antingen genom att själv tala det språket eller genom att använda en översättningsapp.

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

> 💁 Du hittar den här koden i mappen [kod/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) .

😀 Ditt flerspråkiga timerprogram fungerade!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->