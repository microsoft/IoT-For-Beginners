# Ohjaa yövaloasi Internetin kautta – Wio Terminal

IoT-laitteen ohjelmakoodi on toteutettava niin, että se viestii palvelimen *test.mosquitto.org* kanssa MQTT:n avulla lähettäen telemetria-arvoja valoanturin lukemasta ja vastaanottaen komentoja LEDin ohjaamiseen.

Tässä oppitunnin osassa yhdistät Wio Terminalin MQTT-välittäjään.

## Asenna WiFi- ja MQTT-Arduino-kirjastot

Jotta voisit viestiä MQTT-välittäjän kanssa, sinun on asennettava Arduino-kirjastoja Wio Terminalin WiFi-sirun käyttöön ja MQTT-viestintään. Arduino-laitteille kehitettäessä voit hyödyntää laajaa valikoimaa kirjastoja, jotka sisältävät avoimen lähdekoodin koodia ja tarjoavat monenlaisia toimintoja. Seeed julkaisee Wio Terminalille kirjastoja, joiden avulla se voi viestiä WiFin kautta. Muut kehittäjät ovat julkaisseet kirjastoja MQTT-välittäjien kanssa viestimiseen, ja käytät niitä laitteessasi.

Nämä kirjastot ovat lähdekoodia, jonka voi tuoda automaattisesti PlatformIOhon ja kääntää laitteellesi. Näin Arduino-kirjastot toimivat kaikissa Arduino-kehystä tukevissa laitteissa, jos laitteessa on kirjaston mahdollisesti edellyttämä laitteisto. Jotkin kirjastot, kuten Seeedin WiFi-kirjastot, on tarkoitettu tietyille laitteille.

Kirjastot voidaan asentaa yleisesti ja kääntää tarvittaessa tai asentaa tiettyyn projektiin. Tässä tehtävässä kirjastot asennetaan projektiin.

