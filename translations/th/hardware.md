# ฮาร์ดแวร์

ตัว **T** ใน IoT หมายถึง **Things** และหมายถึงอุปกรณ์ที่โต้ตอบกับโลกรอบตัวเรา แต่ละโปรเจกต์อิงตามฮาร์ดแวร์จริงที่นักเรียนและผู้ชื่นชอบงานอดิเรกสามารถหาได้ เรามีฮาร์ดแวร์ IoT ให้เลือกใช้สองแบบ ขึ้นอยู่กับความชอบส่วนตัว ความรู้หรือความชอบด้านภาษาโปรแกรม เป้าหมายการเรียนรู้ และความพร้อมในการจัดหา นอกจากนี้ เรายังมีฮาร์ดแวร์เสมือนสำหรับผู้ที่ไม่มีฮาร์ดแวร์ หรืออยากเรียนรู้เพิ่มเติมก่อนตัดสินใจซื้อ

> 💁 คุณไม่จำเป็นต้องซื้อฮาร์ดแวร์ IoT เพื่อทำแบบฝึกหัดให้เสร็จ คุณทำทุกอย่างได้โดยใช้ฮาร์ดแวร์ IoT เสมือน

ตัวเลือกฮาร์ดแวร์จริงคือ Arduino หรือ Raspberry Pi แต่ละแพลตฟอร์มมีข้อดีและข้อเสีย ซึ่งจะกล่าวถึงทั้งหมดในบทเรียนแรก ๆ บทหนึ่ง หากคุณยังไม่ได้ตัดสินใจเลือกแพลตฟอร์มฮาร์ดแวร์ คุณสามารถดู [บทเรียนที่สองของโปรเจกต์แรก](./1-getting-started/lessons/2-deeper-dive/README.md) เพื่อเลือกแพลตฟอร์มฮาร์ดแวร์ที่คุณสนใจเรียนรู้มากที่สุด

เราเลือกฮาร์ดแวร์เฉพาะรุ่นเพื่อช่วยลดความซับซ้อนของบทเรียนและแบบฝึกหัด แม้ว่าฮาร์ดแวร์รุ่นอื่นอาจใช้งานได้ แต่เราไม่สามารถรับประกันได้ว่าอุปกรณ์ของคุณจะรองรับแบบฝึกหัดทั้งหมดโดยไม่ต้องใช้ฮาร์ดแวร์เพิ่มเติม ตัวอย่างเช่น อุปกรณ์ Arduino จำนวนมากไม่มี WiFi ซึ่งจำเป็นต่อการเชื่อมต่อกับคลาวด์ เราจึงเลือก Wio terminal เพราะมี WiFi ในตัว

คุณจะต้องใช้สิ่งของทั่วไปที่ไม่ใช่อุปกรณ์เทคนิคอีกสองสามอย่าง เช่น ดินหรือต้นไม้ในกระถาง รวมถึงผลไม้หรือผัก

## ซื้อชุดอุปกรณ์

