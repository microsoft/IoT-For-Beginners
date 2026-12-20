# Deteksi kedekatan - Raspberry Pi

Pada bagian pelajaran ini, Anda akan menambahkan sensor kedekatan ke Raspberry Pi dan membaca jarak darinya.

## Perangkat keras

Raspberry Pi memerlukan sensor kedekatan.

Sensor yang akan Anda gunakan adalah [sensor jarak Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Sensor ini menggunakan modul pengukur jarak laser untuk mendeteksi jarak. Sensor ini memiliki jangkauan 10 mm hingga 2000 mm (1 cm - 2 m), dan akan melaporkan nilai dalam rentang tersebut dengan cukup akurat, dengan jarak di atas 1000 mm dilaporkan sebagai 8109 mm.

Pengukur jarak laser berada di bagian belakang sensor, di sisi yang berlawanan dengan soket Grove.

Ini adalah sensor I<sup>2</sup>C.

### Sambungkan sensor time-of-flight

Sensor time-of-flight Grove dapat disambungkan ke Raspberry Pi.

#### Tugas - sambungkan sensor time-of-flight

Sambungkan sensor time-of-flight.

![Sensor time-of-flight Grove](../../../../../translated_images/id/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Masukkan salah satu ujung kabel Grove ke soket pada sensor time-of-flight. Kabel hanya dapat dimasukkan dengan satu arah.

1. Saat Raspberry Pi dimatikan, sambungkan ujung kabel Grove yang lain ke salah satu soket I<sup>2</sup>C yang bertanda **I<sup>2</sup>C** pada Grove Base hat yang terpasang pada Pi. Soket ini berada di baris bawah, di sisi yang berlawanan dengan pin GPI dan di sebelah slot kabel kamera.

![Sensor time-of-flight Grove yang tersambung ke soket I²C](../../../../../translated_images/id/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## Program sensor time-of-flight

Raspberry Pi kini dapat diprogram untuk menggunakan sensor time-of-flight yang terpasang.

### Tugas - program sensor time-of-flight

Program perangkat.

1. Nyalakan Pi dan tunggu hingga proses boot selesai.

1. Buka `fruit-quality-detector` kode di VS Code, baik langsung di Pi maupun dengan menyambungkan melalui ekstensi Remote SSH.

1. Instal paket Pip rpi-vl53l0x, paket Python yang berinteraksi dengan sensor jarak time-of-flight VL53L0X. Instal paket ini menggunakan perintah pip berikut

    ```sh
    pip install rpi-vl53l0x
    ```

1. Buat file baru di proyek ini dengan nama `distance-sensor.py`.

    > 💁 Cara mudah untuk menyimulasikan beberapa perangkat IoT adalah membuat file Python terpisah untuk setiap perangkat, lalu menjalankannya secara bersamaan.

1. Tambahkan kode berikut ke file ini:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Ini mengimpor pustaka bus I<sup>2</sup>C Grove dan pustaka sensor untuk perangkat keras sensor inti yang terpasang pada sensor time-of-flight Grove.

1. Di bawah ini, tambahkan kode berikut untuk mengakses sensor:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    Kode ini mendeklarasikan sensor jarak menggunakan bus I<sup>2</sup>C Grove, lalu memulai sensor.

1. Terakhir, tambahkan loop tanpa akhir untuk membaca jarak:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Kode ini menunggu hingga nilai siap dibaca dari sensor, lalu mencetaknya ke konsol.

1. Jalankan kode ini.

    > 💁 Jangan lupa, nama file ini adalah `distance-sensor.py`! Pastikan untuk menjalankannya melalui Python, bukan `app.py`.

1. Anda akan melihat pengukuran jarak muncul di konsol. Letakkan objek di dekat sensor dan Anda akan melihat pengukuran jaraknya:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Pengukur jarak berada di bagian belakang sensor, jadi pastikan Anda menggunakan sisi yang benar saat mengukur jarak.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/id/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Anda dapat menemukan kode ini di folder [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) .

😀 Program sensor kedekatan Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->