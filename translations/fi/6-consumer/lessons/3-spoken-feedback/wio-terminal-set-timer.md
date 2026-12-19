# Aseta ajastin - Wio Terminal

Tässä oppitunnin osassa kutsut palvelimetonta koodiasi puheen tulkitsemiseksi ja asetat Wio Terminaliin ajastimen tulosten perusteella.

## Aseta ajastin

Puheesta tekstiksi -kutsusta palautuva teksti on lähetettävä palvelimettomaan koodiisi, jotta LUIS voi käsitellä sen ja palauttaa ajastimen sekuntimäärän. Tätä sekuntimäärää voidaan käyttää ajastimen asettamiseen.

Mikro-ohjaimet eivät tue Arduino-kielessä natiivisti useita säikeitä, joten niissä ei ole vakiomuotoisia ajastinluokkia, joita voisi löytää Pythonilla tai muilla korkeamman tason kielillä ohjelmoitaessa. Sen sijaan voit käyttää ajastinkirjastoja, jotka mittaavat kulunutta aikaa `loop` -funktion avulla ja kutsuvat funktioita, kun aika on kulunut.

### Tehtävä – lähetä teksti palvelimettomaan funktioon

1. Avaa `smart-timer` -projekti VS Codessa, jos se ei ole jo avoinna.

1. Avaa `config.h` -otsikkotiedosto ja lisää siihen funktiosovelluksesi URL-osoite:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    Korvaa `<URL>` funktiosovelluksesi URL-osoitteella, jonka sait edellisen oppitunnin viimeisessä vaiheessa. Osoitteen tulee osoittaa paikallisen koneesi IP-osoitteeseen, jossa funktiosovellus on käynnissä.

1. Luo uusi tiedosto `src` -kansioon nimeltä `language_understanding.h`. Tätä käytetään luokan määrittämiseen tunnistetun puheen lähettämiseksi funktiosovellukseesi, jossa LUIS muuntaa sen sekunneiksi.

1. Lisää tämän tiedoston alkuun seuraava:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    Tämä sisällyttää joitakin tarvittavia otsikkotiedostoja.

1. Määritä luokka nimeltä `LanguageUnderstanding`ja ilmoita tämän luokan ilmentymä:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. Funktiosovelluksesi kutsumiseen tarvitset WiFi-asiakkaan. Lisää seuraava luokan `private` -osioon:

    ```cpp
    WiFiClient _client;
    ```

1. Lisää `public` -osioon metodi nimeltä `GetTimerDuration` funktiosovelluksen kutsumiseen:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. Lisää `GetTimerDuration` -metodiin seuraava koodi funktiosovellukselle lähetettävän JSONin muodostamiseksi:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Tämä muuntaa `GetTimerDuration` -metodille välitetyn tekstin seuraavaksi JSONiksi:

    ```json
    {
        "text" : "<text>"
    }
    ```

    missä `<text>` on funktiolle välitetty teksti.

1. Lisää tämän alle seuraava koodi funktiosovelluksen kutsumista varten:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Tämä tekee POST-pyynnön funktiosovellukselle, lähettää JSON-rungon ja saa vastauskoodin.

1. Lisää tämän alle seuraava koodi:

    ```cpp
    int seconds = 0;
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonObject obj = doc.as<JsonObject>();
        seconds = obj["seconds"].as<int>();
    }
    else
    {
        Serial.print("Failed to understand text - error ");
        Serial.println(httpResponseCode);
    }
    ```

    Tämä koodi tarkistaa vastauskoodin. Jos se on ((onnistuminen)), vastauksen rungosta haetaan ajastimen sekuntimäärä. Muussa tapauksessa sarjamonitoriin lähetetään virhe ja sekuntimääräksi asetetaan 0.

1. Lisää tämän metodin loppuun seuraava koodi HTTP-yhteyden sulkemiseksi ja sekuntimäärän palauttamiseksi:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. Lisää `main.cpp` -tiedostoon tämä uusi otsikkotiedosto:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Lisää `processAudio` -funktion loppuun `GetTimerDuration` -metodin kutsu ajastimen keston hakemiseksi:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    Tämä muuntaa kutsusta `SpeechToText` -luokalle tulevan tekstin ajastimen sekuntimääräksi.

