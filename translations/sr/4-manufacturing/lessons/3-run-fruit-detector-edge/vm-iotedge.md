# Направите виртуелну машину на којој ради IoT Edge

У услузи Azure можете да направите виртуелну машину — рачунар у облаку који можете да конфигуришете како желите и на њему покрећете сопствени софтвер.

> 💁 Више о виртуелним машинама можете да прочитате на страници [Страница о виртуелним машинама на Википедији](https://wikipedia.org/wiki/Virtual_machine).

## Задатак — Подесите виртуелну машину за IoT Edge

1. Покрените следећу команду да бисте направили ВМ на којој је Azure IoT Edge већ унапред инсталиран:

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

    Замените `<vm_name>` именом ове виртуелне машине. Оно мора да буде јединствено у целом свету, па употребите нешто попут `fruit-quality-detector-vm-` са својим именом или другом вредношћу на крају.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. Потребна вам је или IP адреса или DNS име ВМ-а да бисте са ње позвали класификатор слика. Покрените следећу команду да бисте их добили:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    Копирајте вредност било поља `PublicIps` или поља `Fqdns` поља.

1. ВМ-ови коштају. У време писања овог текста, DS1 ВМ кошта око $0.06 на сат. Да бисте смањили трошкове, искључите ВМ када је не користите и избришите је када завршите овај пројекат.

    Можете да конфигуришете ВМ да се аутоматски искључује у одређено време сваког дана. То значи да вам, ако заборавите да је искључите, неће бити наплаћено више од периода до аутоматског искључивања. Користите следећу команду да бисте то подесили:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    Замените `<vm_name>` именом своје виртуелне машине.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. Ваш класификатор слика ће радити на овом рубном уређају и ослушкивати порт 80 (стандардни HTTP порт). Подразумевано, долазни портови су блокирани на виртуелним машинама, па ћете морати да омогућите порт 80. Портови се омогућавају у групама мрежне безбедности, па прво треба да сазнате назив групе мрежне безбедности за вашу ВМ, што можете да урадите помоћу следеће команде:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    Копирајте вредност поља `Name` поља.

1. Покрените следећу команду да бисте додали правило за отварање порта 80 у групи мрежне безбедности:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    Замените `<nsg name>` именом групе мрежне безбедности из претходног корака.

### Задатак — Управљајте ВМ-ом да бисте смањили трошкове

1. Када не користите ВМ, требало би да је искључите. Да бисте искључили ВМ, користите следећу команду:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    Замените `<vm_name>` именом своје виртуелне машине.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. Да бисте поново покренули ВМ, користите следећу команду:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    Замените `<vm_name>` именом своје виртуелне машине.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->