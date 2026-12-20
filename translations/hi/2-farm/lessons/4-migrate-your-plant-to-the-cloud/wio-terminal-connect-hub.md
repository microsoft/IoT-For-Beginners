# अपने IoT डिवाइस को क्लाउड से कनेक्ट करें - Wio Terminal

इस पाठ के इस भाग में, आप अपने Wio Terminal को अपने IoT Hub से कनेक्ट करेंगे, ताकि टेलीमेट्री भेज सकें और कमांड प्राप्त कर सकें।

## अपने डिवाइस को IoT Hub से कनेक्ट करें

अगला चरण अपने डिवाइस को IoT Hub से कनेक्ट करना है।

### कार्य - IoT Hub से कनेक्ट करें

1. खोलें `soil-moisture-sensor` VS Code में प्रोजेक्ट

1. खोलें `platformio.ini` फ़ाइल। हटाएँ `knolleary/PubSubClient` लाइब्रेरी पर निर्भरता। इसका उपयोग सार्वजनिक MQTT ब्रोकर से कनेक्ट करने के लिए किया गया था, और IoT Hub से कनेक्ट करने के लिए इसकी आवश्यकता नहीं है।

1. लाइब्रेरी की निम्नलिखित निर्भरताएँ जोड़ें:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    यह `Seeed Arduino RTC` लाइब्रेरी Wio Terminal में रियल-टाइम क्लॉक के साथ इंटरैक्ट करने के लिए कोड देती है, जिसका उपयोग समय का हिसाब रखने के लिए होता है। बाकी लाइब्रेरी आपके IoT डिवाइस को IoT Hub से कनेक्ट करने देती हैं।

1. निम्नलिखित को `platformio.ini` फ़ाइल के अंत में जोड़ें:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    यह एक कंपाइलर फ़्लैग सेट करता है, जो Arduino IoT Hub कोड को कंपाइल करते समय आवश्यक होता है।

1. खोलें `config.h` हेडर फ़ाइल। MQTT की सभी सेटिंग हटाएँ और डिवाइस कनेक्शन स्ट्रिंग के लिए निम्नलिखित कॉन्स्टेंट जोड़ें:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    बदलें `<connection string>` इसे अपने डिवाइस की उस कनेक्शन स्ट्रिंग से, जिसे आपने पहले कॉपी किया था।

1. IoT Hub से कनेक्शन में समय-आधारित टोकन का उपयोग होता है। इसका अर्थ है कि IoT डिवाइस को वर्तमान समय पता होना चाहिए। Windows, macOS या Linux जैसे ऑपरेटिंग सिस्टमों के विपरीत, माइक्रोकंट्रोलर इंटरनेट पर वर्तमान समय को अपने-आप सिंक्रनाइज़ नहीं करते। इसका अर्थ है कि आपको वर्तमान समय प्राप्त करने के लिए किसी [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) सर्वर से कोड जोड़ना होगा। समय प्राप्त हो जाने के बाद, इसे Wio Terminal की रियल-टाइम क्लॉक में संग्रहीत किया जा सकता है, जिससे बाद में सही समय माँगा जा सकेगा, बशर्ते डिवाइस की बिजली न गई हो। निम्नलिखित कोड के साथ `ntp.h` नाम की एक नई फ़ाइल जोड़ें:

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

    इस कोड का विवरण इस पाठ के दायरे से बाहर है। यह `initTime` नाम का एक फ़ंक्शन परिभाषित करता है, जो NTP सर्वर से वर्तमान समय प्राप्त करता है और उसका उपयोग Wio Terminal की घड़ी सेट करने के लिए करता है।

1. खोलें `main.cpp` फ़ाइल और इसमें मौजूद सभी MQTT कोड हटाएँ, जिनमें शामिल हैं `PubSubClient.h` हेडर फ़ाइल, `PubSubClient` वेरिएबल की घोषणा, `reconnectMQTTClient` और `createMQTTClient` मेथड, तथा इन वेरिएबलों और मेथड के सभी कॉल। इस फ़ाइल में केवल WiFi से कनेक्ट होने, मिट्टी की नमी प्राप्त करने और उसके साथ JSON दस्तावेज़ बनाने का कोड होना चाहिए।

