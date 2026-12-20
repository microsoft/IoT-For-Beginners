# Erstellen einer virtuellen Maschine mit IoT Edge

In Azure können Sie eine virtuelle Maschine erstellen – einen Computer in der Cloud, den Sie beliebig konfigurieren und auf dem Sie Ihre eigene Software ausführen können.

> 💁 Weitere Informationen zu virtuellen Maschinen finden Sie auf der [Wikipedia-Seite zu virtuellen Maschinen](https://wikipedia.org/wiki/Virtual_machine).

## Aufgabe – Eine IoT-Edge-VM einrichten

1. Führen Sie den folgenden Befehl aus, um eine VM zu erstellen, auf der Azure IoT Edge bereits vorinstalliert ist:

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

    Ersetzen Sie `<vm_name>` durch einen Namen für diese virtuelle Maschine. Dieser muss global eindeutig sein. Verwenden Sie also etwas wie `fruit-quality-detector-vm-` mit Ihrem Namen oder einem anderen Wert am Ende.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. Sie benötigen entweder die IP-Adresse oder den DNS-Namen der VM, um den Bildklassifizierer von dort aus aufzurufen. Führen Sie den folgenden Befehl aus, um diese Information abzurufen:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    Kopieren Sie entweder den Wert des `PublicIps` Felds oder des `Fqdns` Felds.

1. VMs sind kostenpflichtig. Zum Zeitpunkt der Erstellung dieses Textes kostet eine DS1-VM etwa $0,06 pro Stunde. Um die Kosten niedrig zu halten, sollten Sie die VM herunterfahren, wenn Sie sie nicht verwenden, und sie löschen, sobald Sie dieses Projekt abgeschlossen haben.

    Sie können Ihre VM so konfigurieren, dass sie jeden Tag zu einer bestimmten Uhrzeit automatisch heruntergefahren wird. Wenn Sie also vergessen, sie herunterzufahren, werden Ihnen höchstens die Kosten bis zum automatischen Herunterfahren berechnet. Verwenden Sie den folgenden Befehl, um dies einzurichten:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    Ersetzen Sie `<vm_name>` durch den Namen Ihrer virtuellen Maschine.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. Ihr Bildklassifizierer wird auf diesem Edge-Gerät ausgeführt und lauscht auf Port 80 (der standardmäßige HTTP-Port). Eingehende Ports sind bei virtuellen Maschinen standardmäßig gesperrt. Daher müssen Sie Port 80 freigeben. Ports werden in Netzwerksicherheitsgruppen freigegeben. Zuerst müssen Sie also den Namen der Netzwerksicherheitsgruppe Ihrer VM herausfinden. Mit dem folgenden Befehl können Sie ihn abrufen:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    Kopieren Sie den Wert des `Name` Felds.

1. Führen Sie den folgenden Befehl aus, um der Netzwerksicherheitsgruppe eine Regel hinzuzufügen, die Port 80 freigibt:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    Ersetzen Sie `<nsg name>` durch den Namen der Netzwerksicherheitsgruppe aus dem vorherigen Schritt.

### Aufgabe – Ihre VM verwalten, um Kosten zu senken

1. Wenn Sie Ihre VM nicht verwenden, sollten Sie sie herunterfahren. Verwenden Sie zum Herunterfahren der VM den folgenden Befehl:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    Ersetzen Sie `<vm_name>` durch den Namen Ihrer virtuellen Maschine.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. Verwenden Sie zum Neustarten der VM den folgenden Befehl:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    Ersetzen Sie `<vm_name>` durch den Namen Ihrer virtuellen Maschine.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->