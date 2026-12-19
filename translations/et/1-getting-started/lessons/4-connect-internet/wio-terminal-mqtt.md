# Juhi oma öölampi Interneti kaudu – Wio Terminal

IoT-seade tuleb programmeerida suhtlema *test.mosquitto.org* kasutades MQTT-d telemeetria väärtuste saatmiseks koos valgusanduri näiduga ning käskude vastuvõtmiseks LED-i juhtimiseks.

Selles õppetunni osas ühendad Wio Terminali MQTT brokeriga.

## WiFi ja MQTT Arduino teekide installimine

MQTT brokeriga suhtlemiseks tuleb installida mõned Arduino teegid, mille abil saab kasutada Wio Terminali WiFi-kiipi ja suhelda MQTT-ga. Arduino seadmete arendamisel saad kasutada mitmesuguseid teeke, mis sisaldavad avatud lähtekoodiga koodi ja pakuvad väga laia valikut võimalusi. Seeed avaldab Wio Terminali jaoks teeke, mis võimaldavad sel WiFi kaudu suhelda. Teised arendajad on avaldanud teeke MQTT brokeritega suhtlemiseks ning neid kasutad ka oma seadmes.

Need teegid on lähtekoodina, mida saab automaatselt PlatformIO-sse importida ja seadme jaoks kompileerida. Nii töötavad Arduino teegid kõigis Arduino raamistikku toetavates seadmetes, eeldusel et seadmel on olemas teegi jaoks vajalik riistvara. Mõned teegid, näiteks Seeedi WiFi teegid, on mõeldud kindlale riistvarale.

Teeke saab installida globaalselt ja vajaduse korral kompileerida või lisada konkreetsesse projekti. Selle ülesande jaoks installitakse teegid projekti.

✅ Lisateavet teekide haldamise ning teekide otsimise ja installimise kohta leiad [PlatformIO teekide dokumentatsioonist](https://docs.platformio.org/en/latest/librarymanager/index.html).

### Ülesanne – installi WiFi ja MQTT Arduino teegid

Installi Arduino teegid.

1. Ava VS Code'is öölambi projekt.

1. Lisa järgmine tekst faili `platformio.ini` lõppu:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    See impordib Seeed WiFi teegid. Süntaks `@ <number>` viitab teegi kindlale versiooninumbrile.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. Lisa järgmine tekst faili `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    See impordib [PubSubClient](https://github.com/knolleary/pubsubclient), Arduino MQTT-kliendi

## WiFi-ühenduse loomine

Nüüd saab Wio Terminali WiFi-võrku ühendada.

### Ülesanne – loo WiFi-ühendus

Ühenda Wio Terminal WiFi-võrku.

1. Loo uus fail kausta `src` ja pane sellele nimeks `config.h`. Selleks vali `src` kaust või selles olev `main.cpp` fail ning vali Exploreri kaudu nupp **New file** . See nupp ilmub ainult siis, kui kursor on Exploreri kohal.

    ![Uue faili nupp](../../../../../translated_images/et/vscode-new-file-button.182702340fe6723c.webp)

1. Lisa sellesse faili järgmine kood, et määrata WiFi-ühenduse andmed:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    Asenda `<SSID>` oma WiFi võrgu SSID-ga. Asenda `<PASSWORD>` oma WiFi parooliga.

1. Ava fail `main.cpp` fail

1. Lisa järgmised `#include` direktiivid faili algusesse:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    See lisab päisefailid teekide jaoks, mille varem lisasid, ning konfiguratsiooni päisefaili. Need päisefailid annavad PlatformIO-le teada, et teekide kood tuleb kaasata. Kui neid päisefaile selgesõnaliselt ei kaasata, ei kompileerita osa koodist ning tekivad kompilaatori vead.

1. Lisa järgmine kood funktsiooni `setup` ette:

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

    See kood kordab tegevust seni, kuni seade pole WiFi-ga ühendatud, ja proovib luua ühenduse konfiguratsiooni päisefailis määratud SSID ja parooliga.

1. Lisa selle funktsiooni väljakutse funktsiooni `setup` lõppu, pärast kontaktide seadistamist.

    ```cpp
    connectWiFi();
    ```

1. Laadi see kood oma seadmesse, et kontrollida, kas WiFi-ühendus töötab. Jadamonitoril peaks olema näha järgmine.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## MQTT-ga ühenduse loomine

Kui Wio Terminal on WiFi-ga ühendatud, saab selle ühendada MQTT brokeriga.

### Ülesanne – loo MQTT-ühendus

Loo ühendus MQTT brokeriga.

1. Lisa järgmine kood faili `config.h` lõppu, et määrata MQTT brokeriga ühenduse andmed:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    Asenda `<ID>` unikaalse ID-ga, mida kasutatakse selle seadmekliendi nimena ning hiljem ka teemade nimedes, mida seade avaldab ja mille tellib. Broker *test.mosquitto.org* on avalik ja seda kasutavad paljud inimesed, sealhulgas teised, kes seda ülesannet lahendavad. Unikaalne MQTT-kliendi nimi ja teemade nimed tagavad, et sinu kood ei lähe kellegi teise omaga konflikti. Seda ID-d läheb vaja ka serverikoodi loomisel selle ülesande hilisemas osas.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. Ava fail `main.cpp` ja lisa järgmine kood funktsiooni `connectWiFi` järele ja funktsiooni `setup` ette:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    See kood loob Wio Terminali WiFi teekide abil WiFi-kliendi ning kasutab seda MQTT-kliendi loomiseks.

1. Lisa selle koodi järele järgmine:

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

    See funktsioon kontrollib ühendust MQTT brokeriga ja loob ühenduse uuesti, kui see on katkenud. Funktsioon kordab tegevust seni, kuni ühendus pole loodud, ning proovib ühendust luua konfiguratsiooni päisefailis määratud unikaalse kliendinime abil.

    If the connection fails, it retries after 5 seconds.

1. Lisa järgmine kood funktsiooni `reconnectMQTTClient` järele:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    See kood määrab kliendi jaoks MQTT brokeri ja seadistab ka sõnumi saabumisel käivitatava tagasihelistamisfunktsiooni. Seejärel proovib see brokeriga ühenduse luua.

1. Kutsu funktsioon `createMQTTClient` funktsioonis `setup` pärast WiFi-ühenduse loomist.

1. Asenda kogu funktsioon `loop` järgmisega:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    See kood alustab MQTT brokeriga ühenduse taastamisest. Need ühendused võivad kergesti katkeda, seega tasub ühendust regulaarselt kontrollida ja vajaduse korral see uuesti luua. Seejärel kutsub see MQTT-kliendi `loop` meetodit, et töödelda kõiki tellitud teemal saabuvaid sõnumeid. See rakendus kasutab üht lõime, seega ei saa sõnumeid taustal vastu võtta; järelikult tuleb põhiliinis eraldada aega võrgus ootavate sõnumite töötlemiseks.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. Laadi kood oma Wio Terminali üles ja vaata jadamonitorist, kuidas seade loob ühenduse WiFi ja MQTT-ga.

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

> 💁 Selle koodi leiad järgmisest [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) kaustast.

😀 Oled oma seadme edukalt MQTT brokeriga ühendanud.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->