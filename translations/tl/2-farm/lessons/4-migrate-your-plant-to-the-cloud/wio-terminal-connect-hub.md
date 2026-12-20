# Ikonekta ang iyong IoT device sa cloud - Wio Terminal

Sa bahaging ito ng aralin, ikokonekta mo ang iyong Wio Terminal sa iyong IoT Hub upang magpadala ng telemetry at tumanggap ng mga command.

## Ikonekta ang iyong device sa IoT Hub

Ang susunod na hakbang ay ikonekta ang iyong device sa IoT Hub.

### Gawain - kumonekta sa IoT Hub

1. Buksan ang `soil-moisture-sensor` proyekto sa VS Code

1. Buksan ang `platformio.ini` file. Alisin ang `knolleary/PubSubClient` dependency sa library. Ginamit ito para kumonekta sa pampublikong MQTT broker, at hindi ito kailangan para kumonekta sa IoT Hub.

1. Idagdag ang mga sumusunod na dependency sa library:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    Ang `Seeed Arduino RTC` library ay nagbibigay ng code para makipag-ugnayan sa real-time clock sa Wio Terminal, na ginagamit upang subaybayan ang oras. Pinapayagan naman ng iba pang mga library na kumonekta ang iyong IoT device sa IoT Hub.

1. Idagdag ang sumusunod sa hulihan ng `platformio.ini` file:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Nagtatakda ito ng compiler flag na kailangan kapag kino-compile ang Arduino IoT Hub code.

1. Buksan ang `config.h` header file. Alisin ang lahat ng setting ng MQTT at idagdag ang sumusunod na constant para sa connection string ng device:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    Palitan ang `<connection string>` ng connection string ng iyong device na kinopya mo kanina.

1. Gumagamit ng token na nakabatay sa oras ang koneksyon sa IoT Hub. Nangangahulugan ito na kailangang malaman ng IoT device ang kasalukuyang oras. Hindi awtomatikong sini-synchronize ng mga microcontroller ang kasalukuyang oras sa Internet, di-gaya ng mga operating system tulad ng Windows, macOS o Linux. Nangangahulugan ito na kakailanganin mong magdagdag ng code para kunin ang kasalukuyang oras mula sa isang [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) server. Kapag nakuha na ang oras, maaari itong itago sa real-time clock sa Wio Terminal, upang makuha ang tamang oras sa susunod na kailanganin ito, basta't hindi mawalan ng power ang device. Magdagdag ng bagong file na pinangalanang `ntp.h` na may sumusunod na code:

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

    Hindi saklaw ng araling ito ang mga detalye ng code na ito. Tinutukoy nito ang isang function na tinatawag na `initTime` na kumukuha ng kasalukuyang oras mula sa isang NTP server at ginagamit ito upang itakda ang orasan sa Wio Terminal.

1. Buksan ang `main.cpp` file at alisin ang lahat ng code ng MQTT, kabilang ang `PubSubClient.h` header file, ang deklarasyon ng `PubSubClient` variable, ang `reconnectMQTTClient` at `createMQTTClient` mga method, pati na ang anumang tawag sa mga variable at method na ito. Code lang para kumonekta sa WiFi, kunin ang kahalumigmigan ng lupa at gumawa ng JSON document na naglalaman nito ang dapat na laman ng file na ito.

1. Idagdag ang sumusunod na `#include` mga direktiba sa itaas ng `main.cpp` file upang maisama ang mga header file para sa mga library ng IoT Hub at para maitakda ang oras:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. Idagdag ang sumusunod na tawag sa hulihan ng `setup` function upang itakda ang kasalukuyang oras:

    ```cpp
    initTime();
    ```

1. Idagdag ang sumusunod na deklarasyon ng variable sa itaas ng file, sa ilalim mismo ng mga direktiba ng include:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    Dinedeklara nito ang isang `IOTHUB_DEVICE_CLIENT_LL_HANDLE`, isang handle para sa koneksyon sa IoT Hub.

1. Sa ibaba nito, idagdag ang sumusunod na code:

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

    Dinedeklara nito ang callback function na tatawagin kapag nagbago ang status ng koneksyon sa IoT Hub, gaya ng pagkonekta o pagdiskonekta. Ipinapadala ang status sa serial port.

1. Sa ibaba nito, magdagdag ng function para kumonekta sa IoT Hub:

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

    Inihahanda ng code na ito ang code ng library ng IoT Hub, pagkatapos ay gumagawa ng koneksyon gamit ang connection string sa `config.h` header file. Nakabatay sa MQTT ang koneksyong ito. Kung mabigo ang koneksyon, ipapadala ito sa serial port - kung makita mo ito sa output, tingnan ang connection string. Panghuli, ise-set up ang callback para sa status ng koneksyon.