### Tehtävä – aseta ajastin

Sekuntimäärää voidaan käyttää ajastimen asettamiseen.

1. Lisää seuraava kirjastoriippuvuus `platformio.ini` -tiedostoon ajastimen asettavan kirjaston lisäämiseksi:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. Lisää tämän kirjaston include-direktiivi `main.cpp` -tiedostoon:

    ```cpp
    #include <arduino-timer.h>
    ```

1. Lisää seuraava koodi `processAudio` -funktion yläpuolelle:

    ```cpp
    auto timer = timer_create_default();
    ```

    Tämä koodi määrittää ajastimen nimeltä `timer`.

1. Lisää tämän alle seuraava koodi:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    Tämä `say` -funktio muuntaa myöhemmin tekstin puheeksi, mutta toistaiseksi se kirjoittaa vain sille välitetyn tekstin sarjamonitoriin.

1. Lisää `say` -funktion alle seuraava koodi:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    Tämä on takaisinkutsufunktio, jota kutsutaan ajastimen umpeutuessa. Sille välitetään viesti, joka kerrotaan ajastimen umpeutuessa. Ajastimet voivat toistua, ja sitä voidaan hallita tämän takaisinkutsun palautusarvolla – tämä palauttaa `false`, jotta ajastin ei käynnisty uudelleen.

1. Lisää seuraava koodi `processAudio` -funktion loppuun:

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    Tämä koodi tarkistaa sekuntien kokonaismäärän ja palautuu funktiokutsusta, jos se on 0, jolloin ajastimia ei aseteta. Sen jälkeen kokonaissekuntimäärä muunnetaan minuuteiksi ja sekunneiksi.

1. Lisää tämän koodin alle seuraava koodi viestin luomiseksi, joka kertoo ajastimen käynnistymisestä:

    ```cpp
    String begin_message;
    if (minutes > 0)
    {
        begin_message += minutes;
        begin_message += " minute ";
    }
    if (seconds > 0)
    {
        begin_message += seconds;
        begin_message += " second ";
    }

    begin_message += "timer started.";
    ```

1. Lisää tämän alle vastaava koodi viestin luomiseksi, joka kertoo ajastimen umpeutumisesta:

    ```cpp
    String end_message("Times up on your ");
    if (minutes > 0)
    {
        end_message += minutes;
        end_message += " minute ";
    }
    if (seconds > 0)
    {
        end_message += seconds;
        end_message += " second ";
    }

    end_message += "timer.";
    ```

1. Sano tämän jälkeen ajastimen käynnistymisviesti:

    ```cpp
    say(begin_message);
    ```

1. Käynnistä ajastin tämän funktion lopussa:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    Tämä käynnistää ajastimen. Ajastin määritetään millisekunteina, joten sekuntien kokonaismäärä kerrotaan 1 000:lla, jotta se muunnetaan millisekunneiksi. Funktiolle `timerExpired` välitetään takaisinkutsu, ja `end_message` välitetään argumenttina takaisinkutsulle. Tämä takaisinkutsu hyväksyy vain `void *` argumenttia, joten merkkijono muunnetaan sopivaan muotoon.

1. Lopuksi ajastimen on *tikittävä*, ja tämä tehdään `loop` -funktiossa. Lisää seuraava koodi `loop` -funktion loppuun:

    ```cpp
    timer.tick();
    ```

1. Käännä tämä koodi, lataa se Wio Terminaliin ja testaa sitä sarjamonitorin kautta. Kun näet `Ready` sarjamonitorissa, paina (vasemmalla puolella olevaa painiketta, joka on lähinnä virtakytkintä), ja puhu. Ääntä tallennetaan 4 sekuntia, muunnetaan tekstiksi ja lähetetään sitten funktiosovellukseesi, minkä jälkeen asetetaan ajastin. Varmista, että funktiosovelluksesi on käynnissä paikallisesti.

    Näet, milloin ajastin käynnistyy ja milloin se päättyy.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Set a 2 minute and 27 second timer.","Offset":4700000,"Duration":35300000}
    Set a 2 minute and 27 second timer.
    {"seconds": 147}
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Löydät tämän koodin kansiosta [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) .

😀 Ajastinohjelmasi toimi onnistuneesti!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->