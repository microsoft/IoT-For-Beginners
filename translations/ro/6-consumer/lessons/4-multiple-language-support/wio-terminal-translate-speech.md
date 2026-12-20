# Traducerea vorbirii - Wio Terminal

În această parte a lecției, veți scrie cod pentru a traduce text folosind serviciul de traducere.

## Convertiți textul în vorbire folosind serviciul de traducere

API-ul REST al serviciului de vorbire nu acceptă traduceri directe. În schimb, puteți folosi serviciul Translator pentru a traduce textul generat de serviciul de conversie a vorbirii în text și textul răspunsului rostit. Acest serviciu are un API REST pe care îl puteți folosi pentru a traduce textul, dar, pentru a-l face mai ușor de utilizat, acesta va fi încapsulat într-un alt declanșator HTTP din aplicația dvs. de funcții.

### Sarcină - creați o funcție fără server pentru a traduce textul

1. Deschideți `smart-timer-trigger` proiectul în VS Code și deschideți terminalul, asigurându-vă că mediul virtual este activat. Dacă nu este, închideți și recreați terminalul.

1. Deschideți fișierul `local.settings.json` și adăugați setările pentru cheia API și locația serviciului Translator:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    Înlocuiți `<key>` cu cheia API a resursei serviciului Translator. Înlocuiți `<location>` cu locația pe care ați folosit-o când ați creat resursa serviciului Translator.

1. Adăugați la această aplicație un nou declanșator HTTP numit `translate-text` folosind următoarea comandă din terminalul VS Code, în folderul rădăcină al proiectului aplicației de funcții:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    Aceasta va crea un declanșator HTTP numit `translate-text`.

1. Înlocuiți conținutul fișierului `__init__.py` din folderul `translate-text` cu următorul conținut:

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

    Acest cod extrage textul și limbile din solicitarea HTTP. Apoi trimite o solicitare către API-ul REST al serviciului Translator, transmițând limbile ca parametri URL și textul de tradus în corpul solicitării. În final, este returnată traducerea.

1. Rulați local aplicația de funcții. Apoi o puteți apela cu un instrument precum curl, la fel cum ați testat declanșatorul HTTP `text-to-timer` . Asigurați-vă că transmiteți textul de tradus și limbile într-un corp JSON:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    Acest exemplu traduce *Définir une minuterie de 30 secondes* din franceză în engleză (SUA). Rezultatul va fi *Set a 30-second timer*.

> 💁 Puteți găsi acest cod în folderul [code/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) .

### Sarcină - folosiți funcția de traducere pentru a traduce textul

1. Deschideți `smart-timer` proiectul în VS Code, dacă nu este deja deschis.

1. Cronometrul inteligent va avea setate 2 limbi - limba serverului folosit pentru antrenarea LUIS (aceeași limbă este folosită și pentru a crea mesajele rostite utilizatorului), și limba vorbită de utilizator. Actualizați constanta `LANGUAGE` din fișierul antet `config.h` pentru a indica limba vorbită de utilizator și adăugați o nouă constantă numită `SERVER_LANGUAGE` pentru limba folosită la antrenarea LUIS:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    Înlocuiți `<user language>` cu numele regional al limbii în care veți vorbi, de exemplu `fr-FR` pentru franceză sau `zn-HK` pentru cantoneză.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/ro/bing-translate.348aa796d6efe2a9.webp)

1. Adăugați cheia API și locația serviciului Translator sub `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    Înlocuiți `<KEY>` cu cheia API a resursei serviciului Translator. Înlocuiți `<LOCATION>` cu locația pe care ați folosit-o când ați creat resursa serviciului Translator.

1. Adăugați URL-ul declanșatorului Translator sub `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    Înlocuiți `<URL>` cu URL-ul declanșatorului HTTP `translate-text` din aplicația dvs. de funcții. Acesta va fi același cu valoarea pentru `TEXT_TO_TIMER_FUNCTION_URL`, cu excepția numelui funcției, care va fi `translate-text` în loc de `text-to-timer`.

1. Adăugați un fișier nou în folderul `src` numit `text_translator.h`.

1. Acest nou `text_translator.h` fișier antet va conține o clasă pentru traducerea textului. Adăugați următorul conținut în acest fișier pentru a declara clasa:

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

    Acesta declară clasa `TextTranslator` , împreună cu o instanță a acestei clase. Clasa are un singur câmp pentru clientul WiFi.

1. În secțiunea `public` a acestei clase, adăugați o metodă pentru traducerea textului:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    Această metodă primește limba din care se traduce și limba în care se traduce. La procesarea vorbirii, aceasta va fi tradusă din limba utilizatorului în limba serverului LUIS, iar la oferirea răspunsurilor, acestea vor fi traduse din limba serverului LUIS în limba utilizatorilor.

1. În această metodă, adăugați cod pentru a crea un corp JSON care conține textul de tradus și limbile:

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

1. Sub acesta, adăugați următorul cod pentru a trimite corpul către aplicația de funcții fără server:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Apoi, adăugați cod pentru a obține răspunsul:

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

1. În final, adăugați cod pentru a închide conexiunea și a returna textul tradus:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### Sarcină - traduceți vorbirea recunoscută și răspunsurile

1. Deschideți `main.cpp` fișierul.

1. Adăugați în partea de sus a fișierului o directivă include pentru fișierul antet al clasei `TextTranslator` :

    ```cpp
    #include "text_translator.h"
    ```

1. Textul rostit când se setează sau expiră un cronometru trebuie tradus. Pentru aceasta, adăugați următoarea linie ca prima linie a funcției `say` :

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Aceasta va traduce textul în limba utilizatorilor.

1. În funcția `processAudio` , textul este obținut din înregistrarea audio cu apelul `String text = speechToText.convertSpeechToText();` . După acest apel, traduceți textul:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Aceasta va traduce textul din limba utilizatorilor în limba folosită pe server.

1. Compilați acest cod, încărcați-l pe Wio Terminal și testați-l folosind monitorul serial. După ce vedeți `Ready` în monitorul serial, apăsați butonul C (cel din partea stângă, cel mai apropiat de comutatorul de alimentare)și vorbiți. Asigurați-vă că aplicația de funcții rulează și solicitați setarea unui cronometru în limba utilizatorului, fie vorbind chiar dvs. în acea limbă, fie folosind o aplicație de traducere.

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

> 💁 Puteți găsi acest cod în folderul [code/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) .

😀 Programul dvs. de cronometru multilingv a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->