# Povežite svoj IoT uređaj s oblakom – Wio Terminal

U ovom ćete dijelu lekcije povezati svoj Wio Terminal s IoT Hubom kako biste slali telemetriju i primali naredbe.

## Povežite svoj uređaj s IoT Hubom

Sljedeći je korak povezivanje uređaja s IoT Hubom.

### Zadatak – povezivanje s IoT Hubom

1. Otvorite `soil-moisture-sensor` projekt u VS Codeu

1. Otvorite `platformio.ini` datoteku. Uklonite `knolleary/PubSubClient` ovisnost o biblioteci. Ona se koristila za povezivanje s javnim MQTT brokerom i nije potrebna za povezivanje s IoT Hubom.

1. Dodajte sljedeće ovisnosti o bibliotekama:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    Biblioteka `Seeed Arduino RTC` omogućuje interakciju s čipom stvarnog vremena u uređaju Wio Terminal, koji se koristi za praćenje vremena. Preostale biblioteke omogućuju povezivanje IoT uređaja s IoT Hubom.

1. Dodajte sljedeće na dno `platformio.ini` datoteke:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Time se postavlja oznaka prevoditelja koja je potrebna pri prevođenju koda Arduino IoT Hub.

1. Otvorite `config.h` datoteku zaglavlja. Uklonite sve postavke MQTT-a i dodajte sljedeću konstantu za niz za povezivanje uređaja:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    Zamijenite `<connection string>` nizom za povezivanje uređaja koji ste ranije kopirali.

1. Povezivanje s IoT Hubom koristi token temeljen na vremenu. To znači da IoT uređaj mora znati trenutačno vrijeme. Za razliku od operacijskih sustava kao što su Windows, macOS ili Linux, mikrokontroleri ne sinkroniziraju automatski trenutačno vrijeme putem interneta. Zato ćete morati dodati kod za dohvaćanje trenutačnog vremena s NTP [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) poslužitelja. Nakon dohvaćanja vremena ono se može pohraniti u čip stvarnog vremena uređaja Wio Terminal, što omogućuje dohvaćanje točnog vremena kasnije, pod uvjetom da se uređaj ne isključi. Dodajte novu datoteku pod nazivom `ntp.h` sa sljedećim kodom:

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

    Pojedinosti o ovom kodu izvan su opsega ove lekcije. Njime se definira funkcija pod nazivom `initTime` koja dohvaća trenutačno vrijeme s NTP poslužitelja i njime postavlja sat uređaja Wio Terminal.

1. Otvorite `main.cpp` datoteku i uklonite sav MQTT kod, uključujući `PubSubClient.h` datoteku zaglavlja, deklaraciju varijable `PubSubClient` varijable, metode `reconnectMQTTClient` i `createMQTTClient` te sve pozive tih varijabli i metoda. Ova datoteka treba sadržavati samo kod za povezivanje s Wi-Fi mrežom, dohvaćanje vlažnosti tla i stvaranje JSON dokumenta s tim podatkom.

1. Dodajte sljedeće `#include` direktive na početak `main.cpp` datoteke da biste uključili datoteke zaglavlja za biblioteke IoT Huba i za postavljanje vremena:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. Dodajte sljedeći poziv na kraj funkcije `setup` kako biste postavili trenutačno vrijeme:

    ```cpp
    initTime();
    ```

1. Dodajte sljedeću deklaraciju varijable na početak datoteke, odmah ispod direktiva include:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    Time se deklarira `IOTHUB_DEVICE_CLIENT_LL_HANDLE`, ručica za povezivanje s IoT Hubom.

1. Ispod toga dodajte sljedeći kod:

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

    Time se deklarira funkcija povratnog poziva koja će se pozvati kada se promijeni status veze s IoT Hubom, primjerice pri povezivanju ili prekidu veze. Status se šalje na serijski priključak.

1. Ispod toga dodajte funkciju za povezivanje s IoT Hubom:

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

    Ovaj kod inicijalizira kod biblioteke IoT Huba, a zatim stvara vezu pomoću niza za povezivanje iz datoteke zaglavlja `config.h` . Ta se veza temelji na MQTT-u. Ako povezivanje ne uspije, to se ispisuje na serijski priključak — ako to vidite u izlazu, provjerite niz za povezivanje. Na kraju se postavlja funkcija povratnog poziva za status veze.

