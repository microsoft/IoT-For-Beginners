# ನಿಮ್ಮ IoT ಸಾಧನವನ್ನು ಕ್ಲೌಡ್‌ಗೆ ಸಂಪರ್ಕಿಸಿ - Wio Terminal

ಈ ಪಾಠದ ಭಾಗದಲ್ಲಿ, ಟೆಲಿಮೆಟ್ರಿ ಕಳುಹಿಸಲು ಮತ್ತು ಆಜ್ಞೆಗಳನ್ನು ಸ್ವೀಕರಿಸಲು ನಿಮ್ಮ Wio Terminal ಅನ್ನು IoT Hub ಗೆ ಸಂಪರ್ಕಿಸುತ್ತೀರಿ.

## ನಿಮ್ಮ ಸಾಧನವನ್ನು IoT Hub ಗೆ ಸಂಪರ್ಕಿಸಿ

ಮುಂದಿನ ಹಂತವೆಂದರೆ ನಿಮ್ಮ ಸಾಧನವನ್ನು IoT Hub ಗೆ ಸಂಪರ್ಕಿಸುವುದು.

### ಕಾರ್ಯ - IoT Hub ಗೆ ಸಂಪರ್ಕಿಸಿ

1. ಇದನ್ನು ತೆರೆಯಿರಿ `soil-moisture-sensor` VS Code ನಲ್ಲಿ ಯೋಜನೆ

1. ಇದನ್ನು ತೆರೆಯಿರಿ `platformio.ini` ಫೈಲ್. ತೆಗೆದುಹಾಕಿ `knolleary/PubSubClient` ಲೈಬ್ರರಿ ಅವಲಂಬನೆ. ಸಾರ್ವಜನಿಕ MQTT ಬ್ರೋಕರ್‌ಗೆ ಸಂಪರ್ಕಿಸಲು ಇದನ್ನು ಬಳಸಲಾಗಿತ್ತು ಮತ್ತು IoT Hub ಗೆ ಸಂಪರ್ಕಿಸಲು ಇದರ ಅಗತ್ಯವಿಲ್ಲ.

1. ಕೆಳಗಿನ ಲೈಬ್ರರಿ ಅವಲಂಬನೆಗಳನ್ನು ಸೇರಿಸಿ:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    ಈ `Seeed Arduino RTC` ಲೈಬ್ರರಿಯು Wio Terminal ನಲ್ಲಿನ ನೈಜ-ಸಮಯದ ಗಡಿಯಾರದೊಂದಿಗೆ ಸಂವಹನ ನಡೆಸುವ ಕೋಡ್ ಅನ್ನು ಒದಗಿಸುತ್ತದೆ; ಸಮಯವನ್ನು ಗಮನದಲ್ಲಿಡಲು ಇದನ್ನು ಬಳಸಲಾಗುತ್ತದೆ. ಉಳಿದ ಲೈಬ್ರರಿಗಳು ನಿಮ್ಮ IoT ಸಾಧನವನ್ನು IoT Hub ಗೆ ಸಂಪರ್ಕಿಸಲು ಅನುಮತಿಸುತ್ತವೆ.

1. ಇದನ್ನು ಕೆಳಭಾಗಕ್ಕೆ ಸೇರಿಸಿ `platformio.ini` ಫೈಲ್:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    ಇದು Arduino IoT Hub ಕೋಡ್ ಅನ್ನು ಕಂಪೈಲ್ ಮಾಡುವಾಗ ಅಗತ್ಯವಿರುವ ಕಂಪೈಲರ್ ಫ್ಲ್ಯಾಗ್ ಅನ್ನು ಹೊಂದಿಸುತ್ತದೆ.

1. ಇದನ್ನು ತೆರೆಯಿರಿ `config.h` ಹೆಡರ್ ಫೈಲ್. ಎಲ್ಲಾ MQTT ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ತೆಗೆದುಹಾಕಿ ಮತ್ತು ಸಾಧನದ ಸಂಪರ್ಕ ಸ್ಟ್ರಿಂಗ್‌ಗಾಗಿ ಕೆಳಗಿನ ಸ್ಥಿರಾಂಕವನ್ನು ಸೇರಿಸಿ:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    ಇದನ್ನು ಬದಲಾಯಿಸಿ `<connection string>` ನೀವು ಮೊದಲು ನಕಲಿಸಿದ ನಿಮ್ಮ ಸಾಧನದ ಸಂಪರ್ಕ ಸ್ಟ್ರಿಂಗ್‌ನೊಂದಿಗೆ.

