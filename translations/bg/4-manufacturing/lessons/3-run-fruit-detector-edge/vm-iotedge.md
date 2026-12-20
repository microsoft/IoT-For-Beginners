# Създаване на виртуална машина с IoT Edge

В Azure можете да създадете виртуална машина — компютър в облака, който можете да конфигурирате както пожелаете и да стартирате собствен софтуер на него.

> 💁 Можете да научите повече за виртуалните машини на страницата [„Virtual Machine“ в Wikipedia](https://wikipedia.org/wiki/Virtual_machine).

## Задача — настройване на виртуална машина с IoT Edge

1. Изпълнете следната команда, за да създадете виртуална машина, на която Azure IoT Edge вече е предварително инсталиран:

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

    Заменете `<vm_name>` с име за тази виртуална машина. То трябва да е уникално в световен мащаб, затова използвайте нещо като `fruit-quality-detector-vm-` с вашето име или друга стойност в края.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. Ще ви е необходим IP адресът или DNS името на виртуалната машина, за да извиквате класификатора на изображения от нея. Изпълнете следната команда, за да ги получите:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    Копирайте стойността на едно от полетата: `PublicIps` полето `Fqdns` или полето.

1. Виртуалните машини струват пари. Към момента на писане виртуална машина DS1 струва около $0,06 на час. За да намалите разходите, трябва да изключвате виртуалната машина, когато не я използвате, и да я изтриете, когато приключите с този проект.

    Можете да конфигурирате виртуалната си машина да се изключва автоматично в определен час всеки ден. Така, ако забравите да я изключите, няма да бъдете таксувани за повече от времето до автоматичното изключване. Използвайте следната команда, за да настроите това:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    Заменете `<vm_name>` с името на вашата виртуална машина.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. Класификаторът ви на изображения ще работи на това периферно устройство и ще слуша на порт 80 (стандартния HTTP порт). По подразбиране входящите портове на виртуалните машини са блокирани, затова ще трябва да разрешите порт 80. Портовете се разрешават в групите за мрежова защита, така че първо трябва да знаете името на групата за мрежова защита на вашата виртуална машина. Можете да го намерите със следната команда:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    Копирайте стойността на полето `Name` .

1. Изпълнете следната команда, за да добавите правило за отваряне на порт 80 в групата за мрежова защита:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    Заменете `<nsg name>` с името на групата за мрежова защита от предишната стъпка.

### Задача — управляване на виртуалната машина за намаляване на разходите

1. Когато не използвате виртуалната си машина, трябва да я изключите. За да я изключите, използвайте следната команда:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    Заменете `<vm_name>` с името на вашата виртуална машина.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. За да рестартирате виртуалната машина, използвайте следната команда:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    Заменете `<vm_name>` с името на вашата виртуална машина.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Отказ от отговорност**:
Този документ е преведен с помощта на AI преводачески услуга [Co-op Translator](https://github.com/Azure/co-op-translator). Въпреки че се стремим към точност, моля имайте предвид, че автоматизираните преводи могат да съдържат грешки или неточности. Оригиналният документ на неговия роден език трябва да се счита за авторитетен източник. За критична информация се препоръчва професионален човешки превод. Ние не носим отговорност за каквито и да е недоразумения или неправилни тълкувания, произтичащи от използването на този превод.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->