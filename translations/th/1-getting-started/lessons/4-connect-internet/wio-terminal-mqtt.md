# ควบคุมไฟกลางคืนผ่านอินเทอร์เน็ต - Wio Terminal

ต้องเขียนโค้ดให้อุปกรณ์ IoT สื่อสารกับ *test.mosquitto.org* โดยใช้ MQTT เพื่อส่งค่าเทเลเมทรีจากการอ่านค่าของเซ็นเซอร์แสง และรับคำสั่งเพื่อควบคุม LED

ในบทเรียนส่วนนี้ คุณจะเชื่อมต่อ Wio Terminal เข้ากับ MQTT broker

## ติดตั้งไลบรารี Arduino สำหรับ WiFi และ MQTT

ในการสื่อสารกับ MQTT broker คุณต้องติดตั้งไลบรารี Arduino บางตัวเพื่อใช้งานชิป WiFi ใน Wio Terminal และสื่อสารผ่าน MQTT เมื่อต้องพัฒนาสำหรับอุปกรณ์ Arduino คุณสามารถใช้ไลบรารีได้หลากหลาย ซึ่งมีซอร์สโค้ดแบบโอเพนซอร์สและรองรับความสามารถมากมาย Seeed เผยแพร่ไลบรารีสำหรับ Wio Terminal ซึ่งช่วยให้อุปกรณ์สื่อสารผ่าน WiFi ได้ นักพัฒนารายอื่นได้เผยแพร่ไลบรารีสำหรับสื่อสารกับ MQTT broker และคุณจะใช้ไลบรารีเหล่านี้กับอุปกรณ์ของคุณ

ไลบรารีเหล่านี้จัดเตรียมในรูปแบบซอร์สโค้ด ซึ่งสามารถนำเข้าไปยัง PlatformIO และคอมไพล์สำหรับอุปกรณ์ของคุณได้โดยอัตโนมัติ ด้วยวิธีนี้ ไลบรารี Arduino จะทำงานได้บนอุปกรณ์ทุกชนิดที่รองรับเฟรมเวิร์ก Arduino โดยมีเงื่อนไขว่าอุปกรณ์ต้องมีฮาร์ดแวร์เฉพาะที่ไลบรารีนั้นต้องใช้ ไลบรารีบางตัว เช่น ไลบรารี WiFi ของ Seeed ใช้ได้กับฮาร์ดแวร์บางรุ่นเท่านั้น

สามารถติดตั้งไลบรารีไว้ในระบบโดยรวมและคอมไพล์เมื่อจำเป็น หรือติดตั้งไว้ในโปรเจกต์ใดโปรเจกต์หนึ่งก็ได้ สำหรับงานนี้ เราจะติดตั้งไลบรารีไว้ในโปรเจกต์

