# Impostare un timer - Wio Terminal

In questa parte della lezione chiamerai il tuo codice serverless per interpretare il parlato e impostare un timer sul tuo Wio Terminal in base ai risultati.

## Impostare un timer

Il testo restituito dalla chiamata di conversione da voce a testo deve essere inviato al tuo codice serverless per essere elaborato da LUIS, che restituirà il numero di secondi del timer. Questo numero di secondi può essere usato per impostare un timer.

In Arduino i microcontrollori non supportano nativamente più thread, quindi non esistono classi timer standard come quelle che potresti trovare programmando in Python o in altri linguaggi di livello superiore. Puoi invece usare librerie per timer che funzionano misurando il tempo trascorso nella `loop` funzione e chiamando altre funzioni allo scadere del tempo.

### Attività - inviare il testo alla funzione serverless

1. Apri il progetto `smart-timer` in VS Code, se non è già aperto.

1. Apri il file di intestazione `config.h` e aggiungi l'URL della tua app per funzioni:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    Sostituisci `<URL>` con l'URL della tua app per funzioni ottenuto nell'ultimo passaggio della lezione precedente, che punta all'indirizzo IP della macchina locale su cui è in esecuzione l'app per funzioni.

1. Crea un nuovo file nella cartella `src` chiamato `language_understanding.h`. Verrà usato per definire una classe che invia il parlato riconosciuto alla tua app per funzioni, affinché LUIS lo converta in secondi.

1. Aggiungi quanto segue all'inizio di questo file:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    Queste righe includono alcuni file di intestazione necessari.

1. Definisci una classe chiamata `LanguageUnderstanding`e dichiara un'istanza di questa classe:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. Per chiamare l'app per funzioni, devi dichiarare un client WiFi. Aggiungi quanto segue alla `private` sezione della classe:

    ```cpp
    WiFiClient _client;
    ```

1. Nella `public` sezione, dichiara un metodo chiamato `GetTimerDuration` per chiamare l'app per funzioni:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. Nel `GetTimerDuration` metodo, aggiungi il seguente codice per creare il JSON da inviare all'app per funzioni:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Questo converte il testo passato al metodo `GetTimerDuration` nel seguente JSON:

    ```json
    {
        "text" : "<text>"
    }
    ```

    dove `<text>` è il testo passato alla funzione.

1. Sotto questo codice, aggiungi quanto segue per effettuare la chiamata all'app per funzioni:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    In questo modo viene effettuata una richiesta POST all'app per funzioni, passando il corpo JSON e ricevendo il codice di risposta.

1. Aggiungi il seguente codice sotto questo:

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

    Questo codice controlla il codice di risposta. Se è 200 ((successo)), il numero di secondi del timer viene recuperato dal corpo della risposta. Altrimenti, viene inviato un errore al monitor seriale e il numero di secondi viene impostato su 0.

1. Aggiungi il seguente codice alla fine di questo metodo per chiudere la connessione HTTP e restituire il numero di secondi:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. Nel file `main.cpp` includi questa nuova intestazione:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Alla fine della funzione `processAudio` chiama il metodo `GetTimerDuration` per ottenere la durata del timer:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    In questo modo il testo ottenuto dalla chiamata alla classe `SpeechToText` viene convertito nel numero di secondi del timer.

### Attività - impostare un timer

Il numero di secondi può essere usato per impostare un timer.

1. Aggiungi la seguente dipendenza della libreria al file `platformio.ini` per aggiungere una libreria che consenta di impostare un timer:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. Aggiungi una direttiva include per questa libreria al file `main.cpp` :

    ```cpp
    #include <arduino-timer.h>
    ```

1. Sopra la funzione `processAudio` aggiungi il seguente codice:

    ```cpp
    auto timer = timer_create_default();
    ```

    Questo codice dichiara un timer chiamato `timer`.

1. Sotto questo codice, aggiungi quanto segue:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    Questa funzione `say` in futuro convertirà il testo in parlato, ma per ora scriverà semplicemente il testo ricevuto sul monitor seriale.

1. Sotto la funzione `say` aggiungi il seguente codice:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    Questa è una funzione di callback che viene chiamata allo scadere di un timer. Le viene passato un messaggio da pronunciare quando il timer scade. I timer possono ripetersi e questo comportamento può essere controllato dal valore restituito da questa callback: restituisce `false`, per indicare al timer di non ripartire.

1. Aggiungi il seguente codice alla fine della funzione `processAudio` :

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    Questo codice controlla il numero totale di secondi e, se è 0, esce dalla chiamata alla funzione, in modo da non impostare alcun timer. Poi converte il numero totale di secondi in minuti e secondi.

1. Sotto questo codice, aggiungi quanto segue per creare un messaggio che indichi l'avvio del timer:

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

1. Sotto questo, aggiungi del codice analogo per creare un messaggio che indichi la scadenza del timer:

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

1. Dopo questo, pronuncia il messaggio di avvio del timer:

    ```cpp
    say(begin_message);
    ```

1. Alla fine di questa funzione, avvia il timer:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    In questo modo si attiva il timer. Il timer viene impostato in millisecondi, quindi il numero totale di secondi viene moltiplicato per 1.000 per convertirlo in millisecondi. La funzione `timerExpired` viene passata come callback e `end_message` viene passato come argomento da fornire alla callback. Questa callback accetta un solo `void *` argomento, quindi la stringa viene convertita nel formato appropriato.

1. Infine, il timer deve *scattare*, e questo avviene nella funzione `loop` . Aggiungi il seguente codice alla fine della funzione `loop` :

    ```cpp
    timer.tick();
    ```

1. Compila questo codice, caricalo sul tuo Wio Terminal e provalo tramite il monitor seriale. Quando vedi `Ready` nel monitor seriale, premi il pulsante C (quello a sinistra, più vicino all'interruttore di alimentazione), e parla. Verranno acquisiti 4 secondi di audio, convertiti in testo e poi inviati all'app per funzioni; verrà quindi impostato un timer. Assicurati che l'app per funzioni sia in esecuzione localmente.

    Vedrai quando il timer si avvia e quando scade.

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

> 💁 Puoi trovare questo codice nella cartella [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) .

😀 Il programma del timer ha funzionato correttamente!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->