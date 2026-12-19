# Luo IoT Edgeä käyttävä virtuaalikone

Azuressa voit luoda virtuaalikoneen – pilvessä olevan tietokoneen, jonka voit määrittää haluamallasi tavalla ja jossa voit suorittaa omia ohjelmistoja.

> 💁 Voit lukea lisää virtuaalikoneista [Wikipedian virtuaalikonesivulta](https://wikipedia.org/wiki/Virtual_machine).

## Tehtävä – IoT Edge -virtuaalikoneen määrittäminen

1. Luo valmiiksi asennettu Azure IoT Edge -virtuaalikone suorittamalla seuraava komento:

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

    Korvaa `<vm_name>` tämän virtuaalikoneen nimellä. Nimen on oltava maailmanlaajuisesti yksilöllinen, joten käytä esimerkiksi nimeä `fruit-quality-detector-vm-` ja lisää loppuun oma nimesi tai jokin muu arvo.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. Tarvitset virtuaalikoneen IP-osoitteen tai DNS-nimen, jotta voit kutsua kuvantunnistinta sieltä. Hae se suorittamalla seuraava komento:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    Kopioi joko `PublicIps` -kentän tai `Fqdns` -kentän arvo.

1. Virtuaalikoneet maksavat. Kirjoitushetkellä DS1-virtuaalikone maksaa noin $0.06 tunnissa. Pidä kustannukset kurissa sammuttamalla virtuaalikone, kun et käytä sitä, ja poistamalla se, kun projekti on valmis.

    Voit määrittää virtuaalikoneen sammumaan automaattisesti tiettyyn aikaan joka päivä. Jos unohdat sammuttaa sen, sinua ei tällöin veloiteta automaattisen sammutuksen jälkeiseltä ajalta. Määritä tämä suorittamalla seuraava komento:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    Korvaa `<vm_name>` virtuaalikoneesi nimellä.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. Kuvantunnistin toimii tässä reunalaitteessa ja kuuntelee porttia 80 (HTTP:n vakiportti). Virtuaalikoneiden saapuvat portit on oletusarvoisesti estetty, joten sinun on otettava portti 80 käyttöön. Portit otetaan käyttöön verkkosuojausryhmissä, joten sinun on ensin selvitettävä virtuaalikoneesi verkkosuojausryhmän nimi. Voit etsiä sen seuraavalla komennolla:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    Kopioi `Name` -kentän arvo.

1. Avaa portti 80 verkkosuojausryhmässä lisäämällä sääntö suorittamalla seuraava komento:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    Korvaa `<nsg name>` edellisessä vaiheessa saamallasi verkkosuojausryhmän nimellä.

### Tehtävä – virtuaalikoneen hallinta kustannusten pienentämiseksi

1. Sammuta virtuaalikone, kun et käytä sitä. Sammuta se suorittamalla seuraava komento:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    Korvaa `<vm_name>` virtuaalikoneesi nimellä.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. Käynnistä virtuaalikone uudelleen suorittamalla seuraava komento:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    Korvaa `<vm_name>` virtuaalikoneesi nimellä.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vastuuvapauslauseke**:
Tämä asiakirja on käännetty käyttämällä tekoälypohjaista käännöspalvelua [Co-op Translator](https://github.com/Azure/co-op-translator). Vaikka pyrimme tarkkuuteen, otathan huomioon, että automaattiset käännökset saattavat sisältää virheitä tai epätarkkuuksia. Alkuperäinen asiakirja sen alkuperäiskielellä on virallinen lähde. Tärkeissä asioissa suositellaan ammattimaista ihmiskäännöstä. Emme ole vastuussa tämän käännöksen käytöstä aiheutuvista väärinymmärryksistä tai tulkinnoista.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->