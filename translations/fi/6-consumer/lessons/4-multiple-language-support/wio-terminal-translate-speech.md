# Puheen kääntäminen - Wio Terminal

Tässä oppitunnin osassa kirjoitat koodia tekstin kääntämiseen käännöspalvelun avulla.

## Muunna teksti puheeksi käännöspalvelun avulla

Puhepalvelun REST API ei tue suoria käännöksiä. Voit kuitenkin käyttää Translator-palvelua puheen tekstiksi muuntavan palvelun tuottaman tekstin ja puhutun vastauksen tekstin kääntämiseen. Palvelulla on REST API, jonka avulla voit kääntää tekstiä, mutta käytön helpottamiseksi se kääritään toiseen HTTP-triggeriin funktiosovelluksessasi.

### Tehtävä – luo palvelimeton funktio tekstin kääntämiseen

1. Avaa `smart-timer-trigger` projekti VS Codessa ja avaa pääte varmistaen, että virtuaaliympäristö on aktivoitu. Jos näin ei ole, sulje pääte ja luo se uudelleen.

1. Avaa `local.settings.json` tiedosto ja lisää asetukset Translator API -avaimelle ja sijainnille:

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    Korvaa `<key>` Translator-palveluresurssisi API-avaimella. Korvaa `<location>` sijainnilla, jota käytit luodessasi Translator-palveluresurssin.

1. Lisää tähän sovellukseen uusi HTTP-triggeri nimeltä `translate-text` suorittamalla seuraava komento VS Coden päätteessä funktiosovellusprojektin juurikansiossa:

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    Tämä luo HTTP-triggerin nimeltä `translate-text`.

1. Korvaa `__init__.py` tiedoston sisältö `translate-text` kansiossa seuraavalla:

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

    Tämä koodi poimii tekstin ja kielet HTTP-pyynnöstä. Sen jälkeen se lähettää pyynnön Translator REST API:lle ja välittää kielet URL-osoitteen parametreina sekä käännettävän tekstin pyynnön runkona. Lopuksi käännös palautetaan.

1. Suorita funktiosovelluksesi paikallisesti. Voit sitten kutsua sitä esimerkiksi curl-työkalulla samalla tavalla kuin testasit `text-to-timer` HTTP-triggeriäsi. Varmista, että välität käännettävän tekstin ja kielet JSON-runko-osana:

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    Tämä esimerkki kääntää *Définir une minuterie de 30 secondes* ranskasta Yhdysvaltain englanniksi. Se palauttaa *Set a 30-second timer*.

> 💁 Löydät tämän koodin [code/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) kansiosta.

### Tehtävä – käytä Translator-funktiota tekstin kääntämiseen

1. Avaa `smart-timer` projekti VS Codessa, jos se ei ole jo avoinna.

1. Älyajastimessasi on kaksi määritettyä kieltä: palvelimen kieli, jota käytettiin LUISin kouluttamiseen (samaa kieltä käytetään myös käyttäjälle puhuttavien viestien muodostamiseen), ja käyttäjän puhuma kieli. Päivitä `LANGUAGE` vakio `config.h` otsikkotiedostossa vastaamaan käyttäjän puhumaa kieltä ja lisää uusi vakio nimeltä `SERVER_LANGUAGE` LUISin kouluttamiseen käytetylle kielelle:

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    Korvaa `<user language>` sen kielen maa-asetuksella, jota aiot puhua, esimerkiksi `fr-FR` ranskalle tai `zn-HK` kantoninkiinan kielelle.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/fi/bing-translate.348aa796d6efe2a9.webp)

1. Lisää Translator API -avain ja sijainti seuraavien alapuolelle: `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    Korvaa `<KEY>` Translator-palveluresurssisi API-avaimella. Korvaa `<LOCATION>` sijainnilla, jota käytit luodessasi Translator-palveluresurssin.

1. Lisää Translator-triggerin URL-osoite seuraavien alapuolelle: `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    Korvaa `<URL>` osoitteella, joka kuuluu `translate-text` HTTP-triggeriin funktiosovelluksessasi. Se on sama kuin arvo kohdassa `TEXT_TO_TIMER_FUNCTION_URL`, paitsi että funktion nimi on `translate-text` sijaan `text-to-timer`.

1. Lisää uusi tiedosto `src` kansioon nimeltä `text_translator.h`.

1. Tämä uusi `text_translator.h` otsikkotiedosto sisältää luokan tekstin kääntämistä varten. Lisää tähän tiedostoon seuraava luokan määrittely:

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

    Tämä määrittelee `TextTranslator` luokan sekä tämän luokan ilmentymän. Luokassa on yksi kenttä WiFi-asiakasta varten.

1. Lisää tämän luokan `public` osioon tekstin kääntävä metodi:

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    Tämä metodi saa parametreina lähdekielen ja kohdekielen. Puhetta käsiteltäessä puhe käännetään käyttäjän kielestä LUIS-palvelimen kielelle, ja vastauksia annettaessa teksti käännetään LUIS-palvelimen kielestä käyttäjän kielelle.

1. Lisää tähän metodiin koodi, joka muodostaa JSON-rungon, jossa ovat käännettävä teksti ja kielet:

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

1. Lisää tämän jälkeen seuraava koodi, joka lähettää rungon palvelimettomaan funktiosovellukseen:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Lisää seuraavaksi koodi vastauksen hakemiseen:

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

1. Lisää lopuksi koodi yhteyden sulkemiseen ja käännetyn tekstin palauttamiseen:

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### Tehtävä – käännä tunnistettu puhe ja vastaukset

1. Avaa `main.cpp` tiedosto.

1. Lisää tiedoston alkuun include-direktiivi `TextTranslator` luokan otsikkotiedostoa varten:

    ```cpp
    #include "text_translator.h"
    ```

1. Ajastimen asettamisen tai päättymisen yhteydessä sanottava teksti on käännettävä. Lisää tätä varten seuraava rivi ensimmäiseksi riviksi `say` funktioon:

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Tämä kääntää tekstin käyttäjän kielelle.

1. Funktiossa `processAudio` teksti haetaan kaapatusta äänestä `String text = speechToText.convertSpeechToText();` kutsulla. Käännä teksti tämän kutsun jälkeen:

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Tämä kääntää tekstin käyttäjän kielestä palvelimella käytettävälle kielelle.

1. Käännä tämä koodi, lataa se Wio Terminal -laitteeseesi ja testaa sitä sarjamonitorin kautta. Kun näet `Ready` sarjamonitorissa, paina C-painiketta (vasemmanpuoleista, virtakytkintä lähimpänä olevaa)ja puhu. Varmista, että funktiosovelluksesi on käynnissä, ja pyydä ajastinta käyttäjän kielellä joko puhumalla itse kyseistä kieltä tai käyttämällä käännössovellusta.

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

> 💁 Löydät tämän koodin [code/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) kansiosta.

😀 Monikielinen ajastinohjelmasi onnistui!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->