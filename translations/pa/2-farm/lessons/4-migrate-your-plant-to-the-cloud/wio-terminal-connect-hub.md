# ਆਪਣੇ IoT ਡਿਵਾਈਸ ਨੂੰ ਕਲਾਉਡ ਨਾਲ ਕਨੈਕਟ ਕਰੋ - Wio Terminal

ਇਸ ਪਾਠ ਦੇ ਇਸ ਹਿੱਸੇ ਵਿੱਚ, ਤੁਸੀਂ ਆਪਣੀ Wio Terminal ਨੂੰ ਆਪਣੇ IoT Hub ਨਾਲ ਕਨੈਕਟ ਕਰੋਗੇ, ਤਾਂ ਜੋ ਟੈਲੀਮੈਟਰੀ ਭੇਜ ਸਕੋ ਅਤੇ ਕਮਾਂਡਾਂ ਪ੍ਰਾਪਤ ਕਰ ਸਕੋ।

## ਆਪਣੇ ਡਿਵਾਈਸ ਨੂੰ IoT Hub ਨਾਲ ਕਨੈਕਟ ਕਰੋ

ਅਗਲਾ ਕਦਮ ਆਪਣੇ ਡਿਵਾਈਸ ਨੂੰ IoT Hub ਨਾਲ ਕਨੈਕਟ ਕਰਨਾ ਹੈ।

### ਕੰਮ - IoT Hub ਨਾਲ ਕਨੈਕਟ ਕਰੋ

1. ਖੋਲ੍ਹੋ `soil-moisture-sensor` ਪ੍ਰੋਜੈਕਟ ਨੂੰ VS Code ਵਿੱਚ

1. ਖੋਲ੍ਹੋ `platformio.ini` ਫਾਈਲ। ਹਟਾਓ `knolleary/PubSubClient` ਲਾਇਬ੍ਰੇਰੀ ਨਿਰਭਰਤਾ। ਇਸਦੀ ਵਰਤੋਂ ਪਬਲਿਕ MQTT ਬ੍ਰੋਕਰ ਨਾਲ ਕਨੈਕਟ ਕਰਨ ਲਈ ਕੀਤੀ ਗਈ ਸੀ, ਅਤੇ IoT Hub ਨਾਲ ਕਨੈਕਟ ਕਰਨ ਲਈ ਇਸਦੀ ਲੋੜ ਨਹੀਂ ਹੈ।

1. ਹੇਠ ਲਿਖੀਆਂ ਲਾਇਬ੍ਰੇਰੀ ਨਿਰਭਰਤਾਵਾਂ ਸ਼ਾਮਲ ਕਰੋ:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    ਇਹ `Seeed Arduino RTC` ਲਾਇਬ੍ਰੇਰੀ Wio Terminal ਵਿੱਚ ਰੀਅਲ-ਟਾਈਮ ਕਲਾਕ ਨਾਲ ਕੰਮ ਕਰਨ ਲਈ ਕੋਡ ਦਿੰਦੀ ਹੈ, ਜਿਸਦੀ ਵਰਤੋਂ ਸਮਾਂ ਟ੍ਰੈਕ ਕਰਨ ਲਈ ਹੁੰਦੀ ਹੈ। ਬਾਕੀ ਲਾਇਬ੍ਰੇਰੀਆਂ ਤੁਹਾਡੇ IoT ਡਿਵਾਈਸ ਨੂੰ IoT Hub ਨਾਲ ਕਨੈਕਟ ਕਰਨ ਦਿੰਦੀਆਂ ਹਨ।

1. ਹੇਠ ਲਿਖਿਆ ਇਸਦੇ ਅੰਤ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰੋ `platformio.ini` ਫਾਈਲ:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    ਇਹ ਇੱਕ ਕੰਪਾਈਲਰ ਫਲੈਗ ਸੈੱਟ ਕਰਦਾ ਹੈ, ਜਿਸਦੀ Arduino IoT Hub ਕੋਡ ਕੰਪਾਈਲ ਕਰਦੇ ਸਮੇਂ ਲੋੜ ਹੁੰਦੀ ਹੈ।

