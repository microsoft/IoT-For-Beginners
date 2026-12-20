# Створення віртуальної машини з IoT Edge

В Azure можна створити віртуальну машину — комп’ютер у хмарі, який можна налаштувати на власний розсуд і запускати на ньому своє програмне забезпечення.

> 💁 Докладніше про віртуальні машини можна прочитати на [сторінці «Віртуальна машина» у Вікіпедії](https://wikipedia.org/wiki/Virtual_machine).

## Завдання — налаштування віртуальної машини IoT Edge

1. Виконайте наведену нижче команду, щоб створити віртуальну машину з попередньо встановленим Azure IoT Edge:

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

    Замініть `<vm_name>` на назву цієї віртуальної машини. Вона має бути унікальною в усьому світі, тож використайте, наприклад, `fruit-quality-detector-vm-` і додайте в кінці своє ім’я або інше значення.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. Щоб викликати класифікатор зображень із віртуальної машини, вам знадобиться її IP-адреса або DNS-ім’я. Виконайте наведену нижче команду, щоб отримати їх:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    Скопіюйте значення одного з цих полів: `PublicIps` поля `Fqdns` або поля.

1. Використання віртуальних машин коштує грошей. На момент написання статті віртуальна машина DS1 коштує приблизно $0,06 долара за годину. Щоб зменшити витрати, вимикайте віртуальну машину, коли не користуєтеся нею, і видаліть її, коли завершите роботу над цим проєктом.

    Ви можете налаштувати автоматичне вимкнення віртуальної машини в певний час щодня. Це означає, що якщо ви забудете вимкнути її, з вас не стягуватимуть плату за час після автоматичного вимкнення. Виконайте наведену нижче команду, щоб налаштувати це:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    Замініть `<vm_name>` на назву вашої віртуальної машини.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. Класифікатор зображень працюватиме на цьому граничному пристрої та очікуватиме запитів на порту 80 (стандартному порту HTTP). За замовчуванням вхідні порти віртуальних машин заблоковані, тому потрібно відкрити порт 80. Порти відкриваються в групах мережевої безпеки, тож спершу потрібно дізнатися назву групи мережевої безпеки для вашої віртуальної машини. Її можна знайти за допомогою наведеної нижче команди:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    Скопіюйте значення поля `Name` .

1. Виконайте наведену нижче команду, щоб додати до групи мережевої безпеки правило, яке відкриває порт 80:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    Замініть `<nsg name>` на назву групи мережевої безпеки з попереднього кроку.

### Завдання — керування віртуальною машиною для зменшення витрат

1. Коли ви не користуєтеся віртуальною машиною, її слід вимкнути. Щоб вимкнути її, виконайте таку команду:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    Замініть `<vm_name>` на назву вашої віртуальної машини.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. Щоб перезапустити віртуальну машину, виконайте таку команду:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    Замініть `<vm_name>` на назву вашої віртуальної машини.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Відмова від відповідальності**:
Цей документ було перекладено за допомогою сервісу штучного інтелекту для перекладу [Co-op Translator](https://github.com/Azure/co-op-translator). Хоча ми прагнемо до точності, будь ласка, майте на увазі, що автоматичні переклади можуть містити помилки або неточності. Оригінальний документ рідною мовою слід вважати авторитетним джерелом. Для критично важливої інформації рекомендується професійний людський переклад. Ми не несемо відповідальності за будь-які непорозуміння або неправильні тлумачення, що виникли внаслідок використання цього перекладу.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->