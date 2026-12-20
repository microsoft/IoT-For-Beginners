# Buat detektor kualitas buah

## Petunjuk

Buat detektor kualitas buah!

Gunakan semua yang telah Anda pelajari sejauh ini untuk membuat prototipe detektor kualitas buah. Picu klasifikasi gambar berdasarkan kedekatan menggunakan model AI yang berjalan di edge, simpan hasil klasifikasi di penyimpanan, dan kendalikan LED berdasarkan tingkat kematangan buah.

Anda seharusnya dapat menyusun semuanya dengan menggunakan kode yang telah Anda tulis sebelumnya di semua pelajaran sejauh ini.

## Rubrik

| Kriteria | Sangat Baik | Memadai | Perlu Perbaikan |
| -------- | --------- | -------- | ----------------- |
| Konfigurasikan semua layanan | Berhasil menyiapkan IoT Hub, aplikasi Azure functions, dan Azure storage | Berhasil menyiapkan IoT Hub, tetapi tidak berhasil menyiapkan aplikasi Azure functions maupun Azure storage | Tidak berhasil menyiapkan layanan IoT internet apa pun |
| Pantau jarak dan kirim data ke IoT Hub jika suatu objek berada lebih dekat daripada jarak yang telah ditentukan, lalu picu kamera melalui sebuah perintah | Berhasil mengukur jarak dan mengirim pesan ke IoT Hub saat suatu objek cukup dekat, serta mengirim perintah untuk memicu kamera | Berhasil mengukur jarak dan mengirim data ke IoT Hub, tetapi tidak berhasil mengirim perintah ke kamera | Tidak berhasil mengukur jarak dan mengirim pesan ke IoT Hub, atau memicu perintah  |
| Ambil gambar, klasifikasikan, dan kirim hasilnya ke IoT Hub | Berhasil mengambil gambar, mengklasifikasikannya menggunakan perangkat edge, dan mengirim hasilnya ke IoT Hub | Berhasil mengklasifikasikan gambar tetapi tidak menggunakan perangkat edge, atau tidak berhasil mengirim hasilnya ke IoT Hub | Tidak berhasil mengklasifikasikan gambar |
| Nyalakan atau matikan LED berdasarkan hasil klasifikasi menggunakan perintah yang dikirim ke perangkat | Berhasil menyalakan LED melalui perintah jika buah belum matang | Berhasil mengirim perintah ke perangkat tetapi tidak berhasil mengendalikan LED | Tidak berhasil mengirim perintah untuk mengendalikan LED |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->