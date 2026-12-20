# IoT Edge പ്രവർത്തിക്കുന്ന ഒരു വെർച്വൽ മെഷീൻ സൃഷ്ടിക്കുക

Azure-ൽ, നിങ്ങൾക്ക് ഇഷ്ടമുള്ള രീതിയിൽ ക്രമീകരിച്ച് സ്വന്തം സോഫ്റ്റ്‌വെയർ പ്രവർത്തിപ്പിക്കാവുന്ന ക്ലൗഡിലെ ഒരു കമ്പ്യൂട്ടറായ വെർച്വൽ മെഷീൻ സൃഷ്ടിക്കാം.

> 💁 വെർച്വൽ മെഷീനുകളെക്കുറിച്ച് കൂടുതൽ വായിക്കാം [വിക്കിപീഡിയയിലെ വെർച്വൽ മെഷീൻ പേജ്](https://wikipedia.org/wiki/Virtual_machine).

## ചുമതല - ഒരു IoT Edge വെർച്വൽ മെഷീൻ സജ്ജീകരിക്കുക

1. Azure IoT Edge ഇതിനകം ഇൻസ്റ്റാൾ ചെയ്തിട്ടുള്ള ഒരു VM സൃഷ്ടിക്കാൻ താഴെക്കൊടുത്തിരിക്കുന്ന കമാൻഡ് പ്രവർത്തിപ്പിക്കുക:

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

    മാറ്റിസ്ഥാപിക്കുക `<vm_name>` ഈ വെർച്വൽ മെഷീന് ഒരു പേരുനൽകി. പേര് ആഗോളതലത്തിൽ തനതായിരിക്കണം, അതിനാൽ ഇതുപോലൊന്ന് ഉപയോഗിക്കുക `fruit-quality-detector-vm-` അവസാനത്തിൽ നിങ്ങളുടെ പേരോ മറ്റൊരു മൂല്യമോ ചേർത്ത്.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. ഇമേജ് ക്ലാസിഫയർ അതിൽ നിന്ന് വിളിക്കാൻ VM-ന്റെ IP വിലാസമോ DNS പേരോ ആവശ്യമാണ്. ഇത് ലഭിക്കാൻ താഴെക്കൊടുത്തിരിക്കുന്ന കമാൻഡ് പ്രവർത്തിപ്പിക്കുക:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    താഴെപ്പറയുന്നവയിൽ ഏതെങ്കിലും ഒന്നിന്റെ `PublicIps` ഫീൽഡിന്റെയോ `Fqdns` ഫീൽഡിന്റെയോ ഒരു പകർപ്പ് എടുക്കുക.

1. VM-കൾക്ക് പണം ചെലവാകും. ഈ രേഖ എഴുതുന്ന സമയത്ത്, ഒരു DS1 VM-ന് ഏകദേശം $0.06 മണിക്കൂറിന് ചെലവാകും. ചെലവ് കുറയ്ക്കാൻ, ഉപയോഗിക്കാത്തപ്പോൾ VM അടച്ചിടുകയും ഈ പ്രോജക്റ്റ് പൂർത്തിയാകുമ്പോൾ അത് ഇല്ലാതാക്കുകയും വേണം.

    ഓരോ ദിവസവും ഒരു നിശ്ചിത സമയത്ത് സ്വയമേവ അടയുന്ന വിധത്തിൽ VM ക്രമീകരിക്കാം. അതായത്, അടയ്ക്കാൻ മറന്നാലും സ്വയമേവ അടയ്ക്കുന്നതുവരെയുള്ള സമയത്തേക്കാൾ കൂടുതലിന് നിങ്ങളിൽ നിന്ന് നിരക്ക് ഈടാക്കില്ല. ഇത് സജ്ജീകരിക്കാൻ താഴെക്കൊടുത്തിരിക്കുന്ന കമാൻഡ് ഉപയോഗിക്കുക:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    മാറ്റിസ്ഥാപിക്കുക `<vm_name>` നിങ്ങളുടെ വെർച്വൽ മെഷീന്റെ പേര് ഉപയോഗിച്ച്.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. നിങ്ങളുടെ ഇമേജ് ക്ലാസിഫയർ ഈ എഡ്ജ് ഉപകരണത്തിൽ പ്രവർത്തിക്കുകയും പോർട്ട് 80-ൽ കേൾക്കുകയും ചെയ്യും (സാധാരണ HTTP പോർട്ട്). സ്വതവേ, വെർച്വൽ മെഷീനുകളിൽ ഇൻബൗണ്ട് പോർട്ടുകൾ തടഞ്ഞിരിക്കും, അതിനാൽ പോർട്ട് 80 പ്രവർത്തനക്ഷമമാക്കേണ്ടതുണ്ട്. നെറ്റ്‌വർക്ക് സുരക്ഷാ ഗ്രൂപ്പുകളിലാണ് പോർട്ടുകൾ പ്രവർത്തനക്ഷമമാക്കുന്നത്. അതിനാൽ ആദ്യം നിങ്ങളുടെ VM-ന്റെ നെറ്റ്‌വർക്ക് സുരക്ഷാ ഗ്രൂപ്പിന്റെ പേര് കണ്ടെത്തണം. താഴെക്കൊടുത്തിരിക്കുന്ന കമാൻഡ് ഉപയോഗിച്ച് അത് കണ്ടെത്താം:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    ന്റെ മൂല്യം പകർത്തുക `Name` ഫീൽഡ്.

1. നെറ്റ്‌വർക്ക് സുരക്ഷാ ഗ്രൂപ്പിൽ പോർട്ട് 80 തുറക്കുന്നതിനുള്ള നിയമം ചേർക്കാൻ താഴെക്കൊടുത്തിരിക്കുന്ന കമാൻഡ് പ്രവർത്തിപ്പിക്കുക:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    മാറ്റിസ്ഥാപിക്കുക `<nsg name>` മുമ്പത്തെ ഘട്ടത്തിൽ ലഭിച്ച നെറ്റ്‌വർക്ക് സുരക്ഷാ ഗ്രൂപ്പിന്റെ പേര് ഉപയോഗിച്ച്.

### ചുമതല - ചെലവ് കുറയ്ക്കാൻ നിങ്ങളുടെ VM കൈകാര്യം ചെയ്യുക

1. നിങ്ങളുടെ VM ഉപയോഗിക്കാത്തപ്പോൾ അത് അടച്ചിടണം. VM അടയ്ക്കാൻ താഴെക്കൊടുത്തിരിക്കുന്ന കമാൻഡ് ഉപയോഗിക്കുക:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    മാറ്റിസ്ഥാപിക്കുക `<vm_name>` നിങ്ങളുടെ വെർച്വൽ മെഷീന്റെ പേര് ഉപയോഗിച്ച്.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. VM വീണ്ടും ആരംഭിക്കാൻ താഴെക്കൊടുത്തിരിക്കുന്ന കമാൻഡ് ഉപയോഗിക്കുക:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    മാറ്റിസ്ഥാപിക്കുക `<vm_name>` നിങ്ങളുടെ വെർച്വൽ മെഷീന്റെ പേര് ഉപയോഗിച്ച്.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**അറിയിപ്പ്**:
ഈ രേഖ AI പരിഭാഷാ സേവനം [Co-op Translator](https://github.com/Azure/co-op-translator) ഉപയോഗിച്ച് പരിഭാഷപ്പെടുത്തിയതാണ്. ഞങ്ങൾ കൃത്യതയ്ക്കായി ശ്രമിക്കുന്നുവെങ്കിലും, ഓട്ടോമേറ്റഡ് പരിഭാഷകളിൽ പിഴവുകൾ അല്ലെങ്കിൽ തെറ്റായ വിവരങ്ങൾ ഉണ്ടാകാൻ സാധ്യതയുണ്ട്. അതിന്റെ സ്വാഭാവിക ഭാഷയിലുള്ള അസൽ രേഖയാണ് പ്രാമാണികമായ ഉറവിടമായി പരിഗണിക്കേണ്ടത്. നിർണായകമായ വിവരങ്ങൾക്ക്, പ്രൊഫഷണൽ മനുഷ്യ പരിഭാഷ ശുപാർശ ചെയ്യുന്നു. ഈ പരിഭാഷ ഉപയോഗിച്ച് ഉണ്ടാകുന്ന തെറ്റിദ്ധാരണകൾ അല്ലെങ്കിൽ തെറ്റായ വ്യാഖ്യാനങ്ങൾക്കായി ഞങ്ങൾ ഉത്തരവാദികളല്ല.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->