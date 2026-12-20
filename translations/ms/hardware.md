# Perkakasan

Huruf **T** dalam IoT ialah **Things** dan merujuk kepada peranti yang berinteraksi dengan dunia di sekeliling kita. Setiap projek berasaskan perkakasan dunia sebenar yang tersedia untuk pelajar dan penggemar. Kami menyediakan dua pilihan perkakasan IoT untuk digunakan, bergantung pada keutamaan peribadi, pengetahuan atau pilihan bahasa pengaturcaraan, matlamat pembelajaran dan ketersediaan. Kami juga menyediakan versi 'perkakasan maya' untuk mereka yang tidak mempunyai akses kepada perkakasan atau ingin mengetahui lebih lanjut sebelum membuat pembelian.

> 💁 Anda tidak perlu membeli sebarang perkakasan IoT untuk menyelesaikan tugasan. Anda boleh melakukan semuanya menggunakan perkakasan IoT maya.

Pilihan perkakasan fizikal ialah Arduino atau Raspberry Pi. Setiap platform mempunyai kelebihan dan kekurangannya sendiri, dan semuanya dibincangkan dalam salah satu pelajaran awal. Jika anda belum membuat keputusan tentang platform perkakasan, anda boleh menyemak [pelajaran kedua bagi projek pertama](./1-getting-started/lessons/2-deeper-dive/README.md) untuk menentukan platform perkakasan yang paling anda berminat untuk pelajari.

Perkakasan khusus ini dipilih untuk mengurangkan kerumitan pelajaran dan tugasan. Walaupun perkakasan lain mungkin boleh digunakan, kami tidak dapat menjamin semua tugasan akan disokong pada peranti anda tanpa perkakasan tambahan. Contohnya, banyak peranti Arduino tidak mempunyai WiFi, yang diperlukan untuk menyambung ke awan - terminal Wio dipilih kerana WiFi terbina dalam.

Anda juga memerlukan beberapa barangan bukan teknikal, seperti tanah atau pokok dalam pasu, serta buah-buahan atau sayur-sayuran.

## Beli kit