1. IoT Hub ಗೆ ಸಂಪರ್ಕವು ಸಮಯಾಧಾರಿತ ಟೋಕನ್ ಅನ್ನು ಬಳಸುತ್ತದೆ. ಅಂದರೆ, IoT ಸಾಧನಕ್ಕೆ ಪ್ರಸ್ತುತ ಸಮಯ ತಿಳಿದಿರಬೇಕು. Windows, macOS ಅಥವಾ Linux ನಂತಹ ಆಪರೇಟಿಂಗ್ ಸಿಸ್ಟಮ್‌ಗಳಿಗಿಂತ ಭಿನ್ನವಾಗಿ, ಮೈಕ್ರೋಕಂಟ್ರೋಲರ್‌ಗಳು ಪ್ರಸ್ತುತ ಸಮಯವನ್ನು ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಸಿಂಕ್ ಮಾಡುವುದಿಲ್ಲ. ಆದ್ದರಿಂದ, ಪ್ರಸ್ತುತ ಸಮಯವನ್ನು ಪಡೆಯಲು ನೀವು [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) ಸರ್ವರ್‌ನಿಂದ ಪಡೆಯುವ ಕೋಡ್ ಸೇರಿಸಬೇಕಾಗುತ್ತದೆ. ಸಮಯವನ್ನು ಪಡೆದ ನಂತರ, ಅದನ್ನು Wio Terminal ನ ನೈಜ-ಸಮಯದ ಗಡಿಯಾರದಲ್ಲಿ ಸಂಗ್ರಹಿಸಬಹುದು. ಇದರಿಂದ ಸಾಧನದ ವಿದ್ಯುತ್ ಕಡಿತವಾಗದಿದ್ದರೆ, ಮುಂದಿನ ದಿನಾಂಕದಲ್ಲಿಯೂ ಸರಿಯಾದ ಸಮಯವನ್ನು ಪಡೆಯಬಹುದು. ಕೆಳಗಿನ ಕೋಡ್‌ನೊಂದಿಗೆ ಹೊಸ ಫೈಲ್ ರಚಿಸಿ: `ntp.h` ಕೆಳಗಿನ ಕೋಡ್‌ನೊಂದಿಗೆ:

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

    ಈ ಕೋಡ್‌ನ ವಿವರಗಳು ಈ ಪಾಠದ ವ್ಯಾಪ್ತಿಗೆ ಮೀರಿವೆ. ಇದು ಎಂಬ ಕಾರ್ಯವನ್ನು ವ್ಯಾಖ್ಯಾನಿಸುತ್ತದೆ `initTime` ಇದು NTP ಸರ್ವರ್‌ನಿಂದ ಪ್ರಸ್ತುತ ಸಮಯವನ್ನು ಪಡೆದು, Wio Terminal ನ ಗಡಿಯಾರವನ್ನು ಹೊಂದಿಸಲು ಬಳಸುತ್ತದೆ.

1. ಇದನ್ನು ತೆರೆಯಿರಿ `main.cpp` ಫೈಲ್ ಮತ್ತು ಎಲ್ಲಾ MQTT ಕೋಡ್‌ಗಳನ್ನು ತೆಗೆದುಹಾಕಿ; ಇದರಲ್ಲಿ `PubSubClient.h` ಹೆಡರ್ ಫೈಲ್, `PubSubClient` ಚರದ ಘೋಷಣೆ, `reconnectMQTTClient` ಮತ್ತು `createMQTTClient` ವಿಧಾನಗಳು ಹಾಗೂ ಈ ಚರಗಳು ಮತ್ತು ವಿಧಾನಗಳಿಗೆ ಇರುವ ಎಲ್ಲಾ ಕರೆಗಳು ಸೇರಿವೆ. ಈ ಫೈಲ್‌ನಲ್ಲಿ WiFi ಗೆ ಸಂಪರ್ಕಿಸುವ, ಮಣ್ಣಿನ ತೇವಾಂಶವನ್ನು ಪಡೆಯುವ ಮತ್ತು ಅದನ್ನು ಹೊಂದಿರುವ JSON ದಾಖಲೆಯನ್ನು ರಚಿಸುವ ಕೋಡ್ ಮಾತ್ರ ಇರಬೇಕು.

