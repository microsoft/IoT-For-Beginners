# เชื่อมต่ออุปกรณ์ IoT ของคุณกับคลาวด์ - Wio Terminal

ในบทเรียนส่วนนี้ คุณจะเชื่อมต่อ Wio Terminal กับ IoT Hub เพื่อส่งข้อมูล telemetry และรับคำสั่ง

## เชื่อมต่ออุปกรณ์ของคุณกับ IoT Hub

ขั้นตอนถัดไปคือการเชื่อมต่ออุปกรณ์ของคุณกับ IoT Hub

### งาน - เชื่อมต่อกับ IoT Hub

1. เปิด `soil-moisture-sensor` โปรเจ็กต์ใน VS Code

1. เปิด `platformio.ini` ไฟล์ ลบ `knolleary/PubSubClient` การพึ่งพาไลบรารี ส่วนนี้ใช้เชื่อมต่อกับ MQTT broker สาธารณะ และไม่จำเป็นสำหรับการเชื่อมต่อกับ IoT Hub

1. เพิ่มการพึ่งพาไลบรารีต่อไปนี้:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    ไลบรารี `Seeed Arduino RTC` มีโค้ดสำหรับใช้งานนาฬิกาเรียลไทม์ใน Wio Terminal ซึ่งใช้ติดตามเวลา ส่วนไลบรารีที่เหลือช่วยให้อุปกรณ์ IoT ของคุณเชื่อมต่อกับ IoT Hub ได้

1. เพิ่มข้อความต่อไปนี้ที่ด้านล่างของ `platformio.ini` ไฟล์:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    การดำเนินการนี้จะตั้งค่าแฟล็กของคอมไพเลอร์ที่จำเป็นเมื่อคอมไพล์โค้ด Arduino IoT Hub

1. เปิด `config.h` ไฟล์ส่วนหัว ลบการตั้งค่า MQTT ทั้งหมด แล้วเพิ่มค่าคงที่ต่อไปนี้สำหรับสตริงการเชื่อมต่ออุปกรณ์:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    แทนที่ `<connection string>` ด้วยสตริงการเชื่อมต่อของอุปกรณ์ที่คุณคัดลอกไว้ก่อนหน้านี้

1. การเชื่อมต่อกับ IoT Hub ใช้โทเค็นที่อิงตามเวลา ซึ่งหมายความว่าอุปกรณ์ IoT ต้องทราบเวลาปัจจุบัน ไมโครคอนโทรลเลอร์จะไม่ซิงโครไนซ์เวลาปัจจุบันผ่านอินเทอร์เน็ตโดยอัตโนมัติเหมือนระบบปฏิบัติการอย่าง Windows, macOS หรือ Linux ดังนั้นคุณจึงต้องเพิ่มโค้ดเพื่อดึงเวลาปัจจุบันจากเซิร์ฟเวอร์ [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) เมื่อดึงเวลาได้แล้ว ก็สามารถจัดเก็บเวลาไว้ในนาฬิกาเรียลไทม์ของ Wio Terminal เพื่อให้เรียกดูเวลาที่ถูกต้องได้ในภายหลัง โดยมีเงื่อนไขว่าอุปกรณ์ต้องไม่สูญเสียพลังงาน เพิ่มไฟล์ใหม่ชื่อ `ntp.h` โดยใช้โค้ดต่อไปนี้:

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

    รายละเอียดของโค้ดนี้อยู่นอกขอบเขตของบทเรียนนี้ โดยโค้ดจะกำหนดฟังก์ชันชื่อ `initTime` ซึ่งดึงเวลาปัจจุบันจากเซิร์ฟเวอร์ NTP แล้วใช้ตั้งค่านาฬิกาบน Wio Terminal

1. เปิด `main.cpp` ไฟล์ แล้วลบโค้ด MQTT ทั้งหมด รวมถึง `PubSubClient.h` ไฟล์ส่วนหัว การประกาศ `PubSubClient` ตัวแปร `reconnectMQTTClient` และ `createMQTTClient` เมธอด ตลอดจนการเรียกใช้ตัวแปรและเมธอดเหล่านี้ ไฟล์นี้ควรมีเฉพาะโค้ดสำหรับเชื่อมต่อ WiFi อ่านค่าความชื้นในดิน และสร้างเอกสาร JSON ที่มีข้อมูลดังกล่าว

