# Ohjaa yövaloasi Internetin kautta – Wio Terminal

Tässä oppitunnin osassa lähetät valotasotelemetriaa Wio Terminalista MQTT-välittäjälle.

## Asenna JSON Arduino -kirjastot

Suosittu tapa lähettää viestejä MQTT:n kautta on käyttää JSONia. JSONille on Arduino-kirjasto, joka helpottaa JSON-asiakirjojen lukemista ja kirjoittamista.

### Tehtävä

Asenna Arduino JSON -kirjasto.

1. Avaa yövaloprojekti VS Codessa.

1. Lisää seuraava lisäriviksi `lib_deps` luetteloon `platformio.ini` tiedostossa:

    ```ini
    bblanchon/ArduinoJson @ 6.17.3
    ```

    Tämä tuo käyttöön [ArduinoJson](https://arduinojson.org), JSON-kirjaston Arduinolle.

## Julkaise telemetria

Seuraava vaihe on luoda telemetriaa sisältävä JSON-asiakirja ja lähettää se MQTT-välittäjälle.

### Tehtävä – julkaise telemetria

Julkaise telemetria MQTT-välittäjälle.

1. Lisää seuraava koodi tiedoston `config.h` loppuun määrittääksesi MQTT-välittäjän telemetria-aiheen nimen:

    ```cpp
    const string CLIENT_TELEMETRY_TOPIC = ID + "/telemetry";
    ```

    Muuttuja `CLIENT_TELEMETRY_TOPIC` on aihe, johon laite julkaisee valotasot.

1. Avaa `main.cpp` tiedosto

1. Lisää seuraava `#include` direktiivi tiedoston alkuun:

    ```cpp
    #include <ArduinoJSON.h>
    ```

1. Lisää seuraava koodi `loop` funktioon, juuri ennen `delay`:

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

    Tämä koodi lukee valotason ja luo ArduinoJsonin avulla JSON-asiakirjan, joka sisältää tämän tason. Asiakirja sarjoitetaan merkkijonoksi ja MQTT-asiakasohjelma julkaisee sen telemetrian MQTT-aiheessa.

1. Lataa koodi Wio Terminaliisi ja tarkastele Serial Monitorissa MQTT-välittäjälle lähetettäviä valotasoja.

    ```output
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    Sending telemetry {"light":652}
    Sending telemetry {"light":612}
    Sending telemetry {"light":583}
    ```

> 💁 Löydät tämän koodin kansiosta [code-telemetry/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-telemetry/wio-terminal) .

😀 Olet onnistuneesti lähettänyt telemetriaa laitteestasi.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->