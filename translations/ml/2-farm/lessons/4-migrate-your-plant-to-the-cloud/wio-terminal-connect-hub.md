# നിങ്ങളുടെ IoT ഉപകരണം ക്ലൗഡുമായി ബന്ധിപ്പിക്കുക - Wio Terminal

ഈ പാഠഭാഗത്തിൽ, ടെലിമെട്രി അയയ്ക്കാനും കമാൻഡുകൾ സ്വീകരിക്കാനും നിങ്ങളുടെ Wio Terminal-നെ IoT Hub-മായി ബന്ധിപ്പിക്കും.

## നിങ്ങളുടെ ഉപകരണം IoT Hub-മായി ബന്ധിപ്പിക്കുക

അടുത്ത ഘട്ടം നിങ്ങളുടെ ഉപകരണത്തെ IoT Hub-മായി ബന്ധിപ്പിക്കുകയാണ്.

### ചുമതല - IoT Hub-മായി ബന്ധിപ്പിക്കുക

1. തുറക്കുക `soil-moisture-sensor` VS Code-ലെ പ്രോജക്റ്റ്

1. തുറക്കുക `platformio.ini` ഫയൽ. നീക്കം ചെയ്യുക `knolleary/PubSubClient` ലൈബ്രറി ഡിപെൻഡൻസി. പൊതു MQTT ബ്രോക്കറുമായി ബന്ധിപ്പിക്കാൻ ഇത് ഉപയോഗിച്ചിരുന്നു; IoT Hub-മായി ബന്ധിപ്പിക്കാൻ ഇത് ആവശ്യമില്ല.

1. ഇനിപ്പറയുന്ന ലൈബ്രറി ഡിപെൻഡൻസികൾ ചേർക്കുക:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    ഈ `Seeed Arduino RTC` ലൈബ്രറി Wio Terminal-ലെ റിയൽ-ടൈം ക്ലോക്കുമായി ഇടപെടാനുള്ള കോഡ് നൽകുന്നു; സമയം രേഖപ്പെടുത്താനാണ് ഇത് ഉപയോഗിക്കുന്നത്. ശേഷിക്കുന്ന ലൈബ്രറികൾ നിങ്ങളുടെ IoT ഉപകരണത്തെ IoT Hub-മായി ബന്ധിപ്പിക്കാൻ അനുവദിക്കുന്നു.

1. ഇനിപ്പറയുന്നത് `platformio.ini` ഫയലിന്റെ അവസാനം ചേർക്കുക:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Arduino IoT Hub കോഡ് കംപൈൽ ചെയ്യുമ്പോൾ ആവശ്യമായ ഒരു കമ്പൈലർ ഫ്ലാഗ് ഇത് സജ്ജമാക്കുന്നു.

1. തുറക്കുക `config.h` ഹെഡർ ഫയൽ. എല്ലാ MQTT ക്രമീകരണങ്ങളും നീക്കം ചെയ്ത് ഉപകരണത്തിന്റെ കണക്ഷൻ സ്ട്രിങ്ങിനായി ഇനിപ്പറയുന്ന സ്ഥിരാംശം ചേർക്കുക:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    മാറ്റിസ്ഥാപിക്കുക `<connection string>` നിങ്ങൾ മുമ്പ് പകർത്തിയ നിങ്ങളുടെ ഉപകരണത്തിന്റെ കണക്ഷൻ സ്ട്രിങ് ഉപയോഗിച്ച്.

