# Connect your IoT device to cloud - Wio Terminal

For dis part of di lesson, you go connect your Wio Terminal to your IoT Hub, to send telemetry and receive commands.

## Connect your device to IoT Hub

Di next step na to connect your device to IoT Hub.

### Task - connect to IoT Hub

1. Open di `soil-moisture-sensor` project for VS Code

1. Open di `platformio.ini` file. Remove di `knolleary/PubSubClient` library dependency. Dem use am to connect to di public MQTT broker, and e no dey needed to connect to IoT Hub.

1. Add dis library dependencies:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    Di `Seeed Arduino RTC` library get code wey go interact with real-time clock for di Wio Terminal, wey dem use track time. Di other libraries allow your IoT device connect to IoT Hub.

1. Add dis one for di bottom of di `platformio.ini` file:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Dis one set compiler flag wey dem need when dem dey compile di Arduino IoT Hub code.

1. Open di `config.h` header file. Remove all di MQTT settings and add dis constant for di device connection string:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    Replace `<connection string>` with di connection string for your device wey you copy earlier.

1. Di connection to IoT Hub dey use token wey depend on time. Dis one mean say di IoT device need know di current time. Unlike operating systems like Windows, macOS or Linux, microcontrollers no dey automatically synchronize di current time over di Internet. Dis one mean say you go need add code to get di current time from one [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) server. After e don get di time, e fit store am for real-time clock for di Wio Terminal, so e fit request di correct time later, as long as di device no lose power. Add new file wey dem call `ntp.h` with dis code:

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

    Di details of dis code no dey inside di scope of dis lesson. E define function wey dem call `initTime` wey dey get di current time from NTP server and use am set di clock for di Wio Terminal.

1. Open di `main.cpp` file and remove all di MQTT code, including di `PubSubClient.h` header file, di declaration of di `PubSubClient` variable, di `reconnectMQTTClient` and `createMQTTClient` methods, and any calls to dese variables and methods. Dis file suppose get only code to connect to WiFi, get soil moisture and create JSON document wey get am inside.

1. Add dis `#include` directives for di top of di `main.cpp` file to include header files for di IoT Hub libraries, and for setting di time:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. Add dis call for di end of di `setup` function to set di current time:

    ```cpp
    initTime();
    ```

1. Add dis variable declaration for di top of di file, just under di include directives:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    Dis one declare an `IOTHUB_DEVICE_CLIENT_LL_HANDLE`, wey be handle for connection to di IoT Hub.

1. Add dis code under dis one:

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

    Dis one declare callback function wey go run when di connection to IoT Hub change status, like when e connect or disconnect. E go send di status to di serial port.

1. Add function to connect to IoT Hub under dis one:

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

    Dis code dey start di IoT Hub library code, then e create connection with di connection string wey dey inside di `config.h` header file. Dis connection dey based on MQTT. If di connection no work, e go send am to di serial port - if you see dis for di output, check di connection string. Last, e go set up di connection status callback.

1. Call dis function for di `setup` function under di call to `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. Just like with di MQTT client, dis code dey run for one thread, so e need time to process messages wey di hub dey send and wey dem dey send to di hub. Add dis one for di top of di `loop` function to do dis:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. Build and upload dis code. You go see di connection for di serial monitor:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    For di output you fit see di NTP time wey e fetch, then di device client connect. E fit take some seconds to connect, so you fit see di soil moisture for di output while di device dey connect.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## Send telemetry

Now wey your device don connect, you fit send telemetry to di IoT Hub instead of di MQTT broker.

### Task - send telemetry

1. Add dis function above di `setup` function:

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    Dis code dey create IoT Hub message from string wey dem pass as parameter, send am go di hub, then clean up di message object.

1. Call dis code inside di `loop` function, just after di line wey send telemetry to di serial port:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## Handle commands

Your device need handle command from di server code to control di relay. Dem dey send am as direct method request.

## Task - handle direct method request

1. Add dis code before di `connectIoTHub` function:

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

    Dis code dey define callback method wey di IoT Hub library fit call when e receive direct method request. Dem dey send di method wey dem request inside di `method_name` parameter. Dis function dey print di method wey dem call to di serial port, then e dey turn di relay on or off based on di method name.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. Add dis code for di end of di `directMethodCallback` function:

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    Direct method requests need response, and di response get two parts - response as text, and return code. Dis code go create result like dis JSON document:

    ```JSON
    {
        "Result": ""
    }
    ```

    After dat, dem go copy am enter di `response` parameter, and dem go set di size of dis response inside di `response_size` parameter. After dat, dis code go return `IOTHUB_CLIENT_OK` to show say e handle di method well.

1. Connect di callback by adding dis one for di end of di `connectIoTHub` function:

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. Di `loop` function go call di `IoTHubDeviceClient_LL_DoWork` function to process events wey IoT Hub send. Dem dey call am only every 10 seconds because of di `delay`, so dem dey process direct methods only every 10 seconds. To make am work better, dem fit split di 10 second delay into plenty shorter delays, and call `IoTHubDeviceClient_LL_DoWork` every time. To do dis, add dis code above di `loop` function:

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

    Dis code go keep looping, dey call `IoTHubDeviceClient_LL_DoWork` and delay for 100ms each time. E go do dis as many times as e need to delay for di time wey dey inside di  `delay_time` parameter. Dis one mean say di device go wait no more than 100ms to process direct method requests.

1. Inside di `loop` function, remove di call to `IoTHubDeviceClient_LL_DoWork`, and replace di `delay(10000)` call with dis one to call dis new function:

    ```cpp
    work_delay(10000);
    ```

> 💁 You fit find dis code inside di [code/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) folder.

😀 Your soil moisture sensor program don connect to your IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->