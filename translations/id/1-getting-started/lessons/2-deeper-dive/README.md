# Menyelami IoT lebih dalam

![Ikhtisar pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/id/lesson-2.324b0580d620c25e.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik gambar untuk melihat versi yang lebih besar.

Pelajaran ini disampaikan sebagai bagian dari [seri Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) dari [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Pelajaran ini disampaikan dalam 2 video — pelajaran berdurasi 1 jam dan sesi tanya jawab selama 1 jam untuk membahas lebih dalam bagian-bagian pelajaran dan menjawab pertanyaan.

[![Pelajaran 2: Menyelami IoT lebih dalam](https://img.youtube.com/vi/t0SySWw3z9M/0.jpg)](https://youtu.be/t0SySWw3z9M)

[![Pelajaran 2: Menyelami IoT lebih dalam — sesi tanya jawab](https://img.youtube.com/vi/tTZYf9EST1E/0.jpg)](https://youtu.be/tTZYf9EST1E)

> 🎥 Klik gambar di atas untuk menonton video

## Kuis sebelum pelajaran

[Kuis sebelum pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/3)

## Pendahuluan

Pelajaran ini membahas lebih dalam beberapa konsep yang dibahas pada pelajaran sebelumnya.

Dalam pelajaran ini kita akan membahas:

* [Komponen aplikasi IoT](#components-of-an-iot-application)
* [Menyelami mikrokontroler lebih dalam](#deeper-dive-into-microcontrollers)
* [Menyelami komputer papan tunggal lebih dalam](#deeper-dive-into-single-board-computers)

## Komponen aplikasi IoT

Dua komponen aplikasi IoT adalah *Internet* dan *benda*. Mari kita bahas kedua komponen ini dengan sedikit lebih terperinci.

### Benda

![Raspberry Pi 4](../../../../../translated_images/id/raspberry-pi-4.fd4590d308c3d456.webp)

Bagian **Benda** dalam IoT merujuk pada perangkat yang dapat berinteraksi dengan dunia fisik. Perangkat ini biasanya berupa komputer kecil berharga murah yang berjalan pada kecepatan rendah dan menggunakan daya rendah — misalnya mikrokontroler sederhana dengan RAM berukuran kilobita (bukan gigabita seperti pada PC) yang hanya berjalan pada beberapa ratus megahertz (bukan gigahertz seperti pada PC), tetapi terkadang menggunakan daya yang sangat kecil sehingga dapat beroperasi selama berminggu-minggu, berbulan-bulan, atau bahkan bertahun-tahun dengan baterai.

Perangkat ini berinteraksi dengan dunia fisik, baik dengan menggunakan sensor untuk mengumpulkan data dari lingkungannya maupun dengan mengendalikan keluaran atau aktuator untuk membuat perubahan fisik. Contoh umumnya adalah termostat pintar — perangkat yang memiliki sensor suhu, cara untuk mengatur suhu yang diinginkan seperti kenop atau layar sentuh, serta sambungan ke sistem pemanas atau pendingin yang dapat diaktifkan saat suhu yang terdeteksi berada di luar rentang yang diinginkan. Sensor suhu mendeteksi bahwa ruangan terlalu dingin, lalu aktuator menyalakan pemanas.

![Diagram yang menunjukkan suhu dan kenop sebagai masukan ke perangkat IoT, serta pengendalian pemanas sebagai keluaran](../../../../../translated_images/id/basic-thermostat.a923217fd1f37e5a.webp)

Ada sangat banyak jenis benda yang dapat berfungsi sebagai perangkat IoT, mulai dari perangkat keras khusus yang mendeteksi satu hal hingga perangkat serbaguna, bahkan ponsel pintar Anda! Ponsel pintar dapat menggunakan sensor untuk mendeteksi keadaan di sekitarnya dan aktuator untuk berinteraksi dengan dunia — misalnya menggunakan sensor GPS untuk mendeteksi lokasi Anda dan speaker untuk memberikan petunjuk arah ke tujuan.

✅ Pikirkan sistem lain di sekitar Anda yang membaca data dari sensor dan menggunakannya untuk mengambil keputusan. Salah satu contohnya adalah termostat pada oven. Bisakah Anda menemukan contoh lainnya?

### Internet

Sisi **Internet** dalam aplikasi IoT terdiri dari aplikasi yang dapat dihubungkan oleh perangkat IoT untuk mengirim dan menerima data, serta aplikasi lain yang dapat memproses data dari perangkat IoT dan membantu menentukan permintaan apa yang harus dikirim ke aktuator perangkat IoT.

Salah satu konfigurasi yang umum adalah menggunakan semacam layanan cloud yang terhubung ke perangkat IoT. Layanan cloud ini menangani hal-hal seperti keamanan, menerima pesan dari perangkat IoT, dan mengirim pesan kembali ke perangkat. Layanan cloud ini kemudian terhubung ke aplikasi lain yang dapat memproses atau menyimpan data sensor, atau menggunakan data sensor bersama data dari sistem lain untuk mengambil keputusan.

Perangkat juga tidak selalu terhubung langsung ke Internet melalui WiFi atau sambungan berkabel. Beberapa perangkat menggunakan jaringan mesh untuk berkomunikasi satu sama lain melalui teknologi seperti Bluetooth, dengan terhubung melalui perangkat hub yang memiliki koneksi Internet.

Dalam contoh termostat pintar, termostat akan terhubung ke layanan cloud melalui WiFi rumah. Termostat mengirimkan data suhu ke layanan cloud ini, lalu data tersebut ditulis ke suatu basis data agar pemilik rumah dapat memeriksa suhu saat ini dan sebelumnya melalui aplikasi ponsel. Layanan lain di cloud akan mengetahui suhu yang diinginkan pemilik rumah, lalu mengirim pesan kembali ke perangkat IoT melalui layanan cloud untuk memberi tahu sistem pemanas agar menyala atau mati.

![Diagram yang menunjukkan suhu dan kenop sebagai masukan ke perangkat IoT, perangkat IoT dengan komunikasi dua arah ke cloud, yang selanjutnya memiliki komunikasi dua arah dengan ponsel, serta pengendalian pemanas sebagai keluaran dari perangkat IoT](../../../../../translated_images/id/mobile-controlled-thermostat.4a994010473d8d6a.webp)

Versi yang lebih pintar bahkan dapat menggunakan AI di cloud dengan data dari sensor lain yang terhubung ke perangkat IoT lain, seperti sensor keberadaan yang mendeteksi ruangan mana yang sedang digunakan, serta data seperti cuaca dan bahkan kalender Anda, untuk menentukan cara mengatur suhu dengan cerdas. Misalnya, pemanas dapat dimatikan jika kalender Anda menunjukkan bahwa Anda sedang berlibur, atau pemanas dapat dimatikan untuk masing-masing ruangan sesuai dengan ruangan yang Anda gunakan, dengan mempelajari data agar semakin akurat seiring waktu.

![Diagram yang menunjukkan beberapa sensor suhu dan kenop sebagai masukan ke perangkat IoT, perangkat IoT dengan komunikasi dua arah ke cloud, yang selanjutnya memiliki komunikasi dua arah dengan ponsel, kalender, dan layanan cuaca, serta pengendalian pemanas sebagai keluaran dari perangkat IoT](../../../../../translated_images/id/smarter-thermostat.a75855f15d2d9e63.webp)

✅ Data lain apa yang dapat membantu membuat termostat yang terhubung ke Internet menjadi lebih pintar?

### IoT di Edge

Meskipun huruf I dalam IoT berarti Internet, perangkat ini tidak harus terhubung ke Internet. Dalam beberapa kasus, perangkat dapat terhubung ke perangkat 'edge' — perangkat gateway yang beroperasi di jaringan lokal Anda sehingga Anda dapat memproses data tanpa melakukan panggilan melalui Internet. Cara ini dapat lebih cepat jika Anda memiliki banyak data atau koneksi Internet yang lambat, memungkinkan Anda beroperasi secara offline saat konektivitas Internet tidak tersedia, seperti di kapal atau di daerah bencana saat menanggapi krisis kemanusiaan, dan memungkinkan Anda menjaga kerahasiaan data. Beberapa perangkat akan memuat kode pemrosesan yang dibuat menggunakan alat cloud, lalu menjalankannya secara lokal untuk mengumpulkan dan menanggapi data tanpa menggunakan koneksi Internet untuk mengambil keputusan.

Salah satu contohnya adalah perangkat rumah pintar seperti Apple HomePod, Amazon Alexa, atau Google Home, yang mendengarkan suara Anda menggunakan model AI yang dilatih di cloud, tetapi dijalankan secara lokal pada perangkat. Perangkat ini akan 'terbangun' saat kata atau frasa tertentu diucapkan, dan baru setelah itu mengirimkan ucapan Anda melalui Internet untuk diproses. Perangkat akan berhenti mengirimkan ucapan pada saat yang tepat, misalnya ketika mendeteksi jeda dalam ucapan Anda. Semua yang Anda ucapkan sebelum membangunkan perangkat dengan kata pemicu, serta semua yang Anda ucapkan setelah perangkat berhenti mendengarkan, tidak akan dikirim melalui Internet ke penyedia perangkat sehingga tetap bersifat pribadi.

✅ Pikirkan skenario lain ketika privasi penting sehingga pemrosesan data sebaiknya dilakukan di edge, bukan di cloud. Sebagai petunjuk — pikirkan perangkat IoT yang dilengkapi kamera atau perangkat pencitraan lainnya.

### Keamanan IoT

Dalam setiap koneksi Internet, keamanan merupakan pertimbangan penting. Ada lelucon lama yang mengatakan bahwa 'S dalam IoT berarti Security' — padahal tidak ada huruf 'S' dalam IoT, yang menyiratkan bahwa IoT tidak aman.

Perangkat IoT terhubung ke layanan cloud, sehingga keamanannya hanya sebaik layanan cloud tersebut — jika layanan cloud Anda mengizinkan perangkat apa pun untuk terhubung, data berbahaya dapat dikirim atau serangan virus dapat terjadi. Hal ini dapat menimbulkan konsekuensi nyata di dunia karena perangkat IoT berinteraksi dengan dan mengendalikan perangkat lain. Misalnya, [worm Stuxnet](https://wikipedia.org/wiki/Stuxnet) memanipulasi katup pada sentrifugal untuk merusaknya. Peretas juga memanfaatkan [keamanan yang lemah untuk mengakses monitor bayi](https://www.npr.org/sections/thetwo-way/2018/06/05/617196788/s-c-mom-says-baby-monitor-was-hacked-experts-say-many-devices-are-vulnerable) dan perangkat pengawasan rumah lainnya.

> 💁 Terkadang perangkat IoT dan perangkat edge beroperasi pada jaringan yang sepenuhnya terisolasi dari Internet untuk menjaga kerahasiaan dan keamanan data. Hal ini dikenal sebagai [isolasi jaringan (air-gapping)](https://wikipedia.org/wiki/Air_gap_(networking)).

## Menyelami mikrokontroler lebih dalam

Pada pelajaran sebelumnya, kita telah memperkenalkan mikrokontroler. Sekarang mari kita bahas lebih dalam.

### CPU

CPU adalah 'otak' mikrokontroler. CPU adalah prosesor yang menjalankan kode Anda dan dapat mengirim serta menerima data dari perangkat apa pun yang terhubung. CPU dapat memiliki satu atau beberapa inti — yang pada dasarnya merupakan satu atau beberapa CPU yang dapat bekerja sama untuk menjalankan kode Anda.

CPU mengandalkan clock yang berdetak jutaan atau miliaran kali per detik. Setiap detak, atau siklus, menyinkronkan tindakan yang dapat dilakukan CPU. Pada setiap detak, CPU dapat menjalankan instruksi dari program, seperti mengambil data dari perangkat eksternal atau melakukan perhitungan matematika. Siklus teratur ini memungkinkan semua tindakan selesai sebelum instruksi berikutnya diproses.

Semakin cepat siklus clock, semakin banyak instruksi yang dapat diproses setiap detik, sehingga CPU bekerja semakin cepat. Kecepatan CPU diukur dalam [Hertz (Hz)](https://wikipedia.org/wiki/Hertz), satuan baku yang berarti 1 Hz sama dengan satu siklus atau detak clock per detik.

> 🎓 Kecepatan CPU sering dinyatakan dalam MHz atau GHz. 1 MHz adalah 1 juta Hz, sedangkan 1 GHz adalah 1 miliar Hz.

> 💁 CPU menjalankan program menggunakan [siklus fetch-decode-execute](https://wikipedia.org/wiki/Instruction_cycle). Pada setiap detak clock, CPU mengambil instruksi berikutnya dari memori, menguraikannya, lalu menjalankannya, misalnya dengan menggunakan unit logika aritmetika (ALU) untuk menjumlahkan 2 angka. Beberapa proses memerlukan beberapa detak untuk dijalankan, sehingga siklus berikutnya baru berjalan pada detak setelah instruksi selesai.

![Siklus fetch-decode-execute yang menunjukkan tahap fetch mengambil instruksi dari program yang tersimpan di RAM, lalu instruksi tersebut diuraikan dan dijalankan oleh CPU](../../../../../translated_images/id/fetch-decode-execute.2fd6f150f6280392.webp)

Mikrokontroler memiliki kecepatan clock yang jauh lebih rendah daripada komputer desktop atau laptop, bahkan daripada sebagian besar ponsel pintar. Misalnya, Wio Terminal memiliki CPU yang berjalan pada 120 MHz atau 120.000.000 siklus per detik.

✅ PC atau Mac rata-rata memiliki CPU dengan beberapa inti yang berjalan pada kecepatan beberapa gigahertz, artinya clock berdetak miliaran kali per detik. Cari tahu kecepatan clock komputer Anda dan bandingkan berapa kali lebih cepat kecepatannya daripada Wio Terminal.

Setiap siklus clock menggunakan daya dan menghasilkan panas. Semakin cepat detaknya, semakin banyak daya yang digunakan dan semakin banyak panas yang dihasilkan. PC memiliki heatsink dan kipas untuk membuang panas; tanpa keduanya, PC akan mengalami panas berlebih dan mati dalam hitungan detik. Mikrokontroler sering kali tidak memiliki keduanya karena suhunya jauh lebih rendah dan karena itu kecepatannya juga jauh lebih rendah. PC menggunakan listrik dari stopkontak atau baterai besar selama beberapa jam, sedangkan mikrokontroler dapat beroperasi selama berhari-hari, berbulan-bulan, atau bahkan bertahun-tahun menggunakan baterai kecil. Mikrokontroler juga dapat memiliki inti yang berjalan pada kecepatan berbeda, beralih ke inti berdaya rendah yang lebih lambat saat beban CPU rendah untuk mengurangi penggunaan daya.

> 💁 Beberapa PC dan Mac mulai menggunakan kombinasi inti berdaya tinggi yang cepat dan inti berdaya rendah yang lebih lambat, dengan beralih di antaranya untuk menghemat baterai. Misalnya, chip M1 pada laptop Apple terbaru dapat beralih antara 4 inti performa dan 4 inti efisiensi untuk mengoptimalkan daya tahan baterai atau kecepatan, bergantung pada tugas yang dijalankan.

✅ Lakukan sedikit riset: pelajari CPU di [artikel CPU Wikipedia](https://wikipedia.org/wiki/Central_processing_unit)

#### Tugas

Pelajari Wio Terminal.

Jika Anda menggunakan Wio Terminal untuk pelajaran ini, coba temukan CPU-nya. Temukan bagian *Ikhtisar Perangkat Keras* di [halaman produk Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) untuk melihat gambar bagian dalamnya, lalu coba temukan CPU melalui jendela plastik bening di bagian belakang.

### Memori

Mikrokontroler biasanya memiliki dua jenis memori — memori program dan memori akses acak (RAM).

Memori program bersifat nonvolatil, artinya apa pun yang ditulis ke dalamnya akan tetap tersimpan saat perangkat tidak mendapat daya. Memori ini menyimpan kode program Anda.

RAM adalah memori yang digunakan program untuk berjalan, yang berisi variabel yang dialokasikan oleh program Anda dan data yang dikumpulkan dari periferal. RAM bersifat volatil; saat daya mati, isinya akan hilang dan program Anda pada dasarnya diatur ulang.

> 🎓 Memori program menyimpan kode Anda dan tetap menyimpannya saat perangkat tidak mendapat daya.

> 🎓 RAM digunakan untuk menjalankan program Anda dan diatur ulang saat perangkat tidak mendapat daya.

Seperti halnya CPU, kapasitas memori pada mikrokontroler jauh lebih kecil dibandingkan PC atau Mac. PC biasa mungkin memiliki RAM sebesar 8 Gigabyte (GB) , atau 8.000.000.000 byte, dengan setiap byte memiliki ruang yang cukup untuk menyimpan satu huruf atau angka dari 0–255. Mikrokontroler hanya memiliki RAM beberapa Kilobyte (KB) , dengan satu kilobyte setara dengan 1.000 byte. Wio Terminal yang disebutkan di atas memiliki RAM 192KB, atau 192.000 byte—lebih dari 40.000 kali lebih kecil daripada PC rata-rata!

Diagram di bawah menunjukkan perbedaan ukuran relatif antara 192KB dan 8GB—titik kecil di tengah mewakili 192KB.

![Perbandingan antara 192KB dan 8GB—lebih dari 40.000 kali lebih besar](../../../../../translated_images/id/ram-comparison.6beb73541b42ac6f.webp)

Penyimpanan program juga lebih kecil daripada PC. PC biasa mungkin memiliki hard drive 500GB untuk penyimpanan program, sedangkan mikrokontroler mungkin hanya memiliki penyimpanan beberapa kilobyte atau mungkin beberapa megabyte (MB) penyimpanan (1MB adalah 1.000KB, atau 1.000.000 byte). Wio Terminal memiliki penyimpanan program 4MB.

✅ Lakukan sedikit riset: Berapa kapasitas RAM dan penyimpanan komputer yang Anda gunakan untuk membaca ini? Bagaimana perbandingannya dengan mikrokontroler?

### Input/Output

Mikrokontroler memerlukan koneksi input (I/O) untuk membaca data dari sensor dan mengirim sinyal kontrol ke aktuator. Biasanya terdapat sejumlah pin input/output (GPIO) yang dapat dikonfigurasi melalui perangkat lunak sebagai input (yaitu menerima sinyal), atau output (mengirim sinyal).

🧠⬅️ Pin input digunakan untuk membaca nilai dari sensor

🧠➡️ Pin output mengirimkan instruksi ke aktuator

✅ Anda akan mempelajari lebih lanjut tentang hal ini dalam pelajaran berikutnya.

#### Tugas

Pelajari Wio Terminal.

Jika Anda menggunakan Wio Terminal untuk pelajaran ini, cari pin GPIO. Temukan bagian *Diagram pinout* di [halaman produk Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) untuk mengetahui fungsi masing-masing pin. Wio Terminal dilengkapi stiker yang dapat ditempel di bagian belakang dan mencantumkan nomor pin, jadi tempelkan sekarang jika belum.

### Ukuran fisik

Mikrokontroler biasanya berukuran kecil. Yang terkecil, [Freescale Kinetis KL03 MCU, cukup kecil untuk masuk ke lekukan bola golf](https://www.edn.com/tiny-arm-cortex-m0-based-mcu-shrinks-package/). CPU dalam PC saja dapat berukuran 40mm x 40mm, belum termasuk heatsink dan kipas yang diperlukan agar CPU dapat beroperasi lebih dari beberapa detik tanpa mengalami panas berlebih—ukurannya jauh lebih besar daripada mikrokontroler utuh. Kit pengembang Wio Terminal yang dilengkapi mikrokontroler, casing, layar, serta berbagai konektor dan komponen tidak jauh lebih besar daripada CPU Intel i9 saja, dan jauh lebih kecil daripada CPU yang dilengkapi heatsink dan kipas!

| Perangkat                          | Ukuran                  |
| ------------------------------- | --------------------- |
| Freescale Kinetis KL03          | 1,6mm x 2mm x 1mm     |
| Wio Terminal                    | 72mm x 57mm x 12mm    |
| CPU Intel i9, heatsink, dan kipas | 136mm x 145mm x 103mm |

### Framework dan sistem operasi

Karena kecepatan dan kapasitas memorinya rendah, mikrokontroler tidak menjalankan sistem operasi (OS) dalam pengertian seperti pada komputer desktop. Sistem operasi yang menjalankan komputer Anda (Windows, Linux, atau macOS) memerlukan banyak memori dan daya pemrosesan untuk menjalankan tugas-tugas yang sama sekali tidak diperlukan oleh mikrokontroler. Ingat, mikrokontroler biasanya diprogram untuk menjalankan satu atau beberapa tugas yang sangat spesifik, tidak seperti komputer serbaguna seperti PC atau Mac yang perlu mendukung antarmuka pengguna, memutar musik atau film, menyediakan alat untuk menulis dokumen atau kode, memainkan game, atau menjelajahi Internet.

Untuk memprogram mikrokontroler tanpa OS, Anda memerlukan alat yang memungkinkan Anda membangun kode agar dapat dijalankan oleh mikrokontroler, menggunakan API yang dapat berkomunikasi dengan periferal apa pun. Setiap mikrokontroler berbeda, jadi produsen biasanya mendukung framework standar yang memungkinkan Anda mengikuti “resep” standar untuk membangun kode dan menjalankannya di mikrokontroler apa pun yang mendukung framework tersebut.

Anda dapat memprogram mikrokontroler menggunakan OS—sering disebut sistem operasi waktu nyata (RTOS), karena sistem ini dirancang untuk menangani pengiriman data ke dan dari periferal secara waktu nyata. Sistem operasi ini sangat ringan dan menyediakan fitur seperti:

* Multithreading, yang memungkinkan kode Anda menjalankan lebih dari satu blok kode pada saat yang sama, baik pada beberapa inti maupun secara bergantian pada satu inti
* Jaringan untuk memungkinkan komunikasi melalui Internet dengan aman
* Komponen antarmuka pengguna grafis (GUI) untuk membangun antarmuka pengguna (UI) pada perangkat yang memiliki layar.

✅ Bacalah tentang beberapa RTOS: [Azure RTOS](https://azure.microsoft.com/services/rtos/?WT.mc_id=academic-17441-jabenn), [FreeRTOS](https://www.freertos.org), [Zephyr](https://www.zephyrproject.org)

#### Arduino

![Logo Arduino](../../../../../images/arduino-logo.svg)

[Arduino](https://www.arduino.cc) mungkin merupakan framework mikrokontroler paling populer, khususnya di kalangan pelajar, penghobi, dan pembuat. Arduino adalah platform elektronik sumber terbuka yang menggabungkan perangkat lunak dan perangkat keras. Anda dapat membeli papan yang kompatibel dengan Arduino dari Arduino sendiri atau produsen lain, lalu menulis kode menggunakan framework Arduino.

Kode untuk papan Arduino ditulis dalam C atau C++. Dengan menggunakan C/C++ memungkinkan kode Anda dikompilasi menjadi sangat kecil dan berjalan cepat, sesuatu yang diperlukan pada perangkat dengan sumber daya terbatas seperti mikrokontroler. Bagian inti aplikasi Arduino disebut sketch dan merupakan kode C/C++ dengan 2 fungsi— `setup` dan `loop`. Saat papan dinyalakan, kode framework Arduino akan menjalankan `setup` fungsi sekali, lalu menjalankan `loop` fungsi berulang kali, terus-menerus hingga daya dimatikan.

Anda menulis kode pengaturan di dalam `setup` fungsi, seperti menghubungkan ke WiFi dan layanan cloud atau menginisialisasi pin untuk input dan output. Kode loop Anda kemudian akan berisi kode pemrosesan, seperti membaca data dari sensor dan mengirimkan nilainya ke cloud. Biasanya Anda menyertakan jeda dalam setiap loop. Misalnya, jika Anda hanya ingin data sensor dikirim setiap 10 detik, tambahkan jeda 10 detik di akhir loop agar mikrokontroler dapat tidur untuk menghemat daya, lalu menjalankan loop lagi 10 detik kemudian jika diperlukan.

![Sketch arduino yang menjalankan setup terlebih dahulu, lalu menjalankan loop berulang kali](../../../../../translated_images/id/arduino-sketch.79590cb837ff7a7c.webp)

✅ Arsitektur program ini dikenal sebagai *loop peristiwa* atau *loop pesan*. Banyak aplikasi menggunakan arsitektur ini di balik layar, dan ini merupakan standar untuk sebagian besar aplikasi desktop yang berjalan pada OS seperti Windows, macOS, atau Linux. Arsitektur ini `loop` mendengarkan pesan dari komponen antarmuka pengguna seperti tombol, atau perangkat seperti papan ketik, lalu meresponsnya. Anda dapat membaca lebih lanjut di [artikel tentang loop peristiwa](https://wikipedia.org/wiki/Event_loop).

Arduino menyediakan pustaka standar untuk berinteraksi dengan mikrokontroler dan pin I/O, dengan implementasi berbeda di balik layar agar dapat dijalankan pada berbagai mikrokontroler. Misalnya, [`delay` fungsi](https://www.arduino.cc/reference/en/language/functions/time/delay/) akan menjeda program selama jangka waktu tertentu, [`digitalRead` fungsi](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalread/) akan membaca nilai `HIGH` atau `LOW` dari pin yang diberikan, apa pun papan yang digunakan untuk menjalankan kode. Pustaka standar ini memungkinkan kode Arduino yang ditulis untuk satu papan dikompilasi ulang untuk papan Arduino lainnya dan tetap berjalan, asalkan pin-nya sama dan papan-papan tersebut mendukung fitur yang sama.

Tersedia ekosistem besar pustaka Arduino pihak ketiga yang memungkinkan Anda menambahkan fitur ke proyek Arduino, seperti menggunakan sensor dan aktuator atau menghubungkan ke layanan IoT cloud.

##### Tugas

Pelajari Wio Terminal.

Jika Anda menggunakan Wio Terminal untuk pelajaran ini, baca kembali kode yang Anda tulis pada pelajaran sebelumnya. Temukan `setup` dan `loop` fungsi. Pantau keluaran serial untuk melihat fungsi loop dipanggil berulang kali. Coba tambahkan kode ke `setup` fungsi untuk menulis ke port serial dan amati bahwa kode ini hanya dipanggil sekali setiap kali Anda memulai ulang. Coba mulai ulang perangkat menggunakan sakelar daya di sisi perangkat untuk melihat bahwa fungsi ini dipanggil setiap kali perangkat dimulai ulang.

## Penjelasan lebih mendalam tentang komputer papan tunggal

Pada pelajaran sebelumnya, kita memperkenalkan komputer papan tunggal. Sekarang mari kita pelajari lebih dalam.

### Raspberry Pi

![Logo Raspberry Pi](../../../../../translated_images/id/raspberry-pi-logo.4efaa16605cee054.webp)

The [Raspberry Pi Foundation](https://www.raspberrypi.org) adalah badan amal dari Inggris yang didirikan pada 2009 untuk mempromosikan pembelajaran ilmu komputer, terutama di tingkat sekolah. Sebagai bagian dari misi ini, mereka mengembangkan komputer papan tunggal bernama Raspberry Pi. Raspberry Pi saat ini tersedia dalam 3 varian—versi ukuran penuh, Pi Zero yang lebih kecil, dan modul komputasi yang dapat dipasang ke dalam perangkat IoT akhir Anda.

![Raspberry Pi 4](../../../../../translated_images/id/raspberry-pi-4.fd4590d308c3d456.webp)

Versi terbaru Raspberry Pi ukuran penuh adalah Raspberry Pi 4B. Perangkat ini memiliki CPU (4 inti) yang berjalan pada 1,5GHz, RAM 2, 4, atau 8GB, ethernet gigabit, WiFi, 2 port HDMI yang mendukung layar 4K, port keluaran audio dan video komposit, serta port USB (2 USB 2.0, 2 USB 3.0), 40 pin GPIO, konektor kamera untuk modul kamera Raspberry Pi, dan slot kartu SD. Semua ini ada pada papan berukuran 88mm x 58mm x 19,5mm dan ditenagai catu daya USB-C 3A. Harganya mulai dari US$35, jauh lebih murah daripada PC atau Mac.

> 💁 Ada juga Pi400, komputer serbaguna dengan Pi4 yang terpasang di dalam papan ketik.

![Raspberry Pi Zero](../../../../../translated_images/id/raspberry-pi-zero.f7a4133e1e7d54bb.webp)

Pi Zero jauh lebih kecil dan menggunakan daya lebih rendah. Perangkat ini memiliki CPU 1GHz satu inti, RAM 512MB, WiFi (pada model Zero W), satu port HDMI, satu port micro-USB, 40 pin GPIO, konektor kamera untuk modul kamera Raspberry Pi, dan slot kartu SD. Ukurannya 65mm x 30mm x 5mm dan konsumsi dayanya sangat rendah. Harga Zero adalah US$5, sedangkan versi W dengan WiFi berharga US$10.

> 🎓 CPU pada kedua perangkat ini menggunakan prosesor ARM, berbeda dengan prosesor Intel/AMD x86 atau x64 yang terdapat di sebagian besar PC dan Mac. Prosesor ini serupa dengan CPU yang terdapat pada beberapa mikrokontroler, serta hampir semua ponsel, Microsoft Surface X, dan Mac Apple baru yang berbasis Apple Silicon.

Semua varian Raspberry Pi menjalankan versi Debian Linux bernama Raspberry Pi OS. OS ini tersedia dalam versi lite tanpa desktop, yang cocok untuk proyek “headless” yang tidak memerlukan layar, atau versi lengkap dengan lingkungan desktop lengkap yang mencakup peramban web, aplikasi perkantoran, alat pemrograman, dan game. Karena OS ini merupakan versi Debian Linux, Anda dapat memasang aplikasi atau alat apa pun yang berjalan di Debian dan dibuat untuk prosesor ARM di dalam Pi.

#### Tugas

Pelajari Raspberry Pi.

Jika Anda menggunakan Raspberry Pi untuk pelajaran ini, pelajari berbagai komponen perangkat keras pada papan tersebut.

* Anda dapat menemukan detail tentang prosesor yang digunakan di [halaman dokumentasi perangkat keras Raspberry Pi](https://www.raspberrypi.org/documentation/hardware/raspberrypi/). Pelajari prosesor yang digunakan pada Pi Anda.
* Temukan pin GPIO. Baca lebih lanjut tentang pin tersebut di [dokumentasi GPIO Raspberry Pi](https://www.raspberrypi.org/documentation/hardware/raspberrypi/gpio/README.md). Gunakan [panduan penggunaan pin GPIO](https://www.raspberrypi.org/documentation/usage/gpio/README.md) untuk mengenali berbagai pin pada Pi Anda.

### Memprogram komputer papan tunggal

Komputer papan tunggal adalah komputer lengkap yang menjalankan OS lengkap. Artinya, ada banyak bahasa pemrograman, framework, dan alat yang dapat Anda gunakan untuk memprogramnya, tidak seperti mikrokontroler yang bergantung pada dukungan framework seperti Arduino untuk papannya. Sebagian besar bahasa pemrograman memiliki pustaka yang dapat mengakses pin GPIO untuk mengirim dan menerima data dari sensor dan aktuator.

✅ Bahasa pemrograman apa yang Anda kuasai? Apakah bahasa tersebut didukung di Linux?

Bahasa pemrograman yang paling umum untuk membuat aplikasi IoT pada Raspberry Pi adalah Python. Tersedia ekosistem perangkat keras yang sangat besar untuk Pi, dan hampir semua perangkat tersebut menyertakan kode terkait yang diperlukan agar dapat digunakan sebagai pustaka Python. Sebagian ekosistem ini berbasis “hat”—disebut demikian karena dipasang di atas Pi seperti topi dan dihubungkan ke soket besar yang terhubung ke 40 pin GPIO. Hat ini menyediakan kemampuan tambahan, seperti layar, sensor, mobil kendali jarak jauh, atau adaptor yang memungkinkan Anda menyambungkan sensor menggunakan kabel standar

### Penggunaan komputer papan tunggal dalam penerapan IoT profesional

Komputer papan tunggal digunakan untuk penerapan IoT profesional, bukan hanya sebagai kit pengembangan. Perangkat ini dapat menjadi cara ampuh untuk mengendalikan perangkat keras dan menjalankan tugas kompleks seperti menjalankan model pembelajaran mesin. Sebagai contoh, ada sebuah [Raspberry Pi 4 compute module](https://www.raspberrypi.org/blog/raspberry-pi-compute-module-4/) yang menyediakan seluruh kemampuan Raspberry Pi 4, tetapi dalam bentuk yang ringkas dan lebih murah tanpa sebagian besar port, serta dirancang untuk dipasang ke perangkat keras khusus.

---

## 🚀 Tantangan

Tantangan pada pelajaran sebelumnya adalah membuat daftar sebanyak mungkin perangkat IoT yang ada di rumah, sekolah, atau tempat kerja Anda. Untuk setiap perangkat dalam daftar ini, menurut Anda apakah perangkat tersebut dibuat dengan mikrokontroler atau komputer papan tunggal, atau bahkan gabungan keduanya?

## Kuis setelah kuliah

[Kuis setelah kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/4)

## Tinjauan & Belajar Mandiri

* Bacalah [panduan memulai Arduino](https://www.arduino.cc/en/Guide/Introduction) untuk lebih memahami platform Arduino.
* Bacalah [pengantar Raspberry Pi 4](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/) untuk mempelajari lebih lanjut tentang Raspberry Pi.
* Pelajari lebih lanjut beberapa konsep dan akronim dalam artikel [Apa Itu CPU, MPU, MCU, dan GPU? di Electrical Engineering Journal](https://www.eejournal.com/article/what-the-faq-are-cpus-mpus-mcus-and-gpus/).

✅ Gunakan panduan ini, bersama dengan biaya yang ditampilkan melalui tautan di [panduan perangkat keras](../../../hardware.md) untuk menentukan platform perangkat keras yang ingin Anda gunakan, atau apakah Anda lebih memilih menggunakan perangkat virtual.

## Tugas

[Bandingkan dan uraikan perbedaan antara mikrokontroler dan komputer papan tunggal](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->