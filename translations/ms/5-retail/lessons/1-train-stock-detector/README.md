# Latih pengesan stok

![Gambaran keseluruhan pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/ms/lesson-19.cf6973cecadf080c.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik imej untuk versi yang lebih besar.

Video ini memberikan gambaran keseluruhan tentang Pengesanan Objek menggunakan perkhidmatan Azure Custom Vision, iaitu perkhidmatan yang akan dibincangkan dalam pelajaran ini.

[![Custom Vision 2 - Pengesanan Objek Dipermudah | The Xamarin Show](https://img.youtube.com/vi/wtTYSyBUpFc/0.jpg)](https://www.youtube.com/watch?v=wtTYSyBUpFc)

> 🎥 Klik imej di atas untuk menonton video

## Kuiz sebelum pelajaran

[Kuiz sebelum pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/37)

## Pengenalan

Dalam projek sebelumnya, anda menggunakan AI untuk melatih pengelas imej — model yang boleh menentukan sama ada imej mengandungi sesuatu, seperti buah yang masak atau belum masak. Satu lagi jenis model AI yang boleh digunakan dengan imej ialah pengesanan objek. Model ini tidak mengelaskan imej berdasarkan tag. Sebaliknya, model ini dilatih untuk mengenali objek dan boleh mencarinya dalam imej; bukan sahaja mengesan kehadiran objek, tetapi juga tempat objek itu berada dalam imej. Dengan cara ini, anda boleh mengira objek dalam imej.

Dalam pelajaran ini, anda akan mempelajari tentang pengesanan objek, termasuk cara ia boleh digunakan dalam peruncitan. Anda juga akan mempelajari cara melatih pengesan objek dalam awan.

Dalam pelajaran ini, kita akan membincangkan:

* [Pengesanan objek](#object-detection)
* [Menggunakan pengesanan objek dalam peruncitan](#use-object-detection-in-retail)
* [Melatih pengesan objek](#train-an-object-detector)
* [Menguji pengesan objek anda](#test-your-object-detector)
* [Melatih semula pengesan objek anda](#retrain-your-object-detector)

## Pengesanan objek

Pengesanan objek melibatkan pengesanan objek dalam imej menggunakan AI. Tidak seperti pengelas imej yang anda latih dalam projek terakhir, pengesanan objek bukan tentang meramalkan tag terbaik untuk keseluruhan imej, tetapi tentang mencari satu atau lebih objek dalam imej.

### Pengesanan objek berbanding pengelasan imej

Pengelasan imej ialah tentang mengelaskan keseluruhan imej — apakah kebarangkalian bahawa seluruh imej sepadan dengan setiap tag. Anda akan mendapat kebarangkalian bagi setiap tag yang digunakan untuk melatih model.

![Pengelasan imej kacang gajus dan pes tomato](../../../../../translated_images/ms/image-classifier-cashews-tomato.bc2e16ab8f05cf9a.webp)

Dalam contoh di atas, dua imej dikelaskan menggunakan model yang dilatih untuk mengelaskan bekas kacang gajus atau tin pes tomato. Imej pertama ialah bekas kacang gajus, dan pengelas imej memberikan dua hasil:

| Tag            | Kebarangkalian |
| -------------- | ----------: |
| `cashew nuts`  | 98.4%       |
| `tomato paste` | 1.6%        |

Imej kedua ialah tin pes tomato, dan hasilnya ialah:

| Tag            | Kebarangkalian |
| -------------- | ----------: |
| `cashew nuts`  | 0.7%        |
| `tomato paste` | 99.3%       |

Anda boleh menggunakan nilai ini bersama peratusan ambang untuk meramalkan kandungan imej. Tetapi bagaimana jika imej mengandungi beberapa tin pes tomato, atau kedua-dua kacang gajus dan pes tomato? Hasilnya mungkin tidak memberikan maklumat yang anda perlukan. Di sinilah pengesanan objek berguna.

Pengesanan objek melibatkan latihan model untuk mengenali objek. Daripada memberikannya imej yang mengandungi objek dan memberitahunya bahawa setiap imej tergolong dalam satu tag atau yang lain, anda menyerlahkan bahagian imej yang mengandungi objek tertentu itu, kemudian menandainya. Anda boleh menandakan satu objek atau beberapa objek dalam imej. Dengan cara ini, model mempelajari rupa objek itu sendiri, bukan sekadar rupa imej yang mengandungi objek tersebut.

Apabila anda menggunakannya untuk membuat ramalan imej, anda tidak akan mendapat senarai tag dan peratusan. Sebaliknya, anda akan mendapat senarai objek yang dikesan, berserta kotak pembatas dan kebarangkalian bahawa objek itu sepadan dengan tag yang ditetapkan.

> 🎓 *Kotak pembatas* ialah kotak di sekeliling objek.

![Pengesanan objek kacang gajus dan pes tomato](../../../../../translated_images/ms/object-detector-cashews-tomato.1af7c26686b4db0e.webp)

Imej di atas mengandungi bekas kacang gajus dan tiga tin pes tomato. Pengesan objek mengesan kacang gajus dan mengembalikan kotak pembatas yang merangkumi kacang gajus, bersama peratusan kebarangkalian bahawa kotak pembatas itu mengandungi objek tersebut, iaitu 97.6% dalam kes ini. Pengesan objek juga mengesan tiga tin pes tomato dan memberikan tiga kotak pembatas berasingan, satu bagi setiap tin yang dikesan, berserta peratusan kebarangkalian bahawa setiap kotak pembatas itu mengandungi tin pes tomato.

✅ Fikirkan beberapa senario berbeza yang anda mungkin mahu gunakan model AI berasaskan imej. Senario manakah yang memerlukan pengelasan, dan yang manakah memerlukan pengesanan objek?

### Cara pengesanan objek berfungsi

Pengesanan objek menggunakan model ML yang kompleks. Model ini membahagikan imej kepada beberapa sel, kemudian memeriksa sama ada pusat kotak pembatas ialah pusat imej yang sepadan dengan salah satu imej yang digunakan untuk melatih model. Anda boleh menganggapnya seperti menjalankan pengelas imej pada bahagian imej yang berlainan untuk mencari padanan.

> 💁 Ini ialah penerangan yang terlalu ringkas. Terdapat banyak teknik untuk pengesanan objek, dan anda boleh membaca lebih lanjut tentangnya di [halaman Pengesanan objek di Wikipedia](https://wikipedia.org/wiki/Object_detection).

Terdapat beberapa model berbeza yang boleh melakukan pengesanan objek. Salah satu model yang sangat terkenal ialah [YOLO (You only look once)](https://pjreddie.com/darknet/yolo/), yang amat pantas dan boleh mengesan 20 kelas objek berbeza, seperti manusia, anjing, botol dan kereta.

✅ Baca tentang model YOLO di [pjreddie.com/darknet/yolo/](https://pjreddie.com/darknet/yolo/)

Model pengesanan objek boleh dilatih semula menggunakan pembelajaran pindahan untuk mengesan objek tersuai.

## Menggunakan pengesanan objek dalam peruncitan

Pengesanan objek mempunyai pelbagai kegunaan dalam peruncitan. Antaranya:

* **Menyemak dan mengira stok** — mengenali apabila stok di rak berkurangan. Jika stok terlalu sedikit, pemberitahuan boleh dihantar kepada kakitangan atau robot untuk mengisi semula rak.
* **pengesanan topeng** — di kedai yang mewajibkan pemakaian topeng semasa kejadian kesihatan awam, pengesanan objek boleh mengenali orang yang memakai topeng dan yang tidak memakainya.
* **Pengebilan automatik** — mengesan barangan yang diambil dari rak di kedai automatik dan mengenakan bayaran yang sewajarnya kepada pelanggan.
* **Pengesanan bahaya** — mengenali barangan yang pecah di lantai atau cecair yang tertumpah, lalu memaklumkan pasukan pembersihan.

✅ Buat sedikit kajian: Apakah beberapa lagi kegunaan pengesanan objek dalam peruncitan?

## Melatih pengesan objek

Anda boleh melatih pengesan objek menggunakan Custom Vision, dengan cara yang serupa seperti melatih pengelas imej.

### Tugasan — cipta pengesan objek

1. Cipta Kumpulan Sumber untuk projek ini yang dinamakan `stock-detector`

1. Cipta sumber latihan Custom Vision percuma dan sumber ramalan Custom Vision percuma dalam `stock-detector` kumpulan sumber. Namakannya `stock-detector-training` dan `stock-detector-prediction`.

    > 💁 Anda hanya boleh mempunyai satu sumber latihan dan ramalan percuma, jadi pastikan anda telah mengosongkan projek daripada pelajaran terdahulu.

    > ⚠️ Anda boleh merujuk [arahan untuk mencipta sumber latihan dan ramalan daripada projek 4, pelajaran 1 jika perlu](../../../4-manufacturing/lessons/1-train-fruit-detector/README.md#task---create-a-cognitive-services-resource).

1. Lancarkan portal Custom Vision di [CustomVision.ai](https://customvision.ai), kemudian log masuk menggunakan akaun Microsoft yang anda gunakan untuk akaun Azure anda.

1. Ikuti [bahagian Create a new Project dalam panduan ringkas Build an object detector pada dokumentasi Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#create-a-new-project) untuk mencipta projek Custom Vision baharu. Antara muka pengguna mungkin berubah dan dokumentasi ini sentiasa menjadi rujukan yang paling terkini.

    Namakan projek anda `stock-detector`.

    Apabila anda mencipta projek, pastikan anda menggunakan sumber `stock-detector-training` yang anda cipta tadi. Gunakan jenis projek *Object Detection* dan domain *Products on Shelves* .

    ![Tetapan untuk projek Custom Vision dengan nama fruit-quality-detector, tanpa perihalan, sumber fruit-quality-detector-training, jenis projek classification, jenis pengelasan multi class dan domain food](../../../../../translated_images/ms/custom-vision-create-object-detector-project.32d4fb9aa8e7e737.webp)

    ✅ Domain products on shelves direka khusus untuk mengesan stok di rak kedai. Baca lebih lanjut tentang domain yang berbeza dalam dokumentasi [Memilih domain pada Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/select-domain?WT.mc_id=academic-17441-jabenn#object-detection)

✅ Luangkan sedikit masa untuk meneroka antara muka pengguna Custom Vision bagi pengesan objek anda.

### Tugasan — latih pengesan objek anda

Untuk melatih model, anda memerlukan satu set imej yang mengandungi objek yang ingin anda kesan.

1. Kumpulkan imej yang mengandungi objek untuk dikesan. Anda memerlukan sekurang-kurangnya 15 imej bagi setiap objek daripada pelbagai sudut dan keadaan pencahayaan, tetapi lebih banyak imej adalah lebih baik. Pengesan objek ini menggunakan domain *Products on shelves* , jadi cuba susun objek seolah-olah berada di rak kedai. Anda juga memerlukan beberapa imej untuk menguji model. Jika anda mengesan lebih daripada satu objek, sertakan imej ujian yang mengandungi semua objek tersebut.

    > 💁 Imej yang mengandungi beberapa objek berbeza dikira dalam jumlah minimum 15 imej bagi setiap objek dalam imej itu.

    Imej anda hendaklah dalam format png atau jpeg dan bersaiz kurang daripada 6MB. Contohnya, jika anda menciptanya dengan iPhone, imej tersebut mungkin beresolusi tinggi dalam format HEIC, jadi perlu ditukar dan mungkin dikecilkan. Lebih banyak imej adalah lebih baik, dan anda sepatutnya mempunyai bilangan imej masak dan belum masak yang hampir sama.

    Model ini direka untuk produk di rak, jadi cuba ambil gambar objek di atas rak.

    Anda boleh menemui beberapa imej contoh yang boleh digunakan dalam folder [images](../../../../../5-retail/lessons/1-train-stock-detector/images) bagi kacang gajus dan pes tomato yang boleh anda gunakan.

1. Ikuti [bahagian Upload and tag images dalam panduan ringkas Build an object detector pada dokumentasi Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) untuk memuat naik imej latihan anda. Cipta tag yang sesuai mengikut jenis objek yang ingin anda kesan.

    ![Dialog muat naik yang menunjukkan pemuatan naik gambar pisang masak dan belum masak](../../../../../translated_images/ms/image-upload-object-detector.77c7892c3093cb59.webp)

    Apabila anda melukis kotak pembatas untuk objek, pastikan kotak itu rapat mengelilingi objek. Menggariskan semua imej mungkin mengambil masa, tetapi alat ini akan mengesan kotak pembatas yang dijangkakannya, sekali gus mempercepatkan proses.

    ![Menandai beberapa tin pes tomato](../../../../../translated_images/ms/object-detector-tag-tomato-paste.f47c362fb0f0eb58.webp)

    > 💁 Jika anda mempunyai lebih daripada 15 imej bagi setiap objek, anda boleh melatih model selepas 15 imej, kemudian gunakan ciri **Tag yang dicadangkan** . Ciri ini akan menggunakan model terlatih untuk mengesan objek dalam imej yang belum ditandai. Anda kemudian boleh mengesahkan objek yang dikesan, atau menolaknya dan melukis semula kotak pembatas. Ini dapat menjimatkan *banyak* masa.

1. Ikuti [bahagian Train the detector dalam panduan ringkas Build an object detector pada dokumentasi Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#train-the-detector) untuk melatih pengesan objek menggunakan imej yang telah anda tandai.

    Anda akan diberi pilihan jenis latihan. Pilih **Quick Training**.

Pengesan objek kemudiannya akan dilatih. Latihan akan mengambil masa beberapa minit untuk selesai.

## Menguji pengesan objek anda

Setelah pengesan objek anda dilatih, anda boleh mengujinya dengan memberikan imej baharu untuk mengesan objek.

### Tugasan — uji pengesan objek anda

1. Gunakan butang **Quick Test** untuk memuat naik imej ujian dan mengesahkan bahawa objek dikesan. Gunakan imej ujian yang anda cipta tadi, bukan imej yang digunakan untuk latihan.

    ![3 tin pes tomato dikesan dengan kebarangkalian 38%, 35.5% dan 34.6%](../../../../../translated_images/ms/object-detector-detected-tomato-paste.52656fe87af4c37b.webp)

1. Cuba semua imej ujian yang anda ada dan perhatikan kebarangkaliannya.

## Melatih semula pengesan objek anda

Apabila menguji pengesan objek, hasilnya mungkin tidak seperti yang dijangkakan, sama seperti pengelas imej dalam projek terdahulu. Anda boleh menambah baik pengesan objek dengan melatihnya semula menggunakan imej yang dikesannya secara salah.

Setiap kali anda membuat ramalan menggunakan pilihan ujian pantas, imej dan hasilnya akan disimpan. Anda boleh menggunakan imej ini untuk melatih semula model anda.

1. Gunakan tab **Predictions** untuk mencari imej yang anda gunakan untuk ujian

1. Sahkan sebarang pengesanan yang tepat, padamkan pengesanan yang salah dan tambahkan objek yang tertinggal.

1. Latih semula dan uji semula model.

---

## 🚀 Cabaran

Apakah yang akan berlaku jika anda menggunakan pengesan objek dengan barangan yang kelihatan serupa, seperti tin pes tomato dan tomato cincang daripada jenama yang sama?

Jika anda mempunyai barangan yang kelihatan serupa, uji dengan menambahkan imej barangan tersebut pada pengesan objek anda.

## Kuiz selepas pelajaran

[Kuiz selepas pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/38)

## Ulasan & Pembelajaran Kendiri

* Semasa melatih pengesan objek, anda akan melihat nilai untuk *Precision*, *Recall*, dan *mAP* yang menilai model yang dicipta. Baca tentang maksud nilai ini dalam [bahagian Evaluate the detector dalam panduan ringkas Build an object detector pada dokumentasi Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#evaluate-the-detector)
* Baca lebih lanjut tentang pengesanan objek di [halaman Pengesanan objek di Wikipedia](https://wikipedia.org/wiki/Object_detection)

## Tugasan

[Bandingkan domain](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->