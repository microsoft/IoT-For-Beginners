# Ustawianie minutnika — Wio Terminal

W tej części lekcji wywołasz swój kod bezserwerowy, aby rozpoznać wypowiedź, a następnie na podstawie uzyskanych wyników ustawisz minutnik na urządzeniu Wio Terminal.

## Ustawianie minutnika

Tekst otrzymany z wywołania zamiany mowy na tekst trzeba wysłać do kodu bezserwerowego, aby został przetworzony przez LUIS. W odpowiedzi otrzymamy liczbę sekund, którą można wykorzystać do ustawienia minutnika.

Mikrokontrolery nie obsługują natywnie wielu wątków w Arduino, więc nie ma standardowych klas minutników, jakie można znaleźć podczas programowania w Pythonie lub innych językach wysokiego poziomu. Zamiast tego możesz użyć bibliotek minutników, które mierzą upływający czas za pomocą funkcji `loop` i wywołują funkcje po upływie określonego czasu.

### Zadanie — wysłanie tekstu do funkcji bezserwerowej

1. Otwórz `smart-timer` projekt w VS Code, jeśli nie jest już otwarty.

1. Otwórz plik `config.h` nagłówkowy i dodaj adres URL aplikacji funkcji:

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    Zastąp `<URL>` adresem URL aplikacji funkcji uzyskanym w poprzednim kroku poprzedniej lekcji, wskazującym adres IP komputera lokalnego, na którym działa aplikacja funkcji.

1. Utwórz nowy plik w folderze `src` o nazwie `language_understanding.h`. Posłuży on do zdefiniowania klasy, która wyśle rozpoznaną mowę do aplikacji funkcji, aby za pomocą LUIS przekształcić ją w liczbę sekund.

1. Dodaj na początku tego pliku następujący kod:

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    Dołącza on wymagane pliki nagłówkowe.

1. Zdefiniuj klasę o nazwie `LanguageUnderstanding`i zadeklaruj jej instancję:

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. Aby wywołać aplikację funkcji, musisz zadeklarować klienta Wi-Fi. Dodaj poniższy kod do sekcji `private` tej klasy:

    ```cpp
    WiFiClient _client;
    ```

1. W sekcji `public` zadeklaruj metodę o nazwie `GetTimerDuration` służącą do wywołania aplikacji funkcji:

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. W metodzie `GetTimerDuration` dodaj poniższy kod, aby utworzyć obiekt JSON do wysłania do aplikacji funkcji:

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Kod ten przekształca tekst przekazany do metody `GetTimerDuration` w następujący obiekt JSON:

    ```json
    {
        "text" : "<text>"
    }
    ```

    gdzie `<text>` to tekst przekazany do funkcji.

1. Poniżej dodaj następujący kod, aby wywołać aplikację funkcji:

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Kod ten wysyła do aplikacji funkcji żądanie POST z treścią JSON i pobiera kod odpowiedzi.

1. Dodaj poniższy kod:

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

    Kod ten sprawdza kod odpowiedzi. Jeśli wynosi on 200 (— czyli oznacza powodzenie —)z treści odpowiedzi pobierana jest liczba sekund minutnika. W przeciwnym razie do monitora portu szeregowego wysyłany jest komunikat o błędzie, a liczba sekund jest ustawiana na 0.

1. Dodaj poniższy kod na końcu tej metody, aby zamknąć połączenie HTTP i zwrócić liczbę sekund:

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. W pliku `main.cpp` dołącz ten nowy plik nagłówkowy:

    ```cpp
    #include "speech_to_text.h"
    ```

1. Na końcu funkcji `processAudio` wywołaj metodę `GetTimerDuration` aby pobrać czas działania minutnika:

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    Kod ten przekształca tekst uzyskany z wywołania klasy `SpeechToText` w liczbę sekund działania minutnika.

### Zadanie — ustawienie minutnika

Liczbę sekund można wykorzystać do ustawienia minutnika.

