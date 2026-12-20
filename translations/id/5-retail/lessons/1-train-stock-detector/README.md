# Latih detektor stok

![Gambaran umum pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/id/lesson-19.cf6973cecadf080c.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik gambar untuk melihat versi yang lebih besar.

Video ini memberikan gambaran umum tentang Deteksi Objek menggunakan layanan Azure Custom Vision, layanan yang akan dibahas dalam pelajaran ini.

[![Custom Vision 2 - Deteksi Objek Jadi Mudah | The Xamarin Show](https://img.youtube.com/vi/wtTYSyBUpFc/0.jpg)](https://www.youtube.com/watch?v=wtTYSyBUpFc)

> 🎥 Klik gambar di atas untuk menonton video

## Kuis sebelum pelajaran

[Kuis sebelum pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/37)

## Pendahuluan

Pada proyek sebelumnya, Anda menggunakan AI untuk melatih pengklasifikasi gambar—model yang dapat mengetahui apakah sebuah gambar berisi sesuatu, seperti buah matang atau buah mentah. Jenis model AI lain yang dapat digunakan dengan gambar adalah deteksi objek. Model ini tidak mengklasifikasikan gambar berdasarkan tag, melainkan dilatih untuk mengenali objek dan menemukannya di dalam gambar. Model ini tidak hanya mendeteksi keberadaan objek di dalam gambar, tetapi juga lokasinya. Dengan demikian, Anda dapat menghitung objek dalam gambar.

Dalam pelajaran ini, Anda akan mempelajari deteksi objek, termasuk penggunaannya dalam ritel. Anda juga akan mempelajari cara melatih detektor objek di cloud.

Dalam pelajaran ini, kita akan membahas:

* [Deteksi objek](#object-detection)
* [Menggunakan deteksi objek dalam ritel](#use-object-detection-in-retail)
* [Melatih detektor objek](#train-an-object-detector)
* [Menguji detektor objek](#test-your-object-detector)
* [Melatih ulang detektor objek](#retrain-your-object-detector)

## Deteksi objek

Deteksi objek melibatkan penggunaan AI untuk mendeteksi objek dalam gambar. Berbeda dengan pengklasifikasi gambar yang Anda latih pada proyek sebelumnya, deteksi objek bukan tentang memprediksi tag terbaik untuk gambar secara keseluruhan, melainkan menemukan satu atau beberapa objek dalam gambar.

### Deteksi objek vs. klasifikasi gambar

Klasifikasi gambar adalah tentang mengklasifikasikan gambar secara keseluruhan—berapa probabilitas bahwa seluruh gambar cocok dengan setiap tag. Anda akan mendapatkan probabilitas untuk setiap tag yang digunakan untuk melatih model.

![Klasifikasi gambar kacang mete dan pasta tomat](../../../../../translated_images/id/image-classifier-cashews-tomato.bc2e16ab8f05cf9a.webp)

Pada contoh di atas, dua gambar diklasifikasikan menggunakan model yang dilatih untuk mengklasifikasikan wadah kacang mete atau kaleng pasta tomat. Gambar pertama adalah wadah kacang mete, dan pengklasifikasi gambar memberikan dua hasil:

| Tag            | Probabilitas |
| -------------- | ----------: |
| `cashew nuts`  | 98.4%       |
| `tomato paste` | 1.6%        |

Gambar kedua adalah kaleng pasta tomat, dan hasilnya adalah:

| Tag            | Probabilitas |
| -------------- | ----------: |
| `cashew nuts`  | 0.7%        |
| `tomato paste` | 99.3%       |

Anda dapat menggunakan nilai-nilai ini dengan persentase ambang untuk memprediksi isi gambar. Namun, bagaimana jika sebuah gambar berisi beberapa kaleng pasta tomat, atau kacang mete sekaligus pasta tomat? Hasilnya mungkin tidak akan memberikan informasi yang Anda inginkan. Di sinilah deteksi objek berguna.

Deteksi objek melibatkan pelatihan model untuk mengenali objek. Alih-alih memberinya gambar yang berisi objek dan memberi tahu bahwa setiap gambar memiliki satu tag atau tag lainnya, Anda menandai bagian gambar yang berisi objek tertentu, lalu memberi tag pada bagian tersebut. Anda dapat menandai satu objek atau beberapa objek dalam satu gambar. Dengan demikian, model mempelajari seperti apa objek itu sendiri, bukan hanya seperti apa gambar yang memuat objek tersebut.

Saat Anda menggunakannya untuk memprediksi isi gambar, hasilnya bukan lagi daftar tag dan persentase, melainkan daftar objek yang terdeteksi beserta kotak pembatas dan probabilitas bahwa objek tersebut cocok dengan tag yang ditetapkan.

> 🎓 *Kotak pembatas* adalah kotak yang mengelilingi suatu objek.

![Deteksi objek kacang mete dan pasta tomat](../../../../../translated_images/id/object-detector-cashews-tomato.1af7c26686b4db0e.webp)

Gambar di atas berisi sebuah wadah kacang mete dan tiga kaleng pasta tomat. Detektor objek mendeteksi kacang mete dan mengembalikan kotak pembatas yang mencakup kacang mete, beserta persentase kemungkinan bahwa kotak pembatas tersebut berisi objek itu—dalam kasus ini, 97,6%. Detektor objek juga mendeteksi tiga kaleng pasta tomat dan memberikan tiga kotak pembatas terpisah, satu untuk setiap kaleng yang terdeteksi, masing-masing dengan persentase probabilitas bahwa kotak pembatas tersebut berisi kaleng pasta tomat.

✅ Pikirkan beberapa skenario berbeda yang mungkin ingin Anda gunakan untuk model AI berbasis gambar. Skenario mana yang memerlukan klasifikasi, dan mana yang memerlukan deteksi objek?

### Cara kerja deteksi objek

Deteksi objek menggunakan model ML yang kompleks. Model ini bekerja dengan membagi gambar menjadi beberapa sel, lalu memeriksa apakah titik tengah kotak pembatas merupakan titik tengah gambar yang cocok dengan salah satu gambar yang digunakan untuk melatih model. Anda dapat membayangkannya seperti menjalankan pengklasifikasi gambar pada berbagai bagian gambar untuk mencari kecocokan.

> 💁 Ini adalah penyederhanaan yang sangat drastis. Ada banyak teknik untuk deteksi objek, dan Anda dapat membaca lebih lanjut di [halaman Deteksi objek di Wikipedia](https://wikipedia.org/wiki/Object_detection).

Ada sejumlah model berbeda yang dapat melakukan deteksi objek. Salah satu model yang sangat terkenal adalah [YOLO (You only look once)](https://pjreddie.com/darknet/yolo/), yang sangat cepat dan dapat mendeteksi 20 kelas objek berbeda, seperti orang, anjing, botol, dan mobil.

✅ Pelajari model YOLO di [pjreddie.com/darknet/yolo/](https://pjreddie.com/darknet/yolo/)

Model deteksi objek dapat dilatih ulang menggunakan pembelajaran transfer untuk mendeteksi objek khusus.

## Menggunakan deteksi objek dalam ritel

Deteksi objek memiliki banyak kegunaan dalam ritel. Beberapa di antaranya:

* **Memeriksa dan menghitung stok** — mengenali saat stok di rak menipis. Jika stok terlalu sedikit, pemberitahuan dapat dikirim kepada staf atau robot untuk mengisi kembali rak.
* **deteksi masker** — di toko yang menerapkan kebijakan masker selama kejadian kesehatan masyarakat, deteksi objek dapat mengenali orang yang memakai masker dan yang tidak.
* **Penagihan otomatis** — mendeteksi barang yang diambil dari rak di toko otomatis dan menagih pelanggan dengan tepat.
* **Deteksi bahaya** — mengenali barang pecah di lantai atau cairan yang tumpah, lalu memberi tahu petugas kebersihan.

✅ Lakukan riset: Apa lagi kegunaan deteksi objek dalam ritel?

## Melatih detektor objek

Anda dapat melatih detektor objek menggunakan Custom Vision, dengan cara yang mirip seperti saat melatih pengklasifikasi gambar.

### Tugas - membuat detektor objek

1. Buat Grup Sumber Daya untuk proyek ini bernama `stock-detector`

1. Buat sumber daya pelatihan Custom Vision gratis dan sumber daya prediksi Custom Vision gratis di `stock-detector` grup sumber daya. Beri nama `stock-detector-training` dan `stock-detector-prediction`.

    > 💁 Anda hanya dapat memiliki satu sumber daya pelatihan dan prediksi gratis, jadi pastikan Anda telah membersihkan proyek dari pelajaran sebelumnya.

    > ⚠️ Anda dapat merujuk ke [petunjuk untuk membuat sumber daya pelatihan dan prediksi dari proyek 4, pelajaran 1 jika diperlukan](../../../4-manufacturing/lessons/1-train-fruit-detector/README.md#task---create-a-cognitive-services-resource).

1. Buka portal Custom Vision di [CustomVision.ai](https://customvision.ai), lalu masuk dengan akun Microsoft yang Anda gunakan untuk akun Azure.

1. Ikuti bagian [Membuat proyek baru pada panduan cepat Membuat detektor objek di dokumentasi Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#create-a-new-project) untuk membuat proyek Custom Vision baru. Antarmuka pengguna mungkin berubah, dan dokumentasi ini selalu menjadi acuan terbaru.

    Beri nama proyek Anda `stock-detector`.

    Saat membuat proyek, pastikan untuk menggunakan sumber daya `stock-detector-training` yang Anda buat sebelumnya. Gunakan jenis proyek *Deteksi Objek* dan domain *Produk di Rak* .

    ![Pengaturan proyek Custom Vision dengan nama fruit-quality-detector, tanpa deskripsi, sumber daya fruit-quality-detector-training, jenis proyek klasifikasi, jenis klasifikasi multi kelas, dan domain makanan](../../../../../translated_images/id/custom-vision-create-object-detector-project.32d4fb9aa8e7e737.webp)

    ✅ Domain produk di rak secara khusus ditujukan untuk mendeteksi stok di rak toko. Baca selengkapnya tentang berbagai domain di dokumentasi [Memilih domain di Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/select-domain?WT.mc_id=academic-17441-jabenn#object-detection)

✅ Luangkan waktu untuk menjelajahi antarmuka pengguna Custom Vision bagi detektor objek Anda.

### Tugas - melatih detektor objek

Untuk melatih model, Anda memerlukan kumpulan gambar yang berisi objek yang ingin dideteksi.

1. Kumpulkan gambar yang berisi objek yang ingin dideteksi. Anda memerlukan setidaknya 15 gambar untuk setiap objek yang akan dideteksi, dari berbagai sudut dan kondisi pencahayaan. Semakin banyak semakin baik. Detektor objek ini menggunakan domain *Produk di rak* , jadi cobalah menata objek seolah-olah berada di rak toko. Anda juga memerlukan beberapa gambar untuk menguji model. Jika Anda mendeteksi lebih dari satu objek, sediakan gambar pengujian yang berisi semua objek tersebut.

    > 💁 Gambar dengan beberapa objek berbeda dihitung untuk memenuhi minimum 15 gambar bagi semua objek yang ada di dalam gambar.

    Gambar Anda harus berformat png atau jpeg dan berukuran kurang dari 6 MB. Jika Anda membuatnya dengan iPhone, misalnya, gambar mungkin beresolusi tinggi dan berformat HEIC, sehingga perlu dikonversi dan mungkin diperkecil. Semakin banyak gambar semakin baik, dan jumlah gambar buah matang dan mentah sebaiknya seimbang.

    Model ini dirancang untuk produk di rak, jadi cobalah memotret objek di rak.

    Anda dapat menemukan beberapa contoh gambar yang bisa digunakan di [folder images](../../../../../5-retail/lessons/1-train-stock-detector/images) berisi kacang mete dan pasta tomat yang dapat Anda gunakan.

1. Ikuti bagian [Mengunggah dan memberi tag pada gambar di panduan cepat Membuat detektor objek pada dokumentasi Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) untuk mengunggah gambar pelatihan. Buat tag yang sesuai dengan jenis objek yang ingin dideteksi.

    ![Dialog pengunggahan yang menampilkan proses mengunggah gambar pisang matang dan mentah](../../../../../translated_images/id/image-upload-object-detector.77c7892c3093cb59.webp)

    Saat menggambar kotak pembatas untuk objek, buatlah kotak yang pas mengelilingi objek. Membuat garis tepi pada semua gambar bisa memakan waktu, tetapi alat ini akan mendeteksi kotak pembatas yang diperkirakannya sehingga prosesnya lebih cepat.

    ![Memberi tag pada beberapa pasta tomat](../../../../../translated_images/id/object-detector-tag-tomato-paste.f47c362fb0f0eb58.webp)

    > 💁 Jika Anda memiliki lebih dari 15 gambar untuk setiap objek, Anda dapat melatih model setelah 15 gambar, lalu menggunakan fitur **Tag yang Disarankan** . Fitur ini akan menggunakan model yang telah dilatih untuk mendeteksi objek dalam gambar yang belum diberi tag. Anda kemudian dapat mengonfirmasi objek yang terdeteksi, atau menolak dan menggambar ulang kotak pembatasnya. Ini dapat menghemat *banyak* waktu.

1. Ikuti bagian [Melatih detektor di panduan cepat Membuat detektor objek pada dokumentasi Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#train-the-detector) untuk melatih detektor objek menggunakan gambar yang telah diberi tag.

    Anda akan diberi pilihan jenis pelatihan. Pilih **Pelatihan Cepat**.

Detektor objek kemudian akan dilatih. Pelatihan akan memerlukan waktu beberapa menit hingga selesai.

## Menguji detektor objek

Setelah detektor objek dilatih, Anda dapat mengujinya dengan memberinya gambar baru untuk mendeteksi objek.

### Tugas - menguji detektor objek

1. Gunakan tombol **Uji Cepat** untuk mengunggah gambar pengujian dan memverifikasi bahwa objek terdeteksi. Gunakan gambar pengujian yang Anda buat sebelumnya, bukan gambar yang digunakan untuk pelatihan.

    ![3 kaleng pasta tomat terdeteksi dengan probabilitas 38%, 35,5%, dan 34,6%](../../../../../translated_images/id/object-detector-detected-tomato-paste.52656fe87af4c37b.webp)

1. Coba semua gambar pengujian yang Anda miliki dan amati probabilitasnya.

## Melatih ulang detektor objek

Saat menguji detektor objek, hasilnya mungkin tidak sesuai harapan, sama seperti pengklasifikasi gambar pada proyek sebelumnya. Anda dapat meningkatkan detektor objek dengan melatihnya ulang menggunakan gambar yang salah dikenali.

Setiap kali membuat prediksi menggunakan opsi uji cepat, gambar dan hasilnya akan disimpan. Anda dapat menggunakan gambar-gambar ini untuk melatih ulang model.

1. Gunakan tab **Prediksi** untuk menemukan gambar yang Anda gunakan untuk pengujian

1. Konfirmasikan deteksi yang akurat, hapus deteksi yang salah, dan tambahkan objek yang terlewat.

1. Latih ulang dan uji kembali model.

---

## 🚀 Tantangan

Apa yang akan terjadi jika Anda menggunakan detektor objek pada barang-barang yang tampak serupa, seperti kaleng pasta tomat dan tomat cincang dari merek yang sama?

Jika Anda memiliki barang-barang yang tampak serupa, cobalah dengan menambahkan gambarnya ke detektor objek.

## Kuis setelah pelajaran

[Kuis setelah pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/38)

## Tinjauan & Belajar Mandiri

* Saat melatih detektor objek, Anda akan melihat nilai untuk *Presisi*, *Recall*, dan *mAP* yang mengukur kualitas model yang dibuat. Pelajari arti nilai-nilai ini melalui [bagian Mengevaluasi detektor pada panduan cepat Membuat detektor objek di dokumentasi Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#evaluate-the-detector)
* Baca lebih lanjut tentang deteksi objek di [halaman Deteksi objek di Wikipedia](https://wikipedia.org/wiki/Object_detection)

## Tugas

[Membandingkan domain](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->