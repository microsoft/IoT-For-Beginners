# Criar uma máquina virtual executando o IoT Edge

No Azure, você pode criar uma máquina virtual — um computador na nuvem que pode configurar da maneira que quiser e no qual pode executar seu próprio software.

> 💁 Você pode ler mais sobre máquinas virtuais na [página Máquina Virtual da Wikipédia](https://wikipedia.org/wiki/Virtual_machine).

## Tarefa - Configurar uma máquina virtual do IoT Edge

1. Execute o comando a seguir para criar uma VM que já tenha o Azure IoT Edge pré-instalado:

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

    Substitua `<vm_name>` por um nome para esta máquina virtual. Ele precisa ser exclusivo globalmente, então use algo como `fruit-quality-detector-vm-` com seu nome ou outro valor no final.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. Você precisará do endereço IP ou do nome DNS da VM para chamar o classificador de imagens a partir dela. Execute o comando a seguir para obter essas informações:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    Copie o valor do campo `PublicIps` ou do campo `Fqdns` .

1. As VMs custam dinheiro. No momento da redação deste texto, uma VM DS1 custa cerca de $0.06 por hora. Para reduzir os custos, desligue a VM quando não estiver usando-a e exclua-a quando terminar este projeto.

    Você pode configurar sua VM para desligar automaticamente em um determinado horário todos os dias. Assim, se você esquecer de desligá-la, não será cobrado por mais do que o período até o desligamento automático. Use o comando a seguir para configurar isso:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    Substitua `<vm_name>` pelo nome da sua máquina virtual.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. Seu classificador de imagens será executado neste dispositivo de borda, escutando na porta 80 (a porta HTTP padrão). Por padrão, as portas de entrada das máquinas virtuais são bloqueadas, então você precisará habilitar a porta 80. As portas são habilitadas nos grupos de segurança de rede, portanto, primeiro você precisa saber o nome do grupo de segurança de rede da sua VM, que pode ser encontrado com o comando a seguir:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    Copie o valor do campo `Name` .

1. Execute o comando a seguir para adicionar uma regra que abra a porta 80 no grupo de segurança de rede:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    Substitua `<nsg name>` pelo nome do grupo de segurança de rede da etapa anterior.

### Tarefa - Gerenciar sua VM para reduzir custos

1. Quando não estiver usando sua VM, desligue-a. Para desligar a VM, use o comando a seguir:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    Substitua `<vm_name>` pelo nome da sua máquina virtual.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. Para reiniciar a VM, use o comando a seguir:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    Substitua `<vm_name>` pelo nome da sua máquina virtual.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido usando o serviço de tradução por IA [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, por favor, esteja ciente de que traduções automatizadas podem conter erros ou imprecisões. O documento original em seu idioma nativo deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas decorrentes do uso desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->