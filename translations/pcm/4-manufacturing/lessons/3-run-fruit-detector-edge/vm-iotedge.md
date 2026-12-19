# Create virtual machine wey dey run IoT Edge

For Azure, you fit create virtual machine — na computer wey dey cloud wey you fit configure any way wey you like, then run your own software for am.

> 💁 You fit read more about virtual machines for [Virtual Machine page for Wikipedia](https://wikipedia.org/wiki/Virtual_machine).

## Task - Set up IoT Edge virtual machine

1. Run dis command to create VM wey don get Azure IoT Edge pre-installed already:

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

    Replace `<vm_name>` with name for dis virtual machine. E need to unique for everywhere, so use something like `fruit-quality-detector-vm-` with your name or another value for the end.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. You go need either the IP address or DNS name of the VM to call the image classifier from am. Run dis command to get am:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    Copy either the `PublicIps` field, or the `Fqdns` field.

1. VMs dey cost money. As at the time dem write dis, DS1 VM dey cost about $0.06 per hour. To reduce cost, shut down the VM when you no dey use am, and delete am when you don finish dis project.

    You fit configure your VM make e shut down by itself for one particular time every day. Dis mean say if you forget to shut am down, dem no go charge you for more than the time until e shut down automatically. Use dis command to set am:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    Replace `<vm_name>` with the name of your virtual machine.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. Your image classifier go dey run for dis edge device, dey listen for port 80 (the standard HTTP port). By default, virtual machines dey block inbound ports, so you go need to enable port 80. Dem dey enable ports for network security groups, so first you need to know the name of the network security group for your VM. You fit find am with dis command:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    Copy the value of the `Name` field.

1. Run dis command to add rule wey go open port 80 for the network security group:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    Replace `<nsg name>` with the network security group name from the previous step.

### Task - manage your VM to reduce costs

1. When you no dey use your VM, you suppose shut am down. To shut down the VM, use dis command:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    Replace `<vm_name>` with the name of your virtual machine.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. To start the VM again, use dis command:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    Replace `<vm_name>` with the name of your virtual machine.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->