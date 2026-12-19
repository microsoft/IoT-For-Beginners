# បង្កើតម៉ាស៊ីននិម្មិតដែលដំណើរការ IoT Edge

នៅក្នុង Azure អ្នកអាចបង្កើតម៉ាស៊ីននិម្មិតមួយ ដែលជាកុំព្យូទ័រនៅលើពពក ដែលអ្នកអាចកំណត់រចនាសម្ព័ន្ធតាមចិត្ត និងដំណើរការកម្មវិធីផ្ទាល់ខ្លួនលើវា។

> 💁 អ្នកអាចអានបន្ថែមអំពីម៉ាស៊ីននិម្មិតនៅលើ [ទំព័រ Virtual Machine នៅលើ Wikipedia](https://wikipedia.org/wiki/Virtual_machine).

## កិច្ចការ - រៀបចំម៉ាស៊ីននិម្មិត IoT Edge

1. ដំណើរការពាក្យបញ្ជាខាងក្រោម ដើម្បីបង្កើត VM ដែលបានដំឡើង Azure IoT Edge ជាមុនរួចហើយ៖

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

    ជំនួស `<vm_name>` ដោយឈ្មោះសម្រាប់ម៉ាស៊ីននិម្មិតនេះ។ ឈ្មោះនេះត្រូវតែមានលក្ខណៈពិសេសទូទាំងពិភពលោក ដូច្នេះសូមប្រើអ្វីមួយដូចជា `fruit-quality-detector-vm-` ដោយបន្ថែមឈ្មោះរបស់អ្នក ឬតម្លៃផ្សេងទៀតនៅខាងចុង។

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. អ្នកនឹងត្រូវការអាសយដ្ឋាន IP ឬឈ្មោះ DNS របស់ VM ដើម្បីហៅកម្មវិធីចាត់ថ្នាក់រូបភាពពីវា។ ដំណើរការពាក្យបញ្ជាខាងក្រោមដើម្បីទទួលបានព័ត៌មាននេះ៖

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    ចម្លងទុកតម្លៃក្នុង `PublicIps` ឬក្នុងវាល `Fqdns` ។

1. VM ត្រូវចំណាយប្រាក់។ នៅពេលសរសេរនេះ VM ប្រភេទ DS1 មានតម្លៃប្រហែល $0.06 ក្នុងមួយម៉ោង។ ដើម្បីកាត់បន្ថយការចំណាយ អ្នកគួរបិទ VM នៅពេលមិនប្រើ ហើយលុបវាចោលនៅពេលបញ្ចប់គម្រោងនេះ។

    អ្នកអាចកំណត់រចនាសម្ព័ន្ធ VM របស់អ្នកឱ្យបិទដោយស្វ័យប្រវត្តិនៅម៉ោងជាក់លាក់មួយរៀងរាល់ថ្ងៃ។ នេះមានន័យថា ប្រសិនបើអ្នកភ្លេចបិទវា អ្នកនឹងមិនត្រូវគិតថ្លៃលើសពីរយៈពេលរហូតដល់ពេលបិទដោយស្វ័យប្រវត្តិនោះទេ។ ប្រើពាក្យបញ្ជាខាងក្រោមដើម្បីកំណត់វា៖

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    ជំនួស `<vm_name>` ដោយឈ្មោះម៉ាស៊ីននិម្មិតរបស់អ្នក។

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. កម្មវិធីចាត់ថ្នាក់រូបភាពរបស់អ្នកនឹងដំណើរការនៅលើឧបករណ៍ edge នេះ ដោយស្តាប់នៅលើច្រក 80 (ដែលជាច្រក HTTP ស្តង់ដារ)។ តាមលំនាំដើម ច្រកចូលរបស់ម៉ាស៊ីននិម្មិតត្រូវបានបិទ ដូច្នេះអ្នកនឹងត្រូវបើកច្រក 80។ ច្រកត្រូវបានបើកនៅលើក្រុមសុវត្ថិភាពបណ្តាញ ដូច្នេះដំបូងអ្នកត្រូវស្គាល់ឈ្មោះក្រុមសុវត្ថិភាពបណ្តាញសម្រាប់ VM របស់អ្នក ដែលអ្នកអាចស្វែងរកបានដោយប្រើពាក្យបញ្ជាខាងក្រោម៖

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    ចម្លងតម្លៃនៃវាល `Name` ។

1. ដំណើរការពាក្យបញ្ជាខាងក្រោម ដើម្បីបន្ថែមច្បាប់បើកច្រក 80 ទៅក្រុមសុវត្ថិភាពបណ្តាញ៖

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    ជំនួស `<nsg name>` ដោយឈ្មោះក្រុមសុវត្ថិភាពបណ្តាញពីជំហានមុន។

### កិច្ចការ - គ្រប់គ្រង VM របស់អ្នកដើម្បីកាត់បន្ថយការចំណាយ

1. នៅពេលមិនប្រើ VM របស់អ្នក អ្នកគួរបិទវា។ ដើម្បីបិទ VM សូមប្រើពាក្យបញ្ជាខាងក្រោម៖

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    ជំនួស `<vm_name>` ដោយឈ្មោះម៉ាស៊ីននិម្មិតរបស់អ្នក។

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. ដើម្បីចាប់ផ្ដើម VM ឡើងវិញ សូមប្រើពាក្យបញ្ជាខាងក្រោម៖

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    ជំនួស `<vm_name>` ដោយឈ្មោះម៉ាស៊ីននិម្មិតរបស់អ្នក។

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->