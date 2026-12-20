# Buat penerjemah universal

## Petunjuk

Penerjemah universal adalah perangkat yang dapat menerjemahkan berbagai bahasa, sehingga orang yang berbicara dalam bahasa berbeda dapat berkomunikasi. Gunakan hal-hal yang telah Anda pelajari selama beberapa pelajaran terakhir untuk membuat penerjemah universal menggunakan 2 perangkat IoT.

> Jika Anda tidak memiliki 2 perangkat, ikuti langkah-langkah dalam beberapa pelajaran sebelumnya untuk menyiapkan perangkat IoT virtual sebagai salah satu perangkat IoT.

Konfigurasikan satu perangkat untuk satu bahasa dan perangkat lainnya untuk bahasa yang berbeda. Setiap perangkat harus menerima ucapan, mengubahnya menjadi teks, mengirimkannya ke perangkat lain melalui IoT Hub dan aplikasi Functions, lalu menerjemahkannya dan memutar ucapan hasil terjemahan.

> 💁 Tips: Saat mengirim ucapan dari satu perangkat ke perangkat lain, sertakan juga bahasa yang digunakan agar lebih mudah diterjemahkan. Anda bahkan dapat meminta setiap perangkat mendaftar terlebih dahulu menggunakan IoT Hub dan aplikasi Functions, dengan meneruskan bahasa yang didukung agar disimpan di Azure Storage. Kemudian, Anda dapat menggunakan aplikasi Functions untuk menerjemahkan dan mengirim teks hasil terjemahan ke perangkat IoT.

## Rubrik

| Kriteria | Sangat Baik | Memadai | Perlu Perbaikan |
| -------- | --------- | -------- | ----------------- |
| Membuat penerjemah universal | Berhasil membuat penerjemah universal yang mengubah ucapan yang terdeteksi oleh satu perangkat menjadi ucapan yang diputar oleh perangkat lain dalam bahasa yang berbeda | Berhasil membuat beberapa komponen berfungsi, seperti menangkap ucapan atau menerjemahkan, tetapi tidak berhasil membuat solusi menyeluruh dari awal hingga akhir | Tidak berhasil membuat bagian apa pun dari penerjemah universal yang berfungsi |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->