1. เพิ่ม `#include` คำสั่ง `main.cpp` ต่อไปนี้ไว้ที่ด้านบนของไฟล์ เพื่อรวมไฟล์ส่วนหัวของไลบรารี IoT Hub และสำหรับการตั้งเวลา:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. เพิ่มการเรียกใช้ต่อไปนี้ที่ท้าย `setup` ฟังก์ชัน เพื่อตั้งเวลาปัจจุบัน:

    ```cpp
    initTime();
    ```

1. เพิ่มการประกาศตัวแปรต่อไปนี้ไว้ที่ด้านบนของไฟล์ ใต้คำสั่ง include:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    คำสั่งนี้ประกาศ `IOTHUB_DEVICE_CLIENT_LL_HANDLE`ซึ่งเป็นตัวจัดการการเชื่อมต่อกับ IoT Hub

1. เพิ่มโค้ดต่อไปนี้ไว้ด้านล่าง:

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

    คำสั่งนี้ประกาศฟังก์ชัน callback ซึ่งจะถูกเรียกเมื่อสถานะการเชื่อมต่อกับ IoT Hub เปลี่ยนแปลง เช่น เมื่อเชื่อมต่อหรือยกเลิกการเชื่อมต่อ โดยสถานะจะแสดงทางพอร์ตอนุกรม

1. เพิ่มฟังก์ชันสำหรับเชื่อมต่อกับ IoT Hub ไว้ด้านล่าง:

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

    โค้ดนี้เริ่มต้นโค้ดไลบรารี IoT Hub จากนั้นสร้างการเชื่อมต่อโดยใช้สตริงการเชื่อมต่อในไฟล์ `config.h` ส่วนหัว การเชื่อมต่อนี้ใช้ MQTT หากการเชื่อมต่อล้มเหลว ข้อความจะแสดงทางพอร์ตอนุกรม หากเห็นข้อความนี้ในผลลัพธ์ ให้ตรวจสอบสตริงการเชื่อมต่อ สุดท้ายจะตั้งค่า callback สำหรับสถานะการเชื่อมต่อ

