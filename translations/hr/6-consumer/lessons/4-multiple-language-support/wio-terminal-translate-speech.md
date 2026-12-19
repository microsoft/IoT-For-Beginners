# Prevođenje govora - Wio Terminal

U ovom ćete dijelu lekcije napisati kod za prevođenje teksta pomoću usluge prevođenja.

## Pretvaranje teksta u govor pomoću usluge prevođenja

REST API govorne usluge ne podržava izravno prevođenje. Umjesto toga možete upotrijebiti uslugu Translator za prevođenje teksta koji je generirala usluga pretvaranja govora u tekst i teksta izgovorenog odgovora. Ta usluga ima REST API koji možete upotrijebiti za prevođenje teksta, no kako bi se njime lakše koristilo, bit će omotan drugim HTTP okidačem u aplikaciji funkcija.

### Zadatak – stvaranje funkcije bez poslužitelja za prevođenje teksta

1. Otvorite svoj `smart-timer-trigger` projekt u VS Codeu i otvorite terminal, pazeći da je virtualno okruženje aktivirano. Ako nije, zatvorite terminal i ponovno ga otvorite.

1. Otvorite datoteku `local.settings.json` i dodajte postavke za ključ API-ja i lokaciju usluge Translator:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    Zamijenite `<key>` ključem API-ja za resurs usluge Translator. Zamijenite `<location>` lokacijom koju ste upotrijebili prilikom stvaranja resursa usluge Translator.

1. Dodajte novi HTTP okidač u ovu aplikaciju pod nazivom `translate-text` pomoću sljedeće naredbe u terminalu VS Codea, iz korijenske mape projekta aplikacije funkcija:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    Time će se stvoriti HTTP okidač pod nazivom `translate-text`.

1. Zamijenite sadržaj `__init__.py` datoteke u mapi `translate-text` sljedećim sadržajem:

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

    Ovaj kod izdvaja tekst i jezike iz HTTP zahtjeva. Zatim šalje zahtjev REST API-ju usluge Translator, prosljeđujući jezike kao parametre URL-a, a tekst za prevođenje kao tijelo zahtjeva. Naposljetku se vraća prijevod.

1. Pokrenite aplikaciju funkcija lokalno. Zatim je možete pozvati pomoću alata kao što je curl, na isti način na koji ste testirali okidač `text-to-timer` HTTP. Obavezno proslijedite tekst za prevođenje i jezike u JSON tijelu zahtjeva:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    Ovaj primjer prevodi *Définir une minuterie de 30 secondes* s francuskog na američki engleski. Vratit će *Set a 30-second timer*.

> 💁 Ovaj kod možete pronaći u mapi [code/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) .

### Zadatak – korištenje funkcije Translator za prevođenje teksta

1. Otvorite `smart-timer` projekt u VS Codeu ako već nije otvoren.

1. Vaš pametni mjerač vremena imat će postavljena 2 jezika – jezik poslužitelja koji je korišten za treniranje LUIS-a (isti se jezik koristi i za sastavljanje poruka koje će se izgovarati korisniku), kao i jezik kojim govori korisnik. Ažurirajte `LANGUAGE` konstantu u datoteci zaglavlja `config.h` tako da bude postavljena na jezik kojim će govoriti korisnik te dodajte novu konstantu pod nazivom `SERVER_LANGUAGE` za jezik koji se upotrebljavao za treniranje LUIS-a:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    Zamijenite `<user language>` nazivom lokalizacije jezika na kojem ćete govoriti, na primjer `fr-FR` za francuski ili `zn-HK` za kantonski.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/hr/bing-translate.348aa796d6efe2a9.webp)

1. Dodajte ključ API-ja i lokaciju usluge Translator ispod `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    Zamijenite `<KEY>` ključem API-ja za resurs usluge Translator. Zamijenite `<LOCATION>` lokacijom koju ste upotrijebili prilikom stvaranja resursa usluge Translator.

1. Dodajte URL okidača Translator ispod `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    Zamijenite `<URL>` URL-om za `translate-text` HTTP okidač u aplikaciji funkcija. To će biti jednako vrijednosti za `TEXT_TO_TIMER_FUNCTION_URL`, osim što će naziv funkcije biti `translate-text` umjesto `text-to-timer`.

1. Dodajte novu datoteku u mapu `src` pod nazivom `text_translator.h`.

1. Ova nova `text_translator.h` datoteka zaglavlja sadržavat će klasu za prevođenje teksta. Dodajte sljedeće u ovu datoteku da biste deklarirali tu klasu:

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

    Time se deklarira klasa `TextTranslator` zajedno s instancom te klase. Klasa sadrži jedno polje za WiFi klijent.

1. U odjeljak `public` ove klase dodajte metodu za prevođenje teksta:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    Ova metoda prima jezik s kojeg se prevodi i jezik na koji se prevodi. Pri obradi govora prevodit će se s jezika korisnika na jezik poslužitelja LUIS, a pri davanju odgovora prevodit će se s jezika poslužitelja LUIS na jezik korisnika.

1. U ovoj metodi dodajte kod za sastavljanje JSON tijela koje sadrži tekst za prevođenje i jezike:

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

1. Ispod toga dodajte sljedeći kod za slanje tijela aplikaciji funkcija bez poslužitelja:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Zatim dodajte kod za dohvaćanje odgovora:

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

1. Naposljetku dodajte kod za zatvaranje veze i vraćanje prevedenog teksta:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### Zadatak – prevođenje prepoznatog govora i odgovora

1. Otvorite `main.cpp` datoteku.

1. Na vrh datoteke dodajte direktivu include za `TextTranslator` datoteku zaglavlja klase:

    ```cpp
    #include "text_translator.h"
    ```

1. Tekst koji se izgovara pri postavljanju ili isteku mjerača vremena potrebno je prevesti. Da biste to učinili, dodajte sljedeće kao prvi redak funkcije `say` :

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Time će se tekst prevesti na jezik korisnika.

1. U funkciji `processAudio` tekst se dohvaća iz snimljenog zvuka pozivom `String text = speechToText.convertSpeechToText();` . Nakon tog poziva prevedite tekst:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Time će se tekst prevesti s jezika korisnika na jezik koji se upotrebljava na poslužitelju.

1. Izgradite ovaj kod, prenesite ga na Wio Terminal i isprobajte ga putem serijskog monitora. Kada se u serijskom monitoru prikaže `Ready` , pritisnite gumb C (onaj s lijeve strane, najbliži prekidaču napajanja)i govorite. Provjerite je li aplikacija funkcija pokrenuta te zatražite mjerač vremena na jeziku korisnika – izgovorite zahtjev sami na tom jeziku ili upotrijebite aplikaciju za prevođenje.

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

> 💁 Ovaj kod možete pronaći u mapi [code/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) .

😀 Uspješno ste izradili višejezični program za mjerač vremena!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->