# உங்கள் IoT சாதனத்தை மேகத்துடன் இணைக்கவும் - Wio Terminal

இந்தப் பாடத்தின் இந்தப் பகுதியில், டெலிமெட்ரியை அனுப்பவும் கட்டளைகளைப் பெறவும் உங்கள் Wio Terminal-ஐ IoT Hub-உடன் இணைப்பீர்கள்.

## உங்கள் சாதனத்தை IoT Hub-உடன் இணைக்கவும்

அடுத்த படியாக உங்கள் சாதனத்தை IoT Hub-உடன் இணைக்க வேண்டும்.

### பணி - IoT Hub-உடன் இணைத்தல்

1. திறக்கவும் `soil-moisture-sensor` VS Code-இல் உள்ள திட்டத்தை

1. திறக்கவும் `platformio.ini` கோப்பை. இதை நீக்கவும் `knolleary/PubSubClient` நூலகச் சார்பு. பொது MQTT தரகருடன் இணைக்க இது பயன்படுத்தப்பட்டது; IoT Hub-உடன் இணைக்க இது தேவையில்லை.

1. பின்வரும் நூலகச் சார்புகளைச் சேர்க்கவும்:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    இந்த `Seeed Arduino RTC` நூலகம், Wio Terminal-இல் உள்ள நிகழ்நேரக் கடிகாரத்துடன் தொடர்புகொள்வதற்கான குறியீட்டை வழங்குகிறது; இது நேரத்தைக் கண்காணிக்கப் பயன்படுகிறது. மீதமுள்ள நூலகங்கள் உங்கள் IoT சாதனத்தை IoT Hub-உடன் இணைக்க உதவுகின்றன.

1. பின்வருவதை `platformio.ini` கோப்பின் இறுதியில் சேர்க்கவும்:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Arduino IoT Hub குறியீட்டைத் தொகுக்கும்போது தேவைப்படும் கம்பைலர் கொடியை இது அமைக்கிறது.

1. திறக்கவும் `config.h` தலைப்புக் கோப்பு. MQTT அமைப்புகள் அனைத்தையும் நீக்கி, சாதனத்தின் இணைப்புச் சரத்திற்கான பின்வரும் மாறிலியைச் சேர்க்கவும்:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    மாற்றவும் `<connection string>` முன்னர் நகலெடுத்த உங்கள் சாதனத்திற்கான இணைப்புச் சரத்துடன்.

1. IoT Hub-உடனான இணைப்பு நேரத்தை அடிப்படையாகக் கொண்ட டோக்கனைப் பயன்படுத்துகிறது. அதாவது IoT சாதனம் தற்போதைய நேரத்தை அறிந்திருக்க வேண்டும். Windows, macOS அல்லது Linux போன்ற இயக்க முறைமைகளைப் போலல்லாமல், மைக்ரோகண்ட்ரோலர்கள் இணையம் வழியாகத் தற்போதைய நேரத்தைத் தானாக ஒத்திசைப்பதில்லை. எனவே தற்போதைய நேரத்தைப் பெற, ஒரு [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) சேவையகத்திலிருந்து பெறுவதற்கான குறியீட்டைச் சேர்க்க வேண்டும். நேரம் பெறப்பட்டதும், அதை Wio Terminal-இல் உள்ள நிகழ்நேரக் கடிகாரத்தில் சேமிக்கலாம். இதனால், சாதனத்தின் மின்சாரம் துண்டிக்கப்படாமல் இருந்தால், பின்னர் சரியான நேரத்தைக் கோர முடியும். பின்வரும் குறியீட்டைக் கொண்ட `ntp.h` என்ற புதிய கோப்பைச் சேர்க்கவும்:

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

    இந்தக் குறியீட்டின் விவரங்கள் இந்தப் பாடத்தின் வரம்புக்கு அப்பாற்பட்டவை. இது `initTime` என்ற செயல்பாட்டை வரையறுக்கிறது; அது NTP சேவையகத்திலிருந்து தற்போதைய நேரத்தைப் பெற்று, Wio Terminal-இல் உள்ள கடிகாரத்தை அமைக்கிறது.

