# IoT Edge চালিত একটি ভার্চুয়াল মেশিন তৈরি করুন

Azure-এ আপনি একটি ভার্চুয়াল মেশিন তৈরি করতে পারেন—ক্লাউডের একটি কম্পিউটার, যেটি আপনার ইচ্ছামতো কনফিগার করে তাতে নিজের সফটওয়্যার চালাতে পারেন।

> 💁 ভার্চুয়াল মেশিন সম্পর্কে আরও পড়তে পারেন [উইকিপিডিয়ায় ভার্চুয়াল মেশিনের পৃষ্ঠা](https://wikipedia.org/wiki/Virtual_machine).

## কাজ — একটি IoT Edge ভার্চুয়াল মেশিন সেট আপ করুন

1. আগে থেকেই Azure IoT Edge ইনস্টল করা আছে এমন একটি VM তৈরি করতে নিচের কমান্ডটি চালান:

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

    এর বদলে ব্যবহার করুন `<vm_name>` এই ভার্চুয়াল মেশিনের একটি নাম। নামটি বিশ্বব্যাপী অনন্য হতে হবে, তাই এমন কিছু ব্যবহার করুন `fruit-quality-detector-vm-` যার শেষে আপনার নাম বা অন্য কোনো মান থাকবে।

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. ইমেজ ক্লাসিফায়ারটি চালানোর জন্য VM-এর IP ঠিকানা অথবা DNS নাম প্রয়োজন হবে। এটি পেতে নিচের কমান্ডটি চালান:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    নিচের যেকোনো একটির মান কপি করুন: `PublicIps` ফিল্ডটি, অথবা `Fqdns` ফিল্ডটি।

1. VM ব্যবহারে খরচ হয়। এই লেখাটি তৈরির সময়, একটি DS1 VM-এর খরচ প্রায় $প্রতি ঘণ্টায় 0.06। খরচ কম রাখতে, ব্যবহার না করার সময় VM বন্ধ করে দিন এবং এই প্রকল্পের কাজ শেষ হলে মুছে ফেলুন।

    আপনি প্রতিদিন একটি নির্দিষ্ট সময়ে স্বয়ংক্রিয়ভাবে বন্ধ হওয়ার জন্য VM কনফিগার করতে পারেন। এর মানে, আপনি বন্ধ করতে ভুলে গেলেও, স্বয়ংক্রিয়ভাবে বন্ধ হওয়ার সময় পর্যন্তই আপনাকে বিল করা হবে। এটি সেট করতে নিচের কমান্ডটি ব্যবহার করুন:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    এর বদলে ব্যবহার করুন `<vm_name>` আপনার ভার্চুয়াল মেশিনের নাম।

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. আপনার ইমেজ ক্লাসিফায়ার এই এজ ডিভাইসে চলবে এবং পোর্ট 80-এ সংযোগের জন্য অপেক্ষা করবে (প্রমিত HTTP পোর্ট)। ডিফল্টভাবে, ভার্চুয়াল মেশিনে ইনবাউন্ড পোর্টগুলো বন্ধ থাকে, তাই আপনাকে পোর্ট 80 চালু করতে হবে। নেটওয়ার্ক সিকিউরিটি গ্রুপে পোর্ট চালু করা হয়, তাই প্রথমে আপনার VM-এর নেটওয়ার্ক সিকিউরিটি গ্রুপের নাম জানতে হবে। নিচের কমান্ড দিয়ে এটি খুঁজে পেতে পারেন:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    এর মানটি কপি করুন `Name` ফিল্ডটির।

1. নেটওয়ার্ক সিকিউরিটি গ্রুপে পোর্ট 80 খোলার নিয়ম যোগ করতে নিচের কমান্ডটি চালান:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    এর বদলে ব্যবহার করুন `<nsg name>` আগের ধাপ থেকে পাওয়া নেটওয়ার্ক সিকিউরিটি গ্রুপের নাম।

### কাজ — খরচ কমাতে আপনার VM পরিচালনা করুন

1. VM ব্যবহার না করার সময় এটি বন্ধ করে দেওয়া উচিত। VM বন্ধ করতে নিচের কমান্ডটি ব্যবহার করুন:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    এর বদলে ব্যবহার করুন `<vm_name>` আপনার ভার্চুয়াল মেশিনের নাম।

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. VM পুনরায় চালু করতে নিচের কমান্ডটি ব্যবহার করুন:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    এর বদলে ব্যবহার করুন `<vm_name>` আপনার ভার্চুয়াল মেশিনের নাম।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**অস্বীকৃতি**:
এই নথিটি AI অনুবাদ পরিষেবা [Co-op Translator](https://github.com/Azure/co-op-translator) ব্যবহার করে অনূদিত হয়েছে। যদিও আমরা শুদ্ধতার জন্য চেষ্টা করি, অনুগ্রহ করে মনে রাখবেন যে স্বয়ংক্রিয় অনুবাদে ত্রুটি বা অসঙ্গতি থাকতে পারে। মূল নথিটি তার স্বভাষায় কর্তৃত্বপূর্ণ উৎস হিসেবে বিবেচিত হওয়া উচিত। গুরুত্বপূর্ণ তথ্যের জন্য পেশাদার মানব অনুবাদ সুপারিশ করা হয়। এই অনুবাদের ব্যবহারে প্রয়োজনীয় ভুল বোঝাবুঝি বা ভুল ব্যাখ্যার জন্য আমরা দায়বদ্ধ নই।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->