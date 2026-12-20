# Crear una máquina virtual que ejecute IoT Edge

En Azure, puedes crear una máquina virtual: un ordenador en la nube que puedes configurar como quieras y en el que puedes ejecutar tu propio software.

> 💁 Puedes obtener más información sobre las máquinas virtuales en la página de [Máquina virtual de Wikipedia](https://wikipedia.org/wiki/Virtual_machine).

## Tarea: configurar una máquina virtual de IoT Edge

1. Ejecuta el siguiente comando para crear una máquina virtual que ya tenga Azure IoT Edge preinstalado:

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

    Sustituye `<vm_name>` por un nombre para esta máquina virtual. Debe ser único globalmente, así que usa algo como `fruit-quality-detector-vm-` con tu nombre u otro valor al final.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. Necesitarás la dirección IP o el nombre DNS de la máquina virtual para llamar al clasificador de imágenes desde ella. Ejecuta el siguiente comando para obtenerlo:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    Copia el valor de cualquiera de los campos `PublicIps` o `Fqdns` .

1. Las máquinas virtuales cuestan dinero. En el momento de redactar esto, una máquina virtual DS1 cuesta aproximadamente $0.06 por hora. Para reducir los costos, deberías apagar la máquina virtual cuando no la estés usando y eliminarla cuando hayas terminado este proyecto.

    Puedes configurar la máquina virtual para que se apague automáticamente a una hora determinada cada día. Así, si olvidas apagarla, no se te cobrará más allá del momento del apagado automático. Usa el siguiente comando para configurarlo:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    Sustituye `<vm_name>` por el nombre de tu máquina virtual.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. Tu clasificador de imágenes se ejecutará en este dispositivo perimetral, a la escucha en el puerto 80 (el puerto HTTP estándar). De forma predeterminada, las máquinas virtuales tienen bloqueados los puertos entrantes, por lo que tendrás que habilitar el puerto 80. Los puertos se habilitan en los grupos de seguridad de red, así que primero debes averiguar el nombre del grupo de seguridad de red de tu máquina virtual. Puedes encontrarlo con el siguiente comando:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    Copia el valor del campo `Name` .

1. Ejecuta el siguiente comando para añadir una regla que abra el puerto 80 en el grupo de seguridad de red:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    Sustituye `<nsg name>` por el nombre del grupo de seguridad de red del paso anterior.

### Tarea: administrar la máquina virtual para reducir los costos

1. Cuando no estés usando la máquina virtual, deberías apagarla. Para apagarla, usa el siguiente comando:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    Sustituye `<vm_name>` por el nombre de tu máquina virtual.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. Para reiniciar la máquina virtual, usa el siguiente comando:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    Sustituye `<vm_name>` por el nombre de tu máquina virtual.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Descargo de responsabilidad**:
Este documento ha sido traducido utilizando el servicio de traducción automática [Co-op Translator](https://github.com/Azure/co-op-translator). Aunque nos esforzamos por la precisión, tenga en cuenta que las traducciones automatizadas pueden contener errores o inexactitudes. El documento original en su idioma nativo debe considerarse la fuente autorizada. Para información crítica, se recomienda una traducción profesional humana. No somos responsables de cualquier malentendido o interpretación errónea que surja del uso de esta traducción.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->