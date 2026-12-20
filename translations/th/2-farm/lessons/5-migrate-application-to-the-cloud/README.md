# ย้ายตรรกะของแอปพลิเคชันของคุณไปยังคลาวด์

![ภาพสเก็ตโน้ตสรุปบทเรียนนี้](../../../../../translated_images/th/lesson-9.dfe99c8e891f48e1.webp)

> ภาพสเก็ตโน้ตโดย [Nitya Narasimhan](https://github.com/nitya)คลิกที่ภาพเพื่อดูเวอร์ชันขนาดใหญ่


บทเรียนนี้สอนเป็นส่วนหนึ่งของ [ชุดโครงการ IoT for Beginners Project 2 - Digital Agriculture](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) จาก [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![ควบคุมอุปกรณ์ IoT ของคุณด้วยโค้ดแบบไร้เซิร์ฟเวอร์](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## แบบทดสอบก่อนเรียน

[แบบทดสอบก่อนเรียน](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## บทนำ

ในบทเรียนก่อนหน้า คุณได้เรียนรู้วิธีเชื่อมต่อระบบตรวจสอบความชื้นในดินของต้นไม้และการควบคุมรีเลย์เข้ากับบริการ IoT บนคลาวด์แล้ว ขั้นตอนต่อไปคือย้ายโค้ดฝั่งเซิร์ฟเวอร์ที่ควบคุมเวลาในการทำงานของรีเลย์ไปยังคลาวด์ ในบทเรียนนี้ คุณจะได้เรียนรู้วิธีทำสิ่งนี้โดยใช้ฟังก์ชันแบบไร้เซิร์ฟเวอร์

ในบทเรียนนี้ เราจะกล่าวถึง:

* [ระบบไร้เซิร์ฟเวอร์คืออะไร](#what-is-serverless)
* [สร้างแอปพลิเคชันแบบไร้เซิร์ฟเวอร์](#create-a-serverless-application)
* [สร้างทริกเกอร์เหตุการณ์จาก IoT Hub](#create-an-iot-hub-event-trigger)
* [ส่งคำขอเมธอดโดยตรงจากโค้ดแบบไร้เซิร์ฟเวอร์](#send-direct-method-requests-from-serverless-code)
* [ปรับใช้โค้ดแบบไร้เซิร์ฟเวอร์ของคุณไปยังคลาวด์](#deploy-your-serverless-code-to-the-cloud)

## ระบบไร้เซิร์ฟเวอร์คืออะไร

ระบบไร้เซิร์ฟเวอร์ หรือการประมวลผลแบบไร้เซิร์ฟเวอร์ คือการสร้างโค้ดส่วนเล็ก ๆ ที่ทำงานบนคลาวด์เพื่อตอบสนองต่อเหตุการณ์ประเภทต่าง ๆ เมื่อเกิดเหตุการณ์ขึ้น โค้ดของคุณจะทำงานและได้รับข้อมูลเกี่ยวกับเหตุการณ์นั้น เหตุการณ์เหล่านี้อาจเกิดจากสิ่งต่าง ๆ มากมาย เช่น คำขอเว็บ ข้อความที่ใส่ไว้ในคิว การเปลี่ยนแปลงข้อมูลในฐานข้อมูล หรือข้อความที่อุปกรณ์ IoT ส่งไปยังบริการ IoT

![เหตุการณ์ที่ส่งจากบริการ IoT ไปยังบริการแบบไร้เซิร์ฟเวอร์ โดยมีฟังก์ชันหลายตัวทำงานประมวลผลพร้อมกันทั้งหมด](../../../../../translated_images/th/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 หากคุณเคยใช้ทริกเกอร์ฐานข้อมูลมาก่อน ลองนึกภาพว่านี่เป็นสิ่งเดียวกัน นั่นคือโค้ดที่ถูกเรียกใช้โดยเหตุการณ์ เช่น การแทรกแถวข้อมูล

![เมื่อมีการส่งเหตุการณ์จำนวนมากพร้อมกัน บริการแบบไร้เซิร์ฟเวอร์จะขยายขนาดเพื่อประมวลผลทั้งหมดพร้อมกัน](../../../../../translated_images/th/serverless-scaling.f8c769adf0413fd1.webp)

โค้ดของคุณจะทำงานเฉพาะเมื่อเกิดเหตุการณ์ขึ้นเท่านั้น ในช่วงเวลาอื่นจะไม่มีสิ่งใดทำให้โค้ดทำงานอยู่ เมื่อเกิดเหตุการณ์ โค้ดของคุณจะถูกโหลดและทำงาน ระบบไร้เซิร์ฟเวอร์จึงปรับขนาดได้ดีมาก หากเกิดเหตุการณ์จำนวนมากพร้อมกัน ผู้ให้บริการคลาวด์สามารถเรียกใช้ฟังก์ชันของคุณพร้อมกันได้มากเท่าที่ต้องการ โดยใช้เซิร์ฟเวอร์ใดก็ได้ที่มีอยู่ ข้อเสียคือ หากคุณต้องการแชร์ข้อมูลระหว่างเหตุการณ์ คุณต้องบันทึกข้อมูลไว้ที่ใดที่หนึ่ง เช่น ในฐานข้อมูล แทนที่จะเก็บไว้ในหน่วยความจำ

โค้ดของคุณเขียนเป็นฟังก์ชันที่รับรายละเอียดเกี่ยวกับเหตุการณ์เป็นพารามิเตอร์ คุณสามารถใช้ภาษาโปรแกรมได้หลากหลายเพื่อเขียนฟังก์ชันแบบไร้เซิร์ฟเวอร์เหล่านี้

> 🎓 ระบบไร้เซิร์ฟเวอร์เรียกอีกอย่างว่า Functions as a service (FaaS) เนื่องจากทริกเกอร์เหตุการณ์แต่ละรายการถูกนำไปใช้เป็นฟังก์ชันในโค้ด

แม้จะมีชื่อนี้ แต่ระบบไร้เซิร์ฟเวอร์ก็ใช้เซิร์ฟเวอร์จริง ๆ ที่เรียกเช่นนี้เพราะในฐานะนักพัฒนา คุณไม่จำเป็นต้องกังวลเกี่ยวกับเซิร์ฟเวอร์ที่ใช้เรียกใช้โค้ด สิ่งเดียวที่คุณสนใจคือโค้ดทำงานเพื่อตอบสนองต่อเหตุการณ์ ผู้ให้บริการคลาวด์มี *รันไทม์* ซึ่งจัดการการจัดสรรเซิร์ฟเวอร์ เครือข่าย พื้นที่จัดเก็บข้อมูล CPU หน่วยความจำ และทุกสิ่งที่จำเป็นต่อการเรียกใช้โค้ดของคุณ รูปแบบนี้หมายความว่าคุณไม่ต้องจ่ายค่าบริการตามจำนวนเซิร์ฟเวอร์ เพราะไม่มีเซิร์ฟเวอร์ให้คิดค่าบริการ แต่จะจ่ายตามระยะเวลาที่โค้ดทำงานและปริมาณหน่วยความจำที่ใช้

> 💰 ระบบไร้เซิร์ฟเวอร์เป็นหนึ่งในวิธีเรียกใช้โค้ดบนคลาวด์ที่มีค่าใช้จ่ายต่ำที่สุด ตัวอย่างเช่น ณ เวลาที่เขียน ผู้ให้บริการคลาวด์รายหนึ่งอนุญาตให้ฟังก์ชันแบบไร้เซิร์ฟเวอร์ทั้งหมดของคุณทำงานรวมกันได้ 1,000,000 ครั้งต่อเดือนก่อนเริ่มคิดค่าบริการ และหลังจากนั้นจะคิดค่าบริการเป็นเงินดอลลาร์สหรัฐ$0.20 ต่อการทำงาน 1,000,000 ครั้ง เมื่อโค้ดของคุณไม่ได้ทำงาน คุณก็ไม่ต้องจ่ายเงิน

สำหรับนักพัฒนา IoT รูปแบบไร้เซิร์ฟเวอร์เหมาะอย่างยิ่ง คุณสามารถเขียนฟังก์ชันที่ถูกเรียกใช้เพื่อตอบสนองต่อข้อความที่ส่งมาจากอุปกรณ์ IoT ใด ๆ ที่เชื่อมต่อกับบริการ IoT ซึ่งโฮสต์อยู่บนคลาวด์ของคุณ โค้ดจะจัดการข้อความทั้งหมดที่ส่งมา แต่จะทำงานเฉพาะเมื่อจำเป็นเท่านั้น

✅ ลองย้อนดูโค้ดที่คุณเขียนเป็นโค้ดฝั่งเซิร์ฟเวอร์เพื่อรอรับข้อความผ่าน MQTT โค้ดนี้จะทำงานบนคลาวด์โดยใช้ระบบไร้เซิร์ฟเวอร์ได้อย่างไร คุณคิดว่าจะต้องเปลี่ยนโค้ดอย่างไรเพื่อรองรับการประมวลผลแบบไร้เซิร์ฟเวอร์

> 💁 รูปแบบไร้เซิร์ฟเวอร์กำลังขยายไปยังบริการคลาวด์อื่น ๆ นอกเหนือจากการเรียกใช้โค้ดด้วย ตัวอย่างเช่น มีฐานข้อมูลแบบไร้เซิร์ฟเวอร์ให้บริการบนคลาวด์ โดยใช้รูปแบบราคาที่คิดค่าบริการตามจำนวนคำขอที่ส่งไปยังฐานข้อมูล เช่น การค้นหาหรือการแทรกข้อมูล ซึ่งโดยทั่วไปจะคิดราคาตามปริมาณงานที่ใช้ในการให้บริการคำขอนั้น ตัวอย่างเช่น การเลือกข้อมูลหนึ่งแถวด้วยคีย์หลักจะมีค่าใช้จ่ายน้อยกว่าการดำเนินการซับซ้อนที่รวมหลายตารางและส่งคืนข้อมูลหลายพันแถว

## สร้างแอปพลิเคชันแบบไร้เซิร์ฟเวอร์

บริการประมวลผลแบบไร้เซิร์ฟเวอร์ของ Microsoft เรียกว่า Azure Functions

![โลโก้ Azure Functions](../../../../../translated_images/th/azure-functions-logo.1cfc8e3204c9c44a.webp)

วิดีโอสั้นด้านล่างสรุปภาพรวมของ Azure Functions

[![วิดีโอภาพรวม Azure Functions](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 คลิกภาพด้านบนเพื่อดูวิดีโอ

✅ ใช้เวลาสักครู่ค้นคว้าและอ่านภาพรวมของ Azure Functions ใน [เอกสารประกอบ Microsoft Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

หากต้องการเขียน Azure Functions ให้เริ่มจากสร้างแอป Azure Functions ด้วยภาษาที่คุณเลือก โดยค่าเริ่มต้น Azure Functions รองรับ Python, JavaScript, TypeScript, C#, F#, Java และ Powershell ในบทเรียนนี้ คุณจะได้เรียนรู้วิธีเขียนแอป Azure Functions ด้วย Python

> 💁 Azure Functions ยังรองรับตัวจัดการแบบกำหนดเองด้วย คุณจึงสามารถเขียนฟังก์ชันด้วยภาษาใดก็ได้ที่รองรับคำขอ HTTP รวมถึงภาษาเก่าอย่าง COBOL

แอป Functions ประกอบด้วย *ทริกเกอร์* อย่างน้อยหนึ่งรายการ ซึ่งเป็นฟังก์ชันที่ตอบสนองต่อเหตุการณ์ คุณสามารถมีทริกเกอร์หลายรายการภายในแอป Functions เดียวกัน โดยใช้การกำหนดค่าร่วมกัน ตัวอย่างเช่น ในไฟล์การกำหนดค่าสำหรับแอป Functions คุณสามารถใส่รายละเอียดการเชื่อมต่อของ IoT Hub และฟังก์ชันทั้งหมดในแอปก็สามารถใช้ข้อมูลนี้เพื่อเชื่อมต่อและรอรับเหตุการณ์ได้

### งาน - ติดตั้งเครื่องมือ Azure Functions

> ณ เวลาที่เขียน เครื่องมือโค้ด Azure Functions ยังทำงานกับโปรเจกต์ Python บน Apple Silicon ได้ไม่สมบูรณ์ คุณจะต้องใช้ Mac ที่ใช้ Intel, พีซี Windows หรือพีซี Linux แทน

ข้อดีอย่างหนึ่งของ Azure Functions คือคุณสามารถเรียกใช้ในเครื่องได้ รันไทม์เดียวกับที่ใช้บนคลาวด์สามารถทำงานบนคอมพิวเตอร์ของคุณได้ ทำให้คุณเขียนโค้ดที่ตอบสนองต่อข้อความ IoT และเรียกใช้ในเครื่องได้ คุณยังสามารถดีบักโค้ดขณะที่มีการจัดการเหตุการณ์ได้ด้วย เมื่อพอใจกับโค้ดแล้ว ก็สามารถปรับใช้ไปยังคลาวด์ได้

เครื่องมือ Azure Functions มีให้ใช้งานในรูปแบบ CLI ซึ่งเรียกว่า Azure Functions Core Tools

1. ติดตั้งเครื่องมือ Azure Functions Core Tools โดยทำตามคำแนะนำใน [เอกสารประกอบ Azure Functions Core Tools](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. ติดตั้งส่วนขยาย Azure Functions สำหรับ VS Code ส่วนขยายนี้รองรับการสร้าง ดีบัก และปรับใช้ Azure Functions ดู [เอกสารประกอบส่วนขยาย Azure Functions](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) สำหรับคำแนะนำในการติดตั้งส่วนขยายนี้ใน VS Code

เมื่อคุณปรับใช้แอป Azure Functions ไปยังคลาวด์ แอปจะต้องใช้พื้นที่จัดเก็บข้อมูลบนคลาวด์เล็กน้อยเพื่อเก็บสิ่งต่าง ๆ เช่น ไฟล์แอปพลิเคชันและไฟล์บันทึก เมื่อเรียกใช้แอป Functions ในเครื่อง คุณยังคงต้องเชื่อมต่อกับพื้นที่จัดเก็บข้อมูลบนคลาวด์ แต่แทนที่จะใช้พื้นที่จัดเก็บข้อมูลบนคลาวด์จริง คุณสามารถใช้ตัวจำลองพื้นที่จัดเก็บข้อมูลที่เรียกว่า [Azurite](https://github.com/Azure/Azurite)ซึ่งทำงานในเครื่องแต่ทำหน้าที่เหมือนพื้นที่จัดเก็บข้อมูลบนคลาวด์

> 🎓 ใน Azure พื้นที่จัดเก็บข้อมูลที่ Azure Functions ใช้คือ Azure Storage Account บัญชีเหล่านี้สามารถจัดเก็บไฟล์ บล็อบ ข้อมูลในตาราง หรือข้อมูลในคิวได้ คุณสามารถใช้บัญชีพื้นที่จัดเก็บข้อมูลเดียวร่วมกันระหว่างหลายแอปได้ เช่น แอป Functions และเว็บแอป

1. Azurite เป็นแอป Node.js ดังนั้นคุณจะต้องติดตั้ง Node.js คุณดูคำแนะนำในการดาวน์โหลดและติดตั้งได้ที่ [เว็บไซต์ Node.js](https://nodejs.org/)หากคุณใช้ Mac คุณยังสามารถติดตั้งจาก [Homebrew](https://formulae.brew.sh/formula/node).

1. ติดตั้ง Azurite โดยใช้คำสั่งต่อไปนี้ (`npm` เป็นเครื่องมือที่ติดตั้งพร้อมกับ Node.js):

    ```sh
    npm install -g azurite
    ```

1. สร้างโฟลเดอร์ชื่อ `azurite` เพื่อให้ Azurite ใช้จัดเก็บข้อมูล:

    ```sh
    mkdir azurite
    ```

1. เรียกใช้ Azurite โดยระบุโฟลเดอร์ใหม่นี้:

    ```sh
    azurite --location azurite
    ```

    ตัวจำลองพื้นที่จัดเก็บข้อมูล Azurite จะเริ่มทำงานและพร้อมให้รันไทม์ Functions ในเครื่องเชื่อมต่อ

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### งาน - สร้างโปรเจกต์ Azure Functions

คุณสามารถใช้ Azure Functions CLI เพื่อสร้างแอป Functions ใหม่ได้

1. สร้างโฟลเดอร์สำหรับแอป Functions ของคุณและเข้าไปยังโฟลเดอร์นั้น ตั้งชื่อว่า `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. สร้างสภาพแวดล้อมเสมือน Python ภายในโฟลเดอร์นี้:

    ```sh
    python3 -m venv .venv
    ```

1. เปิดใช้งานสภาพแวดล้อมเสมือน:

    * บน Windows:
        * หากใช้ Command Prompt หรือ Command Prompt ผ่าน Windows Terminal ให้เรียกใช้:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * หากใช้ PowerShell ให้เรียกใช้:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * บน macOS หรือ Linux ให้เรียกใช้:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 ควรเรียกใช้คำสั่งเหล่านี้จากตำแหน่งเดียวกับที่คุณใช้เรียกคำสั่งเพื่อสร้างสภาพแวดล้อมเสมือน คุณไม่จำเป็นต้องเข้าไปในโฟลเดอร์ `.venv` คุณควรเรียกใช้คำสั่ง activate รวมถึงคำสั่งติดตั้งแพ็กเกจหรือเรียกใช้โค้ดจากโฟลเดอร์ที่คุณอยู่ตอนสร้างสภาพแวดล้อมเสมือนเสมอ

1. เรียกใช้คำสั่งต่อไปนี้เพื่อสร้างแอป Functions ในโฟลเดอร์นี้:

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    คำสั่งนี้จะสร้างไฟล์สามไฟล์ภายในโฟลเดอร์ปัจจุบัน:

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. ไฟล์ `local.settings.json` มีการตั้งค่าสำหรับบัญชีพื้นที่จัดเก็บข้อมูลที่แอป Functions จะใช้ โดยค่าเริ่มต้นการตั้งค่านี้จะว่างเปล่า จึงต้องกำหนดค่า หากต้องการเชื่อมต่อกับตัวจำลองพื้นที่จัดเก็บข้อมูล Azurite ในเครื่อง ให้ตั้งค่านี้เป็นค่าต่อไปนี้:

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. ติดตั้งแพ็กเกจ Pip ที่จำเป็นโดยใช้ไฟล์ requirements:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 ต้องระบุแพ็กเกจ Pip ที่จำเป็นไว้ในไฟล์นี้ เพื่อให้เมื่อปรับใช้แอป Functions ไปยังคลาวด์ รันไทม์สามารถตรวจสอบและติดตั้งแพ็กเกจที่ถูกต้องได้

1. หากต้องการทดสอบว่าทุกอย่างทำงานได้ถูกต้อง คุณสามารถเริ่มรันไทม์ Functions ได้ เรียกใช้คำสั่งต่อไปนี้:

    ```sh
    func start
    ```

    คุณจะเห็นว่ารันไทม์เริ่มทำงานและแจ้งว่าไม่พบฟังก์ชันงานใด ๆ (ทริกเกอร์).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ หากมีการแจ้งเตือนจากไฟร์วอลล์ ให้สิทธิ์เข้าถึง เนื่องจาก `func` แอปพลิเคชันจำเป็นต้องอ่านและเขียนข้อมูลในเครือข่ายของคุณได้

    > ⚠️ If you are using macOS, there may be warnings in the output:
    >
    > ```output
    > (.venv) ➜  soil-moisture-trigger func start
    > Found Python version 3.9.1 (python3).
    >
    > Azure Functions Core Tools
    > Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    > Function Runtime Version: 3.0.15417.0
    >
    > [2021-06-16T08:18:28.315Z] Cannot create directory for shared memory usage: /dev/shm/AzureFunctions
    > [2021-06-16T08:18:28.316Z] System.IO.FileSystem: Access to the path '/dev/shm/AzureFunctions' is denied. Operation not permitted.
    > [2021-06-16T08:18:30.361Z] No job functions found.
    > ```
    >
    > คุณสามารถละเว้นข้อความเหล่านี้ได้ ตราบใดที่แอป Functions เริ่มทำงานได้อย่างถูกต้องและแสดงรายการฟังก์ชันที่กำลังทำงานอยู่ ตามที่กล่าวไว้ใน [คำถามนี้ใน Microsoft Docs Q&A](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) สามารถละเว้นได้

1. หยุดแอป Functions โดยกด `ctrl+c`.

1. เปิดโฟลเดอร์ปัจจุบันใน VS Code โดยเปิด VS Code แล้วเปิดโฟลเดอร์นี้ หรือเรียกใช้คำสั่งต่อไปนี้:

    ```sh
    code .
    ```

    VS Code จะตรวจพบโปรเจกต์ Functions ของคุณและแสดงการแจ้งเตือนว่า:

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![การแจ้งเตือน](../../../../../translated_images/th/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. ตรวจสอบให้แน่ใจว่าสภาพแวดล้อมเสมือน Python กำลังทำงานอยู่ในเทอร์มินัลของ VS Code หากจำเป็น ให้หยุดการทำงานแล้วเริ่มใหม่

## สร้างทริกเกอร์เหตุการณ์ของ IoT Hub

แอป Functions เป็นโครงร่างของโค้ดแบบไร้เซิร์ฟเวอร์ของคุณ หากต้องการตอบสนองต่อเหตุการณ์ของ IoT Hub คุณสามารถเพิ่มทริกเกอร์ IoT Hub ลงในแอปนี้ได้ ทริกเกอร์นี้ต้องเชื่อมต่อกับสตรีมข้อความที่ส่งไปยัง IoT Hub และตอบสนองต่อข้อความเหล่านั้น หากต้องการรับสตรีมข้อความนี้ ทริกเกอร์ของคุณต้องเชื่อมต่อกับ *ปลายทางที่เข้ากันได้กับ Event Hubs*.

IoT Hub สร้างขึ้นบนบริการ Azure อีกบริการหนึ่งที่เรียกว่า Azure Event Hubs โดย Event Hubs เป็นบริการที่ช่วยให้คุณส่งและรับข้อความได้ ส่วน IoT Hub ขยายบริการนี้เพื่อเพิ่มคุณลักษณะสำหรับอุปกรณ์ IoT วิธีเชื่อมต่อเพื่ออ่านข้อความจาก IoT Hub เหมือนกับวิธีที่ใช้เมื่อทำงานกับ Event Hubs

✅ ค้นคว้าเพิ่มเติม: อ่านภาพรวมของ Event Hubs ใน [เอกสารประกอบ Azure Event Hubs](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn)คุณลักษณะพื้นฐานของบริการนี้แตกต่างจาก IoT Hub อย่างไร

อุปกรณ์ IoT ต้องใช้คีย์ลับเพื่อเชื่อมต่อกับ IoT Hub ซึ่งช่วยให้มั่นใจได้ว่าจะมีเพียงอุปกรณ์ที่ได้รับอนุญาตเท่านั้นที่เชื่อมต่อได้ เช่นเดียวกัน เมื่อต้องการเชื่อมต่อเพื่ออ่านข้อความ โค้ดของคุณจะต้องใช้สตริงการเชื่อมต่อที่มีคีย์ลับและรายละเอียดของ IoT Hub

> 💁 สตริงการเชื่อมต่อเริ่มต้นที่คุณได้รับมีสิทธิ์ **iothubowner** ซึ่งทำให้โค้ดใดๆ ที่ใช้สตริงนี้มีสิทธิ์เต็มรูปแบบใน IoT Hub ตามหลักการแล้ว คุณควรเชื่อมต่อโดยใช้สิทธิ์ระดับต่ำที่สุดเท่าที่จำเป็น เรื่องนี้จะกล่าวถึงในบทเรียนถัดไป

เมื่อทริกเกอร์เชื่อมต่อแล้ว โค้ดภายในฟังก์ชันจะถูกเรียกใช้สำหรับทุกข้อความที่ส่งไปยัง IoT Hub ไม่ว่าอุปกรณ์ใดจะเป็นผู้ส่ง ทริกเกอร์จะได้รับข้อความเป็นพารามิเตอร์

### งาน - รับสตริงการเชื่อมต่อของปลายทางที่เข้ากันได้กับ Event Hubs

1. เรียกใช้คำสั่งต่อไปนี้จากเทอร์มินัล VS Code เพื่อรับสตริงการเชื่อมต่อของปลายทาง IoT Hub ที่เข้ากันได้กับ Event Hubs:

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    แทนที่ `<hub_name>` ด้วยชื่อที่คุณใช้กับ IoT Hub

1. ใน VS Code ให้เปิดไฟล์ `local.settings.json` เพิ่มค่าต่อไปนี้ภายในส่วน `Values` :

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    แทนที่ `<connection string>` ด้วยค่าจากขั้นตอนก่อนหน้า คุณจะต้องเพิ่มเครื่องหมายจุลภาคหลังบรรทัดด้านบนเพื่อให้เป็น JSON ที่ถูกต้อง

### งาน - สร้างทริกเกอร์เหตุการณ์

ตอนนี้คุณพร้อมที่จะสร้างทริกเกอร์เหตุการณ์แล้ว

1. เรียกใช้คำสั่งต่อไปนี้จากเทอร์มินัล VS Code ภายในโฟลเดอร์ `soil-moisture-trigger` :

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    คำสั่งนี้จะสร้าง Function ใหม่ชื่อ `iot-hub-trigger`ทริกเกอร์จะเชื่อมต่อกับปลายทางที่เข้ากันได้กับ Event Hubs บน IoT Hub ดังนั้นคุณจึงใช้ทริกเกอร์ Event Hubs ได้ ไม่มีทริกเกอร์ IoT Hub โดยเฉพาะ

คำสั่งนี้จะสร้างโฟลเดอร์ภายในโฟลเดอร์ `soil-moisture-trigger` ชื่อ `iot-hub-trigger` ซึ่งมีฟังก์ชันนี้อยู่ ภายในโฟลเดอร์นี้จะมีไฟล์ต่อไปนี้:

* `__init__.py` - นี่คือไฟล์โค้ด Python ที่มีทริกเกอร์ โดยใช้รูปแบบการตั้งชื่อไฟล์มาตรฐานของ Python เพื่อเปลี่ยนโฟลเดอร์นี้ให้เป็นโมดูล Python

    ไฟล์นี้จะมีโค้ดต่อไปนี้:

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    ส่วนหลักของทริกเกอร์คือฟังก์ชัน `main` ฟังก์ชันนี้จะถูกเรียกใช้พร้อมกับเหตุการณ์จาก IoT Hub โดยฟังก์ชันนี้มีพารามิเตอร์ชื่อ `event` ซึ่งมี `EventHubEvent`อยู่ ทุกครั้งที่มีการส่งข้อความไปยัง IoT Hub ฟังก์ชันนี้จะถูกเรียกใช้โดยส่งข้อความนั้นมาเป็น `event`พร้อมกับคุณสมบัติที่เหมือนกับคำอธิบายประกอบที่คุณเห็นในบทเรียนที่แล้ว

    The core of this function logs the event.

* `function.json` - ไฟล์นี้มีการกำหนดค่าสำหรับทริกเกอร์ การกำหนดค่าหลักอยู่ในส่วนที่เรียกว่า `bindings`การผูกคือคำที่ใช้เรียกการเชื่อมต่อระหว่าง Azure Functions กับบริการ Azure อื่นๆ ฟังก์ชันนี้มีการผูกขาเข้ากับ Event Hubs ซึ่งเชื่อมต่อกับ Event Hubs และรับข้อมูล

    > 💁 คุณยังสามารถใช้การผูกขาออกเพื่อส่งผลลัพธ์จากฟังก์ชันไปยังบริการอื่นได้ด้วย ตัวอย่างเช่น คุณอาจเพิ่มการผูกขาออกไปยังฐานข้อมูล แล้วส่งคืนเหตุการณ์จาก IoT Hub จากฟังก์ชัน จากนั้นเหตุการณ์จะถูกเพิ่มลงในฐานข้อมูลโดยอัตโนมัติ

    ✅ ค้นคว้าเพิ่มเติม: อ่านเรื่องการผูกใน [เอกสารแนวคิดเกี่ยวกับทริกเกอร์และการผูกของ Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    ส่วน `bindings` มีการกำหนดค่าสำหรับการผูก ค่าที่น่าสนใจมีดังนี้:

  * `"type": "eventHubTrigger"` - ระบุให้ฟังก์ชันนี้รับฟังเหตุการณ์จาก Event Hubs
  * `"name": "events"` - นี่คือชื่อพารามิเตอร์ที่ใช้กับเหตุการณ์ของ Event Hubs ซึ่งตรงกับชื่อพารามิเตอร์ในฟังก์ชัน `main` ในโค้ด Python
  * `"direction": "in"` - นี่คือการผูกขาเข้า โดยข้อมูลจาก Event Hubs จะถูกส่งเข้ามาในฟังก์ชัน
  * `"connection": ""` - ใช้กำหนดชื่อการตั้งค่าที่จะอ่านสตริงการเชื่อมต่อจาก เมื่อเรียกใช้ในเครื่อง ค่านี้จะอ่านจากไฟล์ `local.settings.json` ไฟล์

    > 💁 ไม่สามารถจัดเก็บสตริงการเชื่อมต่อไว้ในไฟล์ `function.json` ได้ แต่ต้องอ่านค่าจากการตั้งค่า เพื่อป้องกันไม่ให้คุณเปิดเผยสตริงการเชื่อมต่อโดยไม่ตั้งใจ

1. เนื่องจาก [มีข้อบกพร่องในเทมเพลต Azure Functions](https://github.com/Azure/azure-functions-templates/issues/1250)ค่า `function.json` จึงไม่ถูกต้องสำหรับฟิลด์ `cardinality` ให้อัปเดตฟิลด์นี้จากค่า `many` เป็นค่า `one`:

    ```json
    "cardinality": "one",
    ```

1. อัปเดตค่าของ `"connection"` ในไฟล์ `function.json` ให้ชี้ไปยังค่าใหม่ที่คุณเพิ่มไว้ในไฟล์ `local.settings.json` :

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 โปรดจำไว้ว่า ค่านี้ต้องชี้ไปยังการตั้งค่า ไม่ใช่มีสตริงการเชื่อมต่อจริงอยู่ด้วย

1. สตริงการเชื่อมต่อมีค่า `eventHubName` ดังนั้นค่าของส่วนนี้ในไฟล์ `function.json` จึงต้องถูกล้าง ให้อัปเดตค่านี้เป็นสตริงว่าง:

    ```json
    "eventHubName": "",
    ```

### งาน - เรียกใช้ทริกเกอร์เหตุการณ์

1. ตรวจสอบให้แน่ใจว่าคุณไม่ได้เรียกใช้ตัวตรวจสอบเหตุการณ์ IoT Hub อยู่ หากตัวตรวจสอบกำลังทำงานพร้อมกับแอป Functions แอป Functions จะเชื่อมต่อและใช้เหตุการณ์ไม่ได้

    > 💁 แอปหลายแอปสามารถเชื่อมต่อกับปลายทางของ IoT Hub โดยใช้ *กลุ่มผู้ใช้*. เรื่องนี้จะกล่าวถึงในบทเรียนถัดไป

1. หากต้องการเรียกใช้แอป Functions ให้เรียกใช้คำสั่งต่อไปนี้จากเทอร์มินัล VS Code

    ```sh
    func start
    ```

    แอป Functions จะเริ่มทำงานและค้นพบฟังก์ชัน `iot-hub-trigger` จากนั้นจะประมวลผลเหตุการณ์ทั้งหมดที่ส่งไปยัง IoT Hub ในช่วงวันที่ผ่านมา

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    Functions:
    
            iot-hub-trigger: eventHubTrigger
    
    For detailed output, run func with --verbose flag.
    [2021-05-05T02:44:07.517Z] Worker process started and initialized.
    [2021-05-05T02:44:09.202Z] Executing 'Functions.iot-hub-trigger' (Reason='(null)', Id=802803a5-eae9-4401-a1f4-176631456ce4)
    [2021-05-05T02:44:09.205Z] Trigger Details: PartitionId: 0, Offset: 1011240-1011632, EnqueueTimeUtc: 2021-05-04T19:04:04.2030000Z-2021-05-04T19:04:04.3900000Z, SequenceNumber: 2546-2547, Count: 2
    [2021-05-05T02:44:09.352Z] Python EventHub trigger processed an event: {"soil_moisture":628}
    [2021-05-05T02:44:09.354Z] Python EventHub trigger processed an event: {"soil_moisture":624}
    [2021-05-05T02:44:09.395Z] Executed 'Functions.iot-hub-trigger' (Succeeded, Id=802803a5-eae9-4401-a1f4-176631456ce4, Duration=245ms)
    ```

    การเรียกใช้ฟังก์ชันแต่ละครั้งจะถูกล้อมด้วยบล็อก `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` ในเอาต์พุต เพื่อให้คุณเห็นจำนวนข้อความที่ประมวลผลในการเรียกใช้ฟังก์ชันแต่ละครั้ง

1. ตรวจสอบให้แน่ใจว่าอุปกรณ์ IoT ของคุณกำลังทำงานอยู่ คุณจะเห็นข้อความความชื้นในดินใหม่ปรากฏในแอป Functions

1. หยุดแล้วเริ่มแอป Functions ใหม่ คุณจะเห็นว่าแอปจะไม่ประมวลผลข้อความเดิมซ้ำอีก แต่จะประมวลผลเฉพาะข้อความใหม่เท่านั้น

> 💁 VS Code รองรับการดีบัก Functions ด้วย คุณสามารถตั้งค่าเบรกพอยต์ได้โดยคลิกที่ขอบบริเวณต้นบรรทัดของโค้ดแต่ละบรรทัด หรือวางเคอร์เซอร์บนบรรทัดโค้ดแล้วเลือก *Run -> Toggle breakpoint*, หรือกด `F9`คุณสามารถเปิดตัวดีบักเกอร์ได้โดยเลือก *Run -> Start debugging*, กด `F5`หรือเลือกบานหน้าต่าง *Run and debug* แล้วเลือกปุ่ม **Start debugging** การทำเช่นนี้จะช่วยให้คุณเห็นรายละเอียดของเหตุการณ์ที่กำลังประมวลผล

#### การแก้ไขปัญหา

* หากพบข้อผิดพลาดต่อไปนี้:

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    ตรวจสอบว่า Azurite กำลังทำงานอยู่ และคุณได้ตั้งค่า `AzureWebJobsStorage` ในไฟล์ `local.settings.json` เป็น `UseDevelopmentStorage=true`.

* หากพบข้อผิดพลาดต่อไปนี้:

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    ตรวจสอบว่าคุณได้ตั้งค่า `cardinality` ในไฟล์ `function.json` เป็น `one`.

* หากพบข้อผิดพลาดต่อไปนี้:

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    ตรวจสอบว่าคุณได้ตั้งค่า `eventHubName` ในไฟล์ `function.json` เป็นสตริงว่าง

## ส่งคำขอ direct method จากโค้ดแบบไร้เซิร์ฟเวอร์

จนถึงตอนนี้ แอป Functions ของคุณรับฟังข้อความจาก IoT Hub ผ่านปลายทางที่เข้ากันได้กับ Event Hubs ตอนนี้คุณต้องส่งคำสั่งไปยังอุปกรณ์ IoT ซึ่งทำได้โดยใช้การเชื่อมต่ออีกแบบกับ IoT Hub ผ่าน *Registry Manager*. Registry Manager เป็นเครื่องมือที่ช่วยให้คุณดูอุปกรณ์ที่ลงทะเบียนกับ IoT Hub และสื่อสารกับอุปกรณ์เหล่านั้นได้โดยส่งข้อความจากคลาวด์ไปยังอุปกรณ์ ส่งคำขอ direct method หรืออัปเดต device twin นอกจากนี้ คุณยังใช้เครื่องมือนี้ลงทะเบียน อัปเดต หรือลบอุปกรณ์ IoT ออกจาก IoT Hub ได้ด้วย

หากต้องการเชื่อมต่อกับ Registry Manager คุณต้องมีสตริงการเชื่อมต่อ

### งาน - รับสตริงการเชื่อมต่อของ Registry Manager

1. หากต้องการรับสตริงการเชื่อมต่อ ให้เรียกใช้คำสั่งต่อไปนี้:

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    แทนที่ `<hub_name>` ด้วยชื่อที่คุณใช้กับ IoT Hub

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. ใน VS Code ให้เปิดไฟล์ `local.settings.json` เพิ่มค่าต่อไปนี้ภายในส่วน `Values` :

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    แทนที่ `<connection string>` ด้วยค่าจากขั้นตอนก่อนหน้า คุณจะต้องเพิ่มเครื่องหมายจุลภาคหลังบรรทัดด้านบนเพื่อให้เป็น JSON ที่ถูกต้อง

### งาน - ส่งคำขอ direct method ไปยังอุปกรณ์

1. SDK สำหรับ Registry Manager มีให้ใช้งานผ่านแพ็กเกจ Pip เพิ่มบรรทัดต่อไปนี้ลงในไฟล์ `requirements.txt` เพื่อเพิ่มการพึ่งพาแพ็กเกจนี้:

    ```sh
    azure-iot-hub
    ```

1. ตรวจสอบให้แน่ใจว่าเปิดใช้งานสภาพแวดล้อมเสมือนในเทอร์มินัล VS Code แล้ว จากนั้นเรียกใช้คำสั่งต่อไปนี้เพื่อติดตั้งแพ็กเกจ Pip:

    ```sh
    pip install -r requirements.txt
    ```

1. เพิ่มคำสั่ง import ต่อไปนี้ลงในไฟล์ `__init__.py` :

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    คำสั่งนี้นำเข้าไลบรารีระบบบางส่วน รวมถึงไลบรารีสำหรับโต้ตอบกับ Registry Manager และส่งคำขอ direct method

1. ลบโค้ดภายในเมธอด `main` แต่ให้คงตัวเมธอดไว้

1. ในเมธอด `main` ให้เพิ่มโค้ดต่อไปนี้:

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    โค้ดนี้ดึงเนื้อหาของเหตุการณ์ซึ่งมีข้อความ JSON ที่อุปกรณ์ IoT ส่งมา

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. เพิ่มโค้ดต่อไปนี้ไว้ด้านล่าง:

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    โค้ดนี้ดึงค่าความชื้นในดินจากข้อความ จากนั้นจะตรวจสอบค่าความชื้นในดิน และสร้างคลาสตัวช่วยสำหรับคำขอ direct method ตามค่าที่ได้ สำหรับเมธอด `relay_on` หรือ `relay_off` คำขอ direct method ไม่จำเป็นต้องมีเพย์โหลด จึงส่งเอกสาร JSON ว่างไป

1. เพิ่มโค้ดต่อไปนี้ไว้ด้านล่าง:

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    โค้ดนี้โหลด `REGISTRY_MANAGER_CONNECTION_STRING` จากไฟล์ `local.settings.json` ค่าต่างๆ ในไฟล์นี้จะพร้อมใช้งานในรูปตัวแปรสภาพแวดล้อม และสามารถอ่านค่าเหล่านี้ได้โดยใช้ฟังก์ชัน `os.environ` ซึ่งเป็นฟังก์ชันที่ส่งคืนพจนานุกรมของตัวแปรสภาพแวดล้อมทั้งหมด

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. เพิ่มโค้ดต่อไปนี้ด้านล่าง:

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    โค้ดนี้จะสั่งให้ตัวจัดการรีจิสทรีส่งคำขอ direct method ไปยังอุปกรณ์ที่ส่งข้อมูล telemetry

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. เรียกใช้แอป Functions และตรวจสอบว่าอุปกรณ์ IoT ของคุณกำลังส่งข้อมูล คุณจะเห็นข้อความที่กำลังประมวลผลและคำขอ direct method ที่กำลังส่ง ลองขยับเซ็นเซอร์วัดความชื้นในดินเข้าและออกจากดินเพื่อดูค่าที่เปลี่ยนแปลงและรีเลย์ที่เปิดและปิด

> 💁 คุณสามารถดูโค้ดนี้ได้ในโฟลเดอร์ [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) โฟลเดอร์

## ปรับใช้โค้ดแบบไร้เซิร์ฟเวอร์ของคุณไปยังคลาวด์

ตอนนี้โค้ดของคุณทำงานในเครื่องได้แล้ว ขั้นตอนถัดไปคือปรับใช้แอป Functions ไปยังคลาวด์

### งาน - สร้างทรัพยากรบนคลาวด์

แอป Functions ของคุณต้องได้รับการปรับใช้กับทรัพยากร Functions App ใน Azure ซึ่งอยู่ภายใน Resource Group ที่คุณสร้างไว้สำหรับ IoT Hub นอกจากนี้ คุณจะต้องสร้าง Storage Account ใน Azure เพื่อใช้แทนบัญชีจำลองที่กำลังทำงานอยู่ในเครื่อง

1. เรียกใช้คำสั่งต่อไปนี้เพื่อสร้าง Storage Account:

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    แทนที่ `<storage_name>` ด้วยชื่อสำหรับ Storage Account ของคุณ ชื่อนี้ต้องไม่ซ้ำกับชื่ออื่นทั่วโลก เนื่องจากเป็นส่วนหนึ่งของ URL ที่ใช้เข้าถึง Storage Account ชื่อนี้ใช้ได้เฉพาะตัวอักษรภาษาอังกฤษตัวพิมพ์เล็กและตัวเลขเท่านั้น ห้ามใช้อักขระอื่น และจำกัดความยาวไว้ที่ 24 ตัวอักษร ใช้ชื่อประมาณ `sms` แล้วเพิ่มตัวระบุที่ไม่ซ้ำกันต่อท้าย เช่น คำสุ่มบางคำหรือชื่อของคุณ

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. เรียกใช้คำสั่งต่อไปนี้เพื่อสร้าง Function App:

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    แทนที่ `<location>` ด้วยตำแหน่งที่ตั้งที่คุณใช้เมื่อสร้าง Resource Group ในบทเรียนก่อนหน้า

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### งาน - อัปโหลดการตั้งค่าแอปพลิเคชัน

เมื่อพัฒนาแอป Functions คุณได้จัดเก็บการตั้งค่าบางอย่างไว้ใน `local.settings.json` ไฟล์สำหรับสตริงการเชื่อมต่อกับ IoT Hub ของคุณ โดยจะต้องเขียนค่าเหล่านี้ลงใน Application Settings ใน Function App ของคุณบน Azure เพื่อให้โค้ดนำไปใช้ได้

> 🎓 ไฟล์ `local.settings.json` ใช้สำหรับการตั้งค่าการพัฒนาในเครื่องเท่านั้น และไม่ควรนำไฟล์เหล่านี้เข้าไปไว้ในการควบคุมซอร์สโค้ด เช่น GitHub เมื่อนำไปปรับใช้บนคลาวด์ จะใช้ Application Settings แทน Application Settings คือคู่คีย์/ค่า ซึ่งจัดเก็บไว้บนคลาวด์และอ่านจากตัวแปรสภาพแวดล้อมได้ ไม่ว่าจะอ่านในโค้ดของคุณเองหรือโดยรันไทม์เมื่อเชื่อมต่อโค้ดกับ IoT Hub

1. เรียกใช้คำสั่งต่อไปนี้เพื่อตั้งค่า `IOT_HUB_CONNECTION_STRING` ใน Application Settings ของ Functions App:

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    แทนที่ `<functions_app_name>` ด้วยชื่อที่คุณใช้สำหรับ Functions App

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. ทำขั้นตอนข้างต้นซ้ำ แต่ตั้งค่าของ `REGISTRY_MANAGER_CONNECTION_STRING` ให้เป็นค่าที่ตรงกันจาก `local.settings.json` ไฟล์ของคุณ

เมื่อเรียกใช้คำสั่งเหล่านี้ ระบบจะแสดงรายการ Application Settings ทั้งหมดของแอปฟังก์ชันด้วย คุณสามารถใช้รายการนี้ตรวจสอบว่าตั้งค่าไว้อย่างถูกต้องหรือไม่

> 💁 คุณจะเห็นว่ามีการตั้งค่าไว้แล้วสำหรับ `AzureWebJobsStorage`. ในไฟล์ `local.settings.json` ของคุณ ค่านี้ถูกตั้งไว้เพื่อใช้โปรแกรมจำลองพื้นที่จัดเก็บข้อมูลในเครื่อง เมื่อสร้าง Functions App คุณได้ส่ง Storage Account เป็นพารามิเตอร์ และระบบจะตั้งค่ารายการนี้ให้โดยอัตโนมัติ

### งาน - ปรับใช้ Functions App ของคุณไปยังคลาวด์

เมื่อ Functions App พร้อมแล้ว ก็สามารถปรับใช้โค้ดของคุณได้

1. เรียกใช้คำสั่งต่อไปนี้จากเทอร์มินัล VS Code เพื่อเผยแพร่ Functions App ของคุณ:

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    แทนที่ `<functions_app_name>` ด้วยชื่อที่คุณใช้สำหรับ Functions App

ระบบจะจัดแพ็กเกจโค้ดและส่งไปยัง Functions App จากนั้นจึงปรับใช้และเริ่มทำงาน จะมีผลลัพธ์จำนวนมากในคอนโซล และท้ายที่สุดจะแสดงการยืนยันการปรับใช้พร้อมรายการฟังก์ชันที่ปรับใช้ ในกรณีนี้ รายการจะมีเพียงทริกเกอร์เท่านั้น

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

ตรวจสอบว่าอุปกรณ์ IoT ของคุณกำลังทำงาน ปรับระดับความชื้นโดยปรับความชื้นของดิน หรือขยับเซ็นเซอร์เข้าและออกจากดิน คุณจะเห็นรีเลย์เปิดและปิดตามการเปลี่ยนแปลงของความชื้นในดิน

---

## 🚀 โจทย์ท้าทาย

ในบทเรียนก่อนหน้า คุณจัดการเวลาเปิดใช้งานรีเลย์โดยยกเลิกการสมัครรับข้อความ MQTT ขณะที่รีเลย์เปิดอยู่และต่ออีกช่วงสั้น ๆ หลังจากปิดรีเลย์แล้ว คุณใช้วิธีนี้ที่นี่ไม่ได้ เพราะไม่สามารถยกเลิกการสมัครทริกเกอร์ IoT Hub ได้

ลองคิดหาวิธีต่าง ๆ ที่คุณจะใช้จัดการเรื่องนี้ในแอป Functions ได้

## แบบทดสอบหลังเรียน

[แบบทดสอบหลังเรียน](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## ทบทวนและศึกษาด้วยตนเอง

* อ่านเพิ่มเติมเกี่ยวกับการประมวลผลแบบไร้เซิร์ฟเวอร์ได้ที่หน้า [การประมวลผลแบบไร้เซิร์ฟเวอร์บน Wikipedia](https://wikipedia.org/wiki/Serverless_computing)
* อ่านเกี่ยวกับการใช้ระบบไร้เซิร์ฟเวอร์ใน Azure พร้อมตัวอย่างเพิ่มเติมได้ใน [บล็อก Go serverless for your IoT needs ของ Azure](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* เรียนรู้เพิ่มเติมเกี่ยวกับ Azure Functions ได้ที่ [ช่อง YouTube ของ Azure Functions](https://www.youtube.com/c/AzureFunctions)

## งานที่มอบหมาย

[เพิ่มการควบคุมรีเลย์ด้วยตนเอง](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->