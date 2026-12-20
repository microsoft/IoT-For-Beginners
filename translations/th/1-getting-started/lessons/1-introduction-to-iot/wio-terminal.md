# Wio Terminal

อุปกรณ์ [Wio Terminal จาก Seeed Studios](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) เป็นไมโครคอนโทรลเลอร์ที่เข้ากันได้กับ Arduino มาพร้อม WiFi เซนเซอร์และแอคชูเอเตอร์บางส่วน รวมถึงพอร์ตสำหรับเพิ่มเซนเซอร์และแอคชูเอเตอร์ได้อีก โดยใช้ระบบนิเวศฮาร์ดแวร์ที่เรียกว่า [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Wio Terminal ของ Seeed Studios](../../../../../translated_images/th/wio-terminal.b8299ee16587db9a.webp)

## การตั้งค่า

หากต้องการใช้ Wio Terminal คุณจะต้องติดตั้งซอฟต์แวร์ฟรีบางรายการบนคอมพิวเตอร์ และต้องอัปเดตเฟิร์มแวร์ของ Wio Terminal ก่อนจึงจะเชื่อมต่อ WiFi ได้

### งาน - ตั้งค่า

ติดตั้งซอฟต์แวร์ที่จำเป็นและอัปเดตเฟิร์มแวร์

