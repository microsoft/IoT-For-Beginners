# Membuat lampu malam - Raspberry Pi

Pada bagian pelajaran ini, Anda akan menambahkan sensor cahaya ke Raspberry Pi.

## Perangkat keras

Sensor untuk pelajaran ini adalah **sensor cahaya** yang menggunakan [fotodioda](https://wikipedia.org/wiki/Photodiode) untuk mengubah cahaya menjadi sinyal listrik. Ini adalah sensor analog yang mengirimkan nilai bilangan bulat dari 0 hingga 1.000 untuk menunjukkan jumlah cahaya relatif, yang tidak sesuai dengan satuan pengukuran standar seperti [lux](https://wikipedia.org/wiki/Lux).

Sensor cahaya ini adalah sensor Grove eksternal dan perlu dihubungkan ke Grove Base hat pada Raspberry Pi.

### Hubungkan sensor cahaya

Sensor cahaya Grove yang digunakan untuk mendeteksi tingkat cahaya perlu dihubungkan ke Raspberry Pi.

#### Tugas - hubungkan sensor cahaya

Hubungkan sensor cahaya

![Sensor cahaya Grove](../../../../../translated_images/id/grove-light-sensor.b8127b7c434e632d.webp)

1. Masukkan salah satu ujung kabel Grove ke soket pada modul sensor cahaya. Kabel hanya bisa dimasukkan dengan satu arah.

1. Saat Raspberry Pi dimatikan, hubungkan ujung kabel Grove yang lain ke soket analog bertanda **A0** pada Grove Base hat yang terpasang di Pi. Soket ini adalah soket kedua dari kanan, pada barisan soket di samping pin GPIO.

![Sensor cahaya Grove yang terhubung ke soket A0](../../../../../translated_images/id/pi-light-sensor.66cc1e31fa48cd7d.webp)

## Memprogram sensor cahaya

Perangkat kini dapat diprogram menggunakan sensor cahaya Grove.

### Tugas - program sensor cahaya

Program perangkat.

1. Nyalakan Pi dan tunggu hingga proses boot selesai

1. Buka proyek lampu malam di VS Code yang Anda buat pada bagian sebelumnya dari tugas ini, baik yang dijalankan langsung di Pi maupun yang dihubungkan menggunakan ekstensi Remote SSH.

1. Buka `app.py` berkas tersebut dan hapus semua kode di dalamnya

1. Tambahkan kode berikut ke dalam `app.py` berkas untuk mengimpor beberapa pustaka yang diperlukan:

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Pernyataan `import time` mengimpor `time` modul yang akan digunakan nanti dalam tugas ini.

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. Tambahkan kode berikut setelah kode di atas untuk membuat instans kelas yang mengelola sensor cahaya:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Baris `light_sensor = GroveLightSensor(0)` membuat instans `GroveLightSensor` kelas yang terhubung ke pin **A0** - pin Grove analog yang terhubung ke sensor cahaya.

1. Tambahkan loop tanpa henti setelah kode di atas untuk membaca nilai sensor cahaya dan mencetaknya ke konsol:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Kode ini akan membaca tingkat cahaya saat ini pada skala 0–1.023 menggunakan properti `light` dari kelas `GroveLightSensor` . Properti ini membaca nilai analog dari pin. Nilai tersebut kemudian dicetak ke konsol.

1. Tambahkan jeda singkat selama satu detik di akhir `loop` karena tingkat cahaya tidak perlu diperiksa terus-menerus. Jeda mengurangi konsumsi daya perangkat.

    ```python
    time.sleep(1)
    ```

1. Dari Terminal VS Code, jalankan perintah berikut untuk menjalankan aplikasi Python Anda:

    ```sh
    python3 app.py
    ```

    Nilai cahaya akan ditampilkan di konsol. Tutupi dan buka kembali sensor cahaya, dan nilainya akan berubah:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 Kode ini dapat ditemukan di folder [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) tersebut.

😀 Penambahan sensor ke program lampu malam Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->