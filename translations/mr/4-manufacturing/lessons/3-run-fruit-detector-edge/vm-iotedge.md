# IoT Edge चालवणारी व्हर्च्युअल मशीन तयार करा

Azure मध्ये तुम्ही व्हर्च्युअल मशीन तयार करू शकता—क्लाउडमधील असा संगणक, जो तुम्ही तुमच्या इच्छेनुसार कॉन्फिगर करू शकता आणि त्यावर तुमचे स्वतःचे सॉफ्टवेअर चालवू शकता.

> 💁 व्हर्च्युअल मशीनबद्दल अधिक माहिती तुम्ही येथे वाचू शकता: [Wikipedia वरील Virtual Machine पृष्ठ](https://wikipedia.org/wiki/Virtual_machine).

## कार्य - IoT Edge व्हर्च्युअल मशीन सेट अप करा

1. Azure IoT Edge आधीपासून स्थापित असलेली VM तयार करण्यासाठी पुढील कमांड चालवा:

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

    बदला `<vm_name>` या व्हर्च्युअल मशीनच्या नावाने. हे नाव जागतिक स्तरावर अद्वितीय असणे आवश्यक आहे, त्यामुळे यासारखे काहीतरी वापरा `fruit-quality-detector-vm-` आणि शेवटी तुमचे नाव किंवा दुसरे एखादे मूल्य जोडा.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. इमेज क्लासिफायरला कॉल करण्यासाठी तुम्हाला VM चा IP पत्ता किंवा DNS नाव आवश्यक असेल. ते मिळवण्यासाठी पुढील कमांड चालवा:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    यापैकी एकाची प्रत करून ठेवा: `PublicIps` फील्ड किंवा `Fqdns` फील्ड.

1. VM वापरण्यासाठी पैसे लागतात. हे लिहिताना, DS1 VM ची किंमत अंदाजे $प्रति तास 0.06 आहे. खर्च कमी ठेवण्यासाठी, VM वापरत नसताना ते बंद करा आणि हा प्रकल्प पूर्ण झाल्यावर ते हटवा.

    तुम्ही तुमची VM दररोज ठरावीक वेळी आपोआप बंद होईल अशी कॉन्फिगर करू शकता. त्यामुळे तुम्ही ते बंद करायला विसरलात, तरी स्वयंचलितपणे बंद होईपर्यंतच्या वेळेपुरतेच शुल्क आकारले जाईल. हे सेट करण्यासाठी पुढील कमांड वापरा:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    बदला `<vm_name>` तुमच्या व्हर्च्युअल मशीनच्या नावाने.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. तुमचा इमेज क्लासिफायर या एज डिव्हाइसवर पोर्ट 80 वर ऐकत चालू असेल (मानक HTTP पोर्ट)। डीफॉल्टनुसार, व्हर्च्युअल मशीनमध्ये येणारे पोर्ट ब्लॉक केलेले असतात, त्यामुळे तुम्हाला पोर्ट 80 सक्षम करावे लागेल. पोर्ट नेटवर्क सिक्युरिटी ग्रुपमध्ये सक्षम केले जातात, त्यामुळे प्रथम तुमच्या VM च्या नेटवर्क सिक्युरिटी ग्रुपचे नाव शोधणे आवश्यक आहे. ते पुढील कमांडने शोधता येईल:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    चे मूल्य कॉपी करा: `Name` फील्ड.

1. नेटवर्क सिक्युरिटी ग्रुपमध्ये पोर्ट 80 उघडण्यासाठी नियम जोडणारी पुढील कमांड चालवा:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    बदला `<nsg name>` मागील पायरीतील नेटवर्क सिक्युरिटी ग्रुपच्या नावाने.

### कार्य - खर्च कमी करण्यासाठी तुमची VM व्यवस्थापित करा

1. तुमची VM वापरत नसताना ती बंद करा. VM बंद करण्यासाठी पुढील कमांड वापरा:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    बदला `<vm_name>` तुमच्या व्हर्च्युअल मशीनच्या नावाने.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. VM पुन्हा सुरू करण्यासाठी पुढील कमांड वापरा:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    बदला `<vm_name>` तुमच्या व्हर्च्युअल मशीनच्या नावाने.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**अस्वीकरण**:
हा दस्तऐवज AI भाषांतर सेवा [Co-op Translator](https://github.com/Azure/co-op-translator) चा वापर करून अनुवादित केला आहे. जरी आम्ही अचूकतेसाठी प्रयत्न करतो, तरी कृपया लक्षात घ्या की स्वयंचलित भाषांतरांमध्ये त्रुटी किंवा अचूकतेची कमतरता असू शकते. मूळ दस्तऐवज त्याच्या मूळ भाषेत अधिकृत स्रोत मानला पाहिजे. महत्त्वाची माहिती असल्यास, व्यावसायिक मानवी भाषांतराची शिफारस केली जाते. या भाषांतराच्या वापरामुळे उद्भवणाऱ्या कोणत्याही गैरसमज किंवा चुकीच्या अर्थलावणीसाठी आम्ही जबाबदार नाही.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->