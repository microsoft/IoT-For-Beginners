# เรียกใช้ตัวตรวจจับผลไม้ของคุณที่เอดจ์

![ภาพสรุปบทเรียนนี้ในรูปแบบสเก็ตช์โน้ต](../../../../../translated_images/th/lesson-17.bc333c3c35ba8e42.webp)

> ภาพสเก็ตช์โน้ตโดย [Nitya Narasimhan](https://github.com/nitya)คลิกที่ภาพเพื่อดูภาพขนาดใหญ่ขึ้น

วิดีโอนี้สรุปวิธีเรียกใช้ตัวจำแนกภาพบนอุปกรณ์ IoT ซึ่งเป็นหัวข้อที่จะกล่าวถึงในบทเรียนนี้

[![Custom Vision AI on Azure IoT Edge](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## แบบทดสอบก่อนเรียน

[แบบทดสอบก่อนเรียน](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## บทนำ

ในบทเรียนที่ผ่านมา คุณใช้ตัวจำแนกภาพเพื่อจำแนกผลไม้ที่สุกและยังไม่สุก โดยส่งภาพที่กล้องบนอุปกรณ์ IoT ของคุณถ่ายไว้ผ่านอินเทอร์เน็ตไปยังบริการบนคลาวด์ การเรียกใช้บริการเหล่านี้ใช้เวลาและมีค่าใช้จ่าย อีกทั้งอาจมีผลกระทบต่อความเป็นส่วนตัว ทั้งนี้ขึ้นอยู่กับประเภทของข้อมูลภาพที่คุณใช้

ในบทเรียนนี้ คุณจะได้เรียนรู้วิธีเรียกใช้โมเดลการเรียนรู้ของเครื่อง (ML) ที่เอดจ์ กล่าวคือบนอุปกรณ์ IoT ที่ทำงานอยู่ในเครือข่ายของคุณเอง แทนที่จะทำงานบนคลาวด์ คุณจะได้เรียนรู้ถึงประโยชน์และข้อเสียของการประมวลผลที่เอดจ์เมื่อเทียบกับการประมวลผลบนคลาวด์ วิธีปรับใช้โมเดล AI ของคุณที่เอดจ์ และวิธีเข้าถึงโมเดลจากอุปกรณ์ IoT ของคุณ

ในบทเรียนนี้เราจะกล่าวถึงเรื่องต่อไปนี้:

* [การประมวลผลที่เอดจ์](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [ลงทะเบียนอุปกรณ์ IoT Edge](#register-an-iot-edge-device)
* [ตั้งค่าอุปกรณ์ IoT Edge](#set-up-an-iot-edge-device)
* [ส่งออกโมเดลของคุณ](#export-your-model)
* [เตรียมคอนเทนเนอร์สำหรับการปรับใช้](#prepare-your-container-for-deployment)
* [ปรับใช้คอนเทนเนอร์ของคุณ](#deploy-your-container)
* [ใช้อุปกรณ์ IoT Edge ของคุณ](#use-your-iot-edge-device)

## การประมวลผลที่เอดจ์

การประมวลผลที่เอดจ์คือการให้คอมพิวเตอร์ประมวลผลข้อมูล IoT ในบริเวณที่ใกล้กับจุดที่ข้อมูลถูกสร้างขึ้นมากที่สุด แทนที่จะประมวลผลบนคลาวด์ ก็ย้ายการประมวลผลมายังเอดจ์ของคลาวด์ ซึ่งก็คือเครือข่ายภายในของคุณ

![แผนภาพสถาปัตยกรรมที่แสดงบริการอินเทอร์เน็ตบนคลาวด์และอุปกรณ์ IoT บนเครือข่ายภายใน](../../../../../translated_images/th/cloud-without-edge.b4da641f6022c95e.webp)

ในบทเรียนที่ผ่านมา อุปกรณ์ของคุณรวบรวมข้อมูลและส่งข้อมูลไปยังคลาวด์เพื่อวิเคราะห์ เรียกใช้ฟังก์ชันแบบไร้เซิร์ฟเวอร์ หรือเรียกใช้โมเดล AI บนคลาวด์

![แผนภาพสถาปัตยกรรมที่แสดงอุปกรณ์ IoT บนเครือข่ายภายในซึ่งเชื่อมต่อกับอุปกรณ์เอดจ์ และอุปกรณ์เอดจ์เหล่านั้นเชื่อมต่อกับคลาวด์](../../../../../translated_images/th/cloud-with-edge.1e26462c62c126fe.webp)

การประมวลผลที่เอดจ์คือการย้ายบริการบางส่วนจากคลาวด์ไปยังคอมพิวเตอร์ที่ทำงานอยู่บนเครือข่ายเดียวกับอุปกรณ์ IoT โดยสื่อสารกับคลาวด์เมื่อจำเป็นเท่านั้น ตัวอย่างเช่น คุณสามารถเรียกใช้โมเดล AI บนอุปกรณ์เอดจ์เพื่อวิเคราะห์ความสุกของผลไม้ แล้วส่งข้อมูลวิเคราะห์กลับไปยังคลาวด์เท่านั้น เช่น จำนวนผลไม้ที่สุกเทียบกับที่ยังไม่สุก

✅ ลองนึกถึงแอปพลิเคชัน IoT ที่คุณสร้างขึ้นมาแล้วจนถึงตอนนี้ มีส่วนใดบ้างที่ย้ายไปทำงานที่เอดจ์ได้

### ข้อดี

ข้อดีของการประมวลผลที่เอดจ์มีดังนี้:

1. **ความเร็ว** - การประมวลผลที่เอดจ์เหมาะอย่างยิ่งกับข้อมูลที่ต้องดำเนินการภายในเวลาจำกัด เพราะการดำเนินการเกิดขึ้นบนเครือข่ายเดียวกับอุปกรณ์ แทนที่จะเรียกใช้บริการผ่านอินเทอร์เน็ต วิธีนี้ทำให้ทำงานได้เร็วขึ้น เนื่องจากเครือข่ายภายในทำงานได้เร็วกว่าการเชื่อมต่ออินเทอร์เน็ตมาก และข้อมูลต้องเดินทางเป็นระยะทางสั้นกว่ามาก

    > 💁 แม้จะใช้สายเคเบิลใยแก้วนำแสงสำหรับการเชื่อมต่ออินเทอร์เน็ต ซึ่งทำให้ข้อมูลเดินทางได้ด้วยความเร็วแสง แต่ข้อมูลก็อาจใช้เวลาเดินทางไปยังผู้ให้บริการคลาวด์ที่อยู่อีกฟากหนึ่งของโลก ตัวอย่างเช่น หากคุณส่งข้อมูลจากยุโรปไปยังบริการคลาวด์ในสหรัฐฯ ข้อมูลจะใช้เวลาอย่างน้อย 28ms เพื่อเดินทางข้ามมหาสมุทรแอตแลนติกผ่านสายเคเบิลใยแก้วนำแสง ทั้งนี้ยังไม่นับเวลาที่ใช้เดินทางไปยังสายเคเบิลข้ามมหาสมุทร การแปลงสัญญาณไฟฟ้าเป็นสัญญาณแสงและแปลงกลับอีกครั้งที่ปลายทาง รวมถึงการเดินทางจากสายเคเบิลใยแก้วนำแสงไปยังผู้ให้บริการคลาวด์

    การประมวลผลที่เอดจ์ยังใช้ปริมาณการรับส่งข้อมูลเครือข่ายน้อยกว่า ซึ่งช่วยลดความเสี่ยงที่ข้อมูลของคุณจะทำงานช้าลงเนื่องจากความแออัดบนแบนด์วิดท์ที่มีอยู่อย่างจำกัดสำหรับการเชื่อมต่ออินเทอร์เน็ต

1. **การเข้าถึงจากระยะไกล** - การประมวลผลที่เอดจ์ยังทำงานได้เมื่อการเชื่อมต่อมีจำกัด ไม่มีการเชื่อมต่อ หรือมีค่าใช้จ่ายสูงเกินกว่าจะใช้งานอย่างต่อเนื่อง ตัวอย่างเช่น การทำงานในพื้นที่ประสบภัยพิบัติด้านมนุษยธรรมที่โครงสร้างพื้นฐานมีจำกัด หรือในประเทศกำลังพัฒนา

1. **ค่าใช้จ่ายต่ำกว่า** - การรวบรวม จัดเก็บ และวิเคราะห์ข้อมูล รวมถึงการสั่งให้ดำเนินการบนอุปกรณ์เอดจ์ ช่วยลดการใช้บริการคลาวด์ ซึ่งอาจลดค่าใช้จ่ายโดยรวมของแอปพลิเคชัน IoT ของคุณได้ เมื่อไม่นานมานี้มีอุปกรณ์ที่ออกแบบมาสำหรับการประมวลผลที่เอดจ์เพิ่มขึ้น เช่น บอร์ดเร่งความเร็ว AI อย่าง [Jetson Nano from NVIDIA](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), ซึ่งสามารถเรียกใช้งาน AI โดยใช้ฮาร์ดแวร์ที่ขับเคลื่อนด้วย GPU บนอุปกรณ์ที่มีราคาต่ำกว่า US$100.

1. **ความเป็นส่วนตัวและความปลอดภัย** - เมื่อประมวลผลที่เอดจ์ ข้อมูลจะอยู่ในเครือข่ายของคุณและไม่ถูกอัปโหลดไปยังคลาวด์ วิธีนี้มักเป็นที่ต้องการสำหรับข้อมูลที่ละเอียดอ่อนและข้อมูลที่ระบุตัวบุคคลได้ โดยเฉพาะอย่างยิ่งเพราะไม่จำเป็นต้องจัดเก็บข้อมูลหลังจากวิเคราะห์แล้ว จึงช่วยลดความเสี่ยงที่ข้อมูลจะรั่วไหลได้มาก ตัวอย่างเช่น ข้อมูลทางการแพทย์และภาพจากกล้องรักษาความปลอดภัย

1. **การจัดการอุปกรณ์ที่ไม่ปลอดภัย** - หากคุณมีอุปกรณ์ที่ทราบว่ามีช่องโหว่ด้านความปลอดภัยและไม่ต้องการเชื่อมต่ออุปกรณ์เหล่านั้นกับเครือข่ายหรืออินเทอร์เน็ตโดยตรง คุณสามารถเชื่อมต่ออุปกรณ์เหล่านั้นกับเครือข่ายแยกต่างหากที่เชื่อมต่อกับอุปกรณ์เกตเวย์ IoT Edge จากนั้นอุปกรณ์เอดจ์นี้ก็สามารถเชื่อมต่อกับเครือข่ายที่กว้างขึ้นหรืออินเทอร์เน็ต และจัดการการรับส่งข้อมูลไปมาได้

1. **รองรับอุปกรณ์ที่เข้ากันไม่ได้** - หากคุณมีอุปกรณ์ที่เชื่อมต่อกับ IoT Hub ไม่ได้ เช่น อุปกรณ์ที่เชื่อมต่อได้เฉพาะผ่าน HTTP หรืออุปกรณ์ที่ใช้ Bluetooth ในการเชื่อมต่อเท่านั้น คุณสามารถใช้อุปกรณ์ IoT Edge เป็นอุปกรณ์เกตเวย์เพื่อส่งต่อข้อความไปยัง IoT Hub ได้

✅ ค้นคว้าเพิ่มเติม: การประมวลผลที่เอดจ์มีข้อดีอื่นใดอีกบ้าง

### ข้อเสีย

การประมวลผลที่เอดจ์มีข้อเสีย และในบางกรณีการใช้คลาวด์อาจเป็นตัวเลือกที่ดีกว่า:

1. **การปรับขนาดและความยืดหยุ่น** - การประมวลผลบนคลาวด์ปรับให้เข้ากับความต้องการด้านเครือข่ายและข้อมูลได้แบบเรียลไทม์ โดยเพิ่มหรือลดเซิร์ฟเวอร์และทรัพยากรอื่น ๆ แต่การเพิ่มคอมพิวเตอร์เอดจ์จำเป็นต้องเพิ่มอุปกรณ์ด้วยตนเอง

1. **ความน่าเชื่อถือและความทนทานต่อความขัดข้อง** - การประมวลผลบนคลาวด์มีเซิร์ฟเวอร์หลายเครื่อง ซึ่งมักกระจายอยู่หลายตำแหน่ง เพื่อสำรองระบบและกู้คืนจากภัยพิบัติ การทำให้เอดจ์มีความซ้ำซ้อนในระดับเดียวกันต้องลงทุนสูงและใช้เวลาในการกำหนดค่ามาก

1. **การบำรุงรักษา** - ผู้ให้บริการคลาวด์เป็นผู้ดูแลการบำรุงรักษาระบบและการอัปเดต

✅ ค้นคว้าเพิ่มเติม: การประมวลผลที่เอดจ์มีข้อเสียอื่นใดอีกบ้าง

ข้อเสียเหล่านี้ตรงกันข้ามกับข้อดีของการใช้คลาวด์เป็นส่วนใหญ่ กล่าวคือคุณต้องสร้างและจัดการอุปกรณ์เหล่านี้ด้วยตนเอง แทนที่จะพึ่งพาความเชี่ยวชาญและขนาดการให้บริการของผู้ให้บริการคลาวด์

ความเสี่ยงบางอย่างลดลงได้ด้วยธรรมชาติของการประมวลผลที่เอดจ์เอง ตัวอย่างเช่น หากคุณมีอุปกรณ์เอดจ์ในโรงงานที่รวบรวมข้อมูลจากเครื่องจักร คุณก็ไม่จำเป็นต้องคำนึงถึงสถานการณ์การกู้คืนจากภัยพิบัติบางประเภท หากไฟฟ้าในโรงงานดับ คุณก็ไม่จำเป็นต้องมีอุปกรณ์เอดจ์สำรอง เพราะเครื่องจักรที่สร้างข้อมูลซึ่งอุปกรณ์เอดจ์ประมวลผลก็จะไม่มีไฟฟ้าใช้เช่นกัน

สำหรับระบบ IoT คุณมักต้องการใช้ทั้งการประมวลผลบนคลาวด์และที่เอดจ์ผสมผสานกัน โดยเลือกใช้แต่ละบริการตามความต้องการของระบบ ลูกค้า และผู้ดูแลระบบ

## Azure IoT Edge

![โลโก้ Azure IoT Edge](../../../../../translated_images/th/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge เป็นบริการที่ช่วยให้คุณย้ายเวิร์กโหลดจากคลาวด์ไปยังเอดจ์ได้ คุณตั้งค่าอุปกรณ์ให้เป็นอุปกรณ์เอดจ์ แล้วปรับใช้โค้ดไปยังอุปกรณ์เอดจ์นั้นจากคลาวด์ วิธีนี้ช่วยให้คุณผสานความสามารถของคลาวด์และเอดจ์เข้าด้วยกันได้

> 🎓 *เวิร์กโหลด* เป็นคำที่ใช้เรียกบริการใด ๆ ที่ทำงานบางอย่าง เช่น โมเดล AI แอปพลิเคชัน หรือฟังก์ชันแบบไร้เซิร์ฟเวอร์

ตัวอย่างเช่น คุณสามารถฝึกตัวจำแนกภาพบนคลาวด์ แล้วปรับใช้ตัวจำแนกนั้นจากคลาวด์ไปยังอุปกรณ์เอดจ์ จากนั้นอุปกรณ์ IoT ของคุณจะส่งภาพไปยังอุปกรณ์เอดจ์เพื่อจำแนก แทนที่จะส่งภาพผ่านอินเทอร์เน็ต หากต้องการปรับใช้โมเดลเวอร์ชันใหม่ คุณก็ฝึกโมเดลบนคลาวด์ แล้วใช้ IoT Edge อัปเดตโมเดลบนอุปกรณ์เอดจ์เป็นเวอร์ชันใหม่ได้

> 🎓 ซอฟต์แวร์ที่ปรับใช้กับ IoT Edge เรียกว่า *โมดูล*. ตามค่าเริ่มต้น IoT Edge จะเรียกใช้โมดูลที่สื่อสารกับ IoT Hub เช่นโมดูล `edgeAgent` และ `edgeHub` เมื่อปรับใช้ตัวจำแนกภาพ ก็จะปรับใช้เป็นโมดูลเพิ่มเติม

IoT Edge ผสานรวมอยู่ใน IoT Hub คุณจึงจัดการอุปกรณ์เอดจ์ได้โดยใช้บริการเดียวกับที่ใช้จัดการอุปกรณ์ IoT พร้อมระดับความปลอดภัยเดียวกัน

IoT Edge เรียกใช้โค้ดจาก *คอนเทนเนอร์* - แอปพลิเคชันแบบครบวงจรที่ทำงานแยกจากแอปพลิเคชันอื่น ๆ ในคอมพิวเตอร์ของคุณ เมื่อเรียกใช้คอนเทนเนอร์ คอนเทนเนอร์จะทำงานเสมือนเป็นคอมพิวเตอร์แยกต่างหากภายในคอมพิวเตอร์ของคุณ โดยมีซอฟต์แวร์ บริการ และแอปพลิเคชันของตัวเองทำงานอยู่ โดยทั่วไปคอนเทนเนอร์จะเข้าถึงสิ่งต่าง ๆ ในคอมพิวเตอร์ของคุณไม่ได้ เว้นแต่คุณจะเลือกแชร์สิ่งต่าง ๆ เช่น โฟลเดอร์กับคอนเทนเนอร์ จากนั้นคอนเทนเนอร์จะเปิดให้เข้าถึงบริการผ่านพอร์ตที่เปิดไว้ ซึ่งคุณสามารถเชื่อมต่อหรือเปิดให้เครือข่ายของคุณเข้าถึงได้

![คำขอเว็บที่ถูกเปลี่ยนเส้นทางไปยังคอนเทนเนอร์](../../../../../translated_images/th/container-web-browser.4ee81dd4f0d8838c.webp)

ตัวอย่างเช่น คุณอาจมีคอนเทนเนอร์ที่เรียกใช้เว็บไซต์บนพอร์ต 80 ซึ่งเป็นพอร์ต HTTP เริ่มต้น แล้วเปิดพอร์ต 80 จากคอมพิวเตอร์ของคุณให้เข้าถึงได้เช่นกัน

✅ ค้นคว้าเพิ่มเติม: ศึกษาเรื่องคอนเทนเนอร์และบริการต่าง ๆ เช่น Docker หรือ Moby

คุณสามารถใช้ Custom Vision เพื่อดาวน์โหลดตัวจำแนกภาพและปรับใช้เป็นคอนเทนเนอร์ได้ โดยเรียกใช้บนอุปกรณ์โดยตรงหรือปรับใช้ผ่าน IoT Edge เมื่อทำงานอยู่ในคอนเทนเนอร์แล้ว คุณจะเข้าถึงตัวจำแนกได้โดยใช้ REST API เดียวกับเวอร์ชันบนคลาวด์ แต่กำหนดปลายทางให้ชี้ไปยังอุปกรณ์เอดจ์ที่เรียกใช้คอนเทนเนอร์

## ลงทะเบียนอุปกรณ์ IoT Edge

หากต้องการใช้อุปกรณ์ IoT Edge จะต้องลงทะเบียนอุปกรณ์นั้นใน IoT Hub ก่อน

### งาน - ลงทะเบียนอุปกรณ์ IoT Edge

1. สร้าง IoT Hub ใน `fruit-quality-detector` กลุ่มทรัพยากร ตั้งชื่อโดยอิงจาก `fruit-quality-detector`.

1. ลงทะเบียนอุปกรณ์ IoT Edge ชื่อ `fruit-quality-detector-edge` ใน IoT Hub ของคุณ คำสั่งที่ใช้ทำเช่นนี้คล้ายกับคำสั่งที่ใช้ลงทะเบียนอุปกรณ์ที่ไม่ใช่เอดจ์ เว้นแต่จะต้องระบุแฟล็ก `--edge-enabled` นี้

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    แทนที่ `<hub_name>` ด้วยชื่อ IoT Hub ของคุณ

1. รับสตริงการเชื่อมต่อสำหรับอุปกรณ์ของคุณโดยใช้คำสั่งต่อไปนี้:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    แทนที่ `<hub_name>` ด้วยชื่อ IoT Hub ของคุณ

    Take a copy of the connection string that is shown in the output.

## ตั้งค่าอุปกรณ์ IoT Edge

เมื่อสร้างการลงทะเบียนอุปกรณ์เอดจ์ใน IoT Hub แล้ว คุณก็สามารถตั้งค่าอุปกรณ์เอดจ์ได้

### งาน - ติดตั้งและเริ่มต้น IoT Edge Runtime

**IoT Edge runtime เรียกใช้ได้เฉพาะคอนเทนเนอร์ Linux.** สามารถเรียกใช้บน Linux หรือบน Windows ผ่าน Linux Virtual Machines

* หากคุณใช้ Raspberry Pi เป็นอุปกรณ์ IoT อุปกรณ์นี้จะทำงานด้วย Linux เวอร์ชันที่รองรับและสามารถโฮสต์ IoT Edge runtime ได้ ทำตามคำแนะนำ [ติดตั้ง Azure IoT Edge สำหรับ Linux ใน Microsoft Docs](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) เพื่อติดตั้ง IoT Edge และกำหนดสตริงการเชื่อมต่อ

    > 💁 โปรดทราบว่า Raspberry Pi OS เป็น Linux รุ่นหนึ่งที่พัฒนาต่อยอดจาก Debian

* หากคุณไม่ได้ใช้ Raspberry Pi แต่มีคอมพิวเตอร์ Linux คุณสามารถเรียกใช้ IoT Edge runtime ได้ ทำตามคำแนะนำ [ติดตั้ง Azure IoT Edge สำหรับ Linux ใน Microsoft Docs](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) เพื่อติดตั้ง IoT Edge และกำหนดสตริงการเชื่อมต่อ

* หากคุณใช้ Windows คุณสามารถติดตั้ง IoT Edge runtime ใน Linux Virtual Machine โดยทำตามหัวข้อ [ติดตั้งและเริ่มต้น IoT Edge runtime ในคู่มือเริ่มต้นใช้งานฉบับย่อเรื่องการปรับใช้โมดูล IoT Edge แรกของคุณบนอุปกรณ์ Windows ใน Microsoft Docs](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime)คุณสามารถหยุดได้เมื่อถึงหัวข้อ *ปรับใช้โมดูล* นี้

* หากคุณใช้ macOS คุณสามารถสร้างเครื่องเสมือน (VM) บนคลาวด์เพื่อใช้เป็นอุปกรณ์ IoT Edge ได้ เครื่องเหล่านี้คือคอมพิวเตอร์ที่คุณสร้างขึ้นบนคลาวด์และเข้าถึงได้ผ่านอินเทอร์เน็ต คุณสามารถสร้าง VM Linux ที่ติดตั้ง IoT Edge ไว้แล้ว ทำตามคำแนะนำ [สร้างเครื่องเสมือนที่เรียกใช้ IoT Edge](vm-iotedge.md) เพื่อดูวิธีดำเนินการ

## ส่งออกโมเดลของคุณ

หากต้องการเรียกใช้ตัวจำแนกที่เอดจ์ จะต้องส่งออกตัวจำแนกจาก Custom Vision ก่อน Custom Vision สร้างโมเดลได้สองประเภท ได้แก่ โมเดลมาตรฐานและโมเดลขนาดกะทัดรัด โมเดลขนาดกะทัดรัดใช้เทคนิคต่าง ๆ เพื่อลดขนาดโมเดล ทำให้มีขนาดเล็กพอที่จะดาวน์โหลดและปรับใช้บนอุปกรณ์ IoT ได้

เมื่อสร้างตัวจำแนกภาพ คุณใช้โดเมน *Food* ซึ่งเป็นเวอร์ชันของโมเดลที่ได้รับการปรับให้เหมาะกับการฝึกด้วยภาพอาหาร ใน Custom Vision คุณสามารถเปลี่ยนโดเมนของโปรเจกต์ แล้วใช้ข้อมูลการฝึกของคุณฝึกโมเดลใหม่ด้วยโดเมนใหม่ได้ โดเมนทั้งหมดที่ Custom Vision รองรับมีทั้งแบบมาตรฐานและแบบขนาดกะทัดรัด

### งาน - ฝึกโมเดลโดยใช้โดเมน Food แบบ (ขนาดกะทัดรัด) นี้

1. เปิดพอร์ทัล Custom Vision ที่ [CustomVision.ai](https://customvision.ai) แล้วลงชื่อเข้าใช้ หากยังไม่ได้เปิดไว้ จากนั้นเปิด `fruit-quality-detector` โปรเจกต์ของคุณ

1. เลือกปุ่ม **การตั้งค่า** ซึ่งเป็น (ไอคอน ⚙)

1. ในรายการ *โดเมน* เลือก *Food (แบบขนาดกะทัดรัด)*

1. ภายใต้ *ความสามารถในการส่งออก*, ตรวจสอบให้แน่ใจว่าได้เลือก *แพลตฟอร์มพื้นฐาน (Tensorflow, CoreML, ONNX, ...)* แล้ว

1. ที่ด้านล่างของหน้าการตั้งค่า ให้เลือก **บันทึกการเปลี่ยนแปลง**.

1. ฝึกโมเดลอีกครั้งโดยใช้ปุ่ม **ฝึก** โดยเลือก *การฝึกด่วน*.

### งาน - ส่งออกโมเดล

เมื่อฝึกโมเดลแล้ว จะต้องส่งออกเป็นคอนเทนเนอร์

1. เลือกแท็บ **ประสิทธิภาพ** แล้วค้นหาการทำซ้ำล่าสุดที่ฝึกโดยใช้โดเมนแบบกะทัดรัด

1. เลือกปุ่ม **ส่งออก** ที่ด้านบน

1. เลือก **DockerFile**, จากนั้นเลือกเวอร์ชันที่ตรงกับอุปกรณ์ Edge ของคุณ:

    * หากคุณใช้งาน IoT Edge บนคอมพิวเตอร์ Linux, Windows หรือเครื่องเสมือน ให้เลือกเวอร์ชัน *Linux* เวอร์ชัน
    * หากคุณใช้งาน IoT Edge บน Raspberry Pi ให้เลือกเวอร์ชัน *ARM (Raspberry Pi 3)* เวอร์ชัน

    > 🎓 Docker เป็นหนึ่งในเครื่องมือยอดนิยมสำหรับจัดการคอนเทนเนอร์ และ DockerFile คือชุดคำสั่งสำหรับตั้งค่าคอนเทนเนอร์

1. เลือก **ส่งออก** เพื่อให้ Custom Vision สร้างไฟล์ที่เกี่ยวข้อง จากนั้นเลือก **ดาวน์โหลด** เพื่อดาวน์โหลดไฟล์เหล่านั้นเป็นไฟล์ zip

1. บันทึกไฟล์ลงในคอมพิวเตอร์ของคุณ จากนั้นแตกไฟล์ในโฟลเดอร์

## เตรียมคอนเทนเนอร์สำหรับการปรับใช้

![สร้างคอนเทนเนอร์แล้วส่งไปยังรีจิสทรีคอนเทนเนอร์ จากนั้นจึงปรับใช้จากรีจิสทรีคอนเทนเนอร์ไปยังอุปกรณ์ Edge โดยใช้ IoT Edge](../../../../../translated_images/th/container-edge-flow.c246050dd60ceefd.webp)

เมื่อดาวน์โหลดโมเดลแล้ว จะต้องสร้างเป็นคอนเทนเนอร์ จากนั้นส่งไปยังรีจิสทรีคอนเทนเนอร์ ซึ่งเป็นตำแหน่งออนไลน์ที่คุณใช้จัดเก็บคอนเทนเนอร์ได้ จากนั้น IoT Edge จะดาวน์โหลดคอนเทนเนอร์จากรีจิสทรีและส่งไปยังอุปกรณ์ของคุณ

![โลโก้ Azure Container Registry](../../../../../translated_images/th/azure-container-registry-logo.09494206991d4b29.webp)

รีจิสทรีคอนเทนเนอร์ที่คุณจะใช้ในบทเรียนนี้คือ Azure Container Registry ซึ่งไม่ใช่บริการฟรี ดังนั้นเพื่อประหยัดค่าใช้จ่าย อย่าลืม [ล้างข้อมูลโปรเจกต์ของคุณ](../../../clean-up.md) เมื่อทำเสร็จแล้ว

> 💁 คุณสามารถดูค่าใช้จ่ายในการใช้ Azure Container Registry ได้ที่ [หน้าราคา Azure Container Registry](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### งาน - ติดตั้ง Docker

หากต้องการสร้างและปรับใช้ตัวจำแนก คุณอาจต้องติดตั้ง [Docker](https://www.docker.com/).

คุณจะต้องทำขั้นตอนนี้เฉพาะเมื่อวางแผนจะสร้างคอนเทนเนอร์บนอุปกรณ์อื่นที่ไม่ใช่อุปกรณ์ที่ติดตั้ง IoT Edge ไว้เท่านั้น เพราะเมื่อติดตั้ง IoT Edge ระบบจะติดตั้ง Docker ให้คุณด้วย

1. หากคุณกำลังสร้างคอนเทนเนอร์ Docker บนอุปกรณ์อื่นที่ไม่ใช่อุปกรณ์ IoT Edge ให้ทำตามคำแนะนำการติดตั้ง Docker ใน [หน้าติดตั้ง Docker](https://www.docker.com/products/docker-desktop) เพื่อติดตั้ง Docker Desktop หรือ Docker engine ตรวจสอบให้แน่ใจว่า Docker ทำงานอยู่หลังการติดตั้ง

### งาน - สร้างทรัพยากรรีจิสทรีคอนเทนเนอร์

1. เรียกใช้คำสั่งต่อไปนี้จาก Terminal หรือพร้อมท์คำสั่งเพื่อสร้างทรัพยากร Azure Container Registry:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    แทนที่ `<Container registry name>` ด้วยชื่อเฉพาะสำหรับรีจิสทรีคอนเทนเนอร์ของคุณ โดยใช้ตัวอักษรและตัวเลขเท่านั้น ตั้งชื่อตาม `fruitqualitydetector`ชื่อนี้จะกลายเป็นส่วนหนึ่งของ URL ที่ใช้เข้าถึงรีจิสทรีคอนเทนเนอร์ จึงต้องไม่ซ้ำกับชื่ออื่นทั่วโลก

1. ลงชื่อเข้าใช้ Azure Container Registry ด้วยคำสั่งต่อไปนี้:

    ```sh
    az acr login --name <Container registry name>
    ```

    แทนที่ `<Container registry name>` ด้วยชื่อที่คุณใช้สำหรับรีจิสทรีคอนเทนเนอร์

1. ตั้งค่ารีจิสทรีคอนเทนเนอร์เป็นโหมดผู้ดูแลระบบ เพื่อให้คุณสร้างรหัสผ่านได้ด้วยคำสั่งต่อไปนี้:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    แทนที่ `<Container registry name>` ด้วยชื่อที่คุณใช้สำหรับรีจิสทรีคอนเทนเนอร์

1. สร้างรหัสผ่านสำหรับรีจิสทรีคอนเทนเนอร์ด้วยคำสั่งต่อไปนี้:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    แทนที่ `<Container registry name>` ด้วยชื่อที่คุณใช้สำหรับรีจิสทรีคอนเทนเนอร์

    Take a copy of the value of `PASSWORD`, as you will need this later.

### งาน - สร้างคอนเทนเนอร์

ไฟล์ที่คุณดาวน์โหลดจาก Custom Vision คือ DockerFile ซึ่งมีคำแนะนำสำหรับการสร้างคอนเทนเนอร์ พร้อมกับโค้ดแอปพลิเคชันที่จะทำงานภายในคอนเทนเนอร์เพื่อโฮสต์โมเดล Custom Vision ของคุณ รวมถึง REST API สำหรับเรียกใช้โมเดล คุณสามารถใช้ Docker สร้างคอนเทนเนอร์ที่ติดแท็กจาก DockerFile แล้วส่งไปยังรีจิสทรีคอนเทนเนอร์ของคุณได้

> 🎓 คอนเทนเนอร์จะมีแท็กที่กำหนดชื่อและเวอร์ชันให้กับคอนเทนเนอร์ เมื่อจำเป็นต้องอัปเดตคอนเทนเนอร์ คุณสามารถสร้างคอนเทนเนอร์ด้วยแท็กเดิมแต่ใช้เวอร์ชันใหม่กว่าได้

1. เปิด Terminal หรือพร้อมท์คำสั่ง แล้วไปยังโมเดลที่แตกไฟล์ไว้ซึ่งคุณดาวน์โหลดจาก Custom Vision

1. เรียกใช้คำสั่งต่อไปนี้เพื่อสร้างและติดแท็กอิมเมจ:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    แทนที่ `<platform>` ด้วยแพลตฟอร์มที่จะใช้เรียกใช้คอนเทนเนอร์นี้ หากคุณใช้งาน IoT Edge บน Raspberry Pi ให้ตั้งค่านี้เป็น `linux/armhf`มิฉะนั้น ให้ตั้งค่านี้เป็น `linux/amd64`.

    > 💁 If you are running this command from the device you are running IoT Edge from, such as running this from your Raspberry Pi, you can omit the `--platform <platform>` part as it defaults to the current platform.

    Replace `<Container registry name>` with the name you used for your container registry.

    > 💁 If you are running on Linux or Raspberry Pi OS you nay need to use `sudo` to run this command.

    Docker will build the image, configuring all the software needed. The image will then be tagged as `classifier:v1`.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker build --platform linux/amd64 -t  fruitqualitydetectorjimb.azurecr.io/classifier:v1 .
    [+] Building 102.4s (11/11) FINISHED
     => [internal] load build definition from Dockerfile
     => => transferring dockerfile: 131B
     => [internal] load .dockerignore
     => => transferring context: 2B
     => [internal] load metadata for docker.io/library/python:3.7-slim
     => [internal] load build context
     => => transferring context: 905B
     => [1/6] FROM docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => resolve docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda 27.15MB / 27.15MB
     => => sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9 2.77MB / 2.77MB
     => => sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8 10.06MB / 10.06MB
     => => sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6 1.86kB / 1.86kB
     => => sha256:44073386687709c437586676b572ff45128ff1f1570153c2f727140d4a9accad 1.37kB / 1.37kB
     => => sha256:3d94f0f2ca798607808b771a7766f47ae62a26f820e871dd488baeccc69838d1 8.31kB / 8.31kB
     => => sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41 233B / 233B
     => => sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f 2.64MB / 2.64MB
     => => extracting sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda
     => => extracting sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9
     => => extracting sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8
     => => extracting sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41
     => => extracting sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f
     => [2/6] RUN pip install -U pip
     => [3/6] RUN pip install --no-cache-dir numpy~=1.17.5 tensorflow~=2.0.2 flask~=1.1.2 pillow~=7.2.0
     => [4/6] RUN pip install --no-cache-dir mscviplib==2.200731.16
     => [5/6] COPY app /app
     => [6/6] WORKDIR /app
     => exporting to image
     => => exporting layers
     => => writing image sha256:1846b6f134431f78507ba7c079358ed66d944c0e185ab53428276bd822400386
     => => naming to fruitqualitydetectorjimb.azurecr.io/classifier:v1
    ```

### งาน - ส่งคอนเทนเนอร์ไปยังรีจิสทรีคอนเทนเนอร์

1. ใช้คำสั่งต่อไปนี้เพื่อส่งคอนเทนเนอร์ไปยังรีจิสทรีคอนเทนเนอร์ของคุณ:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    แทนที่ `<Container registry name>` ด้วยชื่อที่คุณใช้สำหรับรีจิสทรีคอนเทนเนอร์

    > 💁 If you are running Linux you nay need to use `sudo` to run this command.

    The container will be pushed to the container registry.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker push fruitqualitydetectorjimb.azurecr.io/classifier:v1
    The push refers to repository [fruitqualitydetectorjimb.azurecr.io/classifier]
    5f70bf18a086: Pushed 
    8a1ba9294a22: Pushed 
    56cf27184a76: Pushed 
    b32154f3f5dd: Pushed 
    36103e9a3104: Pushed 
    e2abb3cacca0: Pushed 
    4213fd357bbe: Pushed 
    7ea163ba4dce: Pushed 
    537313a13d90: Pushed 
    764055ebc9a7: Pushed 
    v1: digest: sha256:ea7894652e610de83a5a9e429618e763b8904284253f4fa0c9f65f0df3a5ded8 size: 2423
    ```

1. หากต้องการตรวจสอบการส่ง คุณสามารถแสดงรายการคอนเทนเนอร์ในรีจิสทรีด้วยคำสั่งต่อไปนี้:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    แทนที่ `<Container registry name>` ด้วยชื่อที่คุณใช้สำหรับรีจิสทรีคอนเทนเนอร์

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    คุณจะเห็นตัวจำแนกของคุณอยู่ในผลลัพธ์

## ปรับใช้คอนเทนเนอร์

ตอนนี้คุณสามารถปรับใช้คอนเทนเนอร์กับอุปกรณ์ IoT Edge ได้แล้ว ในการปรับใช้ คุณต้องกำหนด deployment manifest ซึ่งเป็นเอกสาร JSON ที่แสดงรายการโมดูลที่จะปรับใช้กับอุปกรณ์ Edge

### งาน - สร้าง deployment manifest

1. สร้างไฟล์ใหม่ชื่อ `deployment.json` ไว้ที่ใดก็ได้ในคอมพิวเตอร์ของคุณ

1. เพิ่มเนื้อหาต่อไปนี้ลงในไฟล์นี้:

    ```json
    {
        "content": {
            "modulesContent": {
                "$edgeAgent": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "runtime": {
                            "type": "docker",
                            "settings": {
                                "minDockerVersion": "v1.25",
                                "loggingOptions": "",
                                "registryCredentials": {
                                    "ClassifierRegistry": {
                                        "username": "<Container registry name>",
                                        "password": "<Container registry password>",
                                        "address": "<Container registry name>.azurecr.io"
                                      }
                                }
                            }
                        },
                        "systemModules": {
                            "edgeAgent": {
                                "type": "docker",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-agent:1.1",
                                    "createOptions": "{}"
                                }
                            },
                            "edgeHub": {
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-hub:1.1",
                                    "createOptions": "{\"HostConfig\":{\"PortBindings\":{\"5671/tcp\":[{\"HostPort\":\"5671\"}],\"8883/tcp\":[{\"HostPort\":\"8883\"}],\"443/tcp\":[{\"HostPort\":\"443\"}]}}}"
                                }
                            }
                        },
                        "modules": {
                            "ImageClassifier": {
                                "version": "1.0",
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "<Container registry name>.azurecr.io/classifier:v1",
                                    "createOptions": "{\"ExposedPorts\": {\"80/tcp\": {}},\"HostConfig\": {\"PortBindings\": {\"80/tcp\": [{\"HostPort\": \"80\"}]}}}"
                                }
                            }
                        }
                    }
                },
                "$edgeHub": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "routes": {
                            "upstream": "FROM /messages/* INTO $upstream"
                        },
                        "storeAndForwardConfiguration": {
                            "timeToLiveSecs": 7200
                        }
                    }
                }
            }
        }
    }
    ```

    > 💁 คุณสามารถค้นหาไฟล์นี้ได้ในโฟลเดอร์ [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) โฟลเดอร์

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. จากโฟลเดอร์ที่มี deployment manifest ให้เรียกใช้คำสั่งต่อไปนี้:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    แทนที่ `<hub_name>` ด้วยชื่อ IoT Hub ของคุณ

    The image classifier module will be deployed to your edge device.

### งาน - ตรวจสอบว่าตัวจำแนกทำงานอยู่

1. เชื่อมต่อกับอุปกรณ์ IoT Edge:

    * หากคุณใช้ Raspberry Pi เพื่อเรียกใช้ IoT Edge ให้เชื่อมต่อโดยใช้ ssh จาก Terminal หรือผ่านเซสชัน SSH ระยะไกลใน VS Code
    * หากคุณเรียกใช้ IoT Edge ในคอนเทนเนอร์ Linux บน Windows ให้ทำตามขั้นตอนใน [คู่มือตรวจสอบว่ากำหนดค่าเรียบร้อยแล้ว](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) เพื่อเชื่อมต่อกับอุปกรณ์ IoT Edge
    * หากคุณเรียกใช้ IoT Edge บนเครื่องเสมือน คุณสามารถ SSH เข้าเครื่องได้โดยใช้ `adminUsername` และ `password` ที่คุณตั้งค่าไว้เมื่อสร้าง VM พร้อมใช้ที่อยู่ IP หรือชื่อ DNS:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        หรือ:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        ป้อนรหัสผ่านเมื่อระบบแจ้ง

1. เมื่อเชื่อมต่อแล้ว ให้เรียกใช้คำสั่งต่อไปนี้เพื่อดูรายการโมดูล IoT Edge:

    ```sh
    iotedge list
    ```

    > 💁 คุณอาจต้องเรียกใช้คำสั่งนี้ด้วย `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. ตรวจสอบบันทึกของโมดูล Image classifier ด้วยคำสั่งต่อไปนี้:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 คุณอาจต้องเรียกใช้คำสั่งนี้ด้วย `sudo`.

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge logs ImageClassifier
    2021-07-05 20:30:15.387144: I tensorflow/core/platform/cpu_feature_guard.cc:142] Your CPU supports instructions that this TensorFlow binary was not compiled to use: AVX2 FMA
    2021-07-05 20:30:15.392185: I tensorflow/core/platform/profile_utils/cpu_utils.cc:94] CPU Frequency: 2394450000 Hz
    2021-07-05 20:30:15.392712: I tensorflow/compiler/xla/service/service.cc:168] XLA service 0x55ed9ac83470 executing computations on platform Host. Devices:
    2021-07-05 20:30:15.392806: I tensorflow/compiler/xla/service/service.cc:175]   StreamExecutor device (0): Host, Default Version
    Loading model...Success!
    Loading labels...2 found. Success!
     * Serving Flask app "app" (lazy loading)
     * Environment: production
       WARNING: This is a development server. Do not use it in a production deployment.
       Use a production WSGI server instead.
     * Debug mode: off
     * Running on http://0.0.0.0:80/ (Press CTRL+C to quit)
    ```

### งาน - ทดสอบตัวจำแนกภาพ

1. คุณสามารถใช้ CURL เพื่อทดสอบตัวจำแนกภาพ โดยใช้ที่อยู่ IP หรือชื่อโฮสต์ของคอมพิวเตอร์ที่เรียกใช้เอเจนต์ IoT Edge ค้นหาที่อยู่ IP ดังนี้:

    * หากคุณใช้งานอยู่บนเครื่องเดียวกับที่เรียกใช้ IoT Edge คุณสามารถใช้ `localhost` เป็นชื่อโฮสต์ได้
    * หากคุณใช้ VM คุณสามารถใช้ที่อยู่ IP หรือชื่อ DNS ของ VM ก็ได้
    * มิฉะนั้น คุณสามารถค้นหาที่อยู่ IP ของเครื่องที่เรียกใช้ IoT Edge ได้ดังนี้:
      * บน Windows 10 ให้ทำตาม [คู่มือค้นหาที่อยู่ IP ของคุณ](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * บน macOS ให้ทำตาม [คู่มือวิธีค้นหาที่อยู่ IP บน Mac](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * บน Linux ให้ทำตามหัวข้อการค้นหาที่อยู่ IP ส่วนตัวใน [คู่มือวิธีค้นหาที่อยู่ IP ใน Linux](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. คุณสามารถทดสอบคอนเทนเนอร์ด้วยไฟล์ในเครื่อง โดยเรียกใช้คำสั่ง curl ต่อไปนี้:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    แทนที่ `<IP address or name>` ด้วยที่อยู่ IP หรือชื่อโฮสต์ของคอมพิวเตอร์ที่เรียกใช้ IoT Edge แทนที่ `<file_Name>` ด้วยชื่อไฟล์ที่จะทดสอบ

    You will see the prediction results in the output:

    ```output
    {
        "created": "2021-07-05T21:44:39.573181",
        "id": "",
        "iteration": "",
        "predictions": [
            {
                "boundingBox": null,
                "probability": 0.9995615482330322,
                "tagId": "",
                "tagName": "ripe"
            },
            {
                "boundingBox": null,
                "probability": 0.0004384400090202689,
                "tagId": "",
                "tagName": "unripe"
            }
        ],
        "project": ""
    }
    ```

    > 💁 คุณไม่จำเป็นต้องระบุคีย์การคาดการณ์ที่นี่ เนื่องจากไม่ได้ใช้ทรัพยากร Azure แต่จะกำหนดค่าความปลอดภัยบนเครือข่ายภายในตามความต้องการด้านความปลอดภัย แทนที่จะพึ่งพาปลายทางสาธารณะและ API key

## ใช้อุปกรณ์ IoT Edge ของคุณ

เมื่อปรับใช้ Image Classifier กับอุปกรณ์ IoT Edge แล้ว คุณก็สามารถใช้งานจากอุปกรณ์ IoT ของคุณได้

### งาน - ใช้อุปกรณ์ IoT Edge ของคุณ

ทำตามคู่มือที่เกี่ยวข้องเพื่อจำแนกภาพโดยใช้ตัวจำแนก IoT Edge:

* [Arduino - Wio Terminal](wio-terminal.md)
* [คอมพิวเตอร์บอร์ดเดี่ยว - Raspberry Pi/อุปกรณ์ IoT เสมือน](single-board-computer.md)

### การฝึกโมเดลใหม่

ข้อเสียอย่างหนึ่งของการเรียกใช้ตัวจำแนกภาพบน IoT Edge คือไม่ได้เชื่อมต่อกับโปรเจกต์ Custom Vision ของคุณ หากคุณดูที่แท็บ **การคาดการณ์** ใน Custom Vision คุณจะไม่เห็นภาพที่จำแนกด้วยตัวจำแนกที่ทำงานบน Edge

นี่เป็นพฤติกรรมที่คาดไว้ ภาพจะไม่ถูกส่งไปยังคลาวด์เพื่อจำแนก จึงไม่ปรากฏให้ใช้งานบนคลาวด์ ข้อดีอย่างหนึ่งของการใช้ IoT Edge คือความเป็นส่วนตัว เพราะช่วยให้มั่นใจได้ว่าภาพจะไม่ออกจากเครือข่ายของคุณ อีกข้อดีคือสามารถทำงานแบบออฟไลน์ได้ จึงไม่ต้องอัปโหลดภาพเมื่ออุปกรณ์ไม่มีการเชื่อมต่ออินเทอร์เน็ต ส่วนข้อเสียคือการปรับปรุงโมเดล คุณจะต้องนำวิธีอื่นมาใช้จัดเก็บภาพ ซึ่งสามารถนำมาจำแนกใหม่ด้วยตนเองเพื่อปรับปรุงและฝึกตัวจำแนกภาพอีกครั้งได้

✅ ลองคิดหาวิธีอัปโหลดภาพเพื่อฝึกตัวจำแนกใหม่

---

## 🚀 โจทย์ท้าทาย

การเรียกใช้โมเดล AI บนอุปกรณ์ Edge อาจเร็วกว่าบนคลาวด์ เพราะระยะทางที่ข้อมูลต้องเดินทางผ่านเครือข่ายสั้นกว่า แต่อาจช้ากว่าได้เช่นกัน เนื่องจากฮาร์ดแวร์ที่ใช้เรียกใช้โมเดลอาจไม่มีประสิทธิภาพเท่ากับคลาวด์

จับเวลาและเปรียบเทียบว่าการเรียกใช้อุปกรณ์ Edge ของคุณเร็วกว่าหรือช้ากว่าการเรียกใช้คลาวด์หรือไม่ ลองคิดถึงเหตุผลที่ทำให้เกิดความแตกต่างหรือไม่แตกต่าง และค้นคว้าวิธีเรียกใช้โมเดล AI บน Edge ให้เร็วขึ้นโดยใช้ฮาร์ดแวร์เฉพาะทาง

## แบบทดสอบหลังเรียน

[แบบทดสอบหลังเรียน](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## ทบทวนและศึกษาด้วยตนเอง

* อ่านเพิ่มเติมเกี่ยวกับคอนเทนเนอร์ได้ที่ [หน้าว่าด้วยการจำลองเสมือนระดับระบบปฏิบัติการบน Wikipedia](https://wikipedia.org/wiki/OS-level_virtualization)
* อ่านเพิ่มเติมเกี่ยวกับ Edge computing โดยเน้นว่า 5G ช่วยขยายการประมวลผลแบบ Edge ได้อย่างไร ใน [บทความ Edge computing คืออะไร และเหตุใดจึงสำคัญ บน NetworkWorld](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* เรียนรู้เพิ่มเติมเกี่ยวกับการเรียกใช้บริการ AI ใน IoT Edge โดยรับชม [ตอนเรียนรู้วิธีใช้ Azure IoT Edge กับบริการ AI ที่สร้างไว้ล่วงหน้าบน Edge เพื่อทำการตรวจจับภาษา ใน Learn Live ทาง Microsoft Channel9](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## งานที่มอบหมาย

[เรียกใช้บริการอื่น ๆ บน Edge](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->