1. திறக்கவும் `main.cpp` கோப்பை; பின்வருவன உள்ளிட்ட MQTT குறியீடு அனைத்தையும் நீக்கவும்: `PubSubClient.h` தலைப்புக் கோப்பு, `PubSubClient` மாறியின் அறிவிப்பு, `reconnectMQTTClient` மற்றும் `createMQTTClient` செயல்பாடுகள், அத்துடன் இந்த மாறிகள் மற்றும் செயல்பாடுகளுக்கான எந்த அழைப்புகளும். இந்தக் கோப்பில் WiFi-உடன் இணைவதற்கும், மண்ணின் ஈரப்பதத்தைப் பெறுவதற்கும், அதைக் கொண்டு JSON ஆவணத்தை உருவாக்குவதற்குமான குறியீடு மட்டுமே இருக்க வேண்டும்.

1. பின்வரும் `#include` கட்டளைகளை `main.cpp` கோப்பின் தொடக்கத்தில் சேர்த்து, IoT Hub நூலகங்களுக்கான தலைப்புக் கோப்புகளையும் நேரத்தை அமைப்பதற்கான கோப்புகளையும் இணைக்கவும்:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. பின்வரும் அழைப்பை `setup` செயல்பாட்டின் இறுதியில் சேர்த்து தற்போதைய நேரத்தை அமைக்கவும்:

    ```cpp
    initTime();
    ```

1. பின்வரும் மாறி அறிவிப்பை, include கட்டளைகளுக்குக் கீழே கோப்பின் தொடக்கத்தில் சேர்க்கவும்:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    இது ஒரு `IOTHUB_DEVICE_CLIENT_LL_HANDLE`ஐ அறிவிக்கிறது; இது IoT Hub-உடனான இணைப்பைக் கையாளும் சுட்டி ஆகும்.

1. இதற்குக் கீழே பின்வரும் குறியீட்டைச் சேர்க்கவும்:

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

    IoT Hub-உடனான இணைப்பின் நிலை மாறும்போது, எடுத்துக்காட்டாக இணைக்கப்படும்போது அல்லது துண்டிக்கப்படும்போது, அழைக்கப்படும் பின்னூட்டச் செயல்பாட்டை இது அறிவிக்கிறது. நிலை தொடர் துறைமுகத்துக்கு அனுப்பப்படும்.

1. இதற்குக் கீழே, IoT Hub-உடன் இணைப்பதற்கான செயல்பாட்டைச் சேர்க்கவும்:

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

    இந்தக் குறியீடு IoT Hub நூலகக் குறியீட்டைத் தொடங்கி, பின்னர் `config.h` தலைப்புக் கோப்பிலுள்ள இணைப்புச் சரத்தைப் பயன்படுத்தி ஒரு இணைப்பை உருவாக்குகிறது. இந்த இணைப்பு MQTT-ஐ அடிப்படையாகக் கொண்டது. இணைப்பு தோல்வியடைந்தால், அது தொடர் துறைமுகத்துக்கு அனுப்பப்படும் — வெளியீட்டில் இதைக் கண்டால், இணைப்புச் சரியைச் சரிபார்க்கவும். இறுதியாக, இணைப்பு நிலை பின்னூட்டம் அமைக்கப்படுகிறது.

