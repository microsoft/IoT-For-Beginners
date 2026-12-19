# आफ्नो IoT उपकरणलाई क्लाउडमा जडान गर्नुहोस् - Wio Terminal

यस पाठको भागमा, टेलिमेट्री पठाउन र आदेशहरू प्राप्त गर्न तपाईंले आफ्नो Wio Terminal लाई IoT Hub मा जडान गर्नुहुनेछ।

## आफ्नो उपकरणलाई IoT Hub मा जडान गर्नुहोस्

अर्को चरण भनेको आफ्नो उपकरणलाई IoT Hub मा जडान गर्नु हो।

### कार्य - IoT Hub मा जडान गर्नुहोस्

1. खोल्नुहोस् `soil-moisture-sensor` VS Code मा रहेको परियोजना

1. खोल्नुहोस् `platformio.ini` फाइल। हटाउनुहोस् `knolleary/PubSubClient` लाइब्रेरी निर्भरता। यो सार्वजनिक MQTT ब्रोकरमा जडान गर्न प्रयोग गरिएको थियो, र IoT Hub मा जडान गर्न आवश्यक छैन।

1. निम्न लाइब्रेरी निर्भरताहरू थप्नुहोस्:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    यो `Seeed Arduino RTC` लाइब्रेरीले Wio Terminal मा रहेको वास्तविक-समयको घडीसँग अन्तर्क्रिया गर्ने कोड उपलब्ध गराउँछ, जुन समय ट्र्याक गर्न प्रयोग गरिन्छ। बाँकी लाइब्रेरीहरूले तपाईंको IoT उपकरणलाई IoT Hub मा जडान गर्न अनुमति दिन्छन्।

1. को तल निम्न थप्नुहोस् `platformio.ini` फाइल:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    यसले Arduino IoT Hub कोड कम्पाइल गर्दा आवश्यक पर्ने कम्पाइलर फ्ल्याग सेट गर्छ।

1. खोल्नुहोस् `config.h` हेडर फाइल। सबै MQTT सेटिङहरू हटाएर उपकरणको जडान स्ट्रिङका लागि निम्न स्थिर मान थप्नुहोस्:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    प्रतिस्थापन गर्नुहोस् `<connection string>` यसअघि प्रतिलिपि गर्नुभएको आफ्नो उपकरणको जडान स्ट्रिङले।

1. IoT Hub सँगको जडानले समय-आधारित टोकन प्रयोग गर्छ। यसको अर्थ IoT उपकरणलाई हालको समय थाहा हुनुपर्छ। Windows, macOS वा Linux जस्ता अपरेटिङ सिस्टमहरूभन्दा फरक, माइक्रोकन्ट्रोलरहरूले इन्टरनेटबाट हालको समय स्वतः समक्रमण गर्दैनन्। त्यसैले तपाईंले हालको समय एउटा [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) सर्भरबाट प्राप्त गर्ने कोड थप्नुपर्ने हुन्छ। समय प्राप्त गरेपछि, यसलाई Wio Terminal को वास्तविक-समयको घडीमा राख्न सकिन्छ, जसले गर्दा उपकरणको बिजुली नजाने अवस्थामा पछि सही समय माग्न सकिन्छ। निम्न कोडसहित `ntp.h` नामको नयाँ फाइल थप्नुहोस्:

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

    यस कोडका विवरणहरू यस पाठको दायराभन्दा बाहिर छन्। यसले नामको एउटा प्रकार्य परिभाषित गर्छ `initTime` जसले NTP सर्भरबाट हालको समय प्राप्त गरी Wio Terminal को घडी सेट गर्न प्रयोग गर्छ।

1. खोल्नुहोस् `main.cpp` फाइल र यसमा भएको सबै MQTT कोड हटाउनुहोस्, यसमा समावेश छन् `PubSubClient.h` हेडर फाइल, यसको घोषणा `PubSubClient` चल, `reconnectMQTTClient` र `createMQTTClient` विधिहरू, अनि यी चल र विधिहरूका कुनै पनि कलहरू। यो फाइलमा WiFi मा जडान गर्ने, माटोको आर्द्रता प्राप्त गर्ने र त्यसलाई समेटेर JSON कागजात बनाउने कोड मात्र हुनुपर्छ।

