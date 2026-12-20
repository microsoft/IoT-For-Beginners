# Bina pengesan kualiti buah

## Arahan

Bina pengesan kualiti buah!

Gunakan semua yang telah anda pelajari setakat ini untuk membina prototaip pengesan kualiti buah. Cetuskan pengelasan imej berdasarkan jarak menggunakan model AI yang dijalankan pada peranti pinggir, simpan hasil pengelasan dalam storan dan kawal LED berdasarkan tahap kematangan buah.

Anda sepatutnya dapat menggabungkan semuanya menggunakan kod yang telah anda tulis dalam semua pelajaran setakat ini.

## Rubrik

| Kriteria | Cemerlang | Memadai | Perlu Penambahbaikan |
| -------- | --------- | -------- | ----------------- |
| Konfigurasikan semua perkhidmatan | Berjaya menyediakan IoT Hub, aplikasi Azure Functions dan Azure Storage | Berjaya menyediakan IoT Hub, tetapi tidak berjaya menyediakan aplikasi Azure Functions atau Azure Storage | Tidak berjaya menyediakan sebarang perkhidmatan IoT internet |
| Pantau jarak dan hantar data ke IoT Hub jika objek berada lebih dekat daripada jarak yang telah ditetapkan, kemudian cetuskan kamera melalui arahan | Berjaya mengukur jarak dan menghantar mesej ke IoT Hub apabila objek cukup dekat, serta menghantar arahan untuk mencetuskan kamera | Berjaya mengukur jarak dan menghantar data ke IoT Hub, tetapi tidak berjaya menghantar arahan kepada kamera | Tidak berjaya mengukur jarak dan menghantar mesej ke IoT Hub, atau mencetuskan arahan  |
| Tangkap imej, kelaskannya dan hantar hasilnya ke IoT Hub | Berjaya menangkap imej, mengelaskannya menggunakan peranti pinggir dan menghantar hasilnya ke IoT Hub | Berjaya mengelaskan imej tetapi tidak menggunakan peranti pinggir, atau tidak berjaya menghantar hasilnya ke IoT Hub | Tidak berjaya mengelaskan imej |
| Hidupkan atau matikan LED bergantung pada hasil pengelasan menggunakan arahan yang dihantar kepada peranti | Berjaya menghidupkan LED melalui arahan jika buah belum masak | Berjaya menghantar arahan kepada peranti tetapi tidak berjaya mengawal LED | Tidak berjaya menghantar arahan untuk mengawal LED |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->