1. ਖੋਲ੍ਹੋ `config.h` ਹੈਡਰ ਫਾਈਲ। ਸਾਰੀਆਂ MQTT ਸੈਟਿੰਗਾਂ ਹਟਾਓ ਅਤੇ ਡਿਵਾਈਸ ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਲਈ ਹੇਠਾਂ ਦਿੱਤਾ ਕਾਂਸਟੈਂਟ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    ਬਦਲੋ `<connection string>` ਇਸ ਨਾਲ ਆਪਣੇ ਡਿਵਾਈਸ ਦੀ ਉਹ ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ, ਜਿਸਦੀ ਤੁਸੀਂ ਪਹਿਲਾਂ ਨਕਲ ਕੀਤੀ ਸੀ।

1. IoT Hub ਨਾਲ ਕਨੈਕਸ਼ਨ ਸਮੇਂ-ਅਧਾਰਿਤ ਟੋਕਨ ਵਰਤਦਾ ਹੈ। ਇਸਦਾ ਮਤਲਬ ਹੈ ਕਿ IoT ਡਿਵਾਈਸ ਨੂੰ ਮੌਜੂਦਾ ਸਮਾਂ ਪਤਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ। Windows, macOS ਜਾਂ Linux ਵਰਗੇ ਓਪਰੇਟਿੰਗ ਸਿਸਟਮਾਂ ਦੇ ਉਲਟ, ਮਾਈਕ੍ਰੋਕੰਟਰੋਲਰ ਇੰਟਰਨੈੱਟ ਰਾਹੀਂ ਮੌਜੂਦਾ ਸਮੇਂ ਨੂੰ ਆਪਣੇ ਆਪ ਸਿੰਕ੍ਰੋਨਾਈਜ਼ ਨਹੀਂ ਕਰਦੇ। ਇਸਦਾ ਮਤਲਬ ਹੈ ਕਿ ਤੁਹਾਨੂੰ ਕਿਸੇ [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) ਸਰਵਰ ਤੋਂ ਮੌਜੂਦਾ ਸਮਾਂ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਕੋਡ ਸ਼ਾਮਲ ਕਰਨਾ ਪਵੇਗਾ। ਸਮਾਂ ਪ੍ਰਾਪਤ ਹੋ ਜਾਣ ਤੋਂ ਬਾਅਦ, ਇਸਨੂੰ Wio Terminal ਦੀ ਰੀਅਲ-ਟਾਈਮ ਕਲਾਕ ਵਿੱਚ ਸਟੋਰ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ, ਜਿਸ ਨਾਲ ਬਾਅਦ ਵਿੱਚ ਸਹੀ ਸਮਾਂ ਮੰਗਿਆ ਜਾ ਸਕਦਾ ਹੈ, ਬਸ਼ਰਤੇ ਡਿਵਾਈਸ ਦੀ ਬਿਜਲੀ ਨਾ ਜਾਵੇ। ਹੇਠਾਂ ਦਿੱਤੇ ਕੋਡ ਨਾਲ `ntp.h` ਨਾਮ ਦੀ ਨਵੀਂ ਫਾਈਲ ਬਣਾਓ:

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

    ਇਸ ਕੋਡ ਦੇ ਵੇਰਵੇ ਇਸ ਪਾਠ ਦੇ ਦਾਇਰੇ ਤੋਂ ਬਾਹਰ ਹਨ। ਇਹ ਇੱਕ ਫੰਕਸ਼ਨ ਪਰਿਭਾਸ਼ਿਤ ਕਰਦਾ ਹੈ ਜਿਸਦਾ ਨਾਮ `initTime` ਹੈ, ਜੋ NTP ਸਰਵਰ ਤੋਂ ਮੌਜੂਦਾ ਸਮਾਂ ਪ੍ਰਾਪਤ ਕਰਦਾ ਹੈ ਅਤੇ ਇਸਦੀ ਵਰਤੋਂ Wio Terminal ਦੀ ਘੜੀ ਸੈੱਟ ਕਰਨ ਲਈ ਕਰਦਾ ਹੈ।

