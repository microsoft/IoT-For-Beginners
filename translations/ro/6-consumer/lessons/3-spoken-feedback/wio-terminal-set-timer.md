# Setarea unui temporizator – Wio Terminal

În această parte a lecției, veți apela codul fără server pentru a interpreta vorbirea și, pe baza rezultatelor, veți seta un temporizator pe Wio Terminal.

## Setarea unui temporizator

Textul obținut în urma apelului de conversie a vorbirii în text trebuie trimis codului fără server pentru a fi procesat de LUIS, care va returna numărul de secunde pentru temporizator. Acest număr de secunde poate fi folosit pentru a seta un temporizator.

Microcontrolerele nu oferă în mod nativ suport pentru mai multe fire de execuție în Arduino, așa că nu există clase standard pentru temporizatoare, precum cele pe care le-ați putea întâlni când programați în Python sau în alte limbaje de nivel înalt. În schimb, puteți folosi biblioteci pentru temporizatoare care măsoară timpul scurs în funcția `loop` și apelează funcții când timpul expiră.

### Sarcină – trimiterea textului către funcția fără server

1. Deschideți `smart-timer` în VS Code, dacă nu este deja deschis.

1. Deschideți fișierul `config.h` și adăugați URL-ul aplicației funcționale:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    Înlocuiți `<URL>` cu URL-ul aplicației funcționale pe care l-ați obținut în ultimul pas al lecției anterioare, indicând adresa IP a mașinii locale pe care rulează aplicația funcțională.

1. Creați un fișier nou în folderul `src` numit `language_understanding.h`. Acesta va fi folosit pentru a defini o clasă care trimite vorbirea recunoscută către aplicația funcțională, pentru a o converti în secunde folosind LUIS.

1. Adăugați următoarele în partea de sus a acestui fișier:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    Acestea includ câteva fișiere antet necesare.

1. Definiți o clasă numită `LanguageUnderstanding`și declarați o instanță a acestei clase:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. Pentru a apela aplicația Functions, trebuie să declarați un client WiFi. Adăugați următoarele în secțiunea `private` a clasei:

    ```cpp
    WiFiClient _client;
    ```

1. În secțiunea `public` declarați o metodă numită `GetTimerDuration` pentru a apela aplicația Functions:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. În metoda `GetTimerDuration` adăugați următorul cod pentru a crea JSON-ul care va fi trimis aplicației Functions:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Acesta convertește textul transmis metodei `GetTimerDuration` în următorul JSON:

    ```json
    {
        "text" : "<text>"
    }
    ```

    unde `<text>` este textul transmis funcției.

1. Sub acesta, adăugați următorul cod pentru a apela aplicația Functions:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Acesta trimite o solicitare POST către aplicația Functions, transmițând corpul JSON și obținând codul de răspuns.

1. Adăugați următorul cod mai jos:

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

    Acest cod verifică codul de răspuns. Dacă este 200 (succes), atunci numărul de secunde al temporizatorului este preluat din corpul răspunsului. În caz contrar, se trimite o eroare la monitorul serial, iar numărul de secunde este setat la 0.

1. Adăugați următorul cod la sfârșitul acestei metode pentru a închide conexiunea HTTP și a returna numărul de secunde:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. În fișierul `main.cpp` includeți acest nou fișier antet:

    ```cpp
    #include "speech_to_text.h"
    ```

1. La sfârșitul funcției `processAudio` apelați metoda `GetTimerDuration` pentru a obține durata temporizatorului:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    Aceasta convertește textul din apelul către clasa `SpeechToText` în numărul de secunde al temporizatorului.

### Sarcină – setarea unui temporizator

Numărul de secunde poate fi folosit pentru a seta un temporizator.

1. Adăugați următoarea dependență de bibliotecă în fișierul `platformio.ini` pentru a adăuga o bibliotecă de setare a temporizatoarelor:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. Adăugați o directivă include pentru această bibliotecă în fișierul `main.cpp` :

    ```cpp
    #include <arduino-timer.h>
    ```

1. Deasupra funcției `processAudio` adăugați următorul cod:

    ```cpp
    auto timer = timer_create_default();
    ```

    Acest cod declară un temporizator numit `timer`.

1. Mai jos, adăugați următorul cod:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    Această `say` funcție va converti în cele din urmă textul în vorbire, dar deocamdată va scrie doar textul transmis în monitorul serial.

1. Sub funcția `say` adăugați următorul cod:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    Aceasta este o funcție callback care va fi apelată la expirarea temporizatorului. Primește un mesaj care va fi rostit la expirarea temporizatorului. Temporizatoarele se pot repeta, iar acest lucru poate fi controlat prin valoarea returnată de această funcție callback – aceasta returnează `false`, pentru a indica temporizatorului să nu ruleze din nou.

1. Adăugați următorul cod la sfârșitul funcției `processAudio` :

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    Acest cod verifică numărul total de secunde și, dacă acesta este 0, iese din apelul funcției, astfel încât să nu fie setate temporizatoare. Apoi convertește numărul total de secunde în minute și secunde.

1. Sub acest cod, adăugați următoarele pentru a crea un mesaj care anunță pornirea temporizatorului:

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

1. Sub acesta, adăugați un cod similar pentru a crea un mesaj care anunță expirarea temporizatorului:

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

1. După aceasta, redați mesajul de pornire a temporizatorului:

    ```cpp
    say(begin_message);
    ```

1. La sfârșitul acestei funcții, porniți temporizatorul:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    Aceasta declanșează temporizatorul. Temporizatorul este setat în milisecunde, așa că numărul total de secunde este înmulțit cu 1.000 pentru a-l converti în milisecunde. Funcția `timerExpired` este transmisă ca funcție callback, iar `end_message` este transmis ca argument pentru funcția callback. Această funcție callback acceptă doar `void *` argumente, așa că șirul este convertit în formatul corespunzător.

1. În cele din urmă, temporizatorul trebuie să *ticheze*, iar acest lucru se face în funcția `loop` . Adăugați următorul cod la sfârșitul funcției `loop` :

    ```cpp
    timer.tick();
    ```

1. Compilați acest cod, încărcați-l pe Wio Terminal și testați-l folosind monitorul serial. După ce vedeți `Ready` în monitorul serial, apăsați butonul C (cel din stânga, cel mai apropiat de întrerupătorul de alimentare), și vorbiți. Se vor captura 4 secunde de sunet, acesta va fi convertit în text, apoi trimis către aplicația Functions, iar un temporizator va fi setat. Asigurați-vă că aplicația Functions rulează local.

    Veți vedea când pornește temporizatorul și când se termină.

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

> 💁 Puteți găsi acest cod în folderul [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) .

😀 Programul pentru temporizator a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->