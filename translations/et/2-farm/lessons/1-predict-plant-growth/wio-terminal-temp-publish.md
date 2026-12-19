# Temperatuuri avaldamine – Wio Terminal

Selles õppetunni osas avaldate Wio Terminali tuvastatud temperatuuriväärtused MQTT kaudu, et neid saaks hiljem GDD arvutamiseks kasutada.

## Temperatuuri avaldamine

Kui temperatuur on loetud, saab selle MQTT kaudu saata serverikoodile, mis loeb väärtused ja salvestab need GDD arvutamiseks. Mikrokontrollerid ei loe vaikimisi aega internetist ega jälgi seda reaalajakellaga. Seade tuleb selleks programmeerida, eeldusel et sellel on vajalik riistvara.

Asjade lihtsustamiseks selles õppetunnis ei saadeta aega koos anduriandmetega. Selle asemel saab serverikood selle hiljem sõnumite saabumisel lisada.

### Ülesanne

Programmeerige seade temperatuurandmeid avaldama.

1. Avage `temperature-sensor` Wio Terminali projekt

1. Korrake 4. õppetunnis tehtud samme MQTT-ga ühenduse loomiseks ja telemeetria saatmiseks. Kasutate sama avalikku Mosquitto vahendajat.

    Selleks tuleb teha järgmist:

    - Lisage Seeed WiFi ja MQTT teegid `.ini` faili
    - Lisage konfiguratsioonifail ja WiFi-ga ühenduse loomiseks vajalik kood
    - Lisage MQTT vahendajaga ühenduse loomiseks vajalik kood
    - Lisage telemeetria avaldamiseks vajalik kood

    > ⚠️ Vajaduse korral vaadake [MQTT-ga ühendamise juhiseid](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md) ja [telemeetria saatmise juhiseid](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-telemetry.md) 4. õppetunnist.

1. Veenduge, et `CLIENT_NAME` failis `config.h` olev päisefail kajastaks seda projekti:

    ```cpp
    const string CLIENT_NAME = ID + "temperature_sensor_client";
    ```

1. Telemeetria puhul saatke valgusväärtuse asemel DHT-andurilt loetud temperatuuriväärtus JSON-dokumendi atribuudina nimega `temperature` muutes funktsiooni `loop` failis `main.cpp`:

    ```cpp
    float temp_hum_val[2] = {0};
    dht.readTempAndHumidity(temp_hum_val);

    DynamicJsonDocument doc(1024);
    doc["temperature"] = temp_hum_val[1];
    ```

1. Temperatuuriväärtust pole vaja kuigi sageli lugeda – see ei muutu lühikese aja jooksul palju, seega määrake `delay` selle `loop` funktsioonis ajavahemikuks 10 minutit:

    ```cpp
    delay(10 * 60 * 1000);
    ```

    > 💁 `delay` funktsioon võtab aja millisekundites, seega esitatakse väärtus hõlpsamaks lugemiseks arvutuse tulemusena. Ühes sekundis on 1000 ms ja ühes minutis 60 s, seega 10 × (60 sekundit minutis) × (1000 millisekundit sekundis) annab viivituseks 10 minutit.

1. Laadige see Wio Terminali üles ja vaadake jadamonitorist, kuidas temperatuur MQTT vahendajale saadetakse.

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

> 💁 Selle koodi leiate kaustast [code-publish-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-publish-temperature/wio-terminal) .

😀 Olete edukalt avaldanud oma seadmest temperatuuri telemeetriana.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->