# Membuat lampu malam - Perangkat Keras IoT Virtual

Pada bagian pelajaran ini, Anda akan menambahkan sensor cahaya ke perangkat IoT virtual Anda.

## Perangkat Keras Virtual

Lampu malam memerlukan satu sensor, yang dibuat di aplikasi CounterFit.

Sensornya adalah **sensor cahaya**. Pada perangkat IoT fisik, sensor ini berupa [fotodioda](https://wikipedia.org/wiki/Photodiode) yang mengubah cahaya menjadi sinyal listrik. Sensor cahaya adalah sensor analog yang mengirimkan nilai bilangan bulat yang menunjukkan jumlah cahaya relatif, yang tidak dipetakan ke satuan pengukuran standar seperti [lux](https://wikipedia.org/wiki/Lux).

### Menambahkan sensor ke CounterFit

Untuk menggunakan sensor cahaya virtual, Anda harus menambahkannya ke aplikasi CounterFit

#### Tugas - menambahkan sensor ke CounterFit

Tambahkan sensor cahaya ke aplikasi CounterFit.

1. Pastikan aplikasi web CounterFit masih berjalan dari bagian tugas sebelumnya. Jika tidak, jalankan.

1. Buat sensor cahaya:

    1. Di kotak *Buat sensor* pada panel *Sensor* , buka menu tarik-turun kotak *Jenis sensor* dan pilih *Cahaya*.

    1. Biarkan *Satuan* diatur ke *NoUnits*

    1. Pastikan *Pin* diatur ke *0*

    1. Pilih tombol **Tambah** untuk membuat sensor cahaya pada Pin 0

    ![Pengaturan sensor cahaya](../../../../../translated_images/id/counterfit-create-light-sensor.9f36a5e0d4458d8d.webp)

    Sensor cahaya akan dibuat dan muncul dalam daftar sensor.

    ![Sensor cahaya yang dibuat](../../../../../translated_images/id/counterfit-light-sensor.5d0f5584df56b90f.webp)

## Memprogram sensor cahaya

Perangkat kini dapat diprogram untuk menggunakan sensor cahaya bawaan.

### Tugas - memprogram sensor cahaya

Program perangkat.

1. Buka proyek lampu malam di VS Code yang Anda buat di bagian tugas sebelumnya. Jika perlu, hentikan dan buat ulang terminal untuk memastikan terminal berjalan menggunakan lingkungan virtual.

1. Buka berkas `app.py` file

1. Tambahkan kode berikut di bagian atas berkas `app.py` file bersama pernyataan `import` lainnya untuk mengimpor beberapa pustaka yang diperlukan:

    ```python
    import time
    from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Pernyataan `import time` mengimpor modul Python `time` yang akan digunakan nanti dalam tugas ini.

    The `from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the CounterFit Grove shim Python libraries. This library has code to interact with a light sensor created in the CounterFit app.

1. Tambahkan kode berikut di bagian bawah berkas untuk membuat instans kelas yang mengelola sensor cahaya:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Baris `light_sensor = GroveLightSensor(0)` membuat instans kelas `GroveLightSensor` yang terhubung ke pin **0** - pin CounterFit Grove tempat sensor cahaya terhubung.

1. Tambahkan perulangan tanpa batas setelah kode di atas untuk membaca nilai sensor cahaya dan mencetaknya ke konsol:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Kode ini akan membaca tingkat cahaya saat ini menggunakan properti `light` dari kelas `GroveLightSensor` . Properti ini membaca nilai analog dari pin. Nilai ini kemudian dicetak ke konsol.

1. Tambahkan jeda singkat selama satu detik di akhir perulangan `while` karena tingkat cahaya tidak perlu diperiksa terus-menerus. Jeda mengurangi konsumsi daya perangkat.

    ```python
    time.sleep(1)
    ```

1. Dari Terminal VS Code, jalankan perintah berikut untuk menjalankan aplikasi Python Anda:

    ```sh
    python3 app.py
    ```

    Nilai cahaya akan ditampilkan di konsol. Awalnya, nilai ini akan bernilai 0.

1. Dari aplikasi CounterFit, ubah nilai sensor cahaya yang akan dibaca oleh aplikasi. Anda dapat melakukannya dengan salah satu dari dua cara berikut:

    * Masukkan angka di kotak *Nilai* untuk sensor cahaya, lalu pilih tombol **Tetapkan** . Angka yang Anda masukkan akan menjadi nilai yang dikembalikan oleh sensor.

    * Centang kotak *Acak* dan masukkan nilai *Min* dan *Maks* , lalu pilih tombol **Tetapkan** . Setiap kali sensor membaca nilai, sensor akan membaca angka acak antara *Min* dan *Maks.*.

    Nilai yang Anda tetapkan akan ditampilkan di konsol. Ubah pengaturan *Nilai* atau *Acak* agar nilainya berubah.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

> 💁 Anda dapat menemukan kode ini di folder [code-sensor/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/virtual-device) .

😀 Program lampu malam Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->