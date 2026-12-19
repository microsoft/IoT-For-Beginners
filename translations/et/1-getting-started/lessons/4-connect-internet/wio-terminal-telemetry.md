# Juhi oma öölampi Interneti kaudu – Wio Terminal

Selles õppetunni osas saadad Wio Terminalist valgusväärtustega telemeetriat MQTT-brokerile.

## Paigalda JSON-i Arduino teegid

Populaarne viis MQTT kaudu sõnumite saatmiseks on kasutada JSON-i. JSON-i jaoks on olemas Arduino teek, mis muudab JSON-dokumentide lugemise ja kirjutamise lihtsamaks.

### Ülesanne

Paigalda Arduino JSON-i teek.

1. Ava VS Code’is öölambi projekt.

1. Lisa järgmine täiendava reana `lib_deps` loendisse failis `platformio.ini` :

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    See impordib [ArduinoJson](https://arduinojson.org), Arduino JSON-i teegi.

## Avalda telemeetriat

Järgmine samm on luua telemeetriaga JSON-dokument ja saata see MQTT-brokerile.

### Ülesanne – telemeetria avaldamine

Avalda telemeetriat MQTT-brokerile.

1. Lisa järgmine kood faili `config.h` lõppu, et määratleda MQTT-brokeri telemeetriateema nimi:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    See `CLIENT_TELEMETRY_TOPIC` on teema, kuhu seade valgusväärtusi avaldab.

1. Ava `main.cpp` fail

1. Lisa järgmine `#include` direktiiv faili algusesse:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Lisa järgmine kood funktsiooni `loop` sisse, vahetult enne `delay`:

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

    See kood loeb valguse taseme ja loob ArduinoJsoni abil JSON-dokumendi, mis sisaldab seda taset. Seejärel serialiseeritakse dokument stringiks ja MQTT-klient avaldab selle telemeetria MQTT-teemal.

1. Laadi kood üles oma Wio Terminali ja kasuta Serial Monitori, et näha MQTT-brokerile saadetavaid valgusväärtusi.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 Selle koodi leiad [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) kaustast.

😀 Oled edukalt oma seadmest telemeetriat saatnud.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->