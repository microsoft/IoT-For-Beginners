# Bersihkan projek anda

Selepas anda menyelesaikan setiap projek, eloklah anda memadamkan sumber awan anda.

Dalam pelajaran bagi setiap projek, anda mungkin telah mencipta beberapa perkara berikut:

* Kumpulan Sumber
* IoT Hub
* pendaftaran peranti IoT
* Akaun Storan
* Aplikasi Functions
* Akaun Azure Maps
* projek Custom Vision
* Azure Container Registry
* sumber perkhidmatan kognitif

Kebanyakan sumber ini tidak dikenakan kos — sama ada ia percuma sepenuhnya atau anda menggunakan peringkat percuma. Bagi perkhidmatan yang memerlukan peringkat berbayar, anda telah menggunakannya pada tahap yang termasuk dalam elaun percuma, atau kosnya hanya beberapa sen.

Walaupun kosnya agak rendah, sumber ini wajar dipadamkan apabila anda selesai menggunakannya. Sebagai contoh, anda hanya boleh mempunyai satu IoT Hub pada peringkat percuma, jadi jika anda ingin mencipta yang lain, anda perlu menggunakan peringkat berbayar.

Semua perkhidmatan anda dicipta dalam Kumpulan Sumber, dan ini memudahkan pengurusannya. Anda boleh memadamkan Kumpulan Sumber itu, dan semua perkhidmatan dalam Kumpulan Sumber tersebut akan turut dipadamkan.

Untuk memadamkan Kumpulan Sumber, jalankan perintah berikut dalam terminal atau gesaan perintah anda:

```sh
az group delete --name <resource-group-name>
```

Gantikan `<resource-group-name>` dengan nama Kumpulan Sumber yang ingin anda gunakan.

Pengesahan akan dipaparkan:

```output
Are you sure you want to perform this operation? (y/n): 
```

Masukkan `y` untuk mengesahkan dan memadamkan Kumpulan Sumber.

Pemadaman semua perkhidmatan akan mengambil sedikit masa.

> 💁 Anda boleh membaca lebih lanjut tentang pemadaman kumpulan sumber dalam [dokumentasi pemadaman kumpulan sumber dan sumber Azure Resource Manager di Microsoft Docs](https://docs.microsoft.com/azure/azure-resource-manager/management/delete-resource-group?WT.mc_id=academic-17441-jabenn&tabs=azure-cli)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->