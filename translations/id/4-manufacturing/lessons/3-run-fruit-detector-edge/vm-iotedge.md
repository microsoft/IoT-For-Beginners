# Buat mesin virtual yang menjalankan IoT Edge

Di Azure, Anda dapat membuat mesin virtual—komputer di cloud yang dapat Anda konfigurasi sesuka hati dan menjalankan perangkat lunak Anda sendiri di dalamnya.

> 💁 Anda dapat membaca lebih lanjut tentang mesin virtual di [halaman Mesin Virtual di Wikipedia](https://wikipedia.org/wiki/Virtual_machine).

## Tugas - Siapkan mesin virtual IoT Edge

1. Jalankan perintah berikut untuk membuat VM yang sudah dilengkapi Azure IoT Edge:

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

    Ganti `<vm_name>` dengan nama untuk mesin virtual ini. Nama ini harus unik secara global, jadi gunakan sesuatu seperti `fruit-quality-detector-vm-` dengan nama Anda atau nilai lain di bagian akhir.

    Replace `<username>` and `<password>` with a username and password to use to log in to the VM. These need to be relatively secure, so you can't use admin/password.

    Replace `<connection_string>` with the connection string of your `fruit-quality-detector-edge` IoT Edge device.

    This will create a VM configured as a `DS1 v2` virtual machine. These categories indicate how powerful the machine is, and therefor how much it costs. This VM has 1 CPU and 3.5GB of RAM.

    > 💰 You can see the current pricing of these VMs on the [Azure Virtual Machine pricing guide](https://azure.microsoft.com/pricing/details/virtual-machines/linux/?WT.mc_id=academic-17441-jabenn)

    Once the VM has been created, the IoT Edge runtime will be installed automatically, and configured you connect to your IoT Hub as your `fruit-quality-detector-edge` device.

1. Anda memerlukan alamat IP atau nama DNS VM untuk memanggil pengklasifikasi gambar darinya. Jalankan perintah berikut untuk mendapatkannya:

    ```sh
    az vm list --resource-group fruit-quality-detector \
               --output table \
               --show-details
    ```

    Salin salah satu dari `PublicIps` kolom atau `Fqdns` kolom.

1. VM memerlukan biaya. Pada saat panduan ini ditulis, VM DS1 berharga sekitar $0.06 per jam. Untuk menghemat biaya, matikan VM saat tidak digunakan, lalu hapus setelah Anda selesai dengan proyek ini.

    Anda dapat mengonfigurasi VM agar mati secara otomatis pada waktu tertentu setiap hari. Artinya, jika Anda lupa mematikannya, Anda tidak akan ditagih lebih lama dari waktu hingga VM mati otomatis. Gunakan perintah berikut untuk mengaturnya:

    ```sh
    az vm auto-shutdown --resource-group fruit-quality-detector \
                        --name <vm_name> \
                        --time <shutdown_time_utc>
    ```

    Ganti `<vm_name>` dengan nama mesin virtual Anda.

    Replace `<shutdown_time_utc>` with the UTC time that you want the VM to shut down using 4 digits as HHMM. For example, if you want to shutdown at midnight UTC, you would set this to `0000`. For 7:30PM on the west coast of the USA, you would use 0230 (7:30PM on the US west coast is 2:30AM UTC).

1. Pengklasifikasi gambar Anda akan berjalan di perangkat edge ini dan mendengarkan pada port 80 (port HTTP standar). Secara default, port masuk pada mesin virtual diblokir, jadi Anda perlu mengaktifkan port 80. Port diaktifkan pada grup keamanan jaringan, jadi pertama-tama Anda perlu mengetahui nama grup keamanan jaringan untuk VM Anda, yang dapat ditemukan dengan perintah berikut:

    ```sh
    az network nsg list --resource-group fruit-quality-detector \
                        --output table
    ```

    Salin nilai dari kolom `Name` .

1. Jalankan perintah berikut untuk menambahkan aturan yang membuka port 80 pada grup keamanan jaringan:

    ```sh
    az network nsg rule create \
                        --resource-group fruit-quality-detector \
                        --name Port_80 \
                        --protocol tcp \
                        --priority 1010 \
                        --destination-port-range 80 \
                        --nsg-name <nsg name>
    ```

    Ganti `<nsg name>` dengan nama grup keamanan jaringan dari langkah sebelumnya.

### Tugas - Kelola VM Anda untuk mengurangi biaya

1. Saat tidak menggunakan VM, Anda sebaiknya mematikannya. Untuk mematikan VM, gunakan perintah berikut:

    ```sh
    az vm deallocate --resource-group fruit-quality-detector \
                     --name <vm_name>
    ```

    Ganti `<vm_name>` dengan nama mesin virtual Anda.

    > 💁 There is an `az vm stop` command which will stop the VM, but it keeps the computer allocated to you, so you still pay as if it was still running.

1. Untuk memulai ulang VM, gunakan perintah berikut:

    ```sh
    az vm start --resource-group fruit-quality-detector \
                --name <vm_name>
    ```

    Ganti `<vm_name>` dengan nama mesin virtual Anda.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->