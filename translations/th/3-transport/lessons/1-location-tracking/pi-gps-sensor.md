# อ่านข้อมูล GPS - Raspberry Pi

ในบทเรียนส่วนนี้ คุณจะเพิ่มเซ็นเซอร์ GPS ให้กับ Raspberry Pi และอ่านค่าจากเซ็นเซอร์

## ฮาร์ดแวร์

Raspberry Pi ต้องใช้เซ็นเซอร์ GPS

เซ็นเซอร์ที่คุณจะใช้คือ [เซ็นเซอร์ Grove GPS Air530](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). เซ็นเซอร์นี้เชื่อมต่อกับระบบ GPS ได้หลายระบบ จึงระบุตำแหน่งได้อย่างรวดเร็วและแม่นยำ เซ็นเซอร์ประกอบด้วย 2 ส่วน ได้แก่ วงจรอิเล็กทรอนิกส์หลักของเซ็นเซอร์ และเสาอากาศภายนอกที่เชื่อมต่อด้วยสายเส้นเล็กเพื่อรับคลื่นวิทยุจากดาวเทียม

เซ็นเซอร์นี้เป็นเซ็นเซอร์ UART จึงส่งข้อมูล GPS ผ่าน UART

## เชื่อมต่อเซ็นเซอร์ GPS

เซ็นเซอร์ Grove GPS สามารถเชื่อมต่อกับ Raspberry Pi ได้

### งาน - เชื่อมต่อเซ็นเซอร์ GPS

เชื่อมต่อเซ็นเซอร์ GPS

![เซ็นเซอร์ Grove GPS](../../../../../translated_images/th/grove-gps-sensor.247943bf69b03f0d.webp)

1. เสียบปลายด้านหนึ่งของสาย Grove เข้ากับช่องเสียบบนเซ็นเซอร์ GPS โดยเสียบได้เพียงทิศทางเดียว

1. ขณะที่ปิดเครื่อง Raspberry Pi ให้ต่อปลายอีกด้านของสาย Grove เข้ากับช่องเสียบ UART ที่มีเครื่องหมาย **UART** บน Grove Base hat ที่ติดตั้งอยู่กับ Pi ช่องเสียบนี้อยู่แถวกลาง ด้านที่ใกล้กับช่องใส่การ์ด SD มากที่สุด และอยู่ฝั่งตรงข้ามกับพอร์ต USB และช่องเสียบ Ethernet

    ![เซ็นเซอร์ Grove GPS ที่เชื่อมต่อกับช่องเสียบ UART](../../../../../translated_images/th/pi-gps-sensor.1f99ee2b2f652891.webp)

1. จัดวางเซ็นเซอร์ GPS ให้เสาอากาศที่ติดอยู่มองเห็นท้องฟ้าได้ โดยควรวางไว้ข้างหน้าต่างที่เปิดอยู่หรือกลางแจ้ง การรับสัญญาณจะชัดเจนขึ้นหากไม่มีสิ่งกีดขวางเสาอากาศ

## เขียนโปรแกรมให้เซ็นเซอร์ GPS

ตอนนี้สามารถเขียนโปรแกรมให้ Raspberry Pi ใช้เซ็นเซอร์ GPS ที่เชื่อมต่ออยู่ได้แล้ว

### งาน - เขียนโปรแกรมให้เซ็นเซอร์ GPS

เขียนโปรแกรมให้อุปกรณ์

1. เปิดเครื่อง Pi แล้วรอให้เริ่มทำงาน

1. เซ็นเซอร์ GPS มี LED 2 ดวง ได้แก่ LED สีน้ำเงินที่จะกะพริบเมื่อมีการส่งข้อมูล และ LED สีเขียวที่จะกะพริบทุกวินาทีเมื่อรับข้อมูลจากดาวเทียม ตรวจสอบให้แน่ใจว่า LED สีน้ำเงินกะพริบเมื่อเปิดเครื่อง Pi หลังจากนั้นไม่กี่นาที LED สีเขียวจะกะพริบ หากไม่กะพริบ คุณอาจต้องปรับตำแหน่งเสาอากาศ

