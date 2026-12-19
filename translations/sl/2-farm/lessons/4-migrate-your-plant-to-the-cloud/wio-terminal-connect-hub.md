# Povežite napravo IoT z oblakom – Wio Terminal

V tem delu lekcije boste Wio Terminal povezali s svojim IoT Hubom, da boste lahko pošiljali telemetrijo in prejemali ukaze.

## Povežite napravo z IoT Hubom

Naslednji korak je povezava naprave z IoT Hubom.

### Naloga – povezava z IoT Hubom

1. Odprite `soil-moisture-sensor` projekt v VS Code

1. Odprite `platformio.ini` datoteko. Odstranite odvisnost od knjižnice `knolleary/PubSubClient` Ta knjižnica je bila uporabljena za povezavo z javnim posrednikom MQTT in ni potrebna za povezavo z IoT Hubom.

1. Dodajte naslednje odvisnosti knjižnic:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    Knjižnica `Seeed Arduino RTC` vsebuje kodo za interakcijo z uro realnega časa v napravi Wio Terminal, ki se uporablja za sledenje času. Preostale knjižnice omogočajo napravi IoT povezavo z IoT Hubom.

1. Na dno datoteke `platformio.ini` dodajte:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    S tem nastavite zastavico prevajalnika, ki je potrebna pri prevajanju kode Arduino IoT Hub.

1. Odprite `config.h` datoteko glave. Odstranite vse nastavitve MQTT in dodajte naslednjo konstanto za povezovalni niz naprave:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    Zamenjajte `<connection string>` s povezovalnim nizom za napravo, ki ste ga prej kopirali.

1. Povezava z IoT Hubom uporablja časovno omejen žeton. To pomeni, da mora naprava IoT poznati trenutni čas. Za razliko od operacijskih sistemov, kot so Windows, macOS ali Linux, mikrokrmilniki trenutnega časa ne sinhronizirajo samodejno prek interneta. Zato boste morali dodati kodo za pridobivanje trenutnega časa iz strežnika [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) . Ko pridobite čas, ga lahko shranite v uro realnega časa naprave Wio Terminal, da boste lahko pozneje pridobili pravilen čas, če naprava medtem ne izgubi napajanja. Dodajte novo datoteko z imenom `ntp.h` z naslednjo kodo:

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

    Podrobnosti te kode presegajo obseg te lekcije. Določa funkcijo z imenom `initTime` , ki pridobi trenutni čas s strežnika NTP in z njim nastavi uro v napravi Wio Terminal.

1. Odprite `main.cpp` datoteko in odstranite vso kodo MQTT, vključno z datoteko glave `PubSubClient.h` , deklaracijo spremenljivke `PubSubClient` , metodama `reconnectMQTTClient` in `createMQTTClient` ter vsemi klici teh spremenljivk in metod. Ta datoteka naj vsebuje samo kodo za povezavo z omrežjem WiFi, pridobivanje vlažnosti tal in ustvarjanje dokumenta JSON s to vrednostjo.

1. Na vrh datoteke `#include` dodajte direktive `main.cpp` za vključitev datotek glave knjižnic IoT Hub in za nastavitev časa:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. Na konec funkcije `setup` dodajte naslednji klic, da nastavite trenutni čas:

    ```cpp
    initTime();
    ```

1. Na vrh datoteke, tik pod direktive include, dodajte naslednjo deklaracijo spremenljivke:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    S tem deklarirate `IOTHUB_DEVICE_CLIENT_LL_HANDLE`, ročico povezave z IoT Hubom.

1. Pod tem dodajte naslednjo kodo:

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

    S tem določite povratno klicno funkcijo, ki bo poklicana, ko se spremeni stanje povezave z IoT Hubom, na primer ob povezavi ali prekinitvi povezave. Stanje se izpiše na serijska vrata.

1. Pod tem dodajte funkcijo za povezavo z IoT Hubom:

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

    Ta koda inicializira knjižnico IoT Hub in nato ustvari povezavo s povezovalnim nizom v datoteki glave `config.h` . Ta povezava temelji na MQTT. Če povezava ne uspe, se o tem izpiše sporočilo na serijska vrata – če to vidite v izpisu, preverite povezovalni niz. Na koncu se nastavi povratna klicna funkcija za stanje povezave.

