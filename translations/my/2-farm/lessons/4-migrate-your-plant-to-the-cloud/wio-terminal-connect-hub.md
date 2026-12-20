# သင်၏ IoT စက်ကို cloud နှင့် ချိတ်ဆက်ပါ - Wio Terminal

ဤသင်ခန်းစာအပိုင်းတွင် telemetry ပေးပို့ပြီး command များလက်ခံရန် သင်၏ Wio Terminal ကို IoT Hub နှင့် ချိတ်ဆက်ပါမည်။

## သင်၏စက်ကို IoT Hub နှင့် ချိတ်ဆက်ပါ

နောက်တစ်ဆင့်မှာ သင်၏စက်ကို IoT Hub နှင့် ချိတ်ဆက်ရန်ဖြစ်သည်။

### လုပ်ဆောင်ရန် - IoT Hub နှင့် ချိတ်ဆက်ခြင်း

1. ဖွင့်ပါ `soil-moisture-sensor` VS Code ရှိ ပရောဂျက်ကို

1. ဖွင့်ပါ `platformio.ini` ဖိုင်ကို။ ဖယ်ရှားပါ `knolleary/PubSubClient` စာကြည့်တိုက် dependency ကို။ ၎င်းကို အများသုံး MQTT broker နှင့် ချိတ်ဆက်ရန် အသုံးပြုခဲ့ပြီး IoT Hub နှင့် ချိတ်ဆက်ရန် မလိုအပ်ပါ။

1. အောက်ပါစာကြည့်တိုက် dependency များကို ထည့်ပါ-

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    အဆိုပါ `Seeed Arduino RTC` စာကြည့်တိုက်သည် Wio Terminal ရှိ အချိန်နှင့်တစ်ပြေးညီနာရီနှင့် အပြန်အလှန်လုပ်ဆောင်ရန် ကုဒ်ကို ပံ့ပိုးပေးပြီး အချိန်ကို မှတ်တမ်းတင်ရန် အသုံးပြုသည်။ ကျန်စာကြည့်တိုက်များက သင်၏ IoT စက်ကို IoT Hub နှင့် ချိတ်ဆက်နိုင်စေသည်။

1. အောက်ပါတို့ကို `platformio.ini` ဖိုင်၏အောက်ဆုံးတွင် ထည့်ပါ-

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    ၎င်းသည် Arduino IoT Hub ကုဒ်ကို compile လုပ်ရာတွင် လိုအပ်သည့် compiler flag ကို သတ်မှတ်ပေးသည်။

1. ဖွင့်ပါ `config.h` header ဖိုင်ကို။ MQTT ဆက်တင်အားလုံးကို ဖယ်ရှားပြီး စက်၏ connection string အတွက် အောက်ပါ constant ကို ထည့်ပါ-

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    အစားထိုးပါ `<connection string>` အစောပိုင်းက ကူးယူထားသော သင်၏စက်အတွက် connection string ဖြင့်။

1. IoT Hub နှင့် ချိတ်ဆက်မှုသည် အချိန်အခြေပြု token ကို အသုံးပြုသည်။ ထို့ကြောင့် IoT စက်သည် လက်ရှိအချိန်ကို သိရှိရန် လိုအပ်သည်။ Windows၊ macOS သို့မဟုတ် Linux ကဲ့သို့သော လည်ပတ်မှုစနစ်များနှင့် မတူဘဲ microcontroller များသည် လက်ရှိအချိန်ကို အင်တာနက်မှ အလိုအလျောက် ထပ်တူပြုခြင်းမရှိပါ။ ထို့ကြောင့် လက်ရှိအချိန်ကို [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) ဆာဗာမှ ရယူရန် ကုဒ်ထည့်ရန် လိုအပ်မည်ဖြစ်သည်။ အချိန်ကို ရယူပြီးသည်နှင့် ၎င်းကို Wio Terminal ရှိ အချိန်နှင့်တစ်ပြေးညီနာရီတွင် သိမ်းဆည်းနိုင်ပြီး၊ စက်တွင် လျှပ်စစ်ဓာတ်အားပြတ်တောက်မှုမရှိပါက နောက်ပိုင်းတွင် အချိန်မှန်ကို ရယူနိုင်မည်ဖြစ်သည်။ အောက်ပါကုဒ်ပါသော `ntp.h` အမည်ရှိ ဖိုင်အသစ်တစ်ခုကို ထည့်ပါ-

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

    ဤကုဒ်၏ အသေးစိတ်အချက်များသည် ဤသင်ခန်းစာ၏ အကျယ်အဝန်းပြင်ပတွင် ရှိသည်။ ၎င်းသည် အမည်ရှိ function တစ်ခုကို သတ်မှတ်ထားသည် `initTime` ၎င်းသည် NTP ဆာဗာမှ လက်ရှိအချိန်ကို ရယူပြီး Wio Terminal ရှိ နာရီကို သတ်မှတ်ရန် အသုံးပြုသည်။