1. Tawagin ang function na ito sa `setup` function, sa ilalim ng tawag sa `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. Gaya rin ng MQTT client, tumatakbo ang code na ito sa iisang thread kaya kailangan nito ng oras para maproseso ang mga mensaheng ipinapadala ng hub at ipinapadala sa hub. Idagdag ang sumusunod sa itaas ng `loop` function para magawa ito:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. Buuin at i-upload ang code na ito. Makikita mo ang koneksyon sa serial monitor:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    Makikita sa output ang pagkuha ng oras mula sa NTP, kasunod ang pagkonekta ng device client. Maaaring tumagal nang ilang segundo ang pagkonekta, kaya maaaring makita mo sa output ang kahalumigmigan ng lupa habang kumokonekta ang device.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## Magpadala ng telemetry

Ngayong nakakonekta na ang iyong device, maaari kang magpadala ng telemetry sa IoT Hub sa halip na sa MQTT broker.

### Gawain - magpadala ng telemetry

1. Idagdag ang sumusunod na function sa itaas ng `setup` function:

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    Gumagawa ang code na ito ng mensahe para sa IoT Hub mula sa string na ipinasa bilang parameter, ipinapadala ito sa hub, at pagkatapos ay nililinis ang message object.

1. Tawagin ang code na ito sa `loop` function, kaagad pagkatapos ng linyang nagpapadala ng telemetry sa serial port:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## Pangasiwaan ang mga command

Kailangang mapangasiwaan ng iyong device ang command mula sa server code upang kontrolin ang relay. Ipinapadala ito bilang kahilingan sa direktang method.

## Gawain - pangasiwaan ang kahilingan sa direktang method

1. Idagdag ang sumusunod na code bago ang `connectIoTHub` function:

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

    Tinutukoy ng code na ito ang callback method na maaaring tawagin ng library ng IoT Hub kapag nakatanggap ito ng kahilingan sa direktang method. Ipinapadala ang hinihiling na method sa parameter na `method_name` . Ipinapakita ng function na ito sa serial port kung aling method ang tinawag, pagkatapos ay ino-on o ino-off ang relay depende sa pangalan ng method.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. Idagdag ang sumusunod na code sa hulihan ng `directMethodCallback` function:

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    Kailangan ng tugon ang mga kahilingan sa direktang method, at may dalawang bahagi ang tugon - tugon na teksto at return code. Gagawa ang code na ito ng resulta gaya ng sumusunod na JSON document:

    ```JSON
    {
        "Result": ""
    }
    ```

    Pagkatapos, kokopyahin ito sa parameter na `response` , at itatakda ang laki ng tugong ito sa parameter na `response_size` . Pagkatapos ay ibinabalik ng code na ito ang `IOTHUB_CLIENT_OK` upang ipakitang matagumpay na napangasiwaan ang method.

1. Ikonekta ang callback sa pamamagitan ng pagdaragdag ng sumusunod sa hulihan ng `connectIoTHub` function:

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. Tatawagin ng function na `loop` ang function na `IoTHubDeviceClient_LL_DoWork` upang iproseso ang mga event na ipinadala ng IoT Hub. Tinatawag lang ito kada 10 segundo dahil sa `delay`, kaya kada 10 segundo lang pinoproseso ang mga direktang method. Para mas maging episyente ito, maaaring hatiin ang 10 segundong pagkaantala sa maraming mas maiikling pagkaantala, at tawagin ang `IoTHubDeviceClient_LL_DoWork` sa bawat pagkakataon. Para magawa ito, idagdag ang sumusunod na code sa itaas ng `loop` function:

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

    Paulit-ulit na maglo-loop ang code na ito, tatawag sa `IoTHubDeviceClient_LL_DoWork` at maghihintay nang 100ms sa bawat pagkakataon. Gagawin ito nang kasingdaming beses na kailangan upang makapaghintay nang ayon sa tagal na tinukoy sa parameter na  `delay_time` . Nangangahulugan ito na maghihintay ang device nang hindi hihigit sa 100ms bago maproseso ang mga kahilingan sa direktang method.

1. Sa `loop` function, alisin ang tawag sa `IoTHubDeviceClient_LL_DoWork`, at palitan ang tawag sa `delay(10000)` ng sumusunod upang tawagin ang bagong function na ito:

    ```cpp
    work_delay(10000);
    ```

> 💁 Mahahanap mo ang code na ito sa [code/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) folder.

😀 Nakakonekta na ang programa mo para sa sensor ng kahalumigmigan ng lupa sa iyong IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->