1. เรียกใช้ฟังก์ชันนี้ใน `setup` ฟังก์ชัน ใต้การเรียกใช้ `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. เช่นเดียวกับ MQTT client โค้ดนี้ทำงานในเธรดเดียว จึงต้องใช้เวลาในการประมวลผลข้อความที่ส่งมาจากฮับและส่งไปยังฮับ เพิ่มข้อความต่อไปนี้ไว้ที่ด้านบนของ `loop` ฟังก์ชันเพื่อดำเนินการดังกล่าว:

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. สร้างและอัปโหลดโค้ดนี้ คุณจะเห็นการเชื่อมต่อใน serial monitor:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    ในผลลัพธ์ คุณจะเห็นการดึงเวลาจาก NTP ตามด้วยการเชื่อมต่อของ device client การเชื่อมต่ออาจใช้เวลาสองสามวินาที ดังนั้นระหว่างที่อุปกรณ์กำลังเชื่อมต่อ คุณอาจเห็นค่าความชื้นในดินแสดงในผลลัพธ์

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## ส่งข้อมูล telemetry

เมื่ออุปกรณ์ของคุณเชื่อมต่อแล้ว คุณสามารถส่งข้อมูล telemetry ไปยัง IoT Hub แทน MQTT broker ได้

### งาน - ส่งข้อมูล telemetry

1. เพิ่มฟังก์ชันต่อไปนี้ไว้เหนือ `setup` ฟังก์ชัน:

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    โค้ดนี้สร้างข้อความ IoT Hub จากสตริงที่ส่งเข้ามาเป็นพารามิเตอร์ แล้วส่งไปยังฮับ จากนั้นจึงล้างออบเจ็กต์ข้อความ

1. เรียกใช้โค้ดนี้ใน `loop` ฟังก์ชัน โดยวางไว้ถัดจากบรรทัดที่ส่งข้อมูล telemetry ไปยังพอร์ตอนุกรม:

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## จัดการคำสั่ง

อุปกรณ์ของคุณต้องจัดการคำสั่งจากโค้ดฝั่งเซิร์ฟเวอร์เพื่อควบคุมรีเลย์ โดยคำสั่งนี้จะถูกส่งมาในรูปแบบคำขอ direct method

## งาน - จัดการคำขอ direct method

1. เพิ่มโค้ดต่อไปนี้ไว้ก่อน `connectIoTHub` ฟังก์ชัน:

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

    โค้ดนี้กำหนดเมธอด callback ที่ไลบรารี IoT Hub สามารถเรียกใช้เมื่อได้รับคำขอ direct method เมธอดที่ร้องขอจะถูกส่งมาในพารามิเตอร์ `method_name` ฟังก์ชันนี้พิมพ์ชื่อเมธอดที่ถูกเรียกไปยังพอร์ตอนุกรม จากนั้นจึงเปิดหรือปิดรีเลย์ตามชื่อเมธอด

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. เพิ่มโค้ดต่อไปนี้ไว้ท้าย `directMethodCallback` ฟังก์ชัน:

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    คำขอ direct method ต้องมีการตอบกลับ ซึ่งแบ่งเป็นสองส่วน ได้แก่ ข้อความตอบกลับและรหัสส่งคืน โค้ดนี้จะสร้างผลลัพธ์เป็นเอกสาร JSON ดังต่อไปนี้:

    ```JSON
    {
        "Result": ""
    }
    ```

    จากนั้นจะคัดลอกข้อมูลนี้ไปยังพารามิเตอร์ `response` และกำหนดขนาดของการตอบกลับนี้ในพารามิเตอร์ `response_size` โค้ดนี้จะส่งค่ากลับ `IOTHUB_CLIENT_OK` เพื่อระบุว่าจัดการเมธอดได้ถูกต้องแล้ว

1. เชื่อมต่อ callback โดยเพิ่มข้อความต่อไปนี้ไว้ท้าย `connectIoTHub` ฟังก์ชัน:

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. ฟังก์ชัน `loop` จะเรียกใช้ฟังก์ชัน `IoTHubDeviceClient_LL_DoWork` เพื่อประมวลผลเหตุการณ์ที่ IoT Hub ส่งมา โดยจะเรียกใช้ทุก 10 วินาทีเท่านั้น เนื่องจาก `delay`ดังนั้น direct method จึงได้รับการประมวลผลทุก 10 วินาทีเท่านั้น เพื่อให้มีประสิทธิภาพมากขึ้น คุณสามารถแบ่งการหน่วงเวลา 10 วินาทีออกเป็นช่วงสั้น ๆ หลายครั้ง โดยเรียกใช้ `IoTHubDeviceClient_LL_DoWork` ในแต่ละครั้ง เพิ่มโค้ดต่อไปนี้ไว้เหนือ `loop` ฟังก์ชัน:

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

    โค้ดนี้จะวนซ้ำ โดยเรียกใช้ `IoTHubDeviceClient_LL_DoWork` และหน่วงเวลา 100 มิลลิวินาทีในแต่ละครั้ง โค้ดจะทำซ้ำตามจำนวนครั้งที่จำเป็นเพื่อหน่วงเวลาให้ครบตามระยะเวลาที่ระบุในพารามิเตอร์  `delay_time` ซึ่งหมายความว่าอุปกรณ์จะรอไม่เกิน 100 มิลลิวินาทีก่อนประมวลผลคำขอ direct method

1. ในฟังก์ชัน `loop` ลบการเรียกใช้ `IoTHubDeviceClient_LL_DoWork`แล้วแทนที่การเรียกใช้ `delay(10000)` ด้วยโค้ดต่อไปนี้ เพื่อเรียกใช้ฟังก์ชันใหม่นี้:

    ```cpp
    work_delay(10000);
    ```

> 💁 คุณสามารถดูโค้ดนี้ได้ในโฟลเดอร์ [code/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) โฟลเดอร์

😀 โปรแกรมเซ็นเซอร์วัดความชื้นในดินของคุณเชื่อมต่อกับ IoT Hub แล้ว!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->