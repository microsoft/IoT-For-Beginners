# Creare una macchina virtuale con IoT Edge

In Azure puoi creare una macchina virtuale, ovvero un computer nel cloud che puoi configurare come preferisci e su cui puoi eseguire il tuo software.

> 💁 Puoi leggere ulteriori informazioni sulle macchine virtuali nella [pagina di Wikipedia sulle macchine virtuali](https://wikipedia.org/wiki/Virtual_machine).

## Attività - Configurare una macchina virtuale IoT Edge

1. Esegui il comando seguente per creare una VM con Azure IoT Edge già preinstallato:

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

    Sostituisci `<vm_name>` con un nome per questa macchina virtuale. Deve essere univoco a livello globale, quindi usa qualcosa come `fruit-quality-detector-vm-` con il tuo nome o un altro valore alla fine.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. Per richiamare il classificatore di immagini dalla VM, ti servirà il suo indirizzo IP o il nome DNS. Esegui il comando seguente per ottenere queste informazioni:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    Copia il valore del campo `PublicIps` oppure del campo `Fqdns` Le VM costano. Al momento della stesura, una VM DS1 costa circa

1. Per contenere i costi, dovresti arrestare la VM quando non la usi ed eliminarla quando hai terminato il progetto. $Puoi configurare la VM in modo che si arresti automaticamente a una determinata ora ogni giorno. In questo modo, se ti dimentichi di arrestarla, non ti verrà addebitato un importo superiore a quello corrispondente al tempo fino all'arresto automatico. Usa il comando seguente per impostare questa opzione:

    Sostituisci

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    con il nome della macchina virtuale. `<vm_name>` Il classificatore di immagini verrà eseguito su questo dispositivo edge, in ascolto sulla porta 80

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. la porta HTTP standard (. Per impostazione predefinita, le porte in ingresso delle macchine virtuali sono bloccate, quindi dovrai abilitare la porta 80. Le porte vengono abilitate nei gruppi di sicurezza di rete: per prima cosa devi quindi conoscere il nome del gruppo di sicurezza di rete della VM, che puoi trovare con il comando seguente:)Copia il valore del campo

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    del passaggio precedente. `Name` Esegui il comando seguente per aggiungere una regola che apra la porta 80 nel gruppo di sicurezza di rete:

1. Sostituisci

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    con il nome del gruppo di sicurezza di rete del passaggio precedente. `<nsg name>` Attività - Gestire la VM per ridurre i costi

### Quando non usi la VM, dovresti arrestarla. Per arrestare la VM, usa il comando seguente:

1. Sostituisci

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    con il nome della macchina virtuale. `<vm_name>` Per riavviare la VM, usa il comando seguente:

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. Sostituisci

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    con il nome della macchina virtuale. `<vm_name>` con il nome della macchina virtuale.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->