# Créer une machine virtuelle exécutant IoT Edge

Dans Azure, vous pouvez créer une machine virtuelle, un ordinateur dans le cloud que vous pouvez configurer comme vous le souhaitez et sur lequel vous pouvez exécuter vos propres logiciels.

> 💁 Vous pouvez en savoir plus sur les machines virtuelles sur la page [Machine virtuelle sur Wikipédia](https://wikipedia.org/wiki/Virtual_machine).

## Tâche - Configurer une machine virtuelle IoT Edge

1. Exécutez la commande suivante pour créer une machine virtuelle sur laquelle Azure IoT Edge est déjà préinstallé :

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

    Remplacez `<vm_name>` par un nom pour cette machine virtuelle. Celui-ci doit être unique à l’échelle mondiale ; utilisez donc quelque chose comme `fruit-quality-detector-vm-` avec votre nom ou une autre valeur à la fin.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. Vous aurez besoin de l’adresse IP ou du nom DNS de la machine virtuelle pour appeler le classificateur d’images depuis celle-ci. Exécutez la commande suivante pour obtenir cette information :

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    Copiez la valeur du champ `PublicIps` ou du champ `Fqdns` .

1. Les machines virtuelles sont payantes. Au moment de la rédaction, une machine virtuelle DS1 coûte environ $0,06 par heure. Pour réduire les coûts, vous devez arrêter la machine virtuelle lorsque vous ne l’utilisez pas et la supprimer lorsque vous avez terminé ce projet.

    Vous pouvez configurer votre machine virtuelle pour qu’elle s’arrête automatiquement à une certaine heure chaque jour. Ainsi, si vous oubliez de l’arrêter, vous ne serez pas facturé au-delà de l’heure d’arrêt automatique. Utilisez la commande suivante pour configurer cela :

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    Remplacez `<vm_name>` par le nom de votre machine virtuelle.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. Votre classificateur d’images s’exécutera sur cet appareil de périphérie et écoutera sur le port 80 (le port HTTP standard). Par défaut, les ports entrants des machines virtuelles sont bloqués ; vous devrez donc activer le port 80. Les ports sont activés dans les groupes de sécurité réseau. Vous devez donc d’abord connaître le nom du groupe de sécurité réseau de votre machine virtuelle, que vous pouvez trouver avec la commande suivante :

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    Copiez la valeur du champ `Name` .

1. Exécutez la commande suivante pour ajouter une règle qui ouvre le port 80 dans le groupe de sécurité réseau :

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    Remplacez `<nsg name>` par le nom du groupe de sécurité réseau indiqué à l’étape précédente.

### Tâche - Gérer votre machine virtuelle pour réduire les coûts

1. Lorsque vous n’utilisez pas votre machine virtuelle, vous devez l’arrêter. Pour arrêter la machine virtuelle, utilisez la commande suivante :

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    Remplacez `<vm_name>` par le nom de votre machine virtuelle.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. Pour redémarrer la machine virtuelle, utilisez la commande suivante :

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    Remplacez `<vm_name>` par le nom de votre machine virtuelle.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->