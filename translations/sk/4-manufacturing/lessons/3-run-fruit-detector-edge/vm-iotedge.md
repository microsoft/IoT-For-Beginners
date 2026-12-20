# Vytvorenie virtuálneho počítača so systémom IoT Edge

V Azure môžete vytvoriť virtuálny počítač – počítač v cloude, ktorý si môžete nakonfigurovať podľa svojich predstáv a spúšťať na ňom vlastný softvér.

> 💁 Viac informácií o virtuálnych počítačoch nájdete na [stránke Virtual Machine na Wikipédii](https://wikipedia.org/wiki/Virtual_machine).

## Úloha – nastavenie virtuálneho počítača so systémom IoT Edge

1. Spustite nasledujúci príkaz a vytvorte virtuálny počítač, v ktorom je už predinštalovaný Azure IoT Edge:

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

    Nahraďte `<vm_name>` názvom tohto virtuálneho počítača. Názov musí byť jedinečný na celom svete, preto použite napríklad `fruit-quality-detector-vm-` a na koniec pridajte svoje meno alebo inú hodnotu.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. Na zavolanie klasifikátora obrázkov z virtuálneho počítača budete potrebovať jeho IP adresu alebo názov DNS. Zistíte ich spustením nasledujúceho príkazu:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    Skopírujte hodnotu poľa `PublicIps` alebo poľa `Fqdns` .

1. Virtuálne počítače sú spoplatnené. V čase písania tohto textu stojí virtuálny počítač DS1 približne $0,06 za hodinu. Ak chcete znížiť náklady, vypnite virtuálny počítač, keď ho nepoužívate, a po dokončení tohto projektu ho odstráňte.

    Virtuálny počítač môžete nastaviť tak, aby sa každý deň automaticky vypol v určitom čase. Ak ho zabudnete vypnúť, nebude vám účtovaný poplatok za čas po jeho automatickom vypnutí. Nastavte to nasledujúcim príkazom:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    Nahraďte `<vm_name>` názvom svojho virtuálneho počítača.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. Klasifikátor obrázkov bude spustený na tomto okrajovom zariadení a bude počúvať na porte 80 (štandardnom porte HTTP). Predvolene sú prichádzajúce porty na virtuálnych počítačoch zablokované, preto budete musieť povoliť port 80. Porty sa povoľujú v skupinách zabezpečenia siete, takže najprv musíte zistiť názov skupiny zabezpečenia siete pre svoj virtuálny počítač. Nájdete ho pomocou nasledujúceho príkazu:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    Skopírujte hodnotu poľa `Name` .

1. Spustite nasledujúci príkaz a pridajte do skupiny zabezpečenia siete pravidlo na otvorenie portu 80:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    Nahraďte `<nsg name>` názvom skupiny zabezpečenia siete z predchádzajúceho kroku.

### Úloha – správa virtuálneho počítača na zníženie nákladov

1. Keď virtuálny počítač nepoužívate, mali by ste ho vypnúť. Vypnite ho nasledujúcim príkazom:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    Nahraďte `<vm_name>` názvom svojho virtuálneho počítača.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. Ak chcete virtuálny počítač znova spustiť, použite nasledujúci príkaz:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    Nahraďte `<vm_name>` názvom svojho virtuálneho počítača.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->