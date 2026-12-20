# Pengantar IoT

![Ikhtisar pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/id/lesson-1.2606670fa61ee904.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik gambar untuk melihat versi yang lebih besar.

Pelajaran ini diajarkan sebagai bagian dari seri [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) dari [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Pelajaran ini diajarkan dalam 2 video: pelajaran berdurasi 1 jam dan sesi tanya jawab selama 1 jam yang membahas lebih dalam beberapa bagian pelajaran serta menjawab pertanyaan.

[![Pelajaran 1: Pengantar IoT](https://img.youtube.com/vi/bVFfcYh6UBw/0.jpg)](https://youtu.be/bVFfcYh6UBw)

[![Pelajaran 1: Pengantar IoT - Sesi tanya jawab](https://img.youtube.com/vi/YI772q5v3yI/0.jpg)](https://youtu.be/YI772q5v3yI)

> 🎥 Klik gambar di atas untuk menonton video

## Kuis prapelajaran

[Kuis prapelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/1)

## Pengantar

Pelajaran ini membahas beberapa topik pengantar seputar Internet of Things, dan membantu Anda memulai penyiapan perangkat keras.

Dalam pelajaran ini kita akan membahas:

* [Apa itu 'Internet of Things'?](#what-is-the-internet-of-things)
* [Perangkat IoT](#iot-devices)
* [Menyiapkan perangkat Anda](#set-up-your-device)
* [Penerapan IoT](#applications-of-iot)
* [Contoh perangkat IoT yang mungkin ada di sekitar Anda](#examples-of-iot-devices-you-may-have-around-you)

## Apa itu 'Internet of Things'?

Istilah 'Internet of Things' dicetuskan oleh [Kevin Ashton](https://wikipedia.org/wiki/Kevin_Ashton) pada tahun 1999, untuk merujuk pada menghubungkan Internet ke dunia fisik melalui sensor. Sejak saat itu, istilah ini digunakan untuk menggambarkan perangkat apa pun yang berinteraksi dengan dunia fisik di sekitarnya, baik dengan mengumpulkan data dari sensor maupun memberikan interaksi di dunia nyata melalui aktuator (perangkat yang melakukan sesuatu seperti menyalakan sakelar atau lampu LED), umumnya terhubung ke perangkat lain atau Internet.

> **Sensor** mengumpulkan informasi dari dunia, seperti mengukur kecepatan, suhu, atau lokasi.
>
> **Aktuator** mengubah sinyal listrik menjadi interaksi di dunia nyata, seperti mengaktifkan sakelar, menyalakan lampu, menghasilkan suara, atau mengirimkan sinyal kendali ke perangkat keras lain, misalnya untuk menyalakan stopkontak.

IoT sebagai bidang teknologi mencakup lebih dari sekadar perangkat—IoT juga mencakup layanan berbasis cloud yang dapat memproses data sensor atau mengirim permintaan ke aktuator yang terhubung ke perangkat IoT. IoT juga mencakup perangkat yang tidak memiliki atau tidak memerlukan konektivitas Internet, yang sering disebut perangkat edge. Perangkat ini dapat memproses dan merespons data sensor sendiri, biasanya menggunakan model AI yang dilatih di cloud.

IoT adalah bidang teknologi yang berkembang pesat. Diperkirakan pada akhir tahun 2020, 30 miliar perangkat IoT telah digunakan dan terhubung ke Internet. Ke depannya, diperkirakan pada tahun 2025, perangkat IoT akan mengumpulkan hampir 80 zettabyte data atau 80 triliun gigabyte. Itu jumlah data yang sangat besar!

![Grafik yang menunjukkan jumlah perangkat IoT aktif dari waktu ke waktu, dengan tren meningkat dari kurang dari 5 miliar pada 2015 menjadi lebih dari 30 miliar pada 2025](../../../../../images/connected-iot-devices.svg)

✅ Lakukan sedikit riset: Berapa banyak data yang dihasilkan perangkat IoT yang benar-benar digunakan, dan berapa banyak yang terbuang? Mengapa begitu banyak data diabaikan?

Data ini adalah kunci keberhasilan IoT. Agar berhasil sebagai pengembang IoT, Anda perlu memahami data apa yang harus dikumpulkan, cara mengumpulkannya, cara mengambil keputusan berdasarkan data tersebut, dan cara menggunakan keputusan itu untuk berinteraksi dengan dunia fisik jika diperlukan.

## Perangkat IoT

Huruf **T** dalam IoT berarti **Things** —perangkat yang berinteraksi dengan dunia fisik di sekitarnya, baik dengan mengumpulkan data dari sensor maupun memberikan interaksi di dunia nyata melalui aktuator.

Perangkat untuk penggunaan produksi atau komersial, seperti pelacak kebugaran konsumen atau pengendali mesin industri, biasanya dibuat khusus. Perangkat ini menggunakan papan sirkuit khusus, bahkan mungkin prosesor khusus, yang dirancang untuk memenuhi kebutuhan tugas tertentu, baik agar cukup kecil untuk dipasang di pergelangan tangan maupun cukup tangguh untuk beroperasi di lingkungan pabrik dengan suhu tinggi, tekanan berat, atau getaran kuat.

Sebagai pengembang yang sedang mempelajari IoT atau membuat prototipe perangkat, Anda perlu memulai dengan kit pengembangan. Ini adalah perangkat IoT serbaguna yang dirancang untuk digunakan oleh pengembang, sering kali dilengkapi fitur yang tidak ada pada perangkat produksi, seperti sekumpulan pin eksternal untuk menghubungkan sensor atau aktuator, perangkat keras untuk mendukung proses debug, atau sumber daya tambahan yang akan menambah biaya secara tidak perlu dalam produksi skala besar.

Kit pengembangan ini biasanya terbagi menjadi dua kategori: mikrokontroler dan komputer papan tunggal. Keduanya akan diperkenalkan di sini, dan akan dibahas lebih terperinci pada pelajaran berikutnya.

> 💁 Ponsel Anda juga dapat dianggap sebagai perangkat IoT serbaguna, dengan sensor dan aktuator bawaan, yang digunakan berbagai aplikasi dengan cara berbeda bersama berbagai layanan cloud. Anda bahkan dapat menemukan beberapa tutorial IoT yang menggunakan aplikasi ponsel sebagai perangkat IoT.

### Mikrokontroler

Mikrokontroler (yang juga disebut MCU, singkatan dari microcontroller unit) adalah komputer kecil yang terdiri dari:

🧠 Satu atau lebih unit pemrosesan pusat (CPU) —'otak' mikrokontroler yang menjalankan program Anda

💾 Memori (RAM dan memori program) —tempat program, data, dan variabel Anda disimpan

🔌 Koneksi masukan/keluaran (I/O) —untuk berkomunikasi dengan periferal eksternal (perangkat yang terhubung) seperti sensor dan aktuator

Mikrokontroler biasanya merupakan perangkat komputasi berbiaya rendah. Harga rata-rata mikrokontroler yang digunakan pada perangkat keras khusus turun menjadi sekitar US$0.50, dan beberapa perangkat berharga serendah US$0.03. Harga kit pengembangan bisa mulai dari US$4, dan meningkat seiring penambahan fitur. Kit pengembangan mikrokontroler [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)dari [Seeed studios](https://www.seeedstudio.com) yang memiliki sensor, aktuator, WiFi, dan layar, harganya sekitar US$30.

![Sebuah Wio Terminal](../../../../../translated_images/id/wio-terminal.b8299ee16587db9a.webp)

> 💁 Saat mencari informasi tentang mikrokontroler di Internet, berhati-hatilah saat mencari istilah **MCU** karena hasilnya akan banyak menampilkan Marvel Cinematic Universe, bukan mikrokontroler.

Mikrokontroler dirancang untuk diprogram agar melakukan sejumlah tugas yang sangat spesifik, bukan sebagai komputer serbaguna seperti PC atau Mac. Kecuali dalam skenario yang sangat khusus, Anda tidak dapat menghubungkan monitor, papan ketik, dan tetikus lalu menggunakannya untuk tugas umum.

Kit pengembangan mikrokontroler biasanya dilengkapi sensor dan aktuator tambahan. Sebagian besar papan memiliki satu atau beberapa LED yang dapat Anda program, serta perangkat lain seperti konektor standar untuk menambahkan sensor atau aktuator menggunakan ekosistem berbagai produsen, atau sensor bawaan (biasanya yang paling populer, seperti sensor suhu). Beberapa mikrokontroler memiliki konektivitas nirkabel bawaan seperti Bluetooth atau WiFi, atau memiliki mikrokontroler tambahan pada papan untuk menambahkan konektivitas tersebut.

> 💁 Mikrokontroler biasanya diprogram menggunakan C/C++.

### Komputer papan tunggal

Komputer papan tunggal adalah perangkat komputasi kecil yang memuat semua komponen komputer lengkap pada satu papan kecil. Spesifikasinya mendekati PC atau Mac desktop maupun laptop, menjalankan sistem operasi lengkap, tetapi ukurannya kecil, menggunakan lebih sedikit daya, dan harganya jauh lebih murah.

![Sebuah Raspberry Pi 4](../../../../../translated_images/id/raspberry-pi-4.fd4590d308c3d456.webp)

Raspberry Pi adalah salah satu komputer papan tunggal paling populer.

Seperti mikrokontroler, komputer papan tunggal memiliki CPU, memori, serta pin masukan/keluaran, tetapi juga memiliki fitur tambahan seperti chip grafis untuk menyambungkan monitor, keluaran audio, dan port USB untuk menyambungkan papan ketik, tetikus, serta perangkat USB standar lainnya seperti webcam atau penyimpanan eksternal. Program disimpan di kartu SD atau hard drive bersama sistem operasi, bukan di chip memori yang terpasang pada papan.

> 🎓 Anda dapat menganggap komputer papan tunggal sebagai versi PC atau Mac yang lebih kecil dan lebih murah daripada komputer yang sedang Anda gunakan untuk membaca ini, dengan tambahan GPIO (masukan serbaguna/keluaran) untuk berinteraksi dengan sensor dan aktuator.

Komputer papan tunggal adalah komputer berfitur lengkap, sehingga dapat diprogram dalam bahasa apa pun. Perangkat IoT biasanya diprogram menggunakan Python.

### Pilihan perangkat keras untuk pelajaran-pelajaran selanjutnya

Semua pelajaran berikutnya mencakup tugas yang menggunakan perangkat IoT untuk berinteraksi dengan dunia fisik dan berkomunikasi dengan cloud. Setiap pelajaran mendukung 3 pilihan perangkat: Arduino (dengan menggunakan Wio Terminal dari Seeed Studios), atau komputer papan tunggal, baik perangkat fisik (Raspberry Pi 4) maupun komputer papan tunggal virtual yang berjalan di PC atau Mac Anda.

Anda dapat membaca tentang perangkat keras yang diperlukan untuk menyelesaikan semua tugas dalam [panduan perangkat keras](../../../hardware.md).

> 💁 Anda tidak perlu membeli perangkat keras IoT untuk menyelesaikan tugas; Anda dapat melakukan semuanya dengan komputer papan tunggal virtual.

Pilihan perangkat keras terserah Anda—bergantung pada perangkat yang tersedia di rumah atau sekolah, serta bahasa pemrograman yang Anda kuasai atau ingin pelajari. Kedua varian perangkat keras akan menggunakan ekosistem sensor yang sama, jadi jika Anda memulai dengan satu pilihan, Anda dapat beralih ke pilihan lainnya tanpa harus mengganti sebagian besar kit. Komputer papan tunggal virtual setara dengan belajar menggunakan Raspberry Pi, dan sebagian besar kode dapat dipindahkan ke Pi jika nantinya Anda mendapatkan perangkat dan sensor.

### Kit pengembangan Arduino

Jika Anda tertarik mempelajari pengembangan mikrokontroler, Anda dapat menyelesaikan tugas menggunakan perangkat Arduino. Anda perlu memahami dasar-dasar pemrograman C/C++, karena pelajaran hanya akan mengajarkan kode yang berkaitan dengan kerangka kerja Arduino, sensor dan aktuator yang digunakan, serta pustaka yang berinteraksi dengan cloud.

Tugas-tugas ini akan menggunakan [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn) dengan [ekstensi PlatformIO untuk pengembangan mikrokontroler](https://platformio.org). Anda juga dapat menggunakan Arduino IDE jika sudah terbiasa dengan alat ini, karena petunjuknya tidak akan disediakan.

### Kit pengembangan komputer papan tunggal

Jika Anda tertarik mempelajari pengembangan IoT menggunakan komputer papan tunggal, Anda dapat menyelesaikan tugas menggunakan Raspberry Pi atau perangkat virtual yang berjalan di PC atau Mac Anda.

Anda perlu memahami dasar-dasar pemrograman Python, karena pelajaran hanya akan mengajarkan kode yang berkaitan dengan sensor dan aktuator yang digunakan serta pustaka yang berinteraksi dengan cloud.

> 💁 Jika Anda ingin belajar pemrograman dengan Python, lihat dua seri video berikut:
>
> * [Python untuk pemula](https://channel9.msdn.com/Series/Intro-to-Python-Development?WT.mc_id=academic-17441-jabenn)
> * [Python untuk pemula lainnya](https://channel9.msdn.com/Series/More-Python-for-Beginners?WT.mc_id=academic-7372-jabenn)

Tugas-tugas ini akan menggunakan [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn).

Jika menggunakan Raspberry Pi, Anda dapat menjalankan Pi dengan versi desktop lengkap Raspberry Pi OS dan melakukan semua pemrograman langsung di Pi menggunakan [VS Code versi Raspberry Pi OS](https://code.visualstudio.com/docs/setup/raspberry-pi?WT.mc_id=academic-17441-jabenn), atau menjalankan Pi sebagai perangkat tanpa antarmuka grafis dan menulis kode dari PC atau Mac menggunakan VS Code dengan [ekstensi Remote SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) yang memungkinkan Anda terhubung ke Pi serta mengedit, men-debug, dan menjalankan kode seolah-olah Anda memprogram langsung di Pi.

Jika memilih opsi perangkat virtual, Anda akan menulis kode langsung di komputer. Alih-alih mengakses sensor dan aktuator, Anda akan menggunakan alat untuk menyimulasikan perangkat keras ini dengan memberikan nilai sensor yang dapat Anda tentukan serta menampilkan hasil kerja aktuator di layar.

## Menyiapkan perangkat Anda

Sebelum mulai memprogram perangkat IoT, Anda perlu melakukan sedikit penyiapan. Ikuti petunjuk yang sesuai di bawah ini berdasarkan perangkat yang akan Anda gunakan.

> 💁 Jika Anda belum memiliki perangkat, lihat [panduan perangkat keras](../../../hardware.md) untuk membantu menentukan perangkat yang akan digunakan dan perangkat keras tambahan yang perlu dibeli. Anda tidak perlu membeli perangkat keras, karena semua proyek dapat dijalankan menggunakan perangkat keras virtual.

Petunjuk ini menyertakan tautan ke situs web pihak ketiga dari pembuat perangkat keras atau alat yang akan Anda gunakan. Tujuannya agar Anda selalu menggunakan petunjuk terbaru untuk berbagai alat dan perangkat keras.

Ikuti panduan yang sesuai untuk menyiapkan perangkat dan menyelesaikan proyek 'Hello World'. Ini adalah langkah pertama untuk membuat lampu tidur IoT selama 4 pelajaran di bagian pengantar ini.

* [Arduino - Wio Terminal](wio-terminal.md)
* [Komputer papan tunggal - Raspberry Pi](pi.md)
* [Komputer papan tunggal - Perangkat virtual](virtual-device.md)

✅ Anda akan menggunakan VS Code untuk Arduino maupun komputer papan tunggal. Jika belum pernah menggunakannya, baca informasi selengkapnya di [situs VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

## Penerapan IoT

IoT mencakup banyak sekali kasus penggunaan, yang terbagi dalam beberapa kelompok besar:

* IoT konsumen
* IoT komersial
* IoT industri
* IoT infrastruktur

✅ Lakukan sedikit riset: Untuk setiap bidang yang dijelaskan di bawah ini, temukan satu contoh konkret yang tidak disebutkan dalam teks.

### IoT Konsumen

IoT konsumen mengacu pada perangkat IoT yang dibeli dan digunakan konsumen di rumah. Beberapa perangkat ini sangat berguna, seperti speaker pintar, sistem pemanas pintar, dan penyedot debu robot. Kegunaan perangkat lainnya patut dipertanyakan, seperti keran yang dikendalikan dengan suara, yang membuat Anda tidak dapat mematikannya karena kendali suara tidak dapat mendengar Anda di tengah bunyi air yang mengalir.

Perangkat IoT konsumen memberdayakan orang untuk melakukan lebih banyak hal di lingkungan mereka, terutama 1 miliar orang yang memiliki disabilitas. Penyedot debu robot dapat membantu menjaga lantai tetap bersih bagi orang dengan keterbatasan mobilitas yang tidak dapat menyedot debu sendiri. Oven yang dikendalikan dengan suara memungkinkan orang dengan penglihatan atau kendali motorik terbatas untuk memanaskan oven hanya dengan suara mereka. Monitor kesehatan memungkinkan pasien memantau kondisi kronis mereka sendiri dengan pembaruan yang lebih rutin dan terperinci tentang kondisi mereka. Perangkat ini menjadi begitu umum sehingga anak-anak kecil pun menggunakannya sebagai bagian dari kehidupan sehari-hari. Misalnya, siswa yang belajar secara virtual selama pandemi COVID mengatur pengatur waktu di perangkat rumah pintar untuk melacak tugas sekolah mereka, atau memasang alarm untuk mengingatkan mereka tentang jadwal kelas yang akan datang.

✅ Perangkat IoT konsumen apa yang Anda miliki atau gunakan di rumah?

### IoT Komersial

IoT komersial mencakup penggunaan IoT di tempat kerja. Di lingkungan kantor, sensor keberadaan dan detektor gerak dapat digunakan untuk mengatur pencahayaan dan pemanas agar lampu dan pemanas hanya menyala saat diperlukan, sehingga mengurangi biaya dan emisi karbon. Di pabrik, perangkat IoT dapat memantau bahaya keselamatan, seperti pekerja yang tidak mengenakan helm pelindung atau tingkat kebisingan yang telah mencapai taraf berbahaya. Di toko ritel, perangkat IoT dapat mengukur suhu penyimpanan dingin dan memberi tahu pemilik toko jika suhu lemari es atau freezer berada di luar rentang yang disyaratkan. Perangkat ini juga dapat memantau barang di rak untuk mengarahkan karyawan mengisi kembali produk yang telah terjual. Industri transportasi semakin mengandalkan IoT untuk memantau lokasi kendaraan, melacak jarak tempuh di jalan untuk pungutan penggunaan jalan, melacak jam kerja pengemudi dan kepatuhan terhadap waktu istirahat, atau memberi tahu staf saat kendaraan mendekati depo agar mereka dapat bersiap untuk memuat atau menurunkan barang.

✅ Perangkat IoT komersial apa yang ada di sekolah atau tempat kerja Anda?

### IoT Industri (IIoT)

IoT industri, atau IIoT, adalah penggunaan perangkat IoT untuk mengendalikan dan mengelola mesin dalam skala besar. Cakupannya sangat luas, mulai dari pabrik hingga pertanian digital.

Pabrik menggunakan perangkat IoT dengan berbagai cara. Mesin dapat dipantau menggunakan beberapa sensor untuk melacak hal-hal seperti suhu, getaran, dan kecepatan putaran. Data ini kemudian dapat dipantau agar mesin dapat dihentikan jika beroperasi di luar batas toleransi tertentu—misalnya, jika mesin menjadi terlalu panas, mesin akan dimatikan. Data ini juga dapat dikumpulkan dan dianalisis dari waktu ke waktu untuk melakukan pemeliharaan prediktif. Dalam proses ini, model AI akan memeriksa data menjelang terjadinya kerusakan dan menggunakannya untuk memprediksi kerusakan lain sebelum terjadi.

Pertanian digital penting agar planet ini dapat memberi makan populasi yang terus bertambah, terutama bagi 2 miliar orang di 500 juta rumah tangga yang bergantung pada [pertanian subsisten](https://wikipedia.org/wiki/Subsistence_agriculture). Pertanian digital dapat menggunakan beberapa sensor yang masing-masing berharga beberapa dolar hingga sistem komersial berskala besar. Petani dapat memulai dengan memantau suhu dan menggunakan [akumulasi derajat-hari pertumbuhan](https://wikipedia.org/wiki/Growing_degree-day) untuk memprediksi kapan tanaman siap dipanen. Mereka dapat menghubungkan pemantauan kelembapan tanah ke sistem penyiraman otomatis agar tanaman mendapat air sebanyak yang dibutuhkan, tetapi tidak lebih, sehingga tanaman tidak mengering tanpa membuang-buang air. Petani bahkan melangkah lebih jauh dengan menggunakan drone, data satelit, dan AI untuk memantau pertumbuhan tanaman, penyakit, dan kualitas tanah di lahan pertanian yang sangat luas.

✅ Perangkat IoT lain apa yang dapat membantu petani?

### IoT Infrastruktur

IoT infrastruktur adalah pemantauan dan pengendalian infrastruktur lokal maupun global yang digunakan orang setiap hari.

[Kota pintar](https://wikipedia.org/wiki/Smart_city) adalah kawasan perkotaan yang menggunakan perangkat IoT untuk mengumpulkan data tentang kota dan memanfaatkannya guna meningkatkan pengelolaan kota. Kota-kota ini biasanya dikelola melalui kolaborasi antara pemerintah daerah, akademisi, dan bisnis lokal, dengan memantau dan mengelola berbagai hal, mulai dari transportasi hingga parkir dan polusi. Misalnya, di Kopenhagen, Denmark, polusi udara menjadi perhatian penting bagi penduduk setempat, sehingga polusi diukur dan datanya digunakan untuk memberikan informasi tentang rute bersepeda dan joging dengan udara paling bersih.

[Jaringan listrik pintar](https://wikipedia.org/wiki/Smart_grid) memungkinkan analisis permintaan listrik yang lebih baik dengan mengumpulkan data penggunaan di tingkat masing-masing rumah. Data ini dapat membantu pengambilan keputusan di tingkat negara, termasuk menentukan lokasi pembangunan pembangkit listrik baru, dan di tingkat pribadi dengan memberikan wawasan kepada pengguna tentang berapa banyak listrik yang mereka gunakan, kapan mereka menggunakannya, bahkan saran untuk mengurangi biaya, seperti mengisi daya mobil listrik pada malam hari.

✅ Jika Anda dapat menambahkan perangkat IoT untuk mengukur apa pun di tempat tinggal Anda, apa yang akan Anda ukur?

## Contoh perangkat IoT yang mungkin ada di sekitar Anda

Anda akan terkejut melihat betapa banyaknya perangkat IoT di sekitar Anda. Saya menulis ini dari rumah dan memiliki perangkat-perangkat berikut yang terhubung ke Internet dengan fitur pintar seperti kendali melalui aplikasi, kendali suara, atau kemampuan mengirim data ke ponsel saya:

* Beberapa speaker pintar
* Kulkas, mesin pencuci piring, oven, dan microwave
* Monitor listrik untuk panel surya
* Steker pintar
* Bel pintu video dan kamera keamanan
* Termostat pintar dengan beberapa sensor ruangan pintar
* Pembuka pintu garasi
* Sistem hiburan rumah dan TV yang dikendalikan dengan suara
* Lampu
* Pelacak kebugaran dan kesehatan

Semua jenis perangkat ini memiliki sensor dan/atau aktuator serta terhubung ke Internet. Saya dapat mengetahui dari ponsel apakah pintu garasi saya terbuka, lalu meminta speaker pintar untuk menutupnya. Saya bahkan dapat mengatur pengatur waktu agar pintu menutup secara otomatis jika masih terbuka pada malam hari. Saat bel pintu berbunyi, saya dapat melihat dari ponsel siapa yang datang, di mana pun saya berada di dunia, dan berbicara dengan mereka melalui speaker dan mikrofon yang terpasang di bel pintu. Saya dapat memantau glukosa darah, detak jantung, dan pola tidur, lalu mencari pola dalam data tersebut untuk meningkatkan kesehatan. Saya dapat mengendalikan lampu melalui cloud dan duduk dalam gelap saat koneksi Internet terputus.

---

## 🚀 Tantangan

Buat daftar sebanyak mungkin perangkat IoT yang ada di rumah, sekolah, atau tempat kerja Anda—mungkin jumlahnya lebih banyak dari yang Anda kira!

## Kuis setelah kuliah

[Kuis setelah kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/2)

## Tinjauan & Belajar Mandiri

Cari tahu manfaat dan kegagalan proyek IoT konsumen. Periksa situs berita untuk artikel tentang berbagai masalah yang pernah terjadi, seperti masalah privasi, masalah perangkat keras, atau masalah akibat kurangnya konektivitas.

Beberapa contoh:

* Kunjungi akun Twitter **[Internet of Sh*t](https://twitter.com/internetofshit)** *(peringatan: bahasa kasar)* untuk melihat beberapa contoh bagus kegagalan IoT konsumen.
* [c|net - Apple Watch saya menyelamatkan nyawa saya: 5 orang berbagi kisah mereka](https://www.cnet.com/news/apple-watch-lifesaving-health-features-read-5-peoples-stories/)
* [c|net - Teknisi ADT mengaku bersalah karena bertahun-tahun mengintip rekaman kamera pelanggan](https://www.cnet.com/news/adt-home-security-technician-pleads-guilty-to-spying-on-customer-camera-feeds-for-years/) *(peringatan: voyeurisme tanpa persetujuan)*

## Tugas

[Selidiki sebuah proyek IoT](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->