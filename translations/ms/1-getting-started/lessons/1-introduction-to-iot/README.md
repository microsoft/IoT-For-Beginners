# Pengenalan kepada IoT

![Gambaran keseluruhan pelajaran ini dalam bentuk nota lakaran](../../../../../translated_images/ms/lesson-1.2606670fa61ee904.webp)

> Nota lakaran oleh [Nitya Narasimhan](https://github.com/nitya). Klik imej untuk versi yang lebih besar.

Pelajaran ini disampaikan sebagai sebahagian daripada [siri Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) daripada [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Pelajaran ini disampaikan dalam 2 video — pelajaran selama 1 jam dan sesi waktu pejabat selama 1 jam untuk mendalami bahagian-bahagian tertentu dalam pelajaran serta menjawab soalan.

[![Pelajaran 1: Pengenalan kepada IoT](https://img.youtube.com/vi/bVFfcYh6UBw/0.jpg)](https://youtu.be/bVFfcYh6UBw)

[![Pelajaran 1: Pengenalan kepada IoT - Sesi waktu pejabat](https://img.youtube.com/vi/YI772q5v3yI/0.jpg)](https://youtu.be/YI772q5v3yI)

> 🎥 Klik imej di atas untuk menonton video

## Kuiz sebelum kuliah

[Kuiz sebelum kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/1)

## Pengenalan

Pelajaran ini merangkumi beberapa topik pengenalan tentang Internet Benda dan membimbing anda untuk menyediakan perkakasan anda.

Dalam pelajaran ini kita akan membincangkan:

* [Apakah itu 'Internet Benda'?](#what-is-the-internet-of-things)
* [Peranti IoT](#iot-devices)
* [Sediakan peranti anda](#set-up-your-device)
* [Aplikasi IoT](#applications-of-iot)
* [Contoh peranti IoT yang mungkin ada di sekeliling anda](#examples-of-iot-devices-you-may-have-around-you)

## Apakah itu 'Internet Benda'?

Istilah 'Internet Benda' dicipta oleh [Kevin Ashton](https://wikipedia.org/wiki/Kevin_Ashton) pada tahun 1999, untuk merujuk kepada penyambungan Internet kepada dunia fizikal melalui penderia. Sejak itu, istilah ini digunakan untuk menerangkan sebarang peranti yang berinteraksi dengan dunia fizikal di sekelilingnya, sama ada dengan mengumpulkan data daripada penderia atau memberikan interaksi dunia sebenar melalui penggerak (peranti yang melakukan sesuatu seperti menghidupkan suis atau menyalakan LED), yang biasanya disambungkan kepada peranti lain atau Internet.

> **Penderia** mengumpulkan maklumat daripada persekitaran, seperti mengukur kelajuan, suhu atau lokasi.
>
> **Penggerak** menukarkan isyarat elektrik kepada interaksi dunia sebenar seperti mengaktifkan suis, menyalakan lampu, menghasilkan bunyi atau menghantar isyarat kawalan kepada perkakasan lain, contohnya untuk menghidupkan soket kuasa.

IoT sebagai bidang teknologi merangkumi lebih daripada sekadar peranti — ia turut merangkumi perkhidmatan berasaskan awan yang boleh memproses data penderia atau menghantar permintaan kepada penggerak yang disambungkan kepada peranti IoT. Ia juga merangkumi peranti yang tidak mempunyai atau tidak memerlukan sambungan Internet, yang sering dirujuk sebagai peranti pinggir. Peranti ini boleh memproses dan memberikan tindak balas kepada data penderia sendiri, biasanya menggunakan model AI yang dilatih di awan.

IoT ialah bidang teknologi yang berkembang pesat. Dianggarkan bahawa menjelang akhir tahun 2020, 30 bilion peranti IoT telah digunakan dan disambungkan kepada Internet. Pada masa hadapan, dianggarkan menjelang tahun 2025, peranti IoT akan mengumpulkan hampir 80 zettabait data atau 80 trilion gigabait. Itu jumlah data yang sangat besar!

![Graf yang menunjukkan jumlah peranti IoT aktif dari semasa ke semasa, dengan trend menaik daripada kurang 5 bilion pada tahun 2015 kepada lebih 30 bilion pada tahun 2025](../../../../../images/connected-iot-devices.svg)

✅ Buat sedikit kajian: Berapa banyak data yang dijana oleh peranti IoT sebenarnya digunakan, dan berapa banyak yang dibazirkan? Mengapakah begitu banyak data diabaikan?

Data ini ialah kunci kepada kejayaan IoT. Untuk menjadi pembangun IoT yang berjaya, anda perlu memahami data yang perlu dikumpulkan, cara mengumpulkannya, cara membuat keputusan berdasarkan data tersebut dan cara menggunakan keputusan itu untuk berinteraksi dengan dunia fizikal jika perlu.

## Peranti IoT

Huruf **T** dalam IoT bermaksud **Things** — peranti yang berinteraksi dengan dunia fizikal di sekelilingnya sama ada dengan mengumpulkan data daripada penderia atau memberikan interaksi dunia sebenar melalui penggerak.

Peranti untuk kegunaan pengeluaran atau komersial, seperti penjejak kecergasan pengguna atau pengawal mesin industri, biasanya dibuat khas. Peranti ini menggunakan papan litar tersuai, malah mungkin pemproses tersuai, yang direka untuk memenuhi keperluan tugas tertentu, sama ada cukup kecil untuk dipakai pada pergelangan tangan atau cukup tahan lasak untuk berfungsi dalam persekitaran kilang yang bersuhu tinggi, bertekanan tinggi atau bergetaran kuat.

Sebagai pembangun yang sedang mempelajari IoT atau mencipta prototaip peranti, anda perlu bermula dengan kit pembangun. Ini ialah peranti IoT serbaguna yang direka untuk digunakan oleh pembangun, selalunya dengan ciri yang tidak terdapat pada peranti pengeluaran, seperti satu set pin luaran untuk menyambungkan penderia atau penggerak, perkakasan untuk menyokong penyahpepijatan atau sumber tambahan yang akan menambah kos yang tidak perlu apabila pengeluaran dibuat secara besar-besaran.

Kit pembangun ini biasanya terbahagi kepada dua kategori — mikropengawal dan komputer papan tunggal. Kedua-duanya akan diperkenalkan di sini dan akan dibincangkan dengan lebih terperinci dalam pelajaran seterusnya.

> 💁 Telefon anda juga boleh dianggap sebagai peranti IoT serbaguna, dengan penderia dan penggerak terbina dalam. Aplikasi yang berbeza menggunakan penderia dan penggerak tersebut dengan cara yang berbeza serta menggunakan perkhidmatan awan yang berlainan. Anda juga boleh menemui beberapa tutorial IoT yang menggunakan aplikasi telefon sebagai peranti IoT.

### Mikropengawal

Mikropengawal (juga dikenali sebagai MCU, singkatan bagi unit mikropengawal) ialah komputer kecil yang terdiri daripada:

🧠 Satu atau lebih unit pemprosesan pusat (CPU) — 'otak' mikropengawal yang menjalankan program anda

💾 Memori (RAM dan memori program) — tempat program, data dan pemboleh ubah anda disimpan

🔌 Sambungan input/output (I/O) — untuk berkomunikasi dengan peranti luaran (peranti yang disambungkan) seperti penderia dan penggerak

Mikropengawal biasanya merupakan peranti pengkomputeran berkos rendah. Harga purata mikropengawal yang digunakan dalam perkakasan tersuai telah turun kepada sekitar US$0.50, dan sesetengah peranti berharga serendah US$4, dengan kos meningkat apabila lebih banyak ciri ditambahkan. Kit pembangun$boleh bermula serendah US [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html), kit pembangun mikropengawal daripada [Seeed studios](https://www.seeedstudio.com) yang mempunyai penderia, penggerak, WiFi dan skrin, berharga sekitar US$30.

![Wio Terminal](../../../../../translated_images/ms/wio-terminal.b8299ee16587db9a.webp)

> 💁 Apabila mencari maklumat tentang mikropengawal di Internet, berhati-hati jika mencari istilah **MCU** kerana hasil carian akan memaparkan banyak maklumat tentang Marvel Cinematic Universe, bukannya mikropengawal.

Mikropengawal direka untuk diprogramkan bagi melaksanakan bilangan tugas yang sangat khusus dan terhad, bukannya bertindak sebagai komputer serbaguna seperti PC atau Mac. Kecuali dalam keadaan yang sangat khusus, anda tidak boleh menyambungkan monitor, papan kekunci dan tetikus lalu menggunakannya untuk tugas umum.

Kit pembangun mikropengawal biasanya disertakan dengan penderia dan penggerak tambahan pada papan. Kebanyakan papan mempunyai satu atau lebih LED yang boleh anda programkan, bersama peranti lain seperti soket standard untuk menambah penderia atau penggerak menggunakan pelbagai ekosistem pengeluar, atau penderia terbina dalam (biasanya yang paling popular seperti penderia suhu). Sesetengah mikropengawal mempunyai sambungan wayarles terbina dalam seperti Bluetooth atau WiFi, atau mikropengawal tambahan pada papan untuk menambah sambungan ini.

> 💁 Mikropengawal biasanya diprogramkan dalam C/C++.

### Komputer papan tunggal

Komputer papan tunggal ialah peranti pengkomputeran kecil yang mempunyai semua komponen sebuah komputer lengkap pada satu papan kecil. Peranti ini mempunyai spesifikasi yang hampir sama dengan PC atau Mac meja atau komputer riba, menjalankan sistem pengendalian penuh, tetapi bersaiz kecil, menggunakan kurang kuasa dan jauh lebih murah.

![Raspberry Pi 4](../../../../../translated_images/ms/raspberry-pi-4.fd4590d308c3d456.webp)

Raspberry Pi ialah antara komputer papan tunggal yang paling popular.

Seperti mikropengawal, komputer papan tunggal mempunyai CPU, memori serta pin input/output, tetapi ia turut mempunyai ciri tambahan seperti cip grafik untuk menyambungkan monitor, output audio dan port USB untuk menyambungkan papan kekunci, tetikus serta peranti USB standard lain seperti kamera web atau storan luaran. Program disimpan pada kad SD atau cakera keras bersama sistem pengendalian, bukannya pada cip memori yang terbina dalam papan.

> 🎓 Anda boleh menganggap komputer papan tunggal sebagai versi PC atau Mac yang lebih kecil dan murah daripada komputer yang anda gunakan untuk membaca ini, dengan tambahan GPIO (input serbaguna/output) untuk berinteraksi dengan penderia dan penggerak.

Komputer papan tunggal ialah komputer berciri penuh, jadi ia boleh diprogramkan dalam apa-apa bahasa. Peranti IoT biasanya diprogramkan dalam Python.

### Pilihan perkakasan untuk pelajaran seterusnya

Semua pelajaran seterusnya merangkumi tugasan yang menggunakan peranti IoT untuk berinteraksi dengan dunia fizikal dan berkomunikasi dengan awan. Setiap pelajaran menyokong 3 pilihan peranti — Arduino (menggunakan Seeed Studios Wio Terminal), atau komputer papan tunggal, sama ada peranti fizikal (Raspberry Pi 4) atau komputer papan tunggal maya yang berjalan pada PC atau Mac anda.

Anda boleh membaca tentang perkakasan yang diperlukan untuk menyelesaikan semua tugasan dalam [panduan perkakasan](../../../hardware.md).

> 💁 Anda tidak perlu membeli sebarang perkakasan IoT untuk menyelesaikan tugasan; anda boleh melakukan semuanya menggunakan komputer papan tunggal maya.

Pilihan perkakasan terpulang kepada anda — ia bergantung pada perkakasan yang tersedia di rumah atau sekolah anda, serta bahasa pengaturcaraan yang anda ketahui atau ingin pelajari. Kedua-dua jenis perkakasan menggunakan ekosistem penderia yang sama, jadi jika anda bermula dengan satu pilihan, anda boleh beralih kepada pilihan yang lain tanpa perlu menggantikan kebanyakan kit. Komputer papan tunggal maya setara dengan belajar menggunakan Raspberry Pi, dan kebanyakan kod boleh dipindahkan ke Pi jika anda akhirnya mendapatkan peranti dan penderia.

### Kit pembangun Arduino

Jika anda berminat mempelajari pembangunan mikropengawal, anda boleh menyelesaikan tugasan menggunakan peranti Arduino. Anda memerlukan pemahaman asas tentang pengaturcaraan C/C++; pelajaran ini hanya akan mengajar kod yang berkaitan dengan rangka kerja Arduino, penderia dan penggerak yang digunakan serta pustaka yang berinteraksi dengan awan.

Tugasan ini akan menggunakan [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn) dengan [sambungan PlatformIO untuk pembangunan mikropengawal](https://platformio.org). Anda juga boleh menggunakan Arduino IDE jika anda berpengalaman dengan alat ini, kerana arahan tidak akan disediakan.

### Kit pembangun komputer papan tunggal

Jika anda berminat mempelajari pembangunan IoT menggunakan komputer papan tunggal, anda boleh menyelesaikan tugasan menggunakan Raspberry Pi atau peranti maya yang berjalan pada PC atau Mac anda.

Anda memerlukan pemahaman asas tentang pengaturcaraan Python, kerana pelajaran ini hanya akan mengajar kod yang berkaitan dengan penderia dan penggerak yang digunakan serta pustaka yang berinteraksi dengan awan.

> 💁 Jika anda ingin belajar menulis kod dalam Python, lihat dua siri video berikut:
>
> * [Python untuk pemula](https://channel9.msdn.com/Series/Intro-to-Python-Development?WT.mc_id=academic-17441-jabenn)
> * [Lagi Python untuk pemula](https://channel9.msdn.com/Series/More-Python-for-Beginners?WT.mc_id=academic-7372-jabenn)

Tugasan ini akan menggunakan [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn).

Jika anda menggunakan Raspberry Pi, anda boleh menjalankan Pi dengan versi desktop penuh Raspberry Pi OS dan melakukan semua pengekodan terus pada Pi menggunakan [versi Raspberry Pi OS bagi VS Code](https://code.visualstudio.com/docs/setup/raspberry-pi?WT.mc_id=academic-17441-jabenn), atau jalankan Pi sebagai peranti tanpa kepala dan menulis kod daripada PC atau Mac anda menggunakan VS Code dengan [sambungan Remote SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) yang membolehkan anda menyambung kepada Pi dan mengedit, menyahpepijat serta menjalankan kod seolah-olah anda menulis kod terus padanya.

Jika anda memilih pilihan peranti maya, anda akan menulis kod terus pada komputer anda. Daripada mengakses penderia dan penggerak, anda akan menggunakan alat untuk mensimulasikan perkakasan ini, menyediakan nilai penderia yang boleh anda tentukan dan memaparkan hasil penggerak pada skrin.

## Sediakan peranti anda

Sebelum mula memprogramkan peranti IoT anda, anda perlu melakukan sedikit persediaan. Ikuti arahan yang berkaitan di bawah, bergantung pada peranti yang akan anda gunakan.

> 💁 Jika anda belum mempunyai peranti, rujuk [panduan perkakasan](../../../hardware.md) untuk membantu anda menentukan peranti yang akan digunakan dan perkakasan tambahan yang perlu dibeli. Anda tidak perlu membeli perkakasan, kerana semua projek boleh dijalankan menggunakan perkakasan maya.

Arahan ini menyertakan pautan ke laman web pihak ketiga daripada pencipta perkakasan atau alat yang akan anda gunakan. Ini bagi memastikan anda sentiasa menggunakan arahan terkini untuk pelbagai alat dan perkakasan.

Ikuti panduan yang berkaitan untuk menyediakan peranti anda dan melengkapkan projek 'Hello World'. Ini merupakan langkah pertama untuk mencipta lampu malam IoT sepanjang 4 pelajaran dalam bahagian pengenalan ini.

* [Arduino - Wio Terminal](wio-terminal.md)
* [Komputer papan tunggal - Raspberry Pi](pi.md)
* [Komputer papan tunggal - Peranti maya](virtual-device.md)

✅ Anda akan menggunakan VS Code untuk Arduino dan komputer papan tunggal. Jika anda belum pernah menggunakannya, baca maklumat lanjut di [laman VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

## Aplikasi IoT

IoT merangkumi pelbagai kes penggunaan yang luas dalam beberapa kumpulan utama:

* IoT pengguna
* IoT komersial
* IoT perindustrian
* IoT infrastruktur

✅ Buat sedikit kajian: Bagi setiap bidang yang diterangkan di bawah, cari satu contoh konkrit yang tidak diberikan dalam teks.

### IoT Pengguna

IoT pengguna merujuk kepada peranti IoT yang dibeli dan digunakan oleh pengguna di rumah. Sesetengah peranti ini amat berguna, seperti pembesar suara pintar, sistem pemanasan pintar dan pembersih vakum robot. Kegunaan peranti lain pula boleh dipersoalkan, seperti pili yang dikawal suara, yang menyebabkan anda tidak dapat menutupnya kerana kawalan suara tidak dapat mendengar suara anda apabila air sedang mengalir.

Peranti IoT pengguna membolehkan orang ramai melakukan lebih banyak perkara dalam persekitaran mereka, terutamanya 1 bilion orang yang mempunyai ketidakupayaan. Pembersih vakum robot boleh membantu memastikan lantai bersih bagi mereka yang mempunyai masalah pergerakan dan tidak dapat menyedut hampagas sendiri; ketuhar kawalan suara membolehkan orang yang mempunyai penglihatan atau kawalan motor yang terhad memanaskan ketuhar hanya dengan suara mereka; pemantau kesihatan membolehkan pesakit memantau sendiri keadaan kronik mereka dengan kemas kini yang lebih kerap dan terperinci tentang keadaan mereka. Peranti ini semakin lazim sehingga kanak-kanak kecil pun menggunakannya dalam kehidupan harian. Contohnya, pelajar yang mengikuti persekolahan maya semasa pandemik COVID menetapkan pemasa pada peranti rumah pintar untuk menjejaki tugasan sekolah mereka atau menetapkan penggera untuk mengingatkan mereka tentang kelas yang akan datang.

✅ Apakah peranti IoT pengguna yang anda miliki atau pakai, atau yang terdapat di rumah anda?

### IoT Komersial

IoT komersial merangkumi penggunaan IoT di tempat kerja. Dalam persekitaran pejabat, penderia kehadiran dan pengesan gerakan boleh digunakan untuk mengurus pencahayaan dan pemanasan, supaya lampu dan pemanas hanya dihidupkan apabila diperlukan, sekali gus mengurangkan kos dan pelepasan karbon. Di kilang, peranti IoT boleh memantau bahaya keselamatan seperti pekerja yang tidak memakai topi keselamatan atau tahap bunyi yang telah mencapai paras berbahaya. Dalam peruncitan, peranti IoT boleh mengukur suhu storan sejuk dan memaklumkan pemilik kedai jika peti sejuk atau peti beku berada di luar julat suhu yang diperlukan. Peranti tersebut juga boleh memantau barangan di rak untuk mengarahkan pekerja mengisi semula hasil jualan yang telah habis. Industri pengangkutan semakin bergantung pada IoT untuk memantau lokasi kenderaan, menjejaki jarak perjalanan di jalan raya bagi mengenakan caj kepada pengguna jalan raya, menjejaki waktu pemandu dan pematuhan waktu rehat, atau memberitahu kakitangan apabila kenderaan menghampiri depoh supaya mereka boleh bersedia untuk memuatkan atau memunggah barang.

✅ Apakah peranti IoT komersial yang terdapat di sekolah atau tempat kerja anda?

### IoT Industri (IIoT)

IoT industri, atau IIoT, ialah penggunaan peranti IoT untuk mengawal dan mengurus jentera pada skala besar. Penggunaannya merangkumi pelbagai bidang, daripada kilang hingga pertanian digital.

Kilang menggunakan peranti IoT dalam pelbagai cara. Jentera boleh dipantau dengan berbilang penderia untuk menjejaki perkara seperti suhu, getaran dan kelajuan putaran. Data ini kemudiannya boleh dipantau supaya mesin boleh dihentikan jika beroperasi di luar had tertentu—contohnya, jika mesin menjadi terlalu panas, mesin itu akan dimatikan. Data ini juga boleh dikumpulkan dan dianalisis dari semasa ke semasa untuk melakukan penyelenggaraan ramalan. Dalam kaedah ini, model AI akan meneliti data sebelum kerosakan berlaku dan menggunakannya untuk meramalkan kerosakan lain sebelum berlaku.

Pertanian digital penting jika planet ini ingin membekalkan makanan kepada populasi yang semakin meningkat, terutamanya bagi 2 bilion orang dalam 500 juta isi rumah yang bergantung pada [pertanian sara diri](https://wikipedia.org/wiki/Subsistence_agriculture). Pertanian digital boleh terdiri daripada beberapa penderia yang berharga beberapa dolar hingga sistem komersial berskala besar. Petani boleh bermula dengan memantau suhu dan menggunakan [darjah hari pertumbuhan](https://wikipedia.org/wiki/Growing_degree-day) untuk meramalkan masa tanaman sedia dituai. Mereka boleh menyambungkan pemantauan kelembapan tanah kepada sistem penyiraman automatik untuk membekalkan tanaman mereka dengan air secukupnya, tanpa berlebihan, bagi memastikan tanaman tidak kering dan air tidak dibazirkan. Petani juga melangkah lebih jauh dengan menggunakan dron, data satelit dan AI untuk memantau pertumbuhan tanaman, penyakit dan kualiti tanah di kawasan ladang yang sangat luas.

✅ Apakah peranti IoT lain yang boleh membantu petani?

### IoT Infrastruktur

IoT infrastruktur ialah pemantauan dan pengawalan infrastruktur setempat dan global yang digunakan oleh orang ramai setiap hari.

[Bandar Pintar](https://wikipedia.org/wiki/Smart_city) ialah kawasan bandar yang menggunakan peranti IoT untuk mengumpulkan data tentang bandar dan menggunakannya bagi menambah baik cara bandar itu beroperasi. Bandar ini biasanya diurus melalui kerjasama antara kerajaan tempatan, ahli akademik dan perniagaan tempatan, dengan menjejaki dan mengurus pelbagai perkara daripada pengangkutan hingga tempat letak kereta dan pencemaran. Contohnya, pencemaran udara penting kepada penduduk setempat di Copenhagen, Denmark, maka pencemaran itu diukur dan datanya digunakan untuk memberikan maklumat tentang laluan berbasikal dan berjoging yang paling bersih.

[Grid kuasa pintar](https://wikipedia.org/wiki/Smart_grid) membolehkan analisis permintaan kuasa yang lebih baik dengan mengumpulkan data penggunaan pada peringkat rumah individu. Data ini boleh membantu membuat keputusan di peringkat negara, termasuk menentukan lokasi untuk membina stesen janakuasa baharu, serta di peringkat individu dengan memberikan maklumat kepada pengguna tentang jumlah kuasa yang digunakan, masa penggunaannya, malah cadangan untuk mengurangkan kos, seperti mengecas kereta elektrik pada waktu malam.

✅ Jika anda boleh menambahkan peranti IoT untuk mengukur apa-apa sahaja di tempat tinggal anda, apakah yang akan anda ukur?

## Contoh peranti IoT yang mungkin ada di sekitar anda

Anda pasti terkejut melihat betapa banyaknya peranti IoT di sekitar anda. Saya sedang menulis dari rumah dan saya mempunyai peranti berikut yang disambungkan ke Internet dengan ciri pintar seperti kawalan aplikasi, kawalan suara atau keupayaan menghantar data kepada saya melalui telefon:

* Beberapa pembesar suara pintar
* Peti sejuk, mesin basuh pinggan mangkuk, ketuhar dan ketuhar gelombang mikro
* Pemantau elektrik untuk panel solar
* Palam pintar
* Loceng pintu video dan kamera keselamatan
* Termostat pintar dengan beberapa penderia bilik pintar
* Pembuka pintu garaj
* Sistem hiburan rumah dan TV kawalan suara
* Lampu
* Penjejak kecergasan dan kesihatan

Semua jenis peranti ini mempunyai penderia dan/atau penggerak serta berkomunikasi dengan Internet. Saya boleh mengetahui melalui telefon jika pintu garaj saya terbuka, dan meminta pembesar suara pintar saya menutupnya. Saya juga boleh menetapkan pemasa supaya jika pintu itu masih terbuka pada waktu malam, pintu itu akan tertutup secara automatik. Apabila loceng pintu saya berbunyi, saya boleh melihat melalui telefon siapa yang berada di situ, tidak kira di mana saya berada di dunia, dan bercakap dengan mereka melalui pembesar suara dan mikrofon yang terbina dalam loceng pintu itu. Saya boleh memantau glukosa darah, kadar denyutan jantung dan corak tidur saya, serta mencari corak dalam data untuk meningkatkan kesihatan saya. Saya boleh mengawal lampu melalui awan dan duduk dalam gelap apabila sambungan Internet saya terputus.

---

## 🚀 Cabaran

Senaraikan sebanyak mungkin peranti IoT yang terdapat di rumah, sekolah atau tempat kerja anda—mungkin jumlahnya lebih banyak daripada yang anda sangka!

## Kuiz selepas kuliah

[Kuiz selepas kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/2)

## Ulang Kaji & Pembelajaran Kendiri

Baca tentang manfaat dan kegagalan projek IoT pengguna. Semak laman berita untuk mencari artikel tentang kejadian yang tidak diingini, seperti isu privasi, masalah perkakasan atau masalah yang disebabkan oleh kekurangan sambungan.

Beberapa contoh:

* Lihat akaun Twitter **[Internet of Sh*t](https://twitter.com/internetofshit)** *(amaran kata-kata kesat)* untuk melihat beberapa contoh kegagalan IoT pengguna yang menarik.
* [c|net - Apple Watch saya menyelamatkan nyawa saya: 5 orang berkongsi kisah mereka](https://www.cnet.com/news/apple-watch-lifesaving-health-features-read-5-peoples-stories/)
* [c|net - Juruteknik ADT mengaku bersalah kerana mengintip rakaman kamera pelanggan selama bertahun-tahun](https://www.cnet.com/news/adt-home-security-technician-pleads-guilty-to-spying-on-customer-camera-feeds-for-years/) *(amaran pencetus - pengintipan tanpa persetujuan)*

## Tugasan

[Kaji satu projek IoT](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->