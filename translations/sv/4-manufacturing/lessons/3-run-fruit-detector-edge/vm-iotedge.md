# Skapa en virtuell dator med IoT Edge

I Azure kan du skapa en virtuell dator – en dator i molnet som du kan konfigurera precis som du vill och köra din egen programvara på.

> 💁 Du kan läsa mer om virtuella datorer på [Wikipedias sida om virtuella datorer](https://wikipedia.org/wiki/Virtual_machine).

## Uppgift – konfigurera en virtuell dator med IoT Edge

1. Kör följande kommando för att skapa en virtuell dator där Azure IoT Edge redan är förinstallerat:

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

    Ersätt `<vm_name>` med ett namn för den här virtuella datorn. Namnet måste vara unikt globalt, så använd något i stil med `fruit-quality-detector-vm-` med ditt namn eller ett annat värde i slutet.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. Du behöver antingen IP-adressen eller DNS-namnet för den virtuella datorn för att anropa bildklassificeraren därifrån. Kör följande kommando för att hämta det:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    Kopiera antingen värdet i fältet `PublicIps` eller i fältet `Fqdns` .

1. Virtuella datorer kostar pengar. När detta skrevs kostade en DS1-virtuell dator ungefär $0,06 per timme. För att hålla kostnaderna nere bör du stänga av den virtuella datorn när du inte använder den och ta bort den när du är klar med det här projektet.

    Du kan konfigurera den virtuella datorn så att den stängs av automatiskt vid en viss tid varje dag. Det innebär att du inte debiteras för mer än tiden fram till den automatiska avstängningen om du glömmer att stänga av den. Använd följande kommando för att ställa in detta:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    Ersätt `<vm_name>` med namnet på din virtuella dator.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. Bildklassificeraren körs på den här gränsenheten och lyssnar på port 80 (den vanliga HTTP-porten). Som standard är inkommande portar blockerade på virtuella datorer, så du måste aktivera port 80. Portar aktiveras i nätverkssäkerhetsgrupper, så först behöver du veta namnet på nätverkssäkerhetsgruppen för din virtuella dator. Du hittar det med följande kommando:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    Kopiera värdet i fältet `Name` .

1. Kör följande kommando för att lägga till en regel som öppnar port 80 i nätverkssäkerhetsgruppen:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    Ersätt `<nsg name>` med namnet på nätverkssäkerhetsgruppen från föregående steg.

### Uppgift – hantera den virtuella datorn för att minska kostnaderna

1. När du inte använder den virtuella datorn bör du stänga av den. Använd följande kommando för att stänga av den virtuella datorn:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    Ersätt `<vm_name>` med namnet på din virtuella dator.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. Använd följande kommando för att starta om den virtuella datorn:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    Ersätt `<vm_name>` med namnet på din virtuella dator.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->