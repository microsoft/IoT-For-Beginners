# Conectarea dispozitivului IoT la cloud - Wio Terminal

În această parte a lecției, vei conecta Wio Terminal la IoT Hub pentru a trimite telemetrie și a primi comenzi.

## Conectarea dispozitivului la IoT Hub

Următorul pas este conectarea dispozitivului la IoT Hub.

### Sarcină - conectarea la IoT Hub

1. Deschide `soil-moisture-sensor` proiectul în VS Code

1. Deschide `platformio.ini` fișierul. Elimină dependența de biblioteca `knolleary/PubSubClient` . Aceasta era folosită pentru conectarea la brokerul MQTT public și nu este necesară pentru conectarea la IoT Hub.

1. Adaugă următoarele dependențe de bibliotecă:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    Biblioteca `Seeed Arduino RTC` oferă cod pentru interacțiunea cu un ceas în timp real în Wio Terminal, folosit pentru a ține evidența orei. Bibliotecile rămase permit dispozitivului IoT să se conecteze la IoT Hub.

1. Adaugă următoarele la sfârșitul fișierului `platformio.ini` :

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Aceasta setează un marcaj de compilare necesar la compilarea codului Arduino IoT Hub.

1. Deschide `config.h` fișierul antet. Elimină toate setările MQTT și adaugă următoarea constantă pentru șirul de conectare al dispozitivului:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    Înlocuiește `<connection string>` cu șirul de conectare pentru dispozitivul tău pe care l-ai copiat anterior.

1. Conexiunea la IoT Hub folosește un token bazat pe timp. Asta înseamnă că dispozitivul IoT trebuie să cunoască ora curentă. Spre deosebire de sistemele de operare precum Windows, macOS sau Linux, microcontrolerele nu sincronizează automat ora curentă prin Internet. Asta înseamnă că va trebui să adaugi cod pentru a obține ora curentă de la un server [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) . După ce ora este obținută, aceasta poate fi stocată într-un ceas în timp real din Wio Terminal, permițând solicitarea orei corecte la o dată ulterioară, cu condiția ca dispozitivul să nu rămână fără alimentare. Adaugă un fișier nou numit `ntp.h` cu următorul cod:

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

    Detaliile acestui cod nu fac obiectul acestei lecții. Acesta definește o funcție numită `initTime` care obține ora curentă de la un server NTP și o folosește pentru a seta ceasul din Wio Terminal.

1. Deschide `main.cpp` fișierul și elimină tot codul MQTT, inclusiv fișierul antet `PubSubClient.h` , declarația variabilei `PubSubClient` , metodele `reconnectMQTTClient` și `createMQTTClient` și orice apeluri către aceste variabile și metode. Acest fișier ar trebui să conțină doar cod pentru conectarea la WiFi, obținerea umidității solului și crearea unui document JSON cu aceasta.

1. Adaugă următoarele `#include` directive la începutul fișierului `main.cpp` pentru a include fișierele antet ale bibliotecilor IoT Hub și pentru a seta ora:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. Adaugă următorul apel la sfârșitul funcției `setup` pentru a seta ora curentă:

    ```cpp
    initTime();
    ```

1. Adaugă următoarea declarație de variabilă la începutul fișierului, imediat după directivele include:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    Aceasta declară un `IOTHUB_DEVICE_CLIENT_LL_HANDLE`, un identificator pentru o conexiune la IoT Hub.

1. Adaugă codul următor dedesubt:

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

    Acesta declară o funcție callback care va fi apelată când starea conexiunii la IoT Hub se schimbă, de exemplu la conectare sau deconectare. Starea este trimisă către portul serial.

1. Adaugă dedesubt o funcție pentru conectarea la IoT Hub:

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

    Acest cod inițializează codul bibliotecii IoT Hub, apoi creează o conexiune folosind șirul de conectare din fișierul antet `config.h` . Această conexiune se bazează pe MQTT. Dacă conexiunea eșuează, acest lucru este trimis către portul serial; dacă vezi acest mesaj în rezultat, verifică șirul de conectare. În cele din urmă, este configurat callback-ul pentru starea conexiunii.

