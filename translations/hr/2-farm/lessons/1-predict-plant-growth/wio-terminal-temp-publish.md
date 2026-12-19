# Objavite temperaturu – Wio Terminal

U ovom dijelu lekcije objavit ćete vrijednosti temperature koje je detektirao Wio Terminal putem MQTT-a kako bi se kasnije mogle koristiti za izračun GDD-a.

## Objavite temperaturu

Nakon što se temperatura očita, može se objaviti putem MQTT-a nekom kodu „poslužitelja” koji će očitati vrijednosti i pohraniti ih kako bi bile spremne za izračun GDD-a. Mikrokontroleri ne očitavaju vrijeme s interneta niti prate vrijeme pomoću sata stvarnog vremena odmah po isporuci; uređaj je potrebno programirati za to, pod uvjetom da ima potreban hardver.

Kako bi se pojednostavile stvari u ovoj lekciji, vrijeme se neće slati zajedno s podacima senzora. Umjesto toga, kod poslužitelja može ga dodati kasnije, kada primi poruke.

### Zadatak

Programirajte uređaj da objavljuje podatke o temperaturi.

1. Otvorite `temperature-sensor` projekt Wio Terminal

1. Ponovite korake koje ste poduzeli u lekciji 4 za povezivanje s MQTT-om i slanje telemetrije. Koristit ćete isti javni Mosquitto broker.

    Koraci su:

    - Dodajte biblioteke Seeed WiFi i MQTT u `.ini` datoteku
    - Dodajte konfiguracijsku datoteku i kod za povezivanje s Wi-Fi mrežom
    - Dodajte kod za povezivanje s MQTT brokerom
    - Dodajte kod za objavu telemetrije

    > ⚠️ Pogledajte [upute za povezivanje s MQTT-om](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) i [upute za slanje telemetrije](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) iz lekcije 4 ako je potrebno.

1. Provjerite je li `CLIENT_NAME` u `config.h` datoteci zaglavlja odgovara ovom projektu:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. Za telemetriju, umjesto vrijednosti osvjetljenja, pošaljite vrijednost temperature očitanu s DHT senzora u svojstvu JSON dokumenta nazvanom `temperature` tako da promijenite `loop` funkciju u `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. Vrijednost temperature nije potrebno očitavati često – neće se mnogo promijeniti u kratkom vremenu, stoga postavite `delay` u `loop` funkciju na 10 minuta:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 Funkcija `delay` prima vrijeme u milisekundama, pa se radi lakšeg čitanja vrijednost prosljeđuje kao rezultat izračuna. U sekundi je 1.000 ms, u minuti 60 s, dakle 10 × (60 s u minuti) × (1.000 ms u sekundi) daje odgodu od 10 minuta.

1. Prenesite ovo na svoj Wio Terminal i upotrijebite serijski monitor da biste vidjeli kako se temperatura šalje MQTT brokeru.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"temperature":25}
    Sending telemetry {"temperature":25}
    ```

> 💁 Ovaj kod možete pronaći u mapi [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) .

😀 Uspješno ste objavili temperaturu kao telemetriju sa svojeg uređaja.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->