1. Pozovite ovu funkciju u funkciji `setup` ispod poziva funkcije `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. Kao i kod MQTT klijenta, ovaj se kod izvodi u jednoj dretvi pa mu treba vremena za obradu poruka koje šalje središte i koje se šalju središtu. Dodajte sljedeće na početak funkcije `loop` kako biste to omogućili:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. Izgradite i prenesite ovaj kod. Vezu ćete vidjeti u serijskom monitoru:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    U izlazu možete vidjeti dohvaćanje vremena putem NTP-a, nakon čega slijedi povezivanje klijenta uređaja. Povezivanje može potrajati nekoliko sekundi pa ćete tijekom povezivanja uređaja možda vidjeti vrijednosti vlažnosti tla u izlazu.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## Slanje telemetrije

Sada kada je vaš uređaj povezan, možete slati telemetriju u IoT Hub umjesto u MQTT broker.

### Zadatak – slanje telemetrije

1. Dodajte sljedeću funkciju iznad funkcije `setup` :

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    Ovaj kod stvara poruku za IoT Hub iz niza proslijeđenog kao parametar, šalje je u središte, a zatim čisti objekt poruke.

1. Pozovite ovaj kod u funkciji `loop` , odmah nakon retka koji šalje telemetriju na serijski priključak:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## Obrada naredbi

Vaš uređaj mora obraditi naredbu poslužiteljskog koda za upravljanje relejem. Ona se šalje kao zahtjev za izravnu metodu.

## Zadatak – obrada zahtjeva za izravnu metodu

1. Dodajte sljedeći kod prije funkcije `connectIoTHub` :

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

    Ovaj kod definira metodu povratnog poziva koju biblioteka IoT Huba može pozvati kada primi zahtjev za izravnu metodu. Zatražena metoda šalje se u parametru `method_name` . Ova funkcija ispisuje pozvanu metodu na serijski priključak, a zatim uključuje ili isključuje relej ovisno o nazivu metode.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. Dodajte sljedeći kod na kraj funkcije `directMethodCallback` :

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    Zahtjevi za izravnu metodu trebaju odgovor, a odgovor se sastoji od dva dijela — teksta odgovora i povratnog koda. Ovaj će kod stvoriti rezultat u obliku sljedećeg JSON dokumenta:

    ```JSON
    {
        "Result": ""
    }
    ```

    Zatim se kopira u parametar `response` , a veličina tog odgovora postavlja se u parametru `response_size` . Ovaj kod zatim vraća vrijednost `IOTHUB_CLIENT_OK` kako bi označio da je metoda ispravno obrađena.

1. Povežite funkciju povratnog poziva dodavanjem sljedećeg na kraj funkcije `connectIoTHub` :

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. Funkcija `loop` pozvat će funkciju `IoTHubDeviceClient_LL_DoWork` za obradu događaja koje šalje IoT Hub. Poziva se samo svakih 10 sekundi zbog `delay`, što znači da se izravne metode obrađuju samo svakih 10 sekundi. Da biste to učinili učinkovitijim, odgodu od 10 sekundi možete podijeliti na mnogo kraćih odgoda i svaki put pozvati funkciju `IoTHubDeviceClient_LL_DoWork` . Da biste to učinili, dodajte sljedeći kod iznad funkcije `loop` :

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

    Ovaj će se kod izvoditi u petlji i svaki put pozvati funkciju `IoTHubDeviceClient_LL_DoWork` te čekati 100 ms. Ponavljat će to onoliko puta koliko je potrebno da bi odgoda trajala onoliko koliko je navedeno u parametru  `delay_time` . To znači da uređaj čeka najviše 100 ms prije obrade zahtjeva za izravnu metodu.

1. U funkciji `loop` uklonite poziv funkcije `IoTHubDeviceClient_LL_DoWork`, a poziv funkcije `delay(10000)` zamijenite sljedećim kodom kako biste pozvali ovu novu funkciju:

    ```cpp
    work_delay(10000);
    ```

> 💁 Ovaj kod možete pronaći u mapi [koda/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) .

😀 Program senzora vlažnosti tla povezan je s vašim IoT Hubom!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->