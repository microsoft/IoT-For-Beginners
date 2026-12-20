# IoT Edge चलाने वाली वर्चुअल मशीन बनाएँ

Azure में, आप एक वर्चुअल मशीन बना सकते हैं—क्लाउड में एक कंप्यूटर, जिसे आप अपनी इच्छानुसार कॉन्फ़िगर कर सकते हैं और उस पर अपना सॉफ़्टवेयर चला सकते हैं।

> 💁 आप वर्चुअल मशीनों के बारे में और पढ़ सकते हैं [विकिपीडिया पर वर्चुअल मशीन पृष्ठ](https://wikipedia.org/wiki/Virtual_machine).

## कार्य - IoT Edge वर्चुअल मशीन सेट अप करें

1. पहले से इंस्टॉल किए गए Azure IoT Edge वाली VM बनाने के लिए निम्न कमांड चलाएँ:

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

    बदलें `<vm_name>` इस वर्चुअल मशीन के नाम से। यह नाम विश्व स्तर पर अद्वितीय होना चाहिए, इसलिए ऐसा कुछ इस्तेमाल करें `fruit-quality-detector-vm-` जिसके अंत में आपका नाम या कोई अन्य मान हो।

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. इससे इमेज क्लासिफ़ायर को कॉल करने के लिए आपको VM का IP पता या DNS नाम चाहिए होगा। इसे पाने के लिए निम्न कमांड चलाएँ:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    इनमें से किसी एक की प्रति लें: `PublicIps` फ़ील्ड, या `Fqdns` फ़ील्ड।

1. VM चलाने में पैसे लगते हैं। यह लेख लिखे जाने के समय, DS1 VM की लागत लगभग $प्रति घंटे 0.06

    लागत कम रखने के लिए, जब आप VM का इस्तेमाल नहीं कर रहे हों, तो उसे बंद कर देना चाहिए और इस प्रोजेक्ट का काम पूरा होने पर उसे हटा देना चाहिए। आप अपनी VM को हर दिन एक निश्चित समय पर अपने-आप बंद होने के लिए कॉन्फ़िगर कर सकते हैं। इसका मतलब है कि अगर आप उसे बंद करना भूल जाते हैं, तो भी आपसे स्वचालित रूप से बंद होने के समय तक का ही शुल्क लिया जाएगा। इसे सेट करने के लिए निम्न कमांड का इस्तेमाल करें:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    बदलें `<vm_name>` अपनी वर्चुअल मशीन के नाम से।

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. आपका इमेज क्लासिफ़ायर इस एज डिवाइस पर चल रहा होगा और पोर्ट 80 पर सुन रहा होगा (मानक HTTP पोर्ट). डिफ़ॉल्ट रूप से, वर्चुअल मशीनों पर आने वाले पोर्ट ब्लॉक होते हैं, इसलिए आपको पोर्ट 80 सक्षम करना होगा। पोर्ट नेटवर्क सुरक्षा समूहों में सक्षम किए जाते हैं, इसलिए पहले आपको अपनी VM के नेटवर्क सुरक्षा समूह का नाम जानना होगा। इसे निम्न कमांड से पता कर सकते हैं:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    इसका मान कॉपी करें: `Name` फ़ील्ड।

1. नेटवर्क सुरक्षा समूह में पोर्ट 80 खोलने का नियम जोड़ने के लिए निम्न कमांड चलाएँ:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    बदलें `<nsg name>` पिछले चरण से मिले नेटवर्क सुरक्षा समूह के नाम से।

### कार्य - लागत कम करने के लिए अपनी VM का प्रबंधन करें

1. जब आप अपनी VM का इस्तेमाल नहीं कर रहे हों, तो आपको उसे बंद कर देना चाहिए। VM बंद करने के लिए, निम्न कमांड का इस्तेमाल करें:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    बदलें `<vm_name>` अपनी वर्चुअल मशीन के नाम से।

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. VM को फिर से शुरू करने के लिए, निम्न कमांड का इस्तेमाल करें:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    बदलें `<vm_name>` अपनी वर्चुअल मशीन के नाम से।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
इस दस्तावेज़ का अनुवाद AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) का उपयोग करके किया गया है। जबकि हम सटीकता के लिए प्रयास करते हैं, कृपया ध्यान दें कि स्वचालित अनुवादों में त्रुटियाँ या अशुद्धियाँ हो सकती हैं। मूल दस्तावेज़ अपनी मूल भाषा में ही प्रामाणिक स्रोत माना जाना चाहिए। महत्वपूर्ण जानकारी के लिए, पेशेवर मानव अनुवाद की सिफारिश की जाती है। इस अनुवाद के उपयोग से उत्पन्न किसी भी गलतफहमी या गलत व्याख्या के लिए हम उत्तरदायी नहीं हैं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->