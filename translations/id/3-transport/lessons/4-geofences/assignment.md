# Kirim notifikasi menggunakan Twilio

## Petunjuk

Sejauh ini, dalam kode Anda hanya mencatat jarak ke geofence. Dalam tugas ini, Anda perlu menambahkan notifikasi, baik pesan teks maupun email, saat koordinat GPS berada di dalam geofence.

Azure Functions memiliki banyak opsi binding, termasuk ke layanan pihak ketiga seperti Twilio, sebuah platform komunikasi.

* Daftar untuk mendapatkan akun gratis di [Twilio.com](https://www.twilio.com)
* Baca dokumentasi tentang binding Azure Functions ke Twilio SMS di [halaman binding Twilio untuk Azure Functions di Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-twilio?WT.mc_id=academic-17441-jabenn&tabs=python).
* Baca dokumentasi tentang binding Azure Functions ke Twilio SendGrid untuk mengirim email di [halaman binding SendGrid Azure Functions di Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-sendgrid?WT.mc_id=academic-17441-jabenn&tabs=python).
* Tambahkan binding ke aplikasi Functions Anda agar menerima notifikasi saat koordinat GPS berada di dalam atau di luar geofence—bukan keduanya.

## Rubrik

| Kriteria | Sangat Baik | Memadai | Perlu Peningkatan |
| -------- | --------- | -------- | ----------------- |
| Mengonfigurasi binding functions dan menerima email atau SMS | Berhasil mengonfigurasi binding functions dan menerima email atau SMS saat koordinat berada di dalam atau di luar geofence, tetapi tidak keduanya | Berhasil mengonfigurasi binding, tetapi tidak dapat mengirim email atau SMS, atau hanya dapat mengirim saat koordinat berada di dalam sekaligus di luar geofence | Tidak berhasil mengonfigurasi binding dan mengirim email atau SMS |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->