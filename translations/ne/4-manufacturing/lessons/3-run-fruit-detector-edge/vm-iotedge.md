# IoT Edge चल्ने भर्चुअल मेसिन सिर्जना गर्नुहोस्

Azure मा, तपाईं भर्चुअल मेसिन सिर्जना गर्न सक्नुहुन्छ—क्लाउडमा रहेको एउटा कम्प्युटर, जसलाई तपाईं आफूले चाहेको कुनै पनि तरिकाले कन्फिगर गर्न र त्यसमा आफ्नै सफ्टवेयर चलाउन सक्नुहुन्छ।

> 💁 तपाईं भर्चुअल मेसिनबारे थप जानकारी [Wikipedia को Virtual Machine पृष्ठमा पढ्न सक्नुहुन्छ](https://wikipedia.org/wiki/Virtual_machine).

## कार्य - IoT Edge भर्चुअल मेसिन सेटअप गर्नुहोस्

1. Azure IoT Edge पहिले नै इन्स्टल गरिएको VM सिर्जना गर्न निम्न आदेश चलाउनुहोस्:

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

    यसलाई बदल्नुहोस् `<vm_name>` यो भर्चुअल मेसिनको नामले। यो विश्वभरि अद्वितीय हुनुपर्छ, त्यसैले यस्तो केही प्रयोग गर्नुहोस् `fruit-quality-detector-vm-` र अन्त्यमा आफ्नो नाम वा अर्को मान राख्नुहोस्।

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. यसबाट छवि वर्गीकरणकर्तालाई कल गर्न तपाईंलाई VM को IP ठेगाना वा DNS नाम चाहिन्छ। यो प्राप्त गर्न निम्न आदेश चलाउनुहोस्:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    यीमध्ये कुनै एकको प्रतिलिपि लिनुहोस्: `PublicIps` फिल्ड वा `Fqdns` फिल्ड।

1. VM चलाउन शुल्क लाग्छ। यो लेख लेख्दाको समयमा, DS1 VM को लागत प्रति घण्टा करिब $०.०६ हुन्छ। लागत कम राख्न, VM प्रयोग नगर्दा यसलाई बन्द गर्नुपर्छ र यो परियोजना पूरा भएपछि मेटाउनुपर्छ।

    तपाईंले VM लाई प्रत्येक दिन निश्चित समयमा स्वतः बन्द हुने गरी कन्फिगर गर्न सक्नुहुन्छ। यसको अर्थ, तपाईंले यसलाई बन्द गर्न बिर्सनुभयो भने पनि स्वचालित रूपमा बन्द हुने समयसम्मको अवधिभन्दा बढीको शुल्क लाग्ने छैन। यो सेट गर्न निम्न आदेश प्रयोग गर्नुहोस्:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    यसलाई बदल्नुहोस् `<vm_name>` आफ्नो भर्चुअल मेसिनको नामले।

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. तपाईंको छवि वर्गीकरणकर्ता यो एज उपकरणमा चल्नेछ र पोर्ट 80 मा सुनिरहेको हुनेछ (मानक HTTP पोर्ट)। पूर्वनिर्धारित रूपमा, भर्चुअल मेसिनहरूमा आगमन पोर्टहरू अवरुद्ध हुन्छन्, त्यसैले तपाईंले पोर्ट 80 सक्षम गर्नुपर्नेछ। पोर्टहरू नेटवर्क सुरक्षा समूहहरूमा सक्षम गरिन्छन्, त्यसैले पहिले तपाईंले आफ्नो VM को नेटवर्क सुरक्षा समूहको नाम थाहा पाउनुपर्छ। यो निम्न आदेशबाट पत्ता लगाउन सक्नुहुन्छ:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    को मान प्रतिलिपि गर्नुहोस् `Name` फिल्ड।

1. नेटवर्क सुरक्षा समूहमा पोर्ट 80 खोल्ने नियम थप्न निम्न आदेश चलाउनुहोस्:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    यसलाई बदल्नुहोस् `<nsg name>` अघिल्लो चरणको नेटवर्क सुरक्षा समूहको नामले।

### कार्य - लागत घटाउन आफ्नो VM व्यवस्थापन गर्नुहोस्

1. आफ्नो VM प्रयोग नगर्दा यसलाई बन्द गर्नुपर्छ। VM बन्द गर्न निम्न आदेश प्रयोग गर्नुहोस्:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    यसलाई बदल्नुहोस् `<vm_name>` आफ्नो भर्चुअल मेसिनको नामले।

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. VM पुनः सुरु गर्न निम्न आदेश प्रयोग गर्नुहोस्:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    यसलाई बदल्नुहोस् `<vm_name>` आफ्नो भर्चुअल मेसिनको नामले।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
यो दस्तावेज़ AI अनुवाद सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) प्रयोग गरेर अनुवाद गरिएको हो। हामी सही हुन प्रयास गर्छौं, तर कृपया जानकार हुनुस् कि स्वचालित अनुवादमा त्रुटिहरू वा अशुद्धताहरू हुन सक्छन्। मूल दस्तावेज़ यसको मूल भाषामा आधिकारिक स्रोत मानिनुपर्छ। महत्वपूर्ण जानकारीका लागि व्यावसायिक मानव अनुवाद सिफारिस गरिन्छ। यस अनुवादको प्रयोगबाट उत्पन्न कुनै पनि गलत बुझाइ वा त्रुटिको लागि हामी जिम्मेवार छैनौं।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->