1. निम्न थप्नुहोस् `#include` निर्देशनहरू `main.cpp` फाइलको सुरुमा, IoT Hub लाइब्रेरीहरूका हेडर फाइलहरू समावेश गर्न र समय सेट गर्न:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. निम्न कलको अन्त्यमा थप्नुहोस् `setup` हालको समय सेट गर्न प्रकार्य:

    ```cpp
    initTime();
    ```

1. निम्न चल घोषणा फाइलको सुरुमा, include निर्देशनहरूभन्दा ठीक तल थप्नुहोस्:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    यसले घोषणा गर्छ `IOTHUB_DEVICE_CLIENT_LL_HANDLE`, IoT Hub सँगको जडानको ह्यान्डल।

1. यसको तल निम्न कोड थप्नुहोस्:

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

    यसले IoT Hub सँगको जडानको स्थिति परिवर्तन हुँदा, जस्तै जडान गर्दा वा विच्छेद गर्दा, कल गरिने कलब्याक प्रकार्य घोषणा गर्छ। स्थिति सिरियल पोर्टमा पठाइन्छ।

1. यसको तल, IoT Hub मा जडान गर्न एउटा प्रकार्य थप्नुहोस्:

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

    यो कोडले IoT Hub लाइब्रेरीको कोड सुरु गर्छ, त्यसपछि `config.h` हेडर फाइलमा रहेको जडान स्ट्रिङ प्रयोग गरेर जडान बनाउँछ। यो जडान MQTT मा आधारित छ। जडान असफल भएमा, त्यसको जानकारी सिरियल पोर्टमा पठाइन्छ—यदि तपाईंले यो आउटपुटमा देख्नुभयो भने, जडान स्ट्रिङ जाँच्नुहोस्। अन्त्यमा, जडान स्थिति कलब्याक सेटअप गरिन्छ।

