# Valdykite naktinę lemputę internetu – Wio Terminal

IoT įrenginio kodas turi būti parengtas taip, kad jis galėtų bendrauti su *test.mosquitto.org* naudodamas MQTT telemetrijos reikšmėms su šviesos jutiklio rodmenimis siųsti ir komandoms LED valdyti gauti.

Šioje pamokos dalyje prijungsite Wio Terminal prie MQTT brokerio.

## Įdiekite „WiFi“ ir MQTT „Arduino“ bibliotekas

Norėdami bendrauti su MQTT brokeriu, turite įdiegti „Arduino“ bibliotekas, skirtas naudoti Wio Terminal „WiFi“ lustą ir palaikyti MQTT ryšį. Kuriant programas „Arduino“ įrenginiams, galima naudoti daugybę bibliotekų, kuriose yra atvirojo kodo ir įgyvendinamos įvairios funkcijos. „Seeed“ publikuoja Wio Terminal bibliotekas, leidžiančias jam bendrauti per „WiFi“. Kiti kūrėjai yra publikavę bibliotekų, skirtų bendrauti su MQTT brokeriais; šiame darbe jas naudosite savo įrenginyje.

Šios bibliotekos pateikiamos kaip pradinis kodas, kurį galima automatiškai importuoti į PlatformIO ir sukompiliuoti jūsų įrenginiui. Taip „Arduino“ bibliotekos veiks bet kuriame „Arduino“ sistemą palaikančiame įrenginyje, jei jame yra konkrečiai bibliotekai reikalinga aparatinė įranga. Kai kurios bibliotekos, pavyzdžiui, „Seeed WiFi“ bibliotekos, yra skirtos konkrečiai aparatinei įrangai.

Bibliotekas galima įdiegti visuotinai ir prireikus kompiliuoti arba įdiegti konkrečiame projekte. Šiam darbui bibliotekos bus įdiegtos į projektą.

