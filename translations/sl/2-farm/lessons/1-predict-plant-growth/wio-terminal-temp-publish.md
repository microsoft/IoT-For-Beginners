# Objava temperature – Wio Terminal

V tem delu lekcije boste prek MQTT objavili vrednosti temperature, ki jih zazna Wio Terminal, da jih boste lahko pozneje uporabili za izračun GDD.

## Objava temperature

Ko je temperatura odčitana, jo je mogoče objaviti prek MQTT v neki »strežniški« kodi, ki bo odčitane vrednosti prebrala in shranila, da bodo pripravljene za izračun GDD. Mikrokrmilniki privzeto ne odčitavajo časa iz interneta in ga ne spremljajo z uro realnega časa; napravo je treba za to ustrezno programirati, če ima potrebno strojno opremo.

Za poenostavitev te lekcije čas ne bo poslan skupaj s podatki tipala, ampak ga lahko strežniška koda doda pozneje, ko prejme sporočila.

### Naloga

Programirajte napravo, da bo objavljala podatke o temperaturi.

1. Odprite `temperature-sensor` projekt Wio Terminal

1. Ponovite korake iz 4. lekcije za povezavo z MQTT in pošiljanje telemetrije. Uporabili boste isti javni posrednik Mosquitto.

    Koraki so naslednji:

    - V datoteko dodajte knjižnici Seeed WiFi in MQTT `.ini` datoteko
    - Dodajte konfiguracijsko datoteko in kodo za povezavo z WiFi
    - Dodajte kodo za povezavo s posrednikom MQTT
    - Dodajte kodo za objavo telemetrije

    > ⚠️ Po potrebi si oglejte [navodila za povezavo z MQTT](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) in [navodila za pošiljanje telemetrije](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) iz 4. lekcije.

1. Prepričajte se, da `CLIENT_NAME` v `config.h` datoteki glave odraža ta projekt:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. Pri telemetriji namesto vrednosti svetlobe pošljite temperaturno vrednost, odčitano s tipala DHT, v lastnosti dokumenta JSON z imenom `temperature` tako, da spremenite `loop` funkcijo v `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. Vrednosti temperature ni treba odčitavati pogosto – v kratkem času se ne bo veliko spremenila, zato nastavite `delay` v `loop` funkciji na 10 minut:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 Funkcija `delay` sprejme čas v milisekundah, zato je zaradi lažje berljivosti vrednost podana kot rezultat izračuna. V sekundi je 1.000 ms, v minuti 60 s, zato 10 × (60 s v minuti) × (1.000 ms v sekundi) pomeni 10-minutni zamik.

1. Naložite to v svoj Wio Terminal in v serijskem monitorju preverite, ali se temperatura pošilja posredniku MQTT.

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

> 💁 To kodo najdete v mapi [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) .

😀 Uspešno ste objavili temperaturo kot telemetrijo iz svoje naprave.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->