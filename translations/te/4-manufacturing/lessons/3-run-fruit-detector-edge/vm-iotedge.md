# IoT Edge నడుస్తున్న వర్చువల్ మెషీన్‌ను సృష్టించండి

Azureలో, మీరు వర్చువల్ మెషీన్‌ను సృష్టించవచ్చు — క్లౌడ్‌లోని కంప్యూటర్‌ను మీకు నచ్చిన విధంగా కాన్ఫిగర్ చేసి, దానిపై మీ స్వంత సాఫ్ట్‌వేర్‌ను అమలు చేయవచ్చు.

> వర్చువల్ మెషీన్ల గురించి మరింతగా మీరు ఇక్కడ చదవవచ్చు: [వికీపీడియాలోని వర్చువల్ మెషీన్ పేజీ](https://wikipedia.org/wiki/Virtual_machine).

## పని - IoT Edge వర్చువల్ మెషీన్‌ను సెటప్ చేయండి

1. Azure IoT Edge ముందే ఇన్‌స్టాల్ చేయబడిన VMను సృష్టించడానికి కింది ఆదేశాన్ని అమలు చేయండి:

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

    భర్తీ చేయండి `<vm_name>` ఈ వర్చువల్ మెషీన్‌కు ఒక పేరుతో. ఈ పేరు ప్రపంచవ్యాప్తంగా ప్రత్యేకంగా ఉండాలి, కాబట్టి ఇలా ఏదైనా ఉపయోగించండి `fruit-quality-detector-vm-` దాని చివర మీ పేరు లేదా మరొక విలువను జోడించి.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. ఇమేజ్ క్లాసిఫైయర్‌ను దాని నుంచి పిలవడానికి మీకు VM యొక్క IP చిరునామా లేదా DNS పేరు అవసరం. దాన్ని పొందడానికి కింది ఆదేశాన్ని అమలు చేయండి:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    వీటిలో ఏదో ఒకదాని విలువను కాపీ చేసుకోండి: `PublicIps` ఫీల్డ్ లేదా `Fqdns` ఫీల్డ్.

1. VMలకు ఖర్చు అవుతుంది. ఈ పాఠ్యాన్ని రాసే సమయానికి, DS1 VMకి సుమారు గంటకు $0.06 ఖర్చవుతుంది. ఖర్చులను తగ్గించడానికి, VMను ఉపయోగించనప్పుడు దాన్ని షట్‌డౌన్ చేయాలి; ఈ ప్రాజెక్ట్ పూర్తయ్యాక దాన్ని తొలగించాలి.

    ప్రతిరోజూ ఒక నిర్దిష్ట సమయంలో స్వయంచాలకంగా షట్‌డౌన్ అయ్యేలా మీ VMను కాన్ఫిగర్ చేయవచ్చు. అంటే, దాన్ని షట్‌డౌన్ చేయడం మర్చిపోయినా, స్వయంచాలక షట్‌డౌన్ అయ్యే సమయం వరకు మాత్రమే మీకు ఛార్జీ అవుతుంది. దీన్ని సెట్ చేయడానికి కింది ఆదేశాన్ని ఉపయోగించండి:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    భర్తీ చేయండి `<vm_name>` మీ వర్చువల్ మెషీన్ పేరుతో.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. మీ ఇమేజ్ క్లాసిఫైయర్ ఈ ఎడ్జ్ పరికరంలో నడుస్తూ, పోర్ట్ 80లో వినిపిస్తూ ఉంటుంది (ప్రామాణిక HTTP పోర్ట్). డిఫాల్ట్‌గా, వర్చువల్ మెషీన్లలోకి వచ్చే పోర్ట్‌లు బ్లాక్ చేయబడి ఉంటాయి, కాబట్టి మీరు పోర్ట్ 80ను ప్రారంభించాలి. నెట్‌వర్క్ సెక్యూరిటీ గ్రూప్‌లలో పోర్ట్‌లు ప్రారంభించబడతాయి. కాబట్టి ముందుగా మీ VMకు సంబంధించిన నెట్‌వర్క్ సెక్యూరిటీ గ్రూప్ పేరును తెలుసుకోవాలి; కింది ఆదేశంతో దాన్ని కనుగొనవచ్చు:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    దీని విలువను కాపీ చేసుకోండి: `Name` ఫీల్డ్.

1. నెట్‌వర్క్ సెక్యూరిటీ గ్రూప్‌కు పోర్ట్ 80ను తెరిచే నియమాన్ని జోడించడానికి కింది ఆదేశాన్ని అమలు చేయండి:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    భర్తీ చేయండి `<nsg name>` మునుపటి దశలో పొందిన నెట్‌వర్క్ సెక్యూరిటీ గ్రూప్ పేరుతో.

### పని - ఖర్చులను తగ్గించడానికి మీ VMను నిర్వహించండి

1. మీ VMను ఉపయోగించనప్పుడు, దాన్ని షట్‌డౌన్ చేయాలి. VMను షట్‌డౌన్ చేయడానికి, కింది ఆదేశాన్ని ఉపయోగించండి:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    భర్తీ చేయండి `<vm_name>` మీ వర్చువల్ మెషీన్ పేరుతో.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. VMను మళ్లీ ప్రారంభించడానికి, కింది ఆదేశాన్ని ఉపయోగించండి:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    భర్తీ చేయండి `<vm_name>` మీ వర్చువల్ మెషీన్ పేరుతో.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->