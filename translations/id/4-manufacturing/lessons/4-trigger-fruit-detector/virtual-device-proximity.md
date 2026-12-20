# Deteksi kedekatan - Perangkat Keras IoT Virtual

Pada bagian pelajaran ini, Anda akan menambahkan sensor kedekatan ke perangkat IoT virtual, lalu membaca jarak darinya.

## Perangkat keras

Perangkat IoT virtual akan menggunakan sensor jarak simulasi.

Pada perangkat IoT fisik, Anda akan menggunakan sensor dengan modul pengukur jarak laser untuk mendeteksi jarak.

### Tambahkan sensor jarak ke CounterFit

Untuk menggunakan sensor jarak virtual, Anda perlu menambahkannya ke aplikasi CounterFit

#### Tugas - tambahkan sensor jarak ke CounterFit

Tambahkan sensor jarak ke aplikasi CounterFit.

1. Buka `fruit-quality-detector` kode di VS Code, dan pastikan lingkungan virtual telah diaktifkan.

1. Instal paket Pip tambahan untuk memasang shim CounterFit yang dapat berkomunikasi dengan sensor jarak dengan menyimulasikan [paket Pip rpi-vl53l0x](https://pypi.org/project/rpi-vl53l0x/), sebuah paket Python yang berinteraksi dengan [sensor jarak time-of-flight VL53L0X](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/). Pastikan Anda menginstalnya dari terminal dengan lingkungan virtual yang telah diaktifkan.

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. Pastikan aplikasi web CounterFit sedang berjalan

1. Buat sensor jarak:

    1. Di kotak *Buat sensor* pada panel *Sensor* buka menu tarik-turun kotak *Jenis sensor* dan pilih *Jarak*.

    1. Biarkan *Satuan* tetap `Millimeter`

    1. Sensor ini adalah sensor I<sup>2</sup>C, jadi atur alamatnya ke `0x29`. Jika Anda menggunakan sensor VL53L0X fisik, alamat ini akan ditetapkan secara permanen.

    1. Pilih tombol **Tambahkan** untuk membuat sensor jarak

    ![Pengaturan sensor jarak](../../../../../translated_images/id/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    Sensor jarak akan dibuat dan muncul dalam daftar sensor.

    ![Sensor jarak yang telah dibuat](../../../../../translated_images/id/counterfit-distance-sensor.079eefeeea0b68af.webp)

## Program sensor jarak

Perangkat IoT virtual kini dapat diprogram untuk menggunakan sensor jarak simulasi.

### Tugas - program sensor time-of-flight

1. Buat file baru di `fruit-quality-detector` proyek bernama `distance-sensor.py`.

    > 💁 Cara mudah untuk menyimulasikan beberapa perangkat IoT adalah dengan membuat masing-masing perangkat di file Python yang berbeda, lalu menjalankannya secara bersamaan.

1. Mulai koneksi ke CounterFit dengan kode berikut:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Tambahkan kode berikut di bawahnya:

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Ini mengimpor shim pustaka sensor untuk sensor time-of-flight VL53L0X.

1. Di bawahnya, tambahkan kode berikut untuk mengakses sensor:

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    Kode ini mendeklarasikan sensor jarak, lalu memulai sensor.

1. Terakhir, tambahkan loop tak terbatas untuk membaca jarak:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Kode ini menunggu hingga nilai siap dibaca dari sensor, lalu mencetaknya ke konsol.

1. Jalankan kode ini.

    > 💁 Jangan lupa, nama file ini adalah `distance-sensor.py`! Pastikan untuk menjalankannya melalui Python, bukan `app.py`.

1. Anda akan melihat pengukuran jarak muncul di konsol. Ubah nilainya di CounterFit untuk melihat perubahan nilai ini, atau gunakan nilai acak.

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> 💁 Anda dapat menemukan kode ini di folder [code-proximity/virtual-iot-device](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) .

😀 Program sensor kedekatan Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->