# Styr nattlyset ditt over Internett – Wio Terminal

IoT-enheten må programmeres til å kommunisere med *test.mosquitto.org* ved hjelp av MQTT for å sende telemetriverdier med avlesningen fra lyssensoren og motta kommandoer for å styre LED-en.

I denne delen av leksjonen kobler du Wio Terminal til en MQTT-megler.

## Installer WiFi- og MQTT-Arduino-bibliotekene

For å kommunisere med MQTT-megleren må du installere noen Arduino-biblioteker som bruker WiFi-brikken i Wio Terminal og kommuniserer med MQTT. Når du utvikler for Arduino-enheter, kan du bruke et stort utvalg biblioteker som inneholder åpen kildekode og tilbyr en rekke funksjoner. Seeed publiserer biblioteker for Wio Terminal som gjør det mulig å kommunisere via WiFi. Andre utviklere har publisert biblioteker for kommunikasjon med MQTT-meglere, og du skal bruke disse med enheten din.

Disse bibliotekene leveres som kildekode som kan importeres automatisk til PlatformIO og kompileres for enheten din. Dermed fungerer Arduino-biblioteker på alle enheter som støtter Arduino-rammeverket, forutsatt at enheten har eventuell maskinvare som biblioteket krever. Noen biblioteker, for eksempel Seeed WiFi-bibliotekene, er spesifikke for bestemt maskinvare.

Biblioteker kan installeres globalt og kompileres ved behov, eller installeres i et bestemt prosjekt. For denne oppgaven installeres bibliotekene i prosjektet.

✅ Du kan lære mer om administrasjon av biblioteker og hvordan du finner og installerer biblioteker i [PlatformIO-dokumentasjonen for biblioteker](https://docs.platformio.org/en/latest/librarymanager/index.html).

### Oppgave – installer WiFi- og MQTT-Arduino-bibliotekene

Installer Arduino-bibliotekene.

1. Åpne nattlysprosjektet i VS Code.

1. Legg til følgende nederst i `platformio.ini` filen:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    Dette importerer Seeed WiFi-bibliotekene. Syntaksen `@ <number>` viser til et bestemt versjonsnummer for biblioteket.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. Legg til følgende i `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    Dette importerer [PubSubClient](https://github.com/knolleary/pubsubclient), en MQTT-klient for Arduino

## Koble til WiFi

Nå kan Wio Terminal kobles til WiFi.

### Oppgave – koble til WiFi

Koble Wio Terminal til WiFi.

1. Opprett en ny fil i `src` mappen som heter `config.h`. Dette kan du gjøre ved å velge `src` mappen eller `main.cpp` filen inni, og deretter velge **Ny fil** -knappen i utforskeren. Denne knappen vises bare når markøren er over utforskeren.

    ![Knappen for ny fil](../../../../../translated_images/no/vscode-new-file-button.182702340fe6723c.webp)

1. Legg til følgende kode i denne filen for å definere konstanter for WiFi-påloggingsinformasjonen din:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    Erstatt `<SSID>` med SSID-en til WiFi-nettverket ditt. Erstatt `<PASSWORD>` med WiFi-passordet ditt.

1. Åpne `main.cpp` filen

1. Legg til følgende `#include` direktiver øverst i filen:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    Dette inkluderer headerfiler for bibliotekene du la til tidligere, samt konfigurasjonsheaderfilen. Disse headerfilene er nødvendige for å fortelle PlatformIO at koden fra bibliotekene skal inkluderes. Uten å inkludere disse headerfilene eksplisitt blir ikke all kode kompilert, og du får kompilatorfeil.

1. Legg til følgende kode over `setup` funksjonen:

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

    Denne koden kjører i en løkke så lenge enheten ikke er koblet til WiFi, og prøver å koble til med SSID-en og passordet fra konfigurasjonsheaderfilen.

1. Legg til et kall til denne funksjonen nederst i `setup` funksjonen, etter at pinnene er konfigurert.

    ```cpp
    connectWiFi();
    ```

1. Last opp denne koden til enheten for å kontrollere at WiFi-tilkoblingen fungerer. Du skal se dette i seriemonitoren.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## Koble til MQTT

Når Wio Terminal er koblet til WiFi, kan den koble seg til MQTT-megleren.

### Oppgave – koble til MQTT

Koble til MQTT-megleren.

1. Legg til følgende kode nederst i `config.h` filen for å definere tilkoblingsdetaljene for MQTT-megleren:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    Erstatt `<ID>` med en unik ID som brukes som navn på denne klientenheten, og senere for emnene som denne enheten publiserer og abonnerer på. Megleren *test.mosquitto.org* er offentlig og brukes av mange, blant annet andre elever som jobber med denne oppgaven. Et unikt MQTT-klientnavn og unike emnenavn sørger for at koden din ikke kommer i konflikt med andres. Du trenger også denne ID-en når du senere i oppgaven lager serverkoden.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. Åpne `main.cpp` filen, og legg til følgende kode under `connectWiFi` funksjonen og over `setup` funksjonen:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    Denne koden oppretter en WiFi-klient ved hjelp av Wio Terminal WiFi-bibliotekene og bruker den til å opprette en MQTT-klient.

1. Legg til følgende under denne koden:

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

    Denne funksjonen tester tilkoblingen til MQTT-megleren og kobler til på nytt hvis den ikke er tilkoblet. Den kjører kontinuerlig i en løkke så lenge enheten ikke er tilkoblet, og prøver å koble til med det unike klientnavnet som er definert i konfigurasjonsheaderfilen.

    If the connection fails, it retries after 5 seconds.

1. Legg til følgende kode under `reconnectMQTTClient` funksjonen:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    Denne koden angir MQTT-megleren for klienten og setter opp tilbakekallingsfunksjonen som kjøres når en melding mottas. Deretter prøver den å koble til megleren.

1. Kall `createMQTTClient` funksjonen i `setup` funksjonen etter at WiFi er tilkoblet.

1. Erstatt hele `loop` funksjonen med følgende:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    Denne koden starter med å koble til MQTT-megleren på nytt. Disse tilkoblingene kan lett brytes, så det er lurt å kontrollere dem jevnlig og koble til på nytt ved behov. Deretter kaller den `loop` metoden på MQTT-klienten for å behandle eventuelle meldinger som kommer inn på emnet klienten abonnerer på. Denne appen kjører i én tråd, så meldinger kan ikke mottas i en bakgrunnstråd. Derfor må det settes av tid i hovedtråden til å behandle meldinger som venter på nettverkstilkoblingen.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. Last opp koden til Wio Terminal, og bruk seriemonitoren for å se at enheten kobler til WiFi og MQTT.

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

> 💁 Du finner denne koden i mappen [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) .

😀 Du har koblet enheten din til en MQTT-megler.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->