# Preklad reči – Wio Terminal

V tejto časti lekcie napíšete kód na preklad textu pomocou prekladateľskej služby.

## Prevod textu na reč pomocou prekladateľskej služby

REST API služby Speech nepodporuje priame preklady. Namiesto toho môžete na preklad textu vygenerovaného službou prevodu reči na text a textu hovorených odpovedí použiť službu Translator. Táto služba má REST API, ktoré môžete použiť na preklad textu, ale aby sa používalo jednoduchšie, bude zabalené do ďalšieho HTTP triggera v aplikácii funkcií.

### Úloha – vytvorenie bezserverovej funkcie na preklad textu

1. Otvorte svoj `smart-timer-trigger` projekt vo VS Code a otvorte terminál. Uistite sa, že je aktivované virtuálne prostredie. Ak nie je, ukončite terminál a vytvorte ho znova.

1. Otvorte súbor `local.settings.json` a pridajte nastavenia pre kľúč API a umiestnenie služby Translator:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    Nahraďte `<key>` kľúčom API pre prostriedok služby Translator. Nahraďte `<location>` umiestnením, ktoré ste použili pri vytváraní prostriedku služby Translator.

1. Pridajte do tejto aplikácie nový HTTP trigger s názvom `translate-text` pomocou nasledujúceho príkazu v termináli VS Code v koreňovom priečinku projektu aplikácie funkcií:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    Tým sa vytvorí HTTP trigger s názvom `translate-text`.

1. Nahraďte obsah súboru `__init__.py` v priečinku `translate-text` nasledujúcim obsahom:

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

    Tento kód extrahuje text a jazyky z požiadavky HTTP. Potom odošle požiadavku do REST API služby Translator, pričom jazyky odovzdá ako parametre URL a text na preklad v tele požiadavky. Nakoniec vráti preklad.

1. Spustite aplikáciu funkcií lokálne. Potom ju môžete zavolať nástrojom, ako je curl, rovnakým spôsobom, akým ste testovali svoj `text-to-timer` HTTP trigger. Nezabudnite v tele JSON odovzdať text na preklad a jazyky:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    Tento príklad prekladá *Définir une minuterie de 30 secondes* z francúzštiny do americkej angličtiny. Výsledkom bude *Set a 30-second timer*.

> 💁 Tento kód nájdete v priečinku [kód/funkcií](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) .

### Úloha – použitie funkcie Translator na preklad textu

1. Otvorte súbor `smart-timer` projekt vo VS Code, ak ešte nie je otvorený.

1. Váš inteligentný časovač bude mať nastavené 2 jazyky – jazyk servera, ktorý sa použil na trénovanie LUIS ((ten istý jazyk sa používa aj na vytváranie správ, ktoré sa majú vysloviť používateľovi)), a jazyk, ktorým hovorí používateľ. Aktualizujte `LANGUAGE` konštantu v súbore hlavičky `config.h` na jazyk, ktorým bude hovoriť používateľ, a pridajte novú konštantu s názvom `SERVER_LANGUAGE` pre jazyk použitý na trénovanie LUIS:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    Nahraďte `<user language>` názvom miestneho nastavenia pre jazyk, ktorým budete hovoriť, napríklad `fr-FR` pre francúzštinu alebo `zn-HK` pre kantončinu.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/sk/bing-translate.348aa796d6efe2a9.webp)

1. Pod položku `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    Nahraďte `<KEY>` kľúčom API pre prostriedok služby Translator. Nahraďte `<LOCATION>` umiestnením, ktoré ste použili pri vytváraní prostriedku služby Translator.

1. Pod položku `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    Nahraďte `<URL>` adresou URL `translate-text` HTTP triggera v aplikácii funkcií. Bude rovnaká ako hodnota pre `TEXT_TO_TIMER_FUNCTION_URL`, ibaže názov funkcie bude `translate-text` namiesto `text-to-timer`.

1. Pridajte do priečinka `src` nový súbor s názvom `text_translator.h`.

1. Tento nový `text_translator.h` hlavičkový súbor bude obsahovať triedu na preklad textu. Pridajte doň nasledujúci kód, ktorým túto triedu deklarujete:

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

    Týmto sa deklaruje trieda `TextTranslator` spolu s inštanciou tejto triedy. Trieda má jedno pole pre klienta Wi-Fi.

1. Do časti `public` tejto triedy pridajte metódu na preklad textu:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    Táto metóda prijíma jazyk, z ktorého sa prekladá, a jazyk, do ktorého sa prekladá. Pri spracovaní reči sa reč preloží z jazyka používateľa do jazyka servera LUIS a pri vytváraní odpovedí sa preloží z jazyka servera LUIS do jazyka používateľa.

1. V tejto metóde pridajte kód na zostavenie tela JSON obsahujúceho text na preklad a jazyky:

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

1. Pod tento kód pridajte nasledujúci kód, ktorý odošle telo požiadavky do aplikácie bezserverovej funkcie:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Potom pridajte kód na získanie odpovede:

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

1. Nakoniec pridajte kód na ukončenie pripojenia a vrátenie preloženého textu:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### Úloha – preklad rozpoznanej reči a odpovedí

1. Otvorte súbor `main.cpp` .

1. Na začiatok súboru pridajte direktívu include pre `TextTranslator` súbor hlavičky triedy:

    ```cpp
    #include "text_translator.h"
    ```

1. Text, ktorý sa vysloví pri nastavení časovača alebo po jeho uplynutí, je potrebné preložiť. Urobíte to tak, že ako prvý riadok funkcie `say` pridáte nasledujúci kód:

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Tým sa text preloží do jazyka používateľa.

1. Vo funkcii `processAudio` sa text získa zo zachyteného zvuku pomocou volania `String text = speechToText.convertSpeechToText();` . Po tomto volaní preložte text:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Tým sa text preloží z jazyka používateľa do jazyka používaného na serveri.

1. Zostavte tento kód, nahrajte ho do zariadenia Wio Terminal a otestujte ho prostredníctvom sériového monitora. Keď sa v sériovom monitore zobrazí `Ready` , stlačte tlačidlo C ((to na ľavej strane, najbližšie k vypínaču))a hovorte. Uistite sa, že aplikácia funkcií je spustená, a požiadajte o nastavenie časovača v jazyku používateľa. Môžete týmto jazykom hovoriť sami alebo použiť prekladateľskú aplikáciu.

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

> 💁 Tento kód nájdete v priečinku [kód/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) .

😀 Program viacjazyčného časovača funguje správne!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->