1. ਖੋਲ੍ਹੋ `main.cpp` ਫਾਈਲ ਅਤੇ ਸਾਰਾ MQTT ਕੋਡ ਹਟਾਓ, ਜਿਸ ਵਿੱਚ `PubSubClient.h` ਹੈਡਰ ਫਾਈਲ, `PubSubClient` ਵੇਰੀਏਬਲ ਦੀ ਘੋਸ਼ਣਾ, `reconnectMQTTClient` ਅਤੇ `createMQTTClient` ਮੈਥਡ ਸ਼ਾਮਲ ਹਨ, ਨਾਲ ਹੀ ਇਨ੍ਹਾਂ ਵੇਰੀਏਬਲਾਂ ਅਤੇ ਮੈਥਡਾਂ ਲਈ ਕੀਤੀਆਂ ਸਾਰੀਆਂ ਕਾਲਾਂ ਵੀ। ਇਸ ਫਾਈਲ ਵਿੱਚ ਸਿਰਫ਼ WiFi ਨਾਲ ਕਨੈਕਟ ਕਰਨ, ਮਿੱਟੀ ਦੀ ਨਮੀ ਪ੍ਰਾਪਤ ਕਰਨ ਅਤੇ ਇਸ ਨਾਲ JSON ਦਸਤਾਵੇਜ਼ ਬਣਾਉਣ ਵਾਲਾ ਕੋਡ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ।

1. ਹੇਠਾਂ ਦਿੱਤੇ `#include` ਨਿਰਦੇਸ਼ਾਂ ਨੂੰ `main.cpp` ਫਾਈਲ ਦੇ ਸਿਖਰ 'ਤੇ ਸ਼ਾਮਲ ਕਰੋ, ਤਾਂ ਜੋ IoT Hub ਲਾਇਬ੍ਰੇਰੀਆਂ ਦੀਆਂ ਹੈਡਰ ਫਾਈਲਾਂ ਅਤੇ ਸਮਾਂ ਸੈੱਟ ਕਰਨ ਲਈ ਲੋੜੀਂਦੀਆਂ ਹੈਡਰ ਫਾਈਲਾਂ ਸ਼ਾਮਲ ਹੋਣ:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. ਹੇਠਾਂ ਦਿੱਤੀ ਕਾਲ `setup` ਫੰਕਸ਼ਨ ਦੇ ਅੰਤ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰੋ, ਤਾਂ ਜੋ ਮੌਜੂਦਾ ਸਮਾਂ ਸੈੱਟ ਹੋ ਸਕੇ:

    ```cpp
    initTime();
    ```

1. ਫਾਈਲ ਦੇ ਸਿਖਰ 'ਤੇ, include ਨਿਰਦੇਸ਼ਾਂ ਤੋਂ ਤੁਰੰਤ ਹੇਠਾਂ, ਹੇਠਾਂ ਦਿੱਤੀ ਵੇਰੀਏਬਲ ਘੋਸ਼ਣਾ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    ਇਹ ਇੱਕ `IOTHUB_DEVICE_CLIENT_LL_HANDLE`ਘੋਸ਼ਿਤ ਕਰਦਾ ਹੈ, ਜੋ IoT Hub ਨਾਲ ਕਨੈਕਸ਼ਨ ਲਈ ਇੱਕ ਹੈਂਡਲ ਹੈ।

1. ਇਸਦੇ ਹੇਠਾਂ, ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰੋ:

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

    ਇਹ ਇੱਕ ਕਾਲਬੈਕ ਫੰਕਸ਼ਨ ਘੋਸ਼ਿਤ ਕਰਦਾ ਹੈ, ਜਿਸਨੂੰ IoT Hub ਨਾਲ ਕਨੈਕਸ਼ਨ ਦੀ ਸਥਿਤੀ ਬਦਲਣ 'ਤੇ, ਜਿਵੇਂ ਕਿ ਕਨੈਕਟ ਜਾਂ ਡਿਸਕਨੈਕਟ ਹੋਣ 'ਤੇ, ਕਾਲ ਕੀਤਾ ਜਾਵੇਗਾ। ਸਥਿਤੀ ਸੀਰੀਅਲ ਪੋਰਟ 'ਤੇ ਭੇਜੀ ਜਾਂਦੀ ਹੈ।

