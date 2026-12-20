# Prevajanje govora – Wio Terminal

V tem delu lekcije boste napisali kodo za prevajanje besedila s prevajalsko storitvijo.

## Pretvarjanje besedila v govor s prevajalsko storitvijo

REST API za govorno storitev ne podpira neposrednega prevajanja. Namesto tega lahko s storitvijo Translator prevedete besedilo, ki ga ustvari storitev za pretvorbo govora v besedilo, in besedilo izgovorjenega odgovora. Ta storitev ima REST API, ki ga lahko uporabite za prevajanje besedila, vendar bomo za lažjo uporabo to funkcionalnost ovili v drug sprožilec HTTP v aplikaciji Functions.

### Naloga – ustvarite brezstrežniško funkcijo za prevajanje besedila

1. Odprite svoj `smart-timer-trigger` projekt v VS Code in odprite terminal; preverite, ali je aktivirano navidezno okolje. Če ni, zaprite terminal in ustvarite novega.

1. Odprite datoteko `local.settings.json` in dodajte nastavitve za ključ API-ja in lokacijo storitve Translator:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    Zamenjajte `<key>` s ključem API-ja za vir storitve Translator. Zamenjajte `<location>` z lokacijo, ki ste jo uporabili pri ustvarjanju vira storitve Translator.

1. V to aplikacijo dodajte nov sprožilec HTTP z imenom `translate-text` z naslednjim ukazom, izvedenim v terminalu VS Code v korenski mapi projekta aplikacije Functions:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    S tem boste ustvarili sprožilec HTTP z imenom `translate-text`.

1. Zamenjajte vsebino datoteke `__init__.py` v mapi `translate-text` z naslednjo vsebino:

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

    Ta koda iz zahteve HTTP pridobi besedilo in jezike. Nato pošlje zahtevo REST API-ju Translator; jezike posreduje kot parametre URL-ja, besedilo za prevod pa kot telo zahteve. Na koncu vrne prevod.

1. Zaženite aplikacijo Functions lokalno. Nato jo lahko pokličete z orodjem, kot je curl, enako kot pri preizkušanju sprožilca HTTP `text-to-timer` . Besedilo za prevod in jezike obvezno posredujte v telesu zahteve JSON:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    Ta primer prevede besedilo *Définir une minuterie de 30 secondes* iz francoščine v ameriško angleščino. Vrne se besedilo *Set a 30-second timer*.

> 💁 To kodo najdete v mapi [code/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) .

### Naloga – uporabite prevajalsko funkcijo za prevajanje besedila

1. Odprite projekt `smart-timer` v VS Code, če še ni odprt.

1. Vaš pametni časovnik bo uporabljal dva jezika – jezik strežnika, s katerim je bil naučen LUIS (isti jezik se uporablja tudi za pripravo sporočil, ki jih izgovorimo uporabniku), in jezik, ki ga govori uporabnik. Posodobite konstanto `LANGUAGE` v datoteki glave `config.h` tako, da bo določala jezik, ki ga bo govoril uporabnik, in dodajte novo konstanto z imenom `SERVER_LANGUAGE` za jezik, ki je bil uporabljen za učenje LUIS:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    Zamenjajte `<user language>` z imenom področne nastavitve jezika, ki ga boste govorili, na primer `fr-FR` za francoščino ali `zn-HK` za kantonščino.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/sl/bing-translate.348aa796d6efe2a9.webp)

1. Pod vrstico `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    Zamenjajte `<KEY>` dodajte ključ API-ja in lokacijo storitve Translator. Zamenjajte `<LOCATION>` s ključem API-ja za vir storitve Translator. Zamenjajte ga z lokacijo, ki ste jo uporabili pri ustvarjanju vira storitve Translator.

1. Pod vrstico `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    dodajte URL sprožilca Translator. Zamenjajte `<URL>` z URL-jem za sprožilec HTTP `translate-text` v aplikaciji Functions. Ta bo enak vrednosti `TEXT_TO_TIMER_FUNCTION_URL`, le da bo ime funkcije `translate-text` namesto `text-to-timer`.

1. Dodajte novo datoteko v mapo `src` z imenom `text_translator.h`.

1. Ta nova datoteka `text_translator.h` glave bo vsebovala razred za prevajanje besedila. V to datoteko dodajte naslednjo kodo za deklaracijo tega razreda:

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

    Ta koda deklarira razred `TextTranslator` in njegov primerek. Razred ima eno samo polje za odjemalca WiFi.

1. V razdelek `public` tega razreda dodajte metodo za prevajanje besedila:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    Ta metoda prejme jezik, iz katerega prevaja, in jezik, v katerega prevaja. Pri obdelavi govora bo govor preveden iz uporabnikovega jezika v jezik strežnika LUIS, pri podajanju odgovorov pa bo prevod potekal iz jezika strežnika LUIS v uporabnikov jezik.

1. V tej metodi dodajte kodo za pripravo telesa JSON, ki vsebuje besedilo za prevod in jezika:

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

1. Pod to kodo dodajte naslednjo kodo za pošiljanje telesa zahteve brezstrežniški aplikaciji Functions:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Nato dodajte kodo za pridobitev odgovora:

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

1. Na koncu dodajte kodo za zapiranje povezave in vrnitev prevedenega besedila:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### Naloga – prevedite prepoznani govor in odgovore

1. Odprite datoteko `main.cpp` .

1. Na vrh datoteke dodajte direktivo include za `TextTranslator` datoteko glave razreda:

    ```cpp
    #include "text_translator.h"
    ```

1. Besedilo, izgovorjeno ob nastavitvi ali izteku časovnika, je treba prevesti. To storite tako, da kot prvo vrstico funkcije `say` dodate naslednjo kodo:

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    S tem boste besedilo prevedli v uporabnikov jezik.

1. V funkciji `processAudio` se besedilo pridobi iz zajetega zvoka s klicem `String text = speechToText.convertSpeechToText();` . Po tem klicu prevedite besedilo:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    S tem boste besedilo iz uporabnikovega jezika prevedli v jezik, ki se uporablja na strežniku.

1. Prevedite to kodo, jo naložite v Wio Terminal in preizkusite prek serijskega monitorja. Ko se v serijskem monitorju prikaže `Ready` , pritisnite gumb C ((tisti na levi strani, najbližje stikalu za vklop))in spregovorite. Prepričajte se, da aplikacija Functions deluje, nato pa v uporabnikovem jeziku zahtevajte nastavitev časovnika – tako, da ta jezik govorite sami ali uporabite prevajalsko aplikacijo.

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

> 💁 To kodo najdete v mapi [code/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) .

😀 Vaš večjezični program za časovnik je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->