1. Pokličite to funkcijo v funkciji `setup` pod klicem funkcije `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. Tako kot pri odjemalcu MQTT se tudi ta koda izvaja v eni niti, zato potrebuje čas za obdelavo sporočil, ki jih pošlje središče ali so poslana središču. Na vrh funkcije `loop` dodajte naslednje:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. Sestavite in naložite to kodo. Povezavo boste videli v serijskem monitorju:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    V izpisu lahko vidite, da se najprej pridobi čas NTP, nato pa se poveže odjemalec naprave. Povezovanje lahko traja nekaj sekund, zato se lahko med povezovanjem naprave v izpisu prikazuje vlažnost tal.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## Pošiljanje telemetrije

Zdaj, ko je naprava povezana, lahko telemetrijo pošiljate v IoT Hub namesto prek posrednika MQTT.

### Naloga – pošiljanje telemetrije

1. Nad funkcijo `setup` dodajte naslednjo funkcijo:

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    Ta koda iz niza, posredovanega kot parameter, ustvari sporočilo IoT Hub, ga pošlje središču in nato počisti objekt sporočila.

1. To kodo pokličite v funkciji `loop` , takoj za vrstico, ki pošlje telemetrijo na serijska vrata:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## Obravnava ukazov

Naprava mora obravnavati ukaz strežniške kode za upravljanje releja. Ukaz je poslan kot zahteva za neposredno metodo.

## Naloga – obravnava zahteve za neposredno metodo

1. Pred funkcijo `connectIoTHub` dodajte naslednjo kodo:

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

    Ta koda določa povratno klicno metodo, ki jo lahko knjižnica IoT Hub pokliče, ko prejme zahtevo za neposredno metodo. Zahtevana metoda je posredovana v parametru `method_name` . Ta funkcija izpiše ime poklicane metode na serijska vrata in nato vklopi ali izklopi rele, odvisno od imena metode.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. Na konec funkcije `directMethodCallback` dodajte naslednjo kodo:

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    Zahteve za neposredno metodo potrebujejo odgovor, ki je sestavljen iz dveh delov – besedilnega odgovora in povratne kode. Ta koda ustvari rezultat v obliki naslednjega dokumenta JSON:

    ```JSON
    {
        "Result": ""
    }
    ```

    Ta se nato kopira v parameter `response` , velikost tega odgovora pa se nastavi v parametru `response_size` . Ta koda nato vrne `IOTHUB_CLIENT_OK` , da pokaže, da je bila metoda pravilno obdelana.

1. Povežite povratni klic tako, da na konec funkcije `connectIoTHub` dodate naslednjo kodo:

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. Funkcija `loop` bo poklicala funkcijo `IoTHubDeviceClient_LL_DoWork` za obdelavo dogodkov, ki jih pošlje IoT Hub. Zaradi `delay`se ta pokliče samo vsakih 10 sekund, kar pomeni, da se neposredne metode obdelajo le vsakih 10 sekund. Za učinkovitejše delovanje lahko 10-sekundni premor razdelite na več krajših premorov in vsakič pokličete `IoTHubDeviceClient_LL_DoWork` . To naredite tako, da nad funkcijo `loop` dodate naslednjo kodo:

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

    Ta koda bo večkrat ponovila zanko, pri čemer bo vsakič poklicala `IoTHubDeviceClient_LL_DoWork` in počakala 100 ms. To bo ponavljala toliko časa, kolikor je potrebno za premor, določen s parametrom  `delay_time` . To pomeni, da naprava za obdelavo zahtev za neposredno metodo čaka največ 100 ms.

1. V funkciji `loop` odstranite klic funkcije `IoTHubDeviceClient_LL_DoWork`, klic funkcije `delay(10000)` pa zamenjajte z naslednjim, da pokličete to novo funkcijo:

    ```cpp
    work_delay(10000);
    ```

> 💁 To kodo najdete v mapi [s kodo/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) .

😀 Program senzorja vlažnosti tal je povezan z vašim IoT Hubom!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->