![โลโก้ Seeed studios](../../translated_images/th/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios กรุณาจัดเตรียมฮาร์ดแวร์ทั้งหมดในรูปแบบชุดอุปกรณ์ที่ซื้อได้สะดวก:

### Arduino - Wio Terminal

**[IoT สำหรับผู้เริ่มต้นกับ Seeed และ Microsoft - ชุดเริ่มต้น Wio Terminal](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![ชุดฮาร์ดแวร์ Wio Terminal](../../translated_images/th/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT สำหรับผู้เริ่มต้นกับ Seeed และ Microsoft - ชุดเริ่มต้น Raspberry Pi 4](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![ชุดฮาร์ดแวร์ Raspberry Pi Terminal](../../translated_images/th/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

โค้ดอุปกรณ์ทั้งหมดสำหรับ Arduino เขียนด้วย C++ หากต้องการทำแบบฝึกหัดทั้งหมดให้เสร็จ คุณจะต้องมีสิ่งต่อไปนี้:

### ฮาร์ดแวร์ Arduino

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *ไม่บังคับ* - สาย USB-C หรืออะแดปเตอร์ USB-A เป็น USB-C Wio terminal มีพอร์ต USB-C และมาพร้อมสาย USB-C เป็น USB-A หากพีซีหรือ Mac ของคุณมีเฉพาะพอร์ต USB-C คุณจะต้องใช้สาย USB-C หรืออะแดปเตอร์ USB-A เป็น USB-C

### เซนเซอร์และแอคชูเอเตอร์เฉพาะสำหรับ Arduino

อุปกรณ์เหล่านี้ใช้กับอุปกรณ์ Arduino Wio terminal โดยเฉพาะ และไม่เกี่ยวข้องกับการใช้ Raspberry Pi

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [สายจัมเปอร์สำหรับเบรดบอร์ด](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* หูฟังหรือลำโพงอื่นที่มีช่องเสียบ 3.5 มม. หรือลำโพง JST เช่น:
  * [ลำโพงแบบปิดโมโน - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* การ์ด microSD ขนาด 16GB หรือน้อยกว่า พร้อมตัวอ่านการ์ด SD สำหรับเชื่อมต่อกับคอมพิวเตอร์ หากไม่มีตัวอ่านในตัว **หมายเหตุ** - Wio Terminal รองรับการ์ด SD สูงสุดเพียง 16GB และไม่รองรับความจุที่สูงกว่านี้

## Raspberry Pi

โค้ดอุปกรณ์ทั้งหมดสำหรับ Raspberry Pi เขียนด้วย Python หากต้องการทำแบบฝึกหัดทั้งหมดให้เสร็จ คุณจะต้องมีสิ่งต่อไปนี้:

### ฮาร์ดแวร์ Raspberry Pi

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Raspberry Pi รุ่น 2B ขึ้นไปน่าจะใช้กับแบบฝึกหัดในบทเรียนเหล่านี้ได้ หากคุณวางแผนจะเรียกใช้ VS Code บน Pi โดยตรง จะต้องใช้ Pi 4 ที่มี RAM อย่างน้อย 2GB หากจะเข้าถึง Pi จากระยะไกล Pi รุ่น 2B ขึ้นไปก็ใช้ได้
* การ์ด microSD (คุณสามารถซื้อชุด Raspberry Pi ที่มาพร้อมการ์ด microSD)พร้อมตัวอ่านการ์ด SD สำหรับเชื่อมต่อกับคอมพิวเตอร์ หากไม่มีตัวอ่านในตัว
* แหล่งจ่ายไฟ USB (คุณสามารถซื้อชุด Raspberry Pi 4 ที่มาพร้อมแหล่งจ่ายไฟ)หากใช้ Raspberry Pi 4 คุณต้องใช้แหล่งจ่ายไฟ USB-C ส่วนอุปกรณ์รุ่นก่อนหน้าต้องใช้แหล่งจ่ายไฟ micro-USB

### เซนเซอร์และแอคชูเอเตอร์เฉพาะสำหรับ Raspberry Pi

อุปกรณ์เหล่านี้ใช้กับ Raspberry Pi โดยเฉพาะ และไม่เกี่ยวข้องกับการใช้อุปกรณ์ Arduino

* [Grove Pi base hat](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [โมดูลกล้อง Raspberry Pi](https://www.raspberrypi.org/products/camera-module-v2/)
* ไมโครโฟนและลำโพง:

  ใช้หนึ่งในรายการต่อไปนี้ (หรืออุปกรณ์เทียบเท่า):
  * ไมโครโฟน USB ใดก็ได้ร่วมกับลำโพง USB หรือลำโพงที่ใช้สายแจ็ก 3.5 มม. หรือใช้เอาต์พุตเสียง HDMI หาก Raspberry Pi ของคุณเชื่อมต่อกับจอภาพหรือทีวีที่มีลำโพง
  * ชุดหูฟัง USB ที่มีไมโครโฟนในตัวรุ่นใดก็ได้
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) ร่วมกับ
    * หูฟังหรือลำโพงอื่นที่มีช่องเสียบ 3.5 มม. หรือลำโพง JST เช่น:
    * [ลำโพงแบบปิดโมโน - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [สปีกเกอร์โฟน USB](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [เซนเซอร์วัดแสง Grove](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [ปุ่ม Grove](https://www.seeedstudio.com/Grove-Button.html)

## เซนเซอร์และแอคชูเอเตอร์

เซนเซอร์และแอคชูเอเตอร์ส่วนใหญ่ที่ต้องใช้สามารถใช้ได้กับเส้นทางการเรียนรู้ทั้ง Arduino และ Raspberry Pi:

* [LED Grove](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [เซนเซอร์วัดความชื้นและอุณหภูมิ Grove](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [เซนเซอร์วัดความชื้นในดินแบบคาปาซิทีฟ Grove](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [รีเลย์ Grove](https://www.seeedstudio.com/Grove-Relay.html)
* [GPS Grove (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [เซนเซอร์วัดระยะ Time of flight Grove](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## ฮาร์ดแวร์เสริม

บทเรียนเรื่องการรดน้ำอัตโนมัติใช้รีเลย์ คุณสามารถเลือกต่อรีเลย์นี้เข้ากับปั๊มน้ำที่ใช้ไฟจาก USB โดยใช้ฮาร์ดแวร์ที่ระบุด้านล่าง

* [ปั๊มน้ำ 6V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [ขั้วต่อ USB](https://www.adafruit.com/product/3628)
* ท่อซิลิโคน
* สายไฟสีแดงและสีดำ
* ไขควงปากแบนขนาดเล็ก

## ฮาร์ดแวร์เสมือน

เส้นทางการใช้ฮาร์ดแวร์เสมือนจะมีตัวจำลองสำหรับเซนเซอร์และแอคชูเอเตอร์ ซึ่งพัฒนาด้วย Python คุณสามารถเรียกใช้บนอุปกรณ์พัฒนาทั่วไป เช่น Mac หรือ PC หรือเรียกใช้บน Raspberry Pi และจำลองเฉพาะฮาร์ดแวร์ที่คุณไม่มี ทั้งนี้ขึ้นอยู่กับฮาร์ดแวร์ที่คุณมี ตัวอย่างเช่น หากคุณมีกล้อง Raspberry Pi แต่ไม่มีเซนเซอร์ Grove คุณจะเรียกใช้โค้ดอุปกรณ์เสมือนบน Pi เพื่อจำลองเซนเซอร์ Grove และใช้กล้องจริงได้

ฮาร์ดแวร์เสมือนจะใช้ [โปรเจกต์ CounterFit](https://github.com/CounterFit-IoT/CounterFit).

หากต้องการทำบทเรียนเหล่านี้ให้เสร็จ คุณจะต้องมีกล้องเว็บแคม ไมโครโฟน และอุปกรณ์ส่งสัญญาณเสียงออก เช่น ลำโพงหรือหูฟัง อุปกรณ์เหล่านี้อาจเป็นอุปกรณ์ในตัวหรืออุปกรณ์ภายนอกก็ได้ และต้องกำหนดค่าให้ใช้งานร่วมกับระบบปฏิบัติการของคุณและพร้อมให้ทุกแอปพลิเคชันใช้งาน

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->