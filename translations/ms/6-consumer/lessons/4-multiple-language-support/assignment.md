# Bina penterjemah sejagat

## Arahan

Penterjemah sejagat ialah peranti yang boleh menterjemah antara pelbagai bahasa, membolehkan orang yang bertutur dalam bahasa yang berbeza berkomunikasi. Gunakan perkara yang telah anda pelajari dalam beberapa pelajaran yang lalu untuk membina penterjemah sejagat menggunakan 2 peranti IoT.

> Jika anda tidak mempunyai 2 peranti, ikuti langkah dalam beberapa pelajaran sebelumnya untuk menyediakan peranti IoT maya sebagai salah satu peranti IoT.

Anda harus mengkonfigurasi satu peranti untuk satu bahasa dan satu lagi untuk bahasa yang berbeza. Setiap peranti harus menerima pertuturan, menukarkannya kepada teks, menghantarnya ke peranti yang satu lagi melalui IoT Hub dan aplikasi Functions, kemudian menterjemahkannya dan memainkan pertuturan yang telah diterjemahkan.

> 💁 Petua: Apabila menghantar pertuturan dari satu peranti ke peranti yang lain, sertakan juga bahasa pertuturan itu supaya lebih mudah diterjemahkan. Anda juga boleh mendaftarkan setiap peranti terlebih dahulu menggunakan IoT Hub dan aplikasi Functions, dengan menghantar bahasa yang disokongnya untuk disimpan dalam Azure Storage. Kemudian, anda boleh menggunakan aplikasi Functions untuk melakukan terjemahan dan menghantar teks yang telah diterjemahkan kepada peranti IoT.

## Rubrik

| Kriteria | Cemerlang | Memadai | Perlu penambahbaikan |
| -------- | --------- | -------- | ----------------- |
| Membina penterjemah sejagat | Berjaya membina penterjemah sejagat yang menukarkan pertuturan yang dikesan oleh satu peranti kepada pertuturan yang dimainkan oleh peranti lain dalam bahasa yang berbeza | Berjaya menjadikan beberapa komponen berfungsi, seperti menangkap pertuturan atau menterjemah, tetapi tidak berjaya membina penyelesaian hujung ke hujung | Tidak berjaya membina mana-mana bahagian penterjemah sejagat yang berfungsi |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->