1. निम्नलिखित `#include` डायरेक्टिव को `main.cpp` फ़ाइल के शीर्ष पर जोड़ें, ताकि IoT Hub लाइब्रेरी और समय सेट करने के लिए हेडर फ़ाइलें शामिल की जा सकें:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. निम्नलिखित कॉल को `setup` फ़ंक्शन के अंत में जोड़ें, ताकि वर्तमान समय सेट हो जाए:

    ```cpp
    initTime();
    ```

1. निम्नलिखित वेरिएबल घोषणा को फ़ाइल के शीर्ष पर, include डायरेक्टिव के ठीक नीचे जोड़ें:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    यह एक `IOTHUB_DEVICE_CLIENT_LL_HANDLE`घोषित करता है, जो IoT Hub से कनेक्शन का हैंडल है।

1. इसके नीचे, निम्नलिखित कोड जोड़ें:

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

    यह एक कॉलबैक फ़ंक्शन घोषित करता है, जिसे IoT Hub से कनेक्शन की स्थिति बदलने पर, जैसे कनेक्ट या डिस्कनेक्ट होने पर, कॉल किया जाएगा। स्थिति सीरियल पोर्ट पर भेजी जाती है।

1. इसके नीचे, IoT Hub से कनेक्ट करने के लिए एक फ़ंक्शन जोड़ें:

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

    यह कोड IoT Hub लाइब्रेरी कोड को इनिशियलाइज़ करता है, फिर `config.h` हेडर फ़ाइल में मौजूद कनेक्शन स्ट्रिंग का उपयोग करके कनेक्शन बनाता है। यह कनेक्शन MQTT पर आधारित है। यदि कनेक्शन विफल होता है, तो इसकी सूचना सीरियल पोर्ट पर भेजी जाती है—यदि आपको आउटपुट में यह दिखाई दे, तो कनेक्शन स्ट्रिंग जाँचें। अंत में, कनेक्शन स्थिति कॉलबैक सेट अप किया जाता है।