1. ಕೆಳಗಿನವುಗಳನ್ನು ಸೇರಿಸಿ `#include` ನಿರ್ದೇಶನಗಳನ್ನು ಇದರ ಮೇಲ್ಭಾಗಕ್ಕೆ `main.cpp` ಫೈಲ್; IoT Hub ಲೈಬ್ರರಿಗಳಿಗಾಗಿ ಮತ್ತು ಸಮಯ ಹೊಂದಿಸಲು ಹೆಡರ್ ಫೈಲ್‌ಗಳನ್ನು ಸೇರಿಸಲು:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. ಕೆಳಗಿನ ಕರೆಯನ್ನು ಇದರ ಕೊನೆಯಲ್ಲಿ ಸೇರಿಸಿ `setup` ಪ್ರಸ್ತುತ ಸಮಯವನ್ನು ಹೊಂದಿಸಲು ಕಾರ್ಯ:

    ```cpp
    initTime();
    ```

1. ಕೆಳಗಿನ ಚರ ಘೋಷಣೆಯನ್ನು ಫೈಲ್‌ನ ಮೇಲ್ಭಾಗದಲ್ಲಿ, include ನಿರ್ದೇಶನಗಳ ಕೆಳಗೆ ಸೇರಿಸಿ:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    ಇದು ಒಂದು `IOTHUB_DEVICE_CLIENT_LL_HANDLE`ಘೋಷಿಸುತ್ತದೆ; ಇದು IoT Hub ಗೆ ಸಂಪರ್ಕದ ಹ್ಯಾಂಡಲ್ ಆಗಿದೆ.

1. ಇದರ ಕೆಳಗೆ, ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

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

    ಇದು IoT Hub ಗೆ ಸಂಪರ್ಕದ ಸ್ಥಿತಿಯಲ್ಲಿ ಬದಲಾವಣೆ ಸಂಭವಿಸಿದಾಗ, ಉದಾಹರಣೆಗೆ ಸಂಪರ್ಕಿಸುವಾಗ ಅಥವಾ ಸಂಪರ್ಕ ಕಡಿತಗೊಳ್ಳುವಾಗ, ಕರೆಯಲಾಗುವ ಕಾಲ್‌ಬ್ಯಾಕ್ ಕಾರ್ಯವನ್ನು ಘೋಷಿಸುತ್ತದೆ. ಸ್ಥಿತಿಯನ್ನು ಸೀರಿಯಲ್ ಪೋರ್ಟ್‌ಗೆ ಕಳುಹಿಸಲಾಗುತ್ತದೆ.

1. ಇದರ ಕೆಳಗೆ, IoT Hub ಗೆ ಸಂಪರ್ಕಿಸುವ ಕಾರ್ಯವನ್ನು ಸೇರಿಸಿ:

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

    ಈ ಕೋಡ್ IoT Hub ಲೈಬ್ರರಿ ಕೋಡ್ ಅನ್ನು ಆರಂಭಿಸಿ, ನಂತರ ಇದರಲ್ಲಿರುವ ಸಂಪರ್ಕ ಸ್ಟ್ರಿಂಗ್ ಬಳಸಿ ಸಂಪರ್ಕವನ್ನು ರಚಿಸುತ್ತದೆ `config.h` ಹೆಡರ್ ಫೈಲ್. ಈ ಸಂಪರ್ಕವು MQTT ಆಧಾರಿತವಾಗಿದೆ. ಸಂಪರ್ಕ ವಿಫಲವಾದರೆ, ಅದನ್ನು ಸೀರಿಯಲ್ ಪೋರ್ಟ್‌ಗೆ ಕಳುಹಿಸಲಾಗುತ್ತದೆ - ಔಟ್‌ಪುಟ್‌ನಲ್ಲಿ ಇದು ಕಂಡುಬಂದರೆ, ಸಂಪರ್ಕ ಸ್ಟ್ರಿಂಗ್ ಪರಿಶೀಲಿಸಿ. ಕೊನೆಗೆ, ಸಂಪರ್ಕ ಸ್ಥಿತಿ ಕಾಲ್‌ಬ್ಯಾಕ್ ಅನ್ನು ಹೊಂದಿಸಲಾಗುತ್ತದೆ.

