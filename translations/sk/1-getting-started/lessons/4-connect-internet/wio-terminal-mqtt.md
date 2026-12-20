# Ovládajte nočné svetlo cez internet – Wio Terminal

Zariadenie IoT musí byť naprogramované tak, aby komunikovalo s *test.mosquitto.org* pomocou MQTT na odosielanie telemetrických hodnôt zo snímača svetla a prijímanie príkazov na ovládanie LED.

V tejto časti lekcie pripojíte svoj Wio Terminal k brokeru MQTT.

## Inštalácia knižníc Arduino pre WiFi a MQTT

Na komunikáciu s brokerom MQTT je potrebné nainštalovať niekoľko knižníc Arduino, ktoré umožnia používať čip WiFi vo Wio Terminali a komunikovať pomocou MQTT. Pri vývoji pre zariadenia Arduino môžete používať širokú škálu knižníc obsahujúcich otvorený zdrojový kód, ktoré poskytujú množstvo funkcií. Spoločnosť Seeed publikuje knižnice pre Wio Terminal, ktoré mu umožňujú komunikovať cez WiFi. Iní vývojári publikovali knižnice na komunikáciu s brokermi MQTT, ktoré budete používať so svojím zariadením.

Tieto knižnice sa poskytujú ako zdrojový kód, ktorý možno automaticky importovať do PlatformIO a skompilovať pre vaše zariadenie. Knižnice Arduino tak budú fungovať na každom zariadení podporujúcom framework Arduino za predpokladu, že zariadenie má potrebný špecifický hardvér. Niektoré knižnice, napríklad knižnice WiFi od Seeed, sú určené pre konkrétny hardvér.

Knižnice možno nainštalovať globálne a podľa potreby ich kompilovať alebo ich nainštalovať do konkrétneho projektu. V tejto úlohe sa knižnice nainštalujú do projektu.

✅ Viac informácií o správe knižníc a o tom, ako knižnice vyhľadať a nainštalovať, nájdete v [dokumentácii ku knižniciam PlatformIO](https://docs.platformio.org/en/latest/librarymanager/index.html).

### Úloha – inštalácia knižníc Arduino pre WiFi a MQTT

Nainštalujte knižnice Arduino.

1. Otvorte projekt nočného svetla vo VS Code.

1. Na koniec súboru pridajte nasledujúci obsah `platformio.ini` :

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    Týmto sa importujú knižnice WiFi od Seeed. Zápis `@ <number>` označuje konkrétne číslo verzie knižnice.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. Do súboru pridajte nasledujúci obsah `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    Týmto sa importuje [PubSubClient](https://github.com/knolleary/pubsubclient), klient MQTT pre Arduino

## Pripojenie k WiFi

Teraz možno Wio Terminal pripojiť k WiFi.

### Úloha – pripojenie k WiFi

Pripojte Wio Terminal k WiFi.

1. Vytvorte nový súbor v priečinku `src` s názvom `config.h`. Urobíte to tak, že vyberiete `src` priečinok alebo `main.cpp` súbor v ňom a potom v prieskumníkovi vyberiete tlačidlo **Nový súbor** . Toto tlačidlo sa zobrazí, iba keď je kurzor nad prieskumníkom.

    ![Tlačidlo na vytvorenie nového súboru](../../../../../translated_images/sk/vscode-new-file-button.182702340fe6723c.webp)

1. Do tohto súboru pridajte nasledujúci kód, ktorý definuje konštanty pre vaše prihlasovacie údaje k WiFi:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    Nahraďte `<SSID>` názvom SSID vašej WiFi. Nahraďte `<PASSWORD>` heslom k vašej WiFi.

1. Otvorte súbor `main.cpp` .

1. Na začiatok súboru pridajte nasledujúce `#include` direktívy:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    Týmto sa zahrnú hlavičkové súbory knižníc, ktoré ste pridali predtým, ako aj hlavičkový súbor konfigurácie. Tieto hlavičkové súbory informujú PlatformIO, že má zahrnúť kód z knižníc. Ak tieto hlavičkové súbory výslovne nezahrniete, časť kódu sa neskompiluje a zobrazia sa chyby kompilátora.

1. Nad funkciu `setup` pridajte nasledujúci kód:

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

    Tento kód opakuje cyklus, kým zariadenie nie je pripojené k WiFi, a pokúša sa o pripojenie pomocou SSID a hesla z hlavičkového súboru konfigurácie.

1. Pridajte volanie tejto funkcie na koniec funkcie `setup` , po nakonfigurovaní pinov.

    ```cpp
    connectWiFi();
    ```

1. Nahrajte tento kód do zariadenia a skontrolujte, či pripojenie k WiFi funguje. V sériovom monitore by ste mali vidieť toto.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## Pripojenie k MQTT

Po pripojení Wio Terminalu k WiFi sa môže pripojiť k brokeru MQTT.

### Úloha – pripojenie k MQTT

Pripojte sa k brokeru MQTT.

1. Na koniec súboru pridajte nasledujúci kód, ktorý definuje podrobnosti pripojenia k brokeru MQTT `config.h` :

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    Nahraďte `<ID>` jedinečným ID, ktoré sa použije ako názov klienta tohto zariadenia a neskôr aj pre témy, ktoré toto zariadenie publikuje a odoberá. Broker *test.mosquitto.org* je verejný a používa ho veľa ľudí vrátane ďalších študentov, ktorí pracujú na tejto úlohe. Jedinečný názov klienta MQTT a názvy tém zaistia, že váš kód nebude kolidovať s kódom nikoho iného. Toto ID budete potrebovať aj pri vytváraní kódu servera neskôr v tejto úlohe.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. Otvorte súbor `main.cpp` a pridajte nasledujúci kód pod funkciu `connectWiFi` a nad funkciu `setup` :

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    Tento kód vytvorí klienta WiFi pomocou knižníc WiFi pre Wio Terminal a použije ho na vytvorenie klienta MQTT.

1. Pod tento kód pridajte nasledujúce:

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

    Táto funkcia testuje pripojenie k brokeru MQTT a v prípade odpojenia sa znova pripája. Kým nie je zariadenie pripojené, funkcia neustále opakuje cyklus a pokúša sa pripojiť pomocou jedinečného názvu klienta definovaného v hlavičkovom súbore konfigurácie.

    If the connection fails, it retries after 5 seconds.

1. Pod funkciu pridajte nasledujúci kód `reconnectMQTTClient` :

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    Tento kód nastaví klientovi brokera MQTT a zároveň nakonfiguruje spätné volanie, ktoré sa spustí pri prijatí správy. Potom sa pokúsi pripojiť k brokeru.

1. Zavolajte funkciu `createMQTTClient` vo funkcii `setup` po pripojení k WiFi.

1. Nahraďte celú funkciu `loop` nasledujúcim kódom:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    Tento kód najprv obnoví pripojenie k brokeru MQTT. Tieto pripojenia sa môžu ľahko prerušiť, preto sa oplatí ich pravidelne kontrolovať a v prípade potreby obnoviť. Potom zavolá `loop` metódu klienta MQTT, ktorá spracuje všetky prichádzajúce správy v odoberanej téme. Táto aplikácia je jednovláknová, takže správy nemožno prijímať vo vlákne na pozadí. Preto treba čas hlavného vlákna vyhradiť na spracovanie správ čakajúcich na sieťovom pripojení.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. Nahrajte kód do Wio Terminalu a pomocou sériového monitora sledujte, ako sa zariadenie pripája k WiFi a MQTT.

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

> 💁 Tento kód nájdete v priečinku [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) .

😀 Úspešne ste pripojili svoje zariadenie k brokeru MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->