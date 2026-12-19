# Unda mashine pepe inayoendesha IoT Edge

Katika Azure, unaweza kuunda mashine pepe—kompyuta iliyo kwenye wingu unayoweza kuisanidi upendavyo na kuendesha programu zako mwenyewe.

> 💁 Unaweza kusoma zaidi kuhusu mashine pepe kwenye [Ukurasa wa Virtual Machine kwenye Wikipedia](https://wikipedia.org/wiki/Virtual_machine).

## Kazi - Sanidi mashine pepe ya IoT Edge

1. Endesha amri ifuatayo ili kuunda VM ambayo Azure IoT Edge tayari imesakinishwa awali:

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

    Badilisha `<vm_name>` kwa jina la mashine hii pepe. Jina hili lazima liwe la kipekee duniani kote, kwa hiyo tumia kitu kama `fruit-quality-detector-vm-` kisha uongeze jina lako au thamani nyingine mwishoni.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. Utahitaji anwani ya IP au jina la DNS la VM ili kuita kiainishaji picha kutoka humo. Endesha amri ifuatayo ili kupata mojawapo ya hizi:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    Nakili thamani ya sehemu ya `PublicIps` au sehemu ya `Fqdns` .

1. VM zinagharimu pesa. Wakati wa kuandika, VM ya DS1 inagharimu takriban $kwa saa. Ili kupunguza gharama, unapaswa kuzima VM usipoitumia, na kuifuta ukimaliza mradi huu.

    Unaweza kusanidi VM yako izime kiotomatiki kwa wakati fulani kila siku. Hii ina maana kwamba ukisahau kuizima, hutatozwa kwa muda unaozidi ule wa kusubiri izime kiotomatiki. Tumia amri ifuatayo kuweka mpangilio huu:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    Badilisha `<vm_name>` kwa jina la mashine pepe yako.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. Kiainishaji picha chako kitakuwa kinaendeshwa kwenye kifaa hiki cha edge, kikisikiliza kwenye porti ya 80 (porti ya kawaida ya HTTP). Kwa chaguo-msingi, porti zinazoingia kwenye mashine pepe zimezuiwa, kwa hiyo utahitaji kuwezesha porti ya 80. Porti huwezeshwa kwenye vikundi vya usalama wa mtandao, kwa hiyo kwanza unahitaji kujua jina la kikundi cha usalama wa mtandao cha VM yako, ambalo unaweza kupata kwa amri ifuatayo:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    Nakili thamani ya sehemu ya `Name` .

1. Endesha amri ifuatayo ili kuongeza sheria ya kufungua porti ya 80 kwenye kikundi cha usalama wa mtandao:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    Badilisha `<nsg name>` kwa jina la kikundi cha usalama wa mtandao kutoka hatua iliyotangulia.

### Kazi - dhibiti VM yako ili kupunguza gharama

1. Usipotumia VM yako, unapaswa kuizima. Ili kuzima VM, tumia amri ifuatayo:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    Badilisha `<vm_name>` kwa jina la mashine pepe yako.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. Ili kuwasha tena VM, tumia amri ifuatayo:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    Badilisha `<vm_name>` kwa jina la mashine pepe yako.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->