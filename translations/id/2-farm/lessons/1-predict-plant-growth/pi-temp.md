# Ukur suhu - Raspberry Pi

Pada bagian pelajaran ini, Anda akan menambahkan sensor suhu ke Raspberry Pi.

## Perangkat keras

Sensor yang akan Anda gunakan adalah [sensor kelembapan dan suhu DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), yang menggabungkan 2 sensor dalam satu paket. Sensor ini cukup populer, dengan sejumlah sensor yang tersedia secara komersial menggabungkan pengukuran suhu, kelembapan, dan terkadang tekanan atmosfer. Komponen sensor suhunya adalah termistor koefisien suhu negatif (NTC) , yaitu termistor yang resistansinya menurun seiring meningkatnya suhu.

Ini adalah sensor digital, sehingga memiliki ADC internal untuk menghasilkan sinyal digital berisi data suhu dan kelembapan yang dapat dibaca oleh mikrokontroler.

### Hubungkan sensor suhu

Sensor suhu Grove dapat dihubungkan ke Raspberry Pi.

#### Tugas

Hubungkan sensor suhu

![Sensor suhu Grove](../../../../../translated_images/id/grove-dht11.07f8eafceee17004.webp)

1. Sambungkan salah satu ujung kabel Grove ke soket pada sensor kelembapan dan suhu. Kabel hanya dapat dipasang dengan satu arah.

1. Saat Raspberry Pi dalam keadaan mati, sambungkan ujung kabel Grove lainnya ke soket digital bertanda **D5** pada Grove Base hat yang terpasang ke Pi. Soket ini adalah soket kedua dari kiri, pada baris soket di sebelah pin GPIO.

![Sensor suhu Grove yang terhubung ke soket A0](../../../../../translated_images/id/pi-temperature-sensor.3ff82fff672c8e56.webp)

## Program sensor suhu

Perangkat kini dapat diprogram untuk menggunakan sensor suhu yang terpasang.

### Tugas

Program perangkat.

1. Nyalakan Pi dan tunggu hingga proses boot selesai

1. Jalankan VS Code, langsung di Pi atau dengan menghubungkannya melalui ekstensi Remote SSH.

    > ⚠️ Anda dapat merujuk ke [petunjuk untuk menyiapkan dan menjalankan VS Code pada pelajaran 1 jika diperlukan](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Dari terminal, buat folder baru di `pi` direktori beranda pengguna dengan nama `temperature-sensor`. Buat file di folder ini dengan nama `app.py`:

    ```sh
    mkdir temperature-sensor
    cd temperature-sensor
    touch app.py
    ```

1. Buka folder ini di VS Code

1. Untuk menggunakan sensor suhu dan kelembapan, paket Pip tambahan perlu dipasang. Dari Terminal di VS Code, jalankan perintah berikut untuk memasang paket Pip ini di Pi:

    ```sh
    pip3 install seeed-python-dht
    ```

1. Tambahkan kode berikut ke file `app.py` untuk mengimpor pustaka yang diperlukan:

    ```python
    import time
    from seeed_dht import DHT
    ```

    Pernyataan `from seeed_dht import DHT` mengimpor kelas sensor `DHT` untuk berinteraksi dengan sensor suhu Grove dari modul `seeed_dht` .

1. Tambahkan kode berikut setelah kode di atas untuk membuat instans kelas yang mengelola sensor suhu:

    ```python
    sensor = DHT("11", 5)
    ```

    Kode ini mendeklarasikan instans dari kelas `DHT` yang mengelola sensor **D**igital **H**umiditas dan **T**emperatur. Parameter pertama memberi tahu kode bahwa sensor yang digunakan adalah sensor *DHT11* - pustaka yang Anda gunakan mendukung varian sensor ini yang lain. Parameter kedua memberi tahu kode bahwa sensor terhubung ke port digital `D5` pada Grove Base hat.

    > ✅ Remember, all the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Tambahkan loop tanpa akhir setelah kode di atas untuk membaca nilai sensor suhu dan mencetaknya ke konsol:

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

1. Dari Terminal VS Code, jalankan perintah berikut untuk menjalankan aplikasi Python Anda:

    ```sh
    python3 app.py
    ```

    Anda akan melihat nilai suhu ditampilkan di konsol. Gunakan sesuatu untuk menghangatkan sensor, misalnya menekannya dengan ibu jari atau menggunakan kipas, untuk melihat perubahan nilainya:

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py 
    Temperature 26°C
    Temperature 26°C
    Temperature 28°C
    Temperature 30°C
    Temperature 32°C
    ```

> 💁 Anda dapat menemukan kode ini di folder [code-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/pi) .

😀 Program sensor suhu Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->