1. ਇਸਦੇ ਹੇਠਾਂ, IoT Hub ਨਾਲ ਕਨੈਕਟ ਕਰਨ ਲਈ ਇੱਕ ਫੰਕਸ਼ਨ ਸ਼ਾਮਲ ਕਰੋ:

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

    ਇਹ ਕੋਡ IoT Hub ਲਾਇਬ੍ਰੇਰੀ ਦੇ ਕੋਡ ਨੂੰ ਸ਼ੁਰੂ ਕਰਦਾ ਹੈ, ਫਿਰ `config.h` ਹੈਡਰ ਫਾਈਲ ਵਿੱਚ ਮੌਜੂਦ ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਇੱਕ ਕਨੈਕਸ਼ਨ ਬਣਾਉਂਦਾ ਹੈ। ਇਹ ਕਨੈਕਸ਼ਨ MQTT 'ਤੇ ਅਧਾਰਿਤ ਹੈ। ਜੇਕਰ ਕਨੈਕਸ਼ਨ ਅਸਫਲ ਹੁੰਦਾ ਹੈ, ਤਾਂ ਇਸਦੀ ਜਾਣਕਾਰੀ ਸੀਰੀਅਲ ਪੋਰਟ 'ਤੇ ਭੇਜੀ ਜਾਂਦੀ ਹੈ—ਜੇਕਰ ਤੁਹਾਨੂੰ ਆਉਟਪੁੱਟ ਵਿੱਚ ਇਹ ਦਿਸੇ, ਤਾਂ ਕਨੈਕਸ਼ਨ ਸਟ੍ਰਿੰਗ ਦੀ ਜਾਂਚ ਕਰੋ। ਅੰਤ ਵਿੱਚ, ਕਨੈਕਸ਼ਨ ਸਥਿਤੀ ਕਾਲਬੈਕ ਸੈੱਟ ਕੀਤਾ ਜਾਂਦਾ ਹੈ।

