# तुमचे IoT डिव्हाइस क्लाउडशी जोडा - Wio Terminal

या धड्याच्या या भागात, टेलिमेट्री पाठवण्यासाठी आणि कमांड प्राप्त करण्यासाठी तुम्ही तुमचे Wio Terminal तुमच्या IoT Hub शी जोडाल.

## तुमचे डिव्हाइस IoT Hub शी जोडा

पुढील पायरी म्हणजे तुमचे डिव्हाइस IoT Hub शी जोडणे.

### कार्य - IoT Hub शी कनेक्ट करा

1. उघडा `soil-moisture-sensor` VS Code मधील प्रकल्प

1. उघडा `platformio.ini` फाइल. काढून टाका `knolleary/PubSubClient` लायब्ररी अवलंबित्व. सार्वजनिक MQTT ब्रोकरशी कनेक्ट होण्यासाठी याचा वापर केला होता; IoT Hub शी कनेक्ट होण्यासाठी याची गरज नाही.

1. खालील लायब्ररी अवलंबित्व जोडा:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    ही `Seeed Arduino RTC` लायब्ररी Wio Terminal मधील रिअल-टाइम क्लॉकशी संवाद साधण्यासाठी कोड पुरवते आणि वेळेचा मागोवा घेण्यासाठी तिचा वापर केला जातो. उर्वरित लायब्ररी तुमच्या IoT डिव्हाइसला IoT Hub शी कनेक्ट करू देतात.

1. खालील मजकूर `platformio.ini` फाइलच्या शेवटी जोडा:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Arduino IoT Hub कोड कंपाइल करताना आवश्यक असलेला कंपायलर फ्लॅग यामुळे सेट होतो.

1. उघडा `config.h` हेडर फाइल. MQTT च्या सर्व सेटिंग्ज काढून टाका आणि डिव्हाइसच्या कनेक्शन स्ट्रिंगसाठी खालील स्थिरांक जोडा:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    बदला `<connection string>` आधी कॉपी केलेल्या तुमच्या डिव्हाइसच्या कनेक्शन स्ट्रिंगने.

1. IoT Hub शी कनेक्शनसाठी वेळेवर आधारित टोकन वापरले जाते. याचा अर्थ IoT डिव्हाइसला सध्याची वेळ माहीत असणे आवश्यक आहे. Windows, macOS किंवा Linux सारख्या ऑपरेटिंग सिस्टीमच्या विपरीत, मायक्रोकंट्रोलर इंटरनेटवरून सध्याची वेळ आपोआप समक्रमित करत नाहीत. त्यामुळे तुम्हाला सध्याची वेळ एका [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) सर्व्हरकडून मिळवण्यासाठी कोड जोडावा लागेल. वेळ मिळाल्यानंतर, ती Wio Terminal मधील रिअल-टाइम क्लॉकमध्ये साठवता येते. यामुळे डिव्हाइसची वीज खंडित झाली नसल्यास, नंतर योग्य वेळ मागवता येते. खालील कोड असलेली `ntp.h` नावाची नवीन फाइल तयार करा:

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

    या कोडचे तपशील या धड्याच्या व्याप्तीबाहेर आहेत. यात `initTime` नावाचे फंक्शन परिभाषित केले आहे, जे NTP सर्व्हरकडून सध्याची वेळ मिळवते आणि Wio Terminal वरील क्लॉक सेट करण्यासाठी ती वापरते.

1. उघडा `main.cpp` फाइल आणि सर्व MQTT कोड काढून टाका, यात `PubSubClient.h` हेडर फाइल, `PubSubClient` व्हेरिएबलची घोषणा, `reconnectMQTTClient` आणि `createMQTTClient` मेथड्स तसेच या व्हेरिएबल्स आणि मेथड्सचे कोणतेही कॉल यांचा समावेश आहे. या फाइलमध्ये फक्त WiFi शी कनेक्ट होण्यासाठी, मातीतील ओलावा मिळवण्यासाठी आणि त्यासह JSON दस्तऐवज तयार करण्यासाठीचा कोड असावा.

