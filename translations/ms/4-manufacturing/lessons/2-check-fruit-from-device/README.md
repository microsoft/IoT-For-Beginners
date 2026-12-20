# Periksa kualiti buah-buahan daripada peranti IoT

![Gambaran keseluruhan pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/ms/lesson-16.215daf18b00631fb.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik imej untuk melihat versi yang lebih besar.

## Kuiz sebelum kuliah

[Kuiz sebelum kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/31)

## Pengenalan

Dalam pelajaran yang lalu, anda telah mempelajari tentang pengelas imej dan cara melatihnya untuk mengesan buah-buahan yang baik dan buruk. Untuk menggunakan pengelas imej ini dalam aplikasi IoT, anda perlu dapat menangkap imej menggunakan sejenis kamera, kemudian menghantar imej ini ke awan untuk dikelaskan.

Dalam pelajaran ini, anda akan mempelajari tentang penderia kamera dan cara menggunakannya dengan peranti IoT untuk menangkap imej. Anda juga akan mempelajari cara memanggil pengelas imej daripada peranti IoT anda.

Dalam pelajaran ini, kita akan membincangkan:

* [Penderia kamera](#camera-sensors)
* [Tangkap imej menggunakan peranti IoT](#capture-an-image-using-an-iot-device)
* [Terbitkan pengelas imej anda](#publish-your-image-classifier)
* [Kelaskan imej daripada peranti IoT anda](#classify-images-from-your-iot-device)
* [Tingkatkan model](#Improve-the-model)

## Penderia kamera

Seperti namanya, penderia kamera ialah kamera yang boleh disambungkan kepada peranti IoT anda. Kamera ini boleh mengambil imej pegun atau merakam video penstriman. Sesetengahnya akan memulangkan data imej mentah, manakala yang lain akan memampatkan data imej menjadi fail imej seperti JPEG atau PNG. Biasanya, kamera yang berfungsi dengan peranti IoT jauh lebih kecil dan mempunyai resolusi lebih rendah berbanding kamera yang mungkin biasa anda gunakan, tetapi anda boleh mendapatkan kamera beresolusi tinggi yang setanding dengan telefon canggih. Anda boleh mendapatkan pelbagai jenis kanta boleh tukar ganti, persediaan berbilang kamera, kamera terma inframerah atau kamera UV.

![Cahaya daripada pemandangan melalui kanta lalu difokuskan pada penderia CMOS](../../../../../translated_images/ms/cmos-sensor.75f9cd74decb1371.webp)

Kebanyakan penderia kamera menggunakan penderia imej yang setiap pikselnya ialah fotodiod. Kanta memfokuskan imej pada penderia imej, kemudian beribu-ribu atau berjuta-juta fotodiod mengesan cahaya yang jatuh padanya dan merekodkannya sebagai data piksel.

> 💁 Kanta menyongsangkan imej, kemudian penderia kamera membalikkan imej itu semula ke arah yang betul. Begitu juga dengan mata anda - perkara yang anda lihat dikesan secara terbalik di bahagian belakang mata, kemudian otak anda membetulkannya.

> 🎓 Penderia imej dikenali sebagai Penderia Piksel Aktif (APS), dan jenis APS yang paling popular ialah penderia semikonduktor oksida logam pelengkap, atau CMOS. Anda mungkin pernah mendengar istilah penderia CMOS digunakan untuk penderia kamera.

Penderia kamera ialah penderia digital yang menghantar data imej sebagai data digital, biasanya dengan bantuan pustaka yang menyediakan komunikasi. Kamera disambungkan menggunakan protokol seperti SPI untuk membolehkannya menghantar data dalam kuantiti yang besar - imej jauh lebih besar daripada satu nombor daripada penderia seperti penderia suhu.

✅ Apakah batasan saiz imej pada peranti IoT? Fikirkan kekangan khususnya pada perkakasan mikropengawal.

## Tangkap imej menggunakan peranti IoT

Anda boleh menggunakan peranti IoT anda untuk menangkap imej yang akan dikelaskan.

### Tugasan - tangkap imej menggunakan peranti IoT

Ikuti panduan yang berkaitan untuk menangkap imej menggunakan peranti IoT anda:

* [Arduino - Wio Terminal](wio-terminal-camera.md)
* [Komputer papan tunggal - Raspberry Pi](pi-camera.md)
* [Komputer papan tunggal - peranti maya](virtual-device-camera.md)

## Terbitkan pengelas imej anda

Anda telah melatih pengelas imej anda dalam pelajaran yang lalu. Sebelum anda boleh menggunakannya daripada peranti IoT, anda perlu menerbitkan model tersebut.

### Lelaran model

Semasa model anda dilatih dalam pelajaran yang lalu, anda mungkin menyedari bahawa tab **Prestasi** memaparkan lelaran di sisi. Apabila anda mula-mula melatih model, anda akan melihat *Lelaran 1* dalam latihan. Apabila anda menambah baik model menggunakan imej ramalan, anda akan melihat *Lelaran 2* dalam latihan.

Setiap kali anda melatih model, anda akan mendapat lelaran baharu. Ini ialah cara untuk menjejaki versi berlainan model anda yang dilatih menggunakan set data berlainan. Apabila anda melakukan **Ujian Pantas**, terdapat menu lungsur yang boleh digunakan untuk memilih lelaran, supaya anda boleh membandingkan hasil daripada berbilang lelaran.

Apabila anda berpuas hati dengan sesuatu lelaran, anda boleh menerbitkannya supaya tersedia untuk digunakan oleh aplikasi luaran. Dengan cara ini, anda boleh mempunyai versi terbitan yang digunakan oleh peranti anda, kemudian mengusahakan versi baharu melalui beberapa lelaran dan menerbitkannya apabila anda berpuas hati dengannya.

### Tugasan - terbitkan lelaran

Lelaran diterbitkan daripada portal Custom Vision.

1. Buka portal Custom Vision di [CustomVision.ai](https://customvision.ai) dan log masuk jika anda belum membukanya. Kemudian buka `fruit-quality-detector` projek anda.

1. Pilih tab **Prestasi** daripada pilihan di bahagian atas

1. Pilih lelaran terbaharu daripada senarai *Lelaran* di sisi

1. Pilih butang **Terbitkan** untuk lelaran tersebut

    ![Butang terbitkan](../../../../../translated_images/ms/custom-vision-publish-button.b7174e1977b0c33b.webp)

1. Dalam dialog *Terbitkan Model* , tetapkan *Sumber ramalan* kepada `fruit-quality-detector-prediction` sumber yang anda cipta dalam pelajaran yang lalu. Biarkan namanya seperti sedia ada `Iteration2`, kemudian pilih butang **Terbitkan** .

1. Selepas diterbitkan, pilih butang **URL Ramalan** . Ini akan memaparkan butiran API ramalan yang anda perlukan untuk memanggil model daripada peranti IoT anda. Bahagian bawah dilabelkan *Jika anda mempunyai fail imej*, dan inilah butiran yang anda perlukan. Salin URL yang dipaparkan, yang akan kelihatan seperti:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/classify/iterations/Iteration2/image
    ```

    Lokasi `<location>` ialah lokasi yang anda gunakan semasa mencipta sumber Custom Vision anda, manakala `<id>` ialah ID panjang yang terdiri daripada huruf dan nombor.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/ms/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Apabila lelaran baharu diterbitkan, lelaran itu akan mempunyai nama yang berbeza. Pada pendapat anda, bagaimana anda boleh menukar lelaran yang digunakan oleh peranti IoT?

## Kelaskan imej daripada peranti IoT anda

Kini anda boleh menggunakan butiran sambungan ini untuk memanggil pengelas imej daripada peranti IoT anda.

### Tugasan - kelaskan imej daripada peranti IoT anda

Ikuti panduan yang berkaitan untuk mengelaskan imej menggunakan peranti IoT anda:

* [Arduino - Wio Terminal](wio-terminal-classify-image.md)
* [Komputer papan tunggal - Raspberry Pi/Peranti IoT maya](single-board-computer-classify-image.md)

## Tingkatkan model

Anda mungkin mendapati bahawa hasil yang diperoleh apabila menggunakan kamera yang disambungkan kepada peranti IoT anda tidak seperti yang dijangkakan. Ramalan tidak semestinya setepat apabila menggunakan imej yang dimuat naik daripada komputer anda. Ini kerana model dilatih menggunakan data yang berbeza daripada data yang digunakan untuk membuat ramalan.

Untuk mendapatkan hasil terbaik daripada pengelas imej, latih model menggunakan imej yang semirip mungkin dengan imej yang digunakan untuk membuat ramalan. Contohnya, jika anda menggunakan kamera telefon untuk menangkap imej latihan, kualiti imej, ketajaman dan warnanya akan berbeza daripada kamera yang disambungkan kepada peranti IoT.

![Dua gambar pisang: satu beresolusi rendah dengan pencahayaan yang kurang baik daripada peranti IoT, dan satu lagi beresolusi tinggi dengan pencahayaan yang baik daripada telefon](../../../../../translated_images/ms/banana-picture-compare.174df164dc326a42.webp)

Dalam imej di atas, gambar pisang di sebelah kiri diambil menggunakan Raspberry Pi Camera, manakala gambar di sebelah kanan ialah pisang yang sama di lokasi yang sama, diambil menggunakan iPhone. Perbezaan kualitinya ketara - gambar iPhone lebih tajam, dengan warna yang lebih terang dan kontras yang lebih tinggi.

✅ Apakah lagi yang mungkin menyebabkan imej yang ditangkap oleh peranti IoT anda menghasilkan ramalan yang salah? Fikirkan persekitaran penggunaan peranti IoT dan faktor yang boleh mempengaruhi imej yang ditangkap.

Untuk meningkatkan model, anda boleh melatihnya semula menggunakan imej yang ditangkap daripada peranti IoT.

### Tugasan - tingkatkan model

1. Kelaskan berbilang imej buah-buahan masak dan belum masak menggunakan peranti IoT anda.

1. Dalam portal Custom Vision, latih semula model menggunakan imej pada tab *Ramalan* .

    > ⚠️ Jika perlu, rujuk [arahan untuk melatih semula pengelas anda dalam pelajaran 1](../1-train-fruit-detector/README.md#retrain-your-image-classifier).

1. Jika imej anda kelihatan sangat berbeza daripada imej asal yang digunakan untuk latihan, anda boleh memadam semua imej asal dengan memilihnya dalam tab *Imej Latihan* dan memilih butang **Padam** . Untuk memilih imej, gerakkan kursor ke atasnya dan tanda semak akan muncul. Pilih tanda semak itu untuk memilih atau menyahpilih imej.

1. Latih lelaran baharu model dan terbitkannya menggunakan langkah di atas.

1. Kemas kini URL titik akhir dalam kod anda, kemudian jalankan semula aplikasi.

1. Ulangi langkah ini sehingga anda berpuas hati dengan hasil ramalan.

---

## 🚀 Cabaran

Sejauh manakah resolusi imej atau pencahayaan mempengaruhi ramalan?

Cuba ubah resolusi imej dalam kod peranti anda dan lihat sama ada hal ini mengubah kualiti imej. Cuba juga ubah pencahayaan.

Jika anda ingin mencipta peranti untuk dijual kepada ladang atau kilang, bagaimanakah anda memastikan peranti itu memberikan hasil yang konsisten sepanjang masa?

## Kuiz selepas kuliah

[Kuiz selepas kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/32)

## Ulasan & Pembelajaran Kendiri

Anda melatih model Custom Vision menggunakan portal. Kaedah ini bergantung pada ketersediaan imej - dan dalam dunia sebenar, anda mungkin tidak dapat memperoleh data latihan yang sepadan dengan imej yang ditangkap oleh kamera pada peranti anda. Anda boleh mengatasinya dengan berlatih terus daripada peranti menggunakan API latihan, untuk melatih model menggunakan imej yang ditangkap oleh peranti IoT anda.

* Baca tentang API latihan dalam [panduan mula pantas SDK Custom Vision](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/quickstarts/image-classification?WT.mc_id=academic-17441-jabenn&tabs=visual-studio&pivots=programming-language-python)

## Tugasan

[Berikan respons kepada hasil pengelasan](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->