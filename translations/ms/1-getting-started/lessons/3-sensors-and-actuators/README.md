# Berinteraksi dengan dunia fizikal menggunakan penderia dan penggerak

![Gambaran keseluruhan pelajaran ini dalam bentuk nota lakaran](../../../../../translated_images/ms/lesson-3.cc3b7b4cd646de59.webp)

> Nota lakaran oleh [Nitya Narasimhan](https://github.com/nitya). Klik imej untuk melihat versi yang lebih besar.

Pelajaran ini disampaikan sebagai sebahagian daripada [siri Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) daripada [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Pelajaran ini disampaikan dalam 2 video — pelajaran selama 1 jam dan sesi waktu pejabat selama 1 jam yang membincangkan bahagian tertentu dengan lebih mendalam serta menjawab soalan.

[![Pelajaran 3: Berinteraksi dengan Dunia Fizikal menggunakan Penderia dan Penggerak](https://img.youtube.com/vi/Lqalu1v6aF4/0.jpg)](https://youtu.be/Lqalu1v6aF4)

[![Pelajaran 3: Berinteraksi dengan Dunia Fizikal menggunakan Penderia dan Penggerak - Sesi waktu pejabat](https://img.youtube.com/vi/qR3ekcMlLWA/0.jpg)](https://youtu.be/qR3ekcMlLWA)

> 🎥 Klik imej di atas untuk menonton video

## Kuiz prakuliah

[Kuiz prakuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/5)

## Pengenalan

Pelajaran ini memperkenalkan dua konsep penting untuk peranti IoT anda — penderia dan penggerak. Anda juga akan mencuba kedua-duanya sendiri dengan menambahkan penderia cahaya pada projek IoT anda, kemudian menambahkan LED yang dikawal oleh aras cahaya untuk membina lampu malam.

Dalam pelajaran ini, kita akan membincangkan:

* [Apakah penderia?](#what-are-sensors)
* [Menggunakan penderia](#use-a-sensor)
* [Jenis penderia](#sensor-types)
* [Apakah penggerak?](#what-are-actuators)
* [Menggunakan penggerak](#use-an-actuator)
* [Jenis penggerak](#actuator-types)

## Apakah penderia?

Penderia ialah peranti perkakasan yang mengesan dunia fizikal — iaitu, mengukur satu atau lebih sifat di sekelilingnya dan menghantar maklumat itu kepada peranti IoT. Penderia merangkumi pelbagai jenis peranti kerana begitu banyak perkara yang boleh diukur, daripada sifat semula jadi seperti suhu udara kepada interaksi fizikal seperti pergerakan.

Antara penderia yang biasa termasuk:

* Penderia suhu — penderia ini mengesan suhu udara atau suhu bahan yang direndam di dalamnya. Bagi penggemar dan pembangun, penderia ini sering digabungkan dengan penderia tekanan udara dan kelembapan dalam satu penderia.
* Butang — penderia ini mengesan apabila butang ditekan.
* Penderia cahaya — penderia ini mengesan aras cahaya dan boleh mengesan warna tertentu, cahaya UV, cahaya IR atau cahaya tampak umum.
* Kamera — kamera mengesan gambaran visual dunia dengan mengambil gambar atau menstrim video.
* Akselerometer — penderia ini mengesan pergerakan dalam pelbagai arah.
* Mikrofon — penderia ini mengesan bunyi, sama ada aras bunyi umum atau bunyi berarah.

✅ Buat sedikit kajian. Apakah penderia yang terdapat pada telefon anda?

Semua penderia mempunyai satu persamaan — penderia menukarkan apa sahaja yang dikesannya kepada isyarat elektrik yang boleh ditafsirkan oleh peranti IoT. Cara isyarat elektrik ini ditafsirkan bergantung pada penderia serta protokol komunikasi yang digunakan untuk berkomunikasi dengan peranti IoT.

## Menggunakan penderia

Ikuti panduan yang berkaitan di bawah untuk menambahkan penderia pada peranti IoT anda:

* [Arduino - Wio Terminal](wio-terminal-sensor.md)
* [Komputer papan tunggal - Raspberry Pi](pi-sensor.md)
* [Komputer papan tunggal - Peranti maya](virtual-device-sensor.md)

## Jenis penderia

Penderia boleh berupa analog atau digital.

### Penderia analog

Antara penderia yang paling asas ialah penderia analog. Penderia ini menerima voltan daripada peranti IoT, komponen penderia melaraskan voltan tersebut, kemudian voltan yang dikembalikan oleh penderia diukur untuk mendapatkan nilai penderia.

> 🎓 Voltan ialah ukuran daya tolakan untuk menggerakkan elektrik dari satu tempat ke tempat lain, seperti dari terminal positif bateri ke terminal negatif. Contohnya, bateri AA standard mempunyai voltan 1.5V (V ialah simbol bagi volt) dan boleh menolak elektrik dengan daya 1.5V dari terminal positifnya ke terminal negatifnya. Perkakasan elektrik yang berbeza memerlukan voltan yang berbeza untuk berfungsi. Contohnya, LED boleh menyala dengan voltan antara 2-3V, tetapi mentol pijar 100W memerlukan 240V. Anda boleh membaca lebih lanjut tentang voltan di [halaman Voltan di Wikipedia](https://wikipedia.org/wiki/Voltage).

Satu contoh ialah potensiometer. Ini ialah tombol yang boleh diputar antara dua kedudukan dan penderia mengukur putarannya.

![Potensiometer pada kedudukan pertengahan menerima 5 volt dan mengembalikan 3.8 volt](../../../../../translated_images/ms/potentiometer.35a348b9ce22f6ec.webp)

Peranti IoT akan menghantar isyarat elektrik pada voltan tertentu kepada potensiometer, seperti (5V). Apabila potensiometer dilaraskan, voltan yang keluar dari bahagian satu lagi akan berubah. Bayangkan anda mempunyai potensiometer berbentuk tombol yang ditandakan dari 0 hingga [11](https://wikipedia.org/wiki/Up_to_eleven), seperti tombol kelantangan pada penguat. Apabila potensiometer berada pada kedudukan mati sepenuhnya (0) maka 0V (0 volt) akan keluar. Apabila potensiometer berada pada kedudukan hidup sepenuhnya (11), 5V (5 volt) akan keluar.

> 🎓 Ini ialah penerangan yang terlalu ringkas. Anda boleh membaca lebih lanjut tentang potensiometer dan perintang boleh ubah di [halaman Wikipedia tentang potensiometer](https://wikipedia.org/wiki/Potentiometer).

Voltan yang keluar daripada penderia kemudian dibaca oleh peranti IoT, dan peranti itu boleh bertindak balas terhadapnya. Bergantung pada penderia, voltan ini boleh menjadi nilai sewenang-wenangnya atau dipetakan kepada unit piawai. Contohnya, penderia suhu analog yang berasaskan [termistor](https://wikipedia.org/wiki/Thermistor) mengubah rintangannya bergantung pada suhu. Voltan output kemudiannya boleh ditukar kepada suhu dalam Kelvin, dan seterusnya kepada °C atau °F, melalui pengiraan dalam kod.

✅ Pada pendapat anda, apakah yang berlaku jika penderia mengembalikan voltan yang lebih tinggi daripada voltan yang dihantar (contohnya, daripada bekalan kuasa luaran)? ⛔️ JANGAN uji perkara ini.

#### Penukaran analog kepada digital

Peranti IoT bersifat digital — peranti ini tidak boleh berfungsi dengan nilai analog, sebaliknya hanya berfungsi dengan 0 dan 1. Ini bermakna nilai penderia analog perlu ditukar kepada isyarat digital sebelum boleh diproses. Banyak peranti IoT mempunyai penukar analog kepada digital (ADC) untuk menukar input analog kepada perwakilan digital bagi nilainya. Penderia juga boleh berfungsi dengan ADC melalui papan penyambung. Contohnya, dalam ekosistem Seeed Grove dengan Raspberry Pi, penderia analog disambungkan ke port tertentu pada 'hat' yang dipasang pada Pi dan disambungkan ke pin GPIO Pi. Hat ini mempunyai ADC untuk menukar voltan kepada isyarat digital yang boleh dihantar keluar melalui pin GPIO Pi.

Bayangkan anda mempunyai penderia cahaya analog yang disambungkan kepada peranti IoT yang menggunakan 3.3V dan mengembalikan nilai 1V. Nilai 1V ini tidak bermakna dalam dunia digital, jadi nilai itu perlu ditukar. Voltan akan ditukar kepada nilai analog menggunakan skala yang bergantung pada peranti dan penderia. Satu contoh ialah penderia cahaya Seeed Grove yang mengeluarkan nilai dari 0 hingga 1,023. Bagi penderia ini yang beroperasi pada 3.3V, output 1V akan bersamaan dengan nilai 300. Peranti IoT tidak dapat mengendalikan 300 sebagai nilai analog, jadi nilai itu akan ditukar kepada `0000000100101100`, iaitu perwakilan binari bagi 300 oleh Grove hat. Nilai ini kemudiannya akan diproses oleh peranti IoT.

✅ Jika anda tidak tahu tentang binari, buat sedikit kajian untuk mengetahui cara nombor diwakili dengan 0 dan 1. Pelajaran pengenalan binari daripada [BBC Bitesize](https://www.bbc.co.uk/bitesize/guides/zwsbwmn/revision/1) ialah tempat yang bagus untuk bermula.

Dari sudut pengekodan, semua ini biasanya dikendalikan oleh pustaka yang disertakan bersama penderia, jadi anda tidak perlu bimbang tentang penukaran ini sendiri. Untuk penderia cahaya Grove, anda boleh menggunakan pustaka Python dan memanggil `light` sifat itu, atau menggunakan pustaka Arduino dan memanggil `analogRead` untuk mendapatkan nilai 300.

### Penderia digital

Seperti penderia analog, penderia digital mengesan persekitaran dengan mengesan perubahan voltan elektrik. Bezanya, penderia ini mengeluarkan isyarat digital, sama ada dengan mengukur hanya dua keadaan atau menggunakan ADC terbina dalam. Penderia digital semakin lazim untuk mengelakkan keperluan menggunakan ADC pada papan penyambung atau pada peranti IoT itu sendiri.

Penderia digital yang paling ringkas ialah butang atau suis. Penderia ini mempunyai dua keadaan, hidup atau mati.

![Butang menerima 5 volt. Apabila tidak ditekan, butang mengembalikan 0 volt; apabila ditekan, butang mengembalikan 5 volt](../../../../../translated_images/ms/button.eadb560b77ac45e5.webp)

Pin pada peranti IoT seperti pin GPIO boleh mengukur isyarat ini secara langsung sebagai 0 atau 1. Jika voltan yang dihantar sama dengan voltan yang dikembalikan, nilai yang dibaca ialah 1; jika tidak, nilai yang dibaca ialah 0. Isyarat ini tidak perlu ditukar kerana nilainya hanya boleh menjadi 1 atau 0.

> 💁 Voltan tidak pernah tepat sepenuhnya, terutamanya kerana komponen dalam penderia mempunyai rintangan tertentu, jadi biasanya terdapat toleransi. Contohnya, pin GPIO pada Raspberry Pi beroperasi pada 3.3V dan membaca isyarat pulangan melebihi 1.8V sebagai 1, manakala isyarat di bawah 1.8V dibaca sebagai 0.

* 3.3V masuk ke dalam butang. Butang dimatikan, maka 0V keluar dan nilainya ialah 0
* 3.3V masuk ke dalam butang. Butang dihidupkan, maka 3.3V keluar dan nilainya ialah 1

Penderia digital yang lebih canggih membaca nilai analog, kemudian menukarkannya kepada isyarat digital menggunakan ADC terbina dalam. Contohnya, penderia suhu digital masih menggunakan termogandingan dengan cara yang sama seperti penderia analog, dan masih mengukur perubahan voltan yang disebabkan oleh rintangan termogandingan pada suhu semasa. Daripada mengembalikan nilai analog dan bergantung pada peranti atau papan penyambung untuk menukarkannya kepada isyarat digital, ADC yang terbina dalam penderia akan menukar nilai itu dan menghantarnya sebagai siri 0 dan 1 kepada peranti IoT. 0 dan 1 ini dihantar dengan cara yang sama seperti isyarat digital daripada butang, dengan 1 mewakili voltan penuh dan 0 mewakili 0v.

![Penderia suhu digital menukar bacaan analog kepada data binari dengan 0 sebagai 0 volt dan 1 sebagai 5 volt sebelum menghantarnya kepada peranti IoT](../../../../../translated_images/ms/temperature-as-digital.85004491b977bae1.webp)

Penghantaran data digital membolehkan penderia menjadi lebih canggih dan menghantar data yang lebih terperinci, termasuk data yang disulitkan untuk penderia selamat. Salah satu contohnya ialah kamera. Kamera ialah penderia yang merakam imej dan menghantarnya sebagai data digital yang mengandungi imej itu, biasanya dalam format termampat seperti JPEG, untuk dibaca oleh peranti IoT. Kamera juga boleh menstrim video dengan merakam imej dan menghantar sama ada keseluruhan imej satu demi satu atau strim video termampat.

## Apakah penggerak?

Penggerak ialah lawan kepada penderia — penggerak menukarkan isyarat elektrik daripada peranti IoT anda kepada interaksi dengan dunia fizikal, seperti memancarkan cahaya atau bunyi, atau menggerakkan motor.

Antara penggerak yang biasa termasuk:

* LED — LED memancarkan cahaya apabila dihidupkan
* Pembesar suara — pembesar suara mengeluarkan bunyi berdasarkan isyarat yang dihantar kepadanya, daripada buzzer asas hingga pembesar suara audio yang boleh memainkan muzik
* Motor pelangkah — motor ini menukarkan isyarat kepada putaran pada kadar tertentu, seperti memutarkan tombol sebanyak 90°
* Geganti — suis ini boleh dihidupkan atau dimatikan oleh isyarat elektrik. Geganti membolehkan voltan kecil daripada peranti IoT menghidupkan voltan yang lebih besar.
* Skrin — skrin ialah penggerak yang lebih kompleks dan memaparkan maklumat pada paparan berbilang segmen. Skrin merangkumi paparan LED ringkas hingga monitor video resolusi tinggi.

✅ Buat sedikit kajian. Apakah penggerak yang terdapat pada telefon anda?

## Menggunakan penggerak

Ikuti panduan yang berkaitan di bawah untuk menambahkan penggerak pada peranti IoT anda, yang dikawal oleh penderia, bagi membina lampu malam IoT. Peranti ini akan mengumpulkan bacaan aras cahaya daripada penderia cahaya dan menggunakan LED sebagai penggerak untuk memancarkan cahaya apabila aras cahaya yang dikesan terlalu rendah.

![Carta alir tugasan yang menunjukkan aras cahaya dibaca dan diperiksa, kemudian LED dikawal](../../../../../translated_images/ms/assignment-1-flow.7552a51acb1a5ec8.webp)

* [Arduino - Wio Terminal](wio-terminal-actuator.md)
* [Komputer papan tunggal - Raspberry Pi](pi-actuator.md)
* [Komputer papan tunggal - Peranti maya](virtual-device-actuator.md)

## Jenis penggerak

Seperti penderia, penggerak boleh berupa analog atau digital.

### Penggerak analog

Penggerak analog menerima isyarat analog dan menukarkannya kepada sejenis interaksi, yang berubah mengikut voltan yang dibekalkan.

Satu contoh ialah lampu boleh malap, seperti lampu yang mungkin ada di rumah anda. Jumlah voltan yang dibekalkan kepada lampu menentukan kecerahannya.

![Lampu yang dimalapkan dengan voltan rendah dan lebih terang dengan voltan yang lebih tinggi](../../../../../translated_images/ms/dimmable-light.9ceffeb195dec1a8.webp)

Seperti sensor, peranti IoT sebenar beroperasi menggunakan isyarat digital, bukan analog. Ini bermakna untuk menghantar isyarat analog, peranti IoT memerlukan penukar digital kepada analog (DAC), sama ada terus pada peranti IoT atau pada papan penyambung. Penukar ini akan menukarkan 0 dan 1 daripada peranti IoT kepada voltan analog yang boleh digunakan oleh penggerak.

✅ Pada pendapat anda, apakah yang akan berlaku jika peranti IoT menghantar voltan yang lebih tinggi daripada yang boleh dikendalikan oleh penggerak?
⛔️ JANGAN uji perkara ini.

#### Modulasi Lebar Denyut

Pilihan lain untuk menukar isyarat digital daripada peranti IoT kepada isyarat analog ialah modulasi lebar denyut. Kaedah ini melibatkan penghantaran banyak denyut digital pendek yang bertindak seolah-olah isyarat analog.

Sebagai contoh, anda boleh menggunakan PWM untuk mengawal kelajuan motor.

Bayangkan anda sedang mengawal motor dengan bekalan 5V. Anda menghantar denyut pendek kepada motor, menukar voltan kepada tinggi (5V) selama dua perseratus saat (0.02s). Dalam tempoh itu motor anda boleh berputar sebanyak satu persepuluh pusingan, atau 36°. Isyarat itu kemudian berhenti seketika selama dua perseratus saat (0.02s), sambil menghantar isyarat rendah (0V). Setiap kitaran hidup kemudian mati berlangsung selama 0.04s. Kitaran itu kemudian berulang.

![Putaran motor melalui modulasi lebar denyut pada 150 RPM](../../../../../translated_images/ms/pwm-motor-150rpm.83347ac04ca38482.webp)

Ini bermakna dalam satu saat terdapat 25 denyut 5V selama 0.02s yang memutarkan motor, setiap satunya diikuti jeda 0.02s pada 0V yang tidak memutarkan motor. Setiap denyut memutarkan motor sebanyak satu persepuluh pusingan, bermakna motor melengkapkan 2.5 pusingan sesaat. Anda telah menggunakan isyarat digital untuk memutarkan motor pada kelajuan 2.5 pusingan sesaat, atau 150 [putaran seminit](https://wikipedia.org/wiki/Revolutions_per_minute) (ukuran halaju putaran yang tidak standard).

```output
25 pulses per second x 0.1 rotations per pulse = 2.5 rotations per second
2.5 rotations per second x 60 seconds in a minute = 150rpm
```

> 🎓 Apabila isyarat PWM berada dalam keadaan hidup separuh masa dan mati separuh masa, ia disebut sebagai [kitar tugas 50%](https://wikipedia.org/wiki/Duty_cycle). Kitar tugas diukur sebagai peratusan masa isyarat berada dalam keadaan hidup berbanding keadaan mati.

![Putaran motor melalui modulasi lebar denyut pada 75 RPM](../../../../../translated_images/ms/pwm-motor-75rpm.a5e4c939934b6e14.webp)

Anda boleh mengubah kelajuan motor dengan mengubah tempoh denyut. Sebagai contoh, dengan motor yang sama, anda boleh mengekalkan masa kitaran yang sama iaitu 0.04s, dengan denyut hidup dipendekkan kepada 0.01s dan denyut mati dipanjangkan kepada 0.03s. Bilangan denyut sesaat kekal sama (25), tetapi setiap denyut hidup hanya separuh panjangnya. Denyut yang separuh panjang hanya memutarkan motor sebanyak satu perdua puluh pusingan, dan pada 25 denyut sesaat motor akan melengkapkan 1.25 pusingan sesaat atau 75rpm. Dengan mengubah kelajuan denyut isyarat digital, anda telah mengurangkan separuh kelajuan motor analog.

```output
25 pulses per second x 0.05 rotations per pulse = 1.25 rotations per second
1.25 rotations per second x 60 seconds in a minute = 75rpm
```

✅ Bagaimanakah anda akan memastikan putaran motor lancar, terutamanya pada kelajuan rendah? Adakah anda akan menggunakan sebilangan kecil denyut panjang dengan jeda panjang, atau banyak denyut yang sangat pendek dengan jeda yang sangat pendek?

> 💁 Sesetengah sensor juga menggunakan PWM untuk menukar isyarat analog kepada isyarat digital.

> 🎓 Anda boleh membaca lebih lanjut tentang modulasi lebar denyut di [halaman modulasi lebar denyut di Wikipedia](https://wikipedia.org/wiki/Pulse-width_modulation).

### Penggerak digital

Penggerak digital, seperti sensor digital, sama ada mempunyai dua keadaan yang dikawal oleh voltan tinggi atau rendah, atau mempunyai DAC terbina dalam untuk menukar isyarat digital kepada isyarat analog.

Satu penggerak digital yang mudah ialah LED. Apabila peranti menghantar isyarat digital 1, voltan tinggi dihantar lalu menyalakan LED. Apabila isyarat digital 0 dihantar, voltan menurun kepada 0V dan LED terpadam.

![LED terpadam pada 0 volt dan menyala pada 5V](../../../../../translated_images/ms/led.ec6d94f66676a174.webp)

✅ Apakah penggerak dua keadaan ringkas lain yang boleh anda fikirkan? Satu contohnya ialah solenoid, iaitu elektromagnet yang boleh diaktifkan untuk melakukan perkara seperti menggerakkan selak pintu bagi mengunci/atau membuka kunci pintu.

Penggerak digital yang lebih canggih, seperti skrin, memerlukan data digital dihantar dalam format tertentu. Biasanya, penggerak ini disertakan dengan pustaka yang memudahkan penghantaran data yang betul untuk mengawalnya.

---

## 🚀 Cabaran

Cabaran dalam dua pelajaran yang lalu ialah menyenaraikan sebanyak mungkin peranti IoT yang terdapat di rumah, sekolah atau tempat kerja anda dan menentukan sama ada peranti itu dibina berasaskan mikropengawal atau komputer papan tunggal, atau gabungan kedua-duanya.

Bagi setiap peranti yang anda senaraikan, apakah sensor dan penggerak yang disambungkan kepadanya? Apakah tujuan setiap sensor dan penggerak yang disambungkan kepada peranti tersebut?

## Kuiz selepas kuliah

[Kuiz selepas kuliah](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/6)

## Ulang kaji & pembelajaran kendiri

* Baca tentang elektrik dan litar di [ThingLearn](http://thinglearn.jenlooper.com/curriculum/).
* Baca tentang pelbagai jenis sensor suhu dalam [panduan Sensor Suhu Seeed Studios](https://www.seeedstudio.com/blog/2019/10/14/temperature-sensors-for-arduino-projects/)
* Baca tentang LED di [halaman LED Wikipedia](https://wikipedia.org/wiki/Light-emitting_diode)

## Tugasan

[Kaji sensor dan penggerak](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->