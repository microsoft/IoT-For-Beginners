# Taimeri seadistamine – Wio Terminal

Selles tunni osas kutsud serverivaba koodi, et kõnet mõista, ja seadistad tulemuste põhjal Wio Terminalis taimeri.

## Taimeri seadistamine

Kõne tekstiks teisendamise päringust saadud tekst tuleb saata serverivabale koodile, kus LUIS seda töötleb ja tagastab taimeri jaoks vajaliku sekundite arvu. Seda sekundite arvu saab kasutada taimeri seadistamiseks.

Mikrokontrollerid ei toeta Arduinos algselt mitut lõime, seega pole olemas standardseid taimeriklasse, mida võid leida Pythonis või teistes kõrgema taseme keeltes programmeerides. Selle asemel saad kasutada taimeriteeke, mis mõõdavad kulunud aega funktsioonis `loop` ja kutsuvad aja täitumisel funktsioone.

### Ülesanne – saada tekst serverivabale funktsioonile

1. Ava `smart-timer` projekt VS Code'is, kui see pole juba avatud.

1. Ava `config.h` päisefail ja lisa oma funktsioonirakenduse URL:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    Asenda `<URL>` oma funktsioonirakenduse URL-iga, mille hankisid eelmise tunni viimases etapis, ning kasuta kohaliku masina IP-aadressi, kus funktsioonirakendus töötab.

1. Loo kausta `src` uus fail nimega `language_understanding.h`. Seda kasutatakse klassi määratlemiseks, mis saadab tuvastatud kõne sinu funktsioonirakendusele, et LUIS teisendaks selle sekunditeks.

1. Lisa selle faili algusesse järgmine kood:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    See lisab vajalikud päisefailid.

1. Määra klass nimega `LanguageUnderstanding`ja deklareeri selle klassi eksemplar:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. Funktsioonirakenduse kutsumiseks pead deklareerima WiFi-kliendi. Lisa klassi `private` ossa järgmine kood:

    ```cpp
    WiFiClient _client;
    ```

1. Deklareeri klassi `public` osas meetod nimega `GetTimerDuration` funktsioonirakenduse kutsumiseks:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. Lisa meetodisse `GetTimerDuration` järgmine kood, mis loob funktsioonirakendusele saadetava JSON-i:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    See teisendab meetodile `GetTimerDuration` edastatud teksti järgmisteks JSON-andmeteks:

    ```json
    {
        "text" : "<text>"
    }
    ```

    kus `<text>` on funktsioonile edastatud tekst.

1. Lisa selle alla järgmine kood funktsioonirakenduse kutsumiseks:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    See saadab funktsioonirakendusele POST-päringu, edastab JSON-i sisu ja saab vastusekoodi.

1. Lisa selle alla järgmine kood:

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

    See kood kontrollib vastusekoodi. Kui see on 200 (ehk edukas), hangitakse vastuse sisust taimeri sekundite arv. Vastasel juhul saadetakse jadamonitorile veateade ja sekundite arvuks määratakse 0.

1. Lisa selle meetodi lõppu järgmine kood, et sulgeda HTTP-ühendus ja tagastada sekundite arv:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. Lisa faili `main.cpp` see uus päis:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Funktsiooni `processAudio` lõpus kutsu meetodit `GetTimerDuration` taimeri kestuse saamiseks:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    See teisendab meetodile `SpeechToText` edastatud teksti taimeri sekundite arvuks.

### Ülesanne – seadista taimer

Sekundite arvu saab kasutada taimeri seadistamiseks.

1. Lisa faili `platformio.ini` järgmine teegi sõltuvus, et lisada taimeri seadistamiseks vajalik teek:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. Lisa selle teegi jaoks päise kaasamise direktiiv faili `main.cpp` :

    ```cpp
    #include <arduino-timer.h>
    ```

1. Enne funktsiooni `processAudio` lisa järgmine kood:

    ```cpp
    auto timer = timer_create_default();
    ```

    See kood deklareerib taimeri nimega `timer`.

1. Lisa selle alla järgmine kood:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    See `say` funktsioon teisendab tulevikus teksti kõneks, kuid praegu kirjutab see edastatud teksti lihtsalt jadamonitorile.

1. Lisa funktsiooni `say` alla järgmine kood:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    See on tagasihelistusfunktsioon, mida kutsutakse taimeri aegumisel. Sellele edastatakse teade, mis öeldakse taimeri aegumisel. Taimerid võivad korduda ja seda saab juhtida selle tagasihelistusfunktsiooni tagastusväärtusega – see tagastab `false`, et anda taimerile teada, et see enam ei käivituks.

1. Lisa funktsiooni `processAudio` lõppu järgmine kood:

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    See kood kontrollib sekundite koguarvu ja tagastab funktsioonikutsest, kui see on 0, nii et ühtegi taimerit ei seadistata. Seejärel teisendab kood sekundite koguarvu minutiteks ja sekunditeks.

1. Lisa selle koodi alla järgmine kood, et luua teade, mis öeldakse taimeri käivitamisel:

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

1. Lisa selle alla samalaadne kood teate loomiseks, mis öeldakse taimeri aegumisel:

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

1. Seejärel ütle taimeri käivitumise teade:

    ```cpp
    say(begin_message);
    ```

1. Käivita selle funktsiooni lõpus taimer:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    See käivitab taimeri. Taimeri väärtus määratakse millisekundites, seega korrutatakse sekundite koguarv millisekunditeks teisendamiseks 1000-ga. Funktsioon `timerExpired` edastatakse tagasihelistusfunktsioonina ja `end_message` edastatakse tagasihelistusfunktsioonile argumendina. See tagasihelistusfunktsioon võtab vastu ainult `void *` argumenti, seega teisendatakse string sobivale kujule.

1. Lõpuks peab taimer *tiksuma*, ja seda tehakse funktsioonis `loop` Lisa järgmine kood funktsiooni `loop` lõppu:

    ```cpp
    timer.tick();
    ```

1. Koosta see kood, laadi see oma Wio Terminali üles ja testi seda jadamonitori kaudu. Kui näed jadamonitoris `Ready` , vajuta nuppu C (vasakpoolset nuppu, mis asub toitelülitile kõige lähemal)ja räägi. Salvestatakse 4 sekundit heli, see teisendatakse tekstiks, saadetakse seejärel sinu funktsioonirakendusele ja seadistatakse taimer. Veendu, et funktsioonirakendus töötaks kohapeal.

    Näed, millal taimer käivitub ja millal see lõpeb.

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

> 💁 Selle koodi leiad kaustast [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) .

😀 Sinu taimeriprogramm töötas edukalt!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->