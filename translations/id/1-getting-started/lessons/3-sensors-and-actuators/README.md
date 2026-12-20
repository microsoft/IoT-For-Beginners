# Berinteraksi dengan dunia fisik menggunakan sensor dan aktuator

![Ikhtisar catatan sketsa pelajaran ini](../../../../../translated_images/id/lesson-3.cc3b7b4cd646de59.webp)

> Catatan sketsa oleh [Nitya Narasimhan](https://github.com/nitya). Klik gambar untuk melihat versi yang lebih besar.

Pelajaran ini disampaikan sebagai bagian dari [seri Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) dari [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Pelajaran ini disampaikan dalam 2 video: pelajaran berdurasi 1 jam dan sesi tanya jawab selama 1 jam yang membahas lebih dalam beberapa bagian pelajaran serta menjawab pertanyaan.

[![Pelajaran 3: Berinteraksi dengan Dunia Fisik menggunakan Sensor dan Aktuator](https://img.youtube.com/vi/Lqalu1v6aF4/0.jpg)](https://youtu.be/Lqalu1v6aF4)

[![Pelajaran 3: Berinteraksi dengan Dunia Fisik menggunakan Sensor dan Aktuator - Sesi tanya jawab](https://img.youtube.com/vi/qR3ekcMlLWA/0.jpg)](https://youtu.be/qR3ekcMlLWA)

> 🎥 Klik gambar di atas untuk menonton video

## Kuis sebelum pelajaran

[Kuis sebelum pelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/5)

## Pendahuluan

Pelajaran ini memperkenalkan dua konsep penting untuk perangkat IoT Anda: sensor dan aktuator. Anda juga akan mencoba langsung keduanya dengan menambahkan sensor cahaya ke proyek IoT, lalu menambahkan LED yang dikendalikan oleh tingkat cahaya, sehingga Anda membuat lampu malam.

Dalam pelajaran ini, kita akan membahas:

* [Apa itu sensor?](#what-are-sensors)
* [Menggunakan sensor](#use-a-sensor)
* [Jenis sensor](#sensor-types)
* [Apa itu aktuator?](#what-are-actuators)
* [Menggunakan aktuator](#use-an-actuator)
* [Jenis aktuator](#actuator-types)

## Apa itu sensor?

Sensor adalah perangkat keras yang mendeteksi dunia fisik—yaitu, mengukur satu atau beberapa karakteristik di sekitarnya dan mengirimkan informasi tersebut ke perangkat IoT. Sensor mencakup beragam perangkat karena ada begitu banyak hal yang dapat diukur, mulai dari karakteristik alami seperti suhu udara hingga interaksi fisik seperti gerakan.

Beberapa sensor yang umum antara lain:

* Sensor suhu — mendeteksi suhu udara atau suhu benda yang terendam di dalamnya. Bagi penghobi dan pengembang, sensor ini sering digabungkan dengan sensor tekanan udara dan kelembapan dalam satu perangkat.
* Tombol — mendeteksi saat tombol ditekan.
* Sensor cahaya — mendeteksi tingkat cahaya dan dapat dirancang untuk warna tertentu, cahaya UV, cahaya IR, atau cahaya tampak secara umum.
* Kamera — mendeteksi representasi visual dunia dengan mengambil foto atau mengalirkan video.
* Akselerometer — mendeteksi gerakan ke berbagai arah.
* Mikrofon — mendeteksi suara, baik tingkat suara secara umum maupun suara dari arah tertentu.

✅ Lakukan riset. Sensor apa saja yang dimiliki ponsel Anda?

Semua sensor memiliki satu kesamaan: sensor mengubah apa pun yang dideteksinya menjadi sinyal listrik yang dapat ditafsirkan oleh perangkat IoT. Cara sinyal listrik ini ditafsirkan bergantung pada sensor serta protokol komunikasi yang digunakan untuk berkomunikasi dengan perangkat IoT.

## Menggunakan sensor

Ikuti panduan yang sesuai di bawah ini untuk menambahkan sensor ke perangkat IoT Anda:

* [Arduino - Wio Terminal](wio-terminal-sensor.md)
* [Komputer papan tunggal - Raspberry Pi](pi-sensor.md)
* [Komputer papan tunggal - Perangkat virtual](virtual-device-sensor.md)

## Jenis sensor

Sensor termasuk jenis analog atau digital.

### Sensor analog

Beberapa sensor paling sederhana adalah sensor analog. Sensor ini menerima tegangan dari perangkat IoT, komponen sensor mengubah tegangan tersebut, lalu tegangan yang dikembalikan oleh sensor diukur untuk mendapatkan nilai sensor.

> 🎓 Tegangan adalah ukuran besarnya dorongan untuk memindahkan listrik dari satu tempat ke tempat lain, misalnya dari terminal positif baterai ke terminal negatif. Sebagai contoh, baterai AA standar memiliki tegangan 1.5V (V adalah simbol untuk volt) dan dapat mendorong listrik dengan gaya sebesar 1.5V dari terminal positifnya ke terminal negatifnya. Perangkat keras listrik yang berbeda memerlukan tegangan yang berbeda agar dapat berfungsi. Misalnya, LED dapat menyala dengan tegangan antara 2–3V, tetapi lampu pijar 100W memerlukan 240V. Anda dapat membaca lebih lanjut tentang tegangan di [halaman tegangan di Wikipedia](https://wikipedia.org/wiki/Voltage).

Salah satu contohnya adalah potensiometer. Ini adalah kenop yang dapat diputar di antara dua posisi, dan sensor mengukur putarannya.

![Potensiometer pada posisi tengah menerima 5 volt dan menghasilkan 3.8 volt](../../../../../translated_images/id/potentiometer.35a348b9ce22f6ec.webp)

Perangkat IoT akan mengirimkan sinyal listrik dengan tegangan tertentu ke potensiometer, misalnya 5 volt (5V)Saat potensiometer disetel, tegangan yang keluar dari sisi lainnya berubah. Bayangkan Anda memiliki potensiometer dengan kenop yang memiliki rentang dari 0 hingga [11](https://wikipedia.org/wiki/Up_to_eleven), seperti kenop volume pada amplifier. Saat potensiometer berada pada posisi mati sepenuhnya (0) maka 0V (0 volt) akan keluar. Saat berada pada posisi menyala sepenuhnya (11), 5V (5 volt) akan keluar.

> 🎓 Ini adalah penjelasan yang disederhanakan. Anda dapat membaca lebih lanjut tentang potensiometer dan resistor variabel di [halaman potensiometer di Wikipedia](https://wikipedia.org/wiki/Potentiometer).

Tegangan yang keluar dari sensor kemudian dibaca oleh perangkat IoT, dan perangkat tersebut dapat meresponsnya. Bergantung pada sensornya, tegangan ini dapat berupa nilai sembarang atau dapat dipetakan ke satuan standar. Misalnya, sensor suhu analog yang menggunakan [termistor](https://wikipedia.org/wiki/Thermistor) mengubah resistansinya bergantung pada suhu. Tegangan keluaran kemudian dapat dikonversi menjadi suhu dalam Kelvin, lalu menjadi °C atau °F, melalui perhitungan dalam kode.

✅ Menurut Anda, apa yang terjadi jika sensor menghasilkan tegangan yang lebih tinggi daripada tegangan yang dikirim (misalnya, dari catu daya eksternal)? ⛔️ JANGAN mencoba mengujinya.

#### Konversi analog ke digital

Perangkat IoT bersifat digital—perangkat ini tidak dapat bekerja dengan nilai analog, hanya dengan 0 dan 1. Artinya, nilai sensor analog perlu dikonversi menjadi sinyal digital sebelum dapat diproses. Banyak perangkat IoT memiliki konverter analog-ke-digital (ADC) untuk mengonversi masukan analog menjadi representasi digital dari nilainya. Sensor juga dapat bekerja dengan ADC melalui papan konektor. Misalnya, dalam ekosistem Seeed Grove dengan Raspberry Pi, sensor analog disambungkan ke port tertentu pada 'hat' yang dipasang di atas Pi dan terhubung ke pin GPIO Pi. Hat ini memiliki ADC untuk mengonversi tegangan menjadi sinyal digital yang dapat dikirim melalui pin GPIO Pi.

Bayangkan Anda memiliki sensor cahaya analog yang terhubung ke perangkat IoT yang menggunakan 3.3V dan menghasilkan nilai 1V. Nilai 1V ini tidak berarti apa-apa di dunia digital sehingga perlu dikonversi. Tegangan akan dikonversi menjadi nilai analog menggunakan skala yang bergantung pada perangkat dan sensor. Salah satu contohnya adalah sensor cahaya Seeed Grove yang menghasilkan nilai dari 0 hingga 1,023. Untuk sensor ini yang beroperasi pada 3.3V, keluaran 1V akan bernilai 300. Perangkat IoT tidak dapat menangani 300 sebagai nilai analog, sehingga nilai tersebut akan dikonversi menjadi `0000000100101100`, representasi biner dari 300 oleh hat Grove. Hasilnya kemudian akan diproses oleh perangkat IoT.

✅ Jika Anda belum memahami bilangan biner, lakukan sedikit riset untuk mempelajari cara angka direpresentasikan dengan 0 dan 1. Pelajaran pengantar biner dari [BBC Bitesize](https://www.bbc.co.uk/bitesize/guides/zwsbwmn/revision/1) adalah tempat yang bagus untuk memulai.

Dari sudut pandang pemrograman, semua ini biasanya ditangani oleh pustaka yang disertakan bersama sensor, jadi Anda tidak perlu melakukan konversi ini sendiri. Untuk sensor cahaya Grove, Anda dapat menggunakan pustaka Python dan memanggil `light` properti tersebut, atau menggunakan pustaka Arduino dan memanggil `analogRead` untuk mendapatkan nilai 300.

### Sensor digital

Sensor digital, seperti sensor analog, mendeteksi dunia di sekitarnya melalui perubahan tegangan listrik. Bedanya, sensor digital menghasilkan sinyal digital, baik dengan hanya mengukur dua keadaan maupun dengan menggunakan ADC bawaan. Sensor digital semakin umum digunakan agar tidak perlu memakai ADC pada papan konektor ataupun pada perangkat IoT itu sendiri.

Sensor digital paling sederhana adalah tombol atau sakelar. Sensor ini memiliki dua keadaan, hidup atau mati.

![Tombol menerima 5 volt. Saat tidak ditekan, tombol menghasilkan 0 volt; saat ditekan, tombol menghasilkan 5 volt](../../../../../translated_images/id/button.eadb560b77ac45e5.webp)

Pin pada perangkat IoT, seperti pin GPIO, dapat mengukur sinyal ini secara langsung sebagai 0 atau 1. Jika tegangan yang dikirim sama dengan tegangan yang diterima kembali, nilai yang terbaca adalah 1; jika tidak, nilai yang terbaca adalah 0. Sinyal ini tidak perlu dikonversi karena nilainya hanya bisa 1 atau 0.

> 💁 Tegangan tidak pernah benar-benar tepat, terutama karena komponen dalam sensor memiliki resistansi. Karena itu, biasanya ada toleransi. Misalnya, pin GPIO pada Raspberry Pi bekerja pada 3.3V dan membaca sinyal balik di atas 1.8V sebagai 1, serta di bawah 1.8V sebagai 0.

* Tegangan 3.3V masuk ke tombol. Tombol dalam keadaan mati, sehingga keluar 0V dan menghasilkan nilai 0
* Tegangan 3.3V masuk ke tombol. Tombol dalam keadaan hidup, sehingga keluar 3.3V dan menghasilkan nilai 1

Sensor digital yang lebih canggih membaca nilai analog, lalu mengonversinya menjadi sinyal digital menggunakan ADC bawaan. Misalnya, sensor suhu digital tetap menggunakan termokopel dengan cara yang sama seperti sensor analog, dan tetap mengukur perubahan tegangan yang disebabkan oleh resistansi termokopel pada suhu saat itu. Alih-alih menghasilkan nilai analog dan mengandalkan perangkat atau papan konektor untuk mengonversinya menjadi sinyal digital, ADC yang terpasang di dalam sensor akan mengonversi nilai tersebut dan mengirimkannya sebagai rangkaian 0 dan 1 ke perangkat IoT. Rangkaian 0 dan 1 ini dikirim dengan cara yang sama seperti sinyal digital untuk tombol: 1 berarti tegangan penuh dan 0 berarti 0V.

![Sensor suhu digital mengonversi pembacaan analog menjadi data biner, dengan 0 sebagai 0 volt dan 1 sebagai 5 volt, sebelum mengirimkannya ke perangkat IoT](../../../../../translated_images/id/temperature-as-digital.85004491b977bae1.webp)

Pengiriman data digital memungkinkan sensor menjadi lebih kompleks dan mengirimkan data yang lebih terperinci, bahkan data terenkripsi untuk sensor yang aman. Salah satu contohnya adalah kamera. Sensor ini menangkap gambar dan mengirimkannya sebagai data digital yang memuat gambar tersebut, biasanya dalam format terkompresi seperti JPEG, untuk dibaca oleh perangkat IoT. Kamera bahkan dapat mengalirkan video dengan menangkap gambar dan mengirimkan setiap bingkai secara utuh atau mengirimkan aliran video terkompresi.

## Apa itu aktuator?

Aktuator adalah kebalikan dari sensor—aktuator mengubah sinyal listrik dari perangkat IoT Anda menjadi interaksi dengan dunia fisik, seperti memancarkan cahaya atau suara, atau menggerakkan motor.

Beberapa aktuator yang umum antara lain:

* LED — memancarkan cahaya saat dinyalakan
* Speaker — menghasilkan suara berdasarkan sinyal yang dikirimkan kepadanya, mulai dari buzzer sederhana hingga speaker audio yang dapat memutar musik
* Motor stepper — mengubah sinyal menjadi putaran dengan jumlah tertentu, misalnya memutar kenop 90°
* Relay — sakelar yang dapat dinyalakan atau dimatikan oleh sinyal listrik. Relay memungkinkan tegangan kecil dari perangkat IoT untuk menyalakan tegangan yang lebih besar.
* Layar — aktuator yang lebih kompleks dan menampilkan informasi pada layar multi-segmen. Jenisnya beragam, mulai dari layar LED sederhana hingga monitor video beresolusi tinggi.

✅ Lakukan riset. Aktuator apa saja yang dimiliki ponsel Anda?

## Menggunakan aktuator

Ikuti panduan yang sesuai di bawah ini untuk menambahkan aktuator ke perangkat IoT Anda dan mengendalikannya dengan sensor, sehingga Anda dapat membuat lampu malam IoT. Perangkat akan mengumpulkan tingkat cahaya dari sensor cahaya dan menggunakan LED sebagai aktuator untuk memancarkan cahaya saat tingkat cahaya yang terdeteksi terlalu rendah.

![Diagram alir tugas yang menunjukkan tingkat cahaya dibaca dan diperiksa, lalu LED dikendalikan](../../../../../translated_images/id/assignment-1-flow.7552a51acb1a5ec8.webp)

* [Arduino - Wio Terminal](wio-terminal-actuator.md)
* [Komputer papan tunggal - Raspberry Pi](pi-actuator.md)
* [Komputer papan tunggal - Perangkat virtual](virtual-device-actuator.md)

## Jenis aktuator

Seperti sensor, aktuator termasuk jenis analog atau digital.

### Aktuator analog

Aktuator analog menerima sinyal analog dan mengubahnya menjadi suatu bentuk interaksi, yang berubah sesuai tegangan yang diberikan.

Salah satu contohnya adalah lampu yang dapat diredupkan, seperti lampu yang mungkin ada di rumah Anda. Besarnya tegangan yang diberikan ke lampu menentukan tingkat kecerahannya.

![Lampu yang diredupkan dengan tegangan rendah dan lebih terang dengan tegangan lebih tinggi](../../../../../translated_images/id/dimmable-light.9ceffeb195dec1a8.webp)

Seperti sensor, perangkat IoT sebenarnya bekerja dengan sinyal digital, bukan analog. Artinya, untuk mengirim sinyal analog, perangkat IoT memerlukan konverter digital-ke-analog (DAC), baik yang terpasang langsung pada perangkat IoT maupun pada papan konektor. Konverter ini akan mengubah angka 0 dan 1 dari perangkat IoT menjadi tegangan analog yang dapat digunakan aktuator.

✅ Menurut Anda, apa yang terjadi jika perangkat IoT mengirimkan tegangan yang lebih tinggi daripada yang dapat ditangani aktuator?
⛔️ JANGAN mengujinya.

#### Modulasi Lebar Pulsa

Pilihan lain untuk mengubah sinyal digital dari perangkat IoT menjadi sinyal analog adalah modulasi lebar pulsa. Metode ini dilakukan dengan mengirimkan banyak pulsa digital singkat yang berfungsi seolah-olah merupakan sinyal analog.

Misalnya, Anda dapat menggunakan PWM untuk mengendalikan kecepatan motor.

Bayangkan Anda mengendalikan motor dengan catu daya 5 V. Anda mengirimkan pulsa singkat ke motor, dengan mengalihkan tegangan ke level tinggi (5 V) selama dua perseratus detik (0,02 dtk). Dalam waktu itu, motor dapat berputar sepersepuluh putaran, atau 36°. Sinyal kemudian berhenti selama dua perseratus detik (0,02 dtk), lalu mengirimkan sinyal rendah (0 V). Setiap siklus menyala lalu mati berlangsung selama 0,04 dtk. Siklus tersebut kemudian berulang.

![Putaran motor dengan modulasi lebar pulsa pada 150 RPM](../../../../../translated_images/id/pwm-motor-150rpm.83347ac04ca38482.webp)

Artinya, dalam satu detik terdapat 25 pulsa 5 V berdurasi 0,02 dtk yang memutar motor, masing-masing diikuti jeda 0,02 dtk pada 0 V sehingga motor tidak berputar. Setiap pulsa memutar motor sepersepuluh putaran, sehingga motor menyelesaikan 2,5 putaran per detik. Anda telah menggunakan sinyal digital untuk memutar motor dengan kecepatan 2,5 putaran per detik, atau 150 [putaran per menit](https://wikipedia.org/wiki/Revolutions_per_minute) (ukuran kecepatan rotasi yang tidak baku).

```output
25 pulses per second x 0.1 rotations per pulse = 2.5 rotations per second
2.5 rotations per second x 60 seconds in a minute = 150rpm
```

> 🎓 Jika sinyal PWM menyala selama separuh waktu dan mati selama separuh waktu lainnya, kondisi ini disebut [siklus kerja 50%](https://wikipedia.org/wiki/Duty_cycle). Siklus kerja diukur sebagai persentase waktu sinyal berada dalam keadaan menyala dibandingkan dengan keadaan mati.

![Putaran motor dengan modulasi lebar pulsa pada 75 RPM](../../../../../translated_images/id/pwm-motor-75rpm.a5e4c939934b6e14.webp)

Anda dapat mengubah kecepatan motor dengan mengubah lebar pulsa. Misalnya, dengan motor yang sama, Anda dapat mempertahankan waktu siklus 0,04 dtk, tetapi mengurangi pulsa menyala menjadi 0,01 dtk dan menambah durasi pulsa mati menjadi 0,03 dtk. Jumlah pulsa per detik tetap sama (25), tetapi setiap pulsa menyala hanya separuh durasinya. Pulsa dengan durasi separuh hanya memutar motor seperduapuluh putaran, dan dengan 25 pulsa per detik, motor akan menyelesaikan 1,25 putaran per detik atau 75 rpm. Dengan mengubah kecepatan pulsa sinyal digital, Anda telah mengurangi separuh kecepatan motor analog.

```output
25 pulses per second x 0.05 rotations per pulse = 1.25 rotations per second
1.25 rotations per second x 60 seconds in a minute = 75rpm
```

✅ Bagaimana cara menjaga agar putaran motor tetap mulus, terutama pada kecepatan rendah? Apakah Anda akan menggunakan sedikit pulsa panjang dengan jeda panjang, atau banyak pulsa sangat singkat dengan jeda sangat singkat?

> 💁 Beberapa sensor juga menggunakan PWM untuk mengubah sinyal analog menjadi sinyal digital.

> 🎓 Anda dapat membaca lebih lanjut tentang modulasi lebar pulsa di [halaman modulasi lebar pulsa di Wikipedia](https://wikipedia.org/wiki/Pulse-width_modulation).

### Aktuator digital

Aktuator digital, seperti sensor digital, memiliki dua keadaan yang dikendalikan oleh tegangan tinggi atau rendah, atau memiliki DAC bawaan sehingga dapat mengubah sinyal digital menjadi sinyal analog.

Salah satu aktuator digital sederhana adalah LED. Ketika perangkat mengirimkan sinyal digital 1, tegangan tinggi dikirimkan sehingga LED menyala. Ketika sinyal digital 0 dikirimkan, tegangan turun menjadi 0 V dan LED mati.

![LED mati pada tegangan 0 volt dan menyala pada 5 V](../../../../../translated_images/id/led.ec6d94f66676a174.webp)

✅ Aktuator sederhana dua keadaan lainnya apa yang dapat Anda pikirkan? Salah satu contohnya adalah solenoida, yaitu elektromagnet yang dapat diaktifkan untuk melakukan hal-hal seperti menggerakkan baut pintu guna mengunci/atau membuka kunci pintu.

Aktuator digital yang lebih canggih, seperti layar, memerlukan data digital dalam format tertentu. Biasanya, aktuator ini dilengkapi dengan pustaka yang memudahkan pengiriman data yang tepat untuk mengendalikannya.

---

## 🚀 Tantangan

Tantangan dalam dua pelajaran sebelumnya adalah membuat daftar sebanyak mungkin perangkat IoT yang ada di rumah, sekolah, atau tempat kerja Anda, lalu menentukan apakah perangkat tersebut dibuat dengan mikrokontroler, komputer papan tunggal, atau bahkan gabungan keduanya.

Untuk setiap perangkat yang Anda daftarkan, sensor dan aktuator apa saja yang terhubung dengannya? Apa fungsi setiap sensor dan aktuator yang terhubung ke perangkat tersebut?

## Kuis pascapelajaran

[Kuis pascapelajaran](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/6)

## Tinjauan & Belajar Mandiri

* Pelajari lebih lanjut tentang listrik dan rangkaian di [ThingLearn](http://thinglearn.jenlooper.com/curriculum/).
* Baca tentang berbagai jenis sensor suhu di [panduan Sensor Suhu Seeed Studio](https://www.seeedstudio.com/blog/2019/10/14/temperature-sensors-for-arduino-projects/)
* Baca tentang LED di [halaman LED Wikipedia](https://wikipedia.org/wiki/Light-emitting_diode)

## Tugas

[Teliti sensor dan aktuator](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->