✅ คุณสามารถเรียนรู้เพิ่มเติมเกี่ยวกับการจัดการไลบรารี รวมถึงวิธีค้นหาและติดตั้งไลบรารีได้จาก [เอกสารไลบรารี PlatformIO](https://docs.platformio.org/en/latest/librarymanager/index.html).

### งาน - ติดตั้งไลบรารี Arduino สำหรับ WiFi และ MQTT

ติดตั้งไลบรารี Arduino

1. เปิดโปรเจกต์ nightlight ใน VS Code

1. เพิ่มข้อความต่อไปนี้ไว้ท้าย `platformio.ini` ไฟล์:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    ส่วนนี้นำเข้าไลบรารี WiFi ของ Seeed โดย `@ <number>` ไวยากรณ์นี้ใช้ระบุหมายเลขเวอร์ชันของไลบรารีโดยเฉพาะ

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. เพิ่มข้อความต่อไปนี้ลงใน `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    ส่วนนี้นำเข้า [PubSubClient](https://github.com/knolleary/pubsubclient)ซึ่งเป็นไคลเอนต์ MQTT สำหรับ Arduino

## เชื่อมต่อกับ WiFi

ตอนนี้สามารถเชื่อมต่อ Wio Terminal กับ WiFi ได้แล้ว

### งาน - เชื่อมต่อกับ WiFi

เชื่อมต่อ Wio Terminal กับ WiFi

1. สร้างไฟล์ใหม่ในโฟลเดอร์ `src` ชื่อ `config.h`คุณทำได้โดยเลือกโฟลเดอร์ `src` หรือ `main.cpp` ไฟล์ภายในโฟลเดอร์ แล้วเลือกปุ่ม **ไฟล์ใหม่** จากตัวสำรวจไฟล์ ปุ่มนี้จะปรากฏเฉพาะเมื่อเคอร์เซอร์อยู่เหนือส่วนตัวสำรวจไฟล์เท่านั้น

    ![ปุ่มสร้างไฟล์ใหม่](../../../../../translated_images/th/vscode-new-file-button.182702340fe6723c.webp)

1. เพิ่มโค้ดต่อไปนี้ลงในไฟล์นี้ เพื่อกำหนดค่าคงที่สำหรับข้อมูลรับรอง WiFi ของคุณ:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    แทนที่ `<SSID>` ด้วย SSID ของ WiFi ของคุณ และแทนที่ `<PASSWORD>` ด้วยรหัสผ่าน WiFi ของคุณ

1. เปิดไฟล์ `main.cpp` ไฟล์

1. เพิ่มคำสั่ง `#include` ต่อไปนี้ไว้ที่ด้านบนของไฟล์:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    ส่วนนี้นำเข้าไฟล์ส่วนหัวของไลบรารีที่คุณเพิ่มไว้ก่อนหน้านี้ รวมถึงไฟล์ส่วนหัวสำหรับการกำหนดค่าด้วย ไฟล์ส่วนหัวเหล่านี้จำเป็นเพื่อแจ้งให้ PlatformIO นำโค้ดจากไลบรารีเข้ามา หากไม่ได้ระบุไฟล์ส่วนหัวเหล่านี้อย่างชัดเจน โค้ดบางส่วนจะไม่ถูกคอมไพล์ และคุณจะพบข้อผิดพลาดจากคอมไพเลอร์

1. เพิ่มโค้ดต่อไปนี้ไว้เหนือฟังก์ชัน `setup` :

    ```cpp
    void connectWiFi()
    {
        while (WiFi.status() != WL_CONNECTED)
        {
            Serial.println("Connecting to WiFi..");
            WiFi.begin(SSID, PASSWORD);
            delay(500);
        }
    
        Serial.println("Connected!");
    }
    ```

    โค้ดนี้จะวนซ้ำตราบใดที่อุปกรณ์ยังไม่เชื่อมต่อกับ WiFi และพยายามเชื่อมต่อโดยใช้ SSID และรหัสผ่านจากไฟล์ส่วนหัวสำหรับการกำหนดค่า

1. เพิ่มการเรียกใช้ฟังก์ชันนี้ที่ด้านล่างของฟังก์ชัน `setup` หลังจากกำหนดค่าพินแล้ว

    ```cpp
    connectWiFi();
    ```

1. อัปโหลดโค้ดนี้ไปยังอุปกรณ์ของคุณเพื่อตรวจสอบว่าการเชื่อมต่อ WiFi ทำงานหรือไม่ คุณควรเห็นข้อความนี้ใน Serial Monitor

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## เชื่อมต่อกับ MQTT

เมื่อ Wio Terminal เชื่อมต่อกับ WiFi แล้ว ก็สามารถเชื่อมต่อกับ MQTT broker ได้

### งาน - เชื่อมต่อกับ MQTT

เชื่อมต่อกับ MQTT broker

1. เพิ่มโค้ดต่อไปนี้ไว้ท้ายไฟล์ `config.h` เพื่อกำหนดรายละเอียดการเชื่อมต่อกับ MQTT broker:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    แทนที่ `<ID>` ด้วย ID ที่ไม่ซ้ำกัน ซึ่งจะใช้เป็นชื่อไคลเอนต์ของอุปกรณ์นี้ และใช้ภายหลังกับหัวข้อที่อุปกรณ์นี้เผยแพร่และสมัครรับข้อมูล ส่วน *test.mosquitto.org* เป็น broker สาธารณะที่มีผู้ใช้จำนวนมาก รวมถึงนักเรียนคนอื่น ๆ ที่กำลังทำงานนี้อยู่ การตั้งชื่อไคลเอนต์ MQTT และชื่อหัวข้อให้ไม่ซ้ำกันจะช่วยให้โค้ดของคุณไม่ขัดแย้งกับของผู้อื่น คุณจะต้องใช้ ID นี้เมื่อต้องสร้างโค้ดฝั่งเซิร์ฟเวอร์ในภายหลังของงานนี้ด้วย

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. เปิดไฟล์ `main.cpp` แล้วเพิ่มโค้ดต่อไปนี้ไว้ใต้ฟังก์ชัน `connectWiFi` และเหนือฟังก์ชัน `setup` :

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    โค้ดนี้สร้างไคลเอนต์ WiFi โดยใช้ไลบรารี WiFi ของ Wio Terminal แล้วนำไปสร้างไคลเอนต์ MQTT

1. เพิ่มโค้ดต่อไปนี้ไว้ใต้โค้ดนี้:

    ```cpp
    void reconnectMQTTClient()
    {
        while (!client.connected())
        {
            Serial.print("Attempting MQTT connection...");
    
            if (client.connect(CLIENT_NAME.c_str()))
            {
                Serial.println("connected");
            }
            else
            {
                Serial.print("Retying in 5 seconds - failed, rc=");
                Serial.println(client.state());
                
                delay(5000);
            }
        }
    }
    ```

    ฟังก์ชันนี้ทดสอบการเชื่อมต่อกับ MQTT broker และเชื่อมต่อใหม่หากยังไม่ได้เชื่อมต่อ ฟังก์ชันจะวนทำงานตลอดเวลาที่ยังไม่ได้เชื่อมต่อ และพยายามเชื่อมต่อโดยใช้ชื่อไคลเอนต์ที่ไม่ซ้ำกันซึ่งกำหนดไว้ในไฟล์ส่วนหัวสำหรับการกำหนดค่า

    If the connection fails, it retries after 5 seconds.

1. เพิ่มโค้ดต่อไปนี้ไว้ใต้ฟังก์ชัน `reconnectMQTTClient` :

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    โค้ดนี้กำหนด MQTT broker ให้กับไคลเอนต์ และตั้งค่าฟังก์ชันเรียกกลับเมื่อได้รับข้อความ จากนั้นจะพยายามเชื่อมต่อกับ broker

1. เรียกใช้ฟังก์ชัน `createMQTTClient` ในฟังก์ชัน `setup` หลังจากเชื่อมต่อ WiFi แล้ว

1. แทนที่ฟังก์ชัน `loop` ทั้งหมดด้วยโค้ดต่อไปนี้:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    โค้ดนี้เริ่มต้นด้วยการเชื่อมต่อกับ MQTT broker ใหม่ การเชื่อมต่อเหล่านี้อาจขาดได้ง่าย จึงควรตรวจสอบเป็นประจำและเชื่อมต่อใหม่หากจำเป็น จากนั้นจะเรียกใช้ `loop` เมธอดบนไคลเอนต์ MQTT เพื่อประมวลผลข้อความที่เข้ามาในหัวข้อที่สมัครรับข้อมูล แอปนี้ทำงานแบบเธรดเดียว จึงไม่สามารถรับข้อความในเธรดเบื้องหลังได้ ดังนั้นจึงต้องแบ่งเวลาในเธรดหลักไว้ประมวลผลข้อความที่รออยู่บนการเชื่อมต่อเครือข่าย

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. อัปโหลดโค้ดไปยัง Wio Terminal แล้วใช้ Serial Monitor เพื่อตรวจดูว่าอุปกรณ์เชื่อมต่อกับ WiFi และ MQTT

    ```output
    > Executing task: platformio device monitor <
    
    source /Users/jimbennett/GitHub/IoT-For-Beginners/1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal/nightlight/.venv/bin/activate
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    ```

> 💁 คุณสามารถดูโค้ดนี้ได้ในโฟลเดอร์ [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) นี้

😀 คุณเชื่อมต่ออุปกรณ์กับ MQTT broker สำเร็จแล้ว

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->