1. यो प्रकार्यलाई `setup` को तल रहेको प्रकार्यमा, कलपछि कल गर्नुहोस् `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. MQTT क्लाइन्टमा जस्तै, यो कोड एउटै थ्रेडमा चल्छ, त्यसैले हबले पठाएका र हबमा पठाइने सन्देशहरू प्रशोधन गर्न समय चाहिन्छ। यो गर्न निम्न कुरा `loop` प्रकार्यको सुरुमा थप्नुहोस्:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. यो कोड बिल्ड गरेर अपलोड गर्नुहोस्। तपाईंले सिरियल मोनिटरमा जडान देख्नुहुनेछ:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    आउटपुटमा NTP समय प्राप्त भएको, त्यसपछि उपकरण क्लाइन्ट जडान भएको देख्न सकिन्छ। जडान हुन केही सेकेन्ड लाग्न सक्छ, त्यसैले उपकरण जडान भइरहँदा आउटपुटमा माटोको आर्द्रता देखिन सक्छ।

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## टेलिमेट्री पठाउनुहोस्

अब तपाईंको उपकरण जडान भएकाले, MQTT ब्रोकरको सट्टा IoT Hub मा टेलिमेट्री पठाउन सक्नुहुन्छ।

### कार्य - टेलिमेट्री पठाउनुहोस्

1. निम्न प्रकार्य `setup` प्रकार्यभन्दा माथि थप्नुहोस्:

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    यो कोडले प्यारामिटरका रूपमा पठाइएको स्ट्रिङबाट IoT Hub सन्देश बनाउँछ, त्यसलाई हबमा पठाउँछ र त्यसपछि सन्देश वस्तु सफा गर्छ।

1. यो कोड `loop` प्रकार्यमा, टेलिमेट्री सिरियल पोर्टमा पठाउने लाइनपछि तुरुन्तै कल गर्नुहोस्:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## आदेशहरू सम्हाल्नुहोस्

रिले नियन्त्रण गर्न तपाईंको उपकरणले सर्भर कोडबाट आएको आदेश सम्हाल्नुपर्छ। यो प्रत्यक्ष विधि अनुरोधका रूपमा पठाइन्छ।

## कार्य - प्रत्यक्ष विधि अनुरोध सम्हाल्नुहोस्

1. निम्न कोड `connectIoTHub` प्रकार्यभन्दा अघि थप्नुहोस्:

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

    यो कोडले IoT Hub लाइब्रेरीले प्रत्यक्ष विधि अनुरोध प्राप्त गर्दा कल गर्न सक्ने कलब्याक विधि परिभाषित गर्छ। अनुरोध गरिएको विधि `method_name` प्यारामिटरमा पठाइन्छ। यो प्रकार्यले कल गरिएको विधि सिरियल पोर्टमा प्रिन्ट गर्छ, त्यसपछि विधिको नामअनुसार रिले खोल्छ वा बन्द गर्छ।

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. निम्न कोडको अन्त्यमा थप्नुहोस् `directMethodCallback` प्रकार्य:

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    प्रत्यक्ष विधि अनुरोधहरूलाई जवाफ चाहिन्छ, र जवाफ दुई भागमा हुन्छ—पाठका रूपमा जवाफ र रिटर्न कोड। यो कोडले निम्न JSON कागजातजस्तो नतिजा बनाउँछ:

    ```JSON
    {
        "Result": ""
    }
    ```

    त्यसपछि यसलाई `response` प्यारामिटरमा प्रतिलिपि गरिन्छ, र यो जवाफको आकार `response_size` प्यारामिटरमा सेट गरिन्छ। त्यसपछि यो कोडले फर्काउँछ `IOTHUB_CLIENT_OK` विधि सफलतापूर्वक सम्हालिएको देखाउन।

1. निम्न कुरा `connectIoTHub` प्रकार्यको अन्त्यमा थपेर कलब्याकलाई जडान गर्नुहोस्:

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. यो `loop` प्रकार्यले `IoTHubDeviceClient_LL_DoWork` प्रकार्यलाई IoT Hub बाट पठाइएका घटनाहरू प्रशोधन गर्न कल गर्नेछ। `delay`का कारण यो प्रत्येक १० सेकेन्डमा मात्र कल गरिन्छ, जसको अर्थ प्रत्यक्ष विधिहरू पनि प्रत्येक १० सेकेन्डमा मात्र प्रशोधन हुन्छन्। यसलाई अझ प्रभावकारी बनाउन, १० सेकेन्डको ढिलाइलाई धेरै छोटा ढिलाइहरूमा बाँडेर, प्रत्येक पटक `IoTHubDeviceClient_LL_DoWork` कल गर्न सकिन्छ। यसो गर्न निम्न कोड `loop` प्रकार्यभन्दा माथि थप्नुहोस्:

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

    यो कोडले बारम्बार लुप चलाउँदै `IoTHubDeviceClient_LL_DoWork` कल गर्छ र प्रत्येक पटक १०० मिलिसेकेन्ड ढिलाइ गर्छ। यसले  `delay_time` प्यारामिटरमा दिइएको समयसम्म ढिलाइ गर्न आवश्यक पर्ने पटकसम्म यसो गर्छ। यसको अर्थ प्रत्यक्ष विधि अनुरोधहरू प्रशोधन गर्न उपकरणले बढीमा १०० मिलिसेकेन्ड मात्र पर्खन्छ।

1. मा `loop` प्रकार्यबाट कल हटाउनुहोस् `IoTHubDeviceClient_LL_DoWork`र `delay(10000)` कलको सट्टा यो नयाँ प्रकार्य कल गर्न निम्न कुरा राख्नुहोस्:

    ```cpp
    work_delay(10000);
    ```

> 💁 यो कोड तपाईंले [कोड/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) फोल्डरमा फेला पार्न सक्नुहुन्छ।

😀 तपाईंको माटोको आर्द्रता सेन्सर कार्यक्रम IoT Hub मा जडान भएको छ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->