1. IoT Hub-ലേക്കുള്ള കണക്ഷൻ സമയാധിഷ്ഠിത ടോക്കൺ ഉപയോഗിക്കുന്നു. അതിനാൽ IoT ഉപകരണത്തിന് നിലവിലെ സമയം അറിയേണ്ടതുണ്ട്. Windows, macOS അല്ലെങ്കിൽ Linux പോലുള്ള ഓപ്പറേറ്റിങ് സിസ്റ്റങ്ങളിൽ നിന്ന് വ്യത്യസ്തമായി, മൈക്രോകൺട്രോളറുകൾ ഇന്റർനെറ്റിലൂടെ നിലവിലെ സമയം സ്വയമേവ സമന്വയിപ്പിക്കില്ല. അതിനാൽ ഒരു [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) സെർവറിൽ നിന്ന് നിലവിലെ സമയം ലഭ്യമാക്കുന്ന കോഡ് ചേർക്കേണ്ടതുണ്ട്. സമയം ലഭിച്ചുകഴിഞ്ഞാൽ, അത് Wio Terminal-ലെ റിയൽ-ടൈം ക്ലോക്കിൽ സൂക്ഷിക്കാം. ഉപകരണത്തിന് വൈദ്യുതി നഷ്ടപ്പെടുന്നില്ലെങ്കിൽ, പിന്നീട് ശരിയായ സമയം ആവശ്യപ്പെടാൻ ഇത് അനുവദിക്കും. ഇനിപ്പറയുന്ന കോഡുള്ള `ntp.h` എന്ന പുതിയ ഫയൽ ചേർക്കുക:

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

    ഈ കോഡിന്റെ വിശദാംശങ്ങൾ ഈ പാഠത്തിന്റെ പരിധിയിൽപ്പെടുന്നില്ല. ഇത് `initTime` എന്നൊരു ഫംഗ്ഷൻ നിർവചിക്കുന്നു; അത് NTP സെർവറിൽ നിന്ന് നിലവിലെ സമയം ലഭ്യമാക്കി Wio Terminal-ലെ ക്ലോക്ക് സജ്ജമാക്കുന്നു.

1. തുറക്കുക `main.cpp` ഫയൽ തുറന്ന്, ഇതുൾപ്പെടെ എല്ലാ MQTT കോഡുകളും നീക്കം ചെയ്യുക `PubSubClient.h` ഹെഡർ ഫയൽ, `PubSubClient` വേരിയബിളിന്റെ പ്രഖ്യാപനം, `reconnectMQTTClient` ഒപ്പം `createMQTTClient` മെത്തഡുകളും, ഈ വേരിയബിളുകളിലേക്കും മെത്തഡുകളിലേക്കുമുള്ള എല്ലാ വിളികളും. WiFi-യുമായി ബന്ധിപ്പിക്കാനും മണ്ണിലെ ഈർപ്പം ലഭ്യമാക്കാനും അതുപയോഗിച്ച് JSON ഡോക്യുമെന്റ് സൃഷ്ടിക്കാനുമുള്ള കോഡ് മാത്രമേ ഈ ഫയലിൽ ഉണ്ടായിരിക്കാവൂ.

1. ഇനിപ്പറയുന്ന `#include` ഡയറക്റ്റീവുകൾ `main.cpp` ഫയലിന്റെ മുകളിൽ ചേർത്ത് IoT Hub ലൈബ്രറികൾക്കും സമയം സജ്ജമാക്കുന്നതിനുമുള്ള ഹെഡർ ഫയലുകൾ ഉൾപ്പെടുത്തുക:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. ഇനിപ്പറയുന്ന കോൾ `setup` ഫംഗ്ഷന്റെ അവസാനം ചേർത്ത് നിലവിലെ സമയം സജ്ജമാക്കുക:

    ```cpp
    initTime();
    ```

1. ഇനിപ്പറയുന്ന വേരിയബിൾ ഡിക്ലറേഷൻ ഫയലിന്റെ മുകളിൽ, include ഡയറക്റ്റീവുകൾക്ക് തൊട്ടുതാഴെ ചേർക്കുക:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    ഇത് ഒരു `IOTHUB_DEVICE_CLIENT_LL_HANDLE`പ്രഖ്യാപിക്കുന്നു; IoT Hub-ലേക്കുള്ള കണക്ഷന്റെ ഒരു ഹാൻഡിലാണിത്.