1. இந்தச் செயல்பாட்டை `setup` செயல்பாட்டில் உள்ள அழைப்புக்குக் கீழே அழைக்கவும் `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. MQTT கிளையண்டைப் போலவே, இந்தக் குறியீடும் ஒரே திரியில் இயங்குகிறது. எனவே, மையத்தால் அனுப்பப்படும் மற்றும் மையத்துக்கு அனுப்பப்படும் செய்திகளைச் செயலாக்க அதற்கு நேரம் தேவை. இதைச் செய்ய, பின்வருவதை `loop` செயல்பாட்டின் தொடக்கத்தில் சேர்க்கவும்:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. இந்தக் குறியீட்டை உருவாக்கி பதிவேற்றவும். தொடர் கண்காணியில் இணைப்பைக் காண்பீர்கள்:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    வெளியீட்டில், NTP நேரம் பெறப்படுவதையும் அதைத் தொடர்ந்து சாதனக் கிளையண்ட் இணைவதையும் காணலாம். இணைக்கச் சில வினாடிகள் ஆகலாம்; எனவே சாதனம் இணையும் நேரத்தில் வெளியீட்டில் மண்ணின் ஈரப்பதத்தைக் காணக்கூடும்.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## டெலிமெட்ரியை அனுப்புதல்

இப்போது உங்கள் சாதனம் இணைக்கப்பட்டுள்ளதால், MQTT தரகருக்குப் பதிலாக IoT Hub-க்கு டெலிமெட்ரியை அனுப்பலாம்.

### பணி - டெலிமெட்ரியை அனுப்புதல்

1. பின்வரும் செயல்பாட்டை இதற்கு மேலே சேர்க்கவும் `setup` செயல்பாடு:

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    இந்தக் குறியீடு அளவுருவாக அனுப்பப்பட்ட சரத்திலிருந்து IoT Hub செய்தியை உருவாக்கி, அதை மையத்துக்கு அனுப்பி, பின்னர் செய்திப் பொருளைச் சுத்தப்படுத்துகிறது.

1. இந்தக் குறியீட்டை `loop` செயல்பாட்டில், டெலிமெட்ரி தொடர் துறைமுகத்துக்கு அனுப்பப்படும் வரிக்குப் பிறகு அழைக்கவும்:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## கட்டளைகளைக் கையாளுதல்

ரிலேவைக் கட்டுப்படுத்த, சேவையகக் குறியீட்டிலிருந்து வரும் கட்டளையை உங்கள் சாதனம் கையாள வேண்டும். இது நேரடி முறை கோரிக்கையாக அனுப்பப்படுகிறது.

## பணி - நேரடி முறை கோரிக்கையைக் கையாளுதல்

1. பின்வரும் குறியீட்டை இதற்கு முன் சேர்க்கவும் `connectIoTHub` செயல்பாடு:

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

    நேரடி முறை கோரிக்கையைப் பெறும்போது IoT Hub நூலகம் அழைக்கக்கூடிய பின்னூட்ட முறையை இந்தக் குறியீடு வரையறுக்கிறது. கோரப்படும் முறை `method_name` அளவுருவில் அனுப்பப்படுகிறது. இந்தச் செயல்பாடு அழைக்கப்பட்ட முறையைத் தொடர் துறைமுகத்தில் அச்சிட்டு, முறையின் பெயரைப் பொறுத்து ரிலேவை இயக்குகிறது அல்லது அணைக்கிறது.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. பின்வரும் குறியீட்டை `directMethodCallback` செயல்பாட்டின் இறுதியில் சேர்க்கவும்:

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    நேரடி முறை கோரிக்கைகளுக்குப் பதில் தேவை; அந்தப் பதில் இரண்டு பகுதிகளைக் கொண்டது — உரையாக ஒரு பதிலும், திரும்பும் குறியீடும். இந்தக் குறியீடு பின்வரும் JSON ஆவணத்தைப் போன்ற முடிவை உருவாக்கும்:

    ```JSON
    {
        "Result": ""
    }
    ```

    பின்னர் இது `response` அளவுருவில் நகலெடுக்கப்பட்டு, இந்தப் பதிலின் அளவு `response_size` அளவுருவில் அமைக்கப்படும். பின்னர் இந்தக் குறியீடு `IOTHUB_CLIENT_OK` என்ற மதிப்பைத் திருப்பி அனுப்பி, முறை சரியாகக் கையாளப்பட்டதைக் காட்டுகிறது.

1. பின்வருவதை `connectIoTHub` செயல்பாட்டின் இறுதியில் சேர்த்து, பின்னூட்டத்தை இணைக்கவும்:

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. இந்த `loop` செயல்பாடு `IoTHubDeviceClient_LL_DoWork` செயல்பாட்டை அழைத்து, IoT Hub அனுப்பும் நிகழ்வுகளைச் செயலாக்கும். இது ஒவ்வொரு 10 வினாடிகளுக்கு ஒருமுறை மட்டுமே அழைக்கப்படுகிறது; ஏனெனில் `delay`இதனால் நேரடி முறைகள் ஒவ்வொரு 10 வினாடிகளுக்கு ஒருமுறை மட்டுமே செயலாக்கப்படுகின்றன. இதை மேலும் திறமையாக்க, 10 வினாடித் தாமதத்தைப் பல சிறிய தாமதங்களாகப் பிரித்து, ஒவ்வொரு முறையும் `IoTHubDeviceClient_LL_DoWork` அழைக்கலாம். இதைச் செய்ய, பின்வரும் குறியீட்டை `loop` செயல்பாட்டுக்கு மேலே சேர்க்கவும்:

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

    இந்தக் குறியீடு மீண்டும் மீண்டும் சுழன்று, ஒவ்வொரு முறையும் `IoTHubDeviceClient_LL_DoWork` ஐ அழைத்து 100 மில்லிவினாடிகள் தாமதிக்கும். இதில் உள்ள  `delay_time` அளவுருவில் கொடுக்கப்பட்ட நேரத்திற்குத் தாமதிக்கத் தேவையான அளவு முறை இது தொடரும். இதனால், நேரடி முறை கோரிக்கைகளைச் செயலாக்குவதற்கு சாதனம் அதிகபட்சம் 100 மில்லிவினாடிகள் மட்டுமே காத்திருக்கும்.

1. இந்த `loop` செயல்பாட்டில், இதற்கான அழைப்பை நீக்கவும் `IoTHubDeviceClient_LL_DoWork`; மேலும், `delay(10000)` அழைப்புக்குப் பதிலாக இந்தப் புதிய செயல்பாட்டை அழைக்கப் பின்வருவதைச் சேர்க்கவும்:

    ```cpp
    work_delay(10000);
    ```

> 💁 இந்தக் குறியீட்டை [குறியீட்டு/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) கோப்புறையில் காணலாம்.

😀 உங்கள் மண்ணின் ஈரப்பத உணர்விக் நிரல் IoT Hub-உடன் இணைக்கப்பட்டுள்ளது!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**மறுப்பு**:
இந்த ஆவணம் AI மொழிபெயர்ப்பு சேவை [Co-op Translator](https://github.com/Azure/co-op-translator) பயன்படுத்தி மொழிபெயர்க்கப்பட்டுள்ளது. நாங்கள் துல்லியத்திற்காக முயற்சி செய்துள்ளோம், ஆனால் தானாக செய்யப்படும் மொழிபெயர்ப்புகளில் பிழைகள் அல்லது தவறுகள் இருக்கலாம் என்பதை கவனத்தில் கொள்ளவும். அசல் ஆவணம் அதன் தாய்மொழியில் அதிகாரப்பூர்வ ஆதாரமாக கருதப்பட வேண்டும். முக்கியமான தகவல்களுக்கு, தொழில்நுட்பமான மனித மொழிபெயர்ப்பு பரிந்துரைக்கப்படுகிறது. இந்த மொழிபெயர்ப்பைப் பயன்படுத்துவதால் ஏற்படும் எந்த தவறான புரிதல்கள் அல்லது தவறான விளக்கத்திற்கும் நாங்கள் பொறுப்பில்வில்லை.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->