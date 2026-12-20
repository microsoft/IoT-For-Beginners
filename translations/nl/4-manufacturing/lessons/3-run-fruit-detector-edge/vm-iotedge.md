# Een virtuele machine maken waarop IoT Edge draait

In Azure kunt u een virtuele machine maken: een computer in de cloud die u naar wens kunt configureren en waarop u uw eigen software kunt uitvoeren.

> 💁 Lees meer over virtuele machines op de [Wikipedia-pagina over virtuele machines](https://wikipedia.org/wiki/Virtual_machine).

## Taak - een IoT Edge-virtuele machine instellen

1. Voer de volgende opdracht uit om een VM te maken waarop Azure IoT Edge al is geïnstalleerd:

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

    Vervang `<vm_name>` door een naam voor deze virtuele machine. Deze moet wereldwijd uniek zijn, dus gebruik iets als `fruit-quality-detector-vm-` met je naam of een andere waarde erachter.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. U hebt het IP-adres of de DNS-naam van de VM nodig om de afbeeldingsclassifier vanaf die VM aan te roepen. Voer de volgende opdracht uit om deze op te halen:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    Kopieer de waarde van het veld `PublicIps` of het veld `Fqdns` .

1. VM's kosten geld. Op het moment van schrijven kost een DS1-VM ongeveer $0.06 per uur. Houd de kosten laag door de VM af te sluiten wanneer u deze niet gebruikt en te verwijderen wanneer u klaar bent met dit project.

    U kunt uw VM zo configureren dat deze elke dag op een bepaald tijdstip automatisch wordt afgesloten. Als u vergeet de VM af te sluiten, betaalt u dan niet voor meer dan de tijd tot de automatische afsluiting. Gebruik de volgende opdracht om dit in te stellen:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    Vervang `<vm_name>` door de naam van uw virtuele machine.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. Uw afbeeldingsclassifier draait op dit edge-apparaat en luistert op poort 80 (de standaard-HTTP-poort). Virtuele machines blokkeren standaard inkomende poorten, dus u moet poort 80 inschakelen. Poorten worden ingeschakeld in netwerkbeveiligingsgroepen. Daarom moet u eerst de naam weten van de netwerkbeveiligingsgroep voor uw VM. U kunt deze met de volgende opdracht vinden:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    Kopieer de waarde van het veld `Name` .

1. Voer de volgende opdracht uit om een regel toe te voegen waarmee poort 80 wordt geopend in de netwerkbeveiligingsgroep:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    Vervang `<nsg name>` door de naam van de netwerkbeveiligingsgroep uit de vorige stap.

### Taak - uw VM beheren om de kosten te verlagen

1. Wanneer u uw VM niet gebruikt, moet u deze afsluiten. Gebruik de volgende opdracht om de VM af te sluiten:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    Vervang `<vm_name>` door de naam van uw virtuele machine.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. Gebruik de volgende opdracht om de VM opnieuw op te starten:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    Vervang `<vm_name>` door de naam van uw virtuele machine.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->