1. Dodaj poniższą zależność biblioteki do pliku `platformio.ini` aby dodać bibliotekę do obsługi minutnika:

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. Dodaj dyrektywę include tej biblioteki do pliku `main.cpp` :

    ```cpp
    #include <arduino-timer.h>
    ```

1. Powyżej funkcji `processAudio` dodaj następujący kod:

    ```cpp
    auto timer = timer_create_default();
    ```

    Kod ten deklaruje minutnik o nazwie `timer`.

1. Poniżej dodaj następujący kod:

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    Ta funkcja `say` ostatecznie będzie przekształcać tekst na mowę, ale na razie po prostu zapisuje przekazany tekst w monitorze portu szeregowego.

1. Poniżej funkcji `say` dodaj następujący kod:

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    Jest to funkcja wywołania zwrotnego, która zostanie wywołana po upływie czasu minutnika. Przekazywany jest jej komunikat informujący o zakończeniu odliczania. Minutniki mogą się powtarzać, a steruje tym wartość zwracana przez tę funkcję wywołania zwrotnego — zwraca ona `false`, aby poinformować minutnik, że nie ma uruchamiać się ponownie.

1. Dodaj poniższy kod na końcu funkcji `processAudio` :

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    Kod ten sprawdza łączną liczbę sekund i jeśli wynosi ona 0, kończy działanie funkcji, dzięki czemu nie zostanie ustawiony żaden minutnik. Następnie przekształca łączną liczbę sekund na minuty i sekundy.

1. Poniżej tego kodu dodaj poniższy fragment, aby utworzyć komunikat informujący o rozpoczęciu odliczania:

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

1. Poniżej dodaj podobny kod, aby utworzyć komunikat informujący o zakończeniu odliczania:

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

1. Następnie wyświetl komunikat o rozpoczęciu odliczania:

    ```cpp
    say(begin_message);
    ```

1. Na końcu tej funkcji uruchom minutnik:

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    Uruchamia to minutnik. Czas minutnika podaje się w milisekundach, dlatego łączną liczbę sekund mnoży się przez 1000, aby przeliczyć ją na milisekundy. Funkcja `timerExpired` jest przekazywana jako funkcja wywołania zwrotnego, a `end_message` jest przekazywany jako argument dla tej funkcji. Ta funkcja wywołania zwrotnego przyjmuje tylko `void *` argument, dlatego ciąg znaków jest odpowiednio konwertowany.

1. Na koniec minutnik musi *tykać*, — odbywa się to w funkcji `loop` . Dodaj poniższy kod na końcu funkcji `loop` :

    ```cpp
    timer.tick();
    ```

1. Skompiluj ten kod, wgraj go na urządzenie Wio Terminal i przetestuj za pomocą monitora portu szeregowego. Gdy zobaczysz `Ready` w monitorze portu szeregowego, naciśnij przycisk C (ten po lewej stronie, najbliżej przełącznika zasilania), i zacznij mówić. Zostaną zarejestrowane 4 sekundy dźwięku, który zostanie przekształcony na tekst, a następnie wysłany do aplikacji funkcji; uruchomiony zostanie minutnik. Upewnij się, że aplikacja funkcji działa lokalnie.

    Zobaczysz komunikat o rozpoczęciu, a następnie o zakończeniu odliczania.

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

> 💁 Ten kod znajdziesz w folderze [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) .

😀 Program minutnika działa poprawnie!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Zastrzeżenie**:
Niniejszy dokument został przetłumaczony za pomocą usługi tłumaczenia AI [Co-op Translator](https://github.com/Azure/co-op-translator). Choć dążymy do dokładności, prosimy pamiętać, że automatyczne tłumaczenia mogą zawierać błędy lub niedokładności. Oryginalny dokument w jego języku źródłowym należy uznawać za autorytatywne źródło. W przypadku informacji krytycznych zalecane jest skorzystanie z profesjonalnego tłumaczenia wykonanego przez człowieka. Nie ponosimy odpowiedzialności za jakiekolwiek nieporozumienia lub błędne interpretacje wynikające z użycia tego tłumaczenia.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->