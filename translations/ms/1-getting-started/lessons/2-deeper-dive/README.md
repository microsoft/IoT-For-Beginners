# Penerokaan lebih mendalam tentang IoT

![Gambaran keseluruhan pelajaran ini dalam bentuk sketchnote](../../../../../translated_images/ms/lesson-2.324b0580d620c25e.webp)

> Sketchnote oleh [Nitya Narasimhan](https://github.com/nitya). Klik imej untuk melihat versi yang lebih besar.

Pelajaran ini disampaikan sebagai sebahagian daripada [siri Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) daripada [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Pelajaran ini disampaikan dalam 2 video — pelajaran selama 1 jam dan sesi waktu pejabat selama 1 jam untuk mendalami bahagian-bahagian pelajaran serta menjawab soalan.

[![Pelajaran 2: Penerokaan lebih mendalam tentang IoT](https://img.youtube.com/vi/t0SySWw3z9M/0.jpg)](https://youtu.be/t0SySWw3z9M)

[![Pelajaran 2: Penerokaan lebih mendalam tentang IoT - Sesi waktu pejabat](https://img.youtube.com/vi/tTZYf9EST1E/0.jpg)](https://youtu.be/tTZYf9EST1E)

> 🎥 Klik imej di atas untuk menonton video

## Kuiz prakuliah

[Kuiz prakuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/3)

## Pengenalan

Pelajaran ini mendalami beberapa konsep yang dibincangkan dalam pelajaran lepas.

Dalam pelajaran ini kita akan membincangkan:

* [Komponen aplikasi IoT](#components-of-an-iot-application)
* [Penerokaan lebih mendalam tentang mikropengawal](#deeper-dive-into-microcontrollers)
* [Penerokaan lebih mendalam tentang komputer papan tunggal](#deeper-dive-into-single-board-computers)

## Komponen aplikasi IoT

Dua komponen aplikasi IoT ialah *Internet* dan *peranti*. Mari kita lihat kedua-dua komponen ini dengan lebih terperinci.

### Peranti

![Raspberry Pi 4](../../../../../translated_images/ms/raspberry-pi-4.fd4590d308c3d456.webp)

Bahagian **Peranti** dalam IoT merujuk kepada peranti yang boleh berinteraksi dengan dunia fizikal. Peranti ini biasanya komputer kecil yang berharga rendah, beroperasi pada kelajuan rendah dan menggunakan kuasa yang rendah — contohnya, mikropengawal ringkas dengan RAM berkapasiti kilobait (berbanding gigabait pada PC) beroperasi pada kelajuan hanya beberapa ratus megahertz (berbanding gigahertz pada PC), tetapi kadangkala menggunakan kuasa yang begitu sedikit sehingga boleh beroperasi dengan bateri selama berminggu-minggu, berbulan-bulan malah bertahun-tahun.

Peranti ini berinteraksi dengan dunia fizikal sama ada dengan menggunakan penderia untuk mengumpulkan data daripada persekitarannya, atau dengan mengawal output atau penggerak untuk menghasilkan perubahan fizikal. Contoh lazimnya ialah termostat pintar — peranti yang mempunyai penderia suhu, cara untuk menetapkan suhu yang dikehendaki seperti tombol atau skrin sentuh, serta sambungan ke sistem pemanasan atau penyejukan yang boleh dihidupkan apabila suhu yang dikesan berada di luar julat yang dikehendaki. Penderia suhu mengesan bahawa bilik terlalu sejuk lalu penggerak menghidupkan pemanasan.

![Rajah yang menunjukkan suhu dan tombol sebagai input kepada peranti IoT, serta kawalan pemanas sebagai output](../../../../../translated_images/ms/basic-thermostat.a923217fd1f37e5a.webp)

Terdapat pelbagai jenis benda yang boleh bertindak sebagai peranti IoT, daripada perkakasan khusus yang mengesan satu perkara hinggalah peranti serba guna, termasuk telefon pintar anda! Telefon pintar boleh menggunakan penderia untuk mengesan keadaan di sekelilingnya dan penggerak untuk berinteraksi dengan dunia — contohnya, menggunakan penderia GPS untuk mengesan lokasi anda dan pembesar suara untuk memberikan arahan navigasi ke destinasi.

✅ Fikirkan sistem lain di sekeliling anda yang membaca data daripada penderia lalu menggunakannya untuk membuat keputusan. Salah satu contohnya ialah termostat pada ketuhar. Bolehkah anda mencari contoh lain?

### Internet

Bahagian **Internet** dalam aplikasi IoT terdiri daripada aplikasi yang boleh disambungkan oleh peranti IoT untuk menghantar dan menerima data, serta aplikasi lain yang boleh memproses data daripada peranti IoT dan membantu membuat keputusan tentang arahan yang perlu dihantar kepada penggerak peranti IoT.

Salah satu persediaan lazim ialah menggunakan sejenis perkhidmatan awan yang disambungkan oleh peranti IoT. Perkhidmatan awan ini mengendalikan perkara seperti keselamatan, menerima mesej daripada peranti IoT dan menghantar mesej kembali kepada peranti tersebut. Perkhidmatan awan ini kemudiannya akan bersambung dengan aplikasi lain yang boleh memproses atau menyimpan data penderia, atau menggunakan data penderia bersama data daripada sistem lain untuk membuat keputusan.

Peranti juga tidak semestinya bersambung terus ke Internet melalui Wi-Fi atau sambungan berwayar. Sesetengah peranti menggunakan rangkaian mesh untuk berkomunikasi antara satu sama lain melalui teknologi seperti Bluetooth, dengan bersambung menerusi peranti hab yang mempunyai sambungan Internet.

Dalam contoh termostat pintar, termostat akan bersambung melalui Wi-Fi rumah ke perkhidmatan awan. Termostat menghantar data suhu kepada perkhidmatan awan ini, kemudian data tersebut ditulis ke pangkalan data supaya pemilik rumah boleh menyemak suhu semasa dan suhu terdahulu menggunakan aplikasi telefon. Perkhidmatan lain dalam awan akan mengetahui suhu yang dikehendaki oleh pemilik rumah dan menghantar mesej kembali kepada peranti IoT melalui perkhidmatan awan untuk mengarahkan sistem pemanasan supaya dihidupkan atau dimatikan.

![Rajah yang menunjukkan suhu dan tombol sebagai input kepada peranti IoT, komunikasi dua hala antara peranti IoT dengan awan, komunikasi dua hala antara awan dengan telefon, serta kawalan pemanas sebagai output daripada peranti IoT](../../../../../translated_images/ms/mobile-controlled-thermostat.4a994010473d8d6a.webp)

Versi yang lebih pintar boleh menggunakan AI dalam awan bersama data daripada penderia lain yang disambungkan kepada peranti IoT lain, seperti penderia penghunian yang mengesan bilik yang sedang digunakan, serta data seperti cuaca malah kalendar anda, untuk membuat keputusan tentang cara menetapkan suhu dengan bijak. Contohnya, pemanasan boleh dimatikan jika sistem membaca daripada kalendar anda bahawa anda sedang bercuti, atau pemanasan boleh dimatikan mengikut bilik berdasarkan bilik yang anda gunakan, sambil belajar daripada data untuk menjadi semakin tepat dari semasa ke semasa.

![Rajah yang menunjukkan berbilang penderia suhu dan tombol sebagai input kepada peranti IoT, komunikasi dua hala antara peranti IoT dengan awan, komunikasi dua hala antara awan dengan telefon, kalendar dan perkhidmatan cuaca, serta kawalan pemanas sebagai output daripada peranti IoT](../../../../../translated_images/ms/smarter-thermostat.a75855f15d2d9e63.webp)

✅ Apakah data lain yang boleh membantu menjadikan termostat yang bersambung ke Internet lebih pintar?

### IoT di pinggir rangkaian

Walaupun huruf I dalam IoT bermaksud Internet, peranti ini tidak semestinya perlu bersambung ke Internet. Dalam sesetengah keadaan, peranti boleh bersambung kepada peranti 'pinggir' — peranti get laluan yang beroperasi pada rangkaian tempatan anda, membolehkan anda memproses data tanpa membuat sambungan melalui Internet. Cara ini boleh menjadi lebih pantas apabila terdapat banyak data atau sambungan Internet yang perlahan, membolehkan anda beroperasi di luar talian apabila sambungan Internet tidak tersedia seperti di atas kapal atau di kawasan bencana ketika bertindak balas terhadap krisis kemanusiaan, dan membolehkan anda merahsiakan data. Sesetengah peranti mengandungi kod pemprosesan yang dicipta menggunakan alatan awan dan menjalankannya secara setempat untuk mengumpulkan serta memberi respons kepada data tanpa menggunakan sambungan Internet untuk membuat keputusan.

Salah satu contohnya ialah peranti rumah pintar seperti Apple HomePod, Amazon Alexa atau Google Home, yang mendengar suara anda menggunakan model AI yang dilatih dalam awan tetapi dijalankan secara setempat pada peranti. Peranti ini akan 'diaktifkan' apabila perkataan atau frasa tertentu disebut, dan hanya selepas itu menghantar suara anda melalui Internet untuk diproses. Peranti akan berhenti menghantar suara pada waktu yang sesuai, seperti apabila mengesan jeda dalam pertuturan anda. Segala-galanya yang anda katakan sebelum mengaktifkan peranti dengan kata pengaktifan, dan segala-galanya yang anda katakan selepas peranti berhenti mendengar, tidak akan dihantar melalui Internet kepada penyedia peranti. Oleh itu, maklumat tersebut kekal peribadi.

✅ Fikirkan situasi lain yang memerlukan privasi, supaya pemprosesan data lebih baik dilakukan di pinggir rangkaian dan bukannya dalam awan. Sebagai petunjuk — fikirkan tentang peranti IoT yang dilengkapi kamera atau peranti pengimejan lain.

### Keselamatan IoT

Keselamatan ialah pertimbangan penting bagi sebarang sambungan Internet. Ada jenaka lama yang mengatakan bahawa 'S dalam IoT bermaksud Security' — sebenarnya tiada huruf 'S' dalam IoT, yang membayangkan bahawa IoT tidak selamat.

Peranti IoT bersambung kepada perkhidmatan awan, maka tahap keselamatannya hanya setinggi tahap keselamatan perkhidmatan awan itu — jika perkhidmatan awan anda membenarkan sebarang peranti bersambung, data berniat jahat boleh dihantar atau serangan virus boleh berlaku. Hal ini boleh membawa kesan yang sangat nyata di dunia sebenar kerana peranti IoT berinteraksi dengan dan mengawal peranti lain. Contohnya, cecacing [Stuxnet](https://wikipedia.org/wiki/Stuxnet) memanipulasi injap dalam empar untuk merosakkannya. Penggodam juga telah mengambil kesempatan daripada [kelemahan keselamatan untuk mengakses monitor bayi](https://www.npr.org/sections/thetwo-way/2018/06/05/617196788/s-c-mom-says-baby-monitor-was-hacked-experts-say-many-devices-are-vulnerable) dan peranti pengawasan rumah yang lain.

> 💁 Kadangkala peranti IoT dan peranti pinggir beroperasi pada rangkaian yang diasingkan sepenuhnya daripada Internet untuk memastikan data kekal peribadi dan selamat. Ini dikenali sebagai [pengasingan rangkaian](https://wikipedia.org/wiki/Air_gap_(networking)).

## Penerokaan lebih mendalam tentang mikropengawal

Dalam pelajaran lepas, kita telah memperkenalkan mikropengawal. Sekarang mari kita mendalaminya.

### CPU

CPU ialah 'otak' mikropengawal. CPU ialah pemproses yang menjalankan kod anda dan boleh menghantar serta menerima data daripada mana-mana peranti yang disambungkan. CPU boleh mengandungi satu atau lebih teras — iaitu satu atau lebih CPU yang boleh bekerjasama untuk menjalankan kod anda.

CPU bergantung pada jam untuk berdetik berjuta-juta atau berbilion kali sesaat. Setiap detik, atau kitaran, menyegerakkan tindakan yang boleh dilakukan oleh CPU. Pada setiap detik, CPU boleh melaksanakan arahan daripada program, seperti mendapatkan data daripada peranti luaran atau melakukan pengiraan matematik. Kitaran tetap ini membolehkan semua tindakan diselesaikan sebelum arahan seterusnya diproses.

Semakin pantas kitaran jam, semakin banyak arahan yang boleh diproses setiap saat, maka semakin pantas CPU. Kelajuan CPU diukur dalam [Hertz (Hz)](https://wikipedia.org/wiki/Hertz), iaitu unit piawai yang bermaksud 1 Hz bersamaan satu kitaran atau detik jam sesaat.

> 🎓 Kelajuan CPU sering dinyatakan dalam MHz atau GHz. 1MHz bersamaan 1 juta Hz, manakala 1GHz bersamaan 1 bilion Hz.

> 💁 CPU melaksanakan program menggunakan [kitaran ambil-nyahkod-laksana](https://wikipedia.org/wiki/Instruction_cycle). Pada setiap detik jam, CPU akan mengambil arahan seterusnya daripada memori, menyahkodnya, kemudian melaksanakannya, contohnya menggunakan unit logik aritmetik (ALU) untuk menambah 2 nombor. Sesetengah pelaksanaan mengambil beberapa detik, maka kitaran seterusnya akan berjalan pada detik selepas arahan itu selesai.

![Kitaran ambil-nyahkod-laksana yang menunjukkan arahan diambil daripada program yang disimpan dalam RAM, kemudian dinyahkod dan dilaksanakan oleh CPU](../../../../../translated_images/ms/fetch-decode-execute.2fd6f150f6280392.webp)

Mikropengawal mempunyai kelajuan jam yang jauh lebih rendah berbanding komputer meja atau komputer riba, malah kebanyakan telefon pintar. Contohnya, CPU Wio Terminal beroperasi pada kelajuan 120MHz atau 120,000,000 kitaran sesaat.

✅ PC atau Mac biasa mempunyai CPU dengan berbilang teras yang beroperasi pada berbilang gigahertz, bermakna detik jam berlaku berbilion kali sesaat. Cari kelajuan jam komputer anda dan bandingkan berapa kali lebih pantas komputer itu berbanding Wio Terminal.

Setiap kitaran jam menggunakan kuasa dan menghasilkan haba. Semakin pantas detiknya, semakin banyak kuasa digunakan dan semakin banyak haba dijana. PC mempunyai sink haba dan kipas untuk menyingkirkan haba; tanpanya, PC akan menjadi terlalu panas lalu terpadam dalam beberapa saat. Mikropengawal biasanya tidak mempunyai kedua-duanya kerana ia beroperasi dengan lebih sejuk dan oleh itu jauh lebih perlahan. PC menggunakan kuasa sesalur atau bateri besar untuk beberapa jam, manakala mikropengawal boleh beroperasi selama beberapa hari, bulan malah tahun menggunakan bateri kecil. Mikropengawal juga boleh mempunyai teras yang beroperasi pada kelajuan berbeza, dengan bertukar kepada teras berkuasa rendah yang lebih perlahan apabila beban CPU rendah untuk mengurangkan penggunaan kuasa.

> 💁 Sesetengah PC dan Mac menggunakan gabungan teras berkuasa tinggi yang pantas dan teras berkuasa rendah yang lebih perlahan, serta bertukar antaranya untuk menjimatkan bateri. Contohnya, cip M1 dalam komputer riba Apple terkini boleh bertukar antara 4 teras prestasi dengan 4 teras kecekapan untuk mengoptimumkan hayat bateri atau kelajuan, bergantung pada tugas yang sedang dijalankan.

✅ Buat sedikit kajian: Baca tentang CPU dalam [artikel CPU Wikipedia](https://wikipedia.org/wiki/Central_processing_unit)

#### Tugasan

Kaji Wio Terminal.

Jika anda menggunakan Wio Terminal untuk pelajaran ini, cuba cari CPU-nya. Cari bahagian *Gambaran Keseluruhan Perkakasan* pada [halaman produk Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) untuk melihat gambar bahagian dalamnya, kemudian cuba cari CPU melalui tingkap plastik lutsinar di bahagian belakang.

### Memori

Mikropengawal biasanya mempunyai dua jenis memori — memori program dan memori capaian rawak (RAM).

Memori program tidak meruap, bermakna apa-apa yang ditulis padanya kekal walaupun peranti tidak menerima kuasa. Memori ini menyimpan kod program anda.

RAM ialah memori yang digunakan oleh program untuk beroperasi, yang mengandungi pemboleh ubah yang diperuntukkan oleh program anda serta data yang dikumpulkan daripada peranti persisian. RAM bersifat meruap; apabila kuasa terputus, kandungannya akan hilang dan program anda pada asasnya akan ditetapkan semula.

> 🎓 Memori program menyimpan kod anda dan kandungannya kekal apabila tiada kuasa.

> 🎓 RAM digunakan untuk menjalankan program anda dan ditetapkan semula apabila tiada kuasa.

Seperti CPU, memori pada mikropengawal jauh lebih kecil berbanding PC atau Mac. PC biasa mungkin mempunyai 8 Gigabait (GB) RAM, atau 8,000,000,000 bait, dengan setiap bait mempunyai ruang yang cukup untuk menyimpan satu huruf atau nombor dari 0 hingga 255. Mikropengawal hanya mempunyai beberapa Kilobait (KB) RAM, dengan satu kilobait bersamaan 1,000 bait. Terminal Wio yang disebut di atas mempunyai 192KB RAM, atau 192,000 bait — lebih 40,000 kali kurang daripada PC biasa!

Rajah di bawah menunjukkan perbezaan saiz relatif antara 192KB dengan 8GB — titik kecil di tengah mewakili 192KB.

![Perbandingan antara 192KB dengan 8GB — lebih 40,000 kali lebih besar](../../../../../translated_images/ms/ram-comparison.6beb73541b42ac6f.webp)

Storan program juga lebih kecil berbanding PC. PC biasa mungkin mempunyai cakera keras 500GB untuk storan program, manakala mikropengawal mungkin hanya mempunyai beberapa kilobait atau mungkin beberapa megabait (MB) storan (1MB bersamaan 1,000KB, atau 1,000,000 bait). Terminal Wio mempunyai storan program 4MB.

✅ Buat sedikit penyelidikan: Berapakah jumlah RAM dan storan pada komputer yang anda gunakan untuk membaca bahan ini? Bagaimanakah jumlah itu berbanding dengan mikropengawal?

### Input/Output

Mikropengawal memerlukan sambungan input dan output (I/O) untuk membaca data daripada penderia dan menghantar isyarat kawalan kepada penggerak. Biasanya, mikropengawal mempunyai beberapa pin input/output (GPIO) . Pin ini boleh dikonfigurasikan dalam perisian sebagai input (iaitu menerima isyarat), atau output (iaitu menghantar isyarat).

🧠⬅️ Pin input digunakan untuk membaca nilai daripada penderia

🧠➡️ Pin output menghantar arahan kepada penggerak

✅ Anda akan mempelajari lebih lanjut tentang perkara ini dalam pelajaran seterusnya.

#### Tugasan

Kaji Terminal Wio.

Jika anda menggunakan Terminal Wio untuk pelajaran ini, cari pin GPIO. Cari bahagian *Rajah pin* pada [halaman produk Terminal Wio](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) untuk mengetahui pin yang mana satu. Terminal Wio disertakan dengan pelekat yang boleh dipasang di bahagian belakang, dengan nombor pin. Pasang pelekat itu sekarang jika anda belum berbuat demikian.

### Saiz fizikal

Mikropengawal biasanya bersaiz kecil. Yang terkecil, iaitu [Freescale Kinetis KL03 MCU, cukup kecil untuk dimuatkan di dalam lekuk bola golf](https://www.edn.com/tiny-arm-cortex-m0-based-mcu-shrinks-package/). CPU sahaja dalam PC boleh berukuran 40mm x 40mm, dan ini tidak termasuk sink haba serta kipas yang diperlukan untuk memastikan CPU dapat beroperasi lebih daripada beberapa saat tanpa terlalu panas. Saiznya jauh lebih besar berbanding mikropengawal yang lengkap. Kit pembangun Terminal Wio dengan mikropengawal, sarung, skrin serta pelbagai sambungan dan komponen pula tidak jauh lebih besar daripada CPU Intel i9 tanpa aksesori, dan jauh lebih kecil daripada CPU yang dilengkapi sink haba dan kipas!

| Peranti                          | Saiz                  |
| ------------------------------- | --------------------- |
| Freescale Kinetis KL03          | 1.6mm x 2mm x 1mm     |
| Terminal Wio                    | 72mm x 57mm x 12mm    |
| CPU Intel i9, sink haba dan kipas | 136mm x 145mm x 103mm |

### Rangka kerja dan sistem pengendalian

Disebabkan kelajuan dan saiz memorinya yang rendah, mikropengawal tidak menjalankan sistem pengendalian (OS) dalam erti kata yang digunakan untuk komputer meja. Sistem pengendalian yang membolehkan komputer anda berfungsi (Windows, Linux atau macOS) memerlukan banyak memori dan kuasa pemprosesan untuk menjalankan tugas yang tidak diperlukan langsung oleh mikropengawal. Ingat bahawa mikropengawal biasanya diprogramkan untuk melaksanakan satu atau lebih tugas yang sangat khusus, tidak seperti komputer serba guna seperti PC atau Mac yang perlu menyokong antara muka pengguna, memainkan muzik atau filem, menyediakan alat untuk menulis dokumen atau kod, bermain permainan atau melayari Internet.

Untuk memprogramkan mikropengawal tanpa OS, anda memerlukan beberapa alat bagi membina kod supaya mikropengawal dapat menjalankannya, dengan menggunakan API yang boleh berkomunikasi dengan mana-mana perkakasan persisian. Setiap mikropengawal berbeza, jadi pengeluar biasanya menyokong rangka kerja standard yang membolehkan anda mengikuti 'resipi' standard untuk membina kod dan menjalankannya pada mana-mana mikropengawal yang menyokong rangka kerja itu.

Anda boleh memprogramkan mikropengawal menggunakan OS — yang sering disebut sistem pengendalian masa nyata (RTOS), kerana sistem ini direka untuk mengendalikan penghantaran data ke dan dari perkakasan persisian dalam masa nyata. Sistem pengendalian ini sangat ringan dan menyediakan ciri seperti:

* Pelbagai bebenang, yang membolehkan kod anda menjalankan lebih daripada satu blok kod pada masa yang sama, sama ada pada berbilang teras atau secara bergilir-gilir pada satu teras
* Rangkaian untuk membolehkan komunikasi melalui Internet dengan selamat
* Antara muka pengguna grafik (GUI) komponen untuk membina antara muka pengguna (UI) pada peranti yang mempunyai skrin.

✅ Baca tentang beberapa RTOS yang berbeza: [Azure RTOS](https://azure.microsoft.com/services/rtos/?WT.mc_id=academic-17441-jabenn), [FreeRTOS](https://www.freertos.org), [Zephyr](https://www.zephyrproject.org)

#### Arduino

![Logo Arduino](../../../../../images/arduino-logo.svg)

[Arduino](https://www.arduino.cc) mungkin merupakan rangka kerja mikropengawal yang paling popular, terutamanya dalam kalangan pelajar, penggemar dan pembuat. Arduino ialah platform elektronik sumber terbuka yang menggabungkan perisian dan perkakasan. Anda boleh membeli papan yang serasi dengan Arduino daripada Arduino sendiri atau pengeluar lain, kemudian menulis kod menggunakan rangka kerja Arduino.

Papan Arduino diprogramkan dalam C atau C++. Penggunaan C/C++ membolehkan kod anda dikompil dan dijalankan dengan pantas dalam saiz yang sangat kecil, sesuatu yang diperlukan pada peranti dengan sumber terhad seperti mikropengawal. Teras aplikasi Arduino disebut lakaran dan merupakan kod C/C++ dengan 2 fungsi - `setup` dan `loop`. Apabila papan dihidupkan, kod rangka kerja Arduino akan menjalankan fungsi `setup` sekali, kemudian menjalankan fungsi `loop` berulang kali, secara berterusan sehingga kuasa dimatikan.

Anda akan menulis kod persediaan dalam fungsi `setup` , seperti menyambung kepada WiFi dan perkhidmatan awan atau memulakan pin untuk input dan output. Kod gelung anda kemudiannya akan mengandungi kod pemprosesan, seperti membaca daripada penderia dan menghantar nilainya ke awan. Biasanya, anda akan meletakkan lengah dalam setiap gelung. Contohnya, jika anda hanya mahu data penderia dihantar setiap 10 saat, anda boleh menambah lengah selama 10 saat pada penghujung gelung supaya mikropengawal boleh berehat dan menjimatkan kuasa, kemudian menjalankan gelung sekali lagi apabila diperlukan, 10 saat kemudian.

![Lakaran Arduino menjalankan setup dahulu, kemudian menjalankan loop berulang kali](../../../../../translated_images/ms/arduino-sketch.79590cb837ff7a7c.webp)

✅ Seni bina program ini dikenali sebagai *gelung peristiwa* atau *gelung mesej*. Banyak aplikasi menggunakan kaedah ini secara dalaman, dan kaedah ini ialah standard bagi kebanyakan aplikasi komputer meja yang berjalan pada OS seperti Windows, macOS atau Linux. Gelung peristiwa `loop` mendengar mesej daripada komponen antara muka pengguna seperti butang atau peranti seperti papan kekunci, lalu memberikan respons kepadanya. Anda boleh membaca lebih lanjut dalam [artikel tentang gelung peristiwa](https://wikipedia.org/wiki/Event_loop).

Arduino menyediakan pustaka standard untuk berinteraksi dengan mikropengawal dan pin I/O, dengan pelaksanaan berbeza di sebalik tabir untuk menjalankannya pada mikropengawal yang berlainan. Contohnya, fungsi [`delay` fungsi](https://www.arduino.cc/reference/en/language/functions/time/delay/) akan menghentikan program buat sementara waktu untuk tempoh tertentu, manakala fungsi [`digitalRead` fungsi](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalread/) akan membaca nilai `HIGH` atau `LOW` daripada pin yang ditetapkan, tanpa mengira papan yang digunakan untuk menjalankan kod. Pustaka standard ini bermakna kod Arduino yang ditulis untuk satu papan boleh dikompil semula untuk mana-mana papan Arduino yang lain dan akan berfungsi, dengan syarat pin adalah sama dan papan menyokong ciri yang sama.

Terdapat ekosistem besar pustaka Arduino pihak ketiga yang membolehkan anda menambah ciri tambahan pada projek Arduino, seperti menggunakan penderia dan penggerak atau menyambung kepada perkhidmatan IoT awan.

##### Tugasan

Kaji Terminal Wio.

Jika anda menggunakan Terminal Wio untuk pelajaran ini, baca semula kod yang anda tulis dalam pelajaran lepas. Cari fungsi `setup` dan `loop` . Pantau output bersiri untuk melihat fungsi loop dipanggil berulang kali. Cuba tambahkan kod pada fungsi `setup` untuk menulis pada port bersiri dan perhatikan bahawa kod ini hanya dipanggil sekali setiap kali anda but semula. Cuba but semula peranti menggunakan suis kuasa di sisi untuk menunjukkan bahawa fungsi ini dipanggil setiap kali peranti dimulakan semula.

## Penerokaan lebih mendalam tentang komputer papan tunggal

Dalam pelajaran lepas, kita memperkenalkan komputer papan tunggal. Sekarang mari kita lihat dengan lebih mendalam.

### Raspberry Pi

![Logo Raspberry Pi](../../../../../translated_images/ms/raspberry-pi-logo.4efaa16605cee054.webp)

Yayasan [Raspberry Pi](https://www.raspberrypi.org) ialah badan amal dari UK yang ditubuhkan pada 2009 untuk menggalakkan pembelajaran sains komputer, terutamanya di peringkat sekolah. Sebagai sebahagian daripada misi ini, mereka membangunkan komputer papan tunggal yang dinamakan Raspberry Pi. Raspberry Pi kini tersedia dalam 3 varian — versi bersaiz penuh, Pi Zero yang lebih kecil, dan modul pengkomputeran yang boleh dipasang ke dalam peranti IoT akhir anda.

![Raspberry Pi 4](../../../../../translated_images/ms/raspberry-pi-4.fd4590d308c3d456.webp)

Versi terkini Raspberry Pi bersaiz penuh ialah Raspberry Pi 4B. Peranti ini mempunyai CPU empat teras (4 teras) yang berjalan pada 1.5GHz, RAM 2, 4 atau 8GB, Ethernet gigabit, WiFi, 2 port HDMI yang menyokong skrin 4k, port output audio dan video komposit, serta port USB (2 USB 2.0, 2 USB 3.0), 40 pin GPIO, penyambung kamera untuk modul kamera Raspberry Pi dan slot kad SD. Semua ini terdapat pada papan berukuran 88mm x 58mm x 19.5mm dan dikuasakan oleh bekalan kuasa USB-C 3A. Harganya bermula pada US$35, jauh lebih murah daripada PC atau Mac.

> 💁 Terdapat juga komputer semua-dalam-satu Pi400 dengan Pi4 yang terbina dalam papan kekunci.

![Raspberry Pi Zero](../../../../../translated_images/ms/raspberry-pi-zero.f7a4133e1e7d54bb.webp)

Pi Zero jauh lebih kecil dan menggunakan kuasa yang lebih rendah. Peranti ini mempunyai CPU satu teras 1GHz, RAM 512MB, WiFi (pada model Zero W), satu port HDMI, satu port micro-USB, 40 pin GPIO, penyambung kamera untuk modul kamera Raspberry Pi dan slot kad SD. Saiznya 65mm x 30mm x 5mm dan penggunaan kuasanya sangat rendah. Harga Zero ialah US$5, manakala versi W dengan WiFi berharga US$10.

> 🎓 CPU dalam kedua-dua peranti ini ialah pemproses ARM, berbeza daripada pemproses Intel/AMD x86 atau x64 yang terdapat dalam kebanyakan PC dan Mac. Pemproses ini serupa dengan CPU dalam sesetengah mikropengawal, serta hampir semua telefon bimbit, Microsoft Surface X dan Mac Apple baharu yang berasaskan Apple Silicon.

Semua varian Raspberry Pi menjalankan versi Debian Linux yang dipanggil Raspberry Pi OS. Sistem ini tersedia dalam versi lite tanpa komputer meja, yang sesuai untuk projek 'tanpa paparan' yang tidak memerlukan skrin, atau versi penuh dengan persekitaran komputer meja lengkap, termasuk pelayar web, aplikasi pejabat, alat pengaturcaraan dan permainan. Oleh sebab OS ini ialah versi Debian Linux, anda boleh memasang mana-mana aplikasi atau alat yang berjalan pada Debian dan dibina untuk pemproses ARM di dalam Pi.

#### Tugasan

Kaji Raspberry Pi.

Jika anda menggunakan Raspberry Pi untuk pelajaran ini, baca tentang pelbagai komponen perkakasan pada papan tersebut.

* Anda boleh mendapatkan butiran tentang pemproses yang digunakan pada [halaman dokumentasi perkakasan Raspberry Pi](https://www.raspberrypi.org/documentation/hardware/raspberrypi/). Baca tentang pemproses yang digunakan dalam Pi anda.
* Cari pin GPIO. Baca lebih lanjut tentang pin ini dalam [dokumentasi GPIO Raspberry Pi](https://www.raspberrypi.org/documentation/hardware/raspberrypi/gpio/README.md). Gunakan [panduan Penggunaan Pin GPIO](https://www.raspberrypi.org/documentation/usage/gpio/README.md) untuk mengenal pasti pin yang berbeza pada Pi anda.

### Pengaturcaraan komputer papan tunggal

Komputer papan tunggal ialah komputer lengkap yang menjalankan OS penuh. Ini bermakna terdapat pelbagai bahasa pengaturcaraan, rangka kerja dan alat yang boleh anda gunakan untuk menulis kod padanya, tidak seperti mikropengawal yang bergantung pada sokongan papan dalam rangka kerja seperti Arduino. Kebanyakan bahasa pengaturcaraan mempunyai pustaka yang boleh mengakses pin GPIO untuk menghantar dan menerima data daripada penderia dan penggerak.

✅ Bahasa pengaturcaraan apakah yang anda biasa gunakan? Adakah bahasa itu disokong pada Linux?

Bahasa pengaturcaraan yang paling lazim digunakan untuk membina aplikasi IoT pada Raspberry Pi ialah Python. Terdapat ekosistem perkakasan yang sangat besar yang direka untuk Pi, dan hampir semuanya menyertakan kod berkaitan yang diperlukan untuk menggunakannya sebagai pustaka Python. Sesetengah ekosistem ini berasaskan 'hat' — dinamakan demikian kerana ia diletakkan di atas Pi seperti topi dan disambungkan dengan soket besar kepada 40 pin GPIO. Hat ini menyediakan keupayaan tambahan seperti skrin, penderia, kereta kawalan jauh atau penyesuai yang membolehkan anda menyambungkan penderia menggunakan kabel standard

### Penggunaan komputer papan tunggal dalam pelaksanaan IoT profesional

Komputer papan tunggal digunakan untuk penggunaan IoT profesional, bukan sekadar sebagai kit pembangun. Komputer ini dapat menyediakan cara yang berkuasa untuk mengawal perkakasan dan menjalankan tugas yang kompleks seperti menjalankan model pembelajaran mesin. Sebagai contoh, terdapat sebuah [Raspberry Pi 4 compute module](https://www.raspberrypi.org/blog/raspberry-pi-compute-module-4/) yang menyediakan semua kuasa Raspberry Pi 4 tetapi dalam faktor bentuk yang padat dan lebih murah tanpa kebanyakan port, serta direka untuk dipasang ke dalam perkakasan tersuai.

---

## 🚀 Cabaran

Cabaran dalam pelajaran lepas ialah menyenaraikan sebanyak mungkin peranti IoT yang terdapat di rumah, sekolah atau tempat kerja anda. Bagi setiap peranti dalam senarai ini, adakah anda fikir peranti tersebut dibina berasaskan mikropengawal atau komputer papan tunggal, ataupun gabungan kedua-duanya?

## Kuiz selepas kuliah

[Kuiz selepas kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/4)

## Ulang Kaji & Pembelajaran Kendiri

* Baca [Panduan memulakan Arduino](https://www.arduino.cc/en/Guide/Introduction) untuk memahami platform Arduino dengan lebih lanjut.
* Baca [pengenalan kepada Raspberry Pi 4](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/) untuk mengetahui lebih lanjut tentang Raspberry Pi.
* Ketahui lebih lanjut tentang beberapa konsep dan akronim dalam [artikel What the FAQ are CPUs, MPUs, MCUs, and GPUs dalam Electrical Engineering Journal](https://www.eejournal.com/article/what-the-faq-are-cpus-mpus-mcus-and-gpus/).

✅ Gunakan panduan ini, bersama-sama kos yang ditunjukkan dengan mengikuti pautan dalam [panduan perkakasan](../../../hardware.md) untuk menentukan platform perkakasan yang ingin anda gunakan, atau sama ada anda lebih suka menggunakan peranti maya.

## Tugasan

[Bandingkan dan bezakan mikropengawal dengan komputer papan tunggal](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->