1. Apelează această funcție în funcția `setup` imediat după apelul către `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. La fel ca în cazul clientului MQTT, acest cod rulează pe un singur fir de execuție, așa că are nevoie de timp pentru a procesa mesajele trimise de hub și către hub. Adaugă următoarele la începutul funcției `loop` pentru a face acest lucru:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. Compilează și încarcă acest cod. Vei vedea conexiunea în monitorul serial:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    În rezultat poți vedea cum este preluată ora NTP, urmată de conectarea clientului dispozitivului. Conectarea poate dura câteva secunde, așa că este posibil să vezi umiditatea solului în rezultat în timp ce dispozitivul se conectează.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## Trimiterea telemetriei

Acum că dispozitivul este conectat, poți trimite telemetrie către IoT Hub în loc de brokerul MQTT.

### Sarcină - trimiterea telemetriei

1. Adaugă următoarea funcție deasupra funcției `setup` :

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    Acest cod creează un mesaj IoT Hub dintr-un șir transmis ca parametru, îl trimite către hub, apoi eliberează obiectul mesajului.

1. Apelează acest cod în funcția `loop` , imediat după linia care trimite telemetria către portul serial:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## Gestionarea comenzilor

Dispozitivul trebuie să gestioneze o comandă din codul serverului pentru a controla releul. Aceasta este trimisă ca o solicitare de metodă directă.

## Sarcină - gestionarea unei solicitări de metodă directă

1. Adaugă următorul cod înaintea funcției `connectIoTHub` :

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

    Acest cod definește o metodă callback pe care biblioteca IoT Hub o poate apela când primește o solicitare de metodă directă. Metoda solicitată este transmisă în parametrul `method_name` . Această funcție afișează metoda apelată în portul serial, apoi pornește sau oprește releul în funcție de numele metodei.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. Adaugă următorul cod la sfârșitul funcției `directMethodCallback` :

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    Solicitările de metodă directă necesită un răspuns, iar răspunsul are două părți: un răspuns sub formă de text și un cod de returnare. Acest cod va crea un rezultat precum următorul document JSON:

    ```JSON
    {
        "Result": ""
    }
    ```

    Acesta este apoi copiat în parametrul `response` , iar dimensiunea acestui răspuns este setată în parametrul `response_size` . Apoi, acest cod returnează `IOTHUB_CLIENT_OK` pentru a indica faptul că metoda a fost gestionată corect.

1. Conectează callback-ul adăugând următoarele la sfârșitul funcției `connectIoTHub` :

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. Funcția `loop` va apela funcția `IoTHubDeviceClient_LL_DoWork` pentru a procesa evenimentele trimise de IoT Hub. Aceasta este apelată doar la fiecare 10 secunde din cauza `delay`, ceea ce înseamnă că metodele directe sunt procesate doar la fiecare 10 secunde. Pentru a îmbunătăți eficiența, întârzierea de 10 secunde poate fi implementată ca mai multe întârzieri mai scurte, apelând `IoTHubDeviceClient_LL_DoWork` de fiecare dată. Pentru a face acest lucru, adaugă următorul cod deasupra funcției `loop` :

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

    Acest cod va rula într-o buclă, apelând `IoTHubDeviceClient_LL_DoWork` și introducând o întârziere de 100 ms de fiecare dată. Va repeta acest lucru de câte ori este necesar pentru a întârzia durata specificată în parametrul  `delay_time` . Astfel, dispozitivul așteaptă cel mult 100 ms înainte de a procesa solicitările de metodă directă.

1. În funcția `loop` , elimină apelul către `IoTHubDeviceClient_LL_DoWork`, iar înlocuiește apelul `delay(10000)` cu următorul cod pentru a apela această funcție nouă:

    ```cpp
    work_delay(10000);
    ```

> 💁 Poți găsi acest cod în folderul [de cod/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) .

😀 Programul senzorului de umiditate a solului este conectat la IoT Hub-ul tău!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->