1. खालील `#include` डायरेक्टिव्ह्ज `main.cpp` फाइलच्या सुरुवातीला जोडा, जेणेकरून IoT Hub लायब्ररींसाठीच्या हेडर फाइल्स आणि वेळ सेट करण्यासाठीची हेडर फाइल समाविष्ट होतील:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. खालील कॉल `setup` फंक्शनच्या शेवटी जोडा, म्हणजे सध्याची वेळ सेट होईल:

    ```cpp
    initTime();
    ```

1. खालील व्हेरिएबल घोषणा फाइलच्या सुरुवातीला, include डायरेक्टिव्ह्जच्या लगेच खाली जोडा:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    यामुळे एक `IOTHUB_DEVICE_CLIENT_LL_HANDLE`घोषित होते, जे IoT Hub शी असलेल्या कनेक्शनचा हँडल आहे.

1. याच्या खाली, खालील कोड जोडा:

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

    हे कॉलबॅक फंक्शन घोषित करते. IoT Hub शी असलेल्या कनेक्शनची स्थिती बदलल्यावर, उदाहरणार्थ कनेक्ट किंवा डिस्कनेक्ट झाल्यावर, हे फंक्शन कॉल केले जाईल. स्थिती सिरियल पोर्टवर पाठवली जाते.

1. याच्या खाली, IoT Hub शी कनेक्ट होण्यासाठी फंक्शन जोडा:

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

    हा कोड प्रथम IoT Hub लायब्ररीचा कोड सुरू करतो, नंतर `config.h` हेडर फाइलमधील कनेक्शन स्ट्रिंग वापरून कनेक्शन तयार करतो. हे कनेक्शन MQTT वर आधारित आहे. कनेक्शन अयशस्वी झाल्यास, त्याची माहिती सिरियल पोर्टवर पाठवली जाते — आउटपुटमध्ये हे दिसल्यास, कनेक्शन स्ट्रिंग तपासा. शेवटी कनेक्शन स्थिती कॉलबॅक सेट केला जातो.

