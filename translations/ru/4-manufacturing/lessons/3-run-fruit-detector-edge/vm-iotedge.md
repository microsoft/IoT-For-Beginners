# Создание виртуальной машины с IoT Edge

В Azure можно создать виртуальную машину — компьютер в облаке, который можно настроить по своему усмотрению и запускать на нём собственное программное обеспечение.

> 💁 Подробнее о виртуальных машинах можно прочитать на странице [Виртуальная машина в Википедии](https://wikipedia.org/wiki/Virtual_machine).

## Задание — настройка виртуальной машины IoT Edge

1. Выполните следующую команду, чтобы создать виртуальную машину с уже установленным Azure IoT Edge:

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

    Замените `<vm_name>` на название этой виртуальной машины. Оно должно быть уникальным во всём мире, поэтому используйте, например, `fruit-quality-detector-vm-` и добавьте в конце своё имя или другое значение.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. Чтобы вызвать классификатор изображений с этой виртуальной машины, вам понадобится её IP-адрес или DNS-имя. Выполните следующую команду, чтобы получить эти данные:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    Скопируйте значение поля `PublicIps` или поля `Fqdns` поля.

1. Использование виртуальных машин платное. На момент написания DS1 стоит примерно $0.06 в час. Чтобы сократить расходы, выключайте виртуальную машину, когда не используете её, и удалите её, когда закончите работу над проектом.

    Можно настроить автоматическое выключение виртуальной машины в определённое время каждый день. Если вы забудете выключить её самостоятельно, плата будет начисляться только до момента автоматического выключения. Выполните следующую команду, чтобы настроить его:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    Замените `<vm_name>` на имя виртуальной машины.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. Классификатор изображений будет работать на этом периферийном устройстве и принимать запросы на порту 80 (стандартный порт HTTP). По умолчанию входящие порты виртуальных машин заблокированы, поэтому вам нужно открыть порт 80. Порты открываются в группах сетевой безопасности. Сначала нужно узнать имя группы сетевой безопасности для вашей виртуальной машины. Его можно найти с помощью следующей команды:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    Скопируйте значение поля `Name` поля.

1. Выполните следующую команду, чтобы добавить в группу сетевой безопасности правило, открывающее порт 80:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    Замените `<nsg name>` на имя группы сетевой безопасности из предыдущего шага.

### Задание — управление виртуальной машиной для сокращения расходов

1. Когда вы не используете виртуальную машину, выключайте её. Чтобы выключить её, выполните следующую команду:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    Замените `<vm_name>` на имя виртуальной машины.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. Чтобы перезапустить виртуальную машину, выполните следующую команду:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    Замените `<vm_name>` на имя виртуальной машины.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от ответственности**:
Этот документ был переведен с использованием сервиса машинного перевода [Co-op Translator](https://github.com/Azure/co-op-translator). Несмотря на наши усилия по обеспечению точности, имейте в виду, что автоматический перевод может содержать ошибки или неточности. Оригинальный документ на его исходном языке следует считать авторитетным источником. Для получения критически важной информации рекомендуется обратиться к профессиональному человеческому переводу. Мы не несем ответственности за любые недоразумения или неправильные толкования, возникшие в результате использования этого перевода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->