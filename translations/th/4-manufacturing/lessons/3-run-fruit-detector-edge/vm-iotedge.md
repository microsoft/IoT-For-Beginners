# สร้างเครื่องเสมือนที่ใช้งาน IoT Edge

ใน Azure คุณสามารถสร้างเครื่องเสมือน ซึ่งเป็นคอมพิวเตอร์บนคลาวด์ที่คุณกำหนดค่าได้ตามต้องการและใช้เรียกใช้ซอฟต์แวร์ของคุณเอง

> 💁 คุณสามารถอ่านเพิ่มเติมเกี่ยวกับเครื่องเสมือนได้ที่ [หน้าของเครื่องเสมือนบน Wikipedia](https://wikipedia.org/wiki/Virtual_machine).

## งาน - ตั้งค่าเครื่องเสมือน IoT Edge

1. เรียกใช้คำสั่งต่อไปนี้เพื่อสร้าง VM ที่ติดตั้ง Azure IoT Edge ไว้ล่วงหน้าแล้ว:

    ```sh
    az deployment group create \
                --resource-group fruit-quality-detector \
                --template-uri https://raw.githubusercontent.com/Azure/iotedge-vm-deploy/1.2.0/edgeDeploy.json \
                --parameters dnsLabelPrefix=<vm_name> \
                --parameters adminUsername=<username> \
                --parameters deviceConnectionString="<connection_string>" \
                --parameters authenticationType=password \
                --parameters adminPasswordOrKey="<password>"
    ```

    แทนที่ `<vm_name>` ด้วยชื่อสำหรับเครื่องเสมือนนี้ ชื่อนี้ต้องไม่ซ้ำกันทั่วโลก ดังนั้นให้ใช้ชื่ออย่างเช่น `fruit-quality-detector-vm-` ตามด้วยชื่อของคุณหรือค่าอื่น

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. คุณจะต้องใช้ที่อยู่ IP หรือชื่อ DNS ของ VM เพื่อเรียกใช้ตัวจำแนกรูปภาพจาก VM นั้น เรียกใช้คำสั่งต่อไปนี้เพื่อดูข้อมูลนี้:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    คัดลอกค่าอย่างใดอย่างหนึ่งจากช่อง `PublicIps` หรือช่อง `Fqdns` นี้

1. VM มีค่าใช้จ่าย ขณะที่เขียนอยู่นี้ VM รุ่น DS1 มีค่าใช้จ่ายประมาณ $0.06 ต่อชั่วโมง เพื่อลดค่าใช้จ่าย คุณควรปิด VM เมื่อไม่ได้ใช้งาน และลบ VM เมื่อทำโปรเจกต์นี้เสร็จแล้ว

    คุณสามารถตั้งค่าให้ VM ปิดโดยอัตโนมัติในเวลาที่กำหนดของแต่ละวันได้ ซึ่งหมายความว่าหากคุณลืมปิด VM คุณจะไม่ถูกเรียกเก็บเงินเกินกว่าระยะเวลาจนถึงเวลาปิดอัตโนมัติ ใช้คำสั่งต่อไปนี้เพื่อตั้งค่า:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    แทนที่ `<vm_name>` ด้วยชื่อเครื่องเสมือนของคุณ

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. ตัวจำแนกรูปภาพของคุณจะทำงานบนอุปกรณ์ Edge นี้และรับฟังการเชื่อมต่อที่พอร์ต 80 (ซึ่งเป็นพอร์ต HTTP มาตรฐาน)โดยค่าเริ่มต้น VM จะบล็อกพอร์ตขาเข้า ดังนั้นคุณจะต้องเปิดใช้งานพอร์ต 80 โดยจะเปิดใช้งานพอร์ตในกลุ่มความปลอดภัยเครือข่าย ดังนั้นก่อนอื่นคุณต้องทราบชื่อกลุ่มความปลอดภัยเครือข่ายของ VM ซึ่งดูได้ด้วยคำสั่งต่อไปนี้:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    คัดลอกค่าของช่อง `Name` นี้

1. เรียกใช้คำสั่งต่อไปนี้เพื่อเพิ่มกฎเปิดพอร์ต 80 ให้กับกลุ่มความปลอดภัยเครือข่าย:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    แทนที่ `<nsg name>` ด้วยชื่อกลุ่มความปลอดภัยเครือข่ายจากขั้นตอนก่อนหน้า

### งาน - จัดการ VM เพื่อลดค่าใช้จ่าย

1. เมื่อไม่ได้ใช้งาน VM คุณควรปิด VM หากต้องการปิด VM ให้ใช้คำสั่งต่อไปนี้:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    แทนที่ `<vm_name>` ด้วยชื่อเครื่องเสมือนของคุณ

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. หากต้องการเริ่ม VM ใหม่ ให้ใช้คำสั่งต่อไปนี้:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    แทนที่ `<vm_name>` ด้วยชื่อเครื่องเสมือนของคุณ

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->