# Sukurkite virtualiąją mašiną, kurioje veikia IoT Edge

Azure galite sukurti virtualiąją mašiną – kompiuterį debesyje, kurį galite konfigūruoti kaip norite ir kuriame galite paleisti savo programinę įrangą.

> 💁 Daugiau apie virtualiąsias mašinas galite perskaityti [Vikipedijos virtualiosios mašinos puslapyje](https://wikipedia.org/wiki/Virtual_machine).

## Užduotis – nustatykite IoT Edge virtualiąją mašiną

1. Paleiskite šią komandą, kad sukurtumėte virtualiąją mašiną, kurioje Azure IoT Edge jau įdiegta:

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

    Pakeiskite `<vm_name>` virtualiosios mašinos pavadinimu. Jis turi būti unikalus visame pasaulyje, todėl naudokite ką nors panašaus į `fruit-quality-detector-vm-` ir pabaigoje pridėkite savo vardą arba kitą reikšmę.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. Norint iš jos iškviesti vaizdų klasifikatorių, reikės virtualiosios mašinos IP adreso arba DNS vardo. Vykdykite šią komandą, kad jį gautumėte:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    Nukopijuokite arba `PublicIps` lauko reikšmę, arba `Fqdns` lauko reikšmę.

1. Virtualiosios mašinos kainuoja. Rašymo metu DS1 virtualioji mašina kainuoja apie $0,06 per valandą. Norėdami sumažinti išlaidas, išjunkite virtualiąją mašiną, kai jos nenaudojate, ir ištrinkite ją, kai baigsite šį projektą.

    Galite sukonfigūruoti virtualiąją mašiną, kad ji kiekvieną dieną automatiškai išsijungtų nurodytu laiku. Tai reiškia, kad jei pamiršite ją išjungti, už naudojimąsi ja nebūsite apmokestinti ilgiau nei iki automatinio išjungimo. Norėdami tai nustatyti, naudokite šią komandą:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    Pakeiskite `<vm_name>` savo virtualiosios mašinos pavadinimu.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. Vaizdų klasifikatorius veiks šiame tinklo paribyje esančiame įrenginyje ir klausysis 80 prievado (standartinio HTTP prievado). Pagal numatytuosius nustatymus į virtualiąsias mašinas nukreiptas įeinantis srautas blokuojamas, todėl turėsite įjungti 80 prievadą. Prievadai įjungiami tinklo saugos grupėse, todėl pirmiausia turite sužinoti savo virtualiosios mašinos tinklo saugos grupės pavadinimą. Jį rasite vykdydami šią komandą:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    Nukopijuokite `Name` lauko reikšmę.

1. Vykdykite šią komandą, kad tinklo saugos grupėje pridėtumėte taisyklę, atveriančią 80 prievadą:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    Pakeiskite `<nsg name>` ankstesniame veiksme gautos tinklo saugos grupės pavadinimu.

### Užduotis – tvarkykite virtualiąją mašiną, kad sumažintumėte išlaidas

1. Kai nenaudojate virtualiosios mašinos, turėtumėte ją išjungti. Norėdami ją išjungti, naudokite šią komandą:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    Pakeiskite `<vm_name>` savo virtualiosios mašinos pavadinimu.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. Norėdami iš naujo paleisti virtualiąją mašiną, naudokite šią komandą:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    Pakeiskite `<vm_name>` savo virtualiosios mašinos pavadinimu.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->