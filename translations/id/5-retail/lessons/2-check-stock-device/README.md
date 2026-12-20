# Memeriksa stok dari perangkat IoT

![Ikhtisar sketchnote pelajaran ini](../../../../../translated_images/id/lesson-20.0211df9551a8abb3.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik gambar untuk melihat versi yang lebih besar.

## Kuis sebelum pelajaran

[Kuis sebelum pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/39)

## Pendahuluan

Pada pelajaran sebelumnya, Anda mempelajari berbagai penggunaan deteksi objek di bidang ritel. Anda juga mempelajari cara melatih detektor objek untuk mengidentifikasi stok. Dalam pelajaran ini, Anda akan mempelajari cara menggunakan detektor objek dari perangkat IoT untuk menghitung stok.

Dalam pelajaran ini kita akan membahas:

* [Penghitungan stok](#stock-counting)
* [Memanggil detektor objek dari perangkat IoT](#call-your-object-detector-from-your-iot-device)
* [Kotak pembatas](#bounding-boxes)
* [Melatih ulang model](#retrain-the-model)
* [Menghitung stok](#count-stock)

> 🗑 Ini adalah pelajaran terakhir dalam proyek ini. Jadi, setelah menyelesaikan pelajaran dan tugas, jangan lupa membersihkan layanan cloud Anda. Anda masih memerlukan layanan tersebut untuk menyelesaikan tugas, jadi pastikan Anda menyelesaikannya terlebih dahulu.
>
> Lihat [panduan membersihkan proyek Anda](../../../clean-up.md) jika perlu, untuk mengetahui cara melakukannya.

## Penghitungan stok

Detektor objek dapat digunakan untuk memeriksa stok, baik dengan menghitung stok maupun memastikan stok berada di tempat yang seharusnya. Perangkat IoT berkamera dapat dipasang di seluruh toko untuk memantau stok, dimulai dari area penting yang perlu segera diisi ulang, seperti area tempat menyimpan sejumlah kecil barang bernilai tinggi.

Misalnya, jika kamera diarahkan ke satu set rak yang dapat menampung 8 kaleng pasta tomat, tetapi detektor objek hanya mendeteksi 7 kaleng, berarti satu kaleng hilang dan rak perlu diisi ulang.

![7 kaleng pasta tomat di rak, 4 di baris atas, 3 di atas](../../../../../translated_images/id/stock-7-cans-tomato-paste.f86059cc573d7bec.webp)

Pada gambar di atas, detektor objek mendeteksi 7 kaleng pasta tomat di rak yang dapat menampung 8 kaleng. Perangkat IoT tidak hanya dapat mengirim pemberitahuan bahwa stok perlu diisi ulang, tetapi juga dapat menunjukkan lokasi barang yang hilang. Ini merupakan informasi penting jika Anda menggunakan robot untuk mengisi ulang rak.

> 💁 Bergantung pada toko dan popularitas barang, pengisian ulang mungkin tidak dilakukan jika hanya 1 kaleng yang hilang. Anda perlu membuat algoritme yang menentukan kapan stok perlu diisi ulang berdasarkan produk, pelanggan, dan kriteria lainnya.

✅ Dalam skenario lain apa deteksi objek dapat digabungkan dengan robot?

Terkadang barang yang salah berada di rak. Hal ini bisa terjadi karena kesalahan manusia saat mengisi ulang, atau karena pelanggan berubah pikiran tentang pembelian dan mengembalikan barang ke tempat kosong pertama yang tersedia. Jika barang tersebut tidak mudah rusak, seperti makanan kaleng, hal ini hanya merepotkan. Namun, jika barang tersebut mudah rusak, seperti barang beku atau dingin, barang itu mungkin tidak dapat dijual lagi karena lamanya barang berada di luar freezer mungkin tidak diketahui.

Deteksi objek dapat digunakan untuk mendeteksi barang yang tidak semestinya berada di sana, lalu memberi tahu manusia atau robot untuk segera mengembalikannya setelah terdeteksi.

![Satu kaleng jagung muda terselip di rak pasta tomat](../../../../../translated_images/id/stock-rogue-corn.be1f3ada8c457854.webp)

Pada gambar di atas, satu kaleng jagung muda diletakkan di rak sebelah pasta tomat. Detektor objek mendeteksinya sehingga perangkat IoT dapat memberi tahu manusia atau robot untuk mengembalikan kaleng tersebut ke lokasi yang benar.

## Memanggil detektor objek dari perangkat IoT

Detektor objek yang Anda latih pada pelajaran sebelumnya dapat dipanggil dari perangkat IoT.

### Tugas - menerbitkan iterasi detektor objek

Iterasi diterbitkan melalui portal Custom Vision.

1. Buka portal Custom Vision di [CustomVision.ai](https://customvision.ai) dan masuk jika Anda belum membukanya. Kemudian buka `stock-detector` proyek Anda.

1. Pilih tab **Performance** dari opsi di bagian atas

1. Pilih iterasi terbaru dari daftar *Iterations* di sisi halaman

1. Pilih tombol **Publish** untuk iterasi tersebut

    ![Tombol Publish](../../../../../translated_images/id/custom-vision-object-detector-publish-button.34ee379fc650ccb9.webp)

1. Dalam dialog *Publish Model* , atur *Prediction resource* ke `stock-detector-prediction` sumber daya yang Anda buat pada pelajaran sebelumnya. Biarkan namanya tetap `Iteration2`, lalu pilih tombol **Publish** .

1. Setelah diterbitkan, pilih tombol **Prediction URL** . Tindakan ini akan menampilkan detail API prediksi yang Anda perlukan untuk memanggil model dari perangkat IoT. Bagian bawah diberi label *Jika Anda memiliki file gambar*, dan inilah detail yang Anda perlukan. Salin URL yang ditampilkan, yang bentuknya kurang lebih seperti berikut:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/detect/iterations/Iteration2/image
    ```

    Bagian `<location>` akan berisi lokasi yang Anda gunakan saat membuat sumber daya Custom Vision, sedangkan `<id>` akan berupa ID panjang yang terdiri dari huruf dan angka.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/id/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Saat iterasi baru diterbitkan, iterasi tersebut akan memiliki nama yang berbeda. Menurut Anda, bagaimana cara mengubah iterasi yang digunakan perangkat IoT?

### Tugas - memanggil detektor objek dari perangkat IoT

Ikuti panduan yang sesuai di bawah ini untuk menggunakan detektor objek dari perangkat IoT Anda:

* [Arduino - Wio Terminal](wio-terminal-object-detector.md)
* [Komputer papan tunggal - Raspberry Pi/Perangkat virtual](single-board-computer-object-detector.md)

## Kotak pembatas

Saat menggunakan detektor objek, Anda tidak hanya mendapatkan objek yang terdeteksi beserta tag dan probabilitasnya, tetapi juga kotak pembatas objek tersebut. Kotak ini menunjukkan lokasi objek yang terdeteksi oleh detektor objek dengan probabilitas yang diberikan.

> 💁 Kotak pembatas adalah kotak yang menentukan area yang mencakup objek yang terdeteksi, yaitu batas-batas objek tersebut.

Hasil prediksi di tab **Predictions** di Custom Vision menampilkan kotak pembatas yang digambar pada gambar yang dikirim untuk diprediksi.

![4 kaleng pasta tomat di rak dengan prediksi untuk 4 deteksi sebesar 35,8%, 33,5%, 25,7%, dan 16,6%](../../../../../translated_images/id/custom-vision-stock-prediction.942266ab1bcca341.webp)

Pada gambar di atas, 4 kaleng pasta tomat terdeteksi. Dalam hasilnya, sebuah persegi merah ditampilkan di atas setiap objek yang terdeteksi pada gambar untuk menunjukkan kotak pembatasnya.

✅ Buka prediksi di Custom Vision dan periksa kotak pembatasnya.

Kotak pembatas ditentukan dengan 4 nilai: atas, kiri, tinggi, dan lebar. Nilai-nilai ini menggunakan skala 0–1 untuk menyatakan posisi sebagai persentase dari ukuran gambar. Titik asal (posisi 0,0) berada di kiri atas gambar. Jadi, nilai atas adalah jarak dari bagian atas, dan posisi bawah kotak pembatas adalah nilai atas ditambah tinggi.

![Kotak pembatas di sekitar kaleng pasta tomat](../../../../../translated_images/id/bounding-box.1420a7ea0d3d15f7.webp)

Gambar di atas memiliki lebar 600 piksel dan tinggi 800 piksel. Kotak pembatas dimulai pada jarak 320 piksel dari atas, sehingga koordinat atasnya adalah 0,4 (800 x 0,4 = 320). Dari kiri, kotak pembatas dimulai pada jarak 240 piksel, sehingga koordinat kirinya adalah 0,4 (600 x 0,4 = 240). Tinggi kotak pembatas adalah 240 piksel, sehingga nilai tingginya adalah 0,3 (800 x 0,3 = 240). Lebar kotak pembatas adalah 120 piksel, sehingga nilai lebarnya adalah 0,2 (600 x 0,2 = 120).

| Koordinat | Nilai |
| ---------- | ----: |
| Atas        | 0.4   |
| Kiri       | 0.4   |
| Tinggi     | 0.3   |
| Lebar      | 0.2   |

Dengan menggunakan nilai persentase dari 0–1, berapa pun ukuran gambar setelah diubah skalanya, kotak pembatas akan selalu dimulai pada posisi 0,4 dari kiri dan atas, dengan tinggi sebesar 0,3 dan lebar sebesar 0,2 dari gambar.

Anda dapat menggunakan kotak pembatas bersama probabilitas untuk mengevaluasi keakuratan deteksi. Misalnya, detektor objek dapat mendeteksi beberapa objek yang saling bertumpang tindih, seperti mendeteksi satu kaleng di dalam kaleng lain. Kode Anda dapat memeriksa kotak pembatas, memahami bahwa hal ini mustahil, lalu mengabaikan objek yang sangat bertumpang tindih dengan objek lain.

![Dua kotak pembatas yang saling bertumpang tindih pada kaleng pasta tomat](../../../../../translated_images/id/overlap-object-detection.d431e03cae75072a.webp)

Pada contoh di atas, satu kotak pembatas menunjukkan prediksi kaleng pasta tomat dengan probabilitas 78,3%. Kotak pembatas kedua sedikit lebih kecil dan berada di dalam kotak pertama, dengan probabilitas 64,3%. Kode Anda dapat memeriksa kotak pembatas, melihat bahwa keduanya sepenuhnya bertumpang tindih, lalu mengabaikan probabilitas yang lebih rendah karena tidak mungkin satu kaleng berada di dalam kaleng lainnya.

✅ Dapatkah Anda memikirkan situasi ketika suatu objek memang dapat terdeteksi berada di dalam objek lain?

## Melatih ulang model

Seperti halnya pengklasifikasi gambar, Anda dapat melatih ulang model menggunakan data yang diambil oleh perangkat IoT. Penggunaan data dunia nyata ini akan memastikan model Anda berfungsi dengan baik saat digunakan dari perangkat IoT.

Berbeda dengan pengklasifikasi gambar, Anda tidak bisa hanya memberi tag pada gambar. Sebaliknya, Anda perlu memeriksa setiap kotak pembatas yang dideteksi oleh model. Jika kotak berada di sekitar objek yang salah, kotak itu perlu dihapus. Jika lokasinya salah, kotak itu perlu disesuaikan.

### Tugas - melatih ulang model

1. Pastikan Anda telah mengambil berbagai macam gambar menggunakan perangkat IoT.

1. Dari tab **Predictions** , pilih gambar. Anda akan melihat kotak merah yang menunjukkan kotak pembatas objek yang terdeteksi.

1. Periksa setiap kotak pembatas. Pilih kotak terlebih dahulu untuk melihat tag dalam jendela pop-up. Gunakan gagang di sudut kotak pembatas untuk menyesuaikan ukurannya jika perlu. Jika tag salah, hapus menggunakan tombol **X** dan tambahkan tag yang benar. Jika kotak pembatas tidak mencakup objek, hapus kotak tersebut dengan tombol tempat sampah.

1. Setelah selesai, tutup editor dan gambar akan berpindah dari tab **Predictions** ke tab **Training Images** . Ulangi proses ini untuk semua prediksi.

1. Gunakan tombol **Train** untuk melatih ulang model. Setelah model selesai dilatih, terbitkan iterasi tersebut dan perbarui perangkat IoT agar menggunakan URL iterasi baru.

1. Terapkan ulang kode Anda dan uji perangkat IoT.

## Menghitung stok

Dengan menggabungkan jumlah objek yang terdeteksi dan kotak pembatas, Anda dapat menghitung stok di rak.

### Tugas - menghitung stok

Ikuti panduan yang sesuai di bawah ini untuk menghitung stok menggunakan hasil detektor objek dari perangkat IoT Anda:

* [Arduino - Wio Terminal](wio-terminal-count-stock.md)
* [Komputer papan tunggal - Raspberry Pi/Perangkat virtual](single-board-computer-count-stock.md)

---

## 🚀 Tantangan

Dapatkah Anda mendeteksi stok yang salah? Latih model Anda dengan beberapa objek, lalu perbarui aplikasi agar memberi tahu Anda jika stok yang salah terdeteksi.

Anda bahkan dapat melangkah lebih jauh dengan mendeteksi stok yang diletakkan berdampingan di rak yang sama, lalu melihat apakah ada barang yang diletakkan di tempat yang salah dengan menentukan batas pada kotak pembatas.

## Kuis setelah pelajaran

[Kuis setelah pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/40)

## Tinjauan & Belajar Mandiri

* Pelajari lebih lanjut cara merancang sistem deteksi stok menyeluruh melalui [panduan pola Deteksi Stok Habis di Edge pada Microsoft Docs](https://docs.microsoft.com/hybrid/app-solutions/pattern-out-of-stock-at-edge?WT.mc_id=academic-17441-jabenn)
* Pelajari cara lain untuk membangun solusi ritel menyeluruh yang menggabungkan berbagai layanan IoT dan cloud dengan menonton [Di Balik Layar Solusi Ritel - Praktik Langsung! video di YouTube](https://www.youtube.com/watch?v=m3Pc300x2Mw).

## Tugas

[Gunakan detektor objek Anda di edge](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->