# Upravljajte nočno lučko prek interneta – Wio Terminal

Napravo IoT je treba sprogramirati za komunikacijo z *test.mosquitto.org* z uporabo MQTT za pošiljanje telemetrijskih vrednosti z odčitki svetlobnega senzorja in prejemanje ukazov za upravljanje LED-diode.

V tem delu lekcije boste svoj Wio Terminal povezali s posrednikom MQTT.

## Namestite knjižnici WiFi in MQTT za Arduino

Za komunikacijo s posrednikom MQTT morate namestiti nekaj knjižnic Arduino, ki omogočajo uporabo čipa WiFi v napravi Wio Terminal in komunikacijo prek MQTT. Pri razvoju za naprave Arduino lahko uporabite širok nabor knjižnic, ki vsebujejo odprtokodno kodo in omogočajo veliko različnih funkcij. Seeed objavlja knjižnice za Wio Terminal, ki omogočajo komunikacijo prek WiFi. Drugi razvijalci so objavili knjižnice za komunikacijo s posredniki MQTT, ki jih boste uporabljali s svojo napravo.

Te knjižnice so na voljo kot izvorna koda, ki jo je mogoče samodejno uvoziti v PlatformIO in prevesti za vašo napravo. Tako knjižnice Arduino delujejo na vseh napravah, ki podpirajo ogrodje Arduino, če ima naprava potrebno specifično strojno opremo za knjižnico. Nekatere knjižnice, kot so knjižnice Seeed WiFi, so namenjene določeni strojni opremi.

Knjižnice je mogoče namestiti globalno in jih po potrebi prevesti ali pa jih namestiti v določen projekt. V tej nalogi bodo knjižnice nameščene v projekt.

✅ Več o upravljanju knjižnic ter iskanju in nameščanju knjižnic lahko izveste v [dokumentaciji za knjižnice PlatformIO](https://docs.platformio.org/en/latest/librarymanager/index.html).

### Naloga – namestite knjižnici WiFi in MQTT za Arduino

Namestite knjižnici Arduino.

1. Odprite projekt nočne lučke v VS Code.

1. Na konec datoteke `platformio.ini` dodajte naslednje:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    S tem se uvozijo knjižnice Seeed WiFi. Skladnja `@ <number>` se nanaša na določeno številko različice knjižnice.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. V datoteko `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    dodajte naslednje. S tem se uvozi [PubSubClient](https://github.com/knolleary/pubsubclient), odjemalec MQTT za Arduino

## Povežite se z WiFi

Zdaj lahko napravo Wio Terminal povežete z WiFi.

### Naloga – povežite se z WiFi

Povežite napravo Wio Terminal z WiFi.

1. Ustvarite novo datoteko v mapi `src` z imenom `config.h`. To lahko storite tako, da izberete `src` mapo ali `main.cpp` datoteko v njej in v raziskovalcu kliknete gumb **New file** . Ta gumb se prikaže le, ko kazalec premaknete nad raziskovalec.

    ![Gumb za novo datoteko](../../../../../translated_images/sl/vscode-new-file-button.182702340fe6723c.webp)

1. V to datoteko dodajte naslednjo kodo, da določite konstante za poverilnice omrežja WiFi:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    Zamenjajte `<SSID>` z imenom SSID svojega omrežja WiFi. Zamenjajte `<PASSWORD>` z geslom za WiFi.

1. Odprite datoteko `main.cpp` .

1. Na vrh datoteke dodajte naslednje `#include` direktive:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    To vključi datoteke glave za knjižnice, ki ste jih dodali prej, ter datoteko glave s konfiguracijo. Te datoteke glave so potrebne, da PlatformIO vključi kodo iz knjižnic. Če teh datotek glave ne vključite izrecno, se nekaj kode ne bo prevedlo in prišlo bo do napak prevajalnika.

1. Pred funkcijo `setup` dodajte naslednjo kodo:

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

    Ta koda se izvaja v zanki, dokler naprava ni povezana z WiFi, in poskuša vzpostaviti povezavo z uporabo SSID-ja in gesla iz datoteke glave s konfiguracijo.

1. Na konec funkcije `setup` dodajte klic te funkcije, potem ko so nožice konfigurirane.

    ```cpp
    connectWiFi();
    ```

1. To kodo prenesite v napravo in preverite, ali povezava WiFi deluje. To bi morali videti v serijskem monitorju.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## Povežite se z MQTT

Ko je naprava Wio Terminal povezana z WiFi, se lahko poveže s posrednikom MQTT.

### Naloga – povežite se z MQTT

Povežite se s posrednikom MQTT.

1. Na konec datoteke `config.h` dodajte naslednjo kodo, da določite podatke za povezavo s posrednikom MQTT:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    Zamenjajte `<ID>` z enoličnim ID-jem, ki bo uporabljen kot ime odjemalca te naprave, pozneje pa tudi za teme, ki jih ta naprava objavlja in na katere se naroča. Posrednik *test.mosquitto.org* je javen in ga uporablja veliko ljudi, vključno z drugimi študenti, ki opravljajo to nalogo. Enolično ime odjemalca MQTT in enolična imena tem zagotavljajo, da vaša koda ne bo v sporu s kodo drugih. Ta ID boste potrebovali tudi pri poznejšem ustvarjanju kode strežnika v tej nalogi.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. Odprite datoteko `main.cpp` in dodajte naslednjo kodo pod funkcijo `connectWiFi` in nad funkcijo `setup` :

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    Ta koda z uporabo knjižnic WiFi za Wio Terminal ustvari odjemalca WiFi, ki ga nato uporabi za ustvarjanje odjemalca MQTT.

1. Pod to kodo dodajte naslednje:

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

    Ta funkcija preveri povezavo s posrednikom MQTT in jo znova vzpostavi, če povezava ni aktivna. Ves čas, ko povezava ni vzpostavljena, se izvaja v zanki in poskuša vzpostaviti povezavo z enoličnim imenom odjemalca, določenim v datoteki glave s konfiguracijo.

    If the connection fails, it retries after 5 seconds.

1. Pod funkcijo `reconnectMQTTClient` dodajte naslednjo kodo:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    Ta koda nastavi posrednika MQTT za odjemalca in funkcijo povratnega klica, ki se izvede ob prejemu sporočila. Nato poskuša vzpostaviti povezavo s posrednikom.

1. Pokličite funkcijo `createMQTTClient` v funkciji `setup` po vzpostavitvi povezave WiFi.

1. Celotno funkcijo `loop` zamenjajte z naslednjo:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    Ta koda najprej znova vzpostavi povezavo s posrednikom MQTT. Te povezave se lahko hitro prekinejo, zato jih je dobro redno preverjati in po potrebi znova vzpostaviti. Nato pokliče metodo `loop` na odjemalcu MQTT, da obdela sporočila, ki prispejo na naročeno temo. Ta aplikacija deluje v eni niti, zato sporočil ni mogoče prejemati v niti v ozadju; glavna nit mora zato nameniti čas obdelavi sporočil, ki čakajo prek omrežne povezave.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. Kodo prenesite v napravo Wio Terminal in v serijskem monitorju opazujte, kako se naprava povezuje z WiFi in MQTT.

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

> 💁 To kodo najdete v mapi [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) .

😀 Napravo ste uspešno povezali s posrednikom MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->