1. ਇਸ ਫੰਕਸ਼ਨ ਨੂੰ `setup` ਫੰਕਸ਼ਨ ਵਿੱਚ, `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. MQTT ਕਲਾਇੰਟ ਵਾਂਗ, ਇਹ ਕੋਡ ਇੱਕੋ ਥ੍ਰੈੱਡ 'ਤੇ ਚੱਲਦਾ ਹੈ, ਇਸ ਲਈ ਇਸਨੂੰ ਹੱਬ ਵੱਲੋਂ ਭੇਜੇ ਅਤੇ ਹੱਬ ਨੂੰ ਭੇਜੇ ਜਾ ਰਹੇ ਸੁਨੇਹਿਆਂ 'ਤੇ ਕਾਰਵਾਈ ਕਰਨ ਲਈ ਸਮਾਂ ਚਾਹੀਦਾ ਹੈ। ਇਸ ਲਈ, ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ `loop` ਫੰਕਸ਼ਨ ਦੇ ਸਿਖਰ 'ਤੇ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. ਇਸ ਕੋਡ ਨੂੰ ਬਿਲਡ ਕਰਕੇ ਅੱਪਲੋਡ ਕਰੋ। ਤੁਸੀਂ ਸੀਰੀਅਲ ਮਾਨੀਟਰ ਵਿੱਚ ਕਨੈਕਸ਼ਨ ਦੇਖੋਗੇ:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    ਆਉਟਪੁੱਟ ਵਿੱਚ ਤੁਸੀਂ NTP ਸਮਾਂ ਪ੍ਰਾਪਤ ਹੁੰਦਾ ਦੇਖ ਸਕਦੇ ਹੋ, ਜਿਸ ਤੋਂ ਬਾਅਦ ਡਿਵਾਈਸ ਕਲਾਇੰਟ ਕਨੈਕਟ ਹੁੰਦਾ ਹੈ। ਕਨੈਕਟ ਹੋਣ ਵਿੱਚ ਕੁਝ ਸਕਿੰਟ ਲੱਗ ਸਕਦੇ ਹਨ, ਇਸ ਲਈ ਕਨੈਕਸ਼ਨ ਬਣਦੇ ਸਮੇਂ ਤੁਹਾਨੂੰ ਆਉਟਪੁੱਟ ਵਿੱਚ ਮਿੱਟੀ ਦੀ ਨਮੀ ਦਿਖ ਸਕਦੀ ਹੈ।

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## ਟੈਲੀਮੈਟਰੀ ਭੇਜੋ

ਹੁਣ ਜਦੋਂ ਤੁਹਾਡਾ ਡਿਵਾਈਸ ਕਨੈਕਟ ਹੋ ਗਿਆ ਹੈ, ਤਾਂ ਤੁਸੀਂ MQTT ਬ੍ਰੋਕਰ ਦੀ ਬਜਾਏ IoT Hub ਨੂੰ ਟੈਲੀਮੈਟਰੀ ਭੇਜ ਸਕਦੇ ਹੋ।

### ਕੰਮ - ਟੈਲੀਮੈਟਰੀ ਭੇਜੋ

1. ਹੇਠਾਂ ਦਿੱਤਾ ਫੰਕਸ਼ਨ `setup` ਫੰਕਸ਼ਨ ਤੋਂ ਪਹਿਲਾਂ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    ਇਹ ਕੋਡ ਪੈਰਾਮੀਟਰ ਵਜੋਂ ਦਿੱਤੀ ਸਟ੍ਰਿੰਗ ਤੋਂ IoT Hub ਸੁਨੇਹਾ ਬਣਾਉਂਦਾ ਹੈ, ਇਸਨੂੰ ਹੱਬ ਨੂੰ ਭੇਜਦਾ ਹੈ, ਫਿਰ ਸੁਨੇਹੇ ਵਾਲੇ ਆਬਜੈਕਟ ਨੂੰ ਸਾਫ਼ ਕਰਦਾ ਹੈ।

1. ਇਸ ਕੋਡ ਨੂੰ `loop` ਫੰਕਸ਼ਨ ਵਿੱਚ ਉਸ ਲਾਈਨ ਤੋਂ ਤੁਰੰਤ ਬਾਅਦ ਕਾਲ ਕਰੋ, ਜਿੱਥੇ ਟੈਲੀਮੈਟਰੀ ਸੀਰੀਅਲ ਪੋਰਟ ਨੂੰ ਭੇਜੀ ਜਾਂਦੀ ਹੈ:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## ਕਮਾਂਡਾਂ ਸੰਭਾਲੋ

ਰਿਲੇ ਨੂੰ ਨਿਯੰਤਰਿਤ ਕਰਨ ਲਈ ਤੁਹਾਡੇ ਡਿਵਾਈਸ ਨੂੰ ਸਰਵਰ ਕੋਡ ਤੋਂ ਆਉਣ ਵਾਲੀ ਕਮਾਂਡ ਸੰਭਾਲਣੀ ਚਾਹੀਦੀ ਹੈ। ਇਹ ਸਿੱਧੀ ਮੈਥਡ ਬੇਨਤੀ ਵਜੋਂ ਭੇਜੀ ਜਾਂਦੀ ਹੈ।

## ਕੰਮ - ਸਿੱਧੀ ਮੈਥਡ ਬੇਨਤੀ ਸੰਭਾਲੋ

1. ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ `connectIoTHub` ਫੰਕਸ਼ਨ ਤੋਂ ਪਹਿਲਾਂ ਸ਼ਾਮਲ ਕਰੋ:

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

    ਇਹ ਕੋਡ ਇੱਕ ਕਾਲਬੈਕ ਮੈਥਡ ਪਰਿਭਾਸ਼ਿਤ ਕਰਦਾ ਹੈ, ਜਿਸਨੂੰ IoT Hub ਲਾਇਬ੍ਰੇਰੀ ਸਿੱਧੀ ਮੈਥਡ ਬੇਨਤੀ ਪ੍ਰਾਪਤ ਹੋਣ 'ਤੇ ਕਾਲ ਕਰ ਸਕਦੀ ਹੈ। ਮੰਗੀ ਗਈ ਮੈਥਡ ਦਾ ਨਾਮ `method_name` ਪੈਰਾਮੀਟਰ ਵਿੱਚ ਭੇਜਿਆ ਜਾਂਦਾ ਹੈ। ਇਹ ਫੰਕਸ਼ਨ ਕਾਲ ਕੀਤੀ ਗਈ ਮੈਥਡ ਨੂੰ ਸੀਰੀਅਲ ਪੋਰਟ 'ਤੇ ਪ੍ਰਿੰਟ ਕਰਦਾ ਹੈ, ਫਿਰ ਮੈਥਡ ਦੇ ਨਾਮ ਦੇ ਆਧਾਰ 'ਤੇ ਰਿਲੇ ਨੂੰ ਚਾਲੂ ਜਾਂ ਬੰਦ ਕਰਦਾ ਹੈ।

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ `directMethodCallback` ਫੰਕਸ਼ਨ ਦੇ ਅੰਤ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    ਸਿੱਧੀਆਂ ਮੈਥਡ ਬੇਨਤੀਆਂ ਲਈ ਜਵਾਬ ਲੋੜੀਂਦਾ ਹੈ, ਅਤੇ ਜਵਾਬ ਦੇ ਦੋ ਹਿੱਸੇ ਹੁੰਦੇ ਹਨ—ਟੈਕਸਟ ਵਜੋਂ ਜਵਾਬ ਅਤੇ ਇੱਕ ਰਿਟਰਨ ਕੋਡ। ਇਹ ਕੋਡ ਹੇਠਾਂ ਦਿੱਤੇ JSON ਦਸਤਾਵੇਜ਼ ਵਾਂਗ ਨਤੀਜਾ ਬਣਾਏਗਾ:

    ```JSON
    {
        "Result": ""
    }
    ```

    ਫਿਰ ਇਸਨੂੰ `response` ਪੈਰਾਮੀਟਰ ਵਿੱਚ ਨਕਲ ਕੀਤਾ ਜਾਂਦਾ ਹੈ, ਅਤੇ ਇਸ ਜਵਾਬ ਦਾ ਆਕਾਰ `response_size` ਪੈਰਾਮੀਟਰ ਵਿੱਚ ਸੈੱਟ ਕੀਤਾ ਜਾਂਦਾ ਹੈ। ਫਿਰ ਇਹ ਕੋਡ `IOTHUB_CLIENT_OK` ਵਾਪਸ ਕਰਦਾ ਹੈ, ਜਿਸ ਨਾਲ ਪਤਾ ਲੱਗਦਾ ਹੈ ਕਿ ਮੈਥਡ ਨੂੰ ਸਹੀ ਢੰਗ ਨਾਲ ਸੰਭਾਲਿਆ ਗਿਆ ਸੀ।

1. ਕਾਲਬੈਕ ਨੂੰ ਜੋੜਨ ਲਈ, ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ `connectIoTHub` ਫੰਕਸ਼ਨ ਦੇ ਅੰਤ ਵਿੱਚ ਸ਼ਾਮਲ ਕਰੋ:

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. ਇਹ `loop` ਫੰਕਸ਼ਨ IoT Hub ਵੱਲੋਂ ਭੇਜੀਆਂ ਘਟਨਾਵਾਂ 'ਤੇ ਕਾਰਵਾਈ ਕਰਨ ਲਈ `IoTHubDeviceClient_LL_DoWork` ਫੰਕਸ਼ਨ ਨੂੰ ਕਾਲ ਕਰੇਗਾ। ਇਸਨੂੰ ਹਰ 10 ਸਕਿੰਟਾਂ ਵਿੱਚ ਸਿਰਫ਼ ਇੱਕ ਵਾਰ ਕਾਲ ਕੀਤਾ ਜਾਂਦਾ ਹੈ, ਕਿਉਂਕਿ `delay`ਦੇਰੀ ਹੁੰਦੀ ਹੈ; ਇਸਦਾ ਮਤਲਬ ਹੈ ਕਿ ਸਿੱਧੀਆਂ ਮੈਥਡਾਂ 'ਤੇ ਹਰ 10 ਸਕਿੰਟਾਂ ਵਿੱਚ ਹੀ ਕਾਰਵਾਈ ਹੁੰਦੀ ਹੈ। ਇਸਨੂੰ ਹੋਰ ਕੁਸ਼ਲ ਬਣਾਉਣ ਲਈ, 10 ਸਕਿੰਟ ਦੀ ਦੇਰੀ ਨੂੰ ਕਈ ਛੋਟੀਆਂ ਦੇਰੀਆਂ ਵਜੋਂ ਲਾਗੂ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ ਅਤੇ ਹਰ ਵਾਰ `IoTHubDeviceClient_LL_DoWork` ਨੂੰ ਕਾਲ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ। ਇਸ ਲਈ, ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ `loop` ਫੰਕਸ਼ਨ ਤੋਂ ਪਹਿਲਾਂ ਸ਼ਾਮਲ ਕਰੋ:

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

    ਇਹ ਕੋਡ ਵਾਰ-ਵਾਰ ਲੂਪ ਕਰੇਗਾ, ਹਰ ਵਾਰ `IoTHubDeviceClient_LL_DoWork` ਨੂੰ ਕਾਲ ਕਰੇਗਾ ਅਤੇ 100ms ਦੀ ਦੇਰੀ ਕਰੇਗਾ। ਇਹ ਦਿੱਤੇ ਗਏ  `delay_time` ਪੈਰਾਮੀਟਰ ਵਿੱਚ ਦਰਸਾਏ ਸਮੇਂ ਜਿੰਨੀ ਦੇਰੀ ਕਰਨ ਲਈ ਲੋੜ ਅਨੁਸਾਰ ਇੰਨੀ ਵਾਰ ਕਰੇਗਾ। ਇਸਦਾ ਮਤਲਬ ਹੈ ਕਿ ਸਿੱਧੀਆਂ ਮੈਥਡ ਬੇਨਤੀਆਂ 'ਤੇ ਕਾਰਵਾਈ ਕਰਨ ਲਈ ਡਿਵਾਈਸ ਵੱਧ ਤੋਂ ਵੱਧ 100ms ਉਡੀਕ ਕਰਦਾ ਹੈ।

1. ਵਿੱਚ `loop` ਫੰਕਸ਼ਨ, ਕਾਲ ਹਟਾਓ `IoTHubDeviceClient_LL_DoWork`ਅਤੇ `delay(10000)` ਕਾਲ ਦੀ ਥਾਂ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਲਗਾਓ, ਤਾਂ ਜੋ ਇਸ ਨਵੇਂ ਫੰਕਸ਼ਨ ਨੂੰ ਕਾਲ ਕੀਤਾ ਜਾ ਸਕੇ:

    ```cpp
    work_delay(10000);
    ```

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ [ਕੋਡ ਫੋਲਡਰ/ਵਿੱਚ ਲੱਭ ਸਕਦੇ ਹੋ](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) ।

😀 ਤੁਹਾਡਾ ਮਿੱਟੀ ਦੀ ਨਮੀ ਮਾਪਣ ਵਾਲਾ ਸੈਂਸਰ ਪ੍ਰੋਗਰਾਮ ਤੁਹਾਡੇ IoT Hub ਨਾਲ ਕਨੈਕਟ ਹੋ ਗਿਆ ਹੈ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->