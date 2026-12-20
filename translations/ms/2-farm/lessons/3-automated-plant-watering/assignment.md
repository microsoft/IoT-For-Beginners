# Bina kitaran penyiraman yang lebih cekap

## Arahan

Dalam pelajaran ini, anda telah mempelajari cara mengawal geganti melalui data sensor, dan geganti itu seterusnya boleh mengawal pam untuk sistem pengairan. Bagi kawasan tanah yang ditentukan, menghidupkan pam untuk tempoh masa yang tetap sepatutnya sentiasa memberikan kesan yang sama terhadap kelembapan tanah. Ini bermakna anda boleh menganggarkan berapa saat penyiraman bersamaan dengan penurunan tertentu pada bacaan kelembapan tanah. Dengan menggunakan data ini, anda boleh membina sistem pengairan yang lebih terkawal.

Untuk tugasan ini, anda akan mengira tempoh pam perlu dihidupkan bagi kenaikan kelembapan tanah tertentu.

> ⚠️ Jika anda menggunakan perkakasan IoT maya, anda boleh mengikuti proses ini, tetapi simulasikan hasilnya dengan meningkatkan bacaan kelembapan tanah secara manual pada kadar tetap bagi setiap saat geganti dihidupkan.

1. Mulakan dengan tanah kering. Ukur kelembapan tanah.

1. Tambahkan jumlah air yang tetap, sama ada dengan menghidupkan pam selama 1 saat atau dengan menuangkan jumlah air yang tetap.

    > Pam hendaklah sentiasa beroperasi pada kadar yang tetap, jadi setiap saat pam beroperasi, jumlah air yang dibekalkan mestilah sama.

1. Tunggu sehingga tahap kelembapan tanah stabil, kemudian ambil bacaan.

1. Ulangi langkah ini beberapa kali dan sediakan jadual hasilnya. Contoh jadual ini ditunjukkan di bawah.

    | Jumlah masa pam | Kelembapan tanah | Penurunan |
    | --- | --: | -: |
    | Kering | 643 |  0 |
    | 1s  | 621 | 22 |
    | 2s  | 601 | 20 |
    | 3s  | 579 | 22 |
    | 4s  | 560 | 19 |
    | 5s  | 539 | 21 |
    | 6s  | 521 | 18 |

1. Hitung purata peningkatan kelembapan tanah bagi setiap saat penyiraman. Dalam contoh di atas, setiap saat penyiraman menurunkan bacaan sebanyak purata 20.3.

1. Gunakan data ini untuk meningkatkan kecekapan kod pelayan anda dengan menghidupkan pam selama tempoh yang diperlukan untuk mencapai tahap kelembapan tanah yang dikehendaki.

## Rubrik

| Kriteria | Cemerlang | Memadai | Perlu Penambahbaikan |
| -------- | --------- | -------- | ----------------- |
| Merekod data kelembapan tanah | Dapat merekod berbilang bacaan selepas menambahkan kuantiti air yang tetap | Dapat merekod beberapa bacaan dengan kuantiti air yang tetap | Hanya dapat merekod satu atau dua bacaan, atau tidak dapat menggunakan kuantiti air yang tetap |
| Menentukur kod pelayan | Dapat mengira purata penurunan bacaan kelembapan tanah dan mengemas kini kod pelayan untuk menggunakannya | Dapat mengira purata penurunan, tetapi tidak dapat mengemas kini kod pelayan; atau tidak dapat mengira purata dengan betul, tetapi menggunakan nilai ini untuk mengemas kini kod pelayan dengan betul | Tidak dapat mengira purata atau mengemas kini kod pelayan |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->