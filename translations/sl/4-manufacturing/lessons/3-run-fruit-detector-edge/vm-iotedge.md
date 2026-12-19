# Ustvarite navidezni stroj z nameščenim IoT Edge

V Azure lahko ustvarite navidezni stroj – računalnik v oblaku, ki ga lahko konfigurirate po svojih željah in na njem izvajate lastno programsko opremo.

> 💁 Več o navideznih strojih si lahko preberete na strani [Navidezni stroj na Wikipediji](https://wikipedia.org/wiki/Virtual_machine).

## Naloga – nastavite navidezni stroj IoT Edge

1. Zaženite naslednji ukaz, da ustvarite navidezni stroj, v katerem je Azure IoT Edge že vnaprej nameščen:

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

    Zamenjajte `<vm_name>` z imenom tega navideznega stroja. Ime mora biti enolično na globalni ravni, zato uporabite na primer `fruit-quality-detector-vm-` na koncu pa dodajte svoje ime ali drugo vrednost.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. Za klic klasifikatorja slik iz navideznega stroja boste potrebovali njegov naslov IP ali ime DNS. Pridobite ga z naslednjim ukazom:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    Kopirajte vrednost polja `PublicIps` ali polja `Fqdns` .

1. Navidezni stroji so plačljivi. V času pisanja DS1 stane približno $0,06 na uro. Da zmanjšate stroške, navidezni stroj izklopite, ko ga ne uporabljate, po koncu tega projekta pa ga izbrišite.

    Navidezni stroj lahko nastavite tako, da se vsak dan samodejno izklopi ob določeni uri. Če ga pozabite izklopiti, vam tako ne bodo zaračunali več kot do časa samodejnega izklopa. To nastavite z naslednjim ukazom:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    Zamenjajte `<vm_name>` z imenom svojega navideznega stroja.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. Klasifikator slik bo deloval na tej robni napravi in poslušal na vratih 80 (standardnih vratih HTTP). Privzeto so dohodna vrata navideznih strojev blokirana, zato boste morali omogočiti vrata 80. Vrata omogočite v skupinah za omrežno varnost, zato morate najprej izvedeti ime skupine za omrežno varnost za svoj navidezni stroj. Poiščete ga lahko z naslednjim ukazom:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    Kopirajte vrednost polja `Name` .

1. Zaženite naslednji ukaz, da skupini za omrežno varnost dodate pravilo za odpiranje vrat 80:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    Zamenjajte `<nsg name>` z imenom skupine za omrežno varnost iz prejšnjega koraka.

### Naloga – upravljajte navidezni stroj in zmanjšajte stroške

1. Ko navideznega stroja ne uporabljate, ga izklopite. To storite z naslednjim ukazom:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    Zamenjajte `<vm_name>` z imenom svojega navideznega stroja.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. Za ponovni zagon navideznega stroja uporabite naslednji ukaz:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    Zamenjajte `<vm_name>` z imenom svojega navideznega stroja.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->