1. ഇതിന് താഴെ, ഇനിപ്പറയുന്ന കോഡ് ചേർക്കുക:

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

    IoT Hub-ലേക്കുള്ള കണക്ഷന്റെ നില മാറുമ്പോൾ, ഉദാഹരണത്തിന് ബന്ധിപ്പിക്കുമ്പോഴോ വിച്ഛേദിക്കുമ്പോഴോ, വിളിക്കപ്പെടുന്ന ഒരു callback ഫംഗ്ഷനാണ് ഇത് പ്രഖ്യാപിക്കുന്നത്. നില സീരിയൽ പോർട്ടിലേക്ക് അയയ്ക്കും.

1. ഇതിന് താഴെ, IoT Hub-മായി ബന്ധിപ്പിക്കാൻ ഒരു ഫംഗ്ഷൻ ചേർക്കുക:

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

    ഈ കോഡ് ആദ്യം IoT Hub ലൈബ്രറി കോഡ് ആരംഭിക്കുന്നു; തുടർന്ന് `config.h` ഹെഡർ ഫയലിലുള്ള കണക്ഷൻ സ്ട്രിങ് ഉപയോഗിച്ച് ഒരു കണക്ഷൻ സൃഷ്ടിക്കുന്നു. ഈ കണക്ഷൻ MQTT അടിസ്ഥാനമാക്കിയുള്ളതാണ്. കണക്ഷൻ പരാജയപ്പെട്ടാൽ, വിവരം സീരിയൽ പോർട്ടിലേക്ക് അയയ്ക്കും — ഔട്ട്പുട്ടിൽ ഇത് കാണുന്നുവെങ്കിൽ കണക്ഷൻ സ്ട്രിങ് പരിശോധിക്കുക. അവസാനം കണക്ഷൻ നിലയുടെ callback സജ്ജമാക്കുന്നു.

