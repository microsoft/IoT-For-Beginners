# Pelacakan lokasi

![Gambaran umum pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/id/lesson-11.9fddbac4b664c6d5.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik gambar untuk melihat versi yang lebih besar.

## Kuis sebelum pelajaran

[Kuis sebelum pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/21)

## Pendahuluan

Proses utama untuk membawa makanan dari petani ke konsumen mencakup pemuatan kotak hasil bumi ke truk, kapal, pesawat, atau kendaraan pengangkut komersial lainnya, lalu mengirimkan makanan ke suatu tempat—baik langsung ke pelanggan maupun ke pusat atau gudang untuk diproses. Seluruh proses dari awal hingga akhir, dari pertanian sampai ke konsumen, merupakan bagian dari proses yang disebut *rantai pasok*. Video di bawah ini dari W. P. Carey School of Business di Arizona State University membahas gagasan tentang rantai pasok dan cara pengelolaannya secara lebih terperinci.

[![Apa itu Manajemen Rantai Pasok? Video dari W. P. Carey School of Business di Arizona State University](https://img.youtube.com/vi/Mi1QBxVjZAw/0.jpg)](https://www.youtube.com/watch?v=Mi1QBxVjZAw)

> 🎥 Klik gambar di atas untuk menonton video

Menambahkan perangkat IoT dapat meningkatkan rantai pasok Anda secara drastis, sehingga Anda dapat mengelola lokasi barang, merencanakan pengangkutan dan penanganan barang dengan lebih baik, serta merespons masalah dengan lebih cepat.

Saat mengelola armada kendaraan seperti truk, mengetahui lokasi setiap kendaraan pada waktu tertentu sangatlah berguna. Kendaraan dapat dilengkapi sensor GPS yang mengirimkan lokasinya ke sistem IoT, sehingga pemiliknya dapat menentukan lokasi kendaraan, melihat rute yang telah ditempuh, dan mengetahui waktu kedatangannya di tujuan. Sebagian besar kendaraan beroperasi di luar jangkauan Wi-Fi, jadi kendaraan menggunakan jaringan seluler untuk mengirimkan data seperti ini. Terkadang sensor GPS terpasang di dalam perangkat IoT yang lebih kompleks, seperti buku catatan elektronik. Perangkat ini melacak berapa lama sebuah truk berada dalam perjalanan untuk memastikan pengemudi mematuhi peraturan setempat mengenai jam kerja.

Dalam pelajaran ini, Anda akan mempelajari cara melacak lokasi kendaraan menggunakan sensor Sistem Pemosisi Global (GPS) .

Dalam pelajaran ini, kita akan membahas:

* [Kendaraan terhubung](#connected-vehicles)
* [Koordinat geospasial](#geospatial-coordinates)
* [Sistem Pemosisi Global (GPS)](#global-positioning-systems-gps)
* [Membaca data sensor GPS](#read-gps-sensor-data)
* [Data GPS NMEA](#nmea-gps-data)
* [Mendekode data sensor GPS](#decode-gps-sensor-data)

## Kendaraan terhubung

IoT mengubah cara pengangkutan barang dengan menciptakan armada *kendaraan terhubung*. Kendaraan ini terhubung ke sistem TI pusat yang melaporkan informasi mengenai lokasi dan data sensor lainnya. Armada kendaraan terhubung memberikan berbagai manfaat:

* Pelacakan lokasi—Anda dapat mengetahui lokasi kendaraan kapan saja, sehingga memungkinkan Anda untuk:

  * Mendapatkan peringatan ketika kendaraan akan tiba di tujuan, agar kru dapat bersiap untuk membongkar muatan
  * Menemukan kendaraan yang dicuri
  * Menggabungkan data lokasi dan rute dengan informasi masalah lalu lintas agar kendaraan dapat dialihkan di tengah perjalanan
  * Mematuhi ketentuan pajak. Beberapa negara mengenakan biaya kepada kendaraan berdasarkan jarak tempuh di jalan umum (seperti di [Selandia Baru untuk biaya RUC](https://www.nzta.govt.nz/vehicles/licensing-rego/road-user-charges/)), sehingga mengetahui kapan kendaraan berada di jalan umum dan kapan berada di jalan pribadi memudahkan penghitungan pajak yang harus dibayar.
  * Mengetahui ke mana harus mengirim kru pemeliharaan jika terjadi kerusakan

* Telemetri pengemudi—memastikan pengemudi mematuhi batas kecepatan, berbelok dengan kecepatan yang sesuai, mengerem lebih awal dan efisien, serta berkendara dengan aman. Kendaraan terhubung juga dapat dilengkapi kamera untuk merekam insiden. Data ini dapat dikaitkan dengan asuransi, sehingga pengemudi yang baik bisa mendapatkan tarif lebih rendah.

* Kepatuhan terhadap jam kerja pengemudi—memastikan pengemudi hanya mengemudi selama jam kerja yang diizinkan secara hukum berdasarkan waktu mesin dinyalakan dan dimatikan.

Manfaat-manfaat ini dapat digabungkan—misalnya, memadukan kepatuhan terhadap jam kerja pengemudi dengan pelacakan lokasi untuk mengalihkan rute pengemudi jika mereka tidak dapat mencapai tujuan dalam batas waktu mengemudi yang diizinkan. Hal ini juga dapat dipadukan dengan telemetri khusus kendaraan lainnya, seperti data suhu dari truk dengan pengatur suhu, agar kendaraan dapat dialihkan jika rute saat ini membuat barang tidak dapat dipertahankan pada suhu yang sesuai.

> 🎓 Logistik adalah proses mengangkut barang dari satu tempat ke tempat lain, seperti dari pertanian ke supermarket melalui satu gudang atau lebih. Seorang petani mengemas kotak-kotak tomat yang dimuat ke dalam truk, dikirim ke gudang pusat, lalu dimuat ke truk kedua yang mungkin mengangkut berbagai jenis hasil bumi untuk kemudian dikirim ke supermarket.

Komponen inti pelacakan kendaraan adalah GPS—sensor yang dapat menentukan lokasinya di mana saja di Bumi. Dalam pelajaran ini, Anda akan mempelajari cara menggunakan sensor GPS, dimulai dengan memahami cara menentukan lokasi di Bumi.

## Koordinat geospasial

Koordinat geospasial digunakan untuk menentukan titik-titik di permukaan Bumi, serupa dengan penggunaan koordinat untuk menggambar piksel di layar komputer atau menentukan posisi jahitan pada sulam silang. Untuk satu titik, Anda memiliki sepasang koordinat. Contohnya, Kampus Microsoft di Redmond, Washington, AS berada di lokasi 47.6423109, -122.1390293.

### Garis lintang dan garis bujur

Bumi berbentuk bola—lingkaran tiga dimensi. Karena itu, titik-titik ditentukan dengan membaginya menjadi 360 derajat, sama seperti geometri lingkaran. Garis lintang mengukur jumlah derajat dari utara ke selatan, sedangkan garis bujur mengukur jumlah derajat dari timur ke barat.

> 💁 Tidak ada yang benar-benar tahu alasan awal lingkaran dibagi menjadi 360 derajat. Halaman Wikipedia tentang [sudut (derajat) membahas](https://wikipedia.org/wiki/Degree_(angle)) beberapa kemungkinan alasannya.

![Garis lintang dari 90° di Kutub Utara, 45° di tengah antara Kutub Utara dan khatulistiwa, 0° di khatulistiwa, -45° di tengah antara khatulistiwa dan Kutub Selatan, serta -90° di Kutub Selatan](../../../../../translated_images/id/latitude-lines.11d8d91dfb2014a5.webp)

Garis lintang diukur menggunakan garis-garis yang mengelilingi Bumi dan sejajar dengan khatulistiwa, sehingga Belahan Bumi Utara dan Selatan masing-masing terbagi menjadi 90°. Khatulistiwa berada pada 0°, Kutub Utara pada 90° (juga dikenal sebagai 90° Utara), dan Kutub Selatan pada -90°, atau 90° Selatan.

Garis bujur diukur berdasarkan jumlah derajat ke arah timur dan barat. Titik pangkal 0° garis bujur disebut *Meridian Utama*, dan pada tahun 1884 ditetapkan sebagai garis dari Kutub Utara ke Kutub Selatan yang melewati [Royal Observatory Inggris di Greenwich, Inggris](https://wikipedia.org/wiki/Royal_Observatory,_Greenwich).

![Garis-garis bujur yang membentang dari -180° di sebelah barat Meridian Utama, melewati 0° pada Meridian Utama, hingga 180° di sebelah timur Meridian Utama](../../../../../translated_images/id/longitude-meridians.ab4ef1c91c064586.webp)

> 🎓 Meridian adalah garis lurus imajiner yang membentang dari Kutub Utara ke Kutub Selatan dan membentuk setengah lingkaran.

Untuk mengukur garis bujur suatu titik, ukur jumlah derajat mengelilingi khatulistiwa dari Meridian Utama ke meridian yang melewati titik tersebut. Garis bujur membentang dari -180°, atau 180° Barat, melewati 0° pada Meridian Utama, hingga 180°, atau 180° Timur. 180° dan -180° merujuk pada titik yang sama, yaitu antimeridian atau meridian ke-180. Meridian ini berada di sisi Bumi yang berlawanan dengan Meridian Utama.

> 💁 Antimeridian tidak boleh disamakan dengan Garis Tanggal Internasional. Garis tersebut berada kira-kira di lokasi yang sama, tetapi bukan garis lurus dan bentuknya berubah untuk menyesuaikan batas-batas geopolitik.

✅ Lakukan riset: Cobalah mencari garis lintang dan garis bujur lokasi Anda saat ini.

### Derajat, menit, dan detik dibandingkan derajat desimal

Secara tradisional, pengukuran derajat garis lintang dan garis bujur dilakukan menggunakan penomoran seksagesimal, atau basis 60. Sistem penomoran ini digunakan oleh bangsa Babilonia kuno, yang pertama kali mengukur dan mencatat waktu serta jarak. Anda mungkin menggunakan sistem seksagesimal setiap hari tanpa menyadarinya—membagi jam menjadi 60 menit dan menit menjadi 60 detik.

Garis bujur dan garis lintang diukur dalam derajat, menit, dan detik; satu menit adalah 1/60 derajat, dan satu detik adalah 1/60 menit.

Contohnya, di khatulistiwa:

* 1° garis lintang sama dengan **111,3 kilometer**
* 1 menit garis lintang sama dengan 111,3/60 = **1,855 kilometer**
* 1 detik garis lintang sama dengan 1,855/60 = **0,031 kilometer**

Simbol untuk menit adalah tanda kutip tunggal, sedangkan untuk detik adalah tanda kutip ganda. Misalnya, 2 derajat, 17 menit, dan 43 detik ditulis sebagai 2°17'43". Bagian dari detik ditulis dalam bentuk desimal; misalnya, setengah detik adalah 0°0'0.5".

Komputer tidak bekerja dengan basis 60, jadi saat menggunakan data GPS di sebagian besar sistem komputer, koordinat ini dinyatakan sebagai derajat desimal. Contohnya, 2°17'43" adalah 2.295277. Simbol derajat biasanya dihilangkan.

Koordinat suatu titik selalu dinyatakan sebagai `latitude, longitude`, jadi contoh Kampus Microsoft sebelumnya, yaitu 47.6423109,-122.117198, memiliki:

* Garis lintang 47.6423109 (47.6423109 derajat di utara khatulistiwa)
* Garis bujur -122.1390293 (122.1390293 derajat di sebelah barat Meridian Utama).

![Kampus Microsoft pada koordinat 47.6423109,-122.117198](../../../../../translated_images/id/microsoft-gps-location-world.a321d481b010f6ad.webp)

## Sistem Pemosisi Global (GPS)

Sistem GPS menggunakan beberapa satelit yang mengorbit Bumi untuk menemukan posisi Anda. Anda mungkin pernah menggunakan sistem GPS tanpa menyadarinya—untuk mengetahui lokasi Anda di aplikasi peta pada ponsel, seperti Apple Maps atau Google Maps; melihat lokasi kendaraan Anda di aplikasi pemesanan tumpangan seperti Uber atau Lyft; atau menggunakan navigasi satelit (navigasi satelit) di mobil Anda.

> 🎓 Satelit dalam 'navigasi satelit' adalah satelit GPS!

Sistem GPS bekerja dengan sejumlah satelit yang mengirimkan sinyal berisi posisi terkini masing-masing satelit dan stempel waktu yang akurat. Sinyal ini dikirim melalui gelombang radio dan dideteksi oleh antena pada sensor GPS. Sensor GPS akan mendeteksi sinyal-sinyal tersebut dan, dengan menggunakan waktu saat ini, mengukur berapa lama waktu yang dibutuhkan sinyal untuk mencapai sensor dari satelit. Karena kecepatan gelombang radio konstan, sensor GPS dapat menggunakan stempel waktu yang dikirim untuk menghitung jarak sensor dari satelit. Dengan menggabungkan data posisi yang dikirim oleh setidaknya 3 satelit, sensor GPS dapat menentukan lokasinya di Bumi.

> 💁 Sensor GPS memerlukan antena untuk mendeteksi gelombang radio. Antena yang terpasang pada truk dan mobil dengan GPS bawaan ditempatkan agar memperoleh sinyal yang baik, biasanya di kaca depan atau atap. Jika Anda menggunakan sistem GPS terpisah, seperti ponsel pintar atau perangkat IoT, pastikan antena yang terpasang pada sistem GPS atau ponsel memiliki pandangan ke langit yang tidak terhalang, misalnya dengan memasangnya di kaca depan.

![Dengan mengetahui jarak dari sensor ke beberapa satelit, lokasi dapat dihitung](../../../../../translated_images/id/gps-satellites.04acf1148fe25fbf.webp)

Satelit GPS mengorbit Bumi, bukan berada di satu titik tetap di atas sensor, sehingga data lokasi mencakup ketinggian di atas permukaan laut, selain garis lintang dan garis bujur.

GPS dulunya memiliki batasan akurasi yang diberlakukan oleh militer AS, sehingga akurasinya dibatasi hingga sekitar 5 meter. Batasan ini dihapus pada tahun 2000, sehingga akurasi hingga 30 sentimeter dimungkinkan. Namun, akurasi ini tidak selalu dapat dicapai karena gangguan pada sinyal.

✅ Jika Anda memiliki ponsel pintar, buka aplikasi peta dan periksa seberapa akurat lokasi Anda. Mungkin perlu waktu sebentar bagi ponsel untuk mendeteksi beberapa satelit agar dapat memperoleh lokasi yang lebih akurat.

> 💁 Satelit memiliki jam atom yang sangat akurat, tetapi perhitungannya meleset sebesar 38 mikrodetik (0,0000038 detik) per hari dibandingkan dengan jam atom di Bumi, karena waktu melambat saat kecepatan meningkat, sebagaimana diprediksi oleh teori relativitas khusus dan umum Einstein—satelit bergerak lebih cepat daripada rotasi Bumi. Pergeseran ini telah digunakan untuk membuktikan prediksi relativitas khusus dan umum, serta harus diperhitungkan dalam desain sistem GPS. Secara harfiah, waktu berjalan lebih lambat di satelit GPS.

Sistem GPS telah dikembangkan dan digunakan oleh sejumlah negara dan persatuan politik, termasuk AS, Rusia, Jepang, India, Uni Eropa, dan Tiongkok. Sensor GPS modern dapat terhubung ke sebagian besar sistem tersebut untuk memperoleh penentuan lokasi yang lebih cepat dan akurat.

> 🎓 Kelompok satelit dalam setiap sistem yang diterapkan disebut konstelasi.

## Membaca data sensor GPS

Sebagian besar sensor GPS mengirimkan data GPS melalui UART.

> ⚠️ UART telah dibahas di [proyek 2, pelajaran 2](../../../2-farm/lessons/2-detect-soil-moisture/README.md#universal-asynchronous-receiver-transmitter-uart). Jika perlu, lihat kembali pelajaran tersebut.

Anda dapat menggunakan sensor GPS pada perangkat IoT untuk memperoleh data GPS.

### Tugas—hubungkan sensor GPS dan baca data GPS

Ikuti panduan yang sesuai untuk membaca data GPS menggunakan perangkat IoT Anda:

* [Arduino - Wio Terminal](wio-terminal-gps-sensor.md)
* [Komputer papan tunggal - Raspberry Pi](pi-gps-sensor.md)
* [Komputer papan tunggal - perangkat virtual](virtual-device-gps-sensor.md)

## Data GPS NMEA

Saat Anda menjalankan kode, Anda mungkin melihat sesuatu yang tampak seperti teks acak pada keluaran. Sebenarnya, ini adalah data GPS standar, dan semuanya memiliki arti.

Sensor GPS mengeluarkan data menggunakan pesan NMEA, yang mengikuti standar NMEA 0183. NMEA adalah singkatan dari [National Marine Electronics Association](https://www.nmea.org), sebuah organisasi perdagangan yang berbasis di AS dan menetapkan standar komunikasi antarperangkat elektronik kelautan.

> 💁 Standar ini bersifat eksklusif dan dijual dengan harga setidaknya US$2.000, tetapi cukup banyak informasinya tersedia untuk umum sehingga sebagian besar standar tersebut telah direkayasa balik dan dapat digunakan dalam kode sumber terbuka serta kode nonkomersial lainnya.

Pesan-pesan ini berbasis teks. Setiap pesan terdiri dari sebuah *kalimat* yang dimulai dengan sebuah `$` karakter, diikuti 2 karakter yang menunjukkan sumber pesan (misalnya GP untuk sistem GPS AS, GN untuk GLONASS, sistem GPS Rusia), dan 3 karakter yang menunjukkan jenis pesan. Bagian pesan lainnya terdiri dari bidang-bidang yang dipisahkan oleh koma dan diakhiri dengan karakter baris baru.

Beberapa jenis pesan yang dapat diterima adalah:

| Jenis | Deskripsi |
| ---- | ----------- |
| GGA | Data Fix GPS, termasuk garis lintang, garis bujur, dan ketinggian sensor GPS, beserta jumlah satelit yang terlihat untuk menghitung posisi ini. |
| ZDA | Tanggal dan waktu saat ini, termasuk zona waktu setempat |
| GSV | Detail satelit yang terlihat — didefinisikan sebagai satelit yang sinyalnya dapat dideteksi oleh sensor GPS |

> 💁 Data GPS mencakup stempel waktu, jadi jika diperlukan, perangkat IoT Anda dapat memperoleh waktu dari sensor GPS alih-alih mengandalkan server NTP atau jam waktu nyata internal.

Pesan GGA menyertakan lokasi saat ini menggunakan format `(dd)dmm.mmmm` tersebut, beserta satu karakter untuk menunjukkan arah. Format `d` tersebut menyatakan derajat, sedangkan `m` menyatakan menit, dengan detik sebagai pecahan menit. Misalnya, 2°17'43" akan menjadi 217.716666667 — 2 derajat, 17.716666667 menit.

Karakter arah dapat berupa `N` atau `S` untuk garis lintang yang menunjukkan utara atau selatan, dan `E` atau `W` untuk garis bujur yang menunjukkan timur atau barat. Misalnya, garis lintang 2°17'43" akan memiliki karakter arah `N`, sedangkan -2°17'43" akan memiliki karakter arah `S`.

Sebagai contoh — kalimat NMEA `$GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67`

* Bagian garis lintangnya adalah `4738.538654,N`, yang dikonversi menjadi 47.6423109 dalam derajat desimal. `4738.538654` adalah 47.6423109, dan arahnya adalah `N` (utara), jadi garis lintangnya bernilai positif.

* Bagian garis bujurnya adalah `12208.341758,W`, yang dikonversi menjadi -122.1390293 dalam derajat desimal. `12208.341758` adalah 122.1390293°, dan arahnya adalah `W` (barat), jadi garis bujurnya bernilai negatif.

## Dekode data sensor GPS

Daripada menggunakan data NMEA mentah, lebih baik mendekodenya ke dalam format yang lebih berguna. Ada beberapa pustaka sumber terbuka yang dapat membantu Anda mengekstrak data berguna dari pesan NMEA mentah.

### Tugas — mendekode data sensor GPS

Ikuti panduan yang relevan untuk mendekode data sensor GPS menggunakan perangkat IoT Anda:

* [Arduino - Wio Terminal](wio-terminal-gps-decode.md)
* [Komputer papan tunggal - Raspberry Pi/Perangkat IoT virtual](single-board-computer-gps-decode.md)

---

## 🚀 Tantangan

Tulis dekoder NMEA Anda sendiri! Daripada mengandalkan pustaka pihak ketiga untuk mendekode kalimat NMEA, bisakah Anda menulis dekoder sendiri untuk mengekstrak garis lintang dan garis bujur dari kalimat NMEA?

## Kuis pascakuliahan

[Kuis pascakuliahan](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/22)

## Tinjauan & Belajar Mandiri

* Baca lebih lanjut tentang Koordinat Geospasial di [halaman sistem koordinat geografis di Wikipedia](https://wikipedia.org/wiki/Geographic_coordinate_system).
* Pelajari lebih lanjut tentang Meridian Utama di benda langit selain Bumi di [halaman Meridian Utama di Wikipedia](https://wikipedia.org/wiki/Prime_meridian#Prime_meridian_on_other_planetary_bodies)
* Teliti berbagai sistem GPS dari beragam pemerintahan dan persatuan politik di dunia, seperti Uni Eropa, Jepang, Rusia, India, dan AS.

## Tugas

[Pelajari data GPS lainnya](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->