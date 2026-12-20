# ตรวจสอบการผูกฟังก์ชัน

## คำแนะนำ

การผูกฟังก์ชันช่วยให้โค้ดของคุณบันทึก blob ไปยังที่เก็บข้อมูล blob ได้โดยส่งคืน blob เหล่านั้นจาก `main` ฟังก์ชัน บัญชี Azure Storage คอลเลกชัน และรายละเอียดอื่น ๆ จะกำหนดไว้ใน `function.json` ไฟล์

เมื่อทำงานกับ Azure หรือเทคโนโลยีอื่น ๆ ของ Microsoft แหล่งข้อมูลที่ดีที่สุดคือ [เอกสารของ Microsoft ที่ docs.com](https://docs.microsoft.com/?WT.mc_id=academic-17441-jabenn). ในงานนี้ คุณจะต้องอ่านเอกสารเกี่ยวกับการผูกของ Azure Functions เพื่อหาวิธีกำหนดค่าการผูกเอาต์พุต

หน้าเว็บบางหน้าที่ควรอ่านเพื่อเริ่มต้น ได้แก่:

* [แนวคิดเกี่ยวกับทริกเกอร์และการผูกของ Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python)
* [ภาพรวมการผูกกับ Azure Blob Storage สำหรับ Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob?WT.mc_id=academic-17441-jabenn)
* [การผูกเอาต์พุตกับ Azure Blob Storage สำหรับ Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob-output?WT.mc_id=academic-17441-jabenn&tabs=python)

## เกณฑ์การประเมิน

| เกณฑ์ | ดีเยี่ยม | พอใช้ | ควรปรับปรุง |
| -------- | --------- | -------- | ----------------- |
| กำหนดค่าการผูกเอาต์พุตของที่เก็บข้อมูล blob | สามารถกำหนดค่าการผูกเอาต์พุต ส่งคืน blob และจัดเก็บ blob ในที่เก็บข้อมูล blob ได้สำเร็จ | สามารถกำหนดค่าการผูกเอาต์พุตหรือส่งคืน blob ได้ แต่ไม่สามารถจัดเก็บ blob ในที่เก็บข้อมูล blob ได้สำเร็จ |  ไม่สามารถกำหนดค่าการผูกเอาต์พุตได้ |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->