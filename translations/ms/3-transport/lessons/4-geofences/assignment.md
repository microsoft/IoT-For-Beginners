# Hantar pemberitahuan menggunakan Twilio

## Arahan

Dalam kod anda setakat ini, anda hanya mencatat jarak ke geofence. Dalam tugasan ini, anda perlu menambahkan pemberitahuan, sama ada mesej teks atau e-mel, apabila koordinat GPS berada di dalam geofence.

Azure Functions mempunyai banyak pilihan untuk pengikatan, termasuk kepada perkhidmatan pihak ketiga seperti Twilio, sebuah platform komunikasi.

* Daftar untuk akaun percuma di [Twilio.com](https://www.twilio.com)
* Baca dokumentasi tentang pengikatan Azure Functions kepada Twilio SMS di [halaman pengikatan Twilio untuk Azure Functions dalam Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-twilio?WT.mc_id=academic-17441-jabenn&tabs=python).
* Baca dokumentasi tentang pengikatan Azure Functions kepada Twilio SendGrid untuk menghantar e-mel di [halaman pengikatan SendGrid untuk Azure Functions dalam Microsoft Docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-sendgrid?WT.mc_id=academic-17441-jabenn&tabs=python).
* Tambahkan pengikatan pada aplikasi Functions anda untuk menerima pemberitahuan apabila koordinat GPS berada di dalam atau di luar geofence — bukan kedua-duanya.

## Rubrik

| Kriteria | Cemerlang | Memadai | Perlu Penambahbaikan |
| -------- | --------- | -------- | ----------------- |
| Konfigurasikan pengikatan Functions dan terima e-mel atau SMS | Berjaya mengkonfigurasikan pengikatan Functions dan menerima e-mel atau SMS apabila koordinat berada di dalam atau di luar geofence, tetapi bukan kedua-duanya | Berjaya mengkonfigurasikan pengikatan tetapi tidak dapat menghantar e-mel atau SMS, atau hanya dapat menghantarnya apabila koordinat berada di dalam dan di luar geofence | Tidak dapat mengkonfigurasikan pengikatan dan menghantar e-mel atau SMS |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->