1. ഈ ഫംഗ്ഷൻ വിളിക്കുക `setup` ഫംഗ്ഷനിൽ, വിളിച്ചതിന് താഴെ `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. MQTT ക്ലയന്റിനെപ്പോലെ, ഈ കോഡും ഒരൊറ്റ ത്രെഡിലാണ് പ്രവർത്തിക്കുന്നത്. അതിനാൽ ഹബ്ബിൽ നിന്ന് അയയ്ക്കുന്നതും ഹബ്ബിലേക്ക് അയയ്ക്കുന്നതുമായ സന്ദേശങ്ങൾ പ്രോസസ്സ് ചെയ്യാൻ ഇതിന് സമയം ആവശ്യമാണ്. ഇത് ചെയ്യാൻ `loop` ഫംഗ്ഷന്റെ മുകളിൽ ഇനിപ്പറയുന്നത് ചേർക്കുക:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. ഈ കോഡ് ബിൽഡ് ചെയ്ത് അപ്‌ലോഡ് ചെയ്യുക. സീരിയൽ മോണിറ്ററിൽ കണക്ഷൻ കാണാം:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    ഔട്ട്പുട്ടിൽ, ആദ്യം NTP സമയം ലഭ്യമാക്കുന്നതും തുടർന്ന് ഉപകരണ ക്ലയന്റ് ബന്ധിപ്പിക്കുന്നതും കാണാം. ബന്ധിപ്പിക്കാൻ കുറച്ച് സെക്കൻഡുകൾ എടുത്തേക്കാം; അതിനാൽ ഉപകരണം ബന്ധിപ്പിക്കപ്പെടുന്നതിനിടെ മണ്ണിലെ ഈർപ്പം ഔട്ട്പുട്ടിൽ കണ്ടേക്കാം.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## ടെലിമെട്രി അയയ്ക്കുക

ഇപ്പോൾ നിങ്ങളുടെ ഉപകരണം ബന്ധിപ്പിച്ചുകഴിഞ്ഞു. MQTT ബ്രോക്കറിനു പകരം IoT Hub-ലേക്ക് ടെലിമെട്രി അയയ്ക്കാം.

### ചുമതല - ടെലിമെട്രി അയയ്ക്കുക

1. ഇനിപ്പറയുന്ന ഫംഗ്ഷൻ `setup` ഫംഗ്ഷന് മുകളിൽ ചേർക്കുക:

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    ഒരു പാരാമീറ്ററായി നൽകിയ സ്ട്രിങ്ങിൽ നിന്ന് ഈ കോഡ് IoT Hub സന്ദേശം സൃഷ്ടിച്ച് ഹബ്ബിലേക്ക് അയയ്ക്കുന്നു; തുടർന്ന് സന്ദേശ ഒബ്ജക്റ്റ് വൃത്തിയാക്കുന്നു.

1. ഈ കോഡ് വിളിക്കുക `loop` ഫംഗ്ഷനിൽ, ടെലിമെട്രി സീരിയൽ പോർട്ടിലേക്ക് അയയ്ക്കുന്ന വരിക്ക് തൊട്ടുപിന്നാലെ:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## കമാൻഡുകൾ കൈകാര്യം ചെയ്യുക

റിലേ നിയന്ത്രിക്കാൻ സെർവർ കോഡിൽ നിന്നുള്ള കമാൻഡ് നിങ്ങളുടെ ഉപകരണം കൈകാര്യം ചെയ്യണം. ഇത് ഒരു ഡയറക്റ്റ് മെത്തഡ് അഭ്യർത്ഥനയായി അയയ്ക്കപ്പെടുന്നു.

## ചുമതല - ഡയറക്റ്റ് മെത്തഡ് അഭ്യർത്ഥന കൈകാര്യം ചെയ്യുക

1. ഇനിപ്പറയുന്ന കോഡ് `connectIoTHub` ഫംഗ്ഷനു മുമ്പ് ചേർക്കുക:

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

    ഡയറക്റ്റ് മെത്തഡ് അഭ്യർത്ഥന ലഭിക്കുമ്പോൾ IoT Hub ലൈബ്രറിക്ക് വിളിക്കാവുന്ന ഒരു callback മെത്തഡാണ് ഈ കോഡ് നിർവചിക്കുന്നത്. അഭ്യർത്ഥിക്കുന്ന മെത്തഡ് `method_name` പാരാമീറ്ററിൽ അയയ്ക്കപ്പെടുന്നു. ഈ ഫംഗ്ഷൻ വിളിച്ച മെത്തഡിന്റെ പേര് സീരിയൽ പോർട്ടിൽ പ്രിന്റ് ചെയ്യുന്നു; തുടർന്ന് മെത്തഡിന്റെ പേരനുസരിച്ച് റിലേ ഓൺ അല്ലെങ്കിൽ ഓഫ് ചെയ്യുന്നു.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. ഇനിപ്പറയുന്ന കോഡ് `directMethodCallback` ഫംഗ്ഷന്റെ അവസാനം ചേർക്കുക:

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    ഡയറക്റ്റ് മെത്തഡ് അഭ്യർത്ഥനകൾക്ക് മറുപടി ആവശ്യമാണ്; മറുപടിക്ക് രണ്ട് ഭാഗങ്ങളുണ്ട് — ടെക്സ്റ്റായുള്ള മറുപടിയും റിട്ടേൺ കോഡും. ഇനിപ്പറയുന്ന JSON ഡോക്യുമെന്റായി ഒരു ഫലം ഈ കോഡ് സൃഷ്ടിക്കും:

    ```JSON
    {
        "Result": ""
    }
    ```

    തുടർന്ന് ഇത് `response` പാരാമീറ്ററിലേക്ക് പകർത്തുകയും ഈ മറുപടിയുടെ വലുപ്പം `response_size` പാരാമീറ്ററിൽ സജ്ജമാക്കുകയും ചെയ്യും. തുടർന്ന് ഈ കോഡ് `IOTHUB_CLIENT_OK` തിരികെ നൽകുന്നു; മെത്തഡ് ശരിയായി കൈകാര്യം ചെയ്തതായി ഇത് സൂചിപ്പിക്കുന്നു.

1. ഇനിപ്പറയുന്നത് `connectIoTHub` ഫംഗ്ഷന്റെ അവസാനം ചേർത്ത് callback ബന്ധിപ്പിക്കുക:

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. ഇത് `loop` ഫംഗ്ഷൻ, IoT Hub അയക്കുന്ന ഇവന്റുകൾ പ്രോസസ്സ് ചെയ്യാൻ `IoTHubDeviceClient_LL_DoWork` ഫംഗ്ഷനെ വിളിക്കും. എന്നാൽ `delay`കാരണം ഇത് ഓരോ 10 സെക്കൻഡിലും മാത്രമാണ് വിളിക്കപ്പെടുന്നത്; അതിനാൽ ഡയറക്റ്റ് മെത്തഡുകൾ ഓരോ 10 സെക്കൻഡിലും മാത്രമേ പ്രോസസ്സ് ചെയ്യൂ. ഇത് കൂടുതൽ കാര്യക്ഷമമാക്കാൻ, 10 സെക്കൻഡ് വൈകൽ പല ചെറിയ വൈകലുകളായി നടപ്പാക്കുകയും ഓരോ തവണയും `IoTHubDeviceClient_LL_DoWork` വിളിക്കുകയും ചെയ്യാം. ഇത് ചെയ്യാൻ, ഇനിപ്പറയുന്ന കോഡ് `loop` ഫംഗ്ഷന് മുകളിൽ ചേർക്കുക:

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

    ഈ കോഡ് ആവർത്തിച്ച് ലൂപ്പ് ചെയ്ത് `IoTHubDeviceClient_LL_DoWork` വിളിക്കുകയും ഓരോ തവണയും 100 ms വൈകുകയും ചെയ്യും. ഇതിൽ നൽകിയിരിക്കുന്ന സമയത്തേക്ക് വൈകാൻ ആവശ്യമായത്ര തവണ ഇത് ആവർത്തിക്കും  `delay_time` പാരാമീറ്ററിൽ. അതിനാൽ ഡയറക്റ്റ് മെത്തഡ് അഭ്യർത്ഥനകൾ പ്രോസസ്സ് ചെയ്യാൻ ഉപകരണം പരമാവധി 100 ms മാത്രമേ കാത്തിരിക്കൂ.

1. ൽ `loop` ഫംഗ്ഷനിൽ, വിളി നീക്കം ചെയ്യുക `IoTHubDeviceClient_LL_DoWork`എന്നിട്ട് `delay(10000)` ഈ പുതിയ ഫംഗ്ഷൻ വിളിക്കാൻ, വിളിക്ക് പകരം ഇനിപ്പറയുന്നത് ചേർക്കുക:

    ```cpp
    work_delay(10000);
    ```

> 💁 ഈ കോഡ് കണ്ടെത്താനാകുന്നത് [കോഡ്/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) ഫോൾഡറിലാണ്.

😀 നിങ്ങളുടെ മണ്ണിലെ ഈർപ്പം സെൻസർ പ്രോഗ്രാം IoT Hub-മായി ബന്ധിപ്പിച്ചിരിക്കുന്നു!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**അറിയിപ്പ്**:
ഈ രേഖ AI പരിഭാഷാ സേവനം [Co-op Translator](https://github.com/Azure/co-op-translator) ഉപയോഗിച്ച് പരിഭാഷപ്പെടുത്തിയതാണ്. ഞങ്ങൾ കൃത്യതയ്ക്കായി ശ്രമിക്കുന്നുവെങ്കിലും, ഓട്ടോമേറ്റഡ് പരിഭാഷകളിൽ പിഴവുകൾ അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. അതിന്റെ സ്വാഭാവിക ഭാഷയിലുള്ള അസൽ രേഖയാണ് പ്രാമാണികമായ ഉറവിടമായി പരിഗണിക്കേണ്ടത്. നിർണായകമായ വിവരങ്ങൾക്ക്, പ്രൊഫഷണൽ മനുഷ്യ പരിഭാഷ ശുപാർശ ചെയ്യുന്നു. ഈ പരിഭാഷ ഉപയോഗിച്ച് ഉണ്ടാകുന്ന തെറ്റിദ്ധാരണകൾ അല്ലെങ്കിൽ തെറ്റായ വ്യാഖ്യാനങ്ങൾക്കായി ഞങ്ങൾ ഉത്തരവാദികളല്ല.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->