# Objavljanje temperature – navidezna strojna oprema IoT in Raspberry Pi

V tem delu lekcije boste prek MQTT objavili temperaturne vrednosti, ki jih zaznata Raspberry Pi ali navidezna naprava IoT, da jih boste lahko pozneje uporabili za izračun GDD.

## Objavljanje temperature

Ko odčitate temperaturo, jo lahko prek MQTT objavite v neki »strežniški« kodi, ki bo odčitane vrednosti shranila in jih pripravila za izračun GDD.

### Naloga – objavite temperaturo

Napravo programirajte tako, da bo objavljala temperaturne podatke.

1. Odprite `temperature-sensor` projekt aplikacije, če še ni odprt

1. Ponovite korake iz 4. lekcije za povezavo z MQTT in pošiljanje telemetrije. Uporabili boste isti javni posrednik Mosquitto.

    Koraki so:

    - Dodajte paket pip za MQTT
    - Dodajte kodo za povezavo s posrednikom MQTT
    - Dodajte kodo za objavljanje telemetrije

    > ⚠️ Po potrebi si oglejte [navodila za povezovanje z MQTT](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-mqtt.md) in [navodila za pošiljanje telemetrije](../../../1-getting-started/lessons/4-connect-internet/single-board-computer-telemetry.md) iz 4. lekcije.

1. Prepričajte se, da `client_name` odraža ime tega projekta:

    ```python
    client_name = id + 'temperature_sensor_client'
    ```

1. Namesto vrednosti svetlobe v telemetrijo pošljite temperaturno vrednost, odčitano s senzorja DHT, v lastnosti dokumenta JSON z imenom `temperature`:

    ```python
    _, temp = sensor.read()
    telemetry = json.dumps({'temperature' : temp})
    ```

1. Temperaturne vrednosti ni treba odčitavati pogosto – v kratkem času se ne bo veliko spremenila, zato nastavite `time.sleep` na 10 minut:

    ```cpp
    time.sleep(10 * 60);
    ```

    > 💁 Funkcija `sleep` sprejme čas v sekundah, zato je za lažje branje vrednost podana kot rezultat izračuna. V minuti je 60 s, zato 10 × (60 s v minuti) pomeni 10-minutni zamik.

1. Zaženite kodo tako, kot ste zagnali kodo iz prejšnjega dela naloge. Če uporabljate navidezno napravo IoT, se prepričajte, da se izvaja aplikacija CounterFit in da sta senzorja vlažnosti in temperature ustvarjena na pravilnih nožicah.

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py
    MQTT connected!
    Sending telemetry  {"temperature": 25}
    Sending telemetry  {"temperature": 25}
    ```

> 💁 To kodo najdete v mapi [code-publish-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/virtual-device) ali v mapi [code-publish-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/pi) mapi.

😀 Uspešno ste objavili temperaturo kot telemetrijo iz svoje naprave.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->