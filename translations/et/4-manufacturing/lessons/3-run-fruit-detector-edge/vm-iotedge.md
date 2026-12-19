# Loo virtuaalmasin, kus töötab IoT Edge

Azure'is saad luua virtuaalmasina ehk pilves asuva arvuti, mida saad konfigureerida just nii, nagu soovid, ja kus saad käitada oma tarkvara.

> 💁 Virtuaalmasinate kohta saad rohkem lugeda [Wikipedia virtuaalmasinate lehelt](https://wikipedia.org/wiki/Virtual_machine).

## Ülesanne – IoT Edge'i virtuaalmasina seadistamine

1. Käivita järgmine käsk, et luua virtuaalmasin, kuhu Azure IoT Edge on juba eelinstallitud:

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

    Asenda `<vm_name>` selle virtuaalmasina nimega. Nimi peab olema kogu maailmas kordumatu, seega kasuta näiteks `fruit-quality-detector-vm-` ja lisa lõppu oma nimi või mõni muu väärtus.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. Pildiklassifikaatori käivitamiseks vajad virtuaalmasina IP-aadressi või DNS-nime. Selle hankimiseks käivita järgmine käsk:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    Jäta meelde kas `PublicIps` välja väärtus või `Fqdns` välja väärtus.

1. Virtuaalmasinad on tasulised. Selle teksti kirjutamise ajal maksab DS1 virtuaalmasin umbes $0,06 tunnis. Kulude vähendamiseks peaksid virtuaalmasina kasutamise lõppedes selle välja lülitama ning pärast projekti lõpetamist kustutama.

    Saad seadistada virtuaalmasina iga päev kindlal ajal automaatselt välja lülituma. Nii ei pea sa muretsema, kui unustad selle ise välja lülitada – tasu võetakse vaid automaatse väljalülitamiseni kulunud aja eest. Kasuta selle seadistamiseks järgmist käsku:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    Asenda `<vm_name>` oma virtuaalmasina nimega.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. Sinu pildiklassifikaator töötab selles servaseadmes ja kuulab pordil 80 (standardsel HTTP-pordil). Vaikimisi on virtuaalmasinate sissetulevad pordid blokeeritud, seega pead avama pordi 80. Porte saab avada võrguturberühmades, nii et kõigepealt pead teadma oma virtuaalmasina võrguturberühma nime. Selle leiad järgmise käsuga:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    Kopeeri välja `Name` väärtus.

1. Pordi 80 avamiseks võrguturberühmas lisa järgmise käsuga reegel:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    Asenda `<nsg name>` eelmises etapis leitud võrguturberühma nimega.

### Ülesanne – halda virtuaalmasinat kulude vähendamiseks

1. Kui sa virtuaalmasinat ei kasuta, peaksid selle välja lülitama. Virtuaalmasina väljalülitamiseks kasuta järgmist käsku:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    Asenda `<vm_name>` oma virtuaalmasina nimega.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. Virtuaalmasina taaskäivitamiseks kasuta järgmist käsku:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    Asenda `<vm_name>` oma virtuaalmasina nimega.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->