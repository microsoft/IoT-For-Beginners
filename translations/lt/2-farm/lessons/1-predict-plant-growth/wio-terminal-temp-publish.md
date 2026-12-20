# Temperatūros publikavimas – Wio Terminal

Šioje pamokos dalyje publikuosite Wio Terminal aptiktas temperatūros reikšmes per MQTT, kad vėliau jas būtų galima naudoti GDD apskaičiuoti.

## Temperatūros publikavimas

Nuskaičius temperatūrą, ją galima publikuoti per MQTT tam tikram „serverio“ kodui, kuris nuskaitys reikšmes ir išsaugos jas, kad vėliau būtų galima panaudoti GDD apskaičiuoti. Mikrovaldikliai pagal numatytuosius nustatymus nenuskaito laiko iš interneto ir nestebi jo naudodami realaus laiko laikrodį – įrenginį reikia užprogramuoti, kad jis tai darytų, jei tik turi reikiamą aparatinę įrangą.

Kad ši pamoka būtų paprastesnė, laikas nebus siunčiamas kartu su jutiklio duomenimis. Vietoj to serverio kodas galės jį pridėti vėliau, kai gaus pranešimus.

### Užduotis

Užprogramuokite įrenginį, kad jis publikuotų temperatūros duomenis.

1. Atidarykite `temperature-sensor` Wio Terminal projektą

1. Pakartokite 4 pamokoje atliktus veiksmus, kad prisijungtumėte prie MQTT ir siųstumėte telemetrijos duomenis. Naudosite tą patį viešąjį Mosquitto tarpininką.

    Veiksmai:

    - Pridėkite Seeed WiFi ir MQTT bibliotekas į `.ini` failą
    - Pridėkite konfigūracijos failą ir kodą, skirtą prisijungti prie WiFi
    - Pridėkite kodą, skirtą prisijungti prie MQTT tarpininko
    - Pridėkite kodą telemetrijos duomenims publikuoti

    > ⚠️ Jei reikia, žr. [prisijungimo prie MQTT instrukcijas](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) ir [telemetrijos siuntimo instrukcijas](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) iš 4 pamokos.

1. Įsitikinkite, kad `CLIENT_NAME` faile `config.h` antraštės faile pateikti duomenys atitinka šį projektą:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. Telemetrijos duomenyse vietoj šviesos reikšmės siųskite DHT jutiklio nuskaitytą temperatūros reikšmę JSON dokumento savybėje, pavadintoje `temperature` pakeisdami `loop` funkciją faile `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. Temperatūros reikšmės nereikia nuskaityti dažnai – per trumpą laiką ji beveik nesikeis, todėl nustatykite `delay` funkcijoje `loop` 10 minučių intervalą:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 Funkcija `delay` priima laiką milisekundėmis, todėl, kad reikšmę būtų lengviau suprasti, ji perduodama kaip skaičiavimo rezultatas. Sekundę sudaro 1 000 ms, minutę – 60 s, taigi 10 x (60 s per minutę) x (1 000 ms per sekundę) sudaro 10 minučių delsą.

1. Įkelkite tai į Wio Terminal ir naudodami nuosekliojo prievado monitorių stebėkite, kaip temperatūra siunčiama MQTT tarpininkui.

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

> 💁 Šį kodą rasite [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) aplanke.

😀 Sėkmingai publikavote temperatūrą kaip telemetrijos duomenis iš savo įrenginio.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->