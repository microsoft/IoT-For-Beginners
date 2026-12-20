# Raspberry Pi

บอร์ด [Raspberry Pi](https://raspberrypi.org) เป็นคอมพิวเตอร์แบบบอร์ดเดี่ยว คุณสามารถเพิ่มเซนเซอร์และแอคชูเอเตอร์ได้โดยใช้อุปกรณ์และระบบนิเวศที่หลากหลาย โดยบทเรียนเหล่านี้ใช้ระบบนิเวศฮาร์ดแวร์ที่เรียกว่า [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html)คุณจะเขียนโค้ดสำหรับ Pi และเข้าถึงเซนเซอร์ Grove โดยใช้ Python

![Raspberry Pi 4](../../../../../translated_images/th/raspberry-pi-4.fd4590d308c3d456.webp)

## การตั้งค่า

หากคุณใช้ Raspberry Pi เป็นฮาร์ดแวร์ IoT คุณมีสองทางเลือก คือทำบทเรียนทั้งหมดและเขียนโค้ดบน Pi โดยตรง หรือเชื่อมต่อกับ Pi แบบ 'headless' จากระยะไกลและเขียนโค้ดจากคอมพิวเตอร์ของคุณ

ก่อนเริ่มต้น คุณต้องเชื่อมต่อ Grove Base Hat เข้ากับ Pi ด้วย

### งาน - การตั้งค่า

ติดตั้ง Grove Base Hat บน Pi และกำหนดค่า Pi

1. เชื่อมต่อ Grove Base Hat เข้ากับ Pi โดยให้ซ็อกเก็ตบน Hat ครอบขา GPIO ทั้งหมดของ Pi แล้วเลื่อนลงจนสุดเพื่อให้ติดแน่นกับฐาน Hat จะวางครอบอยู่บน Pi

    ![การติดตั้ง Grove Hat](../../../../../images/pi-grove-hat-fitting.gif)

1. ตัดสินใจว่าคุณต้องการเขียนโปรแกรมสำหรับ Pi อย่างไร แล้วไปยังหัวข้อที่เกี่ยวข้องด้านล่าง:

    * [ทำงานบน Pi โดยตรง](#work-directly-on-your-pi)
    * [เข้าถึงจากระยะไกลเพื่อเขียนโค้ดสำหรับ Pi](#remote-access-to-code-the-pi)

### ทำงานบน Pi โดยตรง

หากต้องการทำงานบน Pi โดยตรง คุณสามารถใช้ Raspberry Pi OS เวอร์ชันเดสก์ท็อปและติดตั้งเครื่องมือทั้งหมดที่ต้องการได้

#### งาน - ทำงานบน Pi โดยตรง

ตั้งค่า Pi สำหรับการพัฒนา

1. ทำตามคำแนะนำใน [คู่มือการตั้งค่า Raspberry Pi](https://projects.raspberrypi.org/en/projects/raspberry-pi-setting-up) เพื่อตั้งค่า Pi เชื่อมต่อกับคีย์บอร์ด/เมาส์/จอภาพ เชื่อมต่อกับเครือข่าย WiFi หรืออีเทอร์เน็ต และอัปเดตซอฟต์แวร์

หากต้องการเขียนโปรแกรมสำหรับ Pi โดยใช้เซนเซอร์และแอคชูเอเตอร์ Grove คุณจะต้องติดตั้งโปรแกรมแก้ไขเพื่อเขียนโค้ดสำหรับอุปกรณ์ รวมถึงไลบรารีและเครื่องมือต่างๆ ที่ทำงานร่วมกับฮาร์ดแวร์ Grove

1. เมื่อ Pi รีบูตแล้ว ให้เปิด Terminal โดยคลิกไอคอน **Terminal** บนแถบเมนูด้านบน หรือเลือก *Menu -> Accessories -> Terminal*

1. เรียกใช้คำสั่งต่อไปนี้เพื่อให้แน่ใจว่า OS และซอฟต์แวร์ที่ติดตั้งเป็นเวอร์ชันล่าสุด:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes
    ```

1. เรียกใช้คำสั่งต่อไปนี้เพื่อติดตั้งไลบรารีทั้งหมดที่จำเป็นสำหรับฮาร์ดแวร์ Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    ขั้นตอนนี้เริ่มจากการติดตั้ง Git พร้อมกับ Pip สำหรับติดตั้งแพ็กเกจ Python

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. รีบูต Pi โดยใช้เมนูหรือเรียกใช้คำสั่งต่อไปนี้ใน Terminal:

    ```sh
    sudo reboot
    ```

1. เมื่อ Pi รีบูตแล้ว ให้เปิด Terminal อีกครั้งและเรียกใช้คำสั่งต่อไปนี้เพื่อติดตั้ง [Visual Studio Code (VS Code)](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) ซึ่งเป็นโปรแกรมแก้ไขที่คุณจะใช้เขียนโค้ดสำหรับอุปกรณ์ด้วย Python

    ```sh
    sudo apt install code
    ```

    เมื่อติดตั้งเสร็จแล้ว คุณจะเปิด VS Code ได้จากเมนูด้านบน

    > 💁 You are free to use any Python IDE or editor for these lessons if you have a preferred tool, but the lessons will give instructions based off using VS Code.

1. ติดตั้ง Pylance ซึ่งเป็นส่วนขยายสำหรับ VS Code ที่รองรับภาษา Python โปรดดู [เอกสารส่วนขยาย Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) สำหรับคำแนะนำในการติดตั้งส่วนขยายนี้ใน VS Code

### เข้าถึงจากระยะไกลเพื่อเขียนโค้ดสำหรับ Pi

แทนที่จะเขียนโค้ดบน Pi โดยตรง คุณสามารถให้ Pi ทำงานแบบ 'headless' คือไม่เชื่อมต่อกับคีย์บอร์ด/เมาส์/จอภาพ แล้วกำหนดค่าและเขียนโค้ดจากคอมพิวเตอร์ของคุณโดยใช้ Visual Studio Code

#### ตั้งค่า Pi OS

หากต้องการเขียนโค้ดจากระยะไกล ต้องติดตั้ง Pi OS ลงในการ์ด SD

##### งาน - ตั้งค่า Pi OS

ตั้งค่า Pi OS สำหรับการใช้งานแบบ headless

1. ดาวน์โหลด **Raspberry Pi Imager** จาก [หน้าซอฟต์แวร์ Raspberry Pi OS](https://www.raspberrypi.org/software/) และติดตั้ง

1. ใส่การ์ด SD ลงในคอมพิวเตอร์ โดยใช้อะแดปเตอร์หากจำเป็น

1. เปิด Raspberry Pi Imager

1. ใน Raspberry Pi Imager ให้เลือกปุ่ม **CHOOSE OS** จากนั้นเลือก *Raspberry Pi OS (Other)*, ตามด้วย *Raspberry Pi OS Lite (32-bit)*

    ![Raspberry Pi Imager ที่เลือก Raspberry Pi OS Lite](../../../../../translated_images/th/raspberry-pi-imager.24aedeab9e233d84.webp)

    > 💁 Raspberry Pi OS Lite เป็น Raspberry Pi OS เวอร์ชันที่ไม่มี UI เดสก์ท็อปหรือเครื่องมือที่ใช้ UI ซึ่งไม่จำเป็นสำหรับ Pi แบบ headless ทำให้การติดตั้งมีขนาดเล็กลงและบูตได้เร็วขึ้น

1. เลือกปุ่ม **CHOOSE STORAGE** จากนั้นเลือกการ์ด SD ของคุณ

1. เปิด **Advanced Options** โดยกด `Ctrl+Shift+X`ตัวเลือกเหล่านี้ช่วยให้กำหนดค่า Raspberry Pi OS บางส่วนล่วงหน้าก่อนเขียนอิมเมจลงในการ์ด SD

    1. ทำเครื่องหมายในช่อง **Enable SSH** และตั้งรหัสผ่านสำหรับผู้ใช้ `pi` รหัสผ่านนี้จะใช้เข้าสู่ระบบ Pi ในภายหลัง

    1. หากคุณวางแผนจะเชื่อมต่อกับ Pi ผ่าน WiFi ให้ทำเครื่องหมายในช่อง **Configure WiFi** และป้อน SSID กับรหัสผ่าน WiFi รวมถึงเลือกประเทศสำหรับ WiFi คุณไม่จำเป็นต้องทำเช่นนี้หากใช้สายอีเทอร์เน็ต ตรวจสอบให้แน่ใจว่าเครือข่ายที่เชื่อมต่อเป็นเครือข่ายเดียวกับที่คอมพิวเตอร์ของคุณใช้

    1. ทำเครื่องหมายในช่อง **Set locale settings** และตั้งค่าประเทศและเขตเวลา

    1. เลือกปุ่ม **SAVE** เพื่อบันทึก

1. เลือกปุ่ม **WRITE** เพื่อเขียน OS ลงในการ์ด SD หากใช้ macOS ระบบจะขอให้คุณป้อนรหัสผ่าน เนื่องจากเครื่องมือที่ใช้เขียนดิสก์อิมเมจต้องการสิทธิ์ระดับสูง

OS จะถูกเขียนลงในการ์ด SD และเมื่อเสร็จสิ้น OS จะนำการ์ดออกโดยอัตโนมัติและแจ้งให้คุณทราบ ให้นำการ์ด SD ออกจากคอมพิวเตอร์ ใส่ลงใน Pi เปิดเครื่อง Pi และรอประมาณ 2 นาทีเพื่อให้บูตเสร็จสมบูรณ์

#### เชื่อมต่อกับ Pi

ขั้นตอนต่อไปคือการเข้าถึง Pi จากระยะไกล คุณสามารถทำได้โดยใช้ `ssh`ซึ่งมีให้ใช้งานบน macOS, Linux และ Windows เวอร์ชันล่าสุด

##### งาน - เชื่อมต่อกับ Pi

เข้าถึง Pi จากระยะไกล

1. เปิด Terminal หรือ Command Prompt แล้วป้อนคำสั่งต่อไปนี้เพื่อเชื่อมต่อกับ Pi:

    ```sh
    ssh pi@raspberrypi.local
    ```

    หากคุณใช้ Windows เวอร์ชันเก่าที่ไม่ได้ติดตั้ง `ssh` ไว้ คุณสามารถใช้ OpenSSH ได้ โดยดูคำแนะนำในการติดตั้งได้ที่ [เอกสารการติดตั้ง OpenSSH](https://docs.microsoft.com//windows-server/administration/openssh/openssh_install_firstuse?WT.mc_id=academic-17441-jabenn).

1. คำสั่งนี้ควรเชื่อมต่อกับ Pi และขอให้ป้อนรหัสผ่าน

    ความสามารถในการค้นหาคอมพิวเตอร์บนเครือข่ายโดยใช้ `<hostname>.local` เป็นฟีเจอร์ที่เพิ่งเพิ่มเข้ามาใน Linux และ Windows หากคุณใช้ Linux หรือ Windows และพบข้อผิดพลาดว่าไม่พบ Hostname คุณจะต้องติดตั้งซอฟต์แวร์เพิ่มเติมเพื่อเปิดใช้งานเครือข่าย ZeroConf (Apple เรียกอีกอย่างว่า Bonjour):

    1. หากใช้ Linux ให้ติดตั้ง Avahi โดยใช้คำสั่งต่อไปนี้:

        ```sh
        sudo apt-get install avahi-daemon
        ```

    1. หากใช้ Windows วิธีที่ง่ายที่สุดในการเปิดใช้งาน ZeroConf คือการติดตั้ง [Bonjour Print Services for Windows](http://support.apple.com/kb/DL999)คุณยังสามารถติดตั้ง [iTunes for Windows](https://www.apple.com/itunes/download/) เพื่อรับยูทิลิตีเวอร์ชันที่ใหม่กว่า (ซึ่งไม่มีให้ติดตั้งแยกต่างหาก).

    > 💁 If you cannot connect using `raspberrypi.local`, then you can use the IP address of your Pi. Refer to the [Raspberry Pi IP address documentation](https://www.raspberrypi.org/documentation/remote-access/ip-address.md) for instructions on a number of ways to get the IP address.

1. ป้อนรหัสผ่านที่คุณตั้งไว้ใน Advanced Options ของ Raspberry Pi Imager

#### กำหนดค่าซอฟต์แวร์บน Pi

เมื่อเชื่อมต่อกับ Pi แล้ว คุณต้องตรวจสอบให้แน่ใจว่า OS เป็นเวอร์ชันล่าสุด และติดตั้งไลบรารีและเครื่องมือต่างๆ ที่ทำงานร่วมกับฮาร์ดแวร์ Grove

##### งาน - กำหนดค่าซอฟต์แวร์บน Pi

กำหนดค่าซอฟต์แวร์ที่ติดตั้งบน Pi และติดตั้งไลบรารี Grove

1. จากเซสชัน `ssh` ของคุณ ให้เรียกใช้คำสั่งต่อไปนี้เพื่ออัปเดตแล้วรีบูต Pi:

    ```sh
    sudo apt update && sudo apt full-upgrade --yes && sudo reboot
    ```

    Pi จะได้รับการอัปเดตและรีบูต เซสชัน `ssh` จะสิ้นสุดเมื่อ Pi รีบูต ดังนั้นให้รอประมาณ 30 วินาทีแล้วเชื่อมต่ออีกครั้ง

1. จากเซสชัน `ssh` ที่เชื่อมต่ออีกครั้ง ให้เรียกใช้คำสั่งต่อไปนี้เพื่อติดตั้งไลบรารีทั้งหมดที่จำเป็นสำหรับฮาร์ดแวร์ Grove:

    ```sh
    sudo apt install git python3-dev python3-pip --yes

    git clone https://github.com/Seeed-Studio/grove.py
    cd grove.py
    sudo pip3 install .

    sudo raspi-config nonint do_i2c 0
    ```

    ขั้นตอนนี้เริ่มจากการติดตั้ง Git พร้อมกับ Pip สำหรับติดตั้งแพ็กเกจ Python

    One of the powerful features of Python is the ability to install [Pip packages](https://pypi.org) - these are packages of code written by other people and published to the Internet. You can install a Pip package onto your computer with one command, then use that package in your code.

    The Seeed Grove Python packages need to be installed from source. These commands will clone the repo containing the source code for this package, then install it locally.

    > 💁 By default when you install a package it is available everywhere on your computer, and this can lead to problems with package versions - such as one application depending on one version of a package that breaks when you install a new version for a different application. To work around this problem, you can use a [Python virtual environment](https://docs.python.org/3/library/venv.html), essentially a copy of Python in a dedicated folder, and when you install Pip packages they get installed just to that folder. You won't be using virtual environments when using your Pi. The Grove install script installs the Grove Python packages globally, so to use a virtual environment you would need to set up a virtual environment then manually re-install the Grove packages inside that environment. It's easier to just use global packages, especially as a lot of Pi developers will re-flash a clean SD card for each project.

    Finally, this enables the I<sup>2</sup>C interface.

1. รีบูต Pi โดยเรียกใช้คำสั่งต่อไปนี้:

    ```sh
    sudo reboot
    ```

    เซสชัน `ssh` จะสิ้นสุดเมื่อ Pi รีบูต โดยไม่จำเป็นต้องเชื่อมต่ออีกครั้ง

#### กำหนดค่า VS Code สำหรับการเข้าถึงจากระยะไกล

เมื่อตั้งค่า Pi แล้ว คุณสามารถเชื่อมต่อจากคอมพิวเตอร์โดยใช้ Visual Studio Code (VS Code) ซึ่งเป็นโปรแกรมแก้ไขข้อความสำหรับนักพัฒนาที่ใช้งานได้ฟรี และคุณจะใช้เขียนโค้ดสำหรับอุปกรณ์ด้วย Python

##### งาน - กำหนดค่า VS Code สำหรับการเข้าถึงจากระยะไกล

ติดตั้งซอฟต์แวร์ที่จำเป็นและเชื่อมต่อกับ Pi จากระยะไกล

1. ติดตั้ง VS Code บนคอมพิวเตอร์โดยทำตาม [เอกสาร VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

1. ทำตามคำแนะนำใน [เอกสาร VS Code Remote Development using SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) เพื่อติดตั้งส่วนประกอบที่จำเป็น

1. ทำตามคำแนะนำเดียวกันเพื่อเชื่อมต่อ VS Code กับ Pi

1. เมื่อเชื่อมต่อแล้ว ให้ทำตามคำแนะนำ [การจัดการส่วนขยาย](https://code.visualstudio.com/docs/remote/ssh#_managing-extensions?WT.mc_id=academic-17441-jabenn) เพื่อติดตั้ง [ส่วนขยาย Pylance](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) บน Pi จากระยะไกล

## Hello world

เมื่อเริ่มต้นใช้ภาษาโปรแกรมหรือเทคโนโลยีใหม่ นิยมสร้างแอปพลิเคชัน 'Hello World' ซึ่งเป็นแอปพลิเคชันขนาดเล็กที่แสดงข้อความ เช่น `"Hello World"` เพื่อแสดงว่าเครื่องมือทั้งหมดได้รับการกำหนดค่าอย่างถูกต้อง

แอป Hello World สำหรับ Pi จะช่วยตรวจสอบว่าคุณติดตั้ง Python และ Visual Studio Code อย่างถูกต้อง

แอปนี้จะอยู่ในโฟลเดอร์ชื่อ `nightlight`และจะนำมาใช้ซ้ำกับโค้ดที่แตกต่างกันในส่วนถัดๆ ไปของงานนี้เพื่อสร้างแอปพลิเคชันไฟกลางคืน

### งาน - hello world

สร้างแอป Hello World

1. เปิด VS Code โดยเปิดบน Pi โดยตรง หรือเปิดบนคอมพิวเตอร์และเชื่อมต่อกับ Pi โดยใช้ส่วนขยาย Remote SSH

1. เปิดเทอร์มินัล VS Code โดยเลือก *เทอร์มินัล -> เทอร์มินัลใหม่ หรือกด `` CTRL+` ``. `pi` ซึ่งจะเปิดไปยังไดเรกทอรีโฮมของผู้ใช้

1. เรียกใช้คำสั่งต่อไปนี้เพื่อสร้างไดเรกทอรีสำหรับโค้ดของคุณ และสร้างไฟล์ Python ชื่อ `app.py` ภายในไดเรกทอรีนั้น:

    ```sh
    mkdir nightlight
    cd nightlight
    touch app.py
    ```

1. เปิดโฟลเดอร์นี้ใน VS Code โดยเลือก *ไฟล์ -> เปิด...* แล้วเลือก *nightlight* จากนั้นเลือกโฟลเดอร์ **ตกลง**

    ![กล่องโต้ตอบเปิดของ VS Code ที่แสดงโฟลเดอร์ nightlight](../../../../../translated_images/th/vscode-open-nightlight-remote.d3d2a4011e30d535.webp)

1. เปิดไฟล์ `app.py` จากตัวสำรวจของ VS Code แล้วเพิ่มโค้ดต่อไปนี้:

    ```python
    print('Hello World!')
    ```

    ฟังก์ชัน `print` จะแสดงสิ่งที่ส่งผ่านให้ฟังก์ชันนั้นในคอนโซล

1. จากเทอร์มินัล VS Code ให้เรียกใช้คำสั่งต่อไปนี้เพื่อเรียกใช้แอป Python ของคุณ:

    ```sh
    python app.py
    ```

    > 💁 คุณอาจต้องเรียก `python3` อย่างชัดเจนเพื่อเรียกใช้โค้ดนี้ หากคุณติดตั้ง Python 2 ไว้เพิ่มเติมจาก Python 3 (เวอร์ชันล่าสุด). หากคุณติดตั้ง Python2 ไว้ การเรียก `python` จะใช้ Python 2 แทน Python 3 โดยค่าเริ่มต้น Raspberry Pi OS เวอร์ชันล่าสุดจะติดตั้งเฉพาะ Python 3 เท่านั้น

    The following output will appear in the terminal:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py
    Hello World!
    ```

> 💁 คุณสามารถค้นหาโค้ดนี้ได้ในโฟลเดอร์ [code/pi](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/pi) โฟลเดอร์

😀 โปรแกรม 'Hello World' ของคุณทำงานสำเร็จแล้ว!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->