1. เปิด VS Code โดยเปิดบน Pi โดยตรง หรือเชื่อมต่อผ่านส่วนขยาย Remote SSH

    > ⚠️ หากจำเป็น โปรดดู [คำแนะนำในการตั้งค่าและเปิด VS Code ในบทเรียนที่ 1](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. ใน Raspberry Pi รุ่นใหม่ที่รองรับ Bluetooth จะเกิดการขัดแย้งระหว่างพอร์ตอนุกรมที่ใช้สำหรับ Bluetooth กับพอร์ตที่ใช้โดยพอร์ต Grove UART หากต้องการแก้ไข ให้ทำตามขั้นตอนต่อไปนี้:

    1. จากเทอร์มินัลของ VS Code ให้แก้ไข `/boot/config.txt` ไฟล์โดยใช้ `nano`ซึ่งเป็นโปรแกรมแก้ไขข้อความในเทอร์มินัลที่มีมาให้ โดยใช้คำสั่งต่อไปนี้:

        ```sh
        sudo nano /boot/config.txt
        ```

        > ไม่สามารถแก้ไขไฟล์นี้ด้วย VS Code ได้ เนื่องจากคุณต้องแก้ไขด้วย `sudo` สิทธิ์ระดับสูง ซึ่งเป็นสิทธิ์ที่เพิ่มระดับขึ้น VS Code ไม่ได้ทำงานด้วยสิทธิ์นี้

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        คุณสามารถวางข้อความโดยใช้แป้นพิมพ์ลัดปกติของอุปกรณ์ (`Ctrl+v` บน Windows, Linux หรือ Raspberry Pi OS `Cmd+v` บน macOS).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. ไฟล์นี้มีคู่คีย์/กับค่าหลายคู่ที่คั่นด้วยช่องว่าง ให้ลบคู่คีย์/กับค่าสำหรับคีย์ `console`ออก โดยรายการเหล่านี้น่าจะมีลักษณะประมาณนี้:

        ```output
        console=serial0,115200 console=tty1 
        ```

        คุณสามารถเลื่อนไปยังรายการเหล่านี้โดยใช้ปุ่มลูกศร จากนั้นลบโดยใช้ปุ่ม `del` หรือ `backspace` ตามปกติ

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        เวอร์ชันใหม่จะเป็นดังนี้:

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. ทำตามขั้นตอนด้านบนเพื่อบันทึกไฟล์นี้และออกจาก nano

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. จากเทอร์มินัล สร้างโฟลเดอร์ใหม่ในไดเรกทอรี `pi` โฮมของผู้ใช้ ชื่อว่า `gps-sensor`สร้างไฟล์ชื่อ `app.py`.

1. ในโฟลเดอร์นี้ แล้วเปิดโฟลเดอร์ดังกล่าวใน VS Code

1. โมดูล GPS ส่งข้อมูล UART ผ่านพอร์ตอนุกรม ติดตั้งแพ็กเกจ `pyserial` Pip เพื่อสื่อสารกับพอร์ตอนุกรมจากโค้ด Python ของคุณ:

    ```sh
    pip3 install pyserial
    ```

1. เพิ่มโค้ดต่อไปนี้ลงในไฟล์ `app.py` :

    ```python
    import time
    import serial
    
    serial = serial.Serial('/dev/ttyAMA0', 9600, timeout=1)
    serial.reset_input_buffer()
    serial.flush()
    
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    โค้ดนี้นำเข้าโมดูล `serial` จากแพ็กเกจ `pyserial` ของ Pip จากนั้นจะเชื่อมต่อกับ `/dev/ttyAMA0` พอร์ตอนุกรม ซึ่งเป็นที่อยู่ของพอร์ตอนุกรมที่ Grove Pi Base Hat ใช้สำหรับพอร์ต UART จากนั้นจะล้างข้อมูลเดิมทั้งหมดออกจากการเชื่อมต่ออนุกรมนี้

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. เรียกใช้โค้ดนี้ คุณจะเห็นข้อมูลดิบที่ส่งออกมาจากเซ็นเซอร์ GPS ซึ่งมีลักษณะประมาณนี้:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > หากพบข้อผิดพลาดอย่างใดอย่างหนึ่งต่อไปนี้ขณะหยุดและเริ่มโค้ดใหม่ ให้เพิ่มบล็อก `try - except` เข้าไปใน while loop ของคุณ

      ```output
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0x93 in position 0: invalid start byte
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0xf1 in position 0: invalid continuation byte
      ```

    ```python
    while True:
        try:
            line = serial.readline().decode('utf-8')
              
            while len(line) > 0:
                print_gps_data()
                line = serial.readline().decode('utf-8')
      
        # There's a random chance the first byte being read is part way through a character.
        # Read another full line and continue.

        except UnicodeDecodeError:
            line = serial.readline().decode('utf-8')

    time.sleep(1)
    ```

> 💁 คุณสามารถดูโค้ดนี้ได้ในโฟลเดอร์ [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) โฟลเดอร์

😀 โปรแกรมเซ็นเซอร์ GPS ของคุณทำงานสำเร็จแล้ว!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->