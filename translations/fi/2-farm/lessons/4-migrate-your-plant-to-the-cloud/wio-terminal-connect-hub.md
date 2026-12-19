# Yhdistä IoT&#45;laitteesi pilveen – Wio Terminal

Tässä oppitunnin osassa yhdistät Wio Terminalin IoT Hubiin telemetriatietojen lähettämistä ja komentojen vastaanottamista varten&#46;

## Yhdistä laitteesi IoT Hubiin

Seuraava vaihe on yhdistää laitteesi IoT Hubiin&#46;

### Tehtävä – yhdistä IoT Hubiin

1. Avaa `soil-moisture-sensor` projekti VS Codessa

1. Avaa `platformio.ini` tiedosto&#46; Poista `knolleary/PubSubClient` kirjastoriippuvuus&#46; Tätä käytettiin yhteyden muodostamiseen julkiseen MQTT&#45;välittäjään, eikä sitä tarvita IoT Hubiin yhdistämiseen&#46;

1. Lisää seuraavat kirjastoriippuvuudet&#58;

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    &#45;kirjasto `Seeed Arduino RTC` sisältää koodin Wio Terminalin reaaliaikakellon käyttöön ajan seuraamista varten&#46; Muut kirjastot mahdollistavat IoT&#45;laitteen yhdistämisen IoT Hubiin&#46;

1. Lisää seuraava `platformio.ini` tiedoston loppuun&#58;

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Tämä asettaa kääntäjän lipun, jota tarvitaan Arduino IoT Hub &#45;koodin kääntämiseen&#46;

1. Avaa `config.h` otsikkotiedosto&#46; Poista kaikki MQTT&#45;asetukset ja lisää seuraava vakio laitteen yhteysmerkkijonoa varten&#58;

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    Korvaa `<connection string>` aiemmin kopioimallasi laitteen yhteysmerkkijonolla&#46;

1. Yhteys IoT Hubiin käyttää aikaperusteista tunnusta&#46; Tämä tarkoittaa, että IoT&#45;laitteen on tiedettävä nykyinen aika&#46; Toisin kuin Windowsin, macOS&#58;n tai Linuxin kaltaiset käyttöjärjestelmät, mikrokontrollerit eivät synkronoi nykyistä aikaa automaattisesti internetistä&#46; Siksi sinun on lisättävä koodia nykyisen ajan hakemiseen [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) &#45;palvelimelta&#46; Kun aika on haettu, se voidaan tallentaa Wio Terminalin reaaliaikakelloon, jolloin oikeaa aikaa voidaan pyytää myöhemmin, jos laitteen virta ei katkea&#46; Lisää uusi tiedosto nimeltä `ntp.h` ja lisää siihen seuraava koodi&#58;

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

    Tämän koodin yksityiskohdat eivät kuulu tämän oppitunnin aihepiiriin&#46; Se määrittää funktion nimeltä `initTime` , joka hakee nykyisen ajan NTP&#45;palvelimelta ja asettaa sen avulla Wio Terminalin kellon&#46;

1. Avaa `main.cpp` tiedosto ja poista kaikki MQTT&#45;koodi, mukaan lukien `PubSubClient.h` otsikkotiedosto, `PubSubClient` muuttujan määritys, `reconnectMQTTClient` &#45; ja `createMQTTClient` &#45;metodit sekä kaikki näiden muuttujien ja metodien kutsut&#46; Tiedostossa pitäisi olla vain koodi, jolla muodostetaan yhteys Wi&#45;Fiin, haetaan maaperän kosteus ja luodaan siitä JSON&#45;dokumentti&#46;

1. Lisää seuraavat `#include` direktiivit tiedoston `main.cpp` alkuun, jotta IoT Hub &#45;kirjastojen otsikkotiedostot ja ajan asettamiseen tarvittavat tiedostot otetaan mukaan&#58;

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. Lisää seuraava kutsu `setup` funktion loppuun nykyisen ajan asettamiseksi&#58;

    ```cpp
    initTime();
    ```

1. Lisää seuraava muuttujamääritys tiedoston alkuun, include&#45;direktiivien jälkeen&#58;

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    Tämä määrittää `IOTHUB_DEVICE_CLIENT_LL_HANDLE`, kahvan IoT Hub &#45;yhteyteen&#46;

1. Lisää tämän alle seuraava koodi&#58;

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

    Tämä määrittää takaisinkutsufunktion, jota kutsutaan, kun IoT Hub &#45;yhteyden tila muuttuu, esimerkiksi yhteyden muodostuessa tai katketessa&#46; Tila lähetetään sarjaporttiin&#46;

1. Lisää tämän alle funktio, joka muodostaa yhteyden IoT Hubiin&#58;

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

    Tämä koodi alustaa IoT Hub &#45;kirjaston ja luo sitten yhteyden `config.h` otsikkotiedostossa olevalla yhteysmerkkijonolla&#46; Yhteys käyttää MQTT&#58;tä&#46; Jos yhteyden muodostaminen epäonnistuu, siitä ilmoitetaan sarjaporttiin&#46; Jos näet tämän tulosteessa, tarkista yhteysmerkkijono&#46; Lopuksi määritetään yhteyden tilan takaisinkutsu&#46;

