# Ukur suhu - Perangkat Keras IoT Virtual

Di bagian pelajaran ini, Anda akan menambahkan sensor suhu ke perangkat IoT virtual.

## Perangkat Keras Virtual

Perangkat IoT virtual akan menggunakan sensor Kelembapan dan Suhu Digital Grove yang disimulasikan. Dengan demikian, lab ini tetap sama seperti saat menggunakan Raspberry Pi dengan sensor Grove DHT11 fisik.

Sensor ini menggabungkan **sensor suhu** dengan **sensor kelembapan**, tetapi di lab ini Anda hanya tertarik pada komponen sensor suhu. Pada perangkat IoT fisik, sensor suhu akan berupa [termistor](https://wikipedia.org/wiki/Thermistor) yang mengukur suhu dengan mendeteksi perubahan resistansi saat suhu berubah. Sensor suhu biasanya merupakan sensor digital yang secara internal mengubah resistansi terukur menjadi suhu dalam derajat Celsius (atau Kelvin, atau Fahrenheit).

### Tambahkan sensor ke CounterFit

Untuk menggunakan sensor kelembapan dan suhu virtual, Anda perlu menambahkan kedua sensor ke aplikasi CounterFit

#### Tugas - tambahkan sensor ke CounterFit

Tambahkan sensor kelembapan dan suhu ke aplikasi CounterFit.

1. Buat aplikasi Python baru di komputer Anda dalam folder bernama `temperature-sensor` dengan satu file bernama `app.py` dan lingkungan virtual Python, lalu tambahkan paket pip CounterFit.

    > ⚠️ Anda dapat merujuk ke [petunjuk untuk membuat dan menyiapkan proyek Python CounterFit di pelajaran 1 jika diperlukan](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Instal paket Pip tambahan untuk memasang shim CounterFit bagi sensor DHT11. Pastikan Anda menginstalnya dari terminal dengan lingkungan virtual yang telah diaktifkan.

    ```sh
    pip install counterfit-shims-seeed-python-dht
    ```

1. Pastikan aplikasi web CounterFit sedang berjalan

1. Buat sensor kelembapan:

    1. Di kotak *Buat sensor* pada panel *Sensor* buka daftar pada kotak *Jenis sensor* lalu pilih *Kelembapan*.

    1. Biarkan *Satuan* tetap diatur ke *Persentase*

    1. Pastikan *Pin* diatur ke *5*

    1. Pilih tombol **Tambah** untuk membuat sensor kelembapan pada Pin 5

    ![Pengaturan sensor kelembapan](../../../../../translated_images/id/counterfit-create-humidity-sensor.2750e27b6f30e09c.webp)

    Sensor kelembapan akan dibuat dan muncul dalam daftar sensor.

    ![Sensor kelembapan yang dibuat](../../../../../translated_images/id/counterfit-humidity-sensor.7b12f7f339e430cb.webp)

1. Buat sensor suhu:

    1. Di kotak *Buat sensor* pada panel *Sensor* buka daftar pada kotak *Jenis sensor* lalu pilih *Suhu*.

    1. Biarkan *Satuan* tetap diatur ke *Celsius*

    1. Pastikan *Pin* diatur ke *6*

    1. Pilih tombol **Tambah** untuk membuat sensor suhu pada Pin 6

    ![Pengaturan sensor suhu](../../../../../translated_images/id/counterfit-create-temperature-sensor.199350ed34f7343d.webp)

    Sensor suhu akan dibuat dan muncul dalam daftar sensor.

    ![Sensor suhu yang dibuat](../../../../../translated_images/id/counterfit-temperature-sensor.f0560236c96a9016.webp)

## Program aplikasi sensor suhu

Aplikasi sensor suhu kini dapat diprogram menggunakan sensor CounterFit.

### Tugas - program aplikasi sensor suhu

Program aplikasi sensor suhu.

1. Pastikan aplikasi `temperature-sensor` terbuka di VS Code

1. Buka file `app.py` file

1. Tambahkan kode berikut di bagian atas `app.py` untuk menghubungkan aplikasi ke CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Tambahkan kode berikut ke file `app.py` untuk mengimpor pustaka yang diperlukan:

    ```python
    import time
    from counterfit_shims_seeed_python_dht import DHT
    ```

    Pernyataan `from seeed_dht import DHT` mengimpor `DHT` kelas sensor untuk berinteraksi dengan sensor suhu Grove virtual menggunakan shim dari modul `counterfit_shims_seeed_python_dht` .

1. Tambahkan kode berikut setelah kode di atas untuk membuat instans kelas yang mengelola sensor kelembapan dan suhu virtual:

    ```python
    sensor = DHT("11", 5)
    ```

    Ini mendeklarasikan instans dari kelas `DHT` yang mengelola sensor virtual **D**igital **K**elembapan dan **S**uhu. Parameter pertama memberi tahu kode bahwa sensor yang digunakan adalah sensor virtual *DHT11* . Parameter kedua memberi tahu kode bahwa sensor terhubung ke port `5`.

    > 💁 CounterFit simulates this combined humidity and temperature sensor by connecting to 2 sensors, a humidity sensor on the pin given when the `DHT` class is created, and a temperature sensor that runs on the next pin. If the humidity sensor is on pin 5, the shim expects the temperatures sensor to be on pin 6.

1. Tambahkan loop tak terbatas setelah kode di atas untuk mengambil nilai sensor suhu dan mencetaknya ke konsol:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Pemanggilan `sensor.read()` mengembalikan tuple kelembapan dan suhu. Anda hanya memerlukan nilai suhu, jadi nilai kelembapan diabaikan. Nilai suhu kemudian dicetak ke konsol.

1. Tambahkan jeda singkat selama sepuluh detik di akhir `loop` karena tingkat suhu tidak perlu diperiksa terus-menerus. Jeda mengurangi konsumsi daya perangkat.

    ```python
    time.sleep(10)
    ```

1. Dari Terminal VS Code dengan lingkungan virtual yang telah diaktifkan, jalankan perintah berikut untuk menjalankan aplikasi Python Anda:

    ```sh
    python app.py
    ```

1. Dari aplikasi CounterFit, ubah nilai sensor suhu yang akan dibaca oleh aplikasi. Anda dapat melakukannya dengan salah satu dari dua cara berikut:

    * Masukkan angka di kotak *Nilai* untuk sensor suhu, lalu pilih tombol **Atur** . Angka yang Anda masukkan akan menjadi nilai yang dikembalikan oleh sensor.

    * Centang kotak *Acak* dan masukkan nilai *Min* dan *Maks* lalu pilih tombol **Atur** . Setiap kali sensor membaca nilai, sensor akan membaca angka acak di antara *Min* dan *Maks*.

    Anda akan melihat nilai yang diatur muncul di konsol. Ubah pengaturan *Nilai* atau *Acak* untuk melihat perubahan nilai.

    ```output
    (.venv) ➜  temperature-sensor python app.py
    Temperature 28.25°C
    Temperature 30.71°C
    Temperature 25.17°C
    ```

> 💁 Anda dapat menemukan kode ini di folder [code-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/virtual-device) .

😀 Program sensor suhu Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->