1. इस फ़ंक्शन को `setup` फ़ंक्शन में, `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. MQTT क्लाइंट की तरह ही, यह कोड एक ही थ्रेड पर चलता है, इसलिए इसे हब द्वारा भेजे गए और हब को भेजे जाने वाले संदेशों को संसाधित करने के लिए समय चाहिए। ऐसा करने के लिए, निम्नलिखित को `loop` फ़ंक्शन के शीर्ष पर जोड़ें:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. इस कोड को बिल्ड करके अपलोड करें। आपको सीरियल मॉनिटर में कनेक्शन दिखाई देगा:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    आउटपुट में आप देख सकते हैं कि NTP समय प्राप्त किया जा रहा है, जिसके बाद डिवाइस क्लाइंट कनेक्ट होता है। कनेक्ट होने में कुछ सेकंड लग सकते हैं, इसलिए डिवाइस के कनेक्ट होते समय आपको आउटपुट में मिट्टी की नमी दिखाई दे सकती है।

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## टेलीमेट्री भेजें

अब जब आपका डिवाइस कनेक्ट हो गया है, तो आप MQTT ब्रोकर के बजाय IoT Hub को टेलीमेट्री भेज सकते हैं।

### कार्य - टेलीमेट्री भेजें

1. निम्नलिखित फ़ंक्शन को `setup` फ़ंक्शन के ऊपर जोड़ें:

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    यह कोड पैरामीटर के रूप में दी गई स्ट्रिंग से IoT Hub संदेश बनाता है, उसे हब को भेजता है, और फिर संदेश ऑब्जेक्ट को साफ़ करता है।

1. इस कोड को `loop` फ़ंक्शन में, उस पंक्ति के ठीक बाद कॉल करें जहाँ टेलीमेट्री सीरियल पोर्ट पर भेजी जाती है:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## कमांड संभालें

रिले को नियंत्रित करने के लिए आपके डिवाइस को सर्वर कोड से आने वाली कमांड संभालनी होगी। यह डायरेक्ट मेथड अनुरोध के रूप में भेजी जाती है।

## कार्य - डायरेक्ट मेथड अनुरोध संभालें

1. निम्नलिखित कोड को `connectIoTHub` फ़ंक्शन से पहले जोड़ें:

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

    यह कोड एक कॉलबैक मेथड परिभाषित करता है, जिसे डायरेक्ट मेथड अनुरोध प्राप्त होने पर IoT Hub लाइब्रेरी कॉल कर सकती है। अनुरोधित मेथड को `method_name` पैरामीटर में भेजा जाता है। यह फ़ंक्शन कॉल किए गए मेथड को सीरियल पोर्ट पर प्रिंट करता है, फिर मेथड के नाम के अनुसार रिले को चालू या बंद करता है।

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. निम्नलिखित कोड को `directMethodCallback` फ़ंक्शन के अंत में जोड़ें:

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    डायरेक्ट मेथड अनुरोधों के लिए प्रतिक्रिया आवश्यक होती है, और प्रतिक्रिया के दो भाग होते हैं—पाठ के रूप में एक उत्तर और एक रिटर्न कोड। यह कोड निम्नलिखित JSON दस्तावेज़ जैसा परिणाम बनाएगा:

    ```JSON
    {
        "Result": ""
    }
    ```

    इसके बाद इसे `response` पैरामीटर में कॉपी किया जाता है, और इस प्रतिक्रिया का आकार `response_size` पैरामीटर में सेट किया जाता है। फिर यह कोड `IOTHUB_CLIENT_OK` लौटाता है, जो दिखाता है कि मेथड सही ढंग से संभाला गया।

1. कॉलबैक को जोड़ने के लिए, निम्नलिखित को `connectIoTHub` फ़ंक्शन के अंत में जोड़ें:

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. यह `loop` फ़ंक्शन, IoT Hub द्वारा भेजे गए इवेंट संसाधित करने के लिए `IoTHubDeviceClient_LL_DoWork` फ़ंक्शन को कॉल करेगा। इसे हर 10 सेकंड में ही कॉल किया जाता है, क्योंकि `delay`है; इसका अर्थ है कि डायरेक्ट मेथड केवल हर 10 सेकंड में संसाधित होते हैं। इसे अधिक कुशल बनाने के लिए, 10 सेकंड की देरी को कई छोटी देरी के रूप में लागू किया जा सकता है और हर बार `IoTHubDeviceClient_LL_DoWork` कॉल किया जा सकता है। ऐसा करने के लिए, निम्नलिखित को `loop` फ़ंक्शन के ऊपर जोड़ें:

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

    यह कोड बार-बार लूप करेगा और `IoTHubDeviceClient_LL_DoWork` को कॉल करके हर बार 100 ms की देरी करेगा। यह उतनी बार ऐसा करेगा जितनी बार  `delay_time` पैरामीटर में दी गई अवधि तक देरी करने के लिए आवश्यक हो। इसका अर्थ है कि डायरेक्ट मेथड अनुरोधों को संसाधित करने के लिए डिवाइस अधिकतम 100 ms तक प्रतीक्षा करेगा।

1. में `loop` कॉल हटाएँ `IoTHubDeviceClient_LL_DoWork`और `delay(10000)` कॉल के स्थान पर इस नए फ़ंक्शन को कॉल करने के लिए निम्नलिखित जोड़ें:

    ```cpp
    work_delay(10000);
    ```

> 💁 आपको यह कोड [कोड/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) फ़ोल्डर में मिल सकता है।

😀 आपका मिट्टी की नमी मापने वाला सेंसर प्रोग्राम आपके IoT Hub से कनेक्ट हो गया है!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->