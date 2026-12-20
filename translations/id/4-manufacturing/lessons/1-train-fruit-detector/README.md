# Latih pendeteksi kualitas buah

![Gambaran umum pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/id/lesson-15.843d21afdc6fb2bb.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik gambar untuk melihat versi yang lebih besar.

Video ini memberikan gambaran umum tentang layanan Azure Custom Vision, yang akan dibahas dalam pelajaran ini.

[![Custom Vision – Pembelajaran Mesin Jadi Mudah | The Xamarin Show](https://img.youtube.com/vi/TETcDLJlWR4/0.jpg)](https://www.youtube.com/watch?v=TETcDLJlWR4)

> 🎥 Klik gambar di atas untuk menonton video

## Kuis sebelum pelajaran

[Kuis sebelum pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/29)

## Pendahuluan

Pesatnya perkembangan Kecerdasan Buatan (AI) dan Pembelajaran Mesin (ML) memberikan beragam kemampuan kepada para pengembang masa kini. Model ML dapat dilatih untuk mengenali berbagai hal dalam gambar, termasuk buah yang belum matang, dan ini dapat digunakan dalam perangkat IoT untuk membantu memilah hasil panen saat dipanen atau selama pemrosesan di pabrik maupun gudang.

Dalam pelajaran ini, Anda akan mempelajari klasifikasi gambar—menggunakan model ML untuk membedakan gambar berbagai hal. Anda akan mempelajari cara melatih pengklasifikasi gambar untuk membedakan buah yang baik dan buah yang buruk, baik yang masih mentah, terlalu matang, memar, maupun busuk.

Dalam pelajaran ini kita akan membahas:

* [Menggunakan AI dan ML untuk memilah makanan](#using-ai-and-ml-to-sort-food)
* [Klasifikasi gambar melalui Pembelajaran Mesin](#image-classification-via-machine-learning)
* [Melatih pengklasifikasi gambar](#train-an-image-classifier)
* [Menguji pengklasifikasi gambar](#test-your-image-classifier)
* [Melatih ulang pengklasifikasi gambar](#retrain-your-image-classifier)

## Menggunakan AI dan ML untuk memilah makanan

Memenuhi kebutuhan pangan penduduk dunia itu sulit, terutama dengan harga yang membuat makanan terjangkau bagi semua orang. Salah satu biaya terbesar adalah tenaga kerja, sehingga para petani semakin beralih ke otomatisasi dan alat seperti IoT untuk mengurangi biaya tenaga kerja. Memanen dengan tangan membutuhkan banyak tenaga kerja (dan sering kali merupakan pekerjaan yang sangat melelahkan), sehingga mulai digantikan oleh mesin, terutama di negara-negara yang lebih makmur. Meskipun penggunaan mesin untuk memanen dapat menghemat biaya, ada sisi negatifnya—kemampuan untuk memilah makanan saat dipanen.

Tidak semua tanaman matang secara merata. Tomat, misalnya, masih dapat memiliki beberapa buah hijau di pohonnya saat sebagian besar buah siap dipanen. Meskipun memanen buah-buah ini terlalu dini merupakan pemborosan, bagi petani lebih murah dan mudah untuk memanen semuanya dengan mesin lalu membuang hasil panen yang belum matang setelahnya.

✅ Amati berbagai buah atau sayuran, baik yang tumbuh di pertanian dekat Anda atau di kebun, maupun yang dijual di toko. Apakah semuanya memiliki tingkat kematangan yang sama, atau Anda melihat perbedaan?

Munculnya pemanenan otomatis mengalihkan proses pemilahan hasil panen dari lokasi panen ke pabrik. Makanan akan dibawa di atas ban berjalan panjang, sementara tim pekerja memeriksa hasil panen dan membuang apa pun yang tidak memenuhi standar kualitas yang ditetapkan. Mesin membuat pemanenan lebih murah, tetapi pemilahan makanan secara manual tetap membutuhkan biaya.

![Jika tomat merah terdeteksi, tomat itu akan terus berjalan tanpa gangguan. Jika tomat hijau terdeteksi, sebuah tuas akan melontarkannya ke tempat sampah](../../../../../translated_images/id/optical-tomato-sorting.61aa134bdda4e5b1.webp)

Tahap perkembangan berikutnya adalah menggunakan mesin untuk memilah hasil panen, baik yang dipasang pada alat pemanen maupun di pabrik pengolahan. Generasi pertama mesin ini menggunakan sensor optik untuk mendeteksi warna, lalu mengendalikan aktuator untuk mendorong tomat hijau ke tempat sampah menggunakan tuas atau semburan udara, sementara tomat merah terus berjalan di jaringan ban berjalan.

Dalam video ini, saat tomat jatuh dari satu ban berjalan ke ban berjalan lainnya, tomat hijau terdeteksi lalu dilontarkan ke tempat sampah menggunakan tuas.

✅ Kondisi apa yang diperlukan di pabrik atau di ladang agar sensor optik ini dapat bekerja dengan benar?

Perkembangan terbaru mesin pemilah ini memanfaatkan AI dan ML, dengan menggunakan model yang dilatih untuk membedakan hasil panen yang baik dari yang buruk, bukan hanya berdasarkan perbedaan warna yang jelas seperti tomat hijau dan merah, tetapi juga berdasarkan perbedaan tampilan yang lebih halus yang dapat menunjukkan adanya penyakit atau memar.

## Klasifikasi gambar melalui Pembelajaran Mesin

Pemrograman tradisional adalah ketika Anda mengambil data, menerapkan algoritme pada data tersebut, lalu mendapatkan keluaran. Misalnya, dalam proyek sebelumnya Anda mengambil koordinat GPS dan geofence, menerapkan algoritme yang disediakan oleh Azure Maps, lalu mendapatkan hasil yang menunjukkan apakah titik tersebut berada di dalam atau di luar geofence. Anda memasukkan lebih banyak data, lalu mendapatkan lebih banyak keluaran.

![Pengembangan tradisional menerima masukan dan algoritme, lalu menghasilkan keluaran. Pembelajaran mesin menggunakan data masukan dan keluaran untuk melatih model, dan model ini dapat menerima data masukan baru untuk menghasilkan keluaran baru](../../../../../translated_images/id/traditional-vs-ml.5c20c169621fa539.webp)

Pembelajaran mesin membalik proses ini—Anda memulai dengan data dan keluaran yang diketahui, lalu algoritme pembelajaran mesin belajar dari data tersebut. Selanjutnya, Anda dapat menggunakan algoritme terlatih ini, yang disebut *model pembelajaran mesin* atau *model*, dan memasukkan data baru untuk mendapatkan keluaran baru.

> 🎓 Proses algoritme pembelajaran mesin dalam mempelajari data disebut *pelatihan*. Masukan dan keluaran yang diketahui disebut *data pelatihan*.

Misalnya, Anda dapat memberikan jutaan gambar pisang mentah sebagai data masukan pelatihan kepada sebuah model, dengan keluaran pelatihan ditetapkan sebagai `unripe`, serta jutaan gambar pisang matang sebagai data pelatihan dengan keluaran ditetapkan sebagai `ripe`. Algoritme ML kemudian akan membuat model berdasarkan data ini. Selanjutnya, Anda memberikan gambar pisang baru kepada model tersebut, dan model akan memprediksi apakah pisang dalam gambar baru itu matang atau belum matang.

> 🎓 Hasil dari model ML disebut *prediksi*

![2 buah pisang: satu matang dengan prediksi 99,7% matang dan 0,3% belum matang, serta satu belum matang dengan prediksi 1,4% matang dan 98,6% belum matang](../../../../../translated_images/id/bananas-ripe-vs-unripe-predictions.8d0e2034014aa50e.webp)

Model ML tidak memberikan jawaban biner, melainkan probabilitas. Misalnya, sebuah model dapat diberi gambar pisang dan memprediksi bahwa pisang tersebut `ripe` dengan probabilitas 99,7% dan `unripe` dengan probabilitas 0,3%. Kode Anda kemudian akan memilih prediksi terbaik dan menentukan bahwa pisang tersebut matang.

Model ML yang digunakan untuk mendeteksi gambar seperti ini disebut *pengklasifikasi gambar* —model ini diberi gambar berlabel, lalu mengklasifikasikan gambar baru berdasarkan label tersebut.

> 💁 Ini adalah penyederhanaan berlebihan, dan ada banyak cara lain untuk melatih model yang tidak selalu memerlukan keluaran berlabel, seperti pembelajaran tanpa pengawasan. Jika ingin mempelajari lebih lanjut tentang ML, lihat [ML for beginners, kurikulum 24 pelajaran tentang Pembelajaran Mesin](https://aka.ms/ML-beginners).

## Melatih pengklasifikasi gambar

Untuk berhasil melatih pengklasifikasi gambar, Anda memerlukan jutaan gambar. Namun, setelah pengklasifikasi gambar dilatih dengan jutaan atau miliaran gambar yang beragam, Anda dapat menggunakannya kembali dan melatihnya ulang menggunakan sejumlah kecil gambar untuk mendapatkan hasil yang bagus, melalui proses yang disebut *transfer learning*.

> 🎓 Transfer learning adalah proses memindahkan pembelajaran dari model ML yang sudah ada ke model baru berdasarkan data baru.

Setelah pengklasifikasi gambar dilatih dengan beragam gambar, bagian internalnya akan sangat baik dalam mengenali bentuk, warna, dan pola. Transfer learning memungkinkan model menggunakan apa yang telah dipelajarinya dalam mengenali bagian-bagian gambar untuk mengenali gambar baru.

![Setelah dapat mengenali bentuk, bentuk-bentuk itu dapat disusun dalam konfigurasi berbeda untuk membentuk perahu atau kucing](../../../../../translated_images/id/shapes-to-images.1a309f0ea88dd66f.webp)

Anda dapat membayangkannya seperti buku bentuk untuk anak-anak: setelah dapat mengenali setengah lingkaran, persegi panjang, dan segitiga, Anda dapat mengenali perahu layar atau kucing berdasarkan susunan bentuk-bentuk tersebut. Pengklasifikasi gambar dapat mengenali bentuk-bentuknya, dan transfer learning mengajarkannya kombinasi bentuk yang membentuk perahu atau kucing—atau pisang matang.

Ada beragam alat yang dapat membantu Anda melakukan ini, termasuk layanan berbasis cloud yang dapat membantu melatih model, lalu menggunakannya melalui API web.

> 💁 Pelatihan model ini membutuhkan daya komputasi yang besar, biasanya melalui Graphics Processing Unit atau GPU. Perangkat keras khusus yang membuat gim di Xbox Anda terlihat menakjubkan juga dapat digunakan untuk melatih model pembelajaran mesin. Dengan menggunakan cloud, Anda dapat menyewa waktu di komputer bertenaga yang memiliki GPU untuk melatih model tersebut, sehingga Anda memperoleh daya komputasi yang dibutuhkan hanya selama Anda membutuhkannya.

## Custom Vision

Custom Vision adalah alat berbasis cloud untuk melatih pengklasifikasi gambar. Anda dapat melatih pengklasifikasi hanya dengan sedikit gambar. Anda dapat mengunggah gambar melalui portal web, API web, atau SDK, lalu memberikan sebuah *tag* yang menunjukkan klasifikasi gambar tersebut. Selanjutnya, Anda melatih model dan mengujinya untuk melihat kinerjanya. Setelah puas dengan model tersebut, Anda dapat menerbitkan versinya agar dapat diakses melalui API web atau SDK.

![Logo Azure Custom Vision](../../../../../translated_images/id/custom-vision-logo.d3d4e7c8a87ec9da.webp)

> 💁 Anda dapat melatih model Custom Vision hanya dengan 5 gambar untuk setiap klasifikasi, tetapi semakin banyak gambar semakin baik. Anda bisa mendapatkan hasil yang lebih baik dengan setidaknya 30 gambar.

Custom Vision merupakan bagian dari rangkaian alat AI dari Microsoft yang disebut Cognitive Services. Alat AI ini dapat digunakan tanpa pelatihan atau dengan sedikit pelatihan. Alat-alat ini mencakup pengenalan dan penerjemahan ucapan, pemahaman bahasa, serta analisis gambar. Layanan ini tersedia di Azure dengan tingkat gratis.

> 💁 Tingkat gratis sudah lebih dari cukup untuk membuat model, melatihnya, lalu menggunakannya untuk pekerjaan pengembangan. Anda dapat membaca tentang batas tingkat gratis di [halaman Batas dan kuota Custom Vision di dokumentasi Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/limits-and-quotas?WT.mc_id=academic-17441-jabenn).

### Tugas - membuat sumber daya cognitive services

Untuk menggunakan Custom Vision, pertama-tama Anda perlu membuat dua sumber daya cognitive services di Azure menggunakan Azure CLI: satu untuk pelatihan Custom Vision dan satu lagi untuk prediksi Custom Vision.

1. Buat Grup Sumber Daya untuk proyek ini dengan nama `fruit-quality-detector`

1. Gunakan perintah berikut untuk membuat sumber daya pelatihan Custom Vision gratis:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-training \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Training \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Ganti `<location>` dengan lokasi yang Anda gunakan saat membuat Grup Sumber Daya.

    This will create a Custom Vision training resource in your Resource Group. It will be called `fruit-quality-detector-training` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

> 💁 Gunakan `S0` sku jika Anda sudah memiliki akun gratis yang menggunakan Cognitive Services apa pun.

1. Gunakan perintah berikut untuk membuat sumber daya prediksi Custom Vision gratis:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-prediction \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Prediction \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Ganti `<location>` dengan lokasi yang Anda gunakan saat membuat Grup Sumber Daya.

    This will create a Custom Vision prediction resource in your Resource Group. It will be called `fruit-quality-detector-prediction` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

### Tugas - membuat proyek pengklasifikasi gambar

1. Buka portal Custom Vision di [CustomVision.ai](https://customvision.ai), lalu masuk dengan akun Microsoft yang Anda gunakan untuk akun Azure.

1. Ikuti bagian [membuat proyek baru di bagian membuat pengklasifikasi dalam panduan memulai cepat di dokumentasi Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#create-a-new-project) untuk membuat proyek Custom Vision baru. Antarmuka pengguna mungkin berubah, dan dokumentasi ini selalu menjadi rujukan terbaru.

    Beri nama proyek Anda `fruit-quality-detector`.

    Saat membuat proyek, pastikan untuk menggunakan `fruit-quality-detector-training` sumber daya yang Anda buat sebelumnya. Gunakan jenis proyek *Klasifikasi* , jenis klasifikasi *Multikelas* , dan domain *Makanan* .

    ![Pengaturan proyek Custom Vision dengan nama fruit-quality-detector, tanpa deskripsi, sumber daya fruit-quality-detector-training, jenis proyek klasifikasi, jenis klasifikasi multikelas, dan domain makanan](../../../../../translated_images/id/custom-vision-create-project.cf46325b92d8b131.webp)

✅ Luangkan waktu untuk menjelajahi antarmuka pengguna Custom Vision untuk pengklasifikasi gambar Anda.

### Tugas - melatih proyek pengklasifikasi gambar

Untuk melatih pengklasifikasi gambar, Anda memerlukan beberapa gambar buah dengan kualitas baik maupun buruk untuk diberi label baik dan buruk, seperti pisang matang dan pisang yang terlalu matang.

> 💁 Pengklasifikasi ini dapat mengklasifikasikan gambar apa pun, jadi jika Anda tidak memiliki buah dengan tingkat kualitas berbeda, Anda dapat menggunakan dua jenis buah yang berbeda, atau kucing dan anjing!

Idealnya, setiap gambar hanya menampilkan buah, dengan latar belakang yang seragam atau beragam. Pastikan tidak ada apa pun di latar belakang yang secara khusus berkaitan dengan buah matang atau belum matang.

> 💁 Penting untuk tidak menggunakan latar belakang atau benda tertentu yang tidak berkaitan dengan objek yang diklasifikasikan untuk setiap tag. Jika tidak, pengklasifikasi mungkin hanya mengklasifikasikan berdasarkan latar belakang. Pernah ada pengklasifikasi kanker kulit yang dilatih menggunakan foto tahi lalat normal dan kanker, dan semua tahi lalat kanker disertai penggaris untuk mengukur ukurannya. Ternyata pengklasifikasi tersebut hampir 100% akurat dalam mengenali penggaris di gambar, bukan tahi lalat kanker.

Pengklasifikasi gambar bekerja pada resolusi yang sangat rendah. Misalnya, Custom Vision dapat menerima gambar pelatihan dan prediksi hingga 10240x10240, tetapi melatih dan menjalankan model pada gambar berukuran 227x227. Gambar yang lebih besar akan diperkecil ke ukuran ini, jadi pastikan objek yang Anda klasifikasikan menempati sebagian besar gambar; jika tidak, objek tersebut mungkin terlalu kecil pada gambar yang lebih kecil yang digunakan oleh pengklasifikasi.

1. Kumpulkan gambar untuk pengklasifikasi Anda. Anda memerlukan setidaknya 5 gambar untuk setiap label guna melatih pengklasifikasi, tetapi semakin banyak semakin baik. Anda juga memerlukan beberapa gambar tambahan untuk menguji pengklasifikasi. Semua gambar ini harus menampilkan objek yang sama, tetapi berupa gambar yang berbeda. Contohnya:

    * Dengan menggunakan 2 pisang matang, ambil beberapa foto masing-masing dari beberapa sudut berbeda, setidaknya 7 foto (5 untuk pelatihan, 2 untuk pengujian), tetapi idealnya lebih banyak.

        ![Foto 2 pisang yang berbeda](../../../../../translated_images/id/banana-training-images.530eb203346d73bc.webp)

    * Ulangi proses yang sama menggunakan 2 pisang mentah

    Anda harus memiliki setidaknya 10 gambar pelatihan, dengan setidaknya 5 gambar pisang matang dan 5 mentah, serta 4 gambar pengujian: 2 matang dan 2 mentah. Gambar Anda harus berformat png atau jpeg, dan berukuran kurang dari 6MB. Jika Anda membuatnya dengan iPhone, misalnya, gambar tersebut mungkin berupa gambar HEIC beresolusi tinggi, sehingga perlu dikonversi dan mungkin diperkecil. Semakin banyak gambar semakin baik, dan jumlah gambar pisang matang dan mentah sebaiknya seimbang.

    Jika Anda tidak memiliki buah matang dan mentah, Anda dapat menggunakan buah yang berbeda, atau dua benda apa pun yang tersedia. Anda juga dapat menemukan beberapa contoh gambar di [images](../../../../../4-manufacturing/lessons/1-train-fruit-detector/images) folder yang berisi pisang matang dan mentah yang dapat Anda gunakan.

1. Ikuti [bagian mengunggah dan memberi tag pada gambar di panduan memulai cepat membuat pengklasifikasi di dokumentasi Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) untuk mengunggah gambar pelatihan Anda. Beri tag pada buah matang sebagai `ripe`, dan buah mentah sebagai `unripe`.

    ![Dialog unggah yang menampilkan pengunggahan foto pisang matang dan mentah](../../../../../translated_images/id/image-upload-bananas.0751639f3815e0ec.webp)

1. Ikuti [bagian melatih pengklasifikasi di panduan memulai cepat membuat pengklasifikasi di dokumentasi Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#train-the-classifier) untuk melatih pengklasifikasi gambar menggunakan gambar yang telah Anda unggah.

    Anda akan diberi pilihan jenis pelatihan. Pilih **Pelatihan Cepat**.

Pengklasifikasi kemudian akan dilatih. Pelatihan akan memerlukan waktu beberapa menit hingga selesai.

> 🍌 Jika Anda memutuskan untuk memakan buah saat pengklasifikasi sedang dilatih, pastikan Anda sudah memiliki cukup gambar untuk pengujian terlebih dahulu!

## Uji pengklasifikasi gambar Anda

Setelah pengklasifikasi Anda dilatih, Anda dapat mengujinya dengan memberinya gambar baru untuk diklasifikasikan.

### Tugas - uji pengklasifikasi gambar Anda

1. Ikuti [dokumentasi pengujian model di dokumentasi Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#test-your-model) untuk menguji pengklasifikasi gambar Anda. Gunakan gambar pengujian yang Anda buat sebelumnya, bukan gambar yang digunakan untuk pelatihan.

    ![Pisang mentah diprediksi sebagai mentah dengan probabilitas 98.9%, dan matang dengan probabilitas 1.1%](../../../../../translated_images/id/banana-unripe-quick-test-prediction.dae9b5e1c4ef7c64.webp)

1. Coba semua gambar pengujian yang dapat Anda akses dan amati probabilitasnya.

## Latih ulang pengklasifikasi gambar Anda

Saat menguji pengklasifikasi, hasilnya mungkin tidak sesuai harapan. Pengklasifikasi gambar menggunakan pembelajaran mesin untuk membuat prediksi tentang isi suatu gambar berdasarkan probabilitas bahwa fitur tertentu dalam gambar menunjukkan kecocokan dengan label tertentu. Pengklasifikasi tidak memahami isi gambar—pengklasifikasi tidak tahu apa itu pisang atau memahami apa yang membuat pisang berbeda dari perahu. Anda dapat meningkatkan pengklasifikasi dengan melatihnya ulang menggunakan gambar yang salah diklasifikasikannya.

Setiap kali Anda membuat prediksi menggunakan opsi uji cepat, gambar dan hasilnya akan disimpan. Anda dapat menggunakan gambar-gambar ini untuk melatih ulang model Anda.

### Tugas - latih ulang pengklasifikasi gambar Anda

1. Ikuti [dokumentasi menggunakan gambar yang diprediksi untuk pelatihan di dokumentasi Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#use-the-predicted-image-for-training) untuk melatih ulang model Anda, dengan menggunakan tag yang benar untuk setiap gambar.

1. Setelah model Anda dilatih ulang, uji dengan gambar baru.

---

## 🚀 Tantangan

Menurut Anda, apa yang akan terjadi jika Anda menggunakan gambar stroberi dengan model yang dilatih menggunakan pisang, atau gambar pisang tiup, atau orang yang mengenakan kostum pisang, atau bahkan tokoh kartun kuning seperti salah satu tokoh dari The Simpsons?

Cobalah dan lihat prediksinya. Anda dapat menemukan gambar untuk dicoba menggunakan [Pencarian Gambar Bing](https://www.bing.com/images/trending).

## Kuis pascapelajaran

[Kuis pascapelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/30)

## Tinjauan & Belajar Mandiri

* Saat melatih pengklasifikasi, Anda akan melihat nilai untuk *Precision*, *Recall*, dan *AP* yang menilai model yang dibuat. Pelajari lebih lanjut tentang nilai-nilai ini melalui [bagian mengevaluasi pengklasifikasi di panduan memulai cepat membuat pengklasifikasi di dokumentasi Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#evaluate-the-classifier)
* Pelajari cara meningkatkan pengklasifikasi Anda melalui [panduan meningkatkan model Custom Vision Anda di dokumentasi Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-improving-your-classifier?WT.mc_id=academic-17441-jabenn)

## Tugas

[Latih pengklasifikasi Anda untuk mengenali berbagai buah dan sayuran](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->