# ทำความเข้าใจภาษา

![ภาพรวมบทเรียนนี้ในรูปแบบสเก็ตช์โน้ต](../../../../../translated_images/th/lesson-22.6148ea28500d9e00.webp)

> สเก็ตช์โน้ตโดย [Nitya Narasimhan](https://github.com/nitya)คลิกภาพเพื่อดูขนาดใหญ่ขึ้น

## แบบทดสอบก่อนเรียน

[แบบทดสอบก่อนเรียน](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## บทนำ

ในบทเรียนที่แล้ว คุณได้แปลงคำพูดเป็นข้อความ เพื่อให้โค้ดนำไปใช้ตั้งโปรแกรมตัวตั้งเวลาอัจฉริยะได้ โค้ดของคุณจะต้องเข้าใจสิ่งที่พูด คุณอาจสมมติว่าผู้ใช้จะพูดวลีตายตัว เช่น "ตั้งเวลา 3 นาที" แล้วแยกวิเคราะห์ข้อความนั้นเพื่อหาว่าควรตั้งเวลาไว้นานเท่าใด แต่วิธีนี้ไม่เป็นมิตรกับผู้ใช้มากนัก หากผู้ใช้พูดว่า "ตั้งเวลาไว้ 3 นาที" คุณหรือฉันย่อมเข้าใจว่าหมายถึงอะไร แต่โค้ดของคุณจะไม่เข้าใจ เพราะจะรอรับวลีตายตัวเท่านั้น

นี่คือจุดที่การทำความเข้าใจภาษามีบทบาท โดยใช้โมเดล AI ตีความข้อความและส่งคืนรายละเอียดที่จำเป็น เช่น ทำความเข้าใจได้ทั้ง "ตั้งเวลา 3 นาที" และ "ตั้งเวลาไว้ 3 นาที" ว่าต้องตั้งเวลาเป็นเวลา 3 นาที

ในบทเรียนนี้ คุณจะได้เรียนรู้เกี่ยวกับโมเดลทำความเข้าใจภาษา วิธีสร้างและฝึกโมเดล รวมถึงวิธีใช้งานจากโค้ดของคุณ

บทเรียนนี้ครอบคลุมเรื่องต่อไปนี้:

* [การทำความเข้าใจภาษา](#language-understanding)
* [สร้างโมเดลทำความเข้าใจภาษา](#create-a-language-understanding-model)
* [เจตนาและเอนทิตี](#intents-and-entities)
* [ใช้โมเดลทำความเข้าใจภาษา](#use-the-language-understanding-model)

## การทำความเข้าใจภาษา

มนุษย์ใช้ภาษาเพื่อสื่อสารกันมานานหลายแสนปี เราสื่อสารด้วยคำพูด เสียง หรือการกระทำ และเข้าใจสิ่งที่สื่อออกมา ทั้งความหมายของคำพูด เสียง หรือการกระทำ ตลอดจนบริบท เรายังเข้าใจความจริงใจและการประชดประชัน ทำให้คำพูดเดียวกันมีความหมายต่างกันได้ ขึ้นอยู่กับน้ำเสียงของเรา

✅ ลองนึกถึงบทสนทนาที่คุณเพิ่งคุยมา มีส่วนใดบ้างที่คอมพิวเตอร์จะเข้าใจได้ยากเพราะต้องอาศัยบริบท

การทำความเข้าใจภาษา หรือที่เรียกว่าการทำความเข้าใจภาษาธรรมชาติ เป็นส่วนหนึ่งของสาขาปัญญาประดิษฐ์ที่เรียกว่า การประมวลผลภาษาธรรมชาติ (หรือ NLP)และเกี่ยวข้องกับการทำความเข้าใจสิ่งที่อ่าน โดยพยายามเข้าใจรายละเอียดของคำหรือประโยค หากคุณใช้ผู้ช่วยเสียงอย่าง Alexa หรือ Siri คุณก็เคยใช้บริการทำความเข้าใจภาษาแล้ว บริการ AI เหล่านี้ทำงานอยู่เบื้องหลัง โดยแปลงคำพูดว่า "Alexa เปิดอัลบั้มล่าสุดของ Taylor Swift" ให้กลายเป็นภาพลูกสาวของฉันเต้นไปรอบห้องนั่งเล่นตามเพลงโปรดของเธอ

> 💁 แม้คอมพิวเตอร์จะก้าวหน้าไปมากแล้ว แต่ก็ยังต้องพัฒนาอีกไกลกว่าจะเข้าใจข้อความได้อย่างแท้จริง เมื่อเราพูดถึงการทำความเข้าใจภาษาด้วยคอมพิวเตอร์ เราไม่ได้หมายถึงอะไรที่ใกล้เคียงกับการสื่อสารของมนุษย์ แต่หมายถึงการนำคำบางคำมาดึงรายละเอียดสำคัญออกมา

ในฐานะมนุษย์ เราเข้าใจภาษาโดยแทบไม่ต้องคิด หากฉันขอให้คนอื่น "เปิดอัลบั้มล่าสุดของ Taylor Swift" พวกเขาก็จะเข้าใจสิ่งที่ฉันหมายถึงโดยสัญชาตญาณ แต่สำหรับคอมพิวเตอร์ เรื่องนี้ยากกว่า คอมพิวเตอร์ต้องนำคำที่แปลงจากเสียงพูดเป็นข้อความมาประมวลผลเพื่อหาข้อมูลต่อไปนี้:

* ต้องเปิดเพลง
* เพลงเป็นของศิลปิน Taylor Swift
* เพลงที่ต้องการคืออัลบั้มเต็มที่มีหลายเพลงเรียงตามลำดับ
* Taylor Swift มีอัลบั้มหลายชุด จึงต้องเรียงตามลำดับเวลา และเลือกอัลบั้มที่เผยแพร่ล่าสุด

✅ ลองนึกถึงประโยคอื่น ๆ ที่คุณเคยพูดเพื่อร้องขอสิ่งต่าง ๆ เช่น การสั่งกาแฟหรือขอให้สมาชิกในครอบครัวส่งของให้ ลองแยกประโยคเหล่านั้นออกเป็นข้อมูลย่อย ๆ ที่คอมพิวเตอร์ต้องดึงออกมาเพื่อทำความเข้าใจประโยค

โมเดลทำความเข้าใจภาษาเป็นโมเดล AI ที่ได้รับการฝึกให้ดึงรายละเอียดบางอย่างจากภาษา แล้วฝึกเพิ่มเติมสำหรับงานเฉพาะด้วยการเรียนรู้แบบถ่ายทอด ในลักษณะเดียวกับที่คุณฝึกโมเดล Custom Vision ด้วยชุดภาพขนาดเล็ก คุณสามารถนำโมเดลมาฝึกด้วยข้อความที่ต้องการให้โมเดลเข้าใจได้

## สร้างโมเดลทำความเข้าใจภาษา

![โลโก้ LUIS](../../../../../translated_images/th/luis-logo.5cb4f3e88c020ee6.webp)

คุณสามารถสร้างโมเดลทำความเข้าใจภาษาโดยใช้ LUIS ซึ่งเป็นบริการทำความเข้าใจภาษาของ Microsoft และเป็นส่วนหนึ่งของ Cognitive Services

### งาน - สร้างทรัพยากรสำหรับการสร้าง

หากต้องการใช้ LUIS คุณต้องสร้างทรัพยากรสำหรับการสร้าง

1. ใช้คำสั่งต่อไปนี้เพื่อสร้างทรัพยากรสำหรับการสร้างใน `smart-timer` กลุ่มทรัพยากรของคุณ:

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    แทนที่ `<location>` ด้วยตำแหน่งที่คุณใช้เมื่อสร้าง Resource Group

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > เลือกภูมิภาคอื่น

    This will create a free-tier LUIS authoring resource.

### งาน - สร้างแอปทำความเข้าใจภาษา

1. เปิดพอร์ทัล LUIS ที่ [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) ในเบราว์เซอร์ แล้วลงชื่อเข้าใช้ด้วยบัญชีเดียวกับที่คุณใช้สำหรับ Azure

1. ทำตามคำแนะนำในกล่องโต้ตอบเพื่อเลือกการสมัครใช้งาน Azure ของคุณ จากนั้นเลือก `smart-timer-luis-authoring` ทรัพยากรที่คุณเพิ่งสร้าง

1. จากรายการ *Conversation apps* ให้เลือกปุ่ม **New app** เพื่อสร้างแอปพลิเคชันใหม่ ตั้งชื่อแอปใหม่ว่า `smart-timer`แล้วตั้งค่า *Culture* เป็นภาษาของคุณ

    > 💁 จะมีช่องสำหรับทรัพยากรการคาดการณ์ คุณสามารถสร้างทรัพยากรอีกชิ้นสำหรับการคาดการณ์โดยเฉพาะได้ แต่ทรัพยากรสำหรับการสร้างแบบฟรีรองรับการคาดการณ์ 1,000 ครั้งต่อเดือน ซึ่งน่าจะเพียงพอสำหรับการพัฒนา คุณจึงเว้นช่องนี้ว่างไว้ได้

1. อ่านคู่มือที่ปรากฏขึ้นหลังจากสร้างแอป เพื่อทำความเข้าใจขั้นตอนที่ต้องทำในการฝึกโมเดลทำความเข้าใจภาษา เมื่ออ่านเสร็จแล้ว ให้ปิดคู่มือนี้

## เจตนาและเอนทิตี

การทำความเข้าใจภาษามีองค์ประกอบหลักคือ *เจตนา* และ *เอนทิตี*. เจตนาคือสิ่งที่คำพูดต้องการสื่อ เช่น การเปิดเพลง การตั้งเวลา หรือการสั่งอาหาร ส่วนเอนทิตีคือสิ่งที่เจตนานั้นกล่าวถึง เช่น อัลบั้ม ระยะเวลาของตัวตั้งเวลา หรือประเภทอาหาร แต่ละประโยคที่โมเดลตีความควรมีเจตนาอย่างน้อยหนึ่งรายการ และอาจมีเอนทิตีอย่างน้อยหนึ่งรายการด้วย

ตัวอย่างบางส่วน:

| ประโยค                                            | เจตนา           | เอนทิตี                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| "เปิดอัลบั้มล่าสุดของ Taylor Swift"             | *เปิดเพลง*     | *อัลบั้มล่าสุดของ Taylor Swift*         |
| "ตั้งเวลา 3 นาที"                              | *ตั้งเวลา*    | *3 นาที*                                |
| "ยกเลิกตัวตั้งเวลาของฉัน"                                   | *ยกเลิกตัวตั้งเวลา* | ไม่มี                                       |
| "สั่งพิซซ่าสับปะรดถาดใหญ่ 3 ถาดและซีซาร์สลัดหนึ่งจาน" | *สั่งอาหาร*     | *พิซซ่าสับปะรดถาดใหญ่ 3 ถาด*, *ซีซาร์สลัด* |

✅ จากประโยคที่คุณนึกถึงก่อนหน้านี้ เจตนาของประโยคนั้นคืออะไร และมีเอนทิตีใดบ้าง

ในการฝึก LUIS ขั้นแรกให้กำหนดเอนทิตี ซึ่งอาจเป็นรายการคำศัพท์ที่กำหนดไว้ตายตัว หรือเรียนรู้จากข้อความก็ได้ ตัวอย่างเช่น คุณอาจระบุรายการอาหารที่มีในเมนูไว้ตายตัว พร้อมรูปแบบต่าง ๆ (หรือคำพ้องความหมาย) ของแต่ละคำ เช่น *มะเขือม่วง* และ *ออเบอร์จีน* เป็นรูปแบบต่าง ๆ ของคำว่า *ออเบอร์จีน*. LUIS ยังมีเอนทิตีที่สร้างไว้ล่วงหน้าให้ใช้งานได้ เช่น ตัวเลขและตำแหน่งที่ตั้ง

สำหรับการตั้งเวลา คุณอาจมีเอนทิตีหนึ่งที่ใช้เอนทิตีตัวเลขที่สร้างไว้ล่วงหน้าเพื่อระบุเวลา และอีกเอนทิตีหนึ่งสำหรับหน่วย เช่น นาทีและวินาที แต่ละหน่วยมีรูปแบบได้หลายแบบเพื่อครอบคลุมทั้งรูปเอกพจน์และพหูพจน์ เช่น minute และ minutes

เมื่อกำหนดเอนทิตีแล้ว ให้สร้างเจตนา โมเดลจะเรียนรู้เจตนาเหล่านี้จากประโยคตัวอย่างที่คุณระบุ (ซึ่งเรียกว่า utterances)ตัวอย่างเช่น สำหรับเจตนา *ตั้งเวลา* คุณอาจระบุประโยคต่อไปนี้:

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

จากนั้นให้ระบุแก่ LUIS ว่าส่วนใดของประโยคเหล่านี้สอดคล้องกับเอนทิตีใด:

![ประโยคตั้งเวลาไว้ 1 นาที 12 วินาที ซึ่งแบ่งออกเป็นเอนทิตี](../../../../../translated_images/th/sentence-as-intent-entities.301401696f992259.webp)

ประโยค `set a timer for 1 minute and 12 seconds` มีเจตนาเป็น `set timer`นอกจากนี้ยังมีเอนทิตี 2 รายการ โดยแต่ละรายการมี 2 ค่า:

|            | เวลา | หน่วย   |
| ---------- | ---: | ------ |
| 1 นาที   | 1    | นาที |
| 12 วินาที | 12   | วินาที |

หากต้องการฝึกโมเดลที่ดี คุณต้องมีประโยคตัวอย่างที่หลากหลาย เพื่อให้ครอบคลุมวิธีต่าง ๆ มากมายที่คนคนหนึ่งอาจใช้ขอสิ่งเดียวกัน

> 💁 เช่นเดียวกับโมเดล AI ทุกชนิด ยิ่งมีข้อมูลมากและข้อมูลที่ใช้ฝึกมีความแม่นยำมาก โมเดลก็ยิ่งดีขึ้น

✅ ลองนึกถึงวิธีต่าง ๆ ที่คุณอาจใช้ขอสิ่งเดียวกัน และคาดหวังให้มนุษย์เข้าใจ

### งาน - เพิ่มเอนทิตีให้กับโมเดลทำความเข้าใจภาษา

สำหรับตัวตั้งเวลา คุณต้องเพิ่มเอนทิตี 2 รายการ รายการหนึ่งสำหรับหน่วยเวลา (นาทีหรือวินาที)และอีกรายการสำหรับจำนวนนาทีหรือวินาที

ดูคำแนะนำเกี่ยวกับการใช้พอร์ทัล LUIS ได้ในเอกสาร [Quickstart: Build your app in LUIS portal บน Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. จากพอร์ทัล LUIS ให้เลือกแท็บ *Entities* แล้วเพิ่มเอนทิตีที่สร้างไว้ล่วงหน้า *number* โดยเลือกปุ่ม **Add prebuilt entity** จากนั้นเลือก *number* จากรายการ

1. สร้างเอนทิตีใหม่สำหรับหน่วยเวลาโดยใช้ปุ่ม **Create** ตั้งชื่อเอนทิตีว่า `time unit` และกำหนดชนิดเป็น *List*. เพิ่มค่าสำหรับ `minute` และ `second` ลงในรายการ *Normalized values* โดยเพิ่มรูปเอกพจน์และพหูพจน์ลงในรายการ *synonyms* กด `return` หลังจากเพิ่มคำพ้องความหมายแต่ละคำ เพื่อเพิ่มคำนั้นลงในรายการ

    | ค่าที่ปรับให้เป็นมาตรฐาน | คำพ้องความหมาย        |
    | ---------------- | --------------- |
    | นาที           | นาที, นาที |
    | วินาที           | วินาที, วินาที |

### งาน - เพิ่มเจตนาให้กับโมเดลทำความเข้าใจภาษา

1. จากแท็บ *Intents* เลือกปุ่ม **Create** เพื่อสร้างเจตนาใหม่ ตั้งชื่อเจตนานี้ว่า `set timer`.

1. ในตัวอย่าง ให้ป้อนวิธีตั้งเวลาที่แตกต่างกัน โดยใช้ทั้งนาที วินาที และการใช้หน่วยนาทีและวินาทีร่วมกัน ตัวอย่างเช่น:

    * `set a 1 second timer`
    * `set a 4 minute timer`
    * `set a four minute six second timer`
    * `set a 9 minute 30 second timer`
    * `set a timer for 1 minute and 12 seconds`
    * `set a timer for 3 minutes`
    * `set a timer for 3 minutes and 1 second`
    * `set a timer for three minutes and one second`
    * `set a timer for 1 minute and 1 second`
    * `set a timer for 30 seconds`
    * `set a timer for 1 second`

    สลับใช้ตัวเลขที่เขียนเป็นคำกับตัวเลขแบบตัวเลข เพื่อให้โมเดลเรียนรู้วิธีรองรับทั้งสองรูปแบบ

1. เมื่อคุณป้อนตัวอย่างแต่ละรายการ LUIS จะเริ่มตรวจหาเอนทิตี พร้อมขีดเส้นใต้และกำกับป้ายชื่อเอนทิตีที่พบ

    ![ตัวอย่างที่ LUIS ขีดเส้นใต้ตัวเลขและหน่วยเวลา](../../../../../translated_images/th/luis-intent-examples.25716580b2d2723c.webp)

### งาน - ฝึกและทดสอบโมเดล

1. เมื่อกำหนดค่าเอนทิตีและเจตนาแล้ว คุณสามารถฝึกโมเดลได้โดยใช้ปุ่ม **Train** บนเมนูด้านบน เลือกปุ่มนี้ แล้วโมเดลควรฝึกเสร็จภายในไม่กี่วินาที ปุ่มจะเป็นสีเทาระหว่างการฝึก และจะกลับมาใช้งานได้อีกครั้งเมื่อเสร็จแล้ว

1. เลือกปุ่ม **Test** จากเมนูด้านบนเพื่อทดสอบโมเดลทำความเข้าใจภาษา ป้อนข้อความ เช่น `set a timer for 5 minutes and 4 seconds` แล้วกด return ประโยคจะปรากฏในกล่องใต้ช่องข้อความที่คุณพิมพ์ และด้านล่างจะเป็น *เจตนาที่มีคะแนนสูงสุด*, หรือเจตนาที่ตรวจพบว่ามีความน่าจะเป็นสูงสุด ซึ่งควรเป็น `set timer`ชื่อเจตนาจะตามด้วยความน่าจะเป็นที่เจตนาที่ตรวจพบนั้นถูกต้อง

1. เลือกตัวเลือก **Inspect** เพื่อดูรายละเอียดผลลัพธ์ คุณจะเห็นเจตนาที่ได้คะแนนสูงสุดพร้อมเปอร์เซ็นต์ความน่าจะเป็น รวมถึงรายการเอนทิตีที่ตรวจพบ

1. ปิดแผง *Test* เมื่อทดสอบเสร็จแล้ว

### งาน - เผยแพร่โมเดล

หากต้องการใช้โมเดลนี้จากโค้ด คุณต้องเผยแพร่โมเดลก่อน เมื่อเผยแพร่จาก LUIS คุณสามารถเผยแพร่ไปยังสภาพแวดล้อม staging สำหรับการทดสอบ หรือสภาพแวดล้อม production สำหรับการเผยแพร่ใช้งานจริง ในบทเรียนนี้ ใช้สภาพแวดล้อม staging ก็เพียงพอ

1. จากพอร์ทัล LUIS ให้เลือกปุ่ม **Publish** จากเมนูด้านบน

1. ตรวจสอบว่าเลือก *Staging slot* แล้วเลือก **Done**. คุณจะเห็นการแจ้งเตือนเมื่อเผยแพร่แอปแล้ว

1. คุณสามารถทดสอบด้วย curl ได้ หากต้องการสร้างคำสั่ง curl คุณต้องมีค่าสามค่า ได้แก่ endpoint, ID แอปพลิเคชัน (App ID) และคีย์ API ซึ่งเข้าถึงได้จากแท็บ **MANAGE** ที่เลือกได้จากเมนูด้านบน

    1. จากส่วน *Settings* ให้คัดลอก App ID

    1. จากส่วน *Azure Resources* ให้เลือก *Authoring Resource*, แล้วคัดลอก *Primary Key* และ *Endpoint URL*

1. เรียกใช้คำสั่ง curl ต่อไปนี้ใน command prompt หรือเทอร์มินัลของคุณ:

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    แทนที่ `<endpoint url>` ด้วย Endpoint URL จากส่วน *Azure Resources* ของคุณ.

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. ผลลัพธ์จากการเรียกนี้จะเป็นเอกสาร JSON ที่ให้รายละเอียดเกี่ยวกับคำค้นหา เจตนาที่มีความเป็นไปได้สูงสุด และรายการเอนทิตีที่แยกตามประเภท

    ```JSON
    {
        "query": "set a timer for 45 minutes and 12 seconds",
        "prediction": {
            "topIntent": "set timer",
            "intents": {
                "set timer": {
                    "score": 0.97031575
                },
                "None": {
                    "score": 0.02205793
                }
            },
            "entities": {
                "number": [
                    45,
                    12
                ],
                "time-unit": [
                    [
                        "minute"
                    ],
                    [
                        "second"
                    ]
                ]
            }
        }
    }
    ```

    JSON ข้างต้นได้มาจากการสอบถามด้วย `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## ใช้โมเดลทำความเข้าใจภาษา

เมื่อเผยแพร่แล้ว คุณสามารถเรียกใช้โมเดล LUIS จากโค้ดได้ ในบทเรียนก่อนหน้านี้ คุณใช้ IoT Hub เพื่อจัดการการสื่อสารกับบริการคลาวด์ ทั้งการส่งข้อมูลเทเลเมทรีและการรับฟังคำสั่ง วิธีนี้เป็นแบบอะซิงโครนัสมาก กล่าวคือ เมื่อส่งข้อมูลเทเลเมทรีแล้ว โค้ดของคุณจะไม่รอการตอบกลับ และหากบริการคลาวด์หยุดทำงาน คุณก็จะไม่ทราบ

สำหรับตัวตั้งเวลาอัจฉริยะ เราต้องการการตอบกลับทันที เพื่อให้แจ้งผู้ใช้ได้ว่าตั้งเวลาแล้ว หรือแจ้งเตือนว่าบริการคลาวด์ไม่พร้อมใช้งาน เราจะให้เซิร์ฟเวอร์ IoT เรียกใช้เว็บเอนด์พอยต์โดยตรงแทนการพึ่งพา IoT Hub

แทนที่จะเรียกใช้ LUIS จากอุปกรณ์ IoT คุณสามารถใช้โค้ดแบบ serverless ที่มีทริกเกอร์อีกประเภทหนึ่ง นั่นคือ HTTP trigger วิธีนี้ช่วยให้แอปฟังก์ชันของคุณรับฟังคำขอ REST และตอบกลับคำขอเหล่านั้นได้ ฟังก์ชันนี้จะเป็นเอนด์พอยต์ REST ที่อุปกรณ์ของคุณเรียกใช้ได้

> 💁 แม้ว่าคุณจะเรียกใช้ LUIS โดยตรงจากอุปกรณ์ IoT ได้ แต่ควรใช้สิ่งอย่างโค้ดแบบ serverless มากกว่า ด้วยวิธีนี้ เมื่อคุณต้องการเปลี่ยนแอป LUIS ที่เรียกใช้ เช่น เมื่อฝึกโมเดลที่ดีขึ้น หรือฝึกโมเดลในภาษาอื่น คุณก็เพียงอัปเดตโค้ดบนคลาวด์ ไม่ต้องปรับใช้โค้ดใหม่กับอุปกรณ์ IoT ที่อาจมีนับพันหรือนับล้านเครื่อง

### งาน - สร้างแอปฟังก์ชันแบบ serverless

1. สร้างแอป Azure Functions ชื่อ `smart-timer-trigger`แล้วเปิดแอปนี้ใน VS Code

1. เพิ่ม HTTP trigger ชื่อ `speech-trigger` ให้กับแอปนี้ โดยใช้คำสั่งต่อไปนี้จากภายในเทอร์มินัล VS Code:

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    คำสั่งนี้จะสร้าง HTTP trigger ชื่อ `text-to-timer`.

1. ทดสอบ HTTP trigger โดยเรียกใช้แอปฟังก์ชัน เมื่อแอปทำงาน คุณจะเห็นเอนด์พอยต์แสดงอยู่ในผลลัพธ์:

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    ทดสอบโดยเปิด [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL ในเบราว์เซอร์ของคุณ

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### งาน - ใช้โมเดลทำความเข้าใจภาษา

1. SDK สำหรับ LUIS มีให้ใช้งานผ่านแพ็กเกจ Pip เพิ่มบรรทัดต่อไปนี้ลงในไฟล์ `requirements.txt` เพื่อเพิ่มการพึ่งพาแพ็กเกจนี้:

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. ตรวจสอบให้แน่ใจว่าเทอร์มินัล VS Code เปิดใช้งานสภาพแวดล้อมเสมือนแล้ว จากนั้นเรียกใช้คำสั่งต่อไปนี้เพื่อติดตั้งแพ็กเกจ Pip:

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 หากพบข้อผิดพลาด คุณอาจต้องอัปเกรด pip ด้วยคำสั่งต่อไปนี้:
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. เพิ่มรายการใหม่ลงในไฟล์ `local.settings.json` สำหรับคีย์ API, URL เอนด์พอยต์ และ App ID ของ LUIS จากแท็บ **MANAGE** ในพอร์ทัล LUIS:

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    แทนที่ `<endpoint url>` ด้วย URL เอนด์พอยต์จากส่วน *Azure Resources* ในแท็บ **MANAGE** โดยค่านี้จะเป็น `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. เพิ่มคำสั่ง import ต่อไปนี้ลงในไฟล์ `__init__.py` :

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    คำสั่งนี้จะนำเข้าไลบรารีระบบบางส่วน รวมถึงไลบรารีสำหรับโต้ตอบกับ LUIS

1. ลบเนื้อหาในเมธอด `main` แล้วเพิ่มโค้ดต่อไปนี้:

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    โค้ดนี้จะโหลดค่าที่คุณเพิ่มไว้ในไฟล์ `local.settings.json` สำหรับแอป LUIS ของคุณ สร้างออบเจ็กต์ข้อมูลรับรองโดยใช้คีย์ API แล้วสร้างออบเจ็กต์ไคลเอ็นต์ LUIS เพื่อโต้ตอบกับแอป LUIS ของคุณ

1. HTTP trigger นี้จะถูกเรียกใช้โดยส่งข้อความที่ต้องการทำความเข้าใจมาในรูปแบบ JSON โดยข้อความจะอยู่ในพร็อพเพอร์ตีชื่อ `text`. โค้ดต่อไปนี้จะแยกค่าออกจากเนื้อหาของคำขอ HTTP แล้วบันทึกลงในคอนโซล เพิ่มโค้ดนี้ลงในฟังก์ชัน `main` :

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. ขอการคาดการณ์จาก LUIS โดยส่งคำขอการคาดการณ์ ซึ่งเป็นเอกสาร JSON ที่มีข้อความสำหรับคาดการณ์ สร้างเอกสารนี้ด้วยโค้ดต่อไปนี้:

    ```python
    prediction_request = { 'query' : text }
    ```

1. จากนั้นส่งคำขอนี้ไปยัง LUIS โดยใช้สล็อต staging ที่คุณเผยแพร่แอปไว้:

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. การตอบกลับการคาดการณ์ประกอบด้วยเจตนาที่มีความเป็นไปได้สูงสุด ซึ่งเป็นเจตนาที่มีคะแนนการคาดการณ์สูงที่สุด พร้อมด้วยเอนทิตี หากเจตนาที่มีความเป็นไปได้สูงสุดคือ `set timer`เอนทิตีต่าง ๆ จะอ่านค่าเพื่อหาเวลาที่ต้องใช้สำหรับตัวตั้งเวลาได้:

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    เอนทิตี `number` จะเป็นอาร์เรย์ของตัวเลข ตัวอย่างเช่น หากคุณพูดว่า *"ตั้งเวลา 4 นาที 17 วินาที."*, จากนั้นอาร์เรย์ `number` จะมีจำนวนเต็ม 2 ค่า คือ 4 และ 17

    The `time unit` entities will be an array of arrays of strings, with each time unit as an array of strings inside the array. For example, if you said *"Set a four minute 17 second timer."*, then the `time unit` array will contain 2 arrays with single values each - `['minute']` and `['second']`.

    The JSON version of these entities for *"Set a four minute 17 second timer."* is:

    ```json
    {
        "number": [4, 17],
        "time unit": [
            ["minute"],
            ["second"]
        ]
    }
    ```

    โค้ดนี้ยังกำหนดตัวแปรนับเวลาทั้งหมดของตัวตั้งเวลาเป็นวินาที โดยจะเติมค่าจากเอนทิตีลงในตัวแปรนี้

1. เอนทิตีไม่ได้เชื่อมโยงกัน แต่เราสามารถตั้งสมมติฐานบางอย่างเกี่ยวกับเอนทิตีเหล่านี้ได้ โดยเอนทิตีจะเรียงตามลำดับที่พูด ดังนั้นจึงใช้ตำแหน่งในอาร์เรย์ระบุได้ว่าตัวเลขใดตรงกับหน่วยเวลาใด ตัวอย่างเช่น:

    * *"ตั้งเวลา 30 วินาที"* - คำสั่งนี้จะมีตัวเลขหนึ่งค่า คือ `30`และหน่วยเวลาหนึ่งหน่วย คือ `second` ดังนั้นตัวเลขหนึ่งค่าจึงตรงกับหน่วยเวลาหนึ่งหน่วย
    * *"ตั้งเวลา 2 นาที 30 วินาที"* - คำสั่งนี้จะมีตัวเลขสองค่า คือ `2` และ `30`และมีหน่วยเวลาสองหน่วย คือ `minute` และ `second` ดังนั้นตัวเลขตัวแรกจะตรงกับหน่วยเวลาแรก (2 นาที)และตัวเลขตัวที่สองจะตรงกับหน่วยเวลาที่สอง (30 วินาที).

    โค้ดต่อไปนี้จะนับจำนวนรายการในเอนทิตีตัวเลข แล้วใช้จำนวนนั้นดึงรายการแรกจากแต่ละอาร์เรย์ ตามด้วยรายการที่สอง และรายการถัด ๆ ไป เพิ่มโค้ดนี้ภายในบล็อก `if` .

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    สำหรับ *"ตั้งเวลา 4 นาที 17 วินาที."*, โค้ดนี้จะวนซ้ำสองครั้ง โดยได้ค่าต่อไปนี้:

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. ภายในลูปนี้ ใช้ตัวเลขและหน่วยเวลาเพื่อคำนวณเวลาทั้งหมดของตัวตั้งเวลา โดยบวก 60 วินาทีสำหรับทุกนาที และบวกจำนวนวินาทีสำหรับหน่วยวินาที

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. ภายนอกลูปที่วนผ่านเอนทิตีนี้ ให้บันทึกเวลาทั้งหมดของตัวตั้งเวลาลงในบันทึก:

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. ฟังก์ชันต้องส่งคืนจำนวนวินาทีในรูปแบบการตอบกลับ HTTP ที่ท้ายบล็อก `if` ให้เพิ่มโค้ดต่อไปนี้:

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    โค้ดนี้จะสร้างเพย์โหลดที่มีจำนวนวินาทีทั้งหมดของตัวตั้งเวลา แปลงเป็นสตริง JSON แล้วส่งกลับเป็นผลลัพธ์ HTTP พร้อมรหัสสถานะ 200 ซึ่งหมายความว่าการเรียกใช้สำเร็จ

1. สุดท้าย นอกบล็อก `if` ให้จัดการกรณีที่ไม่รู้จักเจตนา โดยส่งคืนรหัสข้อผิดพลาด:

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404 คือรหัสสถานะสำหรับ *ไม่พบ*.

1. เรียกใช้แอปฟังก์ชันและทดสอบด้วย curl

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    แทนที่ `<text>` ด้วยข้อความคำขอของคุณ ตัวอย่างเช่น `set a 2 minutes 27 second timer`.

    You will see the following output from the functions app:

    ```output
    Functions:

            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    
    For detailed output, run func with --verbose flag.
    [2021-06-26T19:45:14.502Z] Worker process started and initialized.
    [2021-06-26T19:45:19.338Z] Host lock lease acquired by instance ID '000000000000000000000000951CAE4E'.
    [2021-06-26T19:45:52.059Z] Executing 'Functions.text-to-timer' (Reason='This function was programmatically called via the host APIs.', Id=f68bfb90-30e4-47a5-99da-126b66218e81)
    [2021-06-26T19:45:53.577Z] Timer required for 147 seconds
    [2021-06-26T19:45:53.746Z] Executed 'Functions.text-to-timer' (Succeeded, Id=f68bfb90-30e4-47a5-99da-126b66218e81, Duration=1750ms)
    ```

    การเรียกใช้ curl จะส่งคืนผลลัพธ์ต่อไปนี้:

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    จำนวนวินาทีของตัวตั้งเวลาอยู่ในค่า `"seconds"` .

> 💁 คุณสามารถค้นหาโค้ดนี้ได้ในโฟลเดอร์ [code/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) .

### งาน - ทำให้ฟังก์ชันพร้อมใช้งานบนอุปกรณ์ IoT ของคุณ

1. อุปกรณ์ IoT ของคุณต้องทราบ URL เพื่อเรียกใช้เอนด์พอยต์ REST เมื่อเข้าถึงเอนด์พอยต์ก่อนหน้านี้ คุณใช้ `localhost`ซึ่งเป็นทางลัดสำหรับเข้าถึงเอนด์พอยต์ REST บนเครื่องของคุณ หากต้องการให้อุปกรณ์ IoT เข้าถึงได้ คุณต้องเผยแพร่ไปยังคลาวด์ หรือค้นหาที่อยู่ IP เพื่อเข้าถึงภายในเครือข่าย

    > ⚠️ หากคุณใช้ Wio Terminal การเรียกใช้แอปฟังก์ชันภายในเครื่องจะง่ายกว่า เนื่องจากมีไลบรารีที่ต้องพึ่งพา ซึ่งทำให้คุณไม่สามารถปรับใช้แอปฟังก์ชันด้วยวิธีเดียวกับที่เคยทำมาก่อนได้ ให้เรียกใช้แอปฟังก์ชันภายในเครื่องและเข้าถึงผ่านที่อยู่ IP ของคอมพิวเตอร์ หากต้องการปรับใช้ไปยังคลาวด์ จะมีข้อมูลวิธีดำเนินการให้ในบทเรียนถัดไป

    * เผยแพร่แอป Functions - ทำตามคำแนะนำในบทเรียนก่อนหน้าเพื่อเผยแพร่แอปฟังก์ชันไปยังคลาวด์ เมื่อเผยแพร่แล้ว URL จะเป็น `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`โดยที่ `<APP_NAME>` จะเป็นชื่อแอปฟังก์ชันของคุณ อย่าลืมเผยแพร่การตั้งค่าในเครื่องด้วย

      โดยค่าเริ่มต้น HTTP trigger จะได้รับการรักษาความปลอดภัยด้วยคีย์ของแอปฟังก์ชัน หากต้องการรับคีย์นี้ ให้เรียกใช้คำสั่งต่อไปนี้:

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      คัดลอกค่าของรายการ `default` จากส่วน `functionKeys` .

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      ต้องเพิ่มคีย์นี้เป็นพารามิเตอร์การค้นหาใน URL ดังนั้น URL สุดท้ายจะเป็น `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`โดยที่ `<APP_NAME>` จะเป็นชื่อแอปฟังก์ชันของคุณ และ  `<FUNCTION_KEY>` จะเป็นคีย์ฟังก์ชันเริ่มต้นของคุณ

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. ทดสอบปลายทางโดยเรียกใช้งานผ่าน curl

---

## 🚀 โจทย์ท้าทาย

มีหลายวิธีในการขอให้ทำสิ่งเดียวกัน เช่น การตั้งเวลา ลองนึกถึงวิธีต่าง ๆ ที่ทำได้ แล้วใช้วิธีเหล่านั้นเป็นตัวอย่างในแอป LUIS ของคุณ ทดสอบวิธีเหล่านี้เพื่อดูว่าโมเดลของคุณรับมือกับการขอตั้งเวลาด้วยวิธีต่าง ๆ ได้ดีเพียงใด

## แบบทดสอบหลังการบรรยาย

[แบบทดสอบหลังการบรรยาย](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## ทบทวนและศึกษาด้วยตนเอง

* อ่านเพิ่มเติมเกี่ยวกับ LUIS และความสามารถต่าง ๆ ได้ที่ [Language Understanding (LUIS) หน้าเอกสารบน Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* อ่านเพิ่มเติมเกี่ยวกับการทำความเข้าใจภาษาได้ที่ [หน้าการทำความเข้าใจภาษาธรรมชาติบน Wikipedia](https://wikipedia.org/wiki/Natural-language_understanding)
* อ่านเพิ่มเติมเกี่ยวกับทริกเกอร์ HTTP ใน [เอกสารทริกเกอร์ HTTP ของ Azure Functions บน Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## งานที่มอบหมาย

[ยกเลิกตัวจับเวลา](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->