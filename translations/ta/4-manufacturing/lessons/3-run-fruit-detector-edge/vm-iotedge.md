# IoT Edge இயங்கும் மெய்நிகர் கணினியை உருவாக்குதல்

Azure-இல், மெய்நிகர் கணினியை உருவாக்கலாம் — இது கிளவுடில் உள்ள ஒரு கணினி; நீங்கள் விரும்பும் விதத்தில் அதை உள்ளமைத்து, அதில் உங்கள் சொந்த மென்பொருளை இயக்கலாம்.

> 💁 மெய்நிகர் கணினிகள் குறித்து மேலும் படிக்கலாம்: [விக்கிப்பீடியாவில் உள்ள மெய்நிகர் கணினி பக்கம்](https://wikipedia.org/wiki/Virtual_machine).

## பணி - IoT Edge மெய்நிகர் கணினியை அமைத்தல்

1. Azure IoT Edge முன்பே நிறுவப்பட்ட VM-ஐ உருவாக்க, பின்வரும் கட்டளையை இயக்கவும்:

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

    மாற்றவும் `<vm_name>` இந்த மெய்நிகர் கணினிக்கான பெயரால். இந்தப் பெயர் உலகளவில் தனித்துவமானதாக இருக்க வேண்டும்; எனவே, இது போன்ற ஒன்றைப் பயன்படுத்தவும்: `fruit-quality-detector-vm-` இறுதியில் உங்கள் பெயரையோ வேறொரு மதிப்பையோ சேர்த்து.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. பட வகைப்படுத்தியை அதிலிருந்து அழைக்க, VM-இன் IP முகவரியோ DNS பெயரோ உங்களுக்குத் தேவைப்படும். அதைப் பெற, பின்வரும் கட்டளையை இயக்கவும்:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    பின்வருவனவற்றில் ஒன்றை நகலெடுக்கவும்: `PublicIps` புலம் அல்லது `Fqdns` புலம்.

1. VM-களுக்குக் கட்டணம் உண்டு. எழுதும் நேரத்தில், DS1 VM ஒன்றின் விலை சுமார் $மணிக்கு 0.06. செலவைக் குறைக்க, VM-ஐப் பயன்படுத்தாதபோது அதை நிறுத்தவும்; இந்தத் திட்டத்தை முடித்ததும் அதை நீக்கவும்.

    ஒவ்வொரு நாளும் குறிப்பிட்ட நேரத்தில் தானாகவே நிறுத்துமாறு உங்கள் VM-ஐ உள்ளமைக்கலாம். இதனால், அதை நிறுத்த மறந்துவிட்டாலும், தானியங்கிய நிறுத்தம் நிகழும் நேரம் வரையிலான பயன்பாட்டிற்காக மட்டுமே கட்டணம் விதிக்கப்படும். இதை அமைக்க, பின்வரும் கட்டளையைப் பயன்படுத்தவும்:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    மாற்றவும் `<vm_name>` உங்கள் மெய்நிகர் கணினியின் பெயரால்.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. உங்கள் பட வகைப்படுத்தி இந்த எட்ஜ் சாதனத்தில் இயங்கும்; இது 80-ஆம் துறைமுகத்தில் கேட்கும் (நிலையான HTTP துறைமுகம்). இயல்பாக, மெய்நிகர் கணினிகளில் உள்வரும் துறைமுகங்கள் தடுக்கப்பட்டிருக்கும்; எனவே 80-ஆம் துறைமுகத்தை நீங்கள் இயக்க வேண்டும். துறைமுகங்கள் பிணையப் பாதுகாப்புக் குழுக்களில் இயக்கப்படும். ஆகவே, முதலில் உங்கள் VM-க்கான பிணையப் பாதுகாப்புக் குழுவின் பெயரைத் தெரிந்துகொள்ள வேண்டும்; அதை பின்வரும் கட்டளையைப் பயன்படுத்திக் கண்டறியலாம்:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    இதன் மதிப்பை நகலெடுக்கவும்: `Name` புலம்.

1. பிணையப் பாதுகாப்புக் குழுவில் 80-ஆம் துறைமுகத்தைத் திறக்க, விதியைச் சேர்க்கப் பின்வரும் கட்டளையை இயக்கவும்:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    மாற்றவும் `<nsg name>` முந்தைய படியில் பெற்ற பிணையப் பாதுகாப்புக் குழுவின் பெயரால்.

### பணி - செலவைக் குறைக்க உங்கள் VM-ஐ நிர்வகித்தல்

1. உங்கள் VM-ஐப் பயன்படுத்தாதபோது அதை நிறுத்த வேண்டும். VM-ஐ நிறுத்த, பின்வரும் கட்டளையைப் பயன்படுத்தவும்:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    மாற்றவும் `<vm_name>` உங்கள் மெய்நிகர் கணினியின் பெயரால்.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. VM-ஐ மீண்டும் தொடங்க, பின்வரும் கட்டளையைப் பயன்படுத்தவும்:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    மாற்றவும் `<vm_name>` உங்கள் மெய்நிகர் கணினியின் பெயரால்.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**மறுப்பு**:
இந்த ஆவணம் AI மொழிபெயர்ப்பு சேவை [Co-op Translator](https://github.com/Azure/co-op-translator) பயன்படுத்தி மொழிபெயர்க்கப்பட்டுள்ளது. நாங்கள் துல்லியத்திற்காக முயற்சி செய்துள்ளோம், ஆனால் தானாக செய்யப்படும் மொழிபெயர்ப்புகளில் பிழைகள் அல்லது தவறுகள் இருக்கலாம் என்பதை கவனத்தில் கொள்ளவும். அசல் ஆவணம் அதன் தாய்மொழியில் அதிகாரப்பூர்வ ஆதாரமாக கருதப்பட வேண்டும். முக்கியமான தகவல்களுக்கு, தொழில்நுட்பமான மனித மொழிபெயர்ப்பு பரிந்துரைக்கப்படுகிறது. இந்த மொழிபெயர்ப்பைப் பயன்படுத்துவதால் ஏற்படும் எந்த தவறான புரிதல்கள் அல்லது தவறான விளக்கத்திற்கும் நாங்கள் பொறுப்பில்வில்லை.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->