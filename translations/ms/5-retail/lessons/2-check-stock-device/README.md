# Semak stok daripada peranti IoT

![Gambaran keseluruhan pelajaran ini dalam bentuk nota sketsa](../../../../../translated_images/ms/lesson-20.0211df9551a8abb3.webp)

> Nota sketsa oleh [Nitya Narasimhan](https://github.com/nitya). Klik imej untuk melihat versi yang lebih besar.

## Kuiz sebelum kuliah

[Kuiz sebelum kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/39)

## Pengenalan

Dalam pelajaran sebelumnya, anda telah mempelajari pelbagai kegunaan pengesanan objek dalam peruncitan. Anda juga telah mempelajari cara melatih pengesan objek untuk mengenal pasti stok. Dalam pelajaran ini, anda akan mempelajari cara menggunakan pengesan objek daripada peranti IoT anda untuk mengira stok.

Dalam pelajaran ini, kita akan membincangkan:

* [Pengiraan stok](#stock-counting)
* [Panggil pengesan objek anda daripada peranti IoT](#call-your-object-detector-from-your-iot-device)
* [Kotak pembatas](#bounding-boxes)
* [Latih semula model](#retrain-the-model)
* [Kira stok](#count-stock)

> 🗑 Ini ialah pelajaran terakhir dalam projek ini. Jadi, selepas menyelesaikan pelajaran dan tugasan, jangan lupa untuk membersihkan perkhidmatan awan anda. Anda memerlukan perkhidmatan ini untuk menyelesaikan tugasan, jadi pastikan anda menyelesaikannya terlebih dahulu.
>
> Rujuk [panduan membersihkan projek anda](../../../clean-up.md) jika perlu untuk mendapatkan arahan tentang cara melakukannya.

## Pengiraan stok

Pengesan objek boleh digunakan untuk memeriksa stok, sama ada dengan mengira stok atau memastikan stok berada di tempat yang sepatutnya. Peranti IoT dengan kamera boleh digunakan di seluruh kedai untuk memantau stok, bermula dengan kawasan tumpuan yang penting untuk mengisi semula barang, seperti kawasan yang menyimpan sejumlah kecil barang bernilai tinggi.

Sebagai contoh, jika kamera menghala ke satu set rak yang boleh memuatkan 8 tin pes tomato, tetapi pengesan objek hanya mengesan 7 tin, bermakna satu tin tiada dan stok perlu diisi semula.

![7 tin pes tomato di atas rak, 4 di baris atas, 3 di atas](../../../../../translated_images/ms/stock-7-cans-tomato-paste.f86059cc573d7bec.webp)

Dalam imej di atas, pengesan objek telah mengesan 7 tin pes tomato di atas rak yang boleh memuatkan 8 tin. Peranti IoT bukan sahaja boleh menghantar pemberitahuan bahawa stok perlu diisi semula, malah boleh menunjukkan lokasi barang yang tiada. Maklumat ini penting jika anda menggunakan robot untuk mengisi semula rak.

> 💁 Bergantung pada kedai dan populariti barang tersebut, stok mungkin tidak akan diisi semula jika hanya 1 tin yang tiada. Anda perlu membina algoritma yang menentukan masa untuk mengisi semula stok berdasarkan hasil keluaran anda, pelanggan dan kriteria lain.

✅ Dalam senario lain yang manakah anda boleh menggabungkan pengesanan objek dengan robot?

Ada kalanya stok yang salah berada di rak. Hal ini mungkin disebabkan kesilapan manusia semasa mengisi semula stok, atau pelanggan yang berubah fikiran tentang pembelian lalu meletakkan barang di ruang kosong yang pertama ditemuinya. Jika barang itu tidak mudah rosak seperti makanan dalam tin, keadaan ini hanya menyusahkan. Namun, jika barang itu mudah rosak seperti makanan sejuk beku atau dingin, barang itu mungkin tidak lagi boleh dijual kerana tempoh barang tersebut berada di luar peti sejuk beku mungkin tidak dapat diketahui.

Pengesanan objek boleh digunakan untuk mengesan barang yang tidak dijangka dan sekali lagi memberikan amaran kepada manusia atau robot supaya mengembalikan barang itu sebaik sahaja dikesan.

![Satu tin jagung muda tersalah letak di rak pes tomato](../../../../../translated_images/ms/stock-rogue-corn.be1f3ada8c457854.webp)

Dalam imej di atas, satu tin jagung muda telah diletakkan di rak bersebelahan pes tomato. Pengesan objek telah mengesannya, membolehkan peranti IoT memaklumkan manusia atau robot untuk mengembalikan tin itu ke lokasi yang betul.

## Panggil pengesan objek anda daripada peranti IoT

Pengesan objek yang anda latih dalam pelajaran sebelumnya boleh dipanggil daripada peranti IoT anda.

### Tugas - terbitkan satu lelaran pengesan objek anda

Lelaran diterbitkan melalui portal Custom Vision.

1. Buka portal Custom Vision di [CustomVision.ai](https://customvision.ai) dan log masuk jika portal itu belum dibuka. Kemudian buka `stock-detector` projek anda.

1. Pilih tab **Prestasi** daripada pilihan di bahagian atas

1. Pilih lelaran terkini daripada senarai *Lelaran* di sisi

1. Pilih butang **Terbitkan** untuk lelaran tersebut

    ![Butang terbitkan](../../../../../translated_images/ms/custom-vision-object-detector-publish-button.34ee379fc650ccb9.webp)

1. Dalam dialog *Terbitkan Model* tetapkan *Sumber ramalan* kepada `stock-detector-prediction` sumber yang anda cipta dalam pelajaran sebelumnya. Biarkan nama seperti sedia ada `Iteration2`, kemudian pilih butang **Terbitkan** .

1. Selepas diterbitkan, pilih butang **URL Ramalan** . Butang ini akan memaparkan butiran API ramalan yang anda perlukan untuk memanggil model daripada peranti IoT anda. Bahagian bawah berlabel *Jika anda mempunyai fail imej*, dan inilah butiran yang anda perlukan. Salin URL yang dipaparkan; URL itu lebih kurang seperti:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/detect/iterations/Iteration2/image
    ```

    Dengan `<location>` ialah lokasi yang anda gunakan semasa mencipta sumber Custom Vision anda, manakala `<id>` ialah ID panjang yang terdiri daripada huruf dan nombor.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/ms/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Apabila lelaran baharu diterbitkan, lelaran itu akan mempunyai nama yang berbeza. Pada pendapat anda, bagaimanakah anda boleh menukar lelaran yang digunakan oleh peranti IoT?

### Tugas - panggil pengesan objek anda daripada peranti IoT

Ikuti panduan yang berkaitan di bawah untuk menggunakan pengesan objek daripada peranti IoT anda:

* [Arduino - Wio Terminal](wio-terminal-object-detector.md)
* [Komputer papan tunggal - Raspberry Pi/Peranti maya](single-board-computer-object-detector.md)

## Kotak pembatas

Apabila menggunakan pengesan objek, anda bukan sahaja menerima objek yang dikesan berserta teg dan kebarangkaliannya, malah turut menerima kotak pembatas objek tersebut. Kotak ini menentukan lokasi objek yang dikesan oleh pengesan objek dengan kebarangkalian yang diberikan.

> 💁 Kotak pembatas ialah kotak yang menentukan kawasan yang mengandungi objek yang dikesan, iaitu kotak yang menunjukkan sempadan objek tersebut.

Hasil ramalan dalam tab **Ramalan** dalam Custom Vision memaparkan kotak pembatas pada imej yang dihantar untuk ramalan.

![4 tin pes tomato di atas rak dengan ramalan bagi 4 objek yang dikesan: 35.8%, 33.5%, 25.7% dan 16.6%](../../../../../translated_images/ms/custom-vision-stock-prediction.942266ab1bcca341.webp)

Dalam imej di atas, 4 tin pes tomato telah dikesan. Dalam hasilnya, petak merah dilapiskan pada setiap objek yang dikesan dalam imej untuk menunjukkan kotak pembatasnya.

✅ Buka ramalan dalam Custom Vision dan lihat kotak pembatasnya.

Kotak pembatas ditakrifkan menggunakan 4 nilai - atas, kiri, tinggi dan lebar. Nilai ini menggunakan skala 0-1, yang mewakili kedudukan sebagai peratusan saiz imej. Titik asal (kedudukan 0,0) terletak di penjuru kiri atas imej. Oleh itu, nilai atas ialah jarak dari bahagian atas, dan bahagian bawah kotak pembatas ialah nilai atas ditambah tinggi.

![Kotak pembatas di sekeliling tin pes tomato](../../../../../translated_images/ms/bounding-box.1420a7ea0d3d15f7.webp)

Imej di atas berukuran 600 piksel lebar dan 800 piksel tinggi. Kotak pembatas bermula 320 piksel dari atas, menjadikan koordinat atasnya 0.4 (800 x 0.4 = 320). Dari kiri, kotak pembatas bermula 240 piksel ke kanan, menjadikan koordinat kirinya 0.4 (600 x 0.4 = 240). Ketinggian kotak pembatas ialah 240 piksel, menjadikan nilai tingginya 0.3 (800 x 0.3 = 240). Lebar kotak pembatas ialah 120 piksel, menjadikan nilai lebarnya 0.2 (600 x 0.2 = 120).

| Koordinat | Nilai |
| ---------- | ----: |
| Atas        | 0.4   |
| Kiri       | 0.4   |
| Tinggi     | 0.3   |
| Lebar      | 0.2   |

Penggunaan nilai peratusan dari 0-1 bermakna tidak kira apa pun saiz imej, kotak pembatas bermula pada 0.4 dari tepi dan bahagian atas, serta berukuran 0.3 daripada tinggi dan 0.2 daripada lebar imej.

Anda boleh menggunakan kotak pembatas bersama kebarangkalian untuk menilai ketepatan pengesanan. Sebagai contoh, pengesan objek boleh mengesan beberapa objek yang bertindih, seperti mengesan satu tin di dalam tin yang lain. Kod anda boleh memeriksa kotak pembatas, memahami bahawa keadaan ini mustahil dan mengabaikan mana-mana objek yang bertindih dengan ketara dengan objek lain.

![Dua kotak pembatas bertindih pada tin pes tomato](../../../../../translated_images/ms/overlap-object-detection.d431e03cae75072a.webp)

Dalam contoh di atas, satu kotak pembatas menunjukkan tin pes tomato yang diramalkan dengan kebarangkalian 78.3%. Kotak pembatas kedua sedikit lebih kecil dan berada di dalam kotak pertama dengan kebarangkalian 64.3%. Kod anda boleh memeriksa kotak pembatas, melihat bahawa kotak-kotak itu bertindih sepenuhnya dan mengabaikan kebarangkalian yang lebih rendah kerana satu tin tidak mungkin berada di dalam tin yang lain.

✅ Bolehkah anda fikirkan situasi yang membolehkan satu objek dikesan di dalam objek yang lain?

## Latih semula model

Seperti pengelas imej, anda boleh melatih semula model menggunakan data yang dirakam oleh peranti IoT anda. Penggunaan data dunia sebenar ini akan memastikan model anda berfungsi dengan baik apabila digunakan daripada peranti IoT anda.

Tidak seperti pengelas imej, anda tidak boleh sekadar menandai imej. Sebaliknya, anda perlu menyemak setiap kotak pembatas yang dikesan oleh model. Jika kotak itu mengelilingi objek yang salah, kotak itu perlu dipadamkan. Jika lokasinya salah, kotak itu perlu dilaraskan.

### Tugas - latih semula model

1. Pastikan anda telah merakam pelbagai imej menggunakan peranti IoT anda.

1. Daripada tab **Ramalan** , pilih imej. Anda akan melihat kotak merah yang menunjukkan kotak pembatas objek yang dikesan.

1. Semak setiap kotak pembatas. Pilih kotak itu terlebih dahulu dan tetingkap timbul yang menunjukkan teg akan dipaparkan. Gunakan pemegang di penjuru kotak pembatas untuk melaraskan saiznya jika perlu. Jika teg itu salah, alih keluarkannya menggunakan butang **X** dan tambahkan teg yang betul. Jika kotak pembatas tidak mengandungi objek, padamkannya menggunakan butang tong sampah.

1. Tutup editor setelah selesai dan imej itu akan berpindah daripada tab **Ramalan** ke tab **Imej Latihan** . Ulangi proses ini untuk semua ramalan.

1. Gunakan butang **Latih** untuk melatih semula model anda. Setelah model dilatih, terbitkan lelaran tersebut dan kemas kini peranti IoT anda supaya menggunakan URL lelaran baharu itu.

1. Sebarkan semula kod anda dan uji peranti IoT anda.

## Kira stok

Dengan menggabungkan bilangan objek yang dikesan dengan kotak pembatas, anda boleh mengira stok di atas rak.

### Tugas - kira stok

Ikuti panduan yang berkaitan di bawah untuk mengira stok menggunakan hasil pengesan objek daripada peranti IoT anda:

* [Arduino - Wio Terminal](wio-terminal-count-stock.md)
* [Komputer papan tunggal - Raspberry Pi/Peranti maya](single-board-computer-count-stock.md)

---

## 🚀 Cabaran

Bolehkah anda mengesan stok yang salah? Latih model anda menggunakan berbilang objek, kemudian kemas kini aplikasi anda supaya memberikan amaran jika stok yang salah dikesan.

Anda juga boleh melangkah lebih jauh dengan mengesan stok yang disusun bersebelahan di rak yang sama, dan melihat sama ada sesuatu barang telah diletakkan di tempat yang salah dengan menentukan had pada kotak pembatas.

## Kuiz selepas kuliah

[Kuiz selepas kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/40)

## Ulasan & Pembelajaran Kendiri

* Ketahui lebih lanjut tentang cara mereka bentuk sistem pengesanan stok hujung ke hujung melalui [panduan corak pengesanan kehabisan stok pada peranti tepi di Microsoft Docs](https://docs.microsoft.com/hybrid/app-solutions/pattern-out-of-stock-at-edge?WT.mc_id=academic-17441-jabenn)
* Ketahui cara lain untuk membina penyelesaian peruncitan hujung ke hujung dengan menggabungkan pelbagai perkhidmatan IoT dan awan dengan menonton [Di Sebalik Tabir Penyelesaian Peruncitan - Amali! video di YouTube](https://www.youtube.com/watch?v=m3Pc300x2Mw).

## Tugasan

[Gunakan pengesan objek anda pada peranti tepi](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->