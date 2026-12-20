# Cipta mesin maya yang menjalankan IoT Edge

Di Azure, anda boleh mencipta mesin maya — komputer dalam awan yang boleh anda konfigurasi mengikut kehendak anda dan jalankan perisian anda sendiri padanya.

> 💁 Anda boleh membaca lebih lanjut tentang mesin maya di [Halaman Mesin Maya di Wikipedia](https://wikipedia.org/wiki/Virtual_machine).

## Tugasan - Sediakan mesin maya IoT Edge

1. Jalankan perintah berikut untuk mencipta VM yang telah diprapasang dengan Azure IoT Edge:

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

    Gantikan `<vm_name>` dengan nama untuk mesin maya ini. Nama ini perlu unik secara global, jadi gunakan sesuatu seperti `fruit-quality-detector-vm-` dengan nama anda atau nilai lain di hujungnya.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. Anda memerlukan alamat IP atau nama DNS VM untuk memanggil pengelas imej daripadanya. Jalankan perintah berikut untuk mendapatkannya:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    Salin sama ada nilai `PublicIps` medan atau `Fqdns` medan.

1. VM memerlukan kos. Pada masa penulisan ini, VM DS1 berharga kira-kira $0.06 sejam. Untuk mengurangkan kos, anda patut mematikan VM apabila tidak menggunakannya, dan memadamkannya apabila anda selesai dengan projek ini.

    Anda boleh mengkonfigurasi VM untuk dimatikan secara automatik pada waktu tertentu setiap hari. Ini bermakna jika anda terlupa mematikannya, anda tidak akan dikenakan bayaran melebihi tempoh sehingga waktu penutupan automatik. Gunakan perintah berikut untuk menetapkannya:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    Gantikan `<vm_name>` dengan nama mesin maya anda.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. Pengelas imej anda akan dijalankan pada peranti pinggir ini dan mendengar pada port 80 (iaitu port HTTP standard). Secara lalai, port masuk pada mesin maya disekat, jadi anda perlu mendayakan port 80. Port didayakan dalam kumpulan keselamatan rangkaian, jadi pertama sekali anda perlu mengetahui nama kumpulan keselamatan rangkaian untuk VM anda, yang boleh anda temukan dengan perintah berikut:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    Salin nilai `Name` medan.

1. Jalankan perintah berikut untuk menambah peraturan bagi membuka port 80 pada kumpulan keselamatan rangkaian:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    Gantikan `<nsg name>` dengan nama kumpulan keselamatan rangkaian daripada langkah sebelumnya.

### Tugasan - urus VM anda untuk mengurangkan kos

1. Apabila anda tidak menggunakan VM, anda patut mematikannya. Untuk mematikan VM, gunakan perintah berikut:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    Gantikan `<vm_name>` dengan nama mesin maya anda.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. Untuk memulakan semula VM, gunakan perintah berikut:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    Gantikan `<vm_name>` dengan nama mesin maya anda.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->