1. ಈ ಕಾರ್ಯವನ್ನು ಕರೆ ಮಾಡಿ `setup` ಕಾರ್ಯದಲ್ಲಿ, ಕರೆಯ ಕೆಳಗೆ `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. MQTT ಕ್ಲೈಂಟ್‌ನಂತೆಯೇ, ಈ ಕೋಡ್ ಒಂದೇ ಥ್ರೆಡ್‌ನಲ್ಲಿ ಚಲಿಸುತ್ತದೆ. ಆದ್ದರಿಂದ ಹಬ್‌ನಿಂದ ಕಳುಹಿಸಲಾದ ಮತ್ತು ಹಬ್‌ಗೆ ಕಳುಹಿಸಬೇಕಾದ ಸಂದೇಶಗಳನ್ನು ಸಂಸ್ಕರಿಸಲು ಸಮಯ ಬೇಕಾಗುತ್ತದೆ. ಇದನ್ನು ಮಾಡಲು, ಇದರ ಮೇಲ್ಭಾಗಕ್ಕೆ ಕೆಳಗಿನದನ್ನು ಸೇರಿಸಿ `loop` ಕಾರ್ಯ:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. ಈ ಕೋಡ್ ಅನ್ನು ನಿರ್ಮಿಸಿ ಮತ್ತು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ. ಸೀರಿಯಲ್ ಮಾನಿಟರ್‌ನಲ್ಲಿ ಸಂಪರ್ಕವನ್ನು ಕಾಣುತ್ತೀರಿ:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    ಔಟ್‌ಪುಟ್‌ನಲ್ಲಿ, NTP ಸಮಯವನ್ನು ಪಡೆಯುವುದನ್ನು, ನಂತರ ಸಾಧನ ಕ್ಲೈಂಟ್ ಸಂಪರ್ಕಗೊಳ್ಳುವುದನ್ನು ಕಾಣಬಹುದು. ಸಂಪರ್ಕಗೊಳ್ಳಲು ಕೆಲವು ಸೆಕೆಂಡುಗಳು ಬೇಕಾಗಬಹುದು; ಆದ್ದರಿಂದ ಸಾಧನ ಸಂಪರ್ಕಗೊಳ್ಳುತ್ತಿರುವಾಗ ಔಟ್‌ಪುಟ್‌ನಲ್ಲಿ ಮಣ್ಣಿನ ತೇವಾಂಶ ಕಾಣಿಸಬಹುದು.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## ಟೆಲಿಮೆಟ್ರಿ ಕಳುಹಿಸಿ

ಈಗ ನಿಮ್ಮ ಸಾಧನ ಸಂಪರ್ಕಗೊಂಡಿರುವುದರಿಂದ, MQTT ಬ್ರೋಕರ್ ಬದಲಿಗೆ IoT Hub ಗೆ ಟೆಲಿಮೆಟ್ರಿಯನ್ನು ಕಳುಹಿಸಬಹುದು.

### ಕಾರ್ಯ - ಟೆಲಿಮೆಟ್ರಿ ಕಳುಹಿಸಿ

1. ಕೆಳಗಿನ ಕಾರ್ಯವನ್ನು ಇದರ ಮೇಲ್ಭಾಗದಲ್ಲಿ ಸೇರಿಸಿ `setup` ಕಾರ್ಯ:

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    ಈ ಕೋಡ್, ನಿಯತಾಂಕವಾಗಿ ನೀಡಲಾದ ಸ್ಟ್ರಿಂಗ್‌ನಿಂದ IoT Hub ಸಂದೇಶವನ್ನು ರಚಿಸಿ, ಅದನ್ನು ಹಬ್‌ಗೆ ಕಳುಹಿಸುತ್ತದೆ; ನಂತರ ಸಂದೇಶ ಆಬ್ಜೆಕ್ಟ್‌ನ ಸಂಪನ್ಮೂಲಗಳನ್ನು ಮುಕ್ತಗೊಳಿಸುತ್ತದೆ.

1. ಈ ಕೋಡ್ ಅನ್ನು ಕರೆ ಮಾಡಿ `loop` ಕಾರ್ಯದಲ್ಲಿ, ಟೆಲಿಮೆಟ್ರಿಯನ್ನು ಸೀರಿಯಲ್ ಪೋರ್ಟ್‌ಗೆ ಕಳುಹಿಸುವ ಸಾಲಿನ ತಕ್ಷಣದ ನಂತರ:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## ಆಜ್ಞೆಗಳನ್ನು ನಿರ್ವಹಿಸಿ

ರಿಲೇಯನ್ನು ನಿಯಂತ್ರಿಸಲು ಸರ್ವರ್ ಕೋಡ್‌ನಿಂದ ಬರುವ ಆಜ್ಞೆಯನ್ನು ನಿಮ್ಮ ಸಾಧನ ನಿರ್ವಹಿಸಬೇಕು. ಇದನ್ನು ನೇರ ವಿಧಾನ ವಿನಂತಿಯಾಗಿ ಕಳುಹಿಸಲಾಗುತ್ತದೆ.

## ಕಾರ್ಯ - ನೇರ ವಿಧಾನ ವಿನಂತಿಯನ್ನು ನಿರ್ವಹಿಸಿ

1. ಕೆಳಗಿನ ಕೋಡ್ ಅನ್ನು ಇದರ ಮೊದಲು ಸೇರಿಸಿ `connectIoTHub` ಕಾರ್ಯ:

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

    IoT Hub ಲೈಬ್ರರಿಯು ನೇರ ವಿಧಾನ ವಿನಂತಿಯನ್ನು ಸ್ವೀಕರಿಸಿದಾಗ ಕರೆಯಬಹುದಾದ ಕಾಲ್‌ಬ್ಯಾಕ್ ವಿಧಾನವನ್ನು ಈ ಕೋಡ್ ವ್ಯಾಖ್ಯಾನಿಸುತ್ತದೆ. ವಿನಂತಿಸಲಾದ ವಿಧಾನವನ್ನು `method_name` ನಿಯತಾಂಕದಲ್ಲಿ ಕಳುಹಿಸಲಾಗುತ್ತದೆ. ಈ ಕಾರ್ಯವು ಕರೆಯಲಾದ ವಿಧಾನವನ್ನು ಸೀರಿಯಲ್ ಪೋರ್ಟ್‌ನಲ್ಲಿ ಮುದ್ರಿಸುತ್ತದೆ; ನಂತರ ವಿಧಾನ ಹೆಸರನ್ನು ಅವಲಂಬಿಸಿ ರಿಲೇಯನ್ನು ಆನ್ ಅಥವಾ ಆಫ್ ಮಾಡುತ್ತದೆ.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. ಕೆಳಗಿನ ಕೋಡ್ ಅನ್ನು ಇದರ ಕೊನೆಯಲ್ಲಿ ಸೇರಿಸಿ `directMethodCallback` ಕಾರ್ಯ:

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    ನೇರ ವಿಧಾನ ವಿನಂತಿಗಳಿಗೆ ಪ್ರತಿಕ್ರಿಯೆಯ ಅಗತ್ಯವಿದೆ; ಆ ಪ್ರತಿಕ್ರಿಯೆಯು ಎರಡು ಭಾಗಗಳನ್ನು ಹೊಂದಿರುತ್ತದೆ - ಪಠ್ಯ ರೂಪದ ಪ್ರತಿಕ್ರಿಯೆ ಮತ್ತು ರಿಟರ್ನ್ ಕೋಡ್. ಈ ಕೋಡ್ ಕೆಳಗಿನ JSON ದಾಖಲೆಯಂತೆ ಫಲಿತಾಂಶವನ್ನು ರಚಿಸುತ್ತದೆ:

    ```JSON
    {
        "Result": ""
    }
    ```

    ನಂತರ ಇದನ್ನು `response` ನಿಯತಾಂಕಕ್ಕೆ ನಕಲಿಸಲಾಗುತ್ತದೆ ಮತ್ತು ಈ ಪ್ರತಿಕ್ರಿಯೆಯ ಗಾತ್ರವನ್ನು `response_size` ನಿಯತಾಂಕದಲ್ಲಿ ಹೊಂದಿಸಲಾಗುತ್ತದೆ. ನಂತರ ಈ ಕೋಡ್ ಹಿಂತಿರುಗಿಸುತ್ತದೆ `IOTHUB_CLIENT_OK` ವಿಧಾನವನ್ನು ಸರಿಯಾಗಿ ನಿರ್ವಹಿಸಲಾಗಿದೆ ಎಂದು ಸೂಚಿಸಲು.

1. ಇದನ್ನು ಇದರ ಕೊನೆಯಲ್ಲಿ ಸೇರಿಸುವ ಮೂಲಕ ಕಾಲ್‌ಬ್ಯಾಕ್ ಅನ್ನು ಸಂಪರ್ಕಿಸಿ `connectIoTHub` ಕಾರ್ಯ:

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. ಈ `loop` ಕಾರ್ಯವು `IoTHubDeviceClient_LL_DoWork` ಕಾರ್ಯವನ್ನು ಕರೆದು IoT Hub ಕಳುಹಿಸಿದ ಈವೆಂಟ್‌ಗಳನ್ನು ಸಂಸ್ಕರಿಸುತ್ತದೆ. ಇದನ್ನು ಪ್ರತಿ 10 ಸೆಕೆಂಡಿಗೆ ಮಾತ್ರ ಕರೆಯಲಾಗುತ್ತದೆ, ಏಕೆಂದರೆ `delay`; ಇದರರ್ಥ ನೇರ ವಿಧಾನಗಳನ್ನು ಪ್ರತಿ 10 ಸೆಕೆಂಡಿಗೆ ಮಾತ್ರ ಸಂಸ್ಕರಿಸಲಾಗುತ್ತದೆ. ಇದನ್ನು ಹೆಚ್ಚು ಪರಿಣಾಮಕಾರಿಯಾಗಿ ಮಾಡಲು, 10 ಸೆಕೆಂಡುಗಳ ವಿಳಂಬವನ್ನು ಅನೇಕ ಸಣ್ಣ ವಿಳಂಬಗಳಾಗಿ ಕಾರ್ಯಗತಗೊಳಿಸಿ, ಪ್ರತಿ ಬಾರಿ `IoTHubDeviceClient_LL_DoWork` ಅನ್ನು ಕರೆಯಬಹುದು. ಇದನ್ನು ಮಾಡಲು, ಕೆಳಗಿನ ಕೋಡ್ ಅನ್ನು ಇದರ ಮೇಲ್ಭಾಗದಲ್ಲಿ ಸೇರಿಸಿ `loop` ಕಾರ್ಯ:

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

    ಈ ಕೋಡ್ ಪುನರಾವರ್ತಿತವಾಗಿ ಲೂಪ್ ಆಗಿ, ಪ್ರತಿ ಬಾರಿಯೂ `IoTHubDeviceClient_LL_DoWork` ಅನ್ನು ಕರೆದು 100 ಮಿಲಿಸೆಕೆಂಡುಗಳ ಕಾಲ ವಿಳಂಬಗೊಳಿಸುತ್ತದೆ. ಇದನ್ನು  `delay_time` ನಿಯತಾಂಕದಲ್ಲಿ ನೀಡಿದಷ್ಟು ಸಮಯ ವಿಳಂಬವಾಗುವವರೆಗೆ ಅಗತ್ಯವಿರುವಷ್ಟು ಬಾರಿ ಮಾಡುತ್ತದೆ. ಅಂದರೆ ನೇರ ವಿಧಾನ ವಿನಂತಿಗಳನ್ನು ಸಂಸ್ಕರಿಸಲು ಸಾಧನವು ಗರಿಷ್ಠ 100 ಮಿಲಿಸೆಕೆಂಡುಗಳಷ್ಟೇ ಕಾಯುತ್ತದೆ.

1. ಇದರಲ್ಲಿ `loop` ಕಾರ್ಯ, ಕರೆಯನ್ನು ತೆಗೆದುಹಾಕಿ `IoTHubDeviceClient_LL_DoWork`ಮತ್ತು ಬದಲಿಗೆ `delay(10000)` ಈ ಹೊಸ ಕಾರ್ಯವನ್ನು ಕರೆಯಲು ಕೆಳಗಿನ ಕರೆಯನ್ನು ಬಳಸಿ:

    ```cpp
    work_delay(10000);
    ```

> 💁 ಈ ಕೋಡ್ ಅನ್ನು ಇಲ್ಲಿ ಕಾಣಬಹುದು [ಕೋಡ್/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ.

😀 ನಿಮ್ಮ ಮಣ್ಣಿನ ತೇವಾಂಶ ಸಂವೇದಕ ಪ್ರೋಗ್ರಾಂ ನಿಮ್ಮ IoT Hub ಗೆ ಸಂಪರ್ಕಗೊಂಡಿದೆ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->