✅ Daugiau apie bibliotekų tvarkymą, paiešką ir diegimą sužinosite [PlatformIO bibliotekų dokumentacijoje](https://docs.platformio.org/en/latest/librarymanager/index.html).

### Užduotis – įdiekite „WiFi“ ir MQTT „Arduino“ bibliotekas

Įdiekite „Arduino“ bibliotekas.

1. Atidarykite naktinės lemputės projektą VS Code.

1. Failo pabaigoje pridėkite šį tekstą `platformio.ini` failą:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    Taip importuojamos „Seeed WiFi“ bibliotekos. Ši `@ <number>` sintaksė nurodo konkrečios bibliotekos versijos numerį.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. Pridėkite toliau pateiktą tekstą į `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    Taip importuojamas [PubSubClient](https://github.com/knolleary/pubsubclient)– „Arduino“ MQTT klientas

## Prisijunkite prie „WiFi“

Dabar Wio Terminal galima prijungti prie „WiFi“.

### Užduotis – prisijunkite prie „WiFi“

Prijunkite Wio Terminal prie „WiFi“.

1. Sukurkite naują failą aplanke `src` pavadinimu `config.h`. Tai galite padaryti pasirinkę `src` aplanką arba jame esantį `main.cpp` failą ir pasirinkę **Naujas failas** mygtuką naršyklėje. Šis mygtukas rodomas tik užvedus žymeklį ant naršyklės.

    ![Naujo failo mygtukas](../../../../../translated_images/lt/vscode-new-file-button.182702340fe6723c.webp)

1. Į šį failą įtraukite toliau pateiktą kodą, kad apibrėžtumėte „WiFi“ prisijungimo duomenų konstantas:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    Pakeiskite `<SSID>` savo „WiFi“ tinklo SSID. Pakeiskite `<PASSWORD>` savo „WiFi“ slaptažodžiu.

1. Atidarykite `main.cpp` failą

1. Failo viršuje pridėkite šias `#include` direktyvas:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    Taip įtraukiami anksčiau pridėtų bibliotekų antraščių failai ir konfigūracijos antraštės failas. Šie antraščių failai reikalingi tam, kad PlatformIO įtrauktų bibliotekų kodą. Jei šių antraščių failų aiškiai neįtrauksite, dalis kodo nebus sukompiliuota ir gausite kompiliatoriaus klaidų.

1. Virš funkcijos `setup` pridėkite toliau pateiktą kodą:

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

    Šis kodas kartojamas tol, kol įrenginys neprisijungęs prie „WiFi“, ir bando prisijungti naudodamas konfigūracijos antraštės faile nurodytą SSID bei slaptažodį.

1. Šios funkcijos iškvietimą pridėkite funkcijos `setup` pabaigoje, sukonfigūravę kontaktus.

    ```cpp
    connectWiFi();
    ```

1. Įkelkite šį kodą į įrenginį ir patikrinkite, ar veikia „WiFi“ ryšys. Tai turėtumėte matyti nuosekliojo ryšio monitoriuje.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## Prisijunkite prie MQTT

Kai Wio Terminal bus prijungtas prie „WiFi“, jis galės prisijungti prie MQTT brokerio.

### Užduotis – prisijunkite prie MQTT

Prisijunkite prie MQTT brokerio.

1. Failo `config.h` pabaigoje pridėkite šį kodą, kad apibrėžtumėte MQTT brokerio ryšio duomenis:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    Pakeiskite `<ID>` unikaliu ID, kuris bus naudojamas kaip šio įrenginio kliento pavadinimas, o vėliau – šio įrenginio skelbiamų ir prenumeruojamų temų pavadinimuose. Brokeris *test.mosquitto.org* yra viešas ir juo naudojasi daug žmonių, įskaitant kitus šią užduotį atliekančius mokinius. Unikalus MQTT kliento pavadinimas ir temų pavadinimai užtikrins, kad jūsų kodas nesikirs su kitų naudotojų kodu. Šio ID taip pat prireiks kuriant serverio kodą vėliau šiame darbe.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. Atidarykite `main.cpp` failą ir pridėkite toliau pateiktą kodą po funkcijos `connectWiFi` ir prieš funkciją `setup` :

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    Šis kodas sukuria „WiFi“ klientą naudodamas Wio Terminal „WiFi“ bibliotekas, o tada sukuria MQTT klientą.

1. Po šiuo kodu pridėkite:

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

    Ši funkcija patikrina ryšį su MQTT brokeriu ir, jei ryšio nėra, bando prisijungti iš naujo. Kol ryšys neužmegztas, ji nuolat kartojama ir bando prisijungti naudodama konfigūracijos antraštės faile apibrėžtą unikalų kliento pavadinimą.

    If the connection fails, it retries after 5 seconds.

1. Po funkcija `reconnectMQTTClient` pridėkite šį kodą:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    Šis kodas nustato klientui MQTT brokerį ir priskiria iškvietimo funkciją, kuri bus naudojama gavus pranešimą. Tada bandoma prisijungti prie brokerio.

1. Iškvieskite funkciją `createMQTTClient` funkcijoje `setup` prisijungus prie „WiFi“.

1. Pakeiskite visą funkciją `loop` toliau pateiktu kodu:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    Šis kodas pirmiausia vėl prisijungia prie MQTT brokerio. Ryšiai gali lengvai nutrūkti, todėl verta reguliariai juos tikrinti ir prireikus prisijungti iš naujo. Tada iškviečiamas MQTT kliento `loop` metodas, kuris apdoroja gaunamus pranešimus iš prenumeruojamos temos. Ši programa veikia vienoje gijoje, todėl pranešimų negalima gauti foninėje gijoje. Dėl to pagrindinėje gijoje reikia skirti laiko tinkle laukiančių pranešimų apdorojimui.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. Įkelkite kodą į Wio Terminal ir nuosekliojo ryšio monitoriuje stebėkite, kaip įrenginys prisijungia prie „WiFi“ ir MQTT.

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

> 💁 Šį kodą rasite aplanke [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) .

😀 Sėkmingai prijungėte įrenginį prie MQTT brokerio.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->