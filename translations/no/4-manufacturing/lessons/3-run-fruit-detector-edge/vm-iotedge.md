# Opprett en virtuell maskin som kjører IoT Edge

I Azure kan du opprette en virtuell maskin – en datamaskin i skyen som du kan konfigurere slik du ønsker, og kjøre din egen programvare på.

> 💁 Du kan lese mer om virtuelle maskiner på [Wikipedia-siden om virtuelle maskiner](https://wikipedia.org/wiki/Virtual_machine).

## Oppgave – konfigurer en virtuell IoT Edge-maskin

1. Kjør følgende kommando for å opprette en VM der Azure IoT Edge allerede er forhåndsinstallert:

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

    Erstatt `<vm_name>` med et navn på denne virtuelle maskinen. Navnet må være unikt globalt, så bruk noe slikt som `fruit-quality-detector-vm-` med navnet ditt eller en annen verdi til slutt.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. Du trenger enten IP-adressen eller DNS-navnet til VM-en for å kalle bildek klassifisereren fra den. Kjør følgende kommando for å hente dette:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    Kopier enten `PublicIps` -feltet eller `Fqdns` -feltet.

1. VM-er koster penger. Da dette ble skrevet, kostet en DS1-VM omtrent $0,06 per time. For å holde kostnadene nede bør du slå av VM-en når du ikke bruker den, og slette den når du er ferdig med dette prosjektet.

    Du kan konfigurere VM-en slik at den slås av automatisk på et bestemt tidspunkt hver dag. Det betyr at hvis du glemmer å slå den av, blir du ikke fakturert for mer enn tiden fram til den automatiske avslutningen. Bruk følgende kommando for å angi dette:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    Erstatt `<vm_name>` med navnet på den virtuelle maskinen.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. Bildeklassifisereren kjører på denne edge-enheten og lytter på port 80 (standard HTTP-porten). Som standard er innkommende porter blokkert på virtuelle maskiner, så du må aktivere port 80. Porter aktiveres i nettverkssikkerhetsgrupper, så først må du finne navnet på nettverkssikkerhetsgruppen for VM-en. Du kan finne det med følgende kommando:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    Kopier verdien i `Name` -feltet.

1. Kjør følgende kommando for å legge til en regel som åpner port 80 i nettverkssikkerhetsgruppen:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    Erstatt `<nsg name>` med navnet på nettverkssikkerhetsgruppen fra forrige trinn.

### Oppgave – administrer VM-en for å redusere kostnadene

1. Når du ikke bruker VM-en, bør du slå den av. Bruk følgende kommando for å slå av VM-en:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    Erstatt `<vm_name>` med navnet på den virtuelle maskinen.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. Bruk følgende kommando for å starte VM-en på nytt:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    Erstatt `<vm_name>` med navnet på den virtuelle maskinen.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->