# Panduan Penyelesaian Masalah

Panduan ini membantu anda menyelesaikan masalah lazim semasa menggunakan kurikulum IoT for Beginners. Masalah disusun mengikut kategori supaya mudah dicari.

## Kandungan

- [Masalah Pemasangan](#installation-issues)
  - [Pemasangan Python](#python-installation)
  - [VS Code dan Sambungan](#vs-code-and-extensions)
  - [PlatformIO (Wio Terminal)](#platformio-wio-terminal)
  - [Pustaka Grove](#grove-libraries)
- [Masalah Perkakasan](#hardware-issues)
  - [Raspberry Pi](#raspberry-pi)
  - [Wio Terminal](#wio-terminal)
  - [Peranti Maya (CounterFit)](#virtual-device-counterfit)
- [Masalah Kesambungan](#connectivity-issues)
  - [Sambungan WiFi](#wifi-connection)
  - [Perkhidmatan Awan](#cloud-services)
  - [MQTT](#mqtt)
- [Masalah Sensor dan Penggerak](#sensor-and-actuator-issues)
  - [Sensor Grove](#grove-sensors)
  - [Kamera](#camera)
  - [Mikrofon dan Pembesar Suara](#microphone-and-speaker)
- [Masalah Persekitaran Pembangunan](#development-environment-issues)
  - [VS Code](#vs-code)
  - [Persekitaran Maya Python](#python-virtual-environments)
  - [Kebergantungan](#dependencies)
- [Masalah Prestasi](#performance-issues)
- [Mesej Ralat Lazim](#common-error-messages)
- [Mendapatkan Bantuan](#getting-help)

---

## Masalah Pemasangan

### Pemasangan Python

#### Masalah: Versi Python terlalu lama
**Ralat:** `Python 3.6 or higher is required`

**Penyelesaian:**
1. Muat turun Python 3 terkini daripada [python.org](https://www.python.org/downloads/)
2. Semasa pemasangan pada Windows, tandakan "Add Python to PATH"
3. Sahkan pemasangan:
   ```bash
   python3 --version
   ```

#### Masalah: Beberapa versi Python menyebabkan konflik
**Gejala:** Versi Python yang salah dijalankan, pakej dipasang di lokasi yang salah

**Penyelesaian:**
- **Windows:** Gunakan `py -3` dan bukannya `python` untuk memanggil Python 3 secara khusus
- **macOS/Linux:** Gunakan `python3` dan bukannya `python`
- Sentiasa cipta dan gunakan persekitaran maya untuk projek

#### Masalah: Perintah pip tidak ditemui
**Ralat:** `'pip' is not recognized as an internal or external command`

**Penyelesaian:**
1. Cuba `pip3` dan bukannya `pip`
2. Atau gunakan `python -m pip` atau `python3 -m pip`
3. Pastikan Python ditambahkan pada PATH (pasang semula Python dan tandakan pilihan tersebut)

### VS Code dan Sambungan

#### Masalah: Sambungan Pylance tidak berfungsi
**Gejala:** Tiada IntelliSense Python, pelengkapan kod atau pemeriksaan jenis

**Penyelesaian:**
1. Buka Palet Perintah VS Code (`Ctrl+Shift+P` atau `Cmd+Shift+P`)
2. Jalankan "Python: Select Interpreter"
3. Pilih pentafsir Python yang betul (persekitaran maya jika menggunakannya)
4. Muat semula tetingkap VS Code

#### Masalah: VS Code tidak mengesan persekitaran maya
**Gejala:** Pentafsir Python yang salah dipilih

**Penyelesaian:**
1. Pastikan anda telah mengaktifkan persekitaran maya dalam terminal
2. Buka Palet Perintah dan jalankan "Python: Select Interpreter"
3. Pilih pentafsir daripada folder `.venv` folder
4. Semak bar status (di bahagian kiri bawah) menunjukkan versi Python yang betul

### PlatformIO (Wio Terminal)

#### Masalah: Pemasangan PlatformIO gagal
**Ralat:** Pelbagai ralat semasa pemasangan PlatformIO

**Penyelesaian:**
1. Pastikan VS Code dikemas kini
2. Pasang sambungan C/C++ terlebih dahulu
3. Mulakan semula VS Code selepas memasang PlatformIO
4. Semak sambungan internet anda (PlatformIO memuat turun fail yang besar)

#### Masalah: PlatformIO tidak mengesan papan
**Gejala:** Tidak dapat memuat naik kod ke Wio Terminal

**Penyelesaian:**
1. Cuba kabel USB yang lain (sesetengah kabel hanya untuk pengecasan)
2. Semak Pengurus Peranti (Windows) atau `ls /dev/tty*` (macOS/Linux)
3. Pasang atau kemas kini pemacu USB
4. Cuba port USB yang lain
5. Luncurkan suis kuasa pada Wio Terminal ke atas dan ke bawah dengan pantas sebanyak dua kali untuk memasuki mod pemuat but

#### Masalah: Ralat kompilasi dalam PlatformIO
**Ralat:** `fatal error: Arduino.h: No such file or directory`

**Penyelesaian:**
1. Padam folder `.pio` dalam projek anda
2. Jalankan "PlatformIO: Rebuild" daripada Palet Perintah
3. Pastikan `platformio.ini` mempunyai konfigurasi papan yang betul:
   ```ini
   [env:seeed_wio_terminal]
   platform = atmelsam
   board = seeed_wio_terminal
   framework = arduino
   ```

### Pustaka Grove

#### Masalah: Import pustaka Grove gagal pada Raspberry Pi
**Ralat:** `ModuleNotFoundError: No module named 'grove'`

**Penyelesaian:**
1. Pasang semula pustaka Grove:
   ```bash
   cd ~
   git clone https://github.com/Seeed-Studio/grove.py
   cd grove.py
   sudo pip3 install .
   ```
2. Jika menggunakan persekitaran maya, anda mungkin perlu memasang pustaka secara global atau menyalinnya
3. Sahkan bahawa I2C didayakan: `sudo raspi-config nonint do_i2c 0`

#### Masalah: Sensor Grove tidak dikesan
**Ralat:** `IOError: [Errno 121] Remote I/O error`

**Penyelesaian:**
1. Semak sambungan fizikal (pastikan kabel Grove dimasukkan sepenuhnya)
2. Sahkan bahawa sensor disambungkan ke port yang betul (analog, digital, I2C, UART)
3. Jalankan `i2cdetect -y 1` untuk melihat sama ada peranti muncul pada bas I2C
4. Cuba kabel Grove yang lain
5. Pastikan Grove Base Hat dipasang dengan kemas pada pin GPIO Raspberry Pi

---

## Masalah Perkakasan

### Raspberry Pi

#### Masalah: Raspberry Pi tidak dapat dibut
**Gejala:** Tiada paparan, tiada aktiviti LED atau skrin pelangi

**Penyelesaian:**
1. **Semak bekalan kuasa:** Gunakan bekalan kuasa USB-C rasmi 5V 3A untuk Pi 4
2. **Masalah kad SD:** 
   - Format semula kad SD dan pasang semula Raspberry Pi OS
   - Cuba kad SD yang lain (gunakan jenama yang disyorkan)
   - Pastikan kad SD dimasukkan dengan betul
3. **Semak sambungan HDMI:** Cuba kedua-dua port HDMI pada Pi 4, gunakan port HDMI yang paling hampir dengan kuasa

#### Masalah: Tidak dapat menyambung melalui SSH ke Raspberry Pi
**Gejala:** Sambungan ditolak atau tamat masa

**Penyelesaian:**
1. Dayakan SSH:
   - Semasa menulis imej pada kad SD menggunakan Raspberry Pi Imager, konfigurasikan SSH dalam pilihan lanjutan
   - Atau cipta fail kosong bernama `ssh` (tiada sambungan) dalam partisyen but
2. Cari alamat IP Pi:
   - Semak peranti yang disambungkan pada penghala anda
   - Gunakan `ping raspberrypi.local` (jika mDNS berfungsi)
   - Gunakan alat pengimbasan rangkaian seperti `nmap` atau Angry IP Scanner
3. Semak rangkaian:
   - Pastikan Pi berada pada rangkaian yang sama dengan komputer anda
   - Cuba sambungan ethernet dan bukannya WiFi
4. Sahkan nama pengguna/kata laluan (lalai: nama pengguna `pi`, kata laluan `raspberry`)

#### Masalah: Grove Base Hat tidak dikenal pasti
**Gejala:** Sensor tidak berfungsi, ralat I2C

**Penyelesaian:**
1. Pastikan Base Hat dipasang dengan kemas pada semua pin GPIO
2. Periksa sama ada terdapat pin yang bengkok pada Pi atau Base Hat
3. Dayakan antara muka I2C:
   ```bash
   sudo raspi-config nonint do_i2c 0
   sudo reboot
   ```
4. Sahkan bahawa I2C berfungsi: `i2cdetect -y 1`

#### Masalah: Raspberry Pi berjalan perlahan
**Gejala:** Antara muka pengguna lambat, tindak balas perlahan

**Penyelesaian:**
1. Semak kelajuan kad SD (gunakan Kelas 10 atau lebih baik, atau SSD melalui USB)
2. Kosongkan ruang cakera: `df -h` untuk menyemak, padam fail yang tidak diperlukan
3. Kurangkan memori GPU dalam `raspi-config` jika tidak menggunakan kamera/secara intensif untuk paparan
4. Tutup aplikasi yang tidak diperlukan
5. Pertimbangkan untuk menaik taraf kepada Pi 4 dengan lebih banyak RAM jika menggunakan Pi 3 atau model yang lebih lama

### Wio Terminal

#### Masalah: Skrin Wio Terminal kekal kosong
**Gejala:** Tiada output paparan selepas memuat naik kod

**Penyelesaian:**
1. Semak sama ada kod memulakan paparan (TFT_eSPI pustaka)
2. Kemas kini perisian tegar Wio Terminal daripada [Seeed Wiki](https://wiki.seeedstudio.com/Wio-Terminal-Getting-Started/)
3. Tambah kod pemulaan paparan:
   ```cpp
   #include <TFT_eSPI.h>
   TFT_eSPI tft;
   tft.begin();
   tft.fillScreen(TFT_BLACK);
   ```
4. Cuba muat naik lakaran contoh daripada PlatformIO untuk menguji perkakasan

#### Masalah: WiFi tidak berfungsi pada Wio Terminal
**Gejala:** Tidak dapat menyambung ke WiFi, ralat rangkaian

**Penyelesaian:**
1. **Kemas kini perisian tegar WiFi:** Ikuti [panduan kemas kini perisian tegar WiFi Wio Terminal](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/)
2. **Semak kelayakan WiFi:** Pastikan SSID dan kata laluan adalah betul
3. **Jalur WiFi:** Wio Terminal hanya menyokong WiFi 2.4GHz (bukan 5GHz)
4. **Kekuatan isyarat:** Bergerak lebih dekat dengan penghala
5. **Tetapan penghala:** Sesetengah rangkaian perusahaan/WPA-Enterprise mungkin tidak berfungsi

#### Masalah: Wio Terminal tidak dikenal pasti oleh komputer
**Gejala:** Peranti USB tidak dikesan

**Penyelesaian:**
1. **Cuba kabel USB yang lain:** Gunakan kabel data, bukan kabel yang hanya untuk pengecasan
2. **Masuki mod pemuat but:** Luncurkan suis kuasa ke bawah dengan pantas sebanyak dua kali
   - LED biru sepatutnya berdenyut dan peranti muncul sebagai "Arduino" dalam Pengurus Peranti
3. **Pasang pemacu (Windows):**
   - Muat turun dan pasang [pemacu USB Seeed](https://wiki.seeedstudio.com/Driver_for_Seeeduino/)
4. **Cuba port USB yang lain:** Elakkan hab USB, sambungkan terus
5. **Kemas kini pemacu USB sistem**

#### Masalah: Sensor tidak berfungsi pada Wio Terminal
**Gejala:** Sensor Grove tidak membaca data

**Penyelesaian:**
1. Semak sambungan kabel Grove
2. Sahkan bahawa anda menggunakan port Grove yang betul (kiri atau kanan)
3. Sertakan pustaka yang betul untuk sensor
4. Semak keperluan kuasa sensor
5. Uji sensor dengan kod contoh daripada pustaka

### Peranti Maya (CounterFit)

#### Masalah: Aplikasi CounterFit tidak dapat dimulakan
**Ralat:** Pelbagai ralat Python semasa memulakan CounterFit

**Penyelesaian:**
1. Pastikan persekitaran maya diaktifkan
2. Pasang/pasang semula CounterFit:
   ```bash
   pip install CounterFit
   ```
3. Semak bahawa port 5000 tidak sedang digunakan:
   - Windows: `netstat -ano | findstr :5000`
   - macOS/Linux: `lsof -i :5000`
4. Hentikan proses yang menggunakan port 5000 atau gunakan port yang lain:
   ```bash
   counterfit --port 5001
   ```

#### Masalah: Tidak dapat menyambung ke CounterFit daripada kod
**Ralat:** Sambungan ditolak atau tamat masa

**Penyelesaian:**
1. Sahkan CounterFit sedang berjalan: Buka pelayar ke `http://127.0.0.1:5000`
2. Semak sama ada URL sambungan dalam kod sepadan dengan alamat CounterFit
3. Pastikan tembok api tidak menyekat sambungan
4. Cuba mulakan semula aplikasi CounterFit dan kod anda

#### Masalah: Sensor tidak muncul dalam CounterFit
**Gejala:** Sensor yang dicipta tidak muncul dalam antara muka pengguna CounterFit

**Penyelesaian:**
1. Cipta sensor dalam antara muka pengguna CounterFit sebelum menjalankan kod
2. Muat semula halaman pelayar
3. Semak sama ada jenis sensor sepadan dengan jangkaan kod
4. Kosongkan cache pelayar

---

## Masalah Kesambungan

### Sambungan WiFi

#### Masalah: Peranti tidak dapat menyambung ke WiFi
**Gejala:** Sambungan tamat masa, pengesahan gagal

**Penyelesaian:**
1. **Semak SSID dan kata laluan:** Sahkan bahawa kelayakan adalah betul
2. **Jalur WiFi:** Kebanyakan peranti IoT hanya menyokong 2.4GHz (bukan 5GHz)
3. **Tetapan penghala:**
   - Nyahdayakan pengasingan AP jika didayakan
   - Gunakan keselamatan WPA2-PSK (elakkan WPA3, WEP atau rangkaian terbuka)
   - Pastikan DHCP didayakan
4. **Rangkaian tersembunyi:** Jika SSID tersembunyi, anda mungkin perlu mengkonfigurasikannya secara khusus
5. **Kekuatan isyarat:** Gerakkan peranti lebih dekat dengan penghala
6. **Gangguan:** Peranti lain, ketuhar gelombang mikro atau dinding boleh menyebabkan gangguan

#### Masalah: Sambungan WiFi kerap terputus
**Gejala:** Kesambungan terputus-putus

**Penyelesaian:**
1. Semak kestabilan penghala dan pertimbangkan untuk but semula
2. Kemas kini perisian tegar peranti
3. Gunakan IP statik dan bukannya DHCP
4. Kurangkan jarak ke penghala atau tambah pemanjang WiFi
5. Semak gangguan daripada peranti lain
6. Pastikan bekalan kuasa mencukupi (terutamanya untuk Raspberry Pi)

### Perkhidmatan Awan

#### Masalah: Tidak dapat menyambung ke Azure IoT Hub
**Ralat:** Pengesahan gagal, sambungan ditolak

**Penyelesaian:**
1. **Sahkan kelayakan:**
   - Semak bahawa rentetan sambungan adalah betul
   - Pastikan tiada ruang tambahan atau pemisah baris dalam rentetan sambungan
2. **Semak pendaftaran peranti:** Peranti mesti didaftarkan dalam IoT Hub
3. **Tembok api/proksi:** Pastikan MQTT keluar (port 8883) atau HTTPS (port 443) dibenarkan
4. **Rantau IoT Hub:** Pastikan IoT Hub sedang berjalan dan tidak berada di rantau lain yang menyebabkan kependaman
5. **Had kuota:** Semak sama ada had peringkat percuma telah dilebihi
6. **Uji sambungan:**
   ```bash
   az iot hub device-identity show-connection-string --hub-name YourIoTHub --device-id YourDevice
   ```

#### Masalah: Azure Functions tidak dicetuskan
**Gejala:** Mesej dihantar tetapi fungsi tidak dilaksanakan

**Penyelesaian:**
1. Semak bahawa Function App sedang berjalan (bukan dihentikan)
2. Sahkan rentetan sambungan dalam tetapan Function App
3. Semak log fungsi dalam Azure Portal
4. Pastikan titik akhir serasi Event Hub dikonfigurasikan dengan betul
5. Sahkan format mesej sepadan dengan jangkaan fungsi
6. Semak pelan perkhidmatan Function App (penggunaan berbanding khusus)

### MQTT

#### Masalah: Sambungan MQTT gagal
**Ralat:** Sambungan ditolak, pengesahan gagal

**Penyelesaian:**
1. **Alamat broker:** Sahkan URL broker/IP adalah betul
2. **Port:** Semak nombor port (1883 untuk tidak disulitkan, 8883 untuk TLS)
3. **Pengesahan:** Sahkan nama pengguna/kata laluan jika diperlukan
4. **TLS/SSL:** Pastikan sijil sah dan dipercayai
5. **Firewall:** Semak sama ada port disekat
6. **Uji dengan klien MQTT:** Gunakan MQTT Explorer atau mosquitto_pub/sub untuk menguji

#### Masalah: Mesej MQTT tidak diterima
**Gejala:** Mesej diterbitkan tetapi tidak diterima oleh pelanggan

**Penyelesaian:**
1. **Nama topik:** Sahkan topik pelanggan sepadan tepat dengan topik penerbit
2. **Tahap QoS:** Cuba QoS 1 atau 2 dan bukannya 0
3. **Kad bebas:** Semak sama ada kad bebas topik digunakan dengan betul (`+` untuk satu tahap, `#` untuk berbilang tahap)
4. **Mesej tersimpan:** Penerbit boleh menetapkan bendera retain untuk menyimpan mesej terakhir
5. **Masa sambungan:** Pastikan pelanggan bersambung sebelum mesej diterbitkan

---

## Masalah Penderia dan Penggerak

### Penderia Grove

#### Masalah: Penderia memulangkan nilai yang salah
**Gejala:** Bacaan ialah 0, -1 atau nilai yang tidak masuk akal

**Penyelesaian:**
1. **Semak sambungan:** Pastikan penderia disambungkan dengan betul
2. **Port yang betul:** Sahkan penderia berada dalam jenis port yang betul:
   - Penderia analog → Port analog (A0, A2, A4)
   - Penderia digital → Port digital (D5, D16, D18, dsb.)
   - Penderia I2C → Port I2C
3. **Penentukuran:** Sesetengah penderia perlu ditentukur (kelembapan tanah, cahaya)
4. **Kitar kuasa:** Putuskan sambungan dan sambungkan semula penderia
5. **Lembaran data penderia:** Semak spesifikasi dan keperluan penderia

#### Masalah: Penderia kelembapan tanah kapasitif sentiasa menunjukkan bacaan basah
**Gejala:** Penderia menunjukkan kelembapan tinggi walaupun tanah kering

**Penyelesaian:**
1. **Penentukuran diperlukan:** Penderia tanah perlu ditentukur:
   - Baca nilai di udara (garis dasar kering)
   - Baca nilai di dalam air (garis dasar basah)
   - Petakan bacaan antara nilai ini
2. **Semak salutan penderia:** Penderia kelembapan boleh merosot jika salutan rosak
3. **Kedudukan:** Pastikan penderia dimasukkan sepenuhnya ke dalam tanah

#### Masalah: Suhu/bacaan penderia kelembapan tidak betul
**Gejala:** DHT11/DHT22 menunjukkan suhu atau kelembapan yang salah

**Penyelesaian:**
1. **Kedudukan penderia:** Elakkan cahaya matahari langsung, sumber haba atau aliran udara
2. **Masa pemanasan:** Tunggu 2 saat selepas dihidupkan sebelum membaca penderia
3. **Kekerapan bacaan:** Penderia DHT memerlukan masa antara bacaan (sekurang-kurangnya 2 saat)
4. **Semak pemeluwapan:** Boleh menjejaskan bacaan
5. **Kualiti penderia:** DHT11 kurang tepat berbanding DHT22

### Kamera

#### Masalah: Kamera tidak dikesan pada Raspberry Pi
**Ralat:** `mmal: mmal_vc_component_create: failed to create component 'vc.ril.camera'`

**Penyelesaian:**
1. **Dayakan antara muka kamera:**
   ```bash
   sudo raspi-config
   ```
   Pergi ke Interface Options → Camera → Enable
2. **Semak kabel reben:** Pastikan kabel kamera dimasukkan dengan betul
   - Bahagian biru menghadap port USB pada Pi Zero
   - Bahagian biru menghadap menjauhi port USB pada Pi 4
3. **Kemas kini perisian tegar:**
   ```bash
   sudo apt update
   sudo apt full-upgrade
   sudo reboot
   ```
4. **Uji kamera:**
   ```bash
   raspistill -o test.jpg
   ```

#### Masalah: Imej kamera berkualiti rendah
**Gejala:** Imej kabur, gelap atau terlalu cerah

**Penyelesaian:**
1. **Fokus:** Tanggalkan filem pelindung daripada kanta, laraskan fokus jika boleh
2. **Pencahayaan:** Pastikan pencahayaan mencukupi
3. **Tetapan kamera:** Laraskan dedahan, ISO dan imbangan putih dalam kod
4. **Kestabilan:** Pastikan kamera stabil, gunakan tripod jika perlu
5. **Resolusi:** Jangan melebihi resolusi maksimum kamera

### Mikrofon dan Pembesar Suara

#### Masalah: Tiada input audio/output
**Gejala:** Mikrofon tidak merakam, pembesar suara tidak memainkan audio

**Penyelesaian:**
1. **Semak sambungan:** Sahkan peranti audio disambungkan dengan betul
2. **Uji perkakasan:**
   - Pembesar suara: `speaker-test -t wav -c 2`
   - Mikrofon: `arecord -l` untuk menyenaraikan, `arecord test.wav` untuk merakam
3. **Tetapan kelantangan:** Semak dan laraskan kelantangan:
   ```bash
   alsamixer
   ```
4. **Pilih peranti audio:** Tentukan peranti audio yang betul dalam kod
5. **Masalah pemacu:** Kemas kini ALSA atau pasang semula pemacu audio

#### Masalah: HAT ReSpeaker tidak berfungsi
**Gejala:** Peranti audio tidak dikesan

**Penyelesaian:**
1. **Pasang pemacu:**
   ```bash
   git clone https://github.com/HinTak/seeed-voicecard
   cd seeed-voicecard
   sudo ./install.sh
   sudo reboot
   ```
2. **Semak pemasangan:** `arecord -l` sepatutnya menyenaraikan ReSpeaker
3. **Kemas kini perisian tegar:** Sesetengah versi Pi OS memerlukan kemas kini pemacu
4. **Semak kedudukan:** Pastikan HAT disambungkan dengan betul pada pin GPIO

---

## Masalah Persekitaran Pembangunan

### VS Code

#### Masalah: Terminal tidak mengaktifkan persekitaran maya secara automatik
**Gejala:** Terminal dibuka tetapi venv tidak diaktifkan

**Penyelesaian:**
1. **Tetapkan penterjemah Python:** Command Palette → "Python: Select Interpreter" → Pilih venv
2. **Mulakan semula VS Code** selepas memilih penterjemah
3. **Semak tetapan:** Dalam `settings.json`, tambah:
   ```json
   "python.terminal.activateEnvironment": true
   ```

#### Masalah: Kod tidak berjalan pada peranti
**Gejala:** Kod berjalan tetapi tiada apa-apa berlaku pada peranti

**Penyelesaian:**
1. **Sahkan kod telah disimpan** (semak titik pada tab fail)
2. **Semak Python yang sedang dijalankan:** `which python` atau `where python`
3. **Untuk Wio Terminal:** Pastikan kod dimuat naik melalui PlatformIO (klik butang muat naik)
4. **Untuk Raspberry Pi:** Sambung melalui SSH ke Pi dan jalankan kod di situ
5. **Semak tetingkap output** untuk ralat

#### Masalah: IntelliSense tidak memaparkan fungsi pustaka
**Gejala:** Tiada pelengkapan automatik untuk modul yang diimport

**Penyelesaian:**
1. Pastikan pustaka dipasang dalam persekitaran semasa
2. Muat semula tetingkap VS Code
3. Semak sama ada penterjemah Python betul
4. Pasang stub jenis jika tersedia: `pip install types-<library-name>`

### Persekitaran Maya Python

#### Masalah: Tidak dapat mencipta persekitaran maya
**Ralat:** `The virtual environment was not created successfully`

**Penyelesaian:**
1. **Pasang modul venv:**
   - Ubuntu/Debian: `sudo apt install python3-venv`
   - macOS: Sepatutnya disertakan dengan Python
   - Windows: Pasang semula Python dengan semua komponen
2. **Semak pemasangan Python:** Sahkan Python dipasang dengan betul
3. **Gunakan laluan penuh:** Cuba `python3 -m venv .venv` dengan panggilan python3 yang jelas

#### Masalah: Pakej dipasang di lokasi yang salah
**Gejala:** Ralat import selepas memasang pakej

**Penyelesaian:**
1. **Sahkan venv diaktifkan:** Gesaan arahan sepatutnya menunjukkan `(.venv)`
2. **Semak lokasi pip:** `which pip` sepatutnya menunjuk ke `.venv/bin/pip`
3. **Pasang semula dalam venv:** Aktifkan venv, kemudian `pip install <package>`
4. **Jangan gunakan sudo dengan pip** dalam persekitaran maya

#### Masalah: Persekitaran maya tidak mudah alih
**Gejala:** Venv tidak berfungsi selepas dipindahkan atau pada komputer lain

**Penyelesaian:**
1. **Jangan pindahkan venv:** Padam dan cipta semula di lokasi baharu
2. **Gunakan requirements.txt:**
   ```bash
   pip freeze > requirements.txt
   pip install -r requirements.txt
   ```
3. **Cipta semula venv:**
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate  # or activate.bat on Windows
   pip install -r requirements.txt
   ```

### Kebergantungan

#### Masalah: Pemasangan pakej gagal
**Ralat:** Pelbagai ralat pip semasa pemasangan

**Penyelesaian:**
1. **Kemas kini pip:**
   ```bash
   pip install --upgrade pip
   ```
2. **Pasang alat binaan:**
   - Ubuntu/Debian: `sudo apt install build-essential python3-dev`
   - macOS: `xcode-select --install`
   - Windows: Pasang Visual Studio Build Tools
3. **Semak sambungan Internet**
4. **Cuba indeks pakej yang berbeza:** `pip install --index-url https://pypi.org/simple/ <package>`
5. **Pasang versi tertentu:** `pip install <package>==<version>`

#### Masalah: Konflik kebergantungan
**Ralat:** `ERROR: pip's dependency resolver does not currently take into account all the packages that are installed`

**Penyelesaian:**
1. **Gunakan persekitaran maya baharu** untuk setiap projek
2. **Kemas kini pakej:** `pip install --upgrade <package>`
3. **Semak keperluan:** Gunakan `pip check` untuk mencari konflik
4. **Pasang versi yang serasi:** Tentukan julat versi dalam requirements.txt

---

## Masalah Prestasi

### Masalah: Kod berjalan dengan perlahan
**Gejala:** Kelewatan, tamat masa, tingkah laku tidak responsif

**Penyelesaian:**
1. **Kurangkan kekerapan bacaan penderia:** Jangan baca penderia terlalu kerap
2. **Optimumkan gelung:** Elakkan menunggu sibuk, gunakan sleep() atau kelewatan
3. **Masalah memori:**
   - Tutup aplikasi yang tidak diperlukan
   - Kosongkan ruang storan
   - Pantau dengan `top` atau `htop` pada Pi
4. **Kelajuan kad SD:** Gunakan kad SD yang lebih pantas atau SSD untuk Raspberry Pi
5. **Kelewatan rangkaian:** Gunakan operasi tak segerak untuk panggilan rangkaian

### Masalah: Ralat kehabisan memori
**Ralat:** `MemoryError` atau sistem menjadi beku

**Penyelesaian:**
1. **Untuk Raspberry Pi:**
   - Tutup aplikasi yang tidak diperlukan
   - Tingkatkan ruang swap
   - Gunakan OS yang lebih ringan (Versi Lite)
   - Tingkatkan RAM (Pi 4 mempunyai pilihan 2/4/hingga 8GB)
2. **Untuk Wio Terminal:**
   - Kurangkan saiz penimbal
   - Gunakan imej yang lebih kecil
   - Optimumkan penggunaan rentetan
   - Semak kebocoran memori (memori yang tidak dilepaskan)

### Masalah: Kehilangan atau kerosakan data
**Gejala:** Mesej hilang, fail rosak

**Penyelesaian:**
1. **Masalah kad SD:**
   - Gunakan kad SD berkualiti (elakkan yang murah/dan palsu)
   - Sandaran berkala
   - Matikan dengan betul (jangan cabut bekalan kuasa)
2. **Limpahan penimbal:** Tingkatkan saiz penimbal dalam kod
3. **Kebolehpercayaan rangkaian:** Laksanakan logik percubaan semula dan pengendalian ralat
4. **Kualiti Perkhidmatan:** Gunakan MQTT QoS 1 atau 2 untuk mesej penting

---

## Mesej Ralat Lazim

### `ModuleNotFoundError: No module named 'X'`
**Punca:** Pakej tidak dipasang atau persekitaran maya tidak diaktifkan

**Penyelesaian:**
```bash
pip install X
```
Pastikan persekitaran maya diaktifkan terlebih dahulu.

### `Permission denied` pada Linux/macOS
**Punca:** Memerlukan keizinan tinggi atau terdapat masalah keizinan fail

**Penyelesaian:**
- Untuk operasi sistem: Gunakan `sudo`
- Untuk pip: JANGAN gunakan sudo dengan venv, aktifkan venv dahulu
- Untuk port bersiri: Tambah pengguna ke kumpulan dialout: `sudo usermod -a -G dialout $USER`, kemudian log keluar/dan log masuk

### `OSError: [Errno 98] Address already in use`
**Punca:** Port sedang digunakan oleh proses lain

**Penyelesaian:**
1. Cari proses yang menggunakan port: `lsof -i :<port>` atau `netstat -ano | findstr :<port>`
2. Matikan proses atau gunakan port lain dalam kod anda

### `SSL: CERTIFICATE_VERIFY_FAILED`
**Punca:** Pengesahan sijil SSL gagal

**Penyelesaian:**
1. Kemas kini sijil: `pip install --upgrade certifi`
2. Semak sama ada masa sistem betul: `date`
3. Untuk pembangunan sahaja (bukan untuk pengeluaran): Lumpuhkan pengesahan dalam kod

### `IndentationError: unexpected indent`
**Punca:** Masalah inden Python (mencampurkan tab/dan ruang)

**Penyelesaian:**
1. Gunakan inden yang konsisten (4 ruang ialah piawaian Python)
2. Konfigurasikan editor supaya menggunakan ruang dan bukannya tab
3. VS Code: Tetapkan `"editor.insertSpaces": true` dan `"editor.tabSize": 4`

### `UnicodeDecodeError` atau `UnicodeEncodeError`
**Punca:** Masalah pengekodan aksara

**Penyelesaian:**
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

Jika anda telah mencuba langkah penyelesaian masalah ini tetapi masih menghadapi masalah:

### 1. Semak Sumber Sedia Ada
- **Dokumentasi:** Semak [README](README.md) dan arahan pelajaran
- **Panduan perkakasan:** Semak [hardware.md](hardware.md) untuk maklumat khusus perkakasan
- **Wiki Seeed Studio:** [Wiki Seeed Studio](https://wiki.seeedstudio.com/) untuk komponen Grove

### 2. Cari Isu Serupa
- **Isu GitHub:** Cari [isu sedia ada](https://github.com/microsoft/IoT-For-Beginners/issues)
- **Stack Overflow:** Cari mesej ralat
- **Forum peranti:** Semak forum Raspberry Pi atau forum Arduino

### 3. Cipta Isu GitHub
Jika anda tidak dapat mencari penyelesaian:
1. Pergi ke [Isu GitHub](https://github.com/microsoft/IoT-For-Beginners/issues)
2. Klik "New Issue"
3. Berikan:
   - Penerangan masalah yang jelas
   - Langkah untuk menghasilkan semula
   - Mesej ralat (teks penuh)
   - Versi perkakasan/dan perisian
   - Perkara yang telah anda cuba
   - Tangkap layar jika berkaitan

### 4. Sertai Komuniti
- **Discord:** [Discord Microsoft Foundry](https://discord.gg/nTYy5BXMWG)
- **Microsoft Learn:** [Microsoft Learn IoT](https://docs.microsoft.com/learn/browse/?products=azure-iot)

### 5. Berikan Laporan Pepijat yang Baik
Laporan pepijat yang baik merangkumi:
- **Persekitaran:** OS, versi Python, perkakasan yang digunakan
- **Langkah untuk menghasilkan semula:** Langkah tepat yang menyebabkan isu
- **Tingkah laku yang dijangka:** Perkara yang sepatutnya berlaku
- **Tingkah laku sebenar:** Perkara yang sebenarnya berlaku
- **Mesej ralat:** Teks ralat penuh, bukan tangkap layar
- **Kod:** Contoh kod minimum yang menghasilkan semula isu

---

## Petua Pencegahan

### Amalan Terbaik Umum
1. **Simpan sandaran:** Sandaran berkala kad SD yang berfungsi/kod
2. **Dokumentasikan perubahan:** Catat perkara yang berfungsi dalam komen
3. **Kawalan versi:** Gunakan git untuk menjejak perubahan kod
4. **Uji secara berperingkat:** Uji perubahan kecil sebelum menggabungkannya
5. **Baca mesej ralat:** Mesej itu selalunya menyatakan dengan tepat perkara yang salah
6. **Kemas kini secara berkala:** Pastikan perisian/perisian tegar sentiasa dikemas kini
7. **Gunakan komponen berkualiti:** Elakkan kabel murah/bekalan kuasa
8. **Bekalan kuasa yang stabil:** Gunakan bekalan kuasa yang sesuai (terutamanya untuk Pi)

### Aliran Kerja Pembangunan
1. **Mulakan dengan mudah:** Mulakan dengan contoh kod yang berfungsi
2. **Buat satu perubahan pada satu masa:** Lebih mudah untuk mencari punca kerosakan
3. **Uji dengan kerap:** Kesan masalah lebih awal
4. **Pastikan semuanya kemas:** Susun fail dan kod secara logik
5. **Berikan komen pada kod:** Diri anda pada masa hadapan akan menghargainya

---

*Panduan penyelesaian masalah ini diselenggarakan oleh komuniti. Jika anda menemui penyelesaian kepada masalah yang tidak disenaraikan di sini, sila pertimbangkan untuk [menyumbang](CONTRIBUTING.md) untuk membantu orang lain!*

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->