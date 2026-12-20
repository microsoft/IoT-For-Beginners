# Bersihkan proyek Anda

Setelah menyelesaikan setiap proyek, sebaiknya hapus sumber daya cloud Anda.

Dalam pelajaran untuk setiap proyek, Anda mungkin telah membuat beberapa hal berikut:

* Grup Sumber Daya
* IoT Hub
* Pendaftaran perangkat IoT
* Akun Storage
* Aplikasi Functions
* Akun Azure Maps
* Proyek custom vision
* Azure Container Registry
* Sumber daya cognitive services

Sebagian besar sumber daya ini tidak dikenai biaya—baik karena sepenuhnya gratis maupun karena Anda menggunakan tingkat gratis. Untuk layanan yang memerlukan tingkat berbayar, Anda telah menggunakannya pada tingkat yang termasuk dalam kuota gratis, atau biayanya hanya beberapa sen.

Meskipun biayanya relatif rendah, sebaiknya hapus sumber daya ini setelah selesai. Misalnya, Anda hanya dapat memiliki satu IoT Hub yang menggunakan tingkat gratis. Jadi, jika ingin membuat IoT Hub lain, Anda harus menggunakan tingkat berbayar.

Semua layanan Anda dibuat di dalam Grup Sumber Daya, sehingga pengelolaannya lebih mudah. Anda dapat menghapus Grup Sumber Daya, dan semua layanan di dalamnya juga akan dihapus.

Untuk menghapus Grup Sumber Daya, jalankan perintah berikut di terminal atau command prompt Anda:

```sh
az group delete --name <resource-group-name>
```

Ganti `<resource-group-name>` dengan nama Grup Sumber Daya yang ingin Anda hapus.

Konfirmasi akan muncul:

```output
Are you sure you want to perform this operation? (y/n): 
```

Tekan `y` untuk mengonfirmasi dan menghapus Grup Sumber Daya.

Penghapusan semua layanan akan memerlukan waktu.

> 💁 Anda dapat membaca selengkapnya tentang penghapusan grup sumber daya di [dokumentasi Azure Resource Manager tentang penghapusan grup sumber daya dan sumber daya di Microsoft Docs](https://docs.microsoft.com/azure/azure-resource-manager/management/delete-resource-group?WT.mc_id=academic-17441-jabenn&tabs=azure-cli)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->