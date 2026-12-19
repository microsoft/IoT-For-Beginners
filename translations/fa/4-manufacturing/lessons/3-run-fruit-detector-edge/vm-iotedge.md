# ایجاد یک ماشین مجازی با IoT Edge

در Azure می‌توانید یک ماشین مجازی ایجاد کنید؛ رایانه‌ای در فضای ابری که می‌توانید آن را به هر شکلی که می‌خواهید پیکربندی کنید و نرم‌افزار خود را روی آن اجرا کنید.

> 💁 می‌توانید دربارهٔ ماشین‌های مجازی بیشتر در صفحهٔ [ماشین مجازی در ویکی‌پدیا](https://wikipedia.org/wiki/Virtual_machine).

## وظیفه - راه‌اندازی یک ماشین مجازی IoT Edge

1. برای ایجاد یک ماشین مجازی که Azure IoT Edge از پیش روی آن نصب شده است، فرمان زیر را اجرا کنید:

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

    جایگزین کنید `<vm_name>` با نامی برای این ماشین مجازی. این نام باید در سراسر جهان یکتا باشد، بنابراین از چیزی مانند `fruit-quality-detector-vm-` به‌همراه نام خود یا مقدار دیگری در انتها استفاده کنید.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. برای فراخوانی دسته‌بند تصویر از ماشین مجازی، به نشانی IP یا نام DNS آن نیاز دارید. برای دریافت این مقدار، فرمان زیر را اجرا کنید:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    از یکی از این موارد رونوشتی بردارید: فیلد `PublicIps` ، یا فیلد `Fqdns` .

1. ماشین‌های مجازی هزینه دارند. در زمان نگارش این متن، هزینهٔ یک ماشین مجازی DS1 حدود $۰٫۰۶ در ساعت است. برای کاهش هزینه‌ها، وقتی از ماشین مجازی استفاده نمی‌کنید آن را خاموش کنید و پس از پایان این پروژه آن را حذف کنید.

    می‌توانید ماشین مجازی خود را طوری پیکربندی کنید که هر روز در زمان مشخصی به‌طور خودکار خاموش شود. بنابراین اگر فراموش کنید آن را خاموش کنید، هزینهٔ شما از مدت‌زمان تا خاموش‌شدن خودکار بیشتر نخواهد شد. برای تنظیم آن، از فرمان زیر استفاده کنید:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    جایگزین کنید `<vm_name>` با نام ماشین مجازی خود.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. دسته‌بند تصویر شما روی این دستگاه لبه اجرا خواهد شد و روی درگاه ۸۰ گوش می‌دهد (درگاه استاندارد HTTP). به‌طور پیش‌فرض، درگاه‌های ورودی ماشین‌های مجازی مسدود هستند؛ بنابراین باید درگاه ۸۰ را فعال کنید. درگاه‌ها در گروه‌های امنیت شبکه فعال می‌شوند، پس ابتدا باید نام گروه امنیت شبکهٔ ماشین مجازی خود را بدانید؛ می‌توانید آن را با فرمان زیر پیدا کنید:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    مقدار فیلد `Name` را کپی کنید.

1. برای افزودن قاعده‌ای جهت بازکردن درگاه ۸۰ در گروه امنیت شبکه، فرمان زیر را اجرا کنید:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    جایگزین کنید `<nsg name>` با نام گروه امنیت شبکه از مرحلهٔ قبلی.

### وظیفه - مدیریت ماشین مجازی برای کاهش هزینه‌ها

1. وقتی از ماشین مجازی خود استفاده نمی‌کنید، باید آن را خاموش کنید. برای خاموش‌کردن ماشین مجازی، از فرمان زیر استفاده کنید:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    جایگزین کنید `<vm_name>` با نام ماشین مجازی خود.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. برای راه‌اندازی دوبارهٔ ماشین مجازی، از فرمان زیر استفاده کنید:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    جایگزین کنید `<vm_name>` با نام ماشین مجازی خود.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->