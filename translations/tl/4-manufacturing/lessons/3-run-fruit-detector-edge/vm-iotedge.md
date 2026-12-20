# Gumawa ng virtual machine na nagpapatakbo ng IoT Edge

Sa Azure, maaari kang gumawa ng virtual machine—isang computer sa cloud na maaari mong i-configure sa anumang paraang gusto mo at patakbuhin dito ang sarili mong software.

> 💁 Maaari kang magbasa pa tungkol sa mga virtual machine sa [pahina ng Virtual Machine sa Wikipedia](https://wikipedia.org/wiki/Virtual_machine).

## Gawain - Mag-set up ng IoT Edge virtual machine

1. Patakbuhin ang sumusunod na command para gumawa ng VM na mayroon nang naka-install na Azure IoT Edge:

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

    Palitan ang `<vm_name>` ng pangalan para sa virtual machine na ito. Kailangang natatangi ito sa buong mundo, kaya gumamit ng tulad ng `fruit-quality-detector-vm-` na sinusundan ng iyong pangalan o ibang halaga.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. Kakailanganin mo ang IP address o ang DNS name ng VM para matawagan ang image classifier mula rito. Patakbuhin ang sumusunod na command para makuha ito:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    Kopyahin ang alinman sa `PublicIps` field o ang `Fqdns` field.

1. May bayad ang mga VM. Sa oras ng pagsulat nito, nagkakahalaga ang isang DS1 VM ng humigit-kumulang $0.06 kada oras. Para mapababa ang gastos, dapat mong isara ang VM kapag hindi mo ito ginagamit, at tanggalin ito kapag tapos ka na sa proyektong ito.

    Maaari mong i-configure ang iyong VM para awtomatiko itong magsara sa isang takdang oras araw-araw. Ibig sabihin, kung makalimutan mo itong isara, hindi ka sisingilin nang lampas sa oras bago ang awtomatikong pagsasara. Gamitin ang sumusunod na command para itakda ito:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    Palitan ang `<vm_name>` ng pangalan ng iyong virtual machine.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. Tatakbo ang image classifier mo sa edge device na ito at makikinig sa port 80 (ang karaniwang HTTP port). Bilang default, naka-block ang mga papasok na port sa mga virtual machine, kaya kakailanganin mong paganahin ang port 80. Pinapagana ang mga port sa mga network security group, kaya kailangan mo munang malaman ang pangalan ng network security group para sa iyong VM. Makikita mo ito gamit ang sumusunod na command:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    Kopyahin ang halaga ng `Name` field.

1. Patakbuhin ang sumusunod na command para magdagdag ng panuntunang magbubukas sa port 80 sa network security group:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    Palitan ang `<nsg name>` ng pangalan ng network security group mula sa naunang hakbang.

### Gawain - Pamahalaan ang iyong VM para mapababa ang gastos

1. Kapag hindi mo ginagamit ang iyong VM, dapat mo itong isara. Para isara ang VM, gamitin ang sumusunod na command:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    Palitan ang `<vm_name>` ng pangalan ng iyong virtual machine.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. Para i-restart ang VM, gamitin ang sumusunod na command:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    Palitan ang `<vm_name>` ng pangalan ng iyong virtual machine.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->