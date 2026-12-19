# Upravljajte noćnim svjetlom putem interneta – Wio Terminal

U ovom ćete dijelu lekcije slati telemetrijske podatke o razinama osvjetljenja sa svojeg Wio Terminala MQTT brokeru.

## Instalirajte Arduino JSON biblioteke

Popularan način slanja poruka putem MQTT-a jest korištenje JSON-a. Postoji Arduino biblioteka za JSON koja olakšava čitanje i zapisivanje JSON dokumenata.

### Zadatak

Instalirajte Arduino JSON biblioteku.

1. Otvorite projekt noćnog svjetla u VS Codeu.

1. Dodajte sljedeće kao dodatni redak na `lib_deps` popis u `platformio.ini` datoteci:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Ovo uvozi [ArduinoJson](https://arduinojson.org), biblioteku za JSON za Arduino.

## Objavite telemetrijske podatke

Sljedeći je korak izraditi JSON dokument s telemetrijskim podacima i poslati ga MQTT brokeru.

### Zadatak – objavljivanje telemetrijskih podataka

Objavite telemetrijske podatke MQTT brokeru.

1. Dodajte sljedeći kôd na kraj `config.h` datoteke da biste definirali naziv teme telemetrije za MQTT broker:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    Vrijednost `CLIENT_TELEMETRY_TOPIC` predstavlja temu na koju će uređaj objavljivati razine osvjetljenja.

1. Otvorite `main.cpp` datoteku

1. Dodajte sljedeću `#include` direktivu na vrh datoteke:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Dodajte sljedeći kôd unutar `loop` funkcije, neposredno prije `delay`:

    ```cpp
    int light = analogRead(WIO_LIGHT);

    DynamicJsonDocument doc(1024);
    doc["light"] = light;

    string telemetry;
    serializeJson(doc, telemetry);

    Serial.print("Sending telemetry ");
    Serial.println(telemetry.c_str());

    client.publish(CLIENT_TELEMETRY_TOPIC.c_str(), telemetry.c_str());
    ```

    Ovaj kôd očitava razinu osvjetljenja i pomoću biblioteke ArduinoJson izrađuje JSON dokument koji sadrži tu razinu. Zatim se dokument serijalizira u niz znakova i MQTT klijent ga objavljuje na MQTT temi telemetrije.

1. Prenesite kôd na Wio Terminal i pomoću serijskog monitora provjerite šalju li se razine osvjetljenja MQTT brokeru.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 Ovaj kôd možete pronaći u mapi [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) .

😀 Uspješno ste poslali telemetrijske podatke sa svojeg uređaja.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->