![Logo Seeed Studios](../../translated_images/ms/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studios telah bermurah hati menyediakan semua perkakasan sebagai kit yang mudah dibeli:

### Arduino - Wio Terminal

**[IoT untuk pemula dengan Seeed dan Microsoft - Kit Permulaan Wio Terminal](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Kit perkakasan Wio Terminal](../../translated_images/ms/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT untuk pemula dengan Seeed dan Microsoft - Kit Permulaan Raspberry Pi 4](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Kit perkakasan terminal Raspberry Pi](../../translated_images/ms/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Semua kod peranti untuk Arduino ditulis dalam C++. Untuk menyelesaikan semua tugasan, anda memerlukan perkara berikut:

### Perkakasan Arduino

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *Pilihan* - Kabel USB-C atau penyesuai USB-A ke USB-C. Wio Terminal mempunyai port USB-C dan disertakan dengan kabel USB-C ke USB-A. Jika PC atau Mac anda hanya mempunyai port USB-C, anda memerlukan kabel USB-C atau penyesuai USB-A ke USB-C.

### Penderia dan penggerak khusus Arduino

Semua ini khusus untuk penggunaan peranti Arduino Wio Terminal dan tidak berkaitan dengan penggunaan Raspberry Pi.

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [Wayar Pelompat Papan Ujian](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* Fon kepala atau pembesar suara lain dengan bicu 3.5 mm, atau pembesar suara JST seperti:
  * [Pembesar Suara Tertutup Mono - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* Kad microSD berkapasiti 16GB atau kurang, bersama penyambung untuk menggunakan kad SD dengan komputer anda jika komputer anda tidak mempunyai penyambung terbina dalam. **NOTA** - Wio Terminal hanya menyokong kad SD sehingga 16GB; kapasiti yang lebih besar tidak disokong.

## Raspberry Pi

Semua kod peranti untuk Raspberry Pi ditulis dalam Python. Untuk menyelesaikan semua tugasan, anda memerlukan perkara berikut:

### Perkakasan Raspberry Pi

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Versi Pi 2B dan ke atas sepatutnya boleh digunakan untuk tugasan dalam pelajaran ini. Jika anda merancang untuk menjalankan VS Code terus pada Pi, anda memerlukan Pi 4 dengan RAM sebanyak 2GB atau lebih. Jika anda akan mengakses Pi dari jauh, mana-mana Pi 2B dan ke atas boleh digunakan.
* Kad microSD (Anda boleh mendapatkan kit Raspberry Pi yang disertakan dengan Kad microSD), bersama penyambung untuk menggunakan kad SD dengan komputer anda jika komputer anda tidak mempunyai penyambung terbina dalam.
* Bekalan kuasa USB (Anda boleh mendapatkan kit Raspberry Pi 4 yang disertakan dengan bekalan kuasa). Jika anda menggunakan Raspberry Pi 4, anda memerlukan bekalan kuasa USB-C; peranti yang lebih lama memerlukan bekalan kuasa mikro-USB.

### Penderia dan penggerak khusus Raspberry Pi

Semua ini khusus untuk penggunaan Raspberry Pi dan tidak berkaitan dengan penggunaan peranti Arduino.

* [Grove Pi base hat](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Modul kamera Raspberry Pi](https://www.raspberrypi.org/products/camera-module-v2/)
* Mikrofon dan pembesar suara:

  Gunakan salah satu yang berikut (atau yang setara):
  * Mana-mana Mikrofon USB bersama pembesar suara USB, atau pembesar suara dengan kabel bicu 3.5 mm, atau gunakan output audio HDMI jika Raspberry Pi anda disambungkan kepada monitor atau TV yang mempunyai pembesar suara
  * Mana-mana set kepala USB dengan mikrofon terbina dalam
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) bersama
    * Fon kepala atau pembesar suara lain dengan bicu 3.5 mm, atau pembesar suara JST seperti:
    * [Pembesar Suara Tertutup Mono - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [Telefon Pembesar Suara USB](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Penderia Cahaya Grove](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Butang Grove](https://www.seeedstudio.com/Grove-Button.html)

## Penderia dan penggerak

Kebanyakan penderia dan penggerak yang diperlukan digunakan dalam laluan pembelajaran Arduino dan Raspberry Pi:

* [LED Grove](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [Penderia kelembapan dan suhu Grove](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Penderia kelembapan tanah kapasitif Grove](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Geganti Grove](https://www.seeedstudio.com/Grove-Relay.html)
* [GPS Grove (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Penderia Jarak Masa Penerbangan Grove](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## Perkakasan pilihan

Pelajaran tentang penyiraman automatik menggunakan geganti. Sebagai pilihan, anda boleh menyambungkan geganti ini kepada pam air berkuasa USB menggunakan perkakasan yang disenaraikan di bawah.

* [Pam air 6V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [Terminal USB](https://www.adafruit.com/product/3628)
* Tiub silikon
* Wayar merah dan hitam
* Pemutar skru kepala rata kecil

## Perkakasan maya

Laluan perkakasan maya menyediakan simulator untuk penderia dan penggerak, yang dilaksanakan dalam Python. Bergantung pada ketersediaan perkakasan anda, anda boleh menjalankannya pada peranti pembangunan biasa anda, seperti Mac atau PC, atau menjalankannya pada Raspberry Pi dan mensimulasikan hanya perkakasan yang tiada pada anda. Contohnya, jika anda mempunyai kamera Raspberry Pi tetapi tiada penderia Grove, anda boleh menjalankan kod peranti maya pada Pi dan mensimulasikan penderia Grove, sambil menggunakan kamera fizikal.

Perkakasan maya akan menggunakan [projek CounterFit](https://github.com/CounterFit-IoT/CounterFit).

Untuk menyelesaikan pelajaran ini, anda perlu mempunyai kamera web, mikrofon dan output audio seperti pembesar suara atau fon kepala. Semua ini boleh terbina dalam atau luaran, dan perlu dikonfigurasikan supaya berfungsi dengan sistem pengendalian anda serta tersedia untuk digunakan daripada semua aplikasi.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->