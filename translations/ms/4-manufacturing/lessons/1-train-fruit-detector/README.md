# Latih pengesan kualiti buah

![Gambaran keseluruhan pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/ms/lesson-15.843d21afdc6fb2bb.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik imej untuk melihat versi yang lebih besar.

Video ini memberikan gambaran keseluruhan tentang perkhidmatan Azure Custom Vision, iaitu perkhidmatan yang akan dibincangkan dalam pelajaran ini.

[![Custom Vision – Pembelajaran Mesin Dipermudah | Rancangan Xamarin](https://img.youtube.com/vi/TETcDLJlWR4/0.jpg)](https://www.youtube.com/watch?v=TETcDLJlWR4)

> 🎥 Klik imej di atas untuk menonton video

## Kuiz sebelum kuliah

[Kuiz sebelum kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/29)

## Pengenalan

Peningkatan terkini dalam Kecerdasan Buatan (AI) dan Pembelajaran Mesin (ML) menawarkan pelbagai keupayaan kepada pembangun masa kini. Model ML boleh dilatih untuk mengenali pelbagai benda dalam imej, termasuk buah yang belum masak. Keupayaan ini boleh digunakan dalam peranti IoT untuk membantu mengasingkan hasil tanaman sama ada semasa penuaian atau ketika pemprosesan di kilang atau gudang.

Dalam pelajaran ini, anda akan mempelajari pengelasan imej — menggunakan model ML untuk membezakan imej pelbagai benda. Anda akan belajar melatih pengelas imej untuk membezakan buah yang elok daripada buah yang tidak elok, sama ada terlalu muda atau terlalu masak, lebam atau busuk.

Dalam pelajaran ini, kita akan membincangkan:

* [Menggunakan AI dan ML untuk mengasingkan makanan](#using-ai-and-ml-to-sort-food)
* [Pengelasan imej melalui Pembelajaran Mesin](#image-classification-via-machine-learning)
* [Melatih pengelas imej](#train-an-image-classifier)
* [Menguji pengelas imej anda](#test-your-image-classifier)
* [Melatih semula pengelas imej anda](#retrain-your-image-classifier)

## Menggunakan AI dan ML untuk mengasingkan makanan

Membekalkan makanan kepada penduduk dunia memang sukar, terutamanya pada harga yang mampu dibeli oleh semua orang. Salah satu kos terbesar ialah tenaga kerja, jadi petani semakin beralih kepada automasi dan alat seperti IoT untuk mengurangkan kos buruh. Penuaian secara manual memerlukan banyak tenaga kerja (dan sering kali merupakan kerja yang sangat memenatkan), lalu digantikan dengan mesin, khususnya di negara yang lebih kaya. Walaupun penggunaan mesin untuk menuai dapat menjimatkan kos, terdapat kekurangannya — keupayaan untuk mengasingkan makanan semasa penuaian.

Tidak semua tanaman masak secara seragam. Contohnya, masih mungkin terdapat buah tomato yang hijau pada pokok anggur ketika kebanyakannya sudah sedia untuk dituai. Walaupun menuai buah-buahan ini terlalu awal merupakan satu pembaziran, lebih murah dan mudah bagi petani untuk menuai semuanya menggunakan mesin, kemudian membuang hasil yang belum masak.

✅ Lihat pelbagai buah-buahan atau sayur-sayuran, sama ada yang ditanam berhampiran anda di ladang atau di kebun, mahupun yang dijual di kedai. Adakah semuanya sama tahap kematangannya, atau adakah anda nampak perbezaan?

Kemunculan penuaian automatik memindahkan proses pengasingan hasil tanaman dari tempat penuaian ke kilang. Makanan bergerak di atas tali sawat yang panjang dan pasukan pekerja memeriksa hasil tanaman, lalu mengasingkan apa-apa yang tidak memenuhi standard kualiti yang ditetapkan. Mesin menjadikan penuaian lebih murah, tetapi pengasingan makanan secara manual masih melibatkan kos.

![Jika tomato merah dikesan, ia akan meneruskan perjalanannya tanpa gangguan. Jika tomato hijau dikesan, ia akan ditolak ke dalam tong sisa oleh tuil](../../../../../translated_images/ms/optical-tomato-sorting.61aa134bdda4e5b1.webp)

Perkembangan seterusnya ialah penggunaan mesin untuk mengasingkan hasil tanaman, sama ada dipasang pada mesin penuai atau di kilang pemprosesan. Generasi pertama mesin ini menggunakan penderia optik untuk mengesan warna, lalu mengawal penggerak untuk menolak tomato hijau ke dalam tong sisa menggunakan tuil atau hembusan udara, manakala tomato merah dibiarkan bergerak di rangkaian tali sawat.

Dalam video ini, ketika tomato jatuh dari satu tali sawat ke tali sawat yang lain, tomato hijau dikesan lalu ditolak ke dalam tong menggunakan tuil.

✅ Apakah keadaan yang diperlukan di kilang atau di ladang supaya penderia optik ini berfungsi dengan betul?

Perkembangan terkini mesin pengasingan ini memanfaatkan AI dan ML dengan menggunakan model yang dilatih untuk membezakan hasil tanaman yang elok daripada yang tidak elok, bukan hanya berdasarkan perbezaan warna yang ketara seperti tomato hijau berbanding tomato merah, tetapi juga perbezaan rupa yang lebih halus yang mungkin menunjukkan penyakit atau lebam.

## Pengelasan imej melalui Pembelajaran Mesin

Pengaturcaraan tradisional melibatkan penggunaan algoritma pada data untuk mendapatkan output. Contohnya, dalam projek yang lalu, anda menggunakan koordinat GPS dan geofence, melaksanakan algoritma yang disediakan oleh Azure Maps, lalu mendapat keputusan sama ada titik itu berada di dalam atau di luar geofence. Anda memasukkan lebih banyak data, dan anda akan mendapat lebih banyak output.

![Pembangunan tradisional menggunakan input dan algoritma untuk menghasilkan output. Pembelajaran mesin menggunakan data input dan output untuk melatih model, dan model ini boleh menerima data input baharu untuk menghasilkan output baharu](../../../../../translated_images/ms/traditional-vs-ml.5c20c169621fa539.webp)

Pembelajaran mesin membalikkan proses ini — anda bermula dengan data dan output yang diketahui, kemudian algoritma pembelajaran mesin belajar daripada data tersebut. Anda kemudiannya boleh menggunakan algoritma terlatih itu, yang dipanggil *model pembelajaran mesin* atau *model*, dan memasukkan data baharu untuk mendapatkan output baharu.

> 🎓 Proses algoritma pembelajaran mesin mempelajari data dipanggil *latihan*. Input dan output yang diketahui dipanggil *data latihan*.

Contohnya, anda boleh memberikan berjuta-juta gambar pisang muda sebagai data input latihan kepada model, dengan output latihan ditetapkan sebagai `unripe`, dan berjuta-juta gambar pisang masak sebagai data latihan dengan output ditetapkan sebagai `ripe`. Algoritma ML kemudiannya akan mencipta model berdasarkan data ini. Anda kemudian memberikan gambar pisang baharu kepada model ini, lalu model itu akan meramalkan sama ada pisang dalam gambar tersebut sudah masak atau belum.

> 🎓 Hasil model ML dipanggil *ramalan*

![Dua biji pisang: sebiji masak dengan ramalan 99.7% masak dan 0.3% belum masak, serta sebiji belum masak dengan ramalan 1.4% masak dan 98.6% belum masak](../../../../../translated_images/ms/bananas-ripe-vs-unripe-predictions.8d0e2034014aa50e.webp)

Model ML tidak memberikan jawapan binari; sebaliknya, model memberikan kebarangkalian. Contohnya, model mungkin diberikan gambar pisang dan meramalkan `ripe` dengan kebarangkalian 99.7% dan `unripe` dengan kebarangkalian 0.3%. Kod anda kemudian akan memilih ramalan yang paling tinggi kebarangkaliannya lalu menentukan bahawa pisang itu sudah masak.

Model ML yang digunakan untuk mengesan imej seperti ini dipanggil *pengelas imej* — model diberikan imej berlabel, kemudian mengelaskan imej baharu berdasarkan label tersebut.

> 💁 Ini ialah penerangan yang terlalu ringkas, dan terdapat banyak cara lain untuk melatih model yang tidak semestinya memerlukan output berlabel, seperti pembelajaran tanpa penyeliaan. Jika anda ingin mengetahui lebih lanjut tentang ML, lihat [ML untuk pemula, kurikulum 24 pelajaran tentang Pembelajaran Mesin](https://aka.ms/ML-beginners).

## Melatih pengelas imej

Untuk melatih pengelas imej dengan jayanya, anda memerlukan berjuta-juta imej. Namun, setelah anda mempunyai pengelas imej yang dilatih menggunakan berjuta-juta atau berbilion-bilion imej pelbagai jenis, anda boleh menggunakannya semula dan melatihnya semula menggunakan sebilangan kecil imej untuk mendapatkan hasil yang hebat melalui proses yang dipanggil *pembelajaran pindahan*.

> 🎓 Pembelajaran pindahan ialah proses memindahkan pembelajaran daripada model ML sedia ada kepada model baharu berdasarkan data baharu.

Setelah pengelas imej dilatih menggunakan pelbagai jenis imej, bahagian dalamannya sangat baik dalam mengenali bentuk, warna dan corak. Pembelajaran pindahan membolehkan model menggunakan apa yang telah dipelajarinya untuk mengenali bahagian imej bagi mengenali imej baharu.

![Setelah anda boleh mengenali bentuk, bentuk-bentuk itu boleh disusun dalam konfigurasi yang berbeza untuk membentuk bot atau kucing](../../../../../translated_images/ms/shapes-to-images.1a309f0ea88dd66f.webp)

Anda boleh menganggapnya seperti buku bentuk untuk kanak-kanak. Setelah mengenali separuh bulatan, segi empat tepat dan segi tiga, anda boleh mengenali perahu layar atau kucing bergantung pada susunan bentuk-bentuk tersebut. Pengelas imej boleh mengenali bentuk-bentuk itu, manakala pembelajaran pindahan mengajarnya gabungan bentuk yang membentuk bot atau kucing — atau pisang masak.

Terdapat pelbagai alat yang boleh membantu anda melakukan perkara ini, termasuk perkhidmatan berasaskan awan yang boleh membantu anda melatih model, kemudian menggunakannya melalui API web.

> 💁 Melatih model ini memerlukan kuasa pengkomputeran yang tinggi, biasanya melalui Unit Pemprosesan Grafik atau GPU. Perkakasan khusus yang menjadikan permainan pada Xbox anda kelihatan hebat juga boleh digunakan untuk melatih model pembelajaran mesin. Dengan menggunakan awan, anda boleh menyewa masa pada komputer berkuasa yang mempunyai GPU untuk melatih model ini, lalu memperoleh kuasa pengkomputeran yang diperlukan hanya selama tempoh yang anda perlukan.

## Custom Vision

Custom Vision ialah alat berasaskan awan untuk melatih pengelas imej. Alat ini membolehkan anda melatih pengelas menggunakan sebilangan kecil imej sahaja. Anda boleh memuat naik imej melalui portal web, API web atau SDK, dan memberikan setiap imej *tag* yang menunjukkan pengelasan imej tersebut. Anda kemudian melatih model dan mengujinya untuk melihat prestasinya. Setelah berpuas hati dengan model itu, anda boleh menerbitkan versinya supaya boleh diakses melalui API web atau SDK.

![Logo Azure Custom Vision](../../../../../translated_images/ms/custom-vision-logo.d3d4e7c8a87ec9da.webp)

> 💁 Anda boleh melatih model Custom Vision dengan hanya 5 imej bagi setiap pengelasan, tetapi lebih banyak imej adalah lebih baik. Hasil yang lebih baik boleh diperoleh dengan sekurang-kurangnya 30 imej.

Custom Vision ialah sebahagian daripada rangkaian alat AI daripada Microsoft yang dipanggil Cognitive Services. Alat AI ini boleh digunakan tanpa latihan atau dengan sedikit latihan sahaja. Alat ini merangkumi pengecaman dan penterjemahan pertuturan, pemahaman bahasa serta analisis imej. Perkhidmatan ini tersedia pada peringkat percuma di Azure.

> 💁 Peringkat percuma sudah lebih daripada mencukupi untuk mencipta model, melatihnya dan menggunakannya untuk kerja pembangunan. Anda boleh membaca tentang had peringkat percuma di [halaman Had dan kuota Custom Vision dalam dokumentasi Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/limits-and-quotas?WT.mc_id=academic-17441-jabenn).

### Tugasan - cipta sumber perkhidmatan kognitif

Untuk menggunakan Custom Vision, anda perlu mencipta dua sumber perkhidmatan kognitif di Azure menggunakan Azure CLI terlebih dahulu, satu untuk latihan Custom Vision dan satu lagi untuk ramalan Custom Vision.

1. Cipta Kumpulan Sumber untuk projek ini yang dipanggil `fruit-quality-detector`

1. Gunakan arahan berikut untuk mencipta sumber latihan Custom Vision percuma:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-training \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Training \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Gantikan `<location>` dengan lokasi yang anda gunakan semasa mencipta Kumpulan Sumber.

    This will create a Custom Vision training resource in your Resource Group. It will be called `fruit-quality-detector-training` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

> 💁 Gunakan `S0` SKU jika anda sudah mempunyai akaun percuma yang menggunakan mana-mana perkhidmatan Cognitive Services.

1. Gunakan arahan berikut untuk mencipta sumber ramalan Custom Vision percuma:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-prediction \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Prediction \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Gantikan `<location>` dengan lokasi yang anda gunakan semasa mencipta Kumpulan Sumber.

    This will create a Custom Vision prediction resource in your Resource Group. It will be called `fruit-quality-detector-prediction` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

### Tugasan - cipta projek pengelas imej

1. Buka portal Custom Vision di [CustomVision.ai](https://customvision.ai), kemudian log masuk dengan akaun Microsoft yang anda gunakan untuk akaun Azure.

1. Ikuti bahagian [mencipta projek baharu dalam panduan ringkas membina pengelas pada dokumentasi Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#create-a-new-project) untuk mencipta projek Custom Vision baharu. Antara muka pengguna mungkin berubah, dan dokumentasi ini sentiasa menjadi rujukan yang paling terkini.

    Namakan projek anda `fruit-quality-detector`.

    Semasa mencipta projek, pastikan anda menggunakan sumber `fruit-quality-detector-training` yang anda cipta tadi. Pilih jenis projek *Pengelasan* , jenis pengelasan *Berbilang kelas* dan domain *Makanan* .

    ![Tetapan projek Custom Vision dengan nama fruit-quality-detector, tanpa perihalan, sumber fruit-quality-detector-training, jenis projek pengelasan, jenis pengelasan berbilang kelas dan domain makanan](../../../../../translated_images/ms/custom-vision-create-project.cf46325b92d8b131.webp)

✅ Luangkan sedikit masa untuk meneroka antara muka pengguna Custom Vision bagi pengelas imej anda.

### Tugasan - latih projek pengelas imej anda

Untuk melatih pengelas imej, anda memerlukan beberapa gambar buah yang berkualiti baik dan buruk untuk dilabelkan sebagai baik dan buruk, seperti pisang yang masak dan terlalu masak.

> 💁 Pengelas ini boleh mengelaskan imej apa-apa sahaja. Jadi, jika anda tiada buah-buahan dengan tahap kualiti yang berbeza, anda boleh menggunakan dua jenis buah yang berlainan, atau kucing dan anjing!

Sebaik-baiknya, setiap gambar hanya menunjukkan buah tersebut, dengan latar belakang yang seragam atau pelbagai jenis latar belakang. Pastikan tiada apa-apa dalam latar belakang yang khusus untuk buah masak berbanding buah belum masak.

> 💁 Penting untuk tidak menggunakan latar belakang atau objek tertentu yang tidak berkaitan dengan benda yang dikelaskan bagi setiap tag. Jika tidak, pengelas mungkin hanya mengelaskan berdasarkan latar belakang. Terdapat satu pengelas kanser kulit yang dilatih menggunakan tahi lalat biasa dan kanser, dan semua tahi lalat kanser dalam gambar mempunyai pembaris di sebelahnya untuk mengukur saiz. Rupa-rupanya pengelas itu hampir 100% tepat mengenal pasti pembaris dalam gambar, bukannya tahi lalat kanser.

Pengelas imej berfungsi pada resolusi yang sangat rendah. Contohnya, Custom Vision boleh menerima imej latihan dan ramalan sehingga 10240x10240, tetapi melatih dan menjalankan model pada imej bersaiz 227x227. Imej yang lebih besar dikecilkan kepada saiz ini, jadi pastikan objek yang anda kelaskan memenuhi sebahagian besar imej; jika tidak, objek itu mungkin terlalu kecil dalam imej yang lebih kecil yang digunakan oleh pengelas.

1. Kumpulkan gambar untuk pengelas anda. Anda memerlukan sekurang-kurangnya 5 gambar bagi setiap label untuk melatih pengelas, tetapi lebih banyak gambar adalah lebih baik. Anda juga memerlukan beberapa imej tambahan untuk menguji pengelas. Semua imej ini hendaklah gambar yang berbeza bagi objek yang sama. Contohnya:

    * Dengan menggunakan 2 biji pisang masak, ambil beberapa gambar setiap satunya dari beberapa sudut berbeza, sekurang-kurangnya 7 gambar (5 untuk latihan, 2 untuk ujian), tetapi sebaik-baiknya lebih banyak.

        ![Gambar 2 biji pisang yang berbeza](../../../../../translated_images/ms/banana-training-images.530eb203346d73bc.webp)

    * Ulangi proses yang sama menggunakan 2 biji pisang yang belum masak

    Anda hendaklah mempunyai sekurang-kurangnya 10 imej latihan, dengan sekurang-kurangnya 5 imej pisang masak dan 5 imej pisang belum masak, serta 4 imej ujian, iaitu 2 pisang masak dan 2 pisang belum masak. Imej anda hendaklah berformat png atau jpeg dan bersaiz kurang daripada 6MB. Jika anda menciptanya menggunakan iPhone, contohnya, imej tersebut mungkin beresolusi tinggi dan berformat HEIC, jadi imej itu perlu ditukar formatnya dan mungkin dikecilkan. Lebih banyak imej adalah lebih baik, dan bilangan imej pisang masak dan belum masak hendaklah lebih kurang sama.

    Jika anda tidak mempunyai buah yang masak dan belum masak, anda boleh menggunakan buah yang berbeza atau mana-mana dua objek yang tersedia. Anda juga boleh mendapatkan beberapa imej contoh dalam [folder imej](../../../../../4-manufacturing/lessons/1-train-fruit-detector/images) pisang masak dan belum masak yang boleh anda gunakan.

1. Ikuti [bahagian muat naik dan penandaan imej dalam panduan mula pantas membina pengelas di dokumentasi Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) untuk memuat naik imej latihan anda. Tandakan buah yang masak sebagai `ripe`, dan buah yang belum masak sebagai `unripe`.

    ![Dialog muat naik yang menunjukkan muat naik gambar pisang masak dan belum masak](../../../../../translated_images/ms/image-upload-bananas.0751639f3815e0ec.webp)

1. Ikuti [bahagian melatih pengelas dalam panduan mula pantas membina pengelas di dokumentasi Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#train-the-classifier) untuk melatih pengelas imej menggunakan imej yang telah anda muat naik.

    Anda akan diberi pilihan jenis latihan. Pilih **Latihan Pantas**.

Pengelas kemudiannya akan dilatih. Latihan akan mengambil masa beberapa minit untuk selesai.

> 🍌 Jika anda memutuskan untuk memakan buah anda semasa pengelas sedang dilatih, pastikan anda mempunyai imej yang mencukupi untuk ujian terlebih dahulu!

## Uji pengelas imej anda

Setelah pengelas anda dilatih, anda boleh mengujinya dengan memberikan imej baharu untuk dikelaskan.

### Tugas - uji pengelas imej anda

1. Ikuti [dokumentasi menguji model anda di dokumentasi Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#test-your-model) untuk menguji pengelas imej anda. Gunakan imej ujian yang anda cipta sebelum ini, bukan imej yang digunakan untuk latihan.

    ![Pisang yang belum masak diramalkan sebagai belum masak dengan kebarangkalian 98.9%, dan masak dengan kebarangkalian 1.1%](../../../../../translated_images/ms/banana-unripe-quick-test-prediction.dae9b5e1c4ef7c64.webp)

1. Cuba semua imej ujian yang boleh anda akses dan perhatikan kebarangkaliannya.

## Latih semula pengelas imej anda

Apabila anda menguji pengelas, hasilnya mungkin tidak seperti yang dijangkakan. Pengelas imej menggunakan pembelajaran mesin untuk membuat ramalan tentang kandungan imej, berdasarkan kebarangkalian bahawa ciri tertentu dalam imej bermaksud imej itu sepadan dengan label tertentu. Pengelas tidak memahami kandungan imej itu - ia tidak tahu apa itu pisang atau memahami perkara yang menjadikan pisang itu pisang dan bukannya bot. Anda boleh menambah baik pengelas dengan melatihnya semula menggunakan imej yang dikelaskannya dengan salah.

Setiap kali anda membuat ramalan menggunakan pilihan ujian pantas, imej dan hasilnya akan disimpan. Anda boleh menggunakan imej ini untuk melatih semula model anda.

### Tugas - latih semula pengelas imej anda

1. Ikuti [dokumentasi menggunakan imej yang diramalkan untuk latihan di dokumentasi Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#use-the-predicted-image-for-training) untuk melatih semula model anda, dengan menggunakan tag yang betul bagi setiap imej.

1. Setelah model anda dilatih semula, uji model itu menggunakan imej baharu.

---

## 🚀 Cabaran

Pada pendapat anda, apakah yang akan berlaku jika anda menggunakan gambar strawberi dengan model yang dilatih menggunakan pisang, atau gambar pisang kembung, atau seseorang yang memakai kostum pisang, ataupun watak kartun kuning seperti watak daripada The Simpsons?

Cubalah dan lihat hasil ramalannya. Anda boleh mencari imej untuk dicuba menggunakan [Carian Imej Bing](https://www.bing.com/images/trending).

## Kuiz selepas kuliah

[Kuiz selepas kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/30)

## Ulang Kaji & Pembelajaran Kendiri

* Semasa anda melatih pengelas, anda akan melihat nilai bagi *Kepersisan*, *Ketercapaian*, dan *AP* yang menilai model yang telah dicipta. Ketahui lebih lanjut tentang nilai ini melalui [bahagian menilai pengelas dalam panduan mula pantas membina pengelas di dokumentasi Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#evaluate-the-classifier)
* Ketahui lebih lanjut tentang cara menambah baik pengelas anda melalui [cara menambah baik model Custom Vision anda di dokumentasi Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-improving-your-classifier?WT.mc_id=academic-17441-jabenn)

## Tugasan

[Latih pengelas anda untuk pelbagai jenis buah-buahan dan sayur-sayuran](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->