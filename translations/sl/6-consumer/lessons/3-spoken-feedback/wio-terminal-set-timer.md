# Nastavitev časovnika – Wio Terminal

V tem delu lekcije boste poklicali svojo brezstrežniško kodo, da bo razumela govor, in na podlagi rezultatov nastavili časovnik v napravi Wio Terminal.

## Nastavitev časovnika

Besedilo, vrnjeno s klicem za pretvorbo govora v besedilo, je treba poslati vaši brezstrežniški kodi, da ga obdela LUIS in vrne število sekund za časovnik. To število sekund lahko uporabite za nastavitev časovnika.

Mikrokrmilniki v Arduinu izvorno ne podpirajo več niti, zato ni standardnih razredov časovnikov, kot jih lahko najdete pri programiranju v Pythonu ali drugih jezikih višje ravni. Namesto tega lahko uporabite knjižnice časovnikov, ki delujejo tako, da merijo pretečeni čas v `loop` funkciji in kličejo funkcije, ko čas poteče.

### Naloga – pošljite besedilo brezstrežniški funkciji

1. Odprite `smart-timer` projekt v VS Code, če še ni odprt.

1. Odprite `config.h` datoteko glave in dodajte URL svoje aplikacije funkcij:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    Zamenjajte `<URL>` z URL-jem svoje aplikacije funkcij, ki ste ga pridobili v zadnjem koraku prejšnje lekcije in kaže na naslov IP lokalnega računalnika, v katerem se izvaja aplikacija funkcij.

1. Ustvarite novo datoteko v mapi `src` z imenom `language_understanding.h`. Uporabili jo boste za določitev razreda, ki bo prepoznani govor poslal vaši aplikaciji funkcij, da ga ta z uporabo LUIS pretvori v število sekund.

1. Na začetek te datoteke dodajte naslednjo kodo:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    To vključi nekaj potrebnih datotek glave.

1. Določite razred z imenom `LanguageUnderstanding`in deklarirajte primerek tega razreda:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. Če želite poklicati aplikacijo funkcij, morate deklarirati odjemalca WiFi. V razdelek `private` razreda dodajte naslednjo kodo:

    ```cpp
    WiFiClient _client;
    ```

1. V razdelku `public` deklarirajte metodo z imenom `GetTimerDuration` za klic aplikacije funkcij:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. V metodi `GetTimerDuration` dodajte naslednjo kodo za sestavljanje JSON-a, ki bo poslan aplikaciji funkcij:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Ta koda pretvori besedilo, posredovano metodi `GetTimerDuration` v naslednji JSON:

    ```json
    {
        "text" : "<text>"
    }
    ```

    kjer je `<text>` besedilo, posredovano funkciji.

1. Pod to kodo dodajte naslednjo kodo za klic aplikacije funkcij:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Ta koda pošlje zahtevo POST aplikaciji funkcij, ji posreduje telo JSON in pridobi kodo odgovora.

1. Pod to kodo dodajte naslednjo kodo:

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

    Ta koda preveri kodo odgovora. Če je 200 (uspešno), se število sekund za časovnik pridobi iz telesa odgovora. Sicer se na serijski monitor izpiše napaka, število sekund pa se nastavi na 0.

1. Na konec te metode dodajte naslednjo kodo, da zaprete povezavo HTTP in vrnete število sekund:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. V datoteko `main.cpp` vključite to novo datoteko glave:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Na konec funkcije `processAudio` pokličite metodo `GetTimerDuration` za pridobitev trajanja časovnika:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    Ta koda pretvori besedilo iz klica razreda `SpeechToText` v število sekund za časovnik.

### Naloga – nastavite časovnik

Število sekund lahko uporabite za nastavitev časovnika.

1. V datoteko `platformio.ini` dodajte naslednjo odvisnost knjižnice, da dodate knjižnico za nastavitev časovnika:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. V datoteko `main.cpp` dodajte direktivo include za to knjižnico:

    ```cpp
    #include <arduino-timer.h>
    ```

1. Nad funkcijo `processAudio` dodajte naslednjo kodo:

    ```cpp
    auto timer = timer_create_default();
    ```

    Ta koda deklarira časovnik z imenom `timer`.

1. Pod to kodo dodajte naslednjo kodo:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    Ta funkcija `say` bo sčasoma pretvorila besedilo v govor, za zdaj pa bo posredovano besedilo samo izpisala na serijski monitor.

1. Pod funkcijo `say` dodajte naslednjo kodo:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    To je funkcija povratnega klica, ki se pokliče, ko časovnik poteče. Posreduje se ji sporočilo, ki ga je treba izgovoriti ob poteku časovnika. Časovniki se lahko ponavljajo, kar je mogoče nadzorovati z vrnjeno vrednostjo te funkcije povratnega klica – ta vrne `false`, da časovniku sporoči, naj se ne zažene znova.

1. Na konec funkcije `processAudio` dodajte naslednjo kodo:

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    Ta koda preveri skupno število sekund. Če je enako 0, funkcijo zaključi, tako da se ne nastavi noben časovnik. Nato skupno število sekund pretvori v minute in sekunde.

1. Pod to kodo dodajte naslednjo kodo, da ustvarite sporočilo, ki ga boste izgovorili ob začetku časovnika:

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

1. Pod to kodo dodajte podobno kodo, da ustvarite sporočilo, ki ga boste izgovorili ob poteku časovnika:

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

1. Nato izgovorite sporočilo o začetku časovnika:

    ```cpp
    say(begin_message);
    ```

1. Na koncu te funkcije zaženite časovnik:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    S tem se sproži časovnik. Časovnik uporablja milisekunde, zato skupno število sekund pomnožimo s 1.000 in ga tako pretvorimo v milisekunde. Funkcija `timerExpired` se posreduje kot funkcija povratnega klica, `end_message` pa kot argument, ki se posreduje funkciji povratnega klica. Ta funkcija povratnega klica sprejme le `void *` argumenta, zato se niz ustrezno pretvori.

1. Nazadnje mora časovnik *tiktakati*, in to se izvede v funkciji `loop` Na konec funkcije dodajte naslednjo kodo: `loop` :

    ```cpp
    timer.tick();
    ```

1. Prevedite to kodo, jo naložite v napravo Wio Terminal in jo preizkusite prek serijskega monitorja. Ko se na serijskem monitorju prikaže `Ready` , pritisnite gumb C (tisti na levi strani, najbližje stikalu za vklop), in spregovorite. Zajeti bodo 4 sekunde zvoka, ki se bo pretvoril v besedilo in nato poslal vaši aplikaciji funkcij; zatem se bo nastavil časovnik. Prepričajte se, da se vaša aplikacija funkcij izvaja lokalno.

    Videli boste, kdaj se časovnik zažene in kdaj poteče.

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

> 💁 To kodo najdete v mapi [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) .

😀 Program za časovnik je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->