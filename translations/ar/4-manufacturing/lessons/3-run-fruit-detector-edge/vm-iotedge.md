# إنشاء جهاز افتراضي يعمل بنظام IoT Edge

في Azure، يمكنك إنشاء جهاز افتراضي، وهو حاسوب في السحابة يمكنك تهيئته بالطريقة التي تريدها وتشغيل برامجك الخاصة عليه.

> 💁 يمكنك قراءة المزيد عن الأجهزة الافتراضية في [صفحة الجهاز الافتراضي على ويكيبيديا](https://wikipedia.org/wiki/Virtual_machine).

## المهمة - إعداد جهاز افتراضي لـ IoT Edge

1. شغّل الأمر التالي لإنشاء جهاز افتراضي مثبت عليه Azure IoT Edge مسبقًا:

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

    استبدل `<vm_name>` باسم لهذا الجهاز الافتراضي. يجب أن يكون الاسم فريدًا على مستوى العالم، لذا استخدم اسمًا مثل `fruit-quality-detector-vm-` مع إضافة اسمك أو قيمة أخرى في النهاية.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. ستحتاج إلى عنوان IP أو اسم DNS للجهاز الافتراضي لاستدعاء مصنّف الصور منه. شغّل الأمر التالي للحصول على ذلك:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    انسخ قيمة الحقل `PublicIps` أو الحقل `Fqdns` ‏.

1. تكلّف الأجهزة الافتراضية أموالًا. وقت كتابة هذا النص، تبلغ تكلفة جهاز افتراضي من فئة DS1 نحو $0.06 في الساعة. لتقليل التكاليف، أوقف تشغيل الجهاز الافتراضي عندما لا تستخدمه، واحذفه عند الانتهاء من هذا المشروع.

    يمكنك ضبط جهازك الافتراضي ليُغلق تلقائيًا في وقت معين كل يوم. وهذا يعني أنه إذا نسيت إيقاف تشغيله، فلن تُحاسب على أكثر من الوقت حتى موعد الإغلاق التلقائي. استخدم الأمر التالي لضبط ذلك:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    استبدل `<vm_name>` باسم جهازك الافتراضي.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. سيعمل مصنّف الصور على هذا الجهاز الطرفي، ويستمع على المنفذ 80 (منفذ HTTP القياسي). تكون المنافذ الواردة محظورة افتراضيًا في الأجهزة الافتراضية، لذا ستحتاج إلى تمكين المنفذ 80. تُفعّل المنافذ في مجموعات أمان الشبكة، لذا عليك أولًا معرفة اسم مجموعة أمان الشبكة الخاصة بجهازك الافتراضي، ويمكنك العثور عليه باستخدام الأمر التالي:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    انسخ قيمة الحقل `Name` ‏.

1. شغّل الأمر التالي لإضافة قاعدة تفتح المنفذ 80 في مجموعة أمان الشبكة:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    استبدل `<nsg name>` باسم مجموعة أمان الشبكة من الخطوة السابقة.

### المهمة - إدارة جهازك الافتراضي لخفض التكاليف

1. عندما لا تستخدم جهازك الافتراضي، ينبغي إيقاف تشغيله. لإيقاف تشغيله، استخدم الأمر التالي:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    استبدل `<vm_name>` باسم جهازك الافتراضي.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. لإعادة تشغيل الجهاز الافتراضي، استخدم الأمر التالي:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    استبدل `<vm_name>` باسم جهازك الافتراضي.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->