# Perangkat keras

Huruf **T** dalam IoT adalah **Things** dan merujuk pada perangkat yang berinteraksi dengan dunia di sekitar kita. Setiap proyek didasarkan pada perangkat keras nyata yang tersedia bagi pelajar dan penghobi. Kami menyediakan dua pilihan perangkat keras IoT yang dapat digunakan, tergantung pada preferensi pribadi, pengetahuan atau preferensi bahasa pemrograman, tujuan pembelajaran, dan ketersediaan. Kami juga menyediakan versi 'perangkat keras virtual' bagi mereka yang tidak memiliki akses ke perangkat keras, atau ingin mempelajari lebih lanjut sebelum memutuskan untuk membeli.

> 💁 Anda tidak perlu membeli perangkat keras IoT untuk menyelesaikan tugas. Anda dapat melakukan semuanya menggunakan perangkat keras IoT virtual.

Pilihan perangkat keras fisik yang tersedia adalah Arduino atau Raspberry Pi. Setiap platform memiliki kelebihan dan kekurangannya masing-masing, dan semuanya dibahas dalam salah satu pelajaran awal. Jika Anda belum menentukan pilihan platform perangkat keras, Anda dapat meninjau [pelajaran kedua dari proyek pertama](./1-getting-started/lessons/2-deeper-dive/README.md) untuk menentukan platform perangkat keras mana yang paling ingin Anda pelajari.

Perangkat keras khusus ini dipilih untuk mengurangi kompleksitas pelajaran dan tugas. Meskipun perangkat keras lain mungkin dapat digunakan, kami tidak dapat menjamin bahwa semua tugas akan didukung oleh perangkat Anda tanpa perangkat keras tambahan. Sebagai contoh, banyak perangkat Arduino yang tidak memiliki WiFi, yang diperlukan untuk terhubung ke cloud. Wio Terminal dipilih karena WiFi sudah terpasang di dalamnya.

Anda juga memerlukan beberapa barang nonteknis, seperti tanah atau tanaman pot, serta buah atau sayuran.

## Beli kit

![Logo Seeed Studio](../../translated_images/id/seeed-logo.74732b6b482b6e8e.webp)

Seeed Studio dengan senang hati menyediakan semua perangkat keras dalam bentuk kit yang mudah dibeli:

### Arduino - Wio Terminal

**[IoT untuk pemula dengan Seeed dan Microsoft - Wio Terminal Starter Kit](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)**

