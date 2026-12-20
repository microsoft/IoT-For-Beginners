# Pembuatan dan pemprosesan - menggunakan IoT untuk menambah baik pemprosesan makanan

Apabila makanan sampai ke hab pusat atau kilang pemprosesan, makanan itu tidak semestinya terus dihantar ke pasar raya. Selalunya makanan melalui beberapa langkah pemprosesan, seperti pengasingan mengikut kualiti. Dahulu, proses ini dilakukan secara manual - prosesnya bermula di ladang apabila pemetik hanya memetik buah yang masak, kemudian di kilang buah dibawa di atas tali sawat dan pekerja mengasingkan secara manual buah yang lebam atau busuk. Saya pernah memetik dan mengasingkan strawberi sendiri semasa bekerja sambilan pada musim panas ketika bersekolah, jadi saya boleh mengesahkan bahawa kerja ini memang tidak menyeronokkan.

Sistem yang lebih moden bergantung pada IoT untuk pengasingan. Antara peranti terawal ialah mesin pengasing daripada [Weco](https://wecotek.com) yang menggunakan penderia optik untuk mengesan kualiti hasil tanaman, contohnya dengan menolak tomato hijau. Mesin ini boleh dipasang pada mesin penuai di ladang itu sendiri atau di kilang pemprosesan.

Dengan kemajuan dalam Kecerdasan Buatan (AI) dan Pembelajaran Mesin (ML), mesin ini boleh menjadi lebih canggih, dengan menggunakan model ML yang dilatih untuk membezakan buah daripada objek asing seperti batu, tanah atau serangga. Model ini juga boleh dilatih untuk mengesan kualiti buah, bukan sahaja buah yang lebam tetapi juga tanda awal penyakit atau masalah tanaman yang lain.

> 🎓 Istilah *model ML* merujuk kepada hasil latihan perisian pembelajaran mesin menggunakan satu set data. Contohnya, anda boleh melatih model ML untuk membezakan tomato masak daripada tomato belum masak, kemudian menggunakan model itu pada imej baharu untuk melihat sama ada tomato tersebut sudah masak atau belum.

Dalam 4 pelajaran ini, anda akan belajar cara melatih model AI berasaskan imej untuk mengesan kualiti buah, cara menggunakannya daripada peranti IoT dan cara menjalankannya pada peranti pinggir - iaitu pada peranti IoT dan bukannya di awan.

> 💁 Pelajaran ini akan menggunakan beberapa sumber awan. Jika anda tidak menyelesaikan semua pelajaran dalam projek ini, pastikan anda [membersihkan projek anda](../clean-up.md).

## Topik

1. [Latih pengesan kualiti buah](./lessons/1-train-fruit-detector/README.md)
1. [Periksa kualiti buah daripada peranti IoT](./lessons/2-check-fruit-from-device/README.md)
1. [Jalankan pengesan buah anda pada peranti pinggir](./lessons/3-run-fruit-detector-edge/README.md)
1. [Cetuskkan pengesanan kualiti buah daripada penderia](./lessons/4-trigger-fruit-detector/README.md)

## Penghargaan

Semua pelajaran ini ditulis dengan ♥️ oleh [Jen Fox](https://github.com/jenfoxbot) dan [Jim Bennett](https://GitHub.com/JimBobBennett)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->