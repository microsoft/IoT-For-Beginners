# Stvaranje virtualnog stroja sa sustavom IoT Edge

U Azureu možete stvoriti virtualni stroj — računalo u oblaku koje možete konfigurirati kako god želite i na njemu pokretati vlastiti softver.

> 💁 Više o virtualnim strojevima možete pročitati na stranici [Virtualni stroj na Wikipediji](https://wikipedia.org/wiki/Virtual_machine).

## Zadatak — postavljanje virtualnog stroja sa sustavom IoT Edge

1. Pokrenite sljedeću naredbu da biste stvorili virtualni stroj na kojem je Azure IoT Edge već instaliran:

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

    Zamijenite `<vm_name>` nazivom za ovaj virtualni stroj. Naziv mora biti globalno jedinstven, stoga upotrijebite nešto poput `fruit-quality-detector-vm-` svojeg imena ili neku drugu vrijednost na kraju.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. Trebat će vam IP adresa ili DNS naziv virtualnog stroja da biste s njega pozvali klasifikator slika. Pokrenite sljedeću naredbu da biste to saznali:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    Zabilježite vrijednost polja `PublicIps` ili polja `Fqdns` .

1. Virtualni strojevi koštaju. U trenutku pisanja ovog teksta virtualni stroj DS1 košta oko $0,06 po satu. Da biste smanjili troškove, isključite virtualni stroj kada ga ne upotrebljavate i izbrišite ga kada završite s ovim projektom.

    Virtualni stroj možete konfigurirati tako da se automatski isključuje u određeno vrijeme svakog dana. Tako vam se, ako ga zaboravite isključiti, neće naplatiti više od vremena do automatskog isključivanja. Pokrenite sljedeću naredbu da biste to postavili:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    Zamijenite `<vm_name>` nazivom svojeg virtualnog stroja.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. Klasifikator slika pokretat će se na ovom rubnom uređaju i slušati na priključku 80 (standardnom HTTP priključku). Prema zadanim postavkama dolazni su priključci na virtualnim strojevima blokirani, pa ćete morati omogućiti priključak 80. Priključci se omogućuju u grupama za mrežnu sigurnost, stoga prvo morate saznati naziv grupe za mrežnu sigurnost svojeg virtualnog stroja. To možete učiniti sljedećom naredbom:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    Kopirajte vrijednost polja `Name` .

1. Pokrenite sljedeću naredbu da biste u grupu za mrežnu sigurnost dodali pravilo kojim se otvara priključak 80:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    Zamijenite `<nsg name>` nazivom grupe za mrežnu sigurnost iz prethodnog koraka.

### Zadatak — upravljanje virtualnim strojem radi smanjenja troškova

1. Kada ne upotrebljavate virtualni stroj, trebali biste ga isključiti. Da biste ga isključili, upotrijebite sljedeću naredbu:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    Zamijenite `<vm_name>` nazivom svojeg virtualnog stroja.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. Da biste ponovno pokrenuli virtualni stroj, upotrijebite sljedeću naredbu:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    Zamijenite `<vm_name>` nazivom svojeg virtualnog stroja.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->