✅ Voit lukea lisää kirjastojen hallinnasta sekä kirjastojen etsimisestä ja asentamisesta [PlatformIO-kirjastodokumentaatiosta](https://docs.platformio.org/en/latest/librarymanager/index.html).

### Tehtävä – asenna WiFi- ja MQTT-Arduino-kirjastot

Asenna Arduino-kirjastot.

1. Avaa yövaloprojekti VS Codessa.

1. Lisää seuraava `platformio.ini` tiedoston loppuun:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    Tämä tuo käyttöön Seeedin WiFi-kirjastot. Merkinnän `@ <number>` syntaksi viittaa kirjaston tiettyyn versionumeroon.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. Lisää seuraava `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    Tämä tuo käyttöön [PubSubClient](https://github.com/knolleary/pubsubclient), MQTT-asiakaskirjaston Arduinolle

## Yhdistä WiFiin

Wio Terminal voidaan nyt yhdistää WiFiin.

### Tehtävä – yhdistä WiFiin

Yhdistä Wio Terminal WiFiin.

1. Luo uusi tiedosto `src` kansioon nimellä `config.h`. Voit tehdä tämän valitsemalla `src` kansion tai `main.cpp` sen sisältämän tiedoston ja valitsemalla **Uusi tiedosto** -painikkeen resurssienhallinnasta. Painike tulee näkyviin vain, kun viet kohdistimen resurssienhallinnan päälle.

    ![Uuden tiedoston painike](../../../../../translated_images/fi/vscode-new-file-button.182702340fe6723c.webp)

1. Lisää tähän tiedostoon seuraava koodi, jolla määritetään WiFi-tunnistetietojen vakiot:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    Korvaa `<SSID>` WiFi-verkkosi SSID:llä. Korvaa `<PASSWORD>` WiFi-verkkosi salasanalla.

1. Avaa `main.cpp` tiedosto

1. Lisää seuraavat `#include` määrittelyt tiedoston alkuun:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    Tämä sisällyttää aiemmin lisäämiesi kirjastojen otsikkotiedostot sekä asetusten otsikkotiedoston. Nämä otsikkotiedostot kertovat PlatformIOlle, että kirjastojen koodi otetaan käyttöön. Jos näitä otsikkotiedostoja ei sisällytetä erikseen, osa koodista jää kääntämättä ja saat kääntäjän virheilmoituksia.

1. Lisää seuraava koodi `setup` funktion yläpuolelle:

    ```cpp
    void connectWiFi()
    {
        while (WiFi.status() != WL_CONNECTED)
        {
            Serial.println("Connecting to WiFi..");
            WiFi.begin(SSID, PASSWORD);
            delay(500);
        }
    
        Serial.println("Connected!");
    }
    ```

    Tämä koodi toistaa silmukkaa niin kauan kuin laite ei ole yhteydessä WiFiin ja yrittää muodostaa yhteyden käyttämällä asetusten otsikkotiedostossa määritettyä SSID:tä ja salasanaa.

1. Lisää tämän funktion kutsu `setup` funktion loppuun, nastojen määrityksen jälkeen.

    ```cpp
    connectWiFi();
    ```

1. Lataa tämä koodi laitteeseesi ja tarkista, että WiFi-yhteys toimii. Sinun pitäisi nähdä seuraava tuloste sarjamonitorissa.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## Yhdistä MQTT:hen

Kun Wio Terminal on yhdistetty WiFiin, se voi muodostaa yhteyden MQTT-välittäjään.

### Tehtävä – yhdistä MQTT:hen

Yhdistä MQTT-välittäjään.

1. Lisää seuraava koodi `config.h` tiedoston loppuun MQTT-välittäjän yhteystietojen määrittämiseksi:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    Korvaa `<ID>` yksilöllisellä tunnuksella, jota käytetään tämän laitteen asiakasohjelman nimenä sekä myöhemmin aiheissa, joita laite julkaisee ja tilaa. Välittäjä *test.mosquitto.org* on julkinen, ja sitä käyttää moni, myös muut tätä tehtävää suorittavat opiskelijat. Yksilöllinen MQTT-asiakasohjelman nimi ja yksilölliset aiheiden nimet varmistavat, ettei koodisi ole ristiriidassa muiden koodin kanssa. Tarvitset tätä tunnusta myös luodessasi palvelinkoodia myöhemmin tässä tehtävässä.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. Avaa `main.cpp` tiedosto ja lisää seuraava koodi `connectWiFi` funktion alapuolelle ja `setup` funktion yläpuolelle:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    Tämä koodi luo WiFi-asiakasohjelman Wio Terminalin WiFi-kirjastojen avulla ja käyttää sitä MQTT-asiakasohjelman luomiseen.

1. Lisää tämän koodin alapuolelle seuraava:

    ```cpp
    void reconnectMQTTClient()
    {
        while (!client.connected())
        {
            Serial.print("Attempting MQTT connection...");
    
            if (client.connect(CLIENT_NAME.c_str()))
            {
                Serial.println("connected");
            }
            else
            {
                Serial.print("Retying in 5 seconds - failed, rc=");
                Serial.println(client.state());
                
                delay(5000);
            }
        }
    }
    ```

    Tämä funktio tarkistaa yhteyden MQTT-välittäjään ja muodostaa yhteyden uudelleen, jos yhteyttä ei ole. Se toistaa toimintaansa niin kauan kuin yhteyttä ei ole ja yrittää muodostaa yhteyden käyttämällä asetusten otsikkotiedostossa määritettyä yksilöllistä asiakasohjelman nimeä.

    If the connection fails, it retries after 5 seconds.

1. Lisää seuraava koodi `reconnectMQTTClient` funktion alapuolelle:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    Tämä koodi määrittää asiakasohjelmalle MQTT-välittäjän ja asettaa samalla takaisinkutsun viestin vastaanottamista varten. Sen jälkeen se yrittää muodostaa yhteyden välittäjään.

1. Kutsu `createMQTTClient` funktiota `setup` funktiossa WiFi-yhteyden muodostamisen jälkeen.

1. Korvaa koko `loop` funktio seuraavalla:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    Tämä koodi aloittaa muodostamalla yhteyden uudelleen MQTT-välittäjään. Yhteydet voivat katketa helposti, joten niitä kannattaa tarkistaa säännöllisesti ja muodostaa yhteys uudelleen tarvittaessa. Sen jälkeen se kutsuu MQTT-asiakasohjelman `loop` menetelmää käsitelläkseen tilattuun aiheeseen saapuvat viestit. Tämä sovellus on yksisäikeinen, joten viestejä ei voi vastaanottaa taustasäikeessä. Siksi pääsäikeen aikaa on varattava verkkoyhteyden kautta odottavien viestien käsittelyyn.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. Lataa koodi Wio Terminaliin ja seuraa sarjamonitorista, kun laite muodostaa yhteyden WiFiin ja MQTT-välittäjään.

    ```output
    > Executing task: platformio device monitor <
    
    source /Users/jimbennett/GitHub/IoT-For-Beginners/1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal/nightlight/.venv/bin/activate
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    ```

> 💁 Löydät tämän koodin kansiosta [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) .

😀 Olet yhdistänyt laitteesi onnistuneesti MQTT-välittäjään.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->