1. ติดตั้ง Visual Studio Code (VS Code)นี่คือตัวแก้ไขข้อความที่คุณจะใช้เขียนโค้ดสำหรับอุปกรณ์ด้วยภาษา C/C++ โปรดดู [เอกสารประกอบ VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) สำหรับคำแนะนำในการติดตั้ง VS Code

    > 💁 IDE ยอดนิยมอีกตัวสำหรับการพัฒนา Arduino คือ [Arduino IDE](https://www.arduino.cc/en/software)หากคุณคุ้นเคยกับเครื่องมือนี้อยู่แล้ว ก็สามารถใช้แทน VS Code และ PlatformIO ได้ แต่บทเรียนจะให้คำแนะนำโดยอิงจากการใช้ VS Code

1. ติดตั้งส่วนขยาย PlatformIO ของ VS Code ส่วนขยายนี้เป็นส่วนขยายสำหรับ VS Code ที่รองรับการเขียนโปรแกรมไมโครคอนโทรลเลอร์ด้วยภาษา C/C++ โปรดดู [เอกสารประกอบส่วนขยาย PlatformIO](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) สำหรับคำแนะนำในการติดตั้งส่วนขยายนี้ใน VS Code ส่วนขยายนี้ต้องใช้ส่วนขยาย Microsoft C/C++ เพื่อทำงานกับโค้ดภาษา C และ C++ และส่วนขยาย C/C++ จะติดตั้งโดยอัตโนมัติเมื่อติดตั้ง PlatformIO

1. เชื่อมต่อ Wio Terminal กับคอมพิวเตอร์ของคุณ Wio Terminal มีพอร์ต USB-C อยู่ด้านล่าง ซึ่งต้องเชื่อมต่อกับพอร์ต USB บนคอมพิวเตอร์ Wio Terminal มาพร้อมสาย USB-C เป็น USB-A แต่หากคอมพิวเตอร์ของคุณมีเฉพาะพอร์ต USB-C คุณจะต้องใช้สาย USB-C หรืออะแดปเตอร์ USB-A เป็น USB-C

1. ทำตามคำแนะนำใน [เอกสารภาพรวม WiFi ของ Wio Terminal Wiki](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) เพื่อตั้งค่า Wio Terminal และอัปเดตเฟิร์มแวร์

## Hello world

ตามธรรมเนียมแล้ว เมื่อเริ่มต้นเรียนรู้ภาษาโปรแกรมหรือเทคโนโลยีใหม่ จะสร้างแอปพลิเคชัน 'Hello World' ซึ่งเป็นแอปพลิเคชันขนาดเล็กที่แสดงข้อความบางอย่าง เช่น `"Hello World"` เพื่อแสดงให้เห็นว่าเครื่องมือทั้งหมดได้รับการกำหนดค่าอย่างถูกต้องแล้ว

แอป Hello World สำหรับ Wio Terminal จะช่วยให้แน่ใจว่าคุณติดตั้ง Visual Studio Code พร้อม PlatformIO อย่างถูกต้อง และตั้งค่าไว้สำหรับการพัฒนาไมโครคอนโทรลเลอร์แล้ว

### สร้างโปรเจกต์ PlatformIO

ขั้นตอนแรกคือสร้างโปรเจกต์ใหม่โดยใช้ PlatformIO ที่กำหนดค่าสำหรับ Wio Terminal

#### งาน - สร้างโปรเจกต์ PlatformIO

สร้างโปรเจกต์ PlatformIO

1. เชื่อมต่อ Wio Terminal กับคอมพิวเตอร์ของคุณ

1. เปิด VS Code

1. ไอคอน PlatformIO จะอยู่บนแถบเมนูด้านข้าง:

    ![ตัวเลือกเมนู PlatformIO](../../../../../translated_images/th/vscode-platformio-menu.297be26b9733e5c4.webp)

    เลือกรายการเมนูนี้ จากนั้นเลือก *PIO Home -> Open*

    ![ตัวเลือกเปิดของ PlatformIO](../../../../../translated_images/th/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. จากหน้าจอต้อนรับ ให้เลือกปุ่ม **+ New Project** ปุ่ม

    ![ปุ่มสร้างโปรเจกต์ใหม่](../../../../../translated_images/th/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. กำหนดค่าโปรเจกต์ใน *Project Wizard*:

    1. ตั้งชื่อโปรเจกต์ `nightlight`

    1. จากเมนูแบบเลื่อนลง *Board* ให้พิมพ์ `WIO` เพื่อกรองบอร์ด แล้วเลือก *Seeeduino Wio Terminal*

    1. ปล่อยค่า *Framework* เป็น *Arduino*

    1. เลือกได้ว่าจะคงเครื่องหมายถูกไว้ที่ช่อง *Use default location* หรือเอาเครื่องหมายถูกออกแล้วเลือกตำแหน่งสำหรับโปรเจกต์ของคุณ

    1. เลือกปุ่ม **Finish** ปุ่ม

    ![Project Wizard ที่ตั้งค่าเสร็จแล้ว](../../../../../translated_images/th/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO จะดาวน์โหลดส่วนประกอบที่จำเป็นสำหรับคอมไพล์โค้ดให้ Wio Terminal และสร้างโปรเจกต์ของคุณ ขั้นตอนนี้อาจใช้เวลาสักครู่

### สำรวจโปรเจกต์ PlatformIO

ตัวสำรวจไฟล์ของ VS Code จะแสดงไฟล์และโฟลเดอร์จำนวนหนึ่งที่สร้างโดยตัวช่วยสร้าง PlatformIO

#### โฟลเดอร์

* `.pio` - โฟลเดอร์นี้มีข้อมูลชั่วคราวที่จำเป็นสำหรับ PlatformIO เช่น ไลบรารีหรือโค้ดที่คอมไพล์แล้ว หากลบ โฟลเดอร์นี้จะถูกสร้างขึ้นใหม่โดยอัตโนมัติ และคุณไม่จำเป็นต้องเพิ่มโฟลเดอร์นี้ลงในการควบคุมซอร์สโค้ด หากแชร์โปรเจกต์บนเว็บไซต์อย่าง GitHub
* `.vscode` - โฟลเดอร์นี้มีการกำหนดค่าที่ PlatformIO และ VS Code ใช้ หากลบ โฟลเดอร์นี้จะถูกสร้างขึ้นใหม่โดยอัตโนมัติ และคุณไม่จำเป็นต้องเพิ่มโฟลเดอร์นี้ลงในการควบคุมซอร์สโค้ด หากแชร์โปรเจกต์บนเว็บไซต์อย่าง GitHub
* `include` - โฟลเดอร์นี้ใช้เก็บไฟล์ส่วนหัวภายนอกที่จำเป็นเมื่อต้องเพิ่มไลบรารีให้กับโค้ดของคุณ คุณจะไม่ได้ใช้โฟลเดอร์นี้ในบทเรียนเหล่านี้
* `lib` - โฟลเดอร์นี้ใช้เก็บไลบรารีภายนอกที่คุณต้องการเรียกใช้จากโค้ดของคุณ คุณจะไม่ได้ใช้โฟลเดอร์นี้ในบทเรียนเหล่านี้
* `src` - โฟลเดอร์นี้มีซอร์สโค้ดหลักของแอปพลิเคชันของคุณ โดยเริ่มแรกจะมีไฟล์เดียวคือ `main.cpp`.
* `test` - โฟลเดอร์นี้ใช้เก็บการทดสอบหน่วยสำหรับโค้ดของคุณ

#### ไฟล์

* `main.cpp` - ไฟล์นี้ในโฟลเดอร์ `src` มีจุดเริ่มต้นของแอปพลิเคชันของคุณ เปิดไฟล์นี้ แล้วจะพบโค้ดต่อไปนี้:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    เมื่ออุปกรณ์เริ่มทำงาน เฟรมเวิร์ก Arduino จะเรียกใช้ฟังก์ชัน `setup` หนึ่งครั้ง จากนั้นเรียกใช้ฟังก์ชัน `loop` ซ้ำไปเรื่อย ๆ จนกว่าอุปกรณ์จะปิด

* `.gitignore` - ไฟล์นี้แสดงรายการไฟล์และไดเรกทอรีที่จะละเว้นเมื่อเพิ่มโค้ดของคุณในการควบคุมซอร์สโค้ดด้วย git เช่น เมื่อนำโค้ดไปอัปโหลดไปยังที่เก็บบน GitHub

* `platformio.ini` - ไฟล์นี้มีการกำหนดค่าสำหรับอุปกรณ์และแอปของคุณ เปิดไฟล์นี้ แล้วจะพบโค้ดต่อไปนี้:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    ส่วน `[env:seeed_wio_terminal]` มีการกำหนดค่าสำหรับ Wio Terminal คุณสามารถมีหลายส่วน `env` เพื่อให้คอมไพล์โค้ดสำหรับบอร์ดหลายรุ่นได้

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` กำหนดฮาร์ดแวร์ที่ Wio Terminal ใช้ (ไมโครคอนโทรลเลอร์ที่ใช้ ATSAMD51)
  * `board = seeed_wio_terminal` กำหนดประเภทของบอร์ดไมโครคอนโทรลเลอร์ (Wio Terminal)
  * `framework = arduino` กำหนดว่าโปรเจกต์นี้ใช้เฟรมเวิร์ก Arduino

### เขียนแอป Hello World

ตอนนี้คุณพร้อมเขียนแอป Hello World แล้ว

#### งาน - เขียนแอป Hello World

เขียนแอป Hello World

1. เปิดไฟล์ `main.cpp` ใน VS Code

1. แก้ไขโค้ดให้ตรงกับตัวอย่างต่อไปนี้:

    ```cpp
    #include <Arduino.h>

    void setup()
    {
        Serial.begin(9600);

        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    
    void loop()
    {
        Serial.println("Hello World");
        delay(5000);
    }
    ```

    ฟังก์ชัน `setup` เริ่มต้นการเชื่อมต่อกับพอร์ตอนุกรม ซึ่งในกรณีนี้คือพอร์ต USB ที่ใช้เชื่อมต่อ Wio Terminal กับคอมพิวเตอร์ของคุณ พารามิเตอร์ `9600` คือ [อัตราบอด](https://wikipedia.org/wiki/Symbol_rate) (หรือเรียกอีกอย่างว่าอัตราสัญลักษณ์)หรือความเร็วในการส่งข้อมูลผ่านพอร์ตอนุกรม หน่วยเป็นบิตต่อวินาที การตั้งค่านี้หมายความว่าจะส่งข้อมูล 9,600 บิต (0 และ 1) ต่อวินาที จากนั้นจะรอให้พอร์ตอนุกรมพร้อมใช้งาน

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. ตั้งค่า Wio Terminal ให้อยู่ในโหมดอัปโหลด คุณจะต้องทำเช่นนี้ทุกครั้งที่อัปโหลดโค้ดใหม่ไปยังอุปกรณ์:

    1. เลื่อนสวิตช์เปิดปิดลงอย่างรวดเร็วสองครั้ง โดยสวิตช์จะดีดกลับไปยังตำแหน่งเปิดทุกครั้ง

    1. ตรวจดูไฟ LED สถานะสีน้ำเงินทางด้านขวาของพอร์ต USB ไฟควรกะพริบเป็นจังหวะ
    
    [![วิดีโอแสดงวิธีตั้งค่า Wio Terminal ให้เข้าสู่โหมดอัปโหลด](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    คลิกรูปภาพด้านบนเพื่อดูวิดีโอแสดงวิธีการนี้

1. สร้างและอัปโหลดโค้ดไปยัง Wio Terminal

    1. เปิดแผงคำสั่งของ VS Code

    1. พิมพ์ `PlatformIO Upload` เพื่อค้นหาตัวเลือกการอัปโหลด แล้วเลือก *PlatformIO: Upload*

        ![ตัวเลือกอัปโหลดของ PlatformIO ในแผงคำสั่ง](../../../../../translated_images/th/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        PlatformIO จะสร้างโค้ดโดยอัตโนมัติก่อนอัปโหลด หากจำเป็น

    1. โค้ดจะถูกคอมไพล์และอัปโหลดไปยัง Wio Terminal

        > 💁 หากคุณใช้ macOS การแจ้งเตือนเกี่ยวกับ *DISK NOT EJECTED PROPERLY* จะปรากฏขึ้น เนื่องจาก Wio Terminal ถูกเมานต์เป็นไดรฟ์ระหว่างกระบวนการแฟลช และจะถูกตัดการเชื่อมต่อเมื่อเขียนโค้ดที่คอมไพล์แล้วลงในอุปกรณ์ คุณสามารถละเว้นการแจ้งเตือนนี้ได้

    ⚠️ หากพบข้อผิดพลาดว่าพอร์ตอัปโหลดไม่พร้อมใช้งาน ให้ตรวจสอบก่อนว่าเชื่อมต่อ Wio Terminal กับคอมพิวเตอร์แล้ว เปิดอุปกรณ์ด้วยสวิตช์ทางด้านซ้ายของหน้าจอ และตั้งค่าให้อยู่ในโหมดอัปโหลดแล้ว ไฟสีเขียวด้านล่างควรติด และไฟสีน้ำเงินควรกะพริบเป็นจังหวะ หากยังพบข้อผิดพลาด ให้เลื่อนสวิตช์เปิด/ปิดลงอย่างรวดเร็วสองครั้งติดต่อกันอีกครั้ง เพื่อบังคับให้ Wio Terminal เข้าสู่โหมดอัปโหลด แล้วลองอัปโหลดอีกครั้ง

PlatformIO มี Serial Monitor สำหรับตรวจสอบข้อมูลที่ส่งผ่านสาย USB จาก Wio Terminal ซึ่งช่วยให้คุณตรวจสอบข้อมูลที่ส่งโดยคำสั่ง `Serial.println("Hello World");` ได้

1. เปิดแผงคำสั่งของ VS Code

1. พิมพ์ `PlatformIO Serial` เพื่อค้นหาตัวเลือก Serial Monitor แล้วเลือก *PlatformIO: Serial Monitor*

    ![ตัวเลือก Serial Monitor ของ PlatformIO ในแผงคำสั่ง](../../../../../translated_images/th/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    เทอร์มินัลใหม่จะเปิดขึ้น และข้อมูลที่ส่งผ่านพอร์ตอนุกรมจะถูกส่งต่อมาแสดงในเทอร์มินัลนี้:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` จะแสดงผลใน Serial Monitor ทุก 5 วินาที

> 💁 คุณสามารถดูโค้ดนี้ได้ในโฟลเดอร์ [code/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) นี้

😀 โปรแกรม 'Hello World' ของคุณทำงานสำเร็จแล้ว!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->