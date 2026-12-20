# Panduan Pemecahan Masalah

Panduan ini membantu Anda mengatasi masalah umum saat menggunakan kurikulum IoT for Beginners. Masalah dikelompokkan berdasarkan kategori agar mudah ditelusuri.

## Daftar Isi

- [Masalah Instalasi](#installation-issues)
  - [Instalasi Python](#python-installation)
  - [VS Code dan Ekstensi](#vs-code-and-extensions)
  - [PlatformIO (Wio Terminal)](#platformio-wio-terminal)
  - [Pustaka Grove](#grove-libraries)
- [Masalah Perangkat Keras](#hardware-issues)
  - [Raspberry Pi](#raspberry-pi)
  - [Wio Terminal](#wio-terminal)
  - [Perangkat Virtual (CounterFit)](#virtual-device-counterfit)
- [Masalah Konektivitas](#connectivity-issues)
  - [Koneksi WiFi](#wifi-connection)
  - [Layanan Cloud](#cloud-services)
  - [MQTT](#mqtt)
- [Masalah Sensor dan Aktuator](#sensor-and-actuator-issues)
  - [Sensor Grove](#grove-sensors)
  - [Kamera](#camera)
  - [Mikrofon dan Speaker](#microphone-and-speaker)
- [Masalah Lingkungan Pengembangan](#development-environment-issues)
  - [VS Code](#vs-code)
  - [Lingkungan Virtual Python](#python-virtual-environments)
  - [Dependensi](#dependencies)
- [Masalah Kinerja](#performance-issues)
- [Pesan Kesalahan Umum](#common-error-messages)
- [Mendapatkan Bantuan](#getting-help)

---

## Masalah Instalasi

### Instalasi Python

#### Masalah: Versi Python terlalu lama
**Kesalahan:** `Python 3.6 or higher is required`

**Solusi:**
1. Unduh Python 3 terbaru dari [python.org](https://www.python.org/downloads/)
2. Saat menginstal di Windows, centang "Add Python to PATH"
3. Verifikasi instalasi:
   ```bash
   python3 --version
   ```

#### Masalah: Beberapa versi Python menimbulkan konflik
**Gejala:** Versi Python yang salah dijalankan, paket terinstal di lokasi yang salah

**Solusi:**
- **Windows:** Gunakan `py -3` alih-alih `python` untuk memanggil Python 3 secara eksplisit
- **macOS/Linux:** Gunakan `python3` alih-alih `python`
- Selalu buat dan gunakan lingkungan virtual untuk proyek

#### Masalah: Perintah pip tidak ditemukan
**Kesalahan:** `'pip' is not recognized as an internal or external command`

**Solusi:**
1. Coba `pip3` alih-alih `pip`
2. Atau gunakan `python -m pip` atau `python3 -m pip`
3. Pastikan Python ditambahkan ke PATH (instal ulang Python dan centang opsi tersebut)

### VS Code dan Ekstensi

#### Masalah: Ekstensi Pylance tidak berfungsi
**Gejala:** Tidak ada IntelliSense Python, pelengkapan kode, atau pemeriksaan tipe

**Solusi:**
1. Buka Palet Perintah VS Code (`Ctrl+Shift+P` atau `Cmd+Shift+P`)
2. Jalankan "Python: Select Interpreter"
3. Pilih interpreter Python yang benar (lingkungan virtual jika menggunakannya)
4. Muat ulang jendela VS Code

#### Masalah: VS Code tidak mendeteksi lingkungan virtual
**Gejala:** Interpreter Python yang dipilih salah

**Solusi:**
1. Pastikan Anda telah mengaktifkan lingkungan virtual di terminal
2. Buka Palet Perintah dan jalankan "Python: Select Interpreter"
3. Pilih interpreter dari folder `.venv` folder
4. Periksa bilah status (kiri bawah) menampilkan versi Python yang benar

### PlatformIO (Wio Terminal)

#### Masalah: Instalasi PlatformIO gagal
**Kesalahan:** Berbagai kesalahan saat instalasi PlatformIO

**Solusi:**
1. Pastikan VS Code sudah diperbarui
2. Instal ekstensi C/C++ terlebih dahulu
3. Mulai ulang VS Code setelah menginstal PlatformIO
4. Periksa koneksi internet Anda (PlatformIO mengunduh berkas berukuran besar)

#### Masalah: Board tidak terdeteksi oleh PlatformIO
**Gejala:** Tidak dapat mengunggah kode ke Wio Terminal

**Solusi:**
1. Coba kabel USB lain (beberapa kabel hanya dapat digunakan untuk mengisi daya)
2. Periksa Device Manager (Windows) atau `ls /dev/tty*` (macOS/Linux)
3. Instal atau perbarui driver USB
4. Coba port USB lain
5. Geser sakelar daya pada Wio Terminal dua kali dengan cepat untuk masuk ke mode bootloader

#### Masalah: Kesalahan kompilasi di PlatformIO
**Kesalahan:** `fatal error: Arduino.h: No such file or directory`

**Solusi:**
1. Hapus folder `.pio` di proyek Anda
2. Jalankan "PlatformIO: Rebuild" dari Palet Perintah
3. Pastikan `platformio.ini` memiliki konfigurasi board yang benar:
   ```ini
   [env:seeed_wio_terminal]
   platform = atmelsam
   board = seeed_wio_terminal
   framework = arduino
   ```

### Pustaka Grove

#### Masalah: Impor pustaka Grove gagal di Raspberry Pi
**Kesalahan:** `ModuleNotFoundError: No module named 'grove'`

**Solusi:**
1. Instal ulang pustaka Grove:
   ```bash
   cd ~
   git clone https://github.com/Seeed-Studio/grove.py
   cd grove.py
   sudo pip3 install .
   ```
2. Jika menggunakan lingkungan virtual, Anda mungkin perlu menginstal secara global atau menyalin pustaka
3. Verifikasi bahwa I2C diaktifkan: `sudo raspi-config nonint do_i2c 0`

#### Masalah: Sensor Grove tidak terdeteksi
**Kesalahan:** `IOError: [Errno 121] Remote I/O error`

**Solusi:**
1. Periksa sambungan fisik (pastikan kabel Grove terpasang sepenuhnya)
2. Pastikan sensor tersambung ke port yang benar (analog, digital, I2C, UART)
3. Jalankan `i2cdetect -y 1` untuk melihat apakah perangkat muncul di bus I2C
4. Coba kabel Grove lain
5. Pastikan Grove Base Hat terpasang dengan benar pada pin GPIO Raspberry Pi

---

## Masalah Perangkat Keras

### Raspberry Pi

#### Masalah: Raspberry Pi tidak mau menyala
**Gejala:** Tidak ada tampilan, tidak ada aktivitas LED, atau layar pelangi

**Solusi:**
1. **Periksa catu daya:** Gunakan catu daya USB-C 5V 3A resmi untuk Pi 4
2. **Masalah kartu SD:** 
   - Format ulang kartu SD dan instal ulang Raspberry Pi OS
   - Coba kartu SD lain (gunakan merek yang direkomendasikan)
   - Pastikan kartu SD terpasang dengan benar
3. **Periksa sambungan HDMI:** Coba kedua port HDMI pada Pi 4, gunakan port HDMI yang paling dekat dengan daya

#### Masalah: Tidak dapat menggunakan SSH ke Raspberry Pi
**Gejala:** Koneksi ditolak atau waktu koneksi habis

**Solusi:**
1. Aktifkan SSH:
   - Saat menulis image ke kartu SD dengan Raspberry Pi Imager, konfigurasi SSH di opsi lanjutan
   - Atau buat berkas kosong bernama `ssh` (tanpa ekstensi) di partisi boot
2. Temukan alamat IP Pi:
   - Periksa perangkat yang tersambung di router
   - Gunakan `ping raspberrypi.local` (jika mDNS berfungsi)
   - Gunakan alat pemindai jaringan seperti `nmap` atau Angry IP Scanner
3. Periksa jaringan:
   - Pastikan Pi berada di jaringan yang sama dengan komputer Anda
   - Coba koneksi ethernet alih-alih WiFi
4. Verifikasi nama pengguna/kata sandi (bawaan: nama pengguna `pi`, kata sandi `raspberry`)

#### Masalah: Grove Base Hat tidak dikenali
**Gejala:** Sensor tidak berfungsi, kesalahan I2C

**Solusi:**
1. Pastikan Base Hat terpasang dengan benar pada semua pin GPIO
2. Periksa apakah ada pin yang bengkok pada Pi atau Base Hat
3. Aktifkan antarmuka I2C:
   ```bash
   sudo raspi-config nonint do_i2c 0
   sudo reboot
   ```
4. Verifikasi bahwa I2C berfungsi: `i2cdetect -y 1`

#### Masalah: Raspberry Pi berjalan lambat
**Gejala:** Antarmuka pengguna lambat, respons lambat

**Solusi:**
1. Periksa kecepatan kartu SD (gunakan Class 10 atau yang lebih baik, atau SSD melalui USB)
2. Kosongkan ruang disk: `df -h` untuk memeriksa, hapus berkas yang tidak diperlukan
3. Kurangi memori GPU di `raspi-config` jika tidak menggunakan kamera/secara intensif
4. Tutup aplikasi yang tidak diperlukan
5. Pertimbangkan untuk meningkatkan ke Pi 4 dengan RAM lebih besar jika menggunakan Pi 3 atau yang lebih lama

### Wio Terminal

#### Masalah: Layar Wio Terminal tetap kosong
**Gejala:** Tidak ada tampilan setelah kode diunggah

**Solusi:**
1. Periksa apakah kode menginisialisasi layar (TFT_eSPI pustaka)
2. Perbarui firmware Wio Terminal dari [Seeed Wiki](https://wiki.seeedstudio.com/Wio-Terminal-Getting-Started/)
3. Tambahkan kode inisialisasi layar:
   ```cpp
   #include <TFT_eSPI.h>
   TFT_eSPI tft;
   tft.begin();
   tft.fillScreen(TFT_BLACK);
   ```
4. Coba unggah sketsa contoh dari PlatformIO untuk menguji perangkat keras

#### Masalah: WiFi tidak berfungsi pada Wio Terminal
**Gejala:** Tidak dapat tersambung ke WiFi, kesalahan jaringan

**Solusi:**
1. **Perbarui firmware WiFi:** Ikuti [panduan pembaruan firmware WiFi Wio Terminal](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/)
2. **Periksa kredensial WiFi:** Pastikan SSID dan kata sandi sudah benar
3. **Pita WiFi:** Wio Terminal hanya mendukung WiFi 2.4GHz (bukan 5GHz)
4. **Kekuatan sinyal:** Dekatkan perangkat ke router
5. **Pengaturan router:** Beberapa jaringan perusahaan/WPA-Enterprise mungkin tidak berfungsi

#### Masalah: Wio Terminal tidak dikenali oleh komputer
**Gejala:** Perangkat USB tidak terdeteksi

**Solusi:**
1. **Coba kabel USB lain:** Gunakan kabel data, bukan kabel yang hanya dapat mengisi daya
2. **Masuk ke mode bootloader:** Geser sakelar daya ke bawah dua kali dengan cepat
   - LED biru akan berkedip, dan perangkat akan muncul sebagai "Arduino" di Device Manager
3. **Instal driver (Windows):**
   - Unduh dan instal [driver USB Seeed](https://wiki.seeedstudio.com/Driver_for_Seeeduino/)
4. **Coba port USB lain:** Hindari hub USB, gunakan sambungan langsung
5. **Perbarui driver USB sistem**

#### Masalah: Sensor tidak berfungsi pada Wio Terminal
**Gejala:** Sensor Grove tidak membaca data

**Solusi:**
1. Periksa sambungan kabel Grove
2. Pastikan Anda menggunakan port Grove yang benar (kiri atau kanan)
3. Sertakan pustaka sensor yang benar
4. Periksa kebutuhan daya sensor
5. Uji sensor dengan kode contoh dari pustaka

### Perangkat Virtual (CounterFit)

#### Masalah: Aplikasi CounterFit tidak mau dimulai
**Kesalahan:** Berbagai kesalahan Python saat memulai CounterFit

**Solusi:**
1. Pastikan lingkungan virtual diaktifkan
2. Instal/instal ulang CounterFit:
   ```bash
   pip install CounterFit
   ```
3. Pastikan port 5000 tidak sedang digunakan:
   - Windows: `netstat -ano | findstr :5000`
   - macOS/Linux: `lsof -i :5000`
4. Hentikan proses yang menggunakan port 5000 atau gunakan port lain:
   ```bash
   counterfit --port 5001
   ```

#### Masalah: Tidak dapat tersambung ke CounterFit dari kode
**Kesalahan:** Koneksi ditolak atau waktu koneksi habis

**Solusi:**
1. Pastikan CounterFit sedang berjalan: Buka browser ke `http://127.0.0.1:5000`
2. Periksa apakah URL koneksi dalam kode sesuai dengan alamat CounterFit
3. Pastikan firewall tidak memblokir koneksi
4. Coba mulai ulang aplikasi CounterFit dan kode Anda

#### Masalah: Sensor tidak muncul di CounterFit
**Gejala:** Sensor yang dibuat tidak muncul di antarmuka pengguna CounterFit

**Solusi:**
1. Buat sensor di antarmuka pengguna CounterFit sebelum menjalankan kode
2. Muat ulang halaman browser
3. Pastikan jenis sensor sesuai dengan yang diharapkan kode
4. Hapus cache browser

---

## Masalah Konektivitas

### Koneksi WiFi

#### Masalah: Perangkat tidak dapat tersambung ke WiFi
**Gejala:** Waktu koneksi habis, autentikasi gagal

**Solusi:**
1. **Periksa SSID dan kata sandi:** Pastikan kredensial sudah benar
2. **Pita WiFi:** Sebagian besar perangkat IoT hanya mendukung 2.4GHz (bukan 5GHz)
3. **Pengaturan router:**
   - Nonaktifkan isolasi AP jika diaktifkan
   - Gunakan keamanan WPA2-PSK (hindari WPA3, WEP, atau jaringan terbuka)
   - Pastikan DHCP diaktifkan
4. **Jaringan tersembunyi:** Jika SSID disembunyikan, Anda mungkin perlu mengonfigurasinya secara eksplisit
5. **Kekuatan sinyal:** Dekatkan perangkat ke router
6. **Gangguan:** Perangkat lain, oven microwave, atau dinding dapat menimbulkan gangguan

#### Masalah: Koneksi WiFi sering terputus
**Gejala:** Konektivitas terputus-putus

**Solusi:**
1. Periksa kestabilan router dan pertimbangkan untuk memulai ulang
2. Perbarui firmware perangkat
3. Gunakan IP statis alih-alih DHCP
4. Kurangi jarak ke router atau tambahkan WiFi extender
5. Periksa gangguan dari perangkat lain
6. Pastikan catu daya memadai (terutama untuk Raspberry Pi)

### Layanan Cloud

#### Masalah: Tidak dapat tersambung ke Azure IoT Hub
**Kesalahan:** Autentikasi gagal, koneksi ditolak

**Solusi:**
1. **Verifikasi kredensial:**
   - Pastikan string koneksi sudah benar
   - Pastikan tidak ada spasi atau jeda baris tambahan dalam string koneksi
2. **Periksa pendaftaran perangkat:** Perangkat harus didaftarkan di IoT Hub
3. **Firewall/proxy:** Pastikan MQTT keluar (port 8883) atau HTTPS (port 443) diizinkan
4. **Wilayah IoT Hub:** Pastikan IoT Hub berjalan dan tidak berada di wilayah berbeda yang menyebabkan latensi
5. **Batas kuota:** Periksa apakah batas paket gratis telah terlampaui
6. **Uji koneksi:**
   ```bash
   az iot hub device-identity show-connection-string --hub-name YourIoTHub --device-id YourDevice
   ```

#### Masalah: Azure Functions tidak terpicu
**Gejala:** Pesan terkirim, tetapi fungsi tidak dijalankan

**Solusi:**
1. Pastikan Function App berjalan (tidak dihentikan)
2. Verifikasi string koneksi di pengaturan Function App
3. Periksa log fungsi di Azure Portal
4. Pastikan titik akhir yang kompatibel dengan Event Hub dikonfigurasi dengan benar
5. Verifikasi format pesan sesuai ekspektasi fungsi
6. Periksa paket layanan Function App (konsumsi vs. khusus)

### MQTT

#### Masalah: koneksi MQTT gagal
**Kesalahan:** Koneksi ditolak, autentikasi gagal

**Solusi:**
1. **Alamat broker:** Verifikasi URL broker/IP sudah benar
2. **Port:** Periksa nomor port (1883 untuk tanpa enkripsi, 8883 untuk TLS)
3. **Autentikasi:** Verifikasi nama pengguna/kata sandi jika diperlukan
4. **TLS/SSL:** Pastikan sertifikat valid dan tepercaya
5. **Firewall:** Pastikan port tidak diblokir
6. **Uji dengan klien MQTT:** Gunakan MQTT Explorer atau mosquitto_pub/sub untuk menguji

#### Masalah: pesan MQTT tidak diterima
**Gejala:** Pesan dipublikasikan tetapi tidak diterima oleh pelanggan

**Solusi:**
1. **Nama topik:** Pastikan topik pelanggan sama persis dengan topik penerbit
2. **Level QoS:** Coba QoS 1 atau 2, bukan 0
3. **Karakter pengganti:** Pastikan karakter pengganti topik digunakan dengan benar (`+` untuk satu level, `#` untuk beberapa level)
4. **Pesan yang dipertahankan:** Penerbit dapat mengatur tanda retain untuk menyimpan pesan terakhir
5. **Waktu koneksi:** Pastikan pelanggan terhubung sebelum pesan dipublikasikan

---

## Masalah Sensor dan Aktuator

### Sensor Grove

#### Masalah: Sensor mengembalikan nilai yang keliru
**Gejala:** Pembacaan bernilai 0, -1, atau tidak masuk akal

**Solusi:**
1. **Periksa koneksi:** Pastikan sensor tersambung dengan benar
2. **Port yang benar:** Pastikan sensor berada di jenis port yang benar:
   - Sensor analog → Port analog (A0, A2, A4)
   - Sensor digital → Port digital (D5, D16, D18, dll.)
   - Sensor I2C → Port I2C
3. **Kalibrasi:** Beberapa sensor perlu dikalibrasi (kelembapan tanah, cahaya)
4. **Matikan dan hidupkan ulang:** Putuskan sambungan lalu sambungkan kembali sensor
5. **Lembar data sensor:** Periksa spesifikasi dan persyaratan sensor

#### Masalah: Sensor kelembapan tanah kapasitif selalu membaca basah
**Gejala:** Sensor menunjukkan kelembapan tinggi meskipun tanah kering

**Solusi:**
1. **Kalibrasi diperlukan:** Sensor tanah perlu dikalibrasi:
   - Baca nilai di udara (nilai dasar kering)
   - Baca nilai di air (nilai dasar basah)
   - Petakan pembacaan di antara nilai-nilai ini
2. **Periksa lapisan sensor:** Sensor kelembapan dapat rusak jika lapisannya rusak
3. **Penempatan:** Pastikan sensor tertancap sepenuhnya di tanah

#### Masalah: Pembacaan suhu/dan kelembapan sensor keliru
**Gejala:** DHT11/DHT22 menunjukkan suhu atau kelembapan yang keliru

**Solusi:**
1. **Penempatan sensor:** Hindari sinar matahari langsung, sumber panas, atau aliran udara
2. **Waktu pemanasan:** Tunggu 2 detik setelah sensor dinyalakan sebelum membaca
3. **Frekuensi pembacaan:** Sensor DHT memerlukan jeda di antara pembacaan (setidaknya 2 detik)
4. **Periksa apakah ada kondensasi:** Hal ini dapat memengaruhi pembacaan
5. **Kualitas sensor:** DHT11 kurang akurat daripada DHT22

### Kamera

#### Masalah: Kamera tidak terdeteksi di Raspberry Pi
**Kesalahan:** `mmal: mmal_vc_component_create: failed to create component 'vc.ril.camera'`

**Solusi:**
1. **Aktifkan antarmuka kamera:**
   ```bash
   sudo raspi-config
   ```
   Buka Interface Options → Camera → Enable
2. **Periksa kabel pita:** Pastikan kabel kamera terpasang dengan benar
   - Sisi biru menghadap port USB pada Pi Zero
   - Sisi biru menghadap menjauhi port USB pada Pi 4
3. **Perbarui firmware:**
   ```bash
   sudo apt update
   sudo apt full-upgrade
   sudo reboot
   ```
4. **Uji kamera:**
   ```bash
   raspistill -o test.jpg
   ```

#### Masalah: Kualitas gambar kamera buruk
**Gejala:** Gambar buram, gelap, atau pudar

**Solusi:**
1. **Fokus:** Lepaskan lapisan pelindung dari lensa, sesuaikan fokus jika dapat disesuaikan
2. **Pencahayaan:** Pastikan pencahayaan memadai
3. **Pengaturan kamera:** Sesuaikan pencahayaan, ISO, dan keseimbangan putih dalam kode
4. **Stabilitas:** Jaga kamera tetap stabil, gunakan tripod jika perlu
5. **Resolusi:** Jangan melebihi resolusi maksimum kamera

### Mikrofon dan Speaker

#### Masalah: Tidak ada masukan audio/keluaran
**Gejala:** Mikrofon tidak merekam, speaker tidak memutar suara

**Solusi:**
1. **Periksa koneksi:** Pastikan perangkat audio tersambung dengan benar
2. **Uji perangkat keras:**
   - Speaker: `speaker-test -t wav -c 2`
   - Mikrofon: `arecord -l` untuk menampilkan daftar, `arecord test.wav` untuk merekam
3. **Pengaturan volume:** Periksa dan sesuaikan volume:
   ```bash
   alsamixer
   ```
4. **Pilih perangkat audio:** Tentukan perangkat audio yang benar dalam kode
5. **Masalah driver:** Perbarui ALSA atau instal ulang driver audio

#### Masalah: ReSpeaker hat tidak berfungsi
**Gejala:** Perangkat audio tidak terdeteksi

**Solusi:**
1. **Instal driver:**
   ```bash
   git clone https://github.com/HinTak/seeed-voicecard
   cd seeed-voicecard
   sudo ./install.sh
   sudo reboot
   ```
2. **Periksa instalasi:** `arecord -l` seharusnya menampilkan ReSpeaker
3. **Perbarui firmware:** Beberapa versi Pi OS memerlukan pembaruan driver
4. **Periksa pemasangan:** Pastikan hat tersambung dengan benar ke pin GPIO

---

## Masalah Lingkungan Pengembangan

### VS Code

#### Masalah: Terminal tidak otomatis mengaktifkan lingkungan virtual
**Gejala:** Terminal terbuka tetapi venv tidak diaktifkan

**Solusi:**
1. **Atur interpreter Python:** Command Palette → "Python: Select Interpreter" → Pilih venv
2. **Mulai ulang VS Code** setelah memilih interpreter
3. **Periksa pengaturan:** Di `settings.json`, tambahkan:
   ```json
   "python.terminal.activateEnvironment": true
   ```

#### Masalah: Kode tidak berjalan di perangkat
**Gejala:** Kode berjalan tetapi tidak terjadi apa pun di perangkat

**Solusi:**
1. **Pastikan kode sudah disimpan** (periksa titik pada tab berkas)
2. **Periksa Python yang sedang dijalankan:** `which python` atau `where python`
3. **Untuk Wio Terminal:** Pastikan kode diunggah melalui PlatformIO (klik tombol unggah)
4. **Untuk Raspberry Pi:** Hubungkan ke Pi melalui SSH dan jalankan kode di sana
5. **Periksa jendela keluaran** untuk melihat kesalahan

#### Masalah: IntelliSense tidak menampilkan fungsi pustaka
**Gejala:** Tidak ada pelengkapan otomatis untuk modul yang diimpor

**Solusi:**
1. Pastikan pustaka terpasang di lingkungan saat ini
2. Muat ulang jendela VS Code
3. Pastikan interpreter Python sudah benar
4. Instal stub tipe jika tersedia: `pip install types-<library-name>`

### Lingkungan Virtual Python

#### Masalah: Tidak dapat membuat lingkungan virtual
**Kesalahan:** `The virtual environment was not created successfully`

**Solusi:**
1. **Instal modul venv:**
   - Ubuntu/Debian: `sudo apt install python3-venv`
   - macOS: Seharusnya sudah disertakan bersama Python
   - Windows: Instal ulang Python dengan semua komponennya
2. **Periksa instalasi Python:** Pastikan Python terinstal dengan benar
3. **Gunakan jalur lengkap:** Coba `python3 -m venv .venv` dengan pemanggilan python3 secara eksplisit

#### Masalah: Paket terinstal di lokasi yang salah
**Gejala:** Kesalahan impor setelah menginstal paket

**Solusi:**
1. **Pastikan venv diaktifkan:** Prompt perintah seharusnya menampilkan `(.venv)`
2. **Periksa lokasi pip:** `which pip` seharusnya mengarah ke `.venv/bin/pip`
3. **Instal ulang di venv:** Aktifkan venv, lalu `pip install <package>`
4. **Jangan gunakan sudo dengan pip** di lingkungan virtual

#### Masalah: Lingkungan virtual tidak portabel
**Gejala:** Venv tidak berfungsi setelah dipindahkan atau di komputer lain

**Solusi:**
1. **Jangan pindahkan venv:** Hapus dan buat ulang di lokasi baru
2. **Gunakan requirements.txt:**
   ```bash
   pip freeze > requirements.txt
   pip install -r requirements.txt
   ```
3. **Buat ulang venv:**
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate  # or activate.bat on Windows
   pip install -r requirements.txt
   ```

### Dependensi

#### Masalah: Instalasi paket gagal
**Kesalahan:** Berbagai kesalahan pip selama instalasi

**Solusi:**
1. **Perbarui pip:**
   ```bash
   pip install --upgrade pip
   ```
2. **Instal alat build:**
   - Ubuntu/Debian: `sudo apt install build-essential python3-dev`
   - macOS: `xcode-select --install`
   - Windows: Instal Visual Studio Build Tools
3. **Periksa koneksi internet**
4. **Coba indeks paket lain:** `pip install --index-url https://pypi.org/simple/ <package>`
5. **Instal versi tertentu:** `pip install <package>==<version>`

#### Masalah: Konflik dependensi
**Kesalahan:** `ERROR: pip's dependency resolver does not currently take into account all the packages that are installed`

**Solusi:**
1. **Gunakan lingkungan virtual baru** untuk setiap proyek
2. **Perbarui paket:** `pip install --upgrade <package>`
3. **Periksa persyaratan:** Gunakan `pip check` untuk menemukan konflik
4. **Instal versi yang kompatibel:** Tentukan rentang versi dalam requirements.txt

---

## Masalah Performa

### Masalah: Kode berjalan lambat
**Gejala:** Jeda, waktu habis, perilaku tidak responsif

**Solusi:**
1. **Kurangi frekuensi pembacaan sensor:** Jangan terlalu sering membaca sensor
2. **Optimalkan perulangan:** Hindari menunggu sibuk, gunakan sleep() atau jeda
3. **Masalah memori:**
   - Tutup aplikasi yang tidak diperlukan
   - Kosongkan ruang penyimpanan
   - Pantau dengan `top` atau `htop` di Pi
4. **Kecepatan kartu SD:** Gunakan kartu SD yang lebih cepat atau SSD untuk Raspberry Pi
5. **Jeda jaringan:** Gunakan operasi asinkron untuk panggilan jaringan

### Masalah: Kesalahan kehabisan memori
**Kesalahan:** `MemoryError` atau sistem macet

**Solusi:**
1. **Untuk Raspberry Pi:**
   - Tutup aplikasi yang tidak diperlukan
   - Tambah ruang swap
   - Gunakan OS yang lebih ringan (versi Lite)
   - Tingkatkan RAM (Pi 4 memiliki opsi/4/2/4/8 GB)
2. **Untuk Wio Terminal:**
   - Kurangi ukuran buffer
   - Gunakan gambar yang lebih kecil
   - Optimalkan penggunaan string
   - Periksa kebocoran memori (memori yang belum dilepaskan)

### Masalah: Kehilangan atau kerusakan data
**Gejala:** Pesan hilang, berkas rusak

**Solusi:**
1. **Masalah kartu SD:**
   - Gunakan kartu SD berkualitas (hindari kartu murah/dan palsu)
   - Cadangkan secara rutin
   - Matikan dengan benar (jangan cabut daya)
2. **Buffer meluap:** Tingkatkan ukuran buffer dalam kode
3. **Keandalan jaringan:** Terapkan logika percobaan ulang dan penanganan kesalahan
4. **Kualitas Layanan:** Gunakan MQTT QoS 1 atau 2 untuk pesan penting

---

## Pesan Kesalahan Umum

### `ModuleNotFoundError: No module named 'X'`
**Penyebab:** Paket belum terinstal atau lingkungan virtual belum diaktifkan

**Solusi:**
```bash
pip install X
```
Pastikan lingkungan virtual diaktifkan terlebih dahulu.

### `Permission denied` di Linux/macOS
**Penyebab:** Memerlukan izin yang lebih tinggi atau ada masalah izin berkas

**Solusi:**
- Untuk operasi sistem: Gunakan `sudo`
- Untuk pip: JANGAN gunakan sudo dengan venv, aktifkan venv terlebih dahulu
- Untuk port serial: Tambahkan pengguna ke grup dialout: `sudo usermod -a -G dialout $USER`, lalu keluar/dan masuk kembali

### `OSError: [Errno 98] Address already in use`
**Penyebab:** Port sedang digunakan oleh proses lain

**Solusi:**
1. Temukan proses yang menggunakan port: `lsof -i :<port>` atau `netstat -ano | findstr :<port>`
2. Hentikan proses atau gunakan port lain dalam kode

### `SSL: CERTIFICATE_VERIFY_FAILED`
**Penyebab:** Validasi sertifikat SSL gagal

**Solusi:**
1. Perbarui sertifikat: `pip install --upgrade certifi`
2. Pastikan waktu sistem sudah benar: `date`
3. Hanya untuk pengembangan (bukan produksi): Nonaktifkan verifikasi dalam kode

### `IndentationError: unexpected indent`
**Penyebab:** Masalah indentasi Python (mencampur tab/dan spasi)

**Solusi:**
1. Gunakan indentasi yang konsisten (4 spasi adalah standar Python)
2. Atur editor agar menggunakan spasi, bukan tab
3. VS Code: Atur `"editor.insertSpaces": true` dan `"editor.tabSize": 4`

### `UnicodeDecodeError` atau `UnicodeEncodeError`
**Penyebab:** Masalah pengodean karakter

**Solusi:**
```python
# When reading files
with open('file.txt', 'r', encoding='utf-8') as f:
    content = f.read()

# When writing files
with open('file.txt', 'w', encoding='utf-8') as f:
    f.write(content)
```

---

## Mendapatkan Bantuan

Jika Anda sudah mencoba langkah-langkah pemecahan masalah ini tetapi masih mengalami kendala:

### 1. Periksa Sumber yang Sudah Ada
- **Dokumentasi:** Tinjau [README](README.md) dan petunjuk pelajaran
- **Panduan perangkat keras:** Periksa [hardware.md](hardware.md) untuk informasi khusus tentang perangkat keras
- **Seeed Studio Wiki:** [Seeed Studio Wiki](https://wiki.seeedstudio.com/) untuk komponen Grove

### 2. Cari Masalah Serupa
- **Masalah GitHub:** Cari [masalah yang sudah ada](https://github.com/microsoft/IoT-For-Beginners/issues)
- **Stack Overflow:** Cari pesan kesalahan
- **Forum perangkat:** Periksa forum Raspberry Pi atau Arduino

### 3. Buat Masalah GitHub
Jika Anda tidak dapat menemukan solusi:
1. Buka [Masalah GitHub](https://github.com/microsoft/IoT-For-Beginners/issues)
2. Klik "New Issue"
3. Sertakan:
   - Deskripsi masalah yang jelas
   - Langkah-langkah untuk mereproduksi masalah
   - Pesan kesalahan (teks lengkap)
   - Versi perangkat keras/dan perangkat lunak
   - Hal-hal yang sudah Anda coba
   - Tangkapan layar jika relevan

### 4. Bergabung dengan Komunitas
- **Discord:** [Discord Microsoft Foundry](https://discord.gg/nTYy5BXMWG)
- **Microsoft Learn:** [Microsoft Learn IoT](https://docs.microsoft.com/learn/browse/?products=azure-iot)

### 5. Buat Laporan Bug yang Baik
Laporan bug yang baik mencakup:
- **Lingkungan:** OS, versi Python, perangkat keras yang digunakan
- **Langkah-langkah untuk mereproduksi masalah:** Langkah-langkah persis yang menyebabkan masalah
- **Perilaku yang diharapkan:** Hal yang seharusnya terjadi
- **Perilaku aktual:** Hal yang benar-benar terjadi
- **Pesan kesalahan:** Teks kesalahan lengkap, bukan tangkapan layar
- **Kode:** Contoh kode minimal yang mereproduksi masalah

---

## Kiat Pencegahan

### Praktik Terbaik Umum
1. **Simpan cadangan:** Cadangkan kode pada kartu SD yang berfungsi secara berkala/kode
2. **Dokumentasikan perubahan:** Catat hal yang berfungsi di komentar
3. **Kontrol versi:** Gunakan git untuk melacak perubahan kode
4. **Uji secara bertahap:** Uji perubahan kecil sebelum menggabungkannya
5. **Baca pesan kesalahan:** Pesan tersebut sering kali memberi tahu Anda secara persis apa yang salah
6. **Perbarui secara berkala:** Selalu perbarui perangkat lunak/firmware
7. **Gunakan komponen berkualitas:** Hindari kabel murah/catu daya
8. **Daya yang stabil:** Gunakan catu daya yang sesuai (terutama Pi)

### Alur Kerja Pengembangan
1. **Mulai dari yang sederhana:** Mulailah dengan contoh kode yang berfungsi
2. **Lakukan satu perubahan setiap kali:** Lebih mudah menemukan penyebab kerusakan
3. **Sering-seringlah menguji:** Temukan masalah sejak dini
4. **Jaga agar tetap rapi:** Atur file dan kode secara logis
5. **Beri komentar pada kode:** Anda di masa depan akan berterima kasih

---

*Panduan pemecahan masalah ini dikelola oleh komunitas. Jika Anda menemukan solusi untuk masalah yang tidak tercantum di sini, silakan pertimbangkan untuk [berkontribusi](CONTRIBUTING.md) untuk membantu orang lain!*

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->