[![Kit perangkat keras Wio Terminal](../../translated_images/id/wio-hardware-kit.4c70c48b85e4283a.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Wio-Terminal-Starter-Kit-p-5006.html)

### Raspberry Pi

**[IoT untuk pemula dengan Seeed dan Microsoft - Raspberry Pi 4 Starter Kit](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)**

[![Kit perangkat keras Raspberry Pi Terminal](../../translated_images/id/pi-hardware-kit.26dbadaedb7dd44c.webp)](https://www.seeedstudio.com/IoT-for-beginners-with-Seeed-and-Microsoft-Raspberry-Pi-Starter-Kit-p-5004.html)

## Arduino

Semua kode perangkat untuk Arduino menggunakan C++. Untuk menyelesaikan semua tugas, Anda memerlukan hal-hal berikut:

### Perangkat keras Arduino

* [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html)
* *Opsional* - Kabel USB-C atau adaptor USB-A ke USB-C. Wio Terminal memiliki port USB-C dan dilengkapi kabel USB-C ke USB-A. Jika PC atau Mac Anda hanya memiliki port USB-C, Anda memerlukan kabel USB-C atau adaptor USB-A ke USB-C.

### Sensor dan aktuator khusus Arduino

Komponen ini khusus digunakan dengan perangkat Arduino Wio Terminal dan tidak relevan untuk penggunaan Raspberry Pi.

* [ArduCam Mini 2MP Plus - OV2640](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)
* [Kabel jumper breadboard](https://www.seeedstudio.com/Breadboard-Jumper-Wire-Pack-241mm-200mm-160mm-117m-p-234.html)
* Headphone atau speaker lain dengan jack 3,5 mm, atau speaker JST seperti:
  * [Speaker Tertutup Mono - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
* Kartu microSD berkapasitas 16 GB atau kurang, serta konektor untuk menggunakan kartu SD dengan komputer Anda jika belum tersedia konektor bawaan. **CATATAN** - Wio Terminal hanya mendukung kartu SD hingga 16 GB; kapasitas yang lebih besar tidak didukung.

## Raspberry Pi

Semua kode perangkat untuk Raspberry Pi menggunakan Python. Untuk menyelesaikan semua tugas, Anda memerlukan hal-hal berikut:

### Perangkat keras Raspberry Pi

* [Raspberry Pi](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/)
  > 💁 Versi Pi 2B dan yang lebih baru seharusnya dapat digunakan untuk tugas dalam pelajaran ini. Jika Anda berencana menjalankan VS Code langsung di Pi, diperlukan Pi 4 dengan RAM 2 GB atau lebih. Jika Anda akan mengakses Pi dari jarak jauh, Pi 2B atau yang lebih baru dapat digunakan.
* Kartu microSD (Anda dapat membeli kit Raspberry Pi yang dilengkapi kartu microSD), serta konektor untuk menggunakan kartu SD dengan komputer Anda jika belum tersedia konektor bawaan.
* Catu daya USB (Anda dapat membeli kit Raspberry Pi 4 yang dilengkapi catu daya). Jika menggunakan Raspberry Pi 4, Anda memerlukan catu daya USB-C; perangkat yang lebih lama memerlukan catu daya micro-USB.

### Sensor dan aktuator khusus Raspberry Pi

Komponen ini khusus digunakan dengan Raspberry Pi dan tidak relevan untuk penggunaan perangkat Arduino.

* [Grove Pi base hat](https://www.seeedstudio.com/Grove-Base-Hat-for-Raspberry-Pi.html)
* [Modul kamera Raspberry Pi](https://www.raspberrypi.org/products/camera-module-v2/)
* Mikrofon dan speaker:

  Gunakan salah satu dari berikut ini (atau yang setara):
  * Mikrofon USB apa pun dengan speaker USB apa pun, atau speaker dengan kabel jack 3,5 mm, atau keluaran audio HDMI jika Raspberry Pi Anda terhubung ke monitor atau TV yang memiliki speaker
  * Headset USB apa pun dengan mikrofon bawaan
  * [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) dengan
    * Headphone atau speaker lain dengan jack 3,5 mm, atau speaker JST seperti:
    * [Speaker Tertutup Mono - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html)
  * [Speakerphone USB](https://www.amazon.com/USB-Speakerphone-Conference-Business-Microphones/dp/B07Q3D7F8S/ref=sr_1_1?dchild=1&keywords=m0&qid=1614647389&sr=8-1)
* [Sensor cahaya Grove](https://www.seeedstudio.com/Grove-Light-Sensor-v1-2-LS06-S-phototransistor.html)
* [Tombol Grove](https://www.seeedstudio.com/Grove-Button.html)

## Sensor dan aktuator

Sebagian besar sensor dan aktuator yang diperlukan digunakan dalam jalur pembelajaran Arduino maupun Raspberry Pi:

* [LED Grove](https://www.seeedstudio.com/Grove-LED-Pack-p-4364.html) x 2
* [Sensor kelembapan dan suhu Grove](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html)
* [Sensor kelembapan tanah kapasitif Grove](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html)
* [Relai Grove](https://www.seeedstudio.com/Grove-Relay.html)
* [GPS Grove (Air530)](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html)
* [Sensor jarak Time of Flight Grove](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html)

## Perangkat keras opsional

Pelajaran tentang penyiraman otomatis menggunakan relai. Sebagai opsi, Anda dapat menghubungkan relai ini ke pompa air bertenaga USB menggunakan perangkat keras yang tercantum di bawah.

* [Pompa air 6V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html)
* [Terminal USB](https://www.adafruit.com/product/3628)
* Pipa silikon
* Kabel merah dan hitam
* Obeng pipih kecil

## Perangkat keras virtual

Jalur perangkat keras virtual menyediakan simulator untuk sensor dan aktuator yang diimplementasikan dengan Python. Bergantung pada ketersediaan perangkat keras Anda, Anda dapat menjalankannya di perangkat pengembangan biasa, seperti Mac atau PC, atau di Raspberry Pi, lalu menyimulasikan hanya perangkat keras yang tidak Anda miliki. Sebagai contoh, jika Anda memiliki kamera Raspberry Pi tetapi tidak memiliki sensor Grove, Anda dapat menjalankan kode perangkat virtual di Pi dan menyimulasikan sensor Grove, tetapi menggunakan kamera fisik.

Perangkat keras virtual akan menggunakan [proyek CounterFit](https://github.com/CounterFit-IoT/CounterFit).

Untuk menyelesaikan pelajaran ini, Anda memerlukan webcam, mikrofon, dan keluaran audio seperti speaker atau headphone. Semua ini dapat berupa perangkat bawaan atau eksternal, dan harus dikonfigurasi agar berfungsi dengan sistem operasi Anda serta tersedia untuk digunakan oleh semua aplikasi.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->