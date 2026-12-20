# Manufaktur dan pemrosesan - menggunakan IoT untuk meningkatkan pemrosesan makanan

Setelah makanan tiba di pusat distribusi atau pabrik pengolahan, makanan tidak selalu langsung dikirim ke supermarket. Sering kali makanan melalui sejumlah tahap pemrosesan, seperti penyortiran berdasarkan kualitas. Proses ini dulunya dilakukan secara manual - prosesnya dimulai di ladang ketika para pemetik hanya memetik buah yang matang, lalu di pabrik buah-buahan itu berjalan di atas ban berjalan dan karyawan secara manual membuang buah yang memar atau busuk. Saya pernah memetik dan memilah stroberi sendiri saat bekerja paruh waktu di musim panas selama sekolah, jadi saya bisa memastikan bahwa ini bukan pekerjaan yang menyenangkan.

Sistem yang lebih modern mengandalkan IoT untuk penyortiran. Beberapa perangkat paling awal, seperti mesin penyortir dari [Weco](https://wecotek.com) menggunakan sensor optik untuk mendeteksi kualitas hasil bumi, misalnya dengan menolak tomat yang masih hijau. Perangkat ini dapat dipasang pada mesin panen di lahan pertanian atau di pabrik pengolahan.

Seiring dengan kemajuan dalam Kecerdasan Buatan (AI) dan Pembelajaran Mesin (ML), mesin-mesin ini dapat menjadi lebih canggih dengan menggunakan model ML yang dilatih untuk membedakan buah dari benda asing seperti batu, kotoran, atau serangga. Model ini juga dapat dilatih untuk mendeteksi kualitas buah, bukan hanya buah yang memar, tetapi juga tanda awal penyakit atau masalah tanaman lainnya.

> 🎓 Istilah *model ML* merujuk pada hasil dari pelatihan perangkat lunak pembelajaran mesin menggunakan sekumpulan data. Misalnya, Anda dapat melatih model ML untuk membedakan tomat matang dan mentah, lalu menggunakan model tersebut pada gambar baru untuk mengetahui apakah tomatnya sudah matang atau belum.

Dalam 4 pelajaran ini, Anda akan mempelajari cara melatih model AI berbasis gambar untuk mendeteksi kualitas buah, cara menggunakannya dari perangkat IoT, dan cara menjalankannya di edge - yaitu di perangkat IoT, bukan di cloud.

> 💁 Pelajaran ini akan menggunakan sejumlah sumber daya cloud. Jika Anda tidak menyelesaikan semua pelajaran dalam proyek ini, pastikan Anda [membersihkan proyek Anda](../clean-up.md).

## Topik

1. [Melatih pendeteksi kualitas buah](./lessons/1-train-fruit-detector/README.md)
1. [Memeriksa kualitas buah dari perangkat IoT](./lessons/2-check-fruit-from-device/README.md)
1. [Menjalankan pendeteksi buah di edge](./lessons/3-run-fruit-detector-edge/README.md)
1. [Memicu deteksi kualitas buah dari sensor](./lessons/4-trigger-fruit-detector/README.md)

## Kredit

Semua pelajaran ditulis dengan ♥️ oleh [Jen Fox](https://github.com/jenfoxbot) dan [Jim Bennett](https://GitHub.com/JimBobBennett)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->