# Opret en virtuel maskine med IoT Edge

I Azure kan du oprette en virtuel maskine – en computer i skyen, som du kan konfigurere, som du vil, og køre din egen software på.

> 💁 Du kan læse mere om virtuelle maskiner på [Wikipedia-siden om virtuelle maskiner](https://wikipedia.org/wiki/Virtual_machine).

## Opgave – konfigurer en virtuel IoT Edge-maskine

1. Kør følgende kommando for at oprette en VM, hvor Azure IoT Edge allerede er installeret:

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

    Erstat `<vm_name>` med et navn til denne virtuelle maskine. Navnet skal være globalt unikt, så brug noget i stil med `fruit-quality-detector-vm-` med dit navn eller en anden værdi til sidst.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. Du skal bruge enten IP-adressen eller DNS-navnet på VM'en for at kalde billedklassifikatoren fra den. Kør følgende kommando for at finde dette:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    Kopiér enten værdien fra feltet `PublicIps` eller feltet `Fqdns` .

1. VM'er koster penge. På tidspunktet for dette skriv koster en DS1-VM omkring $0,06 pr. time. For at holde omkostningerne nede bør du lukke VM'en, når du ikke bruger den, og slette den, når du er færdig med dette projekt.

    Du kan konfigurere VM'en til automatisk at lukke ned på et bestemt tidspunkt hver dag. Det betyder, at hvis du glemmer at lukke den ned, bliver du ikke faktureret for mere end tiden frem til den automatiske nedlukning. Brug følgende kommando til at indstille dette:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    Erstat `<vm_name>` med navnet på din virtuelle maskine.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. Din billedklassifikator kører på denne edge-enhed og lytter på port 80 (den almindelige HTTP-port). Som standard er indgående porte blokeret på virtuelle maskiner, så du skal aktivere port 80. Porte aktiveres i netværkssikkerhedsgrupper, så først skal du kende navnet på netværkssikkerhedsgruppen for din VM. Du kan finde det med følgende kommando:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    Kopiér værdien fra feltet `Name` .

1. Kør følgende kommando for at tilføje en regel, der åbner port 80 i netværkssikkerhedsgruppen:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    Erstat `<nsg name>` med navnet på netværkssikkerhedsgruppen fra det foregående trin.

### Opgave – administrer din VM for at reducere omkostningerne

1. Når du ikke bruger din VM, bør du lukke den ned. Brug følgende kommando til at lukke VM'en ned:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    Erstat `<vm_name>` med navnet på din virtuelle maskine.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. Brug følgende kommando til at genstarte VM'en:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    Erstat `<vm_name>` med navnet på din virtuelle maskine.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->