1. हे फंक्शन `setup` फंक्शनमध्ये, `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. MQTT क्लायंटप्रमाणेच, हा कोड एका थ्रेडवर चालतो. त्यामुळे हबकडून पाठवले जाणारे आणि हबकडे पाठवले जाणारे संदेश प्रक्रिया करण्यासाठी त्याला वेळ द्यावा लागतो. हे करण्यासाठी, `loop` फंक्शनच्या सुरुवातीला खालील मजकूर जोडा:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. हा कोड बिल्ड करून अपलोड करा. सिरियल मॉनिटरमध्ये तुम्हाला कनेक्शन दिसेल:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    आउटपुटमध्ये NTP वेळ मिळवली जात असल्याचे दिसेल आणि त्यानंतर डिव्हाइस क्लायंट कनेक्ट होताना दिसेल. कनेक्ट होण्यासाठी काही सेकंद लागू शकतात, त्यामुळे डिव्हाइस कनेक्ट होत असताना आउटपुटमध्ये मातीतील ओलावा दिसू शकतो.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## टेलिमेट्री पाठवा

आता तुमचे डिव्हाइस कनेक्ट झाले आहे, त्यामुळे MQTT ब्रोकरऐवजी IoT Hub कडे टेलिमेट्री पाठवू शकता.

### कार्य - टेलिमेट्री पाठवा

1. खालील फंक्शन `setup` फंक्शनच्या आधी जोडा:

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    हा कोड पॅरामीटर म्हणून दिलेल्या स्ट्रिंगमधून IoT Hub संदेश तयार करतो, तो हबकडे पाठवतो आणि नंतर संदेश ऑब्जेक्टची संसाधने मोकळी करतो.

1. हा कोड `loop` फंक्शनमध्ये, टेलिमेट्री सिरियल पोर्टवर पाठवणाऱ्या ओळीच्या लगेच नंतर कॉल करा:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## कमांड हाताळा

रिले नियंत्रित करण्यासाठी तुमच्या डिव्हाइसने सर्व्हर कोडकडून आलेली कमांड हाताळणे आवश्यक आहे. ही कमांड डायरेक्ट मेथड विनंती म्हणून पाठवली जाते.

## कार्य - डायरेक्ट मेथड विनंती हाताळा

1. खालील कोड `connectIoTHub` फंक्शनच्या आधी जोडा:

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

    हा कोड कॉलबॅक मेथड परिभाषित करतो. डायरेक्ट मेथड विनंती प्राप्त झाल्यावर IoT Hub लायब्ररी ही मेथड कॉल करू शकते. विनंती केलेली मेथड `method_name` पॅरामीटरमध्ये पाठवली जाते. हे फंक्शन कॉल केलेली मेथड सिरियल पोर्टवर दाखवते, त्यानंतर मेथडच्या नावानुसार रिले सुरू किंवा बंद करते.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. खालील कोड `directMethodCallback` फंक्शनच्या शेवटी जोडा:

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    डायरेक्ट मेथड विनंत्यांना प्रतिसाद आवश्यक असतो. या प्रतिसादाचे दोन भाग असतात — मजकूर स्वरूपातील प्रतिसाद आणि रिटर्न कोड. हा कोड खालील JSON दस्तऐवजाप्रमाणे निकाल तयार करेल:

    ```JSON
    {
        "Result": ""
    }
    ```

    त्यानंतर हे `response` पॅरामीटरमध्ये कॉपी केले जाते आणि या प्रतिसादाचा आकार `response_size` पॅरामीटरमध्ये सेट केला जातो. त्यानंतर हा कोड `IOTHUB_CLIENT_OK` परत करतो, जेणेकरून मेथड योग्यरीत्या हाताळली गेली हे कळते.

1. खालील मजकूर `connectIoTHub` फंक्शनच्या शेवटी जोडून कॉलबॅक जोडून घ्या:

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. हे `loop` फंक्शन IoT Hub कडून पाठवलेल्या इव्हेंट्सची प्रक्रिया करण्यासाठी `IoTHubDeviceClient_LL_DoWork` फंक्शन कॉल करेल. हे फंक्शन `delay`मुळे दर 10 सेकंदांनीच कॉल केले जाते; त्यामुळे डायरेक्ट मेथड्सची प्रक्रिया दर 10 सेकंदांनीच होते. हे अधिक कार्यक्षम करण्यासाठी, 10 सेकंदांचा विलंब अनेक लहान विलंबांमध्ये विभागता येतो आणि प्रत्येक वेळी `IoTHubDeviceClient_LL_DoWork` कॉल करता येते. हे करण्यासाठी, खालील कोड `loop` फंक्शनच्या आधी जोडा:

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

    हा कोड पुन्हा पुन्हा लूप चालवेल आणि प्रत्येक वेळी `IoTHubDeviceClient_LL_DoWork` कॉल करून 100 ms विलंब करेल. मध्ये दिलेल्या  `delay_time` पॅरामीटरमधील वेळेइतका विलंब होईपर्यंत हे असेच चालू राहील. याचा अर्थ डायरेक्ट मेथड विनंत्यांची प्रक्रिया करण्यासाठी डिव्हाइस जास्तीत जास्त 100 ms पर्यंतच थांबेल.

1. फंक्शनमध्ये, `loop` चा कॉल काढून टाका `IoTHubDeviceClient_LL_DoWork`आणि `delay(10000)` कॉलच्या जागी खालील कोड वापरून हे नवीन फंक्शन कॉल करा:

    ```cpp
    work_delay(10000);
    ```

> 💁 हा कोड तुम्हाला [कोड/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) फोल्डरमध्ये मिळेल.

😀 तुमचा मातीतील ओलावा मोजणारा सेन्सर प्रोग्राम तुमच्या IoT Hub शी कनेक्ट झाला आहे!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->