# Memeriksa kualitas buah dari perangkat IoT

![Ikhtisar sketchnote pelajaran ini](../../../../../translated_images/id/lesson-16.215daf18b00631fb.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik gambar untuk melihat versi yang lebih besar.

## Kuis sebelum pelajaran

[Kuis sebelum pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/31)

## Pendahuluan

Pada pelajaran sebelumnya, Anda telah mempelajari pengklasifikasi gambar dan cara melatihnya untuk mendeteksi buah yang baik dan buruk. Untuk menggunakan pengklasifikasi gambar ini dalam aplikasi IoT, Anda harus dapat mengambil gambar menggunakan kamera, lalu mengirim gambar tersebut ke cloud untuk diklasifikasikan.

Dalam pelajaran ini, Anda akan mempelajari sensor kamera dan cara menggunakannya dengan perangkat IoT untuk mengambil gambar. Anda juga akan mempelajari cara memanggil pengklasifikasi gambar dari perangkat IoT Anda.

Dalam pelajaran ini, kita akan membahas:

* [Sensor kamera](#camera-sensors)
* [Mengambil gambar menggunakan perangkat IoT](#capture-an-image-using-an-iot-device)
* [Menerbitkan pengklasifikasi gambar Anda](#publish-your-image-classifier)
* [Mengklasifikasikan gambar dari perangkat IoT Anda](#classify-images-from-your-iot-device)
* [Meningkatkan model](#Improve-the-model)

## Sensor kamera

Seperti namanya, sensor kamera adalah kamera yang dapat dihubungkan ke perangkat IoT Anda. Kamera ini dapat mengambil gambar diam atau merekam video streaming. Sebagian kamera menghasilkan data gambar mentah, sedangkan yang lain memampatkan data gambar menjadi file gambar seperti JPEG atau PNG. Biasanya, kamera yang berfungsi dengan perangkat IoT jauh lebih kecil dan memiliki resolusi lebih rendah daripada yang biasa Anda gunakan. Namun, Anda bisa mendapatkan kamera beresolusi tinggi yang menyaingi ponsel kelas atas. Anda dapat memilih berbagai jenis lensa yang dapat diganti, beberapa konfigurasi kamera, kamera termal inframerah, atau kamera UV.

![Cahaya dari suatu pemandangan melewati lensa dan difokuskan pada sensor CMOS](../../../../../translated_images/id/cmos-sensor.75f9cd74decb1371.webp)

Sebagian besar sensor kamera menggunakan sensor gambar yang setiap pikselnya merupakan fotodioda. Lensa memfokuskan gambar ke sensor gambar, lalu ribuan atau jutaan fotodioda mendeteksi cahaya yang jatuh pada masing-masingnya dan merekamnya sebagai data piksel.

> 💁 Lensa membalik gambar, lalu sensor kamera membaliknya kembali ke arah yang benar. Hal yang sama terjadi pada mata Anda—apa yang Anda lihat terdeteksi dalam posisi terbalik di bagian belakang mata, lalu otak Anda mengoreksinya.

> 🎓 Sensor gambar dikenal sebagai Sensor Piksel Aktif (APS), dan jenis APS yang paling populer adalah sensor semikonduktor oksida logam komplementer, atau CMOS. Anda mungkin pernah mendengar istilah sensor CMOS digunakan untuk sensor kamera.

Sensor kamera adalah sensor digital yang mengirimkan data gambar sebagai data digital, biasanya dengan bantuan pustaka yang menyediakan komunikasi. Kamera terhubung menggunakan protokol seperti SPI agar dapat mengirim data dalam jumlah besar—ukuran gambar jauh lebih besar daripada angka tunggal dari sensor seperti sensor suhu.

✅ Apa saja batasan ukuran gambar pada perangkat IoT? Pikirkan terutama kendala pada perangkat keras mikrokontroler.

## Mengambil gambar menggunakan perangkat IoT

Anda dapat menggunakan perangkat IoT untuk mengambil gambar yang akan diklasifikasikan.

### Tugas - mengambil gambar menggunakan perangkat IoT

Ikuti panduan yang sesuai untuk mengambil gambar menggunakan perangkat IoT Anda:

* [Arduino - Wio Terminal](wio-terminal-camera.md)
* [Komputer papan tunggal - Raspberry Pi](pi-camera.md)
* [Komputer papan tunggal - Perangkat virtual](virtual-device-camera.md)

## Menerbitkan pengklasifikasi gambar Anda

Anda telah melatih pengklasifikasi gambar pada pelajaran sebelumnya. Sebelum dapat menggunakannya dari perangkat IoT, Anda harus menerbitkan model tersebut.

### Iterasi model

Saat model Anda dilatih pada pelajaran sebelumnya, Anda mungkin melihat bahwa tab **Performa** menampilkan iterasi di sisi halaman. Saat pertama kali melatih model, Anda akan melihat *Iterasi 1* dalam pelatihan. Saat Anda meningkatkan model menggunakan gambar prediksi, Anda akan melihat *Iterasi 2* dalam pelatihan.

Setiap kali melatih model, Anda mendapatkan iterasi baru. Ini adalah cara untuk melacak berbagai versi model yang dilatih menggunakan kumpulan data yang berbeda. Saat melakukan **Uji Cepat**, tersedia menu tarik-turun yang dapat digunakan untuk memilih iterasi, sehingga Anda dapat membandingkan hasil dari beberapa iterasi.

Jika Anda puas dengan suatu iterasi, Anda dapat menerbitkannya agar tersedia untuk digunakan oleh aplikasi eksternal. Dengan demikian, Anda dapat memiliki versi terbitan yang digunakan oleh perangkat Anda, lalu mengerjakan versi baru dalam beberapa iterasi, dan menerbitkannya setelah Anda puas dengan hasilnya.

### Tugas - menerbitkan iterasi

Iterasi diterbitkan dari portal Custom Vision.

1. Buka portal Custom Vision di [CustomVision.ai](https://customvision.ai) dan masuk jika Anda belum membukanya. Lalu buka `fruit-quality-detector` proyek Anda.

1. Pilih tab **Performa** dari opsi di bagian atas

1. Pilih iterasi terbaru dari daftar *Iterasi* di sisi halaman

1. Pilih tombol **Terbitkan** untuk iterasi tersebut

    ![Tombol terbitkan](../../../../../translated_images/id/custom-vision-publish-button.b7174e1977b0c33b.webp)

1. Pada dialog *Terbitkan Model* , tetapkan *sumber daya Prediksi* ke `fruit-quality-detector-prediction` sumber daya yang Anda buat pada pelajaran sebelumnya. Biarkan nama seperti semula `Iteration2`, lalu pilih tombol **Terbitkan** .

1. Setelah diterbitkan, pilih tombol **URL Prediksi** . Tindakan ini akan menampilkan detail API prediksi, yang Anda perlukan untuk memanggil model dari perangkat IoT. Bagian bawah berlabel *Jika Anda memiliki file gambar*, dan inilah detail yang Anda perlukan. Salin URL yang ditampilkan, yang akan terlihat seperti ini:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/classify/iterations/Iteration2/image
    ```

    Bagian `<location>` akan menjadi lokasi yang Anda gunakan saat membuat sumber daya custom vision, sedangkan `<id>` akan berupa ID panjang yang terdiri atas huruf dan angka.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/id/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Saat iterasi baru diterbitkan, iterasi tersebut akan memiliki nama yang berbeda. Menurut Anda, bagaimana cara mengubah iterasi yang digunakan perangkat IoT?

## Mengklasifikasikan gambar dari perangkat IoT Anda

Kini Anda dapat menggunakan detail koneksi ini untuk memanggil pengklasifikasi gambar dari perangkat IoT Anda.

### Tugas - mengklasifikasikan gambar dari perangkat IoT Anda

Ikuti panduan yang sesuai untuk mengklasifikasikan gambar menggunakan perangkat IoT Anda:

* [Arduino - Wio Terminal](wio-terminal-classify-image.md)
* [Komputer papan tunggal - Raspberry Pi/Perangkat IoT virtual](single-board-computer-classify-image.md)

## Meningkatkan model

Anda mungkin mendapati bahwa hasil yang diperoleh saat menggunakan kamera yang terhubung ke perangkat IoT tidak sesuai dengan perkiraan. Prediksinya tidak selalu seakurat prediksi dari gambar yang diunggah dari komputer. Hal ini karena model dilatih dengan data yang berbeda dari data yang digunakan untuk membuat prediksi.

Untuk mendapatkan hasil terbaik dari pengklasifikasi gambar, latih model dengan gambar yang semirip mungkin dengan gambar yang digunakan untuk prediksi. Misalnya, jika Anda menggunakan kamera ponsel untuk mengambil gambar pelatihan, kualitas gambar, ketajaman, dan warnanya akan berbeda dengan kamera yang terhubung ke perangkat IoT.

![Dua gambar pisang: satu beresolusi rendah dengan pencahayaan buruk dari perangkat IoT, dan satu beresolusi tinggi dengan pencahayaan baik dari ponsel](../../../../../translated_images/id/banana-picture-compare.174df164dc326a42.webp)

Pada gambar di atas, gambar pisang di sebelah kiri diambil menggunakan Raspberry Pi Camera, sedangkan gambar di sebelah kanan adalah pisang yang sama di lokasi yang sama, diambil menggunakan iPhone. Perbedaan kualitasnya terlihat jelas—gambar iPhone lebih tajam, warnanya lebih cerah, dan kontrasnya lebih tinggi.

✅ Apa lagi yang mungkin menyebabkan perangkat IoT Anda menghasilkan prediksi yang keliru dari gambar yang diambilnya? Pikirkan lingkungan tempat perangkat IoT mungkin digunakan dan faktor-faktor yang dapat memengaruhi gambar yang diambil.

Untuk meningkatkan model, Anda dapat melatihnya kembali menggunakan gambar yang diambil dari perangkat IoT.

### Tugas - meningkatkan model

1. Klasifikasikan beberapa gambar buah matang dan mentah menggunakan perangkat IoT Anda.

1. Di portal Custom Vision, latih kembali model menggunakan gambar pada tab *Prediksi* .

    > ⚠️ Jika diperlukan, lihat [petunjuk untuk melatih ulang pengklasifikasi Anda pada pelajaran 1](../1-train-fruit-detector/README.md#retrain-your-image-classifier).

1. Jika gambar Anda tampak sangat berbeda dari gambar awal yang digunakan untuk melatih model, Anda dapat menghapus semua gambar awal dengan memilihnya di tab *Gambar Pelatihan* dan memilih tombol **Hapus** . Untuk memilih gambar, arahkan kursor ke gambar tersebut hingga tanda centang muncul, lalu pilih tanda centang itu untuk memilih atau membatalkan pilihan gambar.

1. Latih iterasi model baru dan terbitkan menggunakan langkah-langkah di atas.

1. Perbarui URL endpoint di kode Anda, lalu jalankan kembali aplikasi.

1. Ulangi langkah-langkah ini hingga Anda puas dengan hasil prediksinya.

---

## 🚀 Tantangan

Seberapa besar resolusi gambar atau pencahayaan memengaruhi prediksi?

Coba ubah resolusi gambar dalam kode perangkat Anda dan lihat apakah kualitas gambar berubah. Coba juga ubah pencahayaannya.

Jika Anda membuat perangkat produksi untuk dijual ke pertanian atau pabrik, bagaimana Anda memastikan perangkat tersebut selalu memberikan hasil yang konsisten?

## Kuis setelah pelajaran

[Kuis setelah pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/32)

## Tinjauan & Belajar Mandiri

Anda melatih model custom vision menggunakan portal. Cara ini bergantung pada ketersediaan gambar—dan di dunia nyata, Anda mungkin tidak dapat memperoleh data pelatihan yang sesuai dengan gambar yang diambil kamera perangkat Anda. Anda dapat mengatasinya dengan melatih model secara langsung dari perangkat menggunakan API pelatihan, sehingga model dilatih menggunakan gambar yang diambil dari perangkat IoT Anda.

* Pelajari API pelatihan lebih lanjut dalam [panduan memulai cepat SDK Custom Vision](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/quickstarts/image-classification?WT.mc_id=academic-17441-jabenn&tabs=visual-studio&pivots=programming-language-python)

## Tugas

[Menanggapi hasil klasifikasi](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->