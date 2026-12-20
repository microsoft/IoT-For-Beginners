# Criar uma máquina virtual com o IoT Edge

No Azure, pode criar uma máquina virtual — um computador na cloud que pode configurar da forma que quiser e no qual pode executar o seu próprio software.

> 💁 Pode ler mais sobre máquinas virtuais na [página Máquina Virtual da Wikipédia](https://wikipedia.org/wiki/Virtual_machine).

## Tarefa - Configurar uma máquina virtual com IoT Edge

1. Execute o seguinte comando para criar uma VM que já tem o Azure IoT Edge pré-instalado:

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

    Substitua `<vm_name>` por um nome para esta máquina virtual. Tem de ser globalmente exclusivo, por isso use algo como `fruit-quality-detector-vm-` com o seu nome ou outro valor no final.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. Vai precisar do endereço IP ou do nome DNS da VM para chamar o classificador de imagens a partir dela. Execute o seguinte comando para obter esta informação:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    Copie o valor do campo `PublicIps` ou do campo `Fqdns` .

1. As VMs têm custos. À data da redação deste texto, uma VM DS1 custa cerca de $0,06 por hora. Para reduzir os custos, deve desligar a VM quando não a estiver a utilizar e eliminá-la quando terminar este projeto.

    Pode configurar a VM para se desligar automaticamente a uma determinada hora todos os dias. Assim, se se esquecer de a desligar, não lhe será cobrado mais do que até à hora do encerramento automático. Utilize o seguinte comando para configurar esta opção:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    Substitua `<vm_name>` pelo nome da sua máquina virtual.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. O classificador de imagens será executado neste dispositivo de edge, à escuta na porta 80 (a porta HTTP padrão). Por predefinição, as portas de entrada das máquinas virtuais estão bloqueadas, por isso terá de ativar a porta 80. As portas são ativadas em grupos de segurança de rede; por isso, primeiro tem de saber o nome do grupo de segurança de rede da VM, que pode obter com o seguinte comando:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    Copie o valor do campo `Name` .

1. Execute o seguinte comando para adicionar uma regra que abra a porta 80 no grupo de segurança de rede:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    Substitua `<nsg name>` pelo nome do grupo de segurança de rede do passo anterior.

### Tarefa - Gerir a VM para reduzir os custos

1. Quando não estiver a utilizar a VM, deve desligá-la. Para desligar a VM, utilize o seguinte comando:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    Substitua `<vm_name>` pelo nome da sua máquina virtual.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. Para reiniciar a VM, utilize o seguinte comando:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    Substitua `<vm_name>` pelo nome da sua máquina virtual.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Aviso Legal**:
Este documento foi traduzido utilizando o serviço de tradução automática [Co-op Translator](https://github.com/Azure/co-op-translator). Embora nos esforcemos pela precisão, esteja ciente de que traduções automáticas podem conter erros ou imprecisões. O documento original na sua língua nativa deve ser considerado a fonte autorizada. Para informações críticas, recomenda-se tradução profissional humana. Não nos responsabilizamos por quaisquer mal-entendidos ou interpretações incorretas resultantes da utilização desta tradução.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->