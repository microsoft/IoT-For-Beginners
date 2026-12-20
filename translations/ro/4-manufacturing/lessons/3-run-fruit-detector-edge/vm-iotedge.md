# Creați o mașină virtuală care rulează IoT Edge

În Azure, puteți crea o mașină virtuală — un computer în cloud pe care îl puteți configura după cum doriți și pe care puteți rula propriul software.

> 💁 Puteți citi mai multe despre mașinile virtuale pe [pagina Wikipedia despre mașinile virtuale](https://wikipedia.org/wiki/Virtual_machine).

## Sarcină — Configurați o mașină virtuală IoT Edge

1. Rulați următoarea comandă pentru a crea o mașină virtuală care are deja instalat Azure IoT Edge:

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

    Înlocuiți `<vm_name>` cu un nume pentru această mașină virtuală. Acesta trebuie să fie unic la nivel global, așa că folosiți ceva precum `fruit-quality-detector-vm-` urmat de numele dvs. sau de o altă valoare.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. Veți avea nevoie fie de adresa IP, fie de numele DNS al mașinii virtuale pentru a apela clasificatorul de imagini de pe aceasta. Rulați următoarea comandă pentru a obține această informație:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    Copiați fie valoarea câmpului `PublicIps` , fie valoarea câmpului `Fqdns` .

1. Mașinile virtuale costă bani. La momentul redactării, o mașină virtuală DS1 costă aproximativ $0,06 pe oră. Pentru a reduce costurile, ar trebui să opriți mașina virtuală atunci când nu o utilizați și să o ștergeți când ați terminat acest proiect.

    Puteți configura mașina virtuală să se închidă automat la o anumită oră în fiecare zi. Astfel, dacă uitați să o opriți, nu veți fi facturat pentru mai mult decât intervalul până la închiderea automată. Folosiți următoarea comandă pentru a configura acest lucru:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    Înlocuiți `<vm_name>` cu numele mașinii dvs. virtuale.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. Clasificatorul de imagini va rula pe acest dispozitiv edge și va asculta pe portul 80 (portul HTTP standard). În mod implicit, porturile de intrare ale mașinilor virtuale sunt blocate, așa că va trebui să activați portul 80. Porturile sunt activate în grupurile de securitate a rețelei, așadar mai întâi trebuie să aflați numele grupului de securitate a rețelei pentru mașina dvs. virtuală, pe care îl puteți găsi cu următoarea comandă:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    Copiați valoarea câmpului `Name` .

1. Rulați următoarea comandă pentru a adăuga o regulă care să deschidă portul 80 în grupul de securitate a rețelei:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    Înlocuiți `<nsg name>` cu numele grupului de securitate a rețelei din pasul anterior.

### Sarcină — Gestionați mașina virtuală pentru a reduce costurile

1. Când nu utilizați mașina virtuală, ar trebui să o opriți. Pentru a opri mașina virtuală, folosiți următoarea comandă:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    Înlocuiți `<vm_name>` cu numele mașinii dvs. virtuale.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. Pentru a reporni mașina virtuală, folosiți următoarea comandă:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    Înlocuiți `<vm_name>` cu numele mașinii dvs. virtuale.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->