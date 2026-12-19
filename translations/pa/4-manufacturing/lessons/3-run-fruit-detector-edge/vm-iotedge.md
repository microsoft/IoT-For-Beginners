# IoT Edge ਚਲਾਉਣ ਵਾਲੀ ਵਰਚੁਅਲ ਮਸ਼ੀਨ ਬਣਾਓ

Azure ਵਿੱਚ, ਤੁਸੀਂ ਇੱਕ ਵਰਚੁਅਲ ਮਸ਼ੀਨ ਬਣਾ ਸਕਦੇ ਹੋ—ਕਲਾਊਡ ਵਿੱਚ ਇੱਕ ਕੰਪਿਊਟਰ, ਜਿਸਨੂੰ ਤੁਸੀਂ ਆਪਣੀ ਮਰਜ਼ੀ ਅਨੁਸਾਰ ਕੌਂਫ਼ਿਗਰ ਕਰ ਸਕਦੇ ਹੋ ਅਤੇ ਇਸ ਉੱਤੇ ਆਪਣਾ ਸੌਫ਼ਟਵੇਅਰ ਚਲਾ ਸਕਦੇ ਹੋ।

> 💁 ਤੁਸੀਂ ਵਰਚੁਅਲ ਮਸ਼ੀਨਾਂ ਬਾਰੇ ਹੋਰ ਪੜ੍ਹ ਸਕਦੇ ਹੋ, ਇਸ [ਵਿਕੀਪੀਡੀਆ ਉੱਤੇ ਵਰਚੁਅਲ ਮਸ਼ੀਨ ਵਾਲੇ ਸਫ਼ੇ](https://wikipedia.org/wiki/Virtual_machine).

## ਕੰਮ - IoT Edge ਵਰਚੁਅਲ ਮਸ਼ੀਨ ਸੈੱਟ ਅੱਪ ਕਰੋ

1. ਇੱਕ VM ਬਣਾਉਣ ਲਈ ਹੇਠ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ, ਜਿਸ ਵਿੱਚ Azure IoT Edge ਪਹਿਲਾਂ ਤੋਂ ਇੰਸਟਾਲ ਹੋਵੇ:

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

    ਬਦਲੋ `<vm_name>` ਇਸ ਵਰਚੁਅਲ ਮਸ਼ੀਨ ਲਈ ਇੱਕ ਨਾਮ ਨਾਲ। ਇਹ ਨਾਮ ਵਿਸ਼ਵ ਪੱਧਰ 'ਤੇ ਵਿਲੱਖਣ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ, ਇਸ ਲਈ ਕੁਝ ਇਸ ਤਰ੍ਹਾਂ ਵਰਤੋ `fruit-quality-detector-vm-` ਅੰਤ ਵਿੱਚ ਆਪਣਾ ਨਾਮ ਜਾਂ ਕੋਈ ਹੋਰ ਮੁੱਲ ਜੋੜ ਕੇ।

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. ਇਸ ਤੋਂ ਇਮੇਜ ਕਲਾਸੀਫਾਇਰ ਨੂੰ ਕਾਲ ਕਰਨ ਲਈ ਤੁਹਾਨੂੰ VM ਦਾ IP ਪਤਾ ਜਾਂ DNS ਨਾਮ ਚਾਹੀਦਾ ਹੋਵੇਗਾ। ਇਹ ਪ੍ਰਾਪਤ ਕਰਨ ਲਈ ਹੇਠ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    ਇਹਨਾਂ ਵਿੱਚੋਂ ਕਿਸੇ ਇੱਕ ਦੀ ਕਾਪੀ ਲਵੋ: `PublicIps` ਫੀਲਡ, ਜਾਂ `Fqdns` ਫੀਲਡ।

1. VMs ਲਈ ਪੈਸੇ ਲੱਗਦੇ ਹਨ। ਇਹ ਲਿਖੇ ਜਾਣ ਸਮੇਂ, ਇੱਕ DS1 VM ਦੀ ਕੀਮਤ ਲਗਭਗ $0.06 ਪ੍ਰਤੀ ਘੰਟਾ ਹੈ। ਖਰਚੇ ਘੱਟ ਰੱਖਣ ਲਈ, ਜਦੋਂ ਤੁਸੀਂ VM ਦੀ ਵਰਤੋਂ ਨਹੀਂ ਕਰ ਰਹੇ ਹੋਵੋ ਤਾਂ ਇਸਨੂੰ ਬੰਦ ਕਰ ਦਿਓ, ਅਤੇ ਇਸ ਪ੍ਰੋਜੈਕਟ ਨਾਲ ਕੰਮ ਪੂਰਾ ਹੋਣ 'ਤੇ ਇਸਨੂੰ ਮਿਟਾ ਦਿਓ।

    ਤੁਸੀਂ ਹਰ ਰੋਜ਼ ਇੱਕ ਨਿਰਧਾਰਤ ਸਮੇਂ 'ਤੇ ਆਪਣੇ VM ਨੂੰ ਆਪਣੇ ਆਪ ਬੰਦ ਹੋਣ ਲਈ ਕੌਂਫ਼ਿਗਰ ਕਰ ਸਕਦੇ ਹੋ। ਇਸਦਾ ਮਤਲਬ ਹੈ ਕਿ ਜੇ ਤੁਸੀਂ ਇਸਨੂੰ ਬੰਦ ਕਰਨਾ ਭੁੱਲ ਵੀ ਜਾਓ, ਤਾਂ ਵੀ ਤੁਹਾਡੇ ਤੋਂ ਆਟੋਮੈਟਿਕ ਬੰਦ ਹੋਣ ਦੇ ਸਮੇਂ ਤੱਕ ਦਾ ਹੀ ਖਰਚਾ ਲਿਆ ਜਾਵੇਗਾ। ਇਹ ਸੈੱਟ ਕਰਨ ਲਈ ਹੇਠ ਦਿੱਤੀ ਕਮਾਂਡ ਵਰਤੋ:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    ਬਦਲੋ `<vm_name>` ਆਪਣੀ ਵਰਚੁਅਲ ਮਸ਼ੀਨ ਦੇ ਨਾਮ ਨਾਲ।

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. ਤੁਹਾਡਾ ਇਮੇਜ ਕਲਾਸੀਫਾਇਰ ਇਸ ਐਜ ਡਿਵਾਈਸ ਉੱਤੇ ਚੱਲੇਗਾ ਅਤੇ ਪੋਰਟ 80 'ਤੇ ਸੁਣੇਗਾ (ਮਿਆਰੀ HTTP ਪੋਰਟ). ਮੂਲ ਰੂਪ ਵਿੱਚ, ਵਰਚੁਅਲ ਮਸ਼ੀਨਾਂ ਵਿੱਚ ਆਉਣ ਵਾਲੇ ਪੋਰਟ ਬੰਦ ਹੁੰਦੇ ਹਨ, ਇਸ ਲਈ ਤੁਹਾਨੂੰ ਪੋਰਟ 80 ਚਾਲੂ ਕਰਨਾ ਪਵੇਗਾ। ਪੋਰਟ ਨੈੱਟਵਰਕ ਸੁਰੱਖਿਆ ਸਮੂਹਾਂ ਵਿੱਚ ਚਾਲੂ ਕੀਤੇ ਜਾਂਦੇ ਹਨ, ਇਸ ਲਈ ਪਹਿਲਾਂ ਤੁਹਾਨੂੰ ਆਪਣੇ VM ਦੇ ਨੈੱਟਵਰਕ ਸੁਰੱਖਿਆ ਸਮੂਹ ਦਾ ਨਾਮ ਪਤਾ ਹੋਣਾ ਚਾਹੀਦਾ ਹੈ, ਜੋ ਤੁਸੀਂ ਹੇਠ ਦਿੱਤੀ ਕਮਾਂਡ ਨਾਲ ਲੱਭ ਸਕਦੇ ਹੋ:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    ਇਸ ਦਾ ਮੁੱਲ ਕਾਪੀ ਕਰੋ: `Name` ਫੀਲਡ।

1. ਨੈੱਟਵਰਕ ਸੁਰੱਖਿਆ ਸਮੂਹ ਵਿੱਚ ਪੋਰਟ 80 ਖੋਲ੍ਹਣ ਲਈ ਨਿਯਮ ਜੋੜਨ ਵਾਸਤੇ ਹੇਠ ਦਿੱਤੀ ਕਮਾਂਡ ਚਲਾਓ:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    ਬਦਲੋ `<nsg name>` ਪਿਛਲੇ ਪੜਾਅ ਵਿੱਚ ਮਿਲੇ ਨੈੱਟਵਰਕ ਸੁਰੱਖਿਆ ਸਮੂਹ ਦੇ ਨਾਮ ਨਾਲ।

### ਕੰਮ - ਖਰਚੇ ਘਟਾਉਣ ਲਈ ਆਪਣੇ VM ਦਾ ਪ੍ਰਬੰਧਨ ਕਰੋ

1. ਜਦੋਂ ਤੁਸੀਂ ਆਪਣੇ VM ਦੀ ਵਰਤੋਂ ਨਹੀਂ ਕਰ ਰਹੇ ਹੋਵੋ, ਤਾਂ ਇਸਨੂੰ ਬੰਦ ਕਰ ਦੇਣਾ ਚਾਹੀਦਾ ਹੈ। VM ਬੰਦ ਕਰਨ ਲਈ, ਹੇਠ ਦਿੱਤੀ ਕਮਾਂਡ ਵਰਤੋ:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    ਬਦਲੋ `<vm_name>` ਆਪਣੀ ਵਰਚੁਅਲ ਮਸ਼ੀਨ ਦੇ ਨਾਮ ਨਾਲ।

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. VM ਮੁੜ ਚਾਲੂ ਕਰਨ ਲਈ, ਹੇਠ ਦਿੱਤੀ ਕਮਾਂਡ ਵਰਤੋ:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    ਬਦਲੋ `<vm_name>` ਆਪਣੀ ਵਰਚੁਅਲ ਮਸ਼ੀਨ ਦੇ ਨਾਮ ਨਾਲ।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->