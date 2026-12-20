# IoT Edge အသုံးပြုထားသော virtual machine တစ်ခု ဖန်တီးခြင်း

Azure တွင် virtual machine တစ်ခုကို ဖန်တီးနိုင်သည်။ ၎င်းသည် cloud ပေါ်ရှိ ကွန်ပျူတာတစ်လုံးဖြစ်ပြီး၊ မိမိဆန္ဒရှိသလို ပြင်ဆင်သတ်မှတ်ကာ ကိုယ်ပိုင်ဆော့ဖ်ဝဲများကို အသုံးပြုနိုင်သည်။

> 💁 virtual machine များအကြောင်းကို ပိုမိုဖတ်ရှုနိုင်သည့် [Wikipedia ရှိ Virtual Machine စာမျက်နှာ](https://wikipedia.org/wiki/Virtual_machine).

## လုပ်ငန်းတာဝန် - IoT Edge virtual machine တစ်ခု စနစ်ထည့်သွင်းခြင်း

1. Azure IoT Edge ကို ကြိုတင်ထည့်သွင်းထားသော VM တစ်ခု ဖန်တီးရန် အောက်ပါ command ကို လုပ်ဆောင်ပါ-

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

    အစားထိုးပါ `<vm_name>` ဤ virtual machine အတွက် အမည်တစ်ခုဖြင့်။ ဤအမည်သည် တစ်ကမ္ဘာလုံးတွင် သီးသန့်ဖြစ်ရမည်၊ ထို့ကြောင့် ဥပမာအားဖြင့် `fruit-quality-detector-vm-` ၏နောက်တွင် သင့်အမည် သို့မဟုတ် အခြားတန်ဖိုးတစ်ခုကို ထည့်သုံးပါ။

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. ထိုနေရာမှ image classifier ကို ခေါ်ဆိုရန် VM ၏ IP address သို့မဟုတ် DNS name လိုအပ်ပါမည်။ ၎င်းကို ရယူရန် အောက်ပါ command ကို လုပ်ဆောင်ပါ-

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    အောက်ပါအနက် တစ်ခုခု၏ တန်ဖိုးကို ကူးယူပါ- `PublicIps` အကွက်၊ သို့မဟုတ် `Fqdns` အကွက်။

1. VM များကို အသုံးပြုခအလိုက် ပေးချေရသည်။ ဤစာကို ရေးသားနေချိန်တွင် DS1 VM တစ်လုံးသည် တစ်နာရီလျှင် $0.06 ကျသင့်ပါသည်။ ကုန်ကျစရိတ်ကို လျှော့ချရန်၊ VM ကို အသုံးမပြုချိန်တွင် ပိတ်ထားပြီး ဤပရောဂျက်ကို ပြီးဆုံးသည့်အခါ ဖျက်ပစ်သင့်သည်။

    VM ကို နေ့စဉ် သတ်မှတ်ထားသောအချိန်တစ်ခုတွင် အလိုအလျောက်ပိတ်ရန် စီစဉ်နိုင်သည်။ ထို့ကြောင့် ပိတ်ရန် မေ့သွားပါက အလိုအလျောက်ပိတ်သည့်အချိန်အထိသာ ကုန်ကျစရိတ်ကျသင့်မည်ဖြစ်သည်။ ၎င်းကို သတ်မှတ်ရန် အောက်ပါ command ကို အသုံးပြုပါ-

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    အစားထိုးပါ `<vm_name>` သင့် virtual machine ၏ အမည်ဖြင့်။

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. သင့် image classifier သည် ဤ edge device ပေါ်တွင် အလုပ်လုပ်နေပြီး port 80 ကို နားထောင်နေမည် (ပုံမှန် HTTP port)ဖြစ်သည်။ မူလသတ်မှတ်ချက်အရ virtual machine များတွင် အဝင် port များကို ပိတ်ထားသောကြောင့် port 80 ကို ဖွင့်ပေးရန် လိုအပ်မည်။ Port များကို network security group များတွင် ဖွင့်ပေးရသည်။ ထို့ကြောင့် ဦးစွာ သင့် VM အတွက် network security group ၏ အမည်ကို သိရန်လိုအပ်ပြီး၊ ၎င်းကို အောက်ပါ command ဖြင့် ရှာနိုင်သည်-

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    ၏ တန်ဖိုးကို ကူးယူပါ `Name` အကွက်။

1. Network security group တွင် port 80 ကို ဖွင့်ရန် စည်းမျဉ်းတစ်ခု ထည့်သွင်းသည့် အောက်ပါ command ကို လုပ်ဆောင်ပါ-

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    အစားထိုးပါ `<nsg name>` ယခင်အဆင့်မှ network security group အမည်ဖြင့်။

### လုပ်ငန်းတာဝန် - ကုန်ကျစရိတ်လျှော့ချရန် သင့် VM ကို စီမံခန့်ခွဲခြင်း

1. သင့် VM ကို အသုံးမပြုချိန်တွင် ပိတ်ထားသင့်သည်။ VM ကို ပိတ်ရန် အောက်ပါ command ကို အသုံးပြုပါ-

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    အစားထိုးပါ `<vm_name>` သင့် virtual machine ၏ အမည်ဖြင့်။

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. VM ကို ပြန်လည်စတင်ရန် အောက်ပါ command ကို အသုံးပြုပါ-

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    အစားထိုးပါ `<vm_name>` သင့် virtual machine ၏ အမည်ဖြင့်။

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->