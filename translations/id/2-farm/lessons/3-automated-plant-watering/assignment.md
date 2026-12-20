# Membangun siklus penyiraman yang lebih efisien

## Petunjuk

Pelajaran ini membahas cara mengendalikan relay melalui data sensor, dan relay tersebut selanjutnya dapat mengendalikan pompa untuk sistem irigasi. Untuk volume tanah tertentu, menjalankan pompa selama durasi yang tetap seharusnya selalu memberikan dampak yang sama pada kelembapan tanah. Artinya, Anda dapat memperkirakan berapa detik penyiraman yang setara dengan penurunan tertentu pada pembacaan kelembapan tanah. Dengan menggunakan data ini, Anda dapat membangun sistem irigasi yang lebih terkontrol.

Untuk tugas ini, Anda akan menghitung berapa lama pompa harus dijalankan untuk mencapai kenaikan kelembapan tanah tertentu.

> ⚠️ Jika Anda menggunakan perangkat keras IoT virtual, Anda dapat mengikuti proses ini, tetapi simulasikan hasilnya dengan menaikkan pembacaan kelembapan tanah secara manual dengan jumlah tetap untuk setiap detik relay menyala.

1. Mulailah dengan tanah kering. Ukur kelembapan tanah.

1. Tambahkan air dalam jumlah tetap, baik dengan menjalankan pompa selama 1 detik maupun dengan menuangkan air dalam jumlah tetap.

    > Pompa harus selalu berjalan dengan laju yang konstan, sehingga setiap detik pompa berjalan, jumlah air yang disalurkan harus sama.

1. Tunggu hingga tingkat kelembapan tanah stabil, lalu lakukan pembacaan.

1. Ulangi beberapa kali dan buat tabel hasilnya. Contoh tabel ini ditampilkan di bawah.

    | Total waktu pompa | Kelembapan tanah | Penurunan |
    | --- | --: | -: |
    | Kering | 643 |  0 |
    | 1 dtk  | 621 | 22 |
    | 2 dtk  | 601 | 20 |
    | 3 dtk  | 579 | 22 |
    | 4 dtk  | 560 | 19 |
    | 5 dtk  | 539 | 21 |
    | 6 dtk  | 521 | 18 |

1. Hitung rata-rata kenaikan kelembapan tanah per detik penyiraman. Pada contoh di atas, setiap detik penyiraman menurunkan pembacaan rata-rata sebesar 20,3.

1. Gunakan data ini untuk meningkatkan efisiensi kode server Anda dengan menjalankan pompa selama waktu yang diperlukan agar kelembapan tanah mencapai tingkat yang diinginkan.

## Rubrik

| Kriteria | Istimewa | Memadai | Perlu Perbaikan |
| -------- | --------- | -------- | ----------------- |
| Mencatat data kelembapan tanah | Mampu mencatat beberapa pembacaan setelah menambahkan air dalam jumlah tetap | Mampu mencatat beberapa pembacaan dengan jumlah air yang tetap | Hanya dapat mencatat satu atau dua pembacaan, atau tidak dapat menggunakan jumlah air yang tetap |
| Mengkalibrasi kode server | Mampu menghitung rata-rata penurunan pembacaan kelembapan tanah dan memperbarui kode server untuk menggunakannya | Mampu menghitung rata-rata penurunan, tetapi tidak dapat memperbarui kode server, atau tidak dapat menghitung rata-rata dengan benar, tetapi menggunakan nilai tersebut untuk memperbarui kode server dengan benar | Tidak mampu menghitung rata-rata atau memperbarui kode server |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->