# Δημιουργία εικονικής μηχανής με IoT Edge

Στο Azure, μπορείτε να δημιουργήσετε μια εικονική μηχανή — έναν υπολογιστή στο cloud που μπορείτε να διαμορφώσετε όπως θέλετε και να εκτελείτε σε αυτόν το δικό σας λογισμικό.

> 💁 Μπορείτε να διαβάσετε περισσότερα για τις εικονικές μηχανές στη σελίδα [Εικονική μηχανή στη Wikipedia](https://wikipedia.org/wiki/Virtual_machine).

## Εργασία - Ρύθμιση εικονικής μηχανής IoT Edge

1. Εκτελέστε την ακόλουθη εντολή για να δημιουργήσετε μια VM στην οποία είναι ήδη προεγκατεστημένο το Azure IoT Edge:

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

    Αντικαταστήστε `<vm_name>` με ένα όνομα για αυτήν την εικονική μηχανή. Πρέπει να είναι μοναδικό παγκοσμίως, γι’ αυτό χρησιμοποιήστε κάτι όπως `fruit-quality-detector-vm-` με το όνομά σας ή κάποια άλλη τιμή στο τέλος.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. Θα χρειαστείτε είτε τη διεύθυνση IP είτε το όνομα DNS της VM για να καλέσετε από αυτήν τον ταξινομητή εικόνων. Εκτελέστε την ακόλουθη εντολή για να τα λάβετε:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    Αντιγράψτε είτε το πεδίο `PublicIps` είτε το πεδίο `Fqdns` .

1. Οι VM κοστίζουν χρήματα. Τη στιγμή που γράφεται αυτό το κείμενο, μια VM DS1 κοστίζει περίπου $0.06 ανά ώρα. Για να περιορίσετε το κόστος, θα πρέπει να τερματίζετε τη λειτουργία της VM όταν δεν τη χρησιμοποιείτε και να τη διαγράψετε όταν ολοκληρώσετε αυτό το έργο.

    Μπορείτε να διαμορφώσετε τη VM ώστε να τερματίζεται αυτόματα μια συγκεκριμένη ώρα κάθε μέρα. Έτσι, αν ξεχάσετε να την τερματίσετε, δεν θα χρεωθείτε για περισσότερο από το διάστημα μέχρι τον αυτόματο τερματισμό. Χρησιμοποιήστε την ακόλουθη εντολή για να το ρυθμίσετε:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    Αντικαταστήστε `<vm_name>` με το όνομα της εικονικής μηχανής σας.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. Ο ταξινομητής εικόνων σας θα εκτελείται σε αυτήν τη συσκευή edge και θα ακούει στη θύρα 80 ((την τυπική θύρα HTTP)). Από προεπιλογή, οι εισερχόμενες θύρες των εικονικών μηχανών είναι αποκλεισμένες, επομένως θα χρειαστεί να ενεργοποιήσετε τη θύρα 80. Οι θύρες ενεργοποιούνται στις ομάδες ασφαλείας δικτύου, οπότε πρώτα πρέπει να μάθετε το όνομα της ομάδας ασφαλείας δικτύου για τη VM σας, το οποίο μπορείτε να βρείτε με την ακόλουθη εντολή:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    Αντιγράψτε την τιμή του πεδίου `Name` .

1. Εκτελέστε την ακόλουθη εντολή για να προσθέσετε έναν κανόνα που ανοίγει τη θύρα 80 στην ομάδα ασφαλείας δικτύου:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    Αντικαταστήστε `<nsg name>` με το όνομα της ομάδας ασφαλείας δικτύου από το προηγούμενο βήμα.

### Εργασία - Διαχείριση της VM σας για μείωση του κόστους

1. Όταν δεν χρησιμοποιείτε τη VM σας, θα πρέπει να τερματίζετε τη λειτουργία της. Για να τερματίσετε τη λειτουργία της VM, χρησιμοποιήστε την ακόλουθη εντολή:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    Αντικαταστήστε `<vm_name>` με το όνομα της εικονικής μηχανής σας.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. Για να επανεκκινήσετε τη VM, χρησιμοποιήστε την ακόλουθη εντολή:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    Αντικαταστήστε `<vm_name>` με το όνομα της εικονικής μηχανής σας.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Αποποίηση ευθυνών**:
Αυτό το έγγραφο έχει μεταφραστεί χρησιμοποιώντας την υπηρεσία μετάφρασης με τεχνητή νοημοσύνη [Co-op Translator](https://github.com/Azure/co-op-translator). Ενώ επιδιώκουμε την ακρίβεια, παρακαλούμε να έχετε υπόψη ότι οι αυτοματοποιημένες μεταφράσεις ενδέχεται να περιέχουν λάθη ή ανακρίβειες. Το πρωτότυπο έγγραφο στη μητρική του γλώσσα πρέπει να θεωρείται η αυθεντική πηγή. Για κρίσιμες πληροφορίες, συνιστάται επαγγελματική ανθρώπινη μετάφραση. Δεν φέρουμε ευθύνη για τυχόν παρεξηγήσεις ή λανθασμένες ερμηνείες που προκύπτουν από τη χρήση αυτής της μετάφρασης.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->