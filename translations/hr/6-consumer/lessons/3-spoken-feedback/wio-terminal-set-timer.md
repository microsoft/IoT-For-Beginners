# Postavi mjerač vremena – Wio Terminal

U ovom dijelu lekcije pozvat ćete svoj kod bez poslužitelja da biste razumjeli govor i na temelju rezultata postavili mjerač vremena na uređaju Wio Terminal.

## Postavljanje mjerača vremena

Tekst dobiven pozivom za pretvorbu govora u tekst treba poslati vašem kodu bez poslužitelja kako bi ga obradio LUIS i vratio broj sekundi za mjerač vremena. Taj se broj sekundi može upotrijebiti za postavljanje mjerača vremena.

Mikrokontroleri izvorno ne podržavaju više dretvi u Arduinu, pa nema standardnih klasa mjerača vremena kakve biste mogli pronaći pri programiranju u Pythonu ili drugim jezicima više razine. Umjesto toga možete upotrijebiti biblioteke mjerača vremena koje rade mjerenjem proteklog vremena pomoću funkcije `loop` te pozivaju funkcije kada vrijeme istekne.

### Zadatak – pošaljite tekst funkciji bez poslužitelja

1. Otvorite `smart-timer` projekt u VS Codeu ako već nije otvoren.

1. Otvorite datoteku `config.h` zaglavlja i dodajte URL aplikacije funkcija:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    Zamijenite `<URL>` URL-om aplikacije funkcija koji ste dobili u prethodnom koraku prethodne lekcije, a koji upućuje na IP adresu vašeg lokalnog računala na kojem je pokrenuta aplikacija funkcija.

1. Stvorite novu datoteku u mapi `src` pod nazivom `language_understanding.h`. Ta će se datoteka upotrijebiti za definiranje klase koja prepoznati govor šalje aplikaciji funkcija kako bi ga LUIS pretvorio u sekunde.

1. Dodajte sljedeće na početak ove datoteke:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    Time se uključuju neke potrebne datoteke zaglavlja.

1. Definirajte klasu naziva `LanguageUnderstanding`i deklarirajte instancu te klase:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. Da biste pozvali aplikaciju funkcija, trebate deklarirati WiFi klijent. Dodajte sljedeće u odjeljak `private` klase:

    ```cpp
    WiFiClient _client;
    ```

1. U odjeljku `public` deklarirajte metodu naziva `GetTimerDuration` za pozivanje aplikacije funkcija:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. U metodu `GetTimerDuration` dodajte sljedeći kôd za sastavljanje JSON-a koji će se poslati aplikaciji funkcija:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Time se tekst proslijeđen metodi `GetTimerDuration` pretvara u sljedeći JSON:

    ```json
    {
        "text" : "<text>"
    }
    ```

    gdje je `<text>` tekst proslijeđen funkciji.

1. Ispod toga dodajte sljedeći kôd za pozivanje aplikacije funkcija:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Time se aplikaciji funkcija šalje POST zahtjev s tijelom JSON-a i dohvaća kôd odgovora.

1. Ispod toga dodajte sljedeći kôd:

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

    Ovaj kôd provjerava kôd odgovora. Ako je 200 (uspjeh), iz tijela odgovora dohvaća se broj sekundi za mjerač vremena. U suprotnom se na serijski monitor šalje pogreška, a broj sekundi postavlja se na 0.

1. Na kraj ove metode dodajte sljedeći kôd za zatvaranje HTTP veze i vraćanje broja sekundi:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. U datoteku `main.cpp` uključite ovo novo zaglavlje:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Na kraj funkcije `processAudio` pozovite metodu `GetTimerDuration` da biste dobili trajanje mjerača vremena:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    Time se tekst iz poziva klase `SpeechToText` pretvara u broj sekundi za mjerač vremena.

### Zadatak – postavite mjerač vremena

Broj sekundi može se upotrijebiti za postavljanje mjerača vremena.

1. Dodajte sljedeću ovisnost o biblioteci u datoteku `platformio.ini` da biste dodali biblioteku za postavljanje mjerača vremena:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. Dodajte direktivu include za ovu biblioteku u datoteku `main.cpp` :

    ```cpp
    #include <arduino-timer.h>
    ```

1. Iznad funkcije `processAudio` dodajte sljedeći kôd:

    ```cpp
    auto timer = timer_create_default();
    ```

    Ovaj kôd deklarira mjerač vremena naziva `timer`.

1. Ispod toga dodajte sljedeći kôd:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    Ova `say` funkcija naposljetku će pretvarati tekst u govor, no zasad će samo zapisivati proslijeđeni tekst na serijski monitor.

1. Ispod funkcije `say` dodajte sljedeći kôd:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    Ovo je funkcija povratnog poziva koja će se pozvati kada istekne mjerač vremena. Prosljeđuje joj se poruka koju treba izgovoriti kada mjerač vremena istekne. Mjerači vremena mogu se ponavljati, a to se može kontrolirati povratnom vrijednošću ove funkcije povratnog poziva – ona vraća `false`, čime se mjeraču vremena govori da se više ne pokreće.

1. Na kraj funkcije `processAudio` dodajte sljedeći kôd:

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    Ovaj kôd provjerava ukupan broj sekundi i, ako je 0, prekida poziv funkcije tako da se ne postavljaju mjerači vremena. Zatim pretvara ukupan broj sekundi u minute i sekunde.

1. Ispod ovog kôda dodajte sljedeće da biste sastavili poruku koja će se izgovoriti kada se mjerač vremena pokrene:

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

1. Ispod toga dodajte sličan kôd za sastavljanje poruke koja će se izgovoriti kada mjerač vremena istekne:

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

1. Nakon toga izgovorite poruku o pokretanju mjerača vremena:

    ```cpp
    say(begin_message);
    ```

1. Na kraju ove funkcije pokrenite mjerač vremena:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    Time se pokreće mjerač vremena. Mjerač vremena postavlja se u milisekundama, pa se ukupan broj sekundi množi s 1 000 kako bi se pretvorio u milisekunde. Funkcija `timerExpired` prosljeđuje se kao funkcija povratnog poziva, a `end_message` prosljeđuje se kao argument funkciji povratnog poziva. Ova funkcija povratnog poziva prima samo `void *` argumente, pa se niz znakova pretvara na odgovarajući način.

1. Naposljetku, mjerač vremena treba *otkucavati*, što se postiže u funkciji `loop` Dodajte sljedeći kôd na kraj funkcije `loop` :

    ```cpp
    timer.tick();
    ```

1. Izgradite ovaj kôd, prenesite ga na Wio Terminal i isprobajte ga putem serijskog monitora. Kada se na serijskom monitoru prikaže `Ready` , pritisnite gumb C (onaj s lijeve strane, najbliži prekidaču za napajanje), i govorite. Snimit će se 4 sekunde zvuka, pretvoriti u tekst, a zatim poslati aplikaciji funkcija i postavit će se mjerač vremena. Provjerite je li vaša aplikacija funkcija pokrenuta lokalno.

    Vidjet ćete kada se mjerač vremena pokrene i kada istekne.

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

> 💁 Ovaj kôd možete pronaći u mapi [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) .

😀 Vaš je program za mjerač vremena uspješno izrađen!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->