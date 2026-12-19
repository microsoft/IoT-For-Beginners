# Vytvoření virtuálního počítače se systémem IoT Edge

V Azure můžete vytvořit virtuální počítač – počítač v cloudu, který si můžete nakonfigurovat podle svých představ a spouštět na něm vlastní software.

> 💁 Více o virtuálních počítačích si můžete přečíst na [stránce Virtual Machine na Wikipedii](https://wikipedia.org/wiki/Virtual_machine).

## Úkol – nastavení virtuálního počítače IoT Edge

1. Spuštěním následujícího příkazu vytvoříte virtuální počítač, na kterém je už předinstalovaný Azure IoT Edge:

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

    Nahraďte `<vm_name>` názvem tohoto virtuálního počítače. Název musí být jedinečný v celém světě, proto použijte například `fruit-quality-detector-vm-` a na konec přidejte své jméno nebo jinou hodnotu.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. Abyste z virtuálního počítače mohli zavolat klasifikátor obrázků, budete potřebovat jeho IP adresu nebo název DNS. Zjistíte je spuštěním následujícího příkazu:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    Zkopírujte hodnotu buď z pole `PublicIps` nebo z pole `Fqdns` .

1. Virtuální počítače jsou placené. V době psaní tohoto textu stojí virtuální počítač DS1 přibližně $0,06 za hodinu. Abyste snížili náklady, vypínejte virtuální počítač, když ho nepoužíváte, a po dokončení tohoto projektu ho odstraňte.

    Virtuální počítač můžete nakonfigurovat tak, aby se každý den automaticky vypnul v určitou dobu. Pokud ho zapomenete vypnout, nebudou vám tak účtovány poplatky za dobu delší než do automatického vypnutí. Nastavte to následujícím příkazem:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    Nahraďte `<vm_name>` názvem svého virtuálního počítače.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. Klasifikátor obrázků poběží na tomto okrajovém zařízení a bude naslouchat na portu 80 (standardním portu HTTP). Ve výchozím nastavení mají virtuální počítače blokované příchozí porty, takže budete muset povolit port 80. Porty se povolují ve skupinách zabezpečení sítě, proto nejprve potřebujete zjistit název skupiny zabezpečení sítě pro svůj virtuální počítač. Najdete ho spuštěním následujícího příkazu:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    Zkopírujte hodnotu pole `Name` .

1. Spuštěním následujícího příkazu přidáte do skupiny zabezpečení sítě pravidlo, které otevře port 80:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    Nahraďte `<nsg name>` názvem skupiny zabezpečení sítě z předchozího kroku.

### Úkol – správa virtuálního počítače za účelem snížení nákladů

1. Když virtuální počítač nepoužíváte, měli byste ho vypnout. Vypnete ho následujícím příkazem:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    Nahraďte `<vm_name>` názvem svého virtuálního počítače.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. Virtuální počítač znovu spustíte následujícím příkazem:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    Nahraďte `<vm_name>` názvem svého virtuálního počítače.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->