1. ဖွင့်ပါ `main.cpp` ဖိုင်ကိုဖွင့်ပြီး အပါအဝင် MQTT ကုဒ်အားလုံးကို ဖယ်ရှားပါ `PubSubClient.h` header ဖိုင်၊ `PubSubClient` variable ကြေညာချက်၊ `reconnectMQTTClient` နှင့် `createMQTTClient` method များအပြင် ဤ variable များနှင့် method များကို ခေါ်ဆိုထားသည့်နေရာများအားလုံးကိုပါ ဖယ်ရှားပါ။ ဤဖိုင်တွင် WiFi နှင့်ချိတ်ဆက်ရန်၊ မြေဆီလွှာစိုထိုင်းဆကို ရယူရန်နှင့် ၎င်းပါဝင်သည့် JSON document တစ်ခု ဖန်တီးရန် ကုဒ်များသာ ပါဝင်သင့်သည်။

1. အောက်ပါတို့ကို ထည့်ပါ `#include` ညွှန်ကြားချက်များကို `main.cpp` ဖိုင်၏ အပေါ်ဆုံးတွင် ထည့်ပြီး IoT Hub စာကြည့်တိုက်များအတွက် header ဖိုင်များနှင့် အချိန်သတ်မှတ်ခြင်းဆိုင်ရာ header ဖိုင်များကို ထည့်သွင်းပါ-

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. အောက်ပါခေါ်ဆိုမှုကို `setup` function ၏ အဆုံးတွင် ထည့်ပြီး လက်ရှိအချိန်ကို သတ်မှတ်ပါ-

    ```cpp
    initTime();
    ```

1. အောက်ပါ variable ကြေညာချက်ကို include ညွှန်ကြားချက်များအောက်၊ ဖိုင်၏ အပေါ်ဆုံးတွင် ထည့်ပါ-

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    ၎င်းသည် `IOTHUB_DEVICE_CLIENT_LL_HANDLE`ကို ကြေညာပြီး IoT Hub နှင့် ချိတ်ဆက်မှုအတွက် handle တစ်ခုဖြစ်သည်။

1. ၎င်း၏အောက်တွင် အောက်ပါကုဒ်ကို ထည့်ပါ-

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

    ၎င်းသည် IoT Hub နှင့် ချိတ်ဆက်မှု အခြေအနေပြောင်းလဲသည့်အခါ၊ ဥပမာ ချိတ်ဆက်ခြင်း သို့မဟုတ် ချိတ်ဆက်မှုပြတ်တောက်ခြင်းဖြစ်သည့်အခါ ခေါ်ဆိုမည့် callback function တစ်ခုကို ကြေညာသည်။ အခြေအနေကို serial port သို့ ပေးပို့သည်။

1. ၎င်း၏အောက်တွင် IoT Hub နှင့် ချိတ်ဆက်ရန် function တစ်ခု ထည့်ပါ-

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

    ဤကုဒ်သည် IoT Hub စာကြည့်တိုက်ကုဒ်ကို စတင်ပြင်ဆင်ပြီး `config.h` header ဖိုင်ရှိ connection string ကို အသုံးပြု၍ ချိတ်ဆက်မှုတစ်ခု ဖန်တီးသည်။ ဤချိတ်ဆက်မှုသည် MQTT ကို အခြေခံထားသည်။ ချိတ်ဆက်မှု မအောင်မြင်ပါက serial port သို့ အကြောင်းကြားသည်။ output တွင် ၎င်းကိုတွေ့ပါက connection string ကို စစ်ဆေးပါ။ နောက်ဆုံးတွင် ချိတ်ဆက်မှုအခြေအနေ callback ကို သတ်မှတ်ပေးသည်။

