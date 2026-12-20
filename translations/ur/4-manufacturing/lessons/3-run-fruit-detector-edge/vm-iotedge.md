# IoT Edge چلانے والی ورچوئل مشین بنائیں

Azure میں، آپ ایک ورچوئل مشین بنا سکتے ہیں—کلاؤڈ میں موجود ایک ایسا کمپیوٹر جسے آپ اپنی مرضی کے مطابق ترتیب دے سکتے ہیں اور اس پر اپنا سافٹ ویئر چلا سکتے ہیں۔

> 💁 آپ ورچوئل مشینوں کے بارے میں مزید پڑھ سکتے ہیں [ویکیپیڈیا پر ورچوئل مشین کے صفحے پر](https://wikipedia.org/wiki/Virtual_machine).

## کام — IoT Edge ورچوئل مشین ترتیب دیں

1. ایسی VM بنانے کے لیے درج ذیل کمانڈ چلائیں جس میں Azure IoT Edge پہلے سے نصب ہو:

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

    کی جگہ `<vm_name>` اس ورچوئل مشین کے لیے ایک نام رکھیں۔ یہ نام عالمی سطح پر منفرد ہونا چاہیے، اس لیے `fruit-quality-detector-vm-` جیسا کچھ استعمال کریں اور آخر میں اپنا نام یا کوئی اور قدر شامل کریں۔

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. اس سے امیج کلاسیفائر کو چلانے کے لیے آپ کو VM کا IP پتہ یا DNS نام درکار ہوگا۔ یہ حاصل کرنے کے لیے درج ذیل کمانڈ چلائیں:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    یا تو `PublicIps` فیلڈ، یا `Fqdns` فیلڈ کی نقل محفوظ کریں۔

1. VMs پر لاگت آتی ہے۔ یہ تحریر لکھے جانے کے وقت، ایک DS1 VM کی قیمت تقریباً $0.06 فی گھنٹہ ہے۔ اخراجات کم رکھنے کے لیے، جب VM استعمال نہ کر رہے ہوں تو اسے بند کر دیں، اور اس پروجیکٹ کے ساتھ کام مکمل ہونے پر اسے حذف کر دیں۔

    آپ اپنے VM کو ہر روز ایک مخصوص وقت پر خودکار طور پر بند ہونے کے لیے ترتیب دے سکتے ہیں۔ اس طرح، اگر آپ اسے بند کرنا بھول جائیں تو خودکار بندش تک کے وقت سے زیادہ کا بل نہیں آئے گا۔ اسے ترتیب دینے کے لیے درج ذیل کمانڈ استعمال کریں:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    کی جگہ `<vm_name>` اپنی ورچوئل مشین کا نام لکھیں۔

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. آپ کا امیج کلاسیفائر اس ایج ڈیوائس پر پورٹ 80 پر درخواستیں سن رہا ہوگا (معیاری HTTP پورٹ)۔ پہلے سے طے شدہ طور پر، ورچوئل مشینوں کے آنے والے پورٹس بند ہوتے ہیں، اس لیے آپ کو پورٹ 80 فعال کرنا ہوگا۔ پورٹس نیٹ ورک سکیورٹی گروپس میں فعال کیے جاتے ہیں، لہٰذا پہلے آپ کو اپنے VM کے نیٹ ورک سکیورٹی گروپ کا نام معلوم کرنا ہوگا، جو آپ درج ذیل کمانڈ سے تلاش کر سکتے ہیں:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    کی قدر نقل کریں `Name` فیلڈ کی۔

1. نیٹ ورک سکیورٹی گروپ میں پورٹ 80 کھولنے کا اصول شامل کرنے کے لیے درج ذیل کمانڈ چلائیں:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    کی جگہ `<nsg name>` پچھلے مرحلے سے حاصل کردہ نیٹ ورک سکیورٹی گروپ کا نام لکھیں۔

### کام — اخراجات کم کرنے کے لیے اپنے VM کا انتظام کریں

1. جب آپ اپنا VM استعمال نہ کر رہے ہوں تو اسے بند کر دیں۔ VM بند کرنے کے لیے درج ذیل کمانڈ استعمال کریں:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    کی جگہ `<vm_name>` اپنی ورچوئل مشین کا نام لکھیں۔

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. VM دوبارہ شروع کرنے کے لیے درج ذیل کمانڈ استعمال کریں:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    کی جگہ `<vm_name>` اپنی ورچوئل مشین کا نام لکھیں۔

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->