1. Kutsu tätä funktiota `setup` funktiossa, kutsun `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. jälkeen&#46; Kuten MQTT&#45;asiakasohjelman kanssa, tämä koodi toimii yhdessä säikeessä, joten sen on saatava aikaa käsitellä keskittimen lähettämiä ja keskittimelle lähetettäviä viestejä&#46; Lisää seuraava koodi `loop` funktion alkuun&#58;

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. Rakenna ja lataa tämä koodi&#46; Yhteys näkyy sarjamonitorissa&#58;

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    Tulosteessa näet ensin NTP&#45;ajan haun ja sen jälkeen laiteasiakasohjelman yhteyden muodostamisen&#46; Yhteyden muodostamiseen voi kulua muutama sekunti, joten tulosteessa saattaa näkyä maaperän kosteus laitteen muodostaessa yhteyttä&#46;

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## Lähetä telemetriatietoja

Nyt kun laitteesi on yhdistetty, voit lähettää telemetriatietoja IoT Hubiin MQTT&#45;välittäjän sijaan&#46;

### Tehtävä – lähetä telemetriatietoja

1. Lisää seuraava funktio funktion `setup` yläpuolelle&#58;

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    Tämä koodi luo IoT Hub &#45;viestin parametrina annetusta merkkijonosta, lähettää sen keskittimeen ja vapauttaa sitten viestiolion käyttämät resurssit&#46;

1. Kutsu tätä koodia `loop` funktiossa heti sen rivin jälkeen, jolla telemetriatiedot lähetetään sarjaporttiin&#58;

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## Käsittele komentoja

Laitteesi on käsiteltävä palvelinkoodilta tuleva komento releen ohjaamiseksi&#46; Komento lähetetään suorana metodipyyntönä&#46;

## Tehtävä – käsittele suora metodipyyntö

1. Lisää seuraava koodi ennen `connectIoTHub` funktiota&#58;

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

    Tämä koodi määrittää takaisinkutsumetodin, jota IoT Hub &#45;kirjasto voi kutsua vastaanottaessaan suoran metodipyynnön&#46; Pyydetty metodi annetaan `method_name` parametrissa&#46; Tämä funktio tulostaa kutsutun metodin sarjaporttiin ja kytkee sitten releen päälle tai pois päältä metodin nimen mukaan&#46;

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. Lisää seuraava koodi `directMethodCallback` funktion loppuun&#58;

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    Suoriin metodipyyntöihin on vastattava, ja vastaus koostuu kahdesta osasta&#58; tekstimuotoisesta vastauksesta ja paluukoodista&#46; Tämä koodi luo tuloksen seuraavan JSON&#45;dokumentin mukaisesti&#58;

    ```JSON
    {
        "Result": ""
    }
    ```

    Tämä kopioidaan sitten `response` parametriin, ja vastauksen koko asetetaan `response_size` parametriin&#46; Tämän jälkeen koodi palauttaa arvon `IOTHUB_CLIENT_OK` osoittaakseen, että metodi käsiteltiin oikein&#46;

1. Ota takaisinkutsu käyttöön lisäämällä seuraava koodi `connectIoTHub` funktion loppuun&#58;

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. &#45; `loop` funktio kutsuu `IoTHubDeviceClient_LL_DoWork` &#45;funktiota IoT Hubin lähettämien tapahtumien käsittelemiseksi&#46; Tätä kutsutaan vain 10 sekunnin välein `delay`, joten suorat metodit käsitellään vain 10 sekunnin välein&#46; Tehokkuutta voi parantaa korvaamalla 10 sekunnin viiveen useilla lyhyemmillä viiveillä ja kutsumalla funktiota `IoTHubDeviceClient_LL_DoWork` joka kerta&#46; Lisää tätä varten seuraava koodi `loop` funktion yläpuolelle&#58;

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

    Tämä koodi toistaa silmukkaa kutsuen funktiota `IoTHubDeviceClient_LL_DoWork` ja viivyttäen 100 ms joka kerta&#46; Toistoja tehdään niin monta kuin parametrissa  `delay_time` annettu viive edellyttää&#46; Näin laite odottaa suoran metodipyynnön käsittelyä enintään 100 ms&#46;

1. &#45; `loop` funktiossa poista kutsu funktioon `IoTHubDeviceClient_LL_DoWork`ja korvaa `delay(10000)` kutsu seuraavalla, jotta käyttöön tulee tämä uusi funktio&#58;

    ```cpp
    work_delay(10000);
    ```

> 💁 Löydät tämän koodin kansiosta [koodi/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) &#45;kansio&#46;

😀 Maaperän kosteusanturiohjelmasi on yhdistetty IoT Hubiin!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->