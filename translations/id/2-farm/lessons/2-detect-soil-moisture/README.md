# Mendeteksi kelembapan tanah

![Gambaran umum pelajaran ini dalam bentuk catatan sketsa](../../../../../translated_images/id/lesson-6.3e493b60eee85adc.webp)

> Catatan sketsa oleh [Nitya Narasimhan](https://github.com/nitya). Klik gambar untuk melihat versi yang lebih besar.

Pelajaran ini diajarkan sebagai bagian dari [seri IoT untuk Pemula Proyek 2 - Pertanian Digital](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) dari [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Sensor kelembapan tanah dan pertanian digital](https://img.youtube.com/vi/ZzpTu3x4c6M/0.jpg)](https://youtu.be/ZzpTu3x4c6M)

## Kuis sebelum pelajaran

[Kuis sebelum pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/11)

## Pendahuluan

Pada pelajaran terakhir, kita membahas cara mengukur properti lingkungan dan menggunakannya untuk memprediksi pertumbuhan tanaman. Suhu dapat dikendalikan, tetapi hal itu mahal karena memerlukan lingkungan yang terkendali. Properti lingkungan yang paling mudah dikendalikan untuk tanaman adalah air - sesuatu yang dikendalikan setiap hari, mulai dari sistem irigasi skala besar hingga anak-anak kecil yang menyiram kebun mereka dengan penyiram tanaman.

![Seorang anak menyiram kebun](../../../../../translated_images/id/child-watering-garden.9a5d3f1bfe6d0d8d.webp)

Dalam pelajaran ini, Anda akan belajar tentang mengukur kelembapan tanah, dan pada pelajaran berikutnya Anda akan belajar cara mengendalikan sistem penyiraman otomatis. Pelajaran ini memperkenalkan sensor ketiga; Anda telah menggunakan sensor cahaya dan sensor suhu, jadi dalam pelajaran ini Anda juga akan belajar lebih banyak tentang cara sensor dan aktuator berkomunikasi dengan perangkat IoT, agar lebih memahami bagaimana sensor kelembapan tanah dapat mengirimkan data ke perangkat IoT.

Dalam pelajaran ini, kita akan membahas:

* [Kelembapan tanah](#soil-moisture)
* [Cara sensor berkomunikasi dengan perangkat IoT](#how-sensors-communicate-with-iot-devices)
* [Mengukur tingkat kelembapan tanah](#measure-the-moisture-levels-in-soil)
* [Kalibrasi sensor](#sensor-calibration)

## Kelembapan tanah

Tanaman membutuhkan air untuk tumbuh. Mereka menyerap air di seluruh bagian tanaman, dengan sebagian besar diserap oleh sistem akar. Air digunakan oleh tanaman untuk tiga hal:

* [Fotosintesis](https://wikipedia.org/wiki/Photosynthesis) - tanaman menciptakan reaksi kimia dengan air, karbon dioksida, dan cahaya untuk menghasilkan karbohidrat dan oksigen.
* [Transpirasi](https://wikipedia.org/wiki/Transpiration) - tanaman menggunakan air untuk difusi karbon dioksida dari udara ke dalam tanaman melalui pori-pori pada daun. Proses ini juga mengedarkan nutrisi ke seluruh tanaman dan mendinginkannya, mirip dengan cara manusia berkeringat.
* Struktur - tanaman juga membutuhkan air untuk menjaga strukturnya - kandungan airnya 90% (berbeda dengan manusia yang hanya 60%), dan air ini menjaga sel-sel tetap kaku. Jika tanaman tidak mendapatkan cukup air, tanaman akan layu dan akhirnya mati.

![Air diserap melalui akar tanaman lalu diedarkan ke seluruh tanaman, dan digunakan untuk fotosintesis serta struktur tanaman](../../../../../translated_images/id/transpiration.b735aa34e4372e65.webp)

✅ Cari tahu: berapa banyak air yang hilang melalui transpirasi?

Sistem akar menyediakan air dari kelembapan di dalam tanah tempat tanaman tumbuh. Jika air di dalam tanah terlalu sedikit, tanaman tidak dapat menyerap cukup air untuk tumbuh; jika air terlalu banyak, akar tidak dapat menyerap cukup oksigen yang dibutuhkan untuk berfungsi. Akibatnya, akar akan mati dan tanaman tidak mampu memperoleh cukup nutrisi untuk bertahan hidup.

Agar tanaman tumbuh sebaik mungkin, petani perlu memastikan tanah tidak terlalu basah dan tidak terlalu kering. Perangkat IoT dapat membantu dengan mengukur kelembapan tanah, sehingga petani hanya menyiram saat dibutuhkan.

### Cara mengukur kelembapan tanah

Ada berbagai jenis sensor yang dapat digunakan untuk mengukur kelembapan tanah:

* Resistif - sensor resistif memiliki 2 probe yang ditancapkan ke dalam tanah. Arus listrik dikirim ke satu probe, lalu diterima oleh probe lainnya. Sensor kemudian mengukur resistansi tanah - mengukur seberapa besar arus berkurang pada probe kedua. Air merupakan penghantar listrik yang baik, sehingga semakin tinggi kandungan air di dalam tanah, semakin rendah resistansinya.

    ![Sensor kelembapan tanah resistif](../../../../../translated_images/id/resistive-soil-moisture-sensor.728a138a3d109e06.webp)

    > 💁 Anda dapat membuat sensor kelembapan tanah resistif menggunakan dua potong logam, seperti paku, yang dipisahkan beberapa sentimeter, lalu mengukur resistansi di antara keduanya menggunakan multimeter.

* Kapasitif - sensor kelembapan kapasitif mengukur jumlah muatan listrik yang dapat disimpan di antara pelat listrik positif dan negatif, atau [kapasitansi](https://wikipedia.org/wiki/Capacitance). Kapasitansi tanah berubah seiring perubahan tingkat kelembapannya, dan perubahan ini dapat dikonversi menjadi tegangan yang dapat diukur oleh perangkat IoT. Semakin basah tanah, semakin rendah tegangan yang dihasilkan.

    ![Sensor kelembapan tanah kapasitif](../../../../../translated_images/id/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

Keduanya adalah sensor analog yang menghasilkan tegangan untuk menunjukkan kelembapan tanah. Jadi, bagaimana tegangan ini sampai ke kode Anda? Sebelum melanjutkan membahas sensor-sensor ini, mari kita lihat cara sensor dan aktuator berkomunikasi dengan perangkat IoT.

## Cara sensor berkomunikasi dengan perangkat IoT

Sejauh ini dalam pelajaran-pelajaran ini, Anda telah mempelajari sejumlah sensor dan aktuator, yang berkomunikasi dengan kit pengembangan IoT Anda jika Anda mengerjakan lab perangkat keras fisik. Namun, bagaimana komunikasi ini berlangsung? Bagaimana pengukuran resistansi dari sensor kelembapan tanah menjadi angka yang dapat Anda gunakan dalam kode?

Untuk berkomunikasi dengan sebagian besar sensor dan aktuator, Anda memerlukan perangkat keras dan protokol komunikasi - yaitu cara yang terdefinisi dengan baik untuk mengirim dan menerima data. Misalnya, sensor kelembapan tanah kapasitif:

* Bagaimana sensor ini terhubung ke perangkat IoT?
* Jika sensor mengukur tegangan yang merupakan sinyal analog, sensor memerlukan ADC untuk membuat representasi digital dari nilainya, dan nilai ini dikirim sebagai tegangan yang berganti-ganti untuk mengirimkan 0 dan 1 - tetapi berapa lama setiap bit dikirim?
* Jika sensor mengembalikan nilai digital, nilainya berupa aliran 0 dan 1; sekali lagi, berapa lama setiap bit dikirim?
* Jika tegangan tinggi selama 0,1 detik, apakah itu satu bit 1, atau 2 bit 1 berurutan, atau 10?
* Di titik mana angka dimulai? Apakah `00001101` 25, atau 5 bit pertama merupakan akhir dari nilai sebelumnya?

Perangkat keras menyediakan konektivitas fisik yang digunakan untuk mengirimkan data, sedangkan protokol komunikasi yang berbeda memastikan data dikirim atau diterima dengan cara yang benar agar dapat ditafsirkan.

### Pin General Purpose Input Output (GPIO)

GPIO adalah sekumpulan pin yang dapat Anda gunakan untuk menghubungkan perangkat keras ke perangkat IoT, dan biasanya tersedia pada kit pengembangan IoT seperti Raspberry Pi atau Wio Terminal. Anda dapat menggunakan berbagai protokol komunikasi yang dibahas di bagian ini melalui pin GPIO. Beberapa pin GPIO menyediakan tegangan, biasanya 3.3V atau 5V, beberapa pin merupakan ground, dan pin lainnya dapat diatur secara terprogram untuk mengirimkan tegangan (output) atau menerima tegangan (input).

> 💁 Rangkaian listrik harus menghubungkan tegangan ke ground melalui rangkaian apa pun yang Anda gunakan. Anda dapat menganggap tegangan sebagai terminal positif (+ve) baterai dan ground sebagai terminal negatif (-ve).

Anda dapat menggunakan pin GPIO secara langsung dengan beberapa sensor dan aktuator digital saat Anda hanya memerlukan nilai hidup atau mati - hidup disebut tinggi, dan mati disebut rendah. Beberapa contohnya:

* Tombol. Anda dapat menghubungkan tombol di antara pin 5V dan pin yang disetel sebagai input. Saat tombol ditekan, rangkaian antara pin 5V, melalui tombol, hingga pin input akan tersambung. Dari kode, Anda dapat membaca tegangan pada pin input; jika tinggi (5V), tombol ditekan, dan jika rendah (0v), tombol tidak ditekan. Ingat, tegangan sebenarnya tidak dibaca; sebagai gantinya, Anda mendapatkan sinyal digital 1 atau 0, tergantung apakah tegangan berada di atas ambang batas atau tidak.

    ![Tombol menerima 5 volt. Saat tidak ditekan, tombol menghasilkan 0 volt, atau 0; saat ditekan, tombol menghasilkan 5 volt, atau 1](../../../../../translated_images/id/button-with-digital.3749edea8eb885af.webp)

* LED. Anda dapat menghubungkan LED di antara pin output dan pin ground (dengan menggunakan resistor, jika tidak, LED akan terbakar). Dari kode, Anda dapat menyetel pin output ke tinggi sehingga pin tersebut mengirimkan 3.3V, membentuk rangkaian dari pin 3.3V, melalui LED, hingga pin ground. LED akan menyala.

    ![LED menerima sinyal 0 (3.3V), yang menyalakan LED. Jika LED menerima 0 (0v), LED tidak menyala.](../../../../../translated_images/id/led-digital-control.13b9be14077ea49f.webp)

Untuk sensor yang lebih canggih, Anda dapat menggunakan pin GPIO untuk mengirim dan menerima data digital secara langsung dengan sensor dan aktuator digital, atau melalui papan pengendali dengan ADC dan DAC untuk berkomunikasi dengan sensor dan aktuator analog.

> 💁 Jika Anda menggunakan Raspberry Pi untuk lab ini, Grove Base Hat memiliki perangkat keras untuk mengonversi sinyal sensor analog menjadi digital agar dapat dikirim melalui GPIO.

✅ Jika Anda memiliki perangkat IoT dengan pin GPIO, temukan pin tersebut dan cari diagram yang menunjukkan pin mana yang merupakan tegangan, ground, atau dapat diprogram.

### Pin analog

Beberapa perangkat, seperti perangkat Arduino, menyediakan pin analog. Pin ini sama seperti pin GPIO, tetapi alih-alih hanya mendukung sinyal digital, pin ini memiliki ADC untuk mengonversi rentang tegangan menjadi nilai numerik. Biasanya ADC memiliki resolusi 10-bit, yang berarti ADC mengonversi tegangan menjadi nilai 0-1,023.

Misalnya, pada papan 3.3V, jika sensor menghasilkan 3.3V, nilai yang dikembalikan adalah 1,023. Jika tegangan yang dihasilkan adalah 1.65v, nilai yang dikembalikan adalah 511.

![Sensor kelembapan tanah menghasilkan 3.3V dan mengembalikan 1.65v, atau pembacaan 511](../../../../../translated_images/id/analog-sensor-voltage.3b6f315392247399.webp)

> 💁 Kembali ke lampu malam - pelajaran 3, sensor cahaya mengembalikan nilai dari 0-1,023. Jika Anda menggunakan Wio Terminal, sensor terhubung ke pin analog. Jika Anda menggunakan Raspberry Pi, sensor terhubung ke pin analog pada base hat yang memiliki ADC terintegrasi untuk berkomunikasi melalui pin GPIO. Perangkat virtual diatur untuk mengirim nilai dari 0-1,023 guna menyimulasikan pin analog.

Sensor kelembapan tanah bergantung pada tegangan, sehingga menggunakan pin analog dan menghasilkan nilai dari 0-1,023.

### Inter Integrated Circuit  (I<sup>2</sup>C)

I<sup>2</sup>C, dibaca *I-kuadrat-C*, adalah protokol multi-pengendali, multi-periferal, yang memungkinkan setiap perangkat yang terhubung bertindak sebagai pengendali atau periferal yang berkomunikasi melalui bus I<sup>2</sup>C (sebutan untuk sistem komunikasi yang mentransfer data). Data dikirim sebagai paket beralamat, dengan setiap paket berisi alamat perangkat terhubung yang dituju.

> 💁 Model ini sebelumnya disebut master/slave, tetapi istilah tersebut mulai ditinggalkan karena kaitannya dengan perbudakan. [Open Source Hardware Association telah mengadopsi istilah pengendali/periferal](https://www.oshwa.org/a-resolution-to-redefine-spi-signal-names/), tetapi Anda mungkin masih menjumpai rujukan ke istilah lama.

Perangkat memiliki alamat yang digunakan saat terhubung ke bus I<sup>2</sup>C, dan biasanya alamat ini dikodekan tetap pada perangkat. Misalnya, setiap jenis sensor Grove dari Seeed memiliki alamat yang sama, sehingga semua sensor cahaya memiliki alamat yang sama, dan semua tombol memiliki alamat yang sama, yang berbeda dari alamat sensor cahaya. Beberapa perangkat memiliki cara untuk mengubah alamatnya, dengan mengubah pengaturan jumper atau menyolder pin secara bersamaan.

Bus I<sup>2</sup>C terdiri dari 2 kabel utama, beserta 2 kabel daya:

| Kabel | Nama | Deskripsi |
| ---- | --------- | ----------- |
| SDA | Data Serial | Kabel ini digunakan untuk mengirim data antarperangkat. |
| SCL | Jam Serial | Kabel ini mengirimkan sinyal jam dengan kecepatan yang ditentukan oleh pengendali. |
| VCC | Kolektor umum tegangan | Catu daya untuk perangkat. Kabel ini terhubung ke kabel SDA dan SCL untuk memasok daya melalui resistor pull-up yang mematikan sinyal saat tidak ada perangkat yang menjadi pengendali. |
| GND | Ground | Kabel ini menyediakan ground bersama untuk rangkaian listrik. |

![Bus I2C dengan 3 perangkat terhubung ke kabel SDA dan SCL, yang berbagi kabel ground yang sama](../../../../../translated_images/id/i2c.83da845dde02256b.webp)

Untuk mengirim data, sebuah perangkat akan mengeluarkan kondisi mulai untuk menunjukkan bahwa perangkat siap mengirim data. Perangkat tersebut kemudian menjadi pengendali. Pengendali lalu mengirimkan alamat perangkat yang ingin diajak berkomunikasi, beserta keterangan apakah ingin membaca atau menulis data. Setelah data dikirimkan, pengendali mengirimkan kondisi berhenti untuk menunjukkan bahwa proses telah selesai. Setelah itu, perangkat lain dapat menjadi pengendali dan mengirim atau menerima data.

I<sup>2</sup>C memiliki batas kecepatan, dengan 3 mode berbeda yang berjalan pada kecepatan tetap. Yang tercepat adalah mode Kecepatan Tinggi dengan kecepatan maksimum 3.4Mbps (megabit per detik), meskipun sangat sedikit perangkat yang mendukung kecepatan tersebut. Misalnya, Raspberry Pi terbatas pada mode cepat dengan kecepatan 400Kbps (kilobit per detik). Mode standar berjalan pada 100Kbps.

> 💁 Jika Anda menggunakan Raspberry Pi dengan Grove Base hat sebagai perangkat keras IoT, Anda akan melihat sejumlah soket I<sup>2</sup>C pada papan yang dapat digunakan untuk berkomunikasi dengan sensor I<sup>2</sup>C. Sensor Grove analog juga menggunakan I<sup>2</sup>C dengan ADC untuk mengirim nilai analog sebagai data digital, jadi sensor cahaya yang Anda gunakan menyimulasikan pin analog, dengan nilainya dikirim melalui I<sup>2</sup>C karena Raspberry Pi hanya mendukung pin digital.

### Universal asynchronous receiver-transmitter (UART)

UART melibatkan sirkuit fisik yang memungkinkan dua perangkat berkomunikasi. Setiap perangkat memiliki 2 pin komunikasi - transmit (Tx) dan receive (Rx), dengan pin Tx dari perangkat pertama terhubung ke pin Rx perangkat kedua, dan pin Tx dari perangkat kedua terhubung ke pin Rx perangkat pertama. Ini memungkinkan data dikirim ke kedua arah.

* Perangkat 1 mengirimkan data dari pin Tx-nya, yang diterima oleh perangkat 2 pada pin Rx-nya
* Perangkat 1 menerima data pada pin Rx-nya yang dikirimkan oleh perangkat 2 dari pin Tx-nya

![UART dengan pin Tx pada satu chip terhubung ke pin Rx pada chip lain, dan sebaliknya](../../../../../translated_images/id/uart.d0dbd3fb9e3728c6.webp)

> 🎓 Data dikirim satu bit pada satu waktu, dan ini dikenal sebagai komunikasi *serial*. Sebagian besar sistem operasi dan mikrokontroler memiliki *port serial*, yaitu koneksi yang dapat mengirim dan menerima data serial yang tersedia untuk kode Anda.

Perangkat UART memiliki [baud rate](https://wikipedia.org/wiki/Symbol_rate) (juga dikenal sebagai laju simbol), yaitu kecepatan data dikirim dan diterima dalam bit per detik. Baud rate yang umum adalah 9.600, yang berarti 9.600 bit (0 dan 1) data dikirim setiap detik.

UART menggunakan bit mulai dan berhenti - yaitu mengirim bit mulai untuk menunjukkan bahwa perangkat akan segera mengirim satu byte (8 bit) data, lalu bit berhenti setelah mengirim 8 bit tersebut.

Kecepatan UART bergantung pada perangkat keras, tetapi bahkan implementasi tercepat pun tidak melebihi 6,5 Mbps (megabit per detik, atau jutaan bit, 0 atau 1, yang dikirim per detik).

Anda dapat menggunakan UART melalui pin GPIO - Anda dapat menetapkan satu pin sebagai Tx dan pin lainnya sebagai Rx, lalu menghubungkannya ke perangkat lain.

> 💁 Jika Anda menggunakan Raspberry Pi dengan Grove Base hat sebagai perangkat keras IoT, Anda akan melihat soket UART pada papan yang dapat digunakan untuk berkomunikasi dengan sensor yang menggunakan protokol UART.

### Serial Peripheral Interface (SPI)

SPI dirancang untuk berkomunikasi dalam jarak pendek, seperti pada mikrokontroler yang berkomunikasi dengan perangkat penyimpanan seperti memori flash. SPI didasarkan pada model pengontrol/periferal dengan satu pengontrol (biasanya prosesor perangkat IoT) yang berinteraksi dengan beberapa periferal. Pengontrol mengendalikan semuanya dengan memilih periferal serta mengirim atau meminta data.

> 💁 Seperti I<sup>2</sup>C, istilah pengontrol dan periferal merupakan perubahan terbaru, jadi Anda mungkin masih melihat istilah yang lebih lama digunakan.

Pengontrol SPI menggunakan 3 kabel, ditambah 1 kabel tambahan untuk setiap periferal. Periferal menggunakan 4 kabel. Kabel-kabel tersebut adalah:

| Kabel | Nama | Deskripsi |
| ---- | --------- | ----------- |
| COPI | Output Pengontrol, Input Periferal | Kabel ini digunakan untuk mengirim data dari pengontrol ke periferal. |
| CIPO | Input Pengontrol, Output periferal | Kabel ini digunakan untuk mengirim data dari periferal ke pengontrol. |
| SCLK | Jam Serial | Kabel ini mengirim sinyal jam pada laju yang ditetapkan oleh pengontrol. |
| CS   | Pemilih Chip | Pengontrol memiliki beberapa kabel, satu untuk setiap periferal, dan setiap kabel terhubung ke kabel CS pada periferal yang sesuai. |

![SPI dengan satu pengontrol dan dua periferal](../../../../../translated_images/id/spi.297431d6f98b386b.webp)

Kabel CS digunakan untuk mengaktifkan satu periferal pada satu waktu, yang berkomunikasi melalui kabel COPI dan CIPO. Saat pengontrol perlu beralih periferal, pengontrol menonaktifkan kabel CS yang terhubung ke periferal yang sedang aktif, lalu mengaktifkan kabel yang terhubung ke periferal yang ingin diajak berkomunikasi berikutnya.

SPI bersifat *dupleks penuh*, artinya pengontrol dapat mengirim dan menerima data pada saat yang sama dari periferal yang sama menggunakan kabel COPI dan CIPO. SPI menggunakan sinyal jam pada kabel SCLK untuk menjaga perangkat tetap sinkron, jadi tidak seperti pengiriman langsung melalui UART, SPI tidak memerlukan bit mulai dan berhenti.

Tidak ada batas kecepatan yang ditetapkan untuk SPI, dan implementasinya sering kali mampu mengirimkan beberapa megabita data per detik.

Kit pengembang IoT sering mendukung SPI melalui beberapa pin GPIO. Misalnya, pada Raspberry Pi Anda dapat menggunakan pin GPIO 19, 21, 23, 24, dan 26 untuk SPI.

### Nirkabel

Beberapa sensor dapat berkomunikasi melalui protokol nirkabel standar, seperti Bluetooth (terutama Bluetooth Low Energy, atau BLE), LoRaWAN (protokol jaringan berdaya rendah dengan jangkauan **Lo**ng **Ra**nge), atau WiFi. Protokol ini memungkinkan sensor jarak jauh yang tidak terhubung secara fisik ke perangkat IoT.

Salah satu contohnya adalah sensor kelembapan tanah komersial. Sensor ini mengukur kelembapan tanah di suatu lahan, lalu mengirimkan data melalui LoRaWan ke perangkat hub, yang akan memproses data atau mengirimkannya melalui Internet. Hal ini memungkinkan sensor berada jauh dari perangkat IoT yang mengelola data, sehingga mengurangi konsumsi daya dan kebutuhan akan jaringan WiFi yang besar atau kabel yang panjang.

BLE populer untuk sensor canggih seperti pelacak kebugaran yang dikenakan di pergelangan tangan. Sensor ini menggabungkan beberapa sensor dan mengirimkan data sensor ke perangkat IoT berupa ponsel Anda melalui BLE.

✅ Apakah Anda memiliki sensor bluetooth pada diri Anda, di rumah, atau di sekolah? Sensor ini mungkin mencakup sensor suhu, sensor keberadaan, pelacak perangkat, dan perangkat kebugaran.

Salah satu cara populer bagi perangkat komersial untuk terhubung adalah Zigbee. Zigbee menggunakan WiFi untuk membentuk jaringan mesh ant perangkat, tempat setiap perangkat terhubung ke sebanyak mungkin perangkat di dekatnya, sehingga membentuk banyak koneksi seperti jaring laba-laba. Ketika suatu perangkat ingin mengirim pesan ke Internet, perangkat tersebut dapat mengirimkannya ke perangkat terdekat, yang kemudian meneruskannya ke perangkat lain di dekatnya, dan seterusnya, hingga pesan mencapai koordinator dan dapat dikirim ke Internet.

> 🐝 Nama Zigbee merujuk pada tarian goyang lebah madu setelah kembali ke sarang.

## Mengukur tingkat kelembapan tanah

Anda dapat mengukur tingkat kelembapan tanah menggunakan sensor kelembapan tanah, perangkat IoT, dan tanaman hias atau petak tanah di dekatnya.

### Tugas - mengukur kelembapan tanah

Ikuti panduan yang sesuai untuk mengukur kelembapan tanah menggunakan perangkat IoT Anda:

* [Arduino - Wio Terminal](wio-terminal-soil-moisture.md)
* [Komputer papan tunggal - Raspberry Pi](pi-soil-moisture.md)
* [Komputer papan tunggal - Perangkat virtual](virtual-device-soil-moisture.md)

## Kalibrasi sensor

Sensor mengandalkan pengukuran sifat listrik seperti resistansi atau kapasitansi.

> 🎓 Resistansi, yang diukur dalam ohm (Ω), adalah besarnya hambatan terhadap arus listrik yang mengalir melalui sesuatu. Ketika tegangan diterapkan pada suatu bahan, besarnya arus yang melewatinya bergantung pada resistansi bahan tersebut. Anda dapat membaca lebih lanjut di [halaman resistansi listrik di Wikipedia](https://wikipedia.org/wiki/Electrical_resistance_and_conductance).

> 🎓 Kapasitansi, yang diukur dalam farad (F), adalah kemampuan komponen atau rangkaian untuk mengumpulkan dan menyimpan energi listrik. Anda dapat membaca lebih lanjut tentang kapasitansi di [halaman kapasitansi di Wikipedia](https://wikipedia.org/wiki/Capacitance).

Pengukuran ini tidak selalu berguna - bayangkan sensor suhu yang memberikan hasil pengukuran 22,5 KΩ! Sebaliknya, nilai yang diukur perlu dikonversi ke satuan yang berguna melalui kalibrasi - yaitu mencocokkan nilai yang diukur dengan besaran yang diukur agar pengukuran baru dapat dikonversi ke satuan yang tepat.

Beberapa sensor sudah dikalibrasi sebelumnya. Misalnya, sensor suhu yang Anda gunakan pada pelajaran sebelumnya sudah dikalibrasi sehingga dapat memberikan hasil pengukuran suhu dalam °C. Di pabrik, sensor pertama yang dibuat akan dipaparkan pada berbagai suhu yang diketahui, lalu resistansinya diukur. Pengukuran ini kemudian digunakan untuk membuat perhitungan yang dapat mengonversi nilai yang diukur dalam Ω (satuan resistansi) menjadi °C.

> 💁 Rumus untuk menghitung resistansi dari suhu disebut [persamaan Steinhart–Hart](https://wikipedia.org/wiki/Steinhart–Hart_equation).

### Kalibrasi sensor kelembapan tanah

Kelembapan tanah diukur menggunakan kadar air gravimetrik atau volumetrik.

* Gravimetrik adalah berat air dalam satuan berat tanah yang diukur, sebagai jumlah kilogram air per kilogram tanah kering
* Volumetrik adalah volume air dalam satuan volume tanah yang diukur, sebagai jumlah meter kubik air per meter kubik tanah kering

> 🇺🇸 Bagi warga Amerika, karena konsistensi satuannya, pengukuran ini dapat dilakukan dalam pon, bukan kilogram, atau kaki kubik, bukan meter kubik.

Sensor kelembapan tanah mengukur resistansi atau kapasitansi listrik - nilainya tidak hanya bervariasi menurut kelembapan tanah, tetapi juga jenis tanah karena komponen di dalam tanah dapat mengubah karakteristik listriknya. Idealnya, sensor harus dikalibrasi - yaitu mengambil pembacaan dari sensor dan membandingkannya dengan pengukuran yang diperoleh menggunakan pendekatan yang lebih ilmiah. Misalnya, laboratorium dapat menghitung kelembapan tanah gravimetrik menggunakan sampel dari lahan tertentu yang diambil beberapa kali dalam setahun, lalu angka-angka ini digunakan untuk mengkalibrasi sensor dengan mencocokkan pembacaan sensor dengan kelembapan tanah gravimetrik.

![Grafik tegangan terhadap kadar kelembapan tanah](../../../../../translated_images/id/soil-moisture-to-voltage.df86d80cda158700.webp)

Grafik di atas menunjukkan cara mengkalibrasi sensor. Tegangan dicatat untuk sampel tanah yang kemudian diukur di laboratorium dengan membandingkan berat lembap dengan berat kering (dengan menimbangnya saat basah, lalu mengeringkannya dalam oven dan menimbangnya saat kering). Setelah beberapa pembacaan diperoleh, data tersebut dapat diplot pada grafik dan sebuah garis dicocokkan dengan titik-titiknya. Garis ini kemudian dapat digunakan untuk mengonversi pembacaan sensor kelembapan tanah yang diambil oleh perangkat IoT menjadi pengukuran kelembapan tanah yang sebenarnya.

💁 Untuk sensor kelembapan tanah resistif, tegangan meningkat seiring meningkatnya kelembapan tanah. Untuk sensor kelembapan tanah kapasitif, tegangan menurun seiring meningkatnya kelembapan tanah, sehingga grafik untuk sensor ini akan menurun, bukan meningkat.

![Nilai kelembapan tanah yang diinterpolasi dari grafik](../../../../../translated_images/id/soil-moisture-to-voltage-with-reading.681cb3e1f8b68caf.webp)

Grafik di atas menunjukkan pembacaan tegangan dari sensor kelembapan tanah, dan dengan mengikuti pembacaan tersebut ke garis pada grafik, kelembapan tanah yang sebenarnya dapat dihitung.

Pendekatan ini berarti petani hanya perlu memperoleh beberapa pengukuran laboratorium untuk suatu lahan, lalu dapat menggunakan perangkat IoT untuk mengukur kelembapan tanah - sehingga waktu yang diperlukan untuk melakukan pengukuran berkurang drastis.

---

## 🚀 Tantangan

Sensor kelembapan tanah resistif dan kapasitif memiliki sejumlah perbedaan. Apa saja perbedaan tersebut, dan jenis mana (jika ada) yang paling cocok digunakan petani? Apakah jawabannya berubah antara negara berkembang dan negara maju?

## Kuis pascapelajaran

[Kuis pascapelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/12)

## Tinjauan & Belajar Mandiri

Pelajari perangkat keras dan protokol yang digunakan oleh sensor dan aktuator:

* [Halaman GPIO di Wikipedia](https://wikipedia.org/wiki/General-purpose_input/output)
* [Halaman UART di Wikipedia](https://wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter)
* [Halaman SPI di Wikipedia](https://wikipedia.org/wiki/Serial_Peripheral_Interface)
* [Halaman I<sup>2</sup>C di Wikipedia](https://wikipedia.org/wiki/I²C)
* [Halaman Zigbee di Wikipedia](https://wikipedia.org/wiki/Zigbee)

## Tugas

[Kalibrasikan sensor Anda](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->