# IoT Edge ಚಾಲನೆಯಲ್ಲಿರುವ ವರ್ಚುವಲ್ ಯಂತ್ರವನ್ನು ರಚಿಸಿ

Azureನಲ್ಲಿ, ನೀವು ವರ್ಚುವಲ್ ಯಂತ್ರವನ್ನು ರಚಿಸಬಹುದು — ಇದು ಕ್ಲೌಡ್‌ನಲ್ಲಿರುವ ಕಂಪ್ಯೂಟರ್ ಆಗಿದ್ದು, ನಿಮಗೆ ಬೇಕಾದ ರೀತಿಯಲ್ಲಿ ಕಾನ್ಫಿಗರ್ ಮಾಡಿ ಅದರಲ್ಲಿ ನಿಮ್ಮ ಸ್ವಂತ ಸಾಫ್ಟ್‌ವೇರ್ ಅನ್ನು ಚಲಾಯಿಸಬಹುದು.

> 💁 ವರ್ಚುವಲ್ ಯಂತ್ರಗಳ ಕುರಿತು ನೀವು ಇನ್ನಷ್ಟು ಓದಬಹುದು: [Wikipediaದಲ್ಲಿನ ವರ್ಚುವಲ್ ಯಂತ್ರ ಪುಟ](https://wikipedia.org/wiki/Virtual_machine).

## ಕಾರ್ಯ - IoT Edge ವರ್ಚುವಲ್ ಯಂತ್ರವನ್ನು ಹೊಂದಿಸಿ

1. Azure IoT Edge ಈಗಾಗಲೇ ಮೊದಲೇ ಸ್ಥಾಪಿತವಾಗಿರುವ VM ಅನ್ನು ರಚಿಸಲು ಈ ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಚಲಾಯಿಸಿ:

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

    ಇದನ್ನು ಬದಲಾಯಿಸಿ `<vm_name>` ಈ ವರ್ಚುವಲ್ ಯಂತ್ರಕ್ಕೆ ಹೆಸರಿನೊಂದಿಗೆ. ಇದು ಜಾಗತಿಕವಾಗಿ ಅನನ್ಯವಾಗಿರಬೇಕು, ಆದ್ದರಿಂದ ಹೀಗೆ ಏನಾದರೂ ಬಳಸಿ `fruit-quality-detector-vm-` ಅದರ ಕೊನೆಯಲ್ಲಿ ನಿಮ್ಮ ಹೆಸರು ಅಥವಾ ಇನ್ನೊಂದು ಮೌಲ್ಯವನ್ನು ಸೇರಿಸಿ.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. ಇಮೇಜ್ ಕ್ಲಾಸಿಫೈಯರ್ ಅನ್ನು ಅದರಿಂದ ಕರೆಯಲು ನಿಮಗೆ VMನ IP ವಿಳಾಸ ಅಥವಾ DNS ಹೆಸರು ಬೇಕಾಗುತ್ತದೆ. ಅದನ್ನು ಪಡೆಯಲು ಈ ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಚಲಾಯಿಸಿ:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    ಇವುಗಳಲ್ಲಿ ಯಾವುದಾದರೊಂದು ಮೌಲ್ಯವನ್ನು ನಕಲಿಸಿ: `PublicIps` ಕ್ಷೇತ್ರ, ಅಥವಾ `Fqdns` ಕ್ಷೇತ್ರ.

1. VMಗಳಿಗೆ ಹಣ ವೆಚ್ಚವಾಗುತ್ತದೆ. ಈ ಪಠ್ಯ ಬರೆಯುವ ಸಮಯದಲ್ಲಿ, DS1 VMಗೆ ಪ್ರತಿ ಗಂಟೆಗೆ ಸುಮಾರು $0.06 ವೆಚ್ಚವಾಗುತ್ತದೆ. ವೆಚ್ಚ ಕಡಿಮೆ ಮಾಡಲು, VM ಅನ್ನು ಬಳಸದಿರುವಾಗ ಸ್ಥಗಿತಗೊಳಿಸಿ ಮತ್ತು ಈ ಪ್ರಾಜೆಕ್ಟ್ ಮುಗಿದಾಗ ಅಳಿಸಿ.

    ಪ್ರತಿದಿನ ನಿರ್ದಿಷ್ಟ ಸಮಯದಲ್ಲಿ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಸ್ಥಗಿತಗೊಳ್ಳುವಂತೆ ನಿಮ್ಮ VM ಅನ್ನು ಕಾನ್ಫಿಗರ್ ಮಾಡಬಹುದು. ಅಂದರೆ, ಅದನ್ನು ಸ್ಥಗಿತಗೊಳಿಸಲು ಮರೆತರೂ, ಸ್ವಯಂಚಾಲಿತ ಸ್ಥಗಿತಗೊಳ್ಳುವವರೆಗಿನ ಸಮಯಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಅವಧಿಗೆ ನಿಮಗೆ ಶುಲ್ಕ ವಿಧಿಸಲಾಗುವುದಿಲ್ಲ. ಇದನ್ನು ಹೊಂದಿಸಲು ಈ ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಬಳಸಿ:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    ಇದನ್ನು ಬದಲಾಯಿಸಿ `<vm_name>` ನಿಮ್ಮ ವರ್ಚುವಲ್ ಯಂತ್ರದ ಹೆಸರಿನೊಂದಿಗೆ.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. ನಿಮ್ಮ ಇಮೇಜ್ ಕ್ಲಾಸಿಫೈಯರ್ ಈ ಎಡ್ಜ್ ಸಾಧನದಲ್ಲಿ ಚಾಲನೆಯಲ್ಲಿದ್ದು, ಪೋರ್ಟ್ 80ರಲ್ಲಿ ಕೇಳುತ್ತಿರುತ್ತದೆ (ಪ್ರಮಾಣಿತ HTTP ಪೋರ್ಟ್). ಪೂರ್ವನಿಯೋಜಿತವಾಗಿ, ವರ್ಚುವಲ್ ಯಂತ್ರಗಳಲ್ಲಿ ಒಳಬರುವ ಪೋರ್ಟ್‌ಗಳನ್ನು ನಿರ್ಬಂಧಿಸಲಾಗಿರುತ್ತದೆ, ಆದ್ದರಿಂದ ನೀವು ಪೋರ್ಟ್ 80 ಅನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಬೇಕು. ಪೋರ್ಟ್‌ಗಳನ್ನು ನೆಟ್‌ವರ್ಕ್ ಭದ್ರತಾ ಗುಂಪುಗಳಲ್ಲಿ ಸಕ್ರಿಯಗೊಳಿಸಲಾಗುತ್ತದೆ. ಆದ್ದರಿಂದ ಮೊದಲು ನಿಮ್ಮ VMನ ನೆಟ್‌ವರ್ಕ್ ಭದ್ರತಾ ಗುಂಪಿನ ಹೆಸರನ್ನು ತಿಳಿದುಕೊಳ್ಳಬೇಕು; ಅದನ್ನು ಈ ಕೆಳಗಿನ ಆಜ್ಞೆಯಿಂದ ಕಂಡುಹಿಡಿಯಬಹುದು:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    ಇದರ ಮೌಲ್ಯವನ್ನು ನಕಲಿಸಿ: `Name` ಕ್ಷೇತ್ರ.

1. ನೆಟ್‌ವರ್ಕ್ ಭದ್ರತಾ ಗುಂಪಿನಲ್ಲಿ ಪೋರ್ಟ್ 80 ತೆರೆಯುವ ನಿಯಮವನ್ನು ಸೇರಿಸಲು ಈ ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಚಲಾಯಿಸಿ:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    ಇದನ್ನು ಬದಲಾಯಿಸಿ `<nsg name>` ಹಿಂದಿನ ಹಂತದಿಂದ ಪಡೆದ ನೆಟ್‌ವರ್ಕ್ ಭದ್ರತಾ ಗುಂಪಿನ ಹೆಸರಿನೊಂದಿಗೆ.

### ಕಾರ್ಯ - ವೆಚ್ಚ ಕಡಿಮೆ ಮಾಡಲು ನಿಮ್ಮ VM ಅನ್ನು ನಿರ್ವಹಿಸಿ

1. ನಿಮ್ಮ VM ಅನ್ನು ಬಳಸದಿರುವಾಗ, ಅದನ್ನು ಸ್ಥಗಿತಗೊಳಿಸಬೇಕು. VM ಅನ್ನು ಸ್ಥಗಿತಗೊಳಿಸಲು ಈ ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಬಳಸಿ:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    ಇದನ್ನು ಬದಲಾಯಿಸಿ `<vm_name>` ನಿಮ್ಮ ವರ್ಚುವಲ್ ಯಂತ್ರದ ಹೆಸರಿನೊಂದಿಗೆ.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. VM ಅನ್ನು ಮರುಪ್ರಾರಂಭಿಸಲು, ಈ ಕೆಳಗಿನ ಆಜ್ಞೆಯನ್ನು ಬಳಸಿ:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    ಇದನ್ನು ಬದಲಾಯಿಸಿ `<vm_name>` ನಿಮ್ಮ ವರ್ಚುವಲ್ ಯಂತ್ರದ ಹೆಸರಿನೊಂದಿಗೆ.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->