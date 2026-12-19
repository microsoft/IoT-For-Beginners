# IoT Edge-et futtató virtuális gép létrehozása

Az Azure-ban virtuális gépet hozhat létre – ez egy felhőbeli számítógép, amelyet tetszés szerint konfigurálhat, és saját szoftvereket futtathat rajta.

> 💁 A virtuális gépekről bővebben a következő oldalon olvashat: [A Wikipedia virtuális gépekről szóló oldala](https://wikipedia.org/wiki/Virtual_machine).

## Feladat – IoT Edge-et futtató virtuális gép beállítása

1. Futtassa a következő parancsot egy olyan virtuális gép létrehozásához, amelyen már előre telepítve van az Azure IoT Edge:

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

    Cserélje le erre: `<vm_name>` a virtuális gép neve. Ennek globálisan egyedinek kell lennie, ezért használjon például egy ilyen nevet: `fruit-quality-detector-vm-` a végén a saját nevével vagy egy másik értékkel.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. A képosztályozó meghívásához szüksége lesz a virtuális gép IP-címére vagy DNS-nevére. Ennek lekéréséhez futtassa a következő parancsot:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    Másolja ki vagy a `PublicIps` mező értékét, vagy a `Fqdns` mező értékét.

1. A virtuális gépek pénzbe kerülnek. A cikk írásakor egy DS1-es virtuális gép ára körülbelül $0,06 óránként. A költségek csökkentése érdekében állítsa le a virtuális gépet, amikor nem használja, és törölje, ha befejezte ezt a projektet.

    Beállíthatja, hogy a virtuális gép minden nap egy adott időpontban automatikusan leálljon. Így, ha elfelejti leállítani, az automatikus leállásig eltelt időnél többet nem kell fizetnie. Ennek beállításához használja a következő parancsot:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    Cserélje le erre: `<vm_name>` a virtuális gép neve.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. A képosztályozó ezen az edge-eszközön fog futni, és a 80-as porton figyel ((a szabványos HTTP-port)). Alapértelmezés szerint a virtuális gépek bejövő portjai blokkolva vannak, ezért engedélyeznie kell a 80-as portot. A portokat hálózati biztonsági csoportokon lehet engedélyezni, ezért először meg kell tudnia a virtuális géphez tartozó hálózati biztonsági csoport nevét. Ezt a következő paranccsal teheti meg:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    Másolja ki a `Name` mező értékét.

1. A 80-as port megnyitásához futtassa a következő parancsot, amely szabályt ad hozzá a hálózati biztonsági csoporthoz:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    Cserélje le erre: `<nsg name>` az előző lépésben megadott hálózati biztonsági csoport neve.

### Feladat – a virtuális gép kezelése a költségek csökkentése érdekében

1. Ha nem használja a virtuális gépet, állítsa le. A leállításhoz használja a következő parancsot:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    Cserélje le erre: `<vm_name>` a virtuális gép neve.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. A virtuális gép újraindításához használja a következő parancsot:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    Cserélje le erre: `<vm_name>` a virtuális gép neve.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Jogi nyilatkozat**:
Ez a dokumentum az AI fordítási szolgáltatás, a [Co-op Translator](https://github.com/Azure/co-op-translator) segítségével készült. Bár az pontosságra törekszünk, kérjük, vegye figyelembe, hogy az automatikus fordítások hibákat vagy pontatlanságokat tartalmazhatnak. Az eredeti dokumentum az anyanyelvén tekintendő hiteles forrásnak. Fontos információk esetén professzionális emberi fordítást javasolunk. Nem vállalunk felelősséget semmilyen félreértésért vagy téves értelmezésért, amely ebből a fordításból ered.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->