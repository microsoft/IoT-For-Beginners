# Mengesan objek berhampiran - Raspberry Pi

Dalam bahagian pelajaran ini, anda akan menambahkan sensor jarak pada Raspberry Pi anda dan membaca jarak daripadanya.

## Perkakasan

Raspberry Pi memerlukan sensor jarak.

Sensor yang akan anda gunakan ialah [sensor jarak Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Sensor ini menggunakan modul pengukuran jarak laser untuk mengesan jarak. Sensor ini mempunyai julat 10 mm hingga 2000 mm (1 cm - 2 m), dan akan melaporkan nilai dalam julat itu dengan agak tepat, dengan jarak melebihi 1000 mm dilaporkan sebagai 8109 mm.

Pengukur jarak laser terletak di bahagian belakang sensor, pada sisi yang bertentangan dengan soket Grove.

Ini ialah sensor I<sup>2</sup>C.

### Sambungkan sensor time of flight

Sensor time of flight Grove boleh disambungkan kepada Raspberry Pi.

#### Tugasan - sambungkan sensor time of flight

Sambungkan sensor time of flight.

![Sensor time of flight Grove](../../../../../translated_images/ms/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Masukkan satu hujung kabel Grove ke dalam soket pada sensor time of flight. Kabel itu hanya boleh dimasukkan dengan satu orientasi.

1. Dengan Raspberry Pi dimatikan, sambungkan hujung kabel Grove yang satu lagi kepada salah satu soket I<sup>2</sup>C yang bertanda **I<sup>2</sup>C** pada topi Grove Base yang dipasang pada Pi. Soket ini terletak pada baris bawah, di hujung yang bertentangan dengan pin GPI dan bersebelahan dengan slot kabel kamera.

![Sensor time of flight Grove yang disambungkan kepada soket I kuasa dua C](../../../../../translated_images/ms/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## Programkan sensor time of flight

Raspberry Pi kini boleh diprogramkan untuk menggunakan sensor time of flight yang disambungkan.

### Tugasan - programkan sensor time of flight

Programkan peranti itu.

1. Hidupkan Pi dan tunggu sehingga ia selesai but.

1. Buka `fruit-quality-detector` kod dalam VS Code, sama ada terus pada Pi atau dengan menyambung melalui sambungan Remote SSH.

1. Pasang pakej Pip rpi-vl53l0x, iaitu pakej Python yang berinteraksi dengan sensor jarak time-of-flight VL53L0X. Pasangnya menggunakan arahan pip ini

    ```sh
    pip install rpi-vl53l0x
    ```

1. Cipta fail baharu dalam projek ini yang bernama `distance-sensor.py`.

    > 💁 Cara mudah untuk mensimulasikan berbilang peranti IoT adalah dengan menggunakan fail Python yang berbeza untuk setiap peranti, kemudian jalankannya pada masa yang sama.

1. Tambahkan kod berikut pada fail ini:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Ini mengimport pustaka bas I<sup>2</sup>C dan pustaka sensor untuk perkakasan sensor teras yang terbina dalam sensor time of flight Grove.

1. Di bawah ini, tambahkan kod berikut untuk mengakses sensor:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    Kod ini mengisytiharkan sensor jarak menggunakan bas I<sup>2</sup>C Grove, kemudian memulakan sensor itu.

1. Akhir sekali, tambahkan gelung tanpa henti untuk membaca jarak:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Kod ini menunggu sehingga nilai sedia untuk dibaca daripada sensor, kemudian mencetaknya pada konsol.

1. Jalankan kod ini.

    > 💁 Jangan lupa bahawa nama fail ini ialah `distance-sensor.py`! Pastikan anda menjalankannya menggunakan Python, bukan `app.py`.

1. Anda akan melihat ukuran jarak muncul pada konsol. Letakkan objek berhampiran sensor dan anda akan melihat ukuran jarak itu:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Pengukur jarak terletak di bahagian belakang sensor, jadi pastikan anda menggunakan sisi yang betul semasa mengukur jarak.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/ms/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Anda boleh menemukan kod ini dalam folder [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) .

😀 Program sensor jarak anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->