1. ဤ function ကို ခေါ်ပါ `setup` function ထဲတွင် `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. MQTT client ကဲ့သို့ပင် ဤကုဒ်သည် thread တစ်ခုတည်းတွင် အလုပ်လုပ်သောကြောင့် Hub မှ ပေးပို့လာသော မက်ဆေ့ချ်များနှင့် Hub သို့ ပေးပို့သော မက်ဆေ့ချ်များကို လုပ်ဆောင်ရန် အချိန်လိုအပ်သည်။ ၎င်းကိုလုပ်ဆောင်ရန် အောက်ပါတို့ကို `loop` function ၏ အပေါ်ဆုံးတွင် ထည့်ပါ-

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. ဤကုဒ်ကို build လုပ်ပြီး upload တင်ပါ။ serial monitor တွင် ချိတ်ဆက်မှုကို တွေ့ရပါမည်-

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    output တွင် NTP အချိန်ကို ရယူပြီးနောက် device client ချိတ်ဆက်နေသည်ကို တွေ့ရပါမည်။ ချိတ်ဆက်ရန် စက္ကန့်အနည်းငယ် ကြာနိုင်သဖြင့် စက်ချိတ်ဆက်နေစဉ် output တွင် မြေဆီလွှာစိုထိုင်းဆကို တွေ့ရနိုင်သည်။

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## Telemetry ပေးပို့ခြင်း

ယခုအခါ သင်၏စက် ချိတ်ဆက်ပြီးဖြစ်သောကြောင့် MQTT broker အစား IoT Hub သို့ telemetry ပေးပို့နိုင်သည်။

### လုပ်ဆောင်ရန် - telemetry ပေးပို့ခြင်း

1. အောက်ပါ function ကို `setup` function ၏ အပေါ်တွင် ထည့်ပါ-

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    ဤကုဒ်သည် parameter အဖြစ်ပေးထားသော string မှ IoT Hub မက်ဆေ့ချ်တစ်ခု ဖန်တီးပြီး Hub သို့ ပေးပို့ကာ မက်ဆေ့ချ် object ကို ရှင်းလင်းပေးသည်။

1. ဤကုဒ်ကို `loop` function ထဲတွင် telemetry ကို serial port သို့ ပေးပို့သည့် စာကြောင်း၏ ချက်ချင်းနောက်တွင် ခေါ်ပါ-

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## Command များကို ကိုင်တွယ်ခြင်း

relay ကို ထိန်းချုပ်ရန် သင်၏စက်သည် server ကုဒ်မှ ပေးပို့သော command တစ်ခုကို ကိုင်တွယ်ရန် လိုအပ်သည်။ ၎င်းကို direct method request အဖြစ် ပေးပို့သည်။

## လုပ်ဆောင်ရန် - direct method request ကို ကိုင်တွယ်ခြင်း

1. အောက်ပါကုဒ်ကို `connectIoTHub` function ၏ ရှေ့တွင် ထည့်ပါ-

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

    ဤကုဒ်သည် direct method request တစ်ခုကို လက်ခံရရှိသည့်အခါ IoT Hub စာကြည့်တိုက်မှ ခေါ်ဆိုနိုင်သော callback method တစ်ခုကို သတ်မှတ်သည်။ တောင်းဆိုထားသည့် method ကို `method_name` parameter တွင် ပေးပို့သည်။ ဤ function သည် ခေါ်ဆိုထားသော method ကို serial port တွင် ပြသပြီး method အမည်ပေါ်မူတည်၍ relay ကို အဖွင့် သို့မဟုတ် အပိတ်လုပ်သည်။

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. အောက်ပါကုဒ်ကို `directMethodCallback` function ၏ အဆုံးတွင် ထည့်ပါ-

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    Direct method request များအတွက် တုံ့ပြန်ချက်လိုအပ်ပြီး တုံ့ပြန်ချက်တွင် အပိုင်းနှစ်ပိုင်းပါဝင်သည် - စာသားအဖြစ် တုံ့ပြန်ချက်နှင့် return code ဖြစ်သည်။ ဤကုဒ်သည် အောက်ပါ JSON document ကဲ့သို့ ရလဒ်တစ်ခုကို ဖန်တီးပေးမည်-

    ```JSON
    {
        "Result": ""
    }
    ```

    ထို့နောက် ၎င်းကို `response` parameter ထဲသို့ ကူးယူပြီး ဤတုံ့ပြန်ချက်၏ အရွယ်အစားကို `response_size` parameter တွင် သတ်မှတ်သည်။ ထို့နောက် ဤကုဒ်သည် `IOTHUB_CLIENT_OK` ကို ပြန်ပေးကာ method ကို မှန်ကန်စွာ ကိုင်တွယ်ပြီးကြောင်း ပြသသည်။

1. အောက်ပါတို့ကို `connectIoTHub` function ၏ အဆုံးတွင် ထည့်၍ callback ကို ချိတ်ဆက်ပါ-

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. အဆိုပါ `loop` function သည် `IoTHubDeviceClient_LL_DoWork` function ကို ခေါ်၍ IoT Hub မှ ပေးပို့သော event များကို လုပ်ဆောင်မည်ဖြစ်သည်။ ၎င်းကို `delay`ကြောင့် ၁၀ စက္ကန့်တိုင်းမှသာ ခေါ်ဆိုပြီး direct method များကိုလည်း ၁၀ စက္ကန့်တိုင်းမှသာ လုပ်ဆောင်မည်ဖြစ်သည်။ ပိုမိုထိရောက်စေရန် ၁၀ စက္ကန့်ကြာစောင့်ဆိုင်းမှုကို တိုတောင်းသော စောင့်ဆိုင်းမှုများစွာအဖြစ် အကောင်အထည်ဖော်ပြီး တစ်ကြိမ်စီတွင် `IoTHubDeviceClient_LL_DoWork` ကို ခေါ်ဆိုနိုင်သည်။ ၎င်းကိုလုပ်ဆောင်ရန် အောက်ပါကုဒ်ကို `loop` function ၏ အပေါ်တွင် ထည့်ပါ-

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

    ဤကုဒ်သည် ထပ်ခါထပ်ခါ loop လုပ်ကာ `IoTHubDeviceClient_LL_DoWork` ကို ခေါ်ဆိုပြီး တစ်ကြိမ်စီတွင် ၁၀၀ ms စောင့်ဆိုင်းမည်ဖြစ်သည်။  `delay_time` parameter တွင် ပေးထားသော အချိန်အတိုင်း စောင့်ဆိုင်းရန် လိုအပ်သလောက် အကြိမ်ရေ လုပ်ဆောင်မည်ဖြစ်သည်။ ထို့ကြောင့် direct method request များကို လုပ်ဆောင်ရန် စက်သည် အများဆုံး ၁၀၀ ms သာ စောင့်ဆိုင်းရမည်ဖြစ်သည်။

1. အဆိုပါ `loop` function ထဲတွင် `IoTHubDeviceClient_LL_DoWork`ကို ခေါ်ဆိုထားသည့်အရာကို ဖယ်ရှားပြီး `delay(10000)` ခေါ်ဆိုမှုနေရာတွင် ဤ function အသစ်ကို ခေါ်ဆိုရန် အောက်ပါကုဒ်ကို အစားထိုးပါ-

    ```cpp
    work_delay(10000);
    ```

> 💁 ဤကုဒ်ကို [ကုဒ်/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) ဖိုလ်ဒါတွင် တွေ့နိုင်သည်။

😀 သင်၏ မြေဆီလွှာစိုထိုင်းဆ အာရုံခံကိရိယာ ပရိုဂရမ်သည် သင်၏ IoT Hub နှင့် ချိတ်ဆက်ပြီးဖြစ်သည်!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->