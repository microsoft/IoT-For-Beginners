# Pripojte svoje zariadenie IoT ku cloudu – Wio Terminal

V tejto časti lekcie pripojíte svoj Wio Terminal k službe IoT Hub, aby odosielal telemetriu a prijímal príkazy.

## Pripojenie zariadenia k službe IoT Hub

Ďalším krokom je pripojenie zariadenia k službe IoT Hub.

### Úloha – pripojenie k službe IoT Hub

1. Otvorte `soil-moisture-sensor` projekt vo VS Code

1. Otvorte `platformio.ini` súbor. Odstráňte `knolleary/PubSubClient` závislosť od knižnice. Používala sa na pripojenie k verejnému sprostredkovateľovi MQTT a na pripojenie k službe IoT Hub nie je potrebná.

1. Pridajte nasledujúce závislosti od knižníc:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    Knižnica `Seeed Arduino RTC` poskytuje kód na prácu s hodinami reálneho času vo Wio Terminal, ktoré sa používajú na sledovanie času. Zostávajúce knižnice umožňujú zariadeniu IoT pripojiť sa k službe IoT Hub.

1. Na koniec súboru `platformio.ini` pridajte nasledujúci kód:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Týmto sa nastaví príznak kompilátora, ktorý je potrebný pri kompilácii kódu Arduino IoT Hub.

1. Otvorte `config.h` súbor hlavičky. Odstráňte všetky nastavenia MQTT a pridajte nasledujúcu konštantu pre pripájací reťazec zariadenia:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    Nahraďte `<connection string>` pripájacím reťazcom zariadenia, ktorý ste skopírovali predtým.

1. Pripojenie k službe IoT Hub používa token založený na čase. To znamená, že zariadenie IoT musí poznať aktuálny čas. Na rozdiel od operačných systémov, ako sú Windows, macOS alebo Linux, mikrokontroléry automaticky nesynchronizujú aktuálny čas cez internet. Preto budete musieť pridať kód, ktorý získa aktuálny čas zo servera [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) . Po získaní času ho možno uložiť do hodín reálneho času vo Wio Terminal, aby bolo možné neskôr vyžiadať správny čas, ak zariadenie medzitým nestratí napájanie. Pridajte nový súbor s názvom `ntp.h` s nasledujúcim kódom:

    ```cpp
    #pragma once
    
    #include "DateTime.h"
    #include <time.h>
    #include "samd/NTPClientAz.h"
    #include <sys/time.h>

    static void initTime()
    {
        WiFiUDP _udp;
        time_t epochTime = (time_t)-1;
        NTPClientAz ntpClient;

        ntpClient.begin();

        while (true)
        {
            epochTime = ntpClient.getEpochTime("0.pool.ntp.org");

            if (epochTime == (time_t)-1)
            {
                Serial.println("Fetching NTP epoch time failed! Waiting 2 seconds to retry.");
                delay(2000);
            }
            else
            {
                Serial.print("Fetched NTP epoch time is: ");

                char buff[32];
                sprintf(buff, "%.f", difftime(epochTime, (time_t)0));
                Serial.println(buff);
                break;
            }
        }

        ntpClient.end();

        struct timeval tv;
        tv.tv_sec = epochTime;
        tv.tv_usec = 0;

        settimeofday(&tv, NULL);
    }
    ```

    Podrobnosti tohto kódu presahujú rozsah tejto lekcie. Definuje funkciu s názvom `initTime` , ktorá získa aktuálny čas zo servera NTP a použije ho na nastavenie hodín vo Wio Terminal.

1. Otvorte `main.cpp` súbor a odstráňte všetok kód MQTT vrátane súboru hlavičky `PubSubClient.h` , deklarácie premennej `PubSubClient` , metód `reconnectMQTTClient` a `createMQTTClient` a všetkých volaní týchto premenných a metód. Tento súbor by mal obsahovať iba kód na pripojenie k Wi-Fi, získanie vlhkosti pôdy a vytvorenie dokumentu JSON s touto hodnotou.

1. Pridajte nasledujúce direktívy `#include` na začiatok súboru `main.cpp` a zahrňte tak súbory hlavičiek pre knižnice IoT Hub a na nastavenie času:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. Na koniec funkcie `setup` pridajte nasledujúce volanie, ktoré nastaví aktuálny čas:

    ```cpp
    initTime();
    ```

1. Na začiatok súboru, hneď pod direktívy include, pridajte nasledujúcu deklaráciu premennej:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    Týmto sa deklaruje objekt `IOTHUB_DEVICE_CLIENT_LL_HANDLE`, čo je obslužný objekt pripojenia k službe IoT Hub.

1. Pod tento kód pridajte nasledujúci kód:

    ```cpp
    static void connectionStatusCallback(IOTHUB_CLIENT_CONNECTION_STATUS result, IOTHUB_CLIENT_CONNECTION_STATUS_REASON reason, void *user_context)
    {
        if (result == IOTHUB_CLIENT_CONNECTION_AUTHENTICATED)
        {
            Serial.println("The device client is connected to iothub");
        }
        else
        {
            Serial.println("The device client has been disconnected");
        }
    }
    ```

    Týmto sa deklaruje funkcia spätného volania, ktorá sa zavolá pri zmene stavu pripojenia k službe IoT Hub, napríklad pri pripájaní alebo odpájaní. Stav sa odošle na sériový port.

1. Pod tento kód pridajte funkciu na pripojenie k službe IoT Hub:

    ```cpp
    void connectIoTHub()
    {
        IoTHub_Init();
    
        _device_ll_handle = IoTHubDeviceClient_LL_CreateFromConnectionString(CONNECTION_STRING, MQTT_Protocol);
        
        if (_device_ll_handle == NULL)
        {
            Serial.println("Failure creating Iothub device. Hint: Check your connection string.");
            return;
        }
    
        IoTHubDeviceClient_LL_SetConnectionStatusCallback(_device_ll_handle, connectionStatusCallback, NULL);
    }
    ```

    Tento kód inicializuje kód knižnice IoT Hub a potom vytvorí pripojenie pomocou pripájacieho reťazca v súbore hlavičky `config.h` . Toto pripojenie je založené na protokole MQTT. Ak sa pripojenie nepodarí, informácia sa odošle na sériový port – ak sa zobrazí vo výstupe, skontrolujte pripájací reťazec. Nakoniec sa nastaví funkcia spätného volania stavu pripojenia.

1. Túto funkciu zavolajte vo funkcii `setup` pod volaním funkcie `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. Rovnako ako pri klientovi MQTT, aj tento kód sa spúšťa v jednom vlákne, takže potrebuje čas na spracovanie správ odoslaných zo služby Hub aj správ odosielaných do služby Hub. Na začiatok funkcie `loop` pridajte nasledujúci kód:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. Zostavte a nahrajte tento kód. Pripojenie uvidíte v sériovom monitore:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    Vo výstupe uvidíte načítanie času NTP, po ktorom nasleduje pripojenie klientskeho zariadenia. Pripojenie môže trvať niekoľko sekúnd, takže počas pripájania zariadenia sa vo výstupe môže zobrazovať vlhkosť pôdy.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## Odosielanie telemetrie

Teraz, keď je zariadenie pripojené, môžete odosielať telemetriu do služby IoT Hub namiesto sprostredkovateľa MQTT.

### Úloha – odoslanie telemetrie

1. Nad funkciu `setup` pridajte nasledujúcu funkciu:

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    Tento kód vytvorí správu IoT Hub z reťazca odovzdaného ako parameter, odošle ju do služby Hub a potom uvoľní objekt správy.

1. Tento kód zavolajte vo funkcii `loop` , hneď za riadkom, ktorý odosiela telemetriu na sériový port:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## Spracovanie príkazov

Zariadenie musí spracovať príkaz zo serverového kódu na ovládanie relé. Tento príkaz sa odosiela ako požiadavka na priamu metódu.

## Úloha – spracovanie požiadavky na priamu metódu

1. Pred funkciu `connectIoTHub` pridajte nasledujúci kód:

    ```cpp
    int directMethodCallback(const char *method_name, const unsigned char *payload, size_t size, unsigned char **response, size_t *response_size, void *userContextCallback)
    {
        Serial.printf("Direct method received %s\r\n", method_name);
    
        if (strcmp(method_name, "relay_on") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, HIGH);
        }
        else if (strcmp(method_name, "relay_off") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, LOW);
        }
    }
    ```

    Tento kód definuje metódu spätného volania, ktorú môže knižnica IoT Hub zavolať pri prijatí požiadavky na priamu metódu. Požadovaná metóda sa odovzdáva v parametri `method_name` . Táto funkcia vypíše volanú metódu na sériový port a potom zapne alebo vypne relé podľa názvu metódy.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. Na koniec funkcie `directMethodCallback` pridajte nasledujúci kód:

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    Požiadavky na priame metódy vyžadujú odpoveď, ktorá má dve časti – textovú odpoveď a návratový kód. Tento kód vytvorí výsledok v podobe nasledujúceho dokumentu JSON:

    ```JSON
    {
        "Result": ""
    }
    ```

    Ten sa potom skopíruje do parametra `response` , a veľkosť tejto odpovede sa nastaví v parametri `response_size` . Tento kód potom vráti hodnotu `IOTHUB_CLIENT_OK` , čím potvrdí, že metóda bola spracovaná správne.

1. Prepojte funkciu spätného volania pridaním nasledujúceho kódu na koniec funkcie `connectIoTHub` :

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. Funkcia `loop` zavolá funkciu `IoTHubDeviceClient_LL_DoWork` na spracovanie udalostí odoslaných službou IoT Hub. Volá sa iba každých 10 sekúnd kvôli oneskoreniu `delay`, čo znamená, že priame metódy sa spracúvajú iba každých 10 sekúnd. Ak chcete tento proces zefektívniť, 10-sekundové oneskorenie možno rozdeliť na viacero kratších oneskorení a zakaždým zavolať funkciu `IoTHubDeviceClient_LL_DoWork` . Ak to chcete dosiahnuť, pridajte nasledujúci kód nad funkciu `loop` :

    ```cpp
    void work_delay(int delay_time)
    {
        int current = 0;
        do
        {
            IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
            delay(100);
            current += 100;
        } while (current < delay_time);
    }
    ```

    Tento kód bude opakovane prechádzať cyklom, pričom zakaždým zavolá funkciu `IoTHubDeviceClient_LL_DoWork` a počká 100 ms. Bude to opakovať toľkokrát, koľkokrát treba, aby sa dosiahlo oneskorenie zadané v parametri  `delay_time` . Zariadenie tak čaká na spracovanie požiadaviek na priame metódy najviac 100 ms.

1. Vo funkcii `loop` odstráňte volanie funkcie `IoTHubDeviceClient_LL_DoWork`a nahraďte volanie funkcie `delay(10000)` nasledujúcim kódom, ktorý zavolá túto novú funkciu:

    ```cpp
    work_delay(10000);
    ```

> 💁 Tento kód nájdete v priečinku [kód/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) .

😀 Program snímača vlhkosti pôdy je pripojený k službe IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->