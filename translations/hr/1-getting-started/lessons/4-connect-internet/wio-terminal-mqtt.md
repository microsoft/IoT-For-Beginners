# Upravljajte noćnim svjetlom putem interneta – Wio Terminal

IoT uređaj treba biti programiran za komunikaciju s *test.mosquitto.org* putem MQTT-a za slanje telemetrijskih vrijednosti s očitanjima senzora svjetla i primanje naredbi za upravljanje LED-icom.

U ovom dijelu lekcije povezat ćete Wio Terminal s MQTT brokerom.

## Instalirajte Arduino biblioteke za Wi-Fi i MQTT

Za komunikaciju s MQTT brokerom trebate instalirati neke Arduino biblioteke koje će koristiti Wi-Fi čip u uređaju Wio Terminal i omogućiti komunikaciju putem MQTT-a. Pri razvoju za Arduino uređaje možete koristiti brojne biblioteke koje sadrže otvoreni izvorni kod i omogućuju razne funkcionalnosti. Seeed objavljuje biblioteke za Wio Terminal koje mu omogućuju komunikaciju putem Wi-Fi mreže. Drugi su razvojni inženjeri objavili biblioteke za komunikaciju s MQTT brokerima, a vi ćete ih koristiti sa svojim uređajem.

Te su biblioteke dostupne u obliku izvornog koda koji se može automatski uvesti u PlatformIO i prevesti za vaš uređaj. Tako će Arduino biblioteke raditi na svakom uređaju koji podržava Arduino framework, pod uvjetom da uređaj ima potreban posebni hardver. Neke su biblioteke, poput Seeedovih Wi-Fi biblioteka, namijenjene određenom hardveru.

Biblioteke se mogu instalirati globalno i prevesti prema potrebi ili instalirati u određeni projekt. Za ovaj će se zadatak biblioteke instalirati u projekt.

✅ Više o upravljanju bibliotekama te pronalaženju i instaliranju biblioteka možete saznati u [dokumentaciji za biblioteke PlatformIO](https://docs.platformio.org/en/latest/librarymanager/index.html).

### Zadatak – instalirajte Arduino biblioteke za Wi-Fi i MQTT

Instalirajte Arduino biblioteke.

1. Otvorite projekt nightlight u VS Codeu.

1. Dodajte sljedeće na kraj `platformio.ini` datoteke:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    Ovo uvozi Seeedove Wi-Fi biblioteke. Sintaksa `@ <number>` upućuje na određeni broj verzije biblioteke.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. Dodajte sljedeće u `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    Ovo uvozi [PubSubClient](https://github.com/knolleary/pubsubclient), Arduino MQTT klijent

## Povežite se s Wi-Fi mrežom

Wio Terminal sada se može povezati s Wi-Fi mrežom.

### Zadatak – povežite se s Wi-Fi mrežom

Povežite Wio Terminal s Wi-Fi mrežom.

1. Stvorite novu datoteku u mapi `src` pod nazivom `config.h`. To možete učiniti tako da odaberete mapu `src` ili `main.cpp` datoteku unutar nje, a zatim odaberete gumb **Nova datoteka** u istraživaču. Taj se gumb prikazuje samo kada pokazivač postavite iznad istraživača.

    ![Gumb za novu datoteku](../../../../../translated_images/hr/vscode-new-file-button.182702340fe6723c.webp)

1. U ovu datoteku dodajte sljedeći kod da biste definirali konstante za vjerodajnice za Wi-Fi:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    Zamijenite `<SSID>` SSID-jem svoje Wi-Fi mreže. Zamijenite `<PASSWORD>` lozinkom za svoju Wi-Fi mrežu.

1. Otvorite datoteku `main.cpp` datoteku

1. Dodajte sljedeće `#include` direktive na početak datoteke:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    Time se uključuju datoteke zaglavlja za biblioteke koje ste ranije dodali, kao i datoteka zaglavlja s konfiguracijom. Te su datoteke zaglavlja potrebne da bi PlatformIO uključio kod iz biblioteka. Ako te datoteke zaglavlja ne uključite izričito, dio koda neće se prevesti pa će se pojaviti pogreške prevoditelja.

1. Dodajte sljedeći kod iznad `setup` funkcije:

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

    Ovaj kod ponavlja postupak dok uređaj nije povezan s Wi-Fi mrežom i pokušava uspostaviti vezu pomoću SSID-ja i lozinke iz datoteke zaglavlja s konfiguracijom.

1. Dodajte poziv ovoj funkciji na kraj `setup` funkcije, nakon konfiguriranja pinova.

    ```cpp
    connectWiFi();
    ```

1. Prenesite ovaj kod na uređaj da biste provjerili radi li Wi-Fi veza. To biste trebali vidjeti u serijskom monitoru.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## Povežite se s MQTT-om

Nakon što se Wio Terminal poveže s Wi-Fi mrežom, može se povezati s MQTT brokerom.

### Zadatak – povežite se s MQTT-om

Povežite se s MQTT brokerom.

1. Dodajte sljedeći kod na kraj `config.h` datoteke da biste definirali pojedinosti veze s MQTT brokerom:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    Zamijenite `<ID>` jedinstvenim ID-jem koji će se koristiti kao naziv klijenta ovog uređaja, a poslije i za teme koje uređaj objavljuje i na koje se pretplaćuje. Broker *test.mosquitto.org* javan je i njime se koristi mnogo ljudi, uključujući druge polaznike koji rade na ovom zadatku. Jedinstveni nazivi MQTT klijenta i tema osiguravaju da vaš kod neće biti u sukobu s kodom drugih korisnika. Taj će vam ID trebati i pri izradi koda poslužitelja kasnije u ovom zadatku.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. Otvorite datoteku `main.cpp` i dodajte sljedeći kod ispod funkcije `connectWiFi` i iznad funkcije `setup` :

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    Ovaj kod stvara Wi-Fi klijent pomoću Wi-Fi biblioteka za Wio Terminal, a zatim ga koristi za stvaranje MQTT klijenta.

1. Ispod ovog koda dodajte sljedeće:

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

    Ova funkcija provjerava vezu s MQTT brokerom i ponovno se povezuje ako veza nije uspostavljena. Ponavlja postupak dok nije povezana i pokušava se povezati pomoću jedinstvenog naziva klijenta definiranog u datoteci zaglavlja s konfiguracijom.

    If the connection fails, it retries after 5 seconds.

1. Dodajte sljedeći kod ispod funkcije `reconnectMQTTClient` :

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    Ovaj kod postavlja MQTT broker za klijenta i definira povratni poziv koji se poziva pri primitku poruke. Zatim pokušava uspostaviti vezu s brokerom.

1. Pozovite funkciju `createMQTTClient` u funkciji `setup` nakon povezivanja s Wi-Fi mrežom.

1. Zamijenite cijelu funkciju `loop` sljedećim:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    Ovaj kod najprije ponovno uspostavlja vezu s MQTT brokerom. Te se veze lako mogu prekinuti pa ih vrijedi redovito provjeravati i po potrebi ponovno uspostaviti. Zatim poziva metodu `loop` na MQTT klijentu za obradu poruka koje pristižu na pretplaćenu temu. Aplikacija je jednonitna, pa se poruke ne mogu primati u pozadinskoj niti. Zato je potrebno odvojiti vrijeme glavne niti za obradu poruka koje čekaju na mrežnoj vezi.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. Prenesite kod na Wio Terminal i pomoću serijskog monitora pratite povezivanje uređaja s Wi-Fi mrežom i MQTT-om.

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

> 💁 Ovaj kod možete pronaći u mapi [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) .

😀 Uspješno ste povezali uređaj s MQTT brokerom.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->