# Mengesan kelembapan tanah

![Gambaran keseluruhan nota lakaran bagi pelajaran ini](../../../../../translated_images/ms/lesson-6.3e493b60eee85adc.webp)

> Nota lakaran oleh [Nitya Narasimhan](https://github.com/nitya). Klik imej untuk versi yang lebih besar.

Pelajaran ini diajar sebagai sebahagian daripada [Siri IoT untuk Pemula Projek 2 - Pertanian Digital](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) daripada [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Penderia kelembapan tanah dan pertanian digital](https://img.youtube.com/vi/ZzpTu3x4c6M/0.jpg)](https://youtu.be/ZzpTu3x4c6M)

## Kuiz pra-kuliah

[Kuiz pra-kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/11)

## Pengenalan

Dalam pelajaran yang lalu, kita melihat cara mengukur sifat persekitaran dan menggunakannya untuk meramalkan pertumbuhan tumbuhan. Suhu boleh dikawal, tetapi kosnya tinggi kerana memerlukan persekitaran terkawal. Sifat persekitaran yang paling mudah dikawal untuk tumbuhan ialah air — sesuatu yang dikawal setiap hari, daripada sistem pengairan berskala besar hinggalah kepada kanak-kanak kecil yang menyiram taman mereka menggunakan penyiram.

![Seorang kanak-kanak menyiram taman](../../../../../translated_images/ms/child-watering-garden.9a5d3f1bfe6d0d8d.webp)

Dalam pelajaran ini, anda akan belajar tentang pengukuran kelembapan tanah, dan dalam pelajaran seterusnya, anda akan belajar cara mengawal sistem penyiraman automatik. Pelajaran ini memperkenalkan penderia ketiga; anda telah menggunakan penderia cahaya dan penderia suhu, jadi dalam pelajaran ini anda juga akan mempelajari lebih lanjut tentang cara penderia dan penggerak berkomunikasi dengan peranti IoT untuk memahami dengan lebih lanjut cara penderia kelembapan tanah boleh menghantar data kepada peranti IoT.

Dalam pelajaran ini kita akan membincangkan:

* [Kelembapan tanah](#soil-moisture)
* [Cara penderia berkomunikasi dengan peranti IoT](#how-sensors-communicate-with-iot-devices)
* [Mengukur tahap kelembapan tanah](#measure-the-moisture-levels-in-soil)
* [Penentukuran penderia](#sensor-calibration)

## Kelembapan tanah

Tumbuhan memerlukan air untuk tumbuh. Tumbuhan menyerap air di seluruh bahagian tumbuhan, dengan kebanyakannya diserap oleh sistem akar. Tumbuhan menggunakan air untuk tiga perkara:

* [Fotosintesis](https://wikipedia.org/wiki/Photosynthesis) - tumbuhan menghasilkan tindak balas kimia dengan air, karbon dioksida dan cahaya untuk menghasilkan karbohidrat dan oksigen.
* [Transpirasi](https://wikipedia.org/wiki/Transpiration) - tumbuhan menggunakan air untuk meresapkan karbon dioksida dari udara ke dalam tumbuhan melalui liang-liang pada daun. Proses ini juga membawa nutrien ke seluruh tumbuhan dan menyejukkan tumbuhan, sama seperti manusia berpeluh.
* Struktur - tumbuhan juga memerlukan air untuk mengekalkan strukturnya - kandungan airnya ialah 90% (berbanding manusia yang hanya 60%), dan air ini memastikan sel-selnya kekal tegar. Jika tumbuhan tidak mendapat air yang mencukupi, tumbuhan akan layu dan akhirnya mati.

![Air diserap melalui akar tumbuhan lalu dibawa ke seluruh tumbuhan, dan digunakan untuk fotosintesis serta struktur tumbuhan](../../../../../translated_images/ms/transpiration.b735aa34e4372e65.webp)

✅ Buat sedikit kajian: berapa banyak air yang hilang melalui transpirasi?

Sistem akar membekalkan air daripada kelembapan tanah di tempat tumbuhan itu tumbuh. Jika tanah terlalu kering, tumbuhan tidak dapat menyerap air yang mencukupi untuk tumbuh; jika terlalu banyak air, akar tidak dapat menyerap oksigen yang mencukupi untuk berfungsi. Ini menyebabkan akar mati dan tumbuhan tidak dapat memperoleh nutrien yang mencukupi untuk terus hidup.

Untuk memastikan tumbuhan tumbuh dengan baik, tanah tidak boleh terlalu basah atau terlalu kering. Peranti IoT boleh membantu dengan mengukur kelembapan tanah, sekali gus membolehkan petani menyiram hanya apabila perlu.

### Cara mengukur kelembapan tanah

Terdapat pelbagai jenis penderia yang boleh anda gunakan untuk mengukur kelembapan tanah:

* Rintangan - penderia rintangan mempunyai 2 prob yang dimasukkan ke dalam tanah. Arus elektrik dihantar ke satu prob dan diterima oleh prob yang satu lagi. Penderia kemudian mengukur rintangan tanah - iaitu mengukur sejauh mana arus menurun pada prob kedua. Air ialah pengalir elektrik yang baik, jadi semakin tinggi kandungan air dalam tanah, semakin rendah rintangannya.

    ![Penderia kelembapan tanah rintangan](../../../../../translated_images/ms/resistive-soil-moisture-sensor.728a138a3d109e06.webp)

    > 💁 Anda boleh membina penderia kelembapan tanah rintangan menggunakan dua kepingan logam, seperti paku, yang dipisahkan beberapa sentimeter, lalu mengukur rintangan antara kedua-duanya menggunakan multimeter.

* Kapasitif - penderia kelembapan kapasitif mengukur jumlah cas elektrik yang boleh disimpan merentasi plat elektrik positif dan negatif, atau [kapasitans](https://wikipedia.org/wiki/Capacitance). Kapasitans tanah berubah apabila tahap kelembapan berubah, dan perubahan ini boleh ditukarkan kepada voltan yang boleh diukur oleh peranti IoT. Semakin basah tanah, semakin rendah voltan yang terhasil.

    ![Penderia kelembapan tanah kapasitif](../../../../../translated_images/ms/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

Kedua-duanya ialah penderia analog yang mengembalikan voltan untuk menunjukkan kelembapan tanah. Jadi, bagaimana voltan ini sampai kepada kod anda? Sebelum meneruskan penerokaan penderia ini, mari kita lihat cara penderia dan penggerak berkomunikasi dengan peranti IoT.

## Cara penderia berkomunikasi dengan peranti IoT

Setakat ini dalam pelajaran-pelajaran ini, anda telah mempelajari tentang beberapa penderia dan penggerak, dan peranti-peranti ini telah berkomunikasi dengan kit pembangunan IoT anda jika anda telah menjalankan makmal perkakasan fizikal. Tetapi, bagaimanakah komunikasi ini berfungsi? Bagaimanakah ukuran rintangan daripada penderia kelembapan tanah menjadi nombor yang boleh anda gunakan dalam kod?

Untuk berkomunikasi dengan kebanyakan penderia dan penggerak, anda memerlukan perkakasan dan protokol komunikasi - iaitu cara yang ditakrifkan dengan jelas untuk data dihantar dan diterima. Contohnya, ambil penderia kelembapan tanah kapasitif:

* Bagaimanakah penderia ini disambungkan kepada peranti IoT?
* Jika penderia mengukur voltan yang merupakan isyarat analog, penderia itu memerlukan ADC untuk menghasilkan perwakilan digital bagi nilai tersebut, dan nilai ini dihantar sebagai voltan berselang-seli untuk menghantar 0 dan 1 - tetapi berapa lama setiap bit dihantar?
* Jika penderia mengembalikan nilai digital, nilai itu akan menjadi aliran 0 dan 1; sekali lagi, berapa lama setiap bit dihantar?
* Jika voltan tinggi selama 0.1s, adakah itu satu bit 1, atau 2 bit 1 berturutan, atau 10?
* Pada titik manakah nombor itu bermula? Adakah `00001101` 25, atau adakah 5 bit pertama merupakan penghujung nilai sebelumnya?

Perkakasan menyediakan sambungan fizikal yang digunakan untuk menghantar data, manakala pelbagai protokol komunikasi memastikan data dihantar atau diterima dengan cara yang betul supaya boleh ditafsirkan.

### Pin Input Output Tujuan Umum (GPIO)

GPIO ialah set pin yang boleh anda gunakan untuk menyambungkan perkakasan kepada peranti IoT anda, dan biasanya tersedia pada kit pembangunan IoT seperti Raspberry Pi atau Wio Terminal. Anda boleh menggunakan pelbagai protokol komunikasi yang dibincangkan dalam bahagian ini melalui pin GPIO. Sesetengah pin GPIO membekalkan voltan, biasanya 3.3V atau 5V, sesetengah pin ialah bumi, dan pin lain boleh ditetapkan secara programatik sama ada untuk menghantar voltan (output) atau menerima voltan (input).

> 💁 Litar elektrik perlu menyambungkan voltan ke bumi melalui apa jua litar yang anda gunakan. Anda boleh menganggap voltan sebagai terminal positif (+ve) bateri dan bumi sebagai terminal negatif (-ve).

Anda boleh menggunakan pin GPIO secara langsung dengan sesetengah penderia dan penggerak digital apabila anda hanya memerlukan nilai hidup atau mati - hidup disebut tinggi, manakala mati disebut rendah. Berikut ialah beberapa contoh:

* Butang. Anda boleh menyambungkan butang antara pin 5V dengan pin yang ditetapkan sebagai input. Apabila anda menekan butang, litar antara pin 5V melalui butang ke pin input akan lengkap. Dalam kod, anda boleh membaca voltan pada pin input; jika voltannya tinggi (5V), butang ditekan, dan jika voltannya rendah (0v), butang tidak ditekan. Ingat, voltan sebenar itu sendiri tidak dibaca; sebaliknya, anda mendapat isyarat digital 1 atau 0 bergantung pada sama ada voltan melebihi ambang atau tidak.

    ![Butang menerima 5 volt. Apabila tidak ditekan, butang mengembalikan 0 volt, atau 0; apabila ditekan, butang mengembalikan 5 volt, atau 1](../../../../../translated_images/ms/button-with-digital.3749edea8eb885af.webp)

* LED. Anda boleh menyambungkan LED antara pin output dengan pin bumi (menggunakan perintang, jika tidak LED akan rosak). Dalam kod, anda boleh menetapkan pin output kepada tinggi dan pin itu akan menghantar 3.3V, membentuk litar dari pin 3.3V melalui LED ke pin bumi. Ini akan menyalakan LED.

    ![LED menerima isyarat 0 (3.3V), yang menyalakan LED. Jika LED menerima 0 (0v), LED tidak menyala.](../../../../../translated_images/ms/led-digital-control.13b9be14077ea49f.webp)

Untuk penderia yang lebih canggih, anda boleh menggunakan pin GPIO untuk menghantar dan menerima data digital secara langsung dengan penderia dan penggerak digital, atau melalui papan pengawal dengan ADC dan DAC untuk berkomunikasi dengan penderia dan penggerak analog.

> 💁 Jika anda menggunakan Raspberry Pi untuk makmal ini, Grove Base Hat mempunyai perkakasan untuk menukar isyarat penderia analog kepada digital agar dapat dihantar melalui GPIO.

✅ Jika peranti IoT anda mempunyai pin GPIO, cari pin-pin ini dan temukan rajah yang menunjukkan pin yang membekalkan voltan, bumi atau boleh diprogramkan.

### Pin analog

Sesetengah peranti, seperti peranti Arduino, menyediakan pin analog. Pin ini sama seperti pin GPIO, tetapi bukannya hanya menyokong isyarat digital, pin ini mempunyai ADC untuk menukar julat voltan kepada nilai berangka. Biasanya ADC mempunyai resolusi 10-bit, iaitu voltan ditukar kepada nilai 0-1,023.

Contohnya, pada papan 3.3V, jika penderia mengembalikan 3.3V, nilai yang dikembalikan ialah 1,023. Jika voltan yang dikembalikan ialah 1.65v, nilai yang dikembalikan ialah 511.

![Penderia kelembapan tanah menerima 3.3V dan mengembalikan 1.65v, atau bacaan 511](../../../../../translated_images/ms/analog-sensor-voltage.3b6f315392247399.webp)

> 💁 Kembali ke pelajaran lampu malam - pelajaran 3, penderia cahaya mengembalikan nilai daripada 0-1,023. Jika anda menggunakan Wio Terminal, penderia disambungkan kepada pin analog. Jika anda menggunakan Raspberry Pi, penderia disambungkan kepada pin analog pada base hat yang mempunyai ADC terbina dalam untuk berkomunikasi melalui pin GPIO. Peranti maya telah ditetapkan untuk menghantar nilai daripada 0-1,023 bagi mensimulasikan pin analog.

Penderia kelembapan tanah bergantung pada voltan, jadi akan menggunakan pin analog dan memberikan nilai daripada 0-1,023.

### Litar Bersepadu Antara (I<sup>2</sup>C)

I<sup>2</sup>C, disebut *I-squared-C*, ialah protokol berbilang pengawal dan berbilang peranti persisian; mana-mana peranti yang disambungkan boleh bertindak sebagai pengawal atau peranti persisian yang berkomunikasi melalui bas I<sup>2</sup>C (nama bagi sistem komunikasi yang memindahkan data). Data dihantar sebagai paket beralamat, dengan setiap paket mengandungi alamat peranti bersambung yang ditujukan kepadanya.

> 💁 Model ini dahulu dirujuk sebagai induk/hamba, tetapi istilah ini sedang dihentikan kerana kaitannya dengan perhambaan. [Persatuan Perkakasan Sumber Terbuka telah menerima pakai istilah pengawal/peranti persisian](https://www.oshwa.org/a-resolution-to-redefine-spi-signal-names/), namun anda mungkin masih melihat rujukan kepada istilah lama.

Peranti mempunyai alamat yang digunakan apabila disambungkan kepada bas I<sup>2</sup>C, dan alamat ini biasanya dikodkan keras pada peranti. Contohnya, setiap jenis penderia Grove daripada Seeed mempunyai alamat yang sama, jadi semua penderia cahaya mempunyai alamat yang sama, dan semua butang mempunyai alamat yang sama tetapi berbeza daripada alamat penderia cahaya. Sesetengah peranti mempunyai cara untuk menukar alamat, dengan mengubah tetapan pelompat atau memateri pin bersama-sama.

I<sup>2</sup>C mempunyai bas yang terdiri daripada 2 wayar utama, bersama-sama 2 wayar kuasa:

| Wayar | Nama | Penerangan |
| ---- | --------- | ----------- |
| SDA | Data Bersiri | Wayar ini digunakan untuk menghantar data antara peranti. |
| SCL | Jam Bersiri | Wayar ini menghantar isyarat jam pada kadar yang ditetapkan oleh pengawal. |
| VCC | Pengumpul voltan sepunya | Bekalan kuasa untuk peranti. Wayar ini disambungkan kepada wayar SDA dan SCL untuk membekalkan kuasa kepadanya melalui perintang tarik naik yang mematikan isyarat apabila tiada peranti bertindak sebagai pengawal. |
| GND | Bumi | Ini menyediakan bumi sepunya untuk litar elektrik. |

![Bas I2C dengan 3 peranti disambungkan kepada wayar SDA dan SCL serta berkongsi wayar bumi sepunya](../../../../../translated_images/ms/i2c.83da845dde02256b.webp)

Untuk menghantar data, satu peranti akan mengeluarkan keadaan mula untuk menunjukkan bahawa ia bersedia menghantar data. Peranti itu kemudian menjadi pengawal. Pengawal kemudian menghantar alamat peranti yang ingin dihubunginya, berserta maklumat sama ada ia mahu membaca atau menulis data. Selepas data dihantar, pengawal mengeluarkan keadaan henti untuk menunjukkan bahawa ia telah selesai. Selepas itu, peranti lain boleh menjadi pengawal dan menghantar atau menerima data.

I<sup>2</sup>C mempunyai had kelajuan, dengan 3 mod berbeza yang beroperasi pada kelajuan tetap. Yang terpantas ialah mod Kelajuan Tinggi dengan kelajuan maksimum 3.4Mbps (megabit sesaat), walaupun sangat sedikit peranti menyokong kelajuan itu. Contohnya, Raspberry Pi terhad kepada mod pantas pada 400Kbps (kilobit sesaat). Mod Standard beroperasi pada 100Kbps.

> 💁 Jika anda menggunakan Raspberry Pi dengan Grove Base hat sebagai perkakasan IoT anda, anda akan dapat melihat beberapa soket I<sup>2</sup>C pada papan yang boleh digunakan untuk berkomunikasi dengan sensor I<sup>2</sup>C. Sensor Grove analog juga menggunakan I<sup>2</sup>C dengan ADC untuk menghantar nilai analog sebagai data digital, jadi sensor cahaya yang anda gunakan mensimulasikan pin analog, dengan nilainya dihantar melalui I<sup>2</sup>C kerana Raspberry Pi hanya menyokong pin digital.

### Penerima-pemancar tak segerak universal (UART)

UART melibatkan litar fizikal yang membolehkan dua peranti berkomunikasi. Setiap peranti mempunyai 2 pin komunikasi - hantar (Tx) dan terima (Rx), dengan pin Tx peranti pertama disambungkan kepada pin Rx peranti kedua, dan pin Tx peranti kedua disambungkan kepada pin Rx peranti pertama. Ini membolehkan data dihantar dalam kedua-dua arah.

* Peranti 1 menghantar data daripada pin Txnya, yang diterima oleh peranti 2 pada pin Rxnya
* Peranti 1 menerima data pada pin Rxnya yang dihantar oleh peranti 2 daripada pin Txnya

![UART dengan pin Tx pada satu cip disambungkan kepada pin Rx pada cip yang lain, dan sebaliknya](../../../../../translated_images/ms/uart.d0dbd3fb9e3728c6.webp)

> 🎓 Data dihantar satu bit pada satu masa, dan ini dikenali sebagai komunikasi *bersiri*. Kebanyakan sistem pengendalian dan mikropengawal mempunyai *port bersiri*, iaitu sambungan yang boleh menghantar dan menerima data bersiri yang tersedia untuk kod anda.

Peranti UART mempunyai [kadar baud](https://wikipedia.org/wiki/Symbol_rate) (juga dikenali sebagai kadar simbol), iaitu kelajuan data dihantar dan diterima dalam bit sesaat. Kadar baud yang biasa ialah 9,600, bermaksud 9,600 bit (0 dan 1) data dihantar setiap saat.

UART menggunakan bit mula dan henti - iaitu ia menghantar bit mula untuk menunjukkan bahawa ia akan menghantar satu bait (8 bit) data, kemudian bit henti selepas menghantar 8 bit tersebut.

Kelajuan UART bergantung pada perkakasan, tetapi pelaksanaan yang paling pantas pun tidak melebihi 6.5 Mbps (megabit sesaat, atau jutaan bit, 0 atau 1, dihantar setiap saat).

Anda boleh menggunakan UART melalui pin GPIO - anda boleh menetapkan satu pin sebagai Tx dan satu lagi sebagai Rx, kemudian menyambungkannya kepada peranti lain.

> 💁 Jika anda menggunakan Raspberry Pi dengan Grove Base hat sebagai perkakasan IoT anda, anda akan dapat melihat soket UART pada papan yang boleh digunakan untuk berkomunikasi dengan sensor yang menggunakan protokol UART.

### Antara Muka Persisian Bersiri (SPI)

SPI direka untuk komunikasi jarak dekat, seperti mikropengawal berkomunikasi dengan peranti storan seperti memori kilat. Ia berasaskan model pengawal/persisian dengan satu pengawal (biasanya pemproses peranti IoT) berinteraksi dengan berbilang persisian. Pengawal mengawal semuanya dengan memilih persisian serta menghantar atau meminta data.

> 💁 Seperti I<sup>2</sup>C, istilah pengawal dan persisian ialah perubahan yang dibuat baru-baru ini, jadi anda mungkin masih melihat istilah lama digunakan.

Pengawal SPI menggunakan 3 wayar, bersama 1 wayar tambahan bagi setiap persisian. Persisian menggunakan 4 wayar. Wayar-wayar ini ialah:

| Wayar | Nama | Penerangan |
| ---- | --------- | ----------- |
| COPI | Output Pengawal, Input Persisian | Wayar ini digunakan untuk menghantar data daripada pengawal kepada persisian. |
| CIPO | Input Pengawal, Output Persisian | Wayar ini digunakan untuk menghantar data daripada persisian kepada pengawal. |
| SCLK | Jam Bersiri | Wayar ini menghantar isyarat jam pada kadar yang ditetapkan oleh pengawal. |
| CS   | Pilih Cip | Pengawal mempunyai berbilang wayar, satu bagi setiap persisian, dan setiap wayar bersambung kepada wayar CS pada persisian yang sepadan. |

![SPI dengan satu pengawal dan dua persisian](../../../../../translated_images/ms/spi.297431d6f98b386b.webp)

Wayar CS digunakan untuk mengaktifkan satu persisian pada satu masa, dengan berkomunikasi melalui wayar COPI dan CIPO. Apabila pengawal perlu menukar persisian, ia menyahaktifkan wayar CS yang disambungkan kepada persisian yang sedang aktif, kemudian mengaktifkan wayar yang disambungkan kepada persisian yang ingin berkomunikasi dengannya seterusnya.

SPI bersifat *dupleks penuh*, bermaksud pengawal boleh menghantar dan menerima data pada masa yang sama daripada persisian yang sama menggunakan wayar COPI dan CIPO. SPI menggunakan isyarat jam pada wayar SCLK untuk memastikan peranti kekal segerak, jadi tidak seperti penghantaran terus melalui UART, ia tidak memerlukan bit mula dan henti.

Tiada had kelajuan yang ditetapkan untuk SPI, dan pelaksanaannya sering mampu menghantar berbilang megabait data sesaat.

Kit pembangun IoT sering menyokong SPI melalui beberapa pin GPIO. Contohnya, pada Raspberry Pi anda boleh menggunakan pin GPIO 19, 21, 23, 24 dan 26 untuk SPI.

### Tanpa wayar

Sesetengah sensor boleh berkomunikasi melalui protokol tanpa wayar standard, seperti Bluetooth (terutamanya Bluetooth Tenaga Rendah, atau BLE), LoRaWAN (protokol rangkaian berkuasa rendah jarak **ja**uh, atau **Lo**ng **Ra**nge), atau WiFi. Protokol ini membolehkan sensor jauh yang tidak disambungkan secara fizikal kepada peranti IoT.

Salah satu contohnya ialah sensor kelembapan tanah komersial. Sensor ini akan mengukur kelembapan tanah di ladang, kemudian menghantar data melalui LoRaWan kepada peranti hab, yang akan memproses data atau menghantarnya melalui Internet. Ini membolehkan sensor berada jauh daripada peranti IoT yang menguruskan data, sekali gus mengurangkan penggunaan kuasa dan keperluan untuk rangkaian WiFi yang besar atau kabel yang panjang.

BLE popular untuk sensor canggih seperti penjejak kecergasan yang dipakai pada pergelangan tangan. Peranti ini menggabungkan berbilang sensor dan menghantar data sensor kepada peranti IoT dalam bentuk telefon anda melalui BLE.

✅ Adakah anda mempunyai sensor bluetooth pada diri anda, di rumah atau di sekolah? Ini mungkin termasuk sensor suhu, sensor penghunian, penjejak peranti dan peranti kecergasan.

Salah satu cara popular bagi peranti komersial untuk bersambung ialah Zigbee. Zigbee menggunakan WiFi untuk membentuk rangkaian jejaring antara peranti, dengan setiap peranti bersambung kepada sebanyak mungkin peranti berdekatan, lalu membentuk sejumlah besar sambungan seperti sarang labah-labah. Apabila satu peranti ingin menghantar mesej ke Internet, peranti itu boleh menghantarnya kepada peranti terdekat, yang kemudiannya memajukannya kepada peranti berdekatan yang lain dan seterusnya, sehingga mesej itu sampai kepada penyelaras dan boleh dihantar ke Internet.

> 🐝 Nama Zigbee merujuk kepada tarian goyang lebah madu selepas kembali ke sarang lebah.

## Ukur tahap kelembapan dalam tanah

Anda boleh mengukur tahap kelembapan dalam tanah menggunakan sensor kelembapan tanah, peranti IoT dan tanaman rumah atau kawasan tanah berdekatan.

### Tugasan - ukur kelembapan tanah

Ikuti panduan yang berkaitan untuk mengukur kelembapan tanah menggunakan peranti IoT anda:

* [Arduino - Wio Terminal](wio-terminal-soil-moisture.md)
* [Komputer papan tunggal - Raspberry Pi](pi-soil-moisture.md)
* [Komputer papan tunggal - Peranti maya](virtual-device-soil-moisture.md)

## Penentukuran sensor

Sensor bergantung pada pengukuran sifat elektrik seperti rintangan atau kemuatan.

> 🎓 Rintangan, yang diukur dalam ohm (Ω), ialah kadar tentangan terhadap arus elektrik yang mengalir melalui sesuatu bahan. Apabila voltan dikenakan pada sesuatu bahan, jumlah arus yang melaluinya bergantung pada rintangan bahan tersebut. Anda boleh membaca lebih lanjut pada [halaman rintangan elektrik di Wikipedia](https://wikipedia.org/wiki/Electrical_resistance_and_conductance).

> 🎓 Kemuatan, yang diukur dalam farad (F), ialah keupayaan komponen atau litar untuk mengumpul dan menyimpan tenaga elektrik. Anda boleh membaca lebih lanjut tentang kemuatan pada [halaman kemuatan di Wikipedia](https://wikipedia.org/wiki/Capacitance).

Pengukuran ini tidak semestinya berguna - bayangkan sensor suhu yang memberikan bacaan 22.5KΩ! Sebaliknya, nilai yang diukur perlu ditukar kepada unit yang berguna melalui penentukuran - iaitu memadankan nilai yang diukur dengan kuantiti yang diukur supaya pengukuran baharu boleh ditukar kepada unit yang betul.

Sesetengah sensor telah ditentukur terlebih dahulu. Contohnya, sensor suhu yang anda gunakan dalam pelajaran lepas telah pun ditentukur supaya dapat memberikan bacaan suhu dalam °C. Di kilang, sensor pertama yang dihasilkan akan didedahkan kepada julat suhu yang diketahui dan rintangannya diukur. Ukuran ini kemudiannya akan digunakan untuk membina pengiraan yang boleh menukar nilai yang diukur dalam Ω (unit rintangan) kepada °C.

> 💁 Formula untuk mengira rintangan daripada suhu dipanggil [persamaan Steinhart–Hart](https://wikipedia.org/wiki/Steinhart–Hart_equation).

### Penentukuran sensor kelembapan tanah

Kelembapan tanah diukur menggunakan kandungan air gravimetrik atau volumetrik.

* Gravimetrik ialah berat air dalam satu unit berat tanah yang diukur, sebagai bilangan kilogram air bagi setiap kilogram tanah kering
* Volumetrik ialah isipadu air dalam satu unit isipadu tanah yang diukur, sebagai bilangan meter padu air bagi setiap meter padu tanah kering

> 🇺🇸 Bagi warga Amerika, kerana unit-unit ini konsisten, ukuran boleh dibuat dalam paun dan bukannya kilogram atau kaki padu dan bukannya meter padu.

Sensor kelembapan tanah mengukur rintangan atau kemuatan elektrik - ini bukan sahaja berubah mengikut kelembapan tanah, malah jenis tanah juga kerana komponen dalam tanah boleh mengubah ciri elektriknya. Sebaik-baiknya sensor perlu ditentukur - iaitu dengan mengambil bacaan daripada sensor dan membandingkannya dengan ukuran yang diperoleh menggunakan pendekatan yang lebih saintifik. Contohnya, makmal boleh mengira kelembapan tanah gravimetrik menggunakan sampel daripada kawasan ladang tertentu yang diambil beberapa kali setahun, dan nombor ini digunakan untuk menentukur sensor dengan memadankan bacaan sensor dengan kelembapan tanah gravimetrik.

![Graf voltan berbanding kandungan kelembapan tanah](../../../../../translated_images/ms/soil-moisture-to-voltage.df86d80cda158700.webp)

Graf di atas menunjukkan cara menentukur sensor. Voltan direkodkan untuk sampel tanah yang kemudiannya diukur di makmal dengan membandingkan berat lembap dengan berat kering (dengan mengukur beratnya ketika basah, kemudian mengeringkannya di dalam ketuhar dan mengukur beratnya ketika kering). Setelah beberapa bacaan diambil, bacaan ini boleh diplot pada graf dan satu garis dipadankan dengan titik-titik tersebut. Garis ini kemudiannya boleh digunakan untuk menukar bacaan sensor kelembapan tanah yang diambil oleh peranti IoT kepada ukuran kelembapan tanah sebenar.

💁 Bagi sensor kelembapan tanah jenis rintangan, voltan meningkat apabila kelembapan tanah meningkat. Bagi sensor kelembapan tanah jenis kemuatan, voltan menurun apabila kelembapan tanah meningkat, maka graf bagi sensor ini akan mencerun ke bawah, bukan ke atas.

![Nilai kelembapan tanah yang diinterpolasi daripada graf](../../../../../translated_images/ms/soil-moisture-to-voltage-with-reading.681cb3e1f8b68caf.webp)

Graf di atas menunjukkan bacaan voltan daripada sensor kelembapan tanah, dan dengan mengikuti bacaan itu ke garis pada graf, kelembapan tanah sebenar boleh dikira.

Pendekatan ini bermaksud petani hanya perlu mendapatkan beberapa ukuran makmal bagi sesuatu kawasan ladang, kemudian mereka boleh menggunakan peranti IoT untuk mengukur kelembapan tanah - sekali gus mempercepat masa yang diperlukan untuk mengambil ukuran dengan ketara.

---

## 🚀 Cabaran

Sensor kelembapan tanah jenis rintangan dan kemuatan mempunyai beberapa perbezaan. Apakah perbezaan ini, dan jenis yang manakah (jika ada) paling sesuai digunakan oleh petani? Adakah jawapan ini berubah antara negara membangun dengan negara maju?

## Kuiz selepas kuliah

[Kuiz selepas kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/12)

## Ulasan & Kajian Kendiri

Baca tentang perkakasan dan protokol yang digunakan oleh sensor dan penggerak:

* [Halaman GPIO di Wikipedia](https://wikipedia.org/wiki/General-purpose_input/output)
* [Halaman UART di Wikipedia](https://wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter)
* [Halaman SPI di Wikipedia](https://wikipedia.org/wiki/Serial_Peripheral_Interface)
* [Halaman I<sup>2</sup>C di Wikipedia](https://wikipedia.org/wiki/I²C)
* [Halaman Zigbee di Wikipedia](https://wikipedia.org/wiki/Zigbee)

## Tugasan

[Tentukur sensor anda](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->