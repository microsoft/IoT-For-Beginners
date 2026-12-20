# Kesan kedekatan - Perkakasan IoT Maya

Dalam bahagian pelajaran ini, anda akan menambahkan penderia kedekatan pada peranti IoT maya anda dan membaca jarak daripadanya.

## Perkakasan

Peranti IoT maya akan menggunakan penderia jarak simulasi.

Dalam peranti IoT fizikal, anda akan menggunakan penderia dengan modul pengukuran jarak laser untuk mengesan jarak.

### Tambahkan penderia jarak pada CounterFit

Untuk menggunakan penderia jarak maya, anda perlu menambahkannya pada aplikasi CounterFit

#### Tugas - tambahkan penderia jarak pada CounterFit

Tambahkan penderia jarak pada aplikasi CounterFit.

1. Buka `fruit-quality-detector` kod dalam VS Code, dan pastikan persekitaran maya diaktifkan.

1. Pasang pakej Pip tambahan untuk memasang shim CounterFit yang boleh berkomunikasi dengan penderia jarak dengan mensimulasikan [pakej Pip rpi-vl53l0x](https://pypi.org/project/rpi-vl53l0x/), iaitu pakej Python yang berinteraksi dengan [penderia jarak time-of-flight VL53L0X](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/). Pastikan anda memasangnya daripada terminal yang persekitaran mayanya diaktifkan.

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. Pastikan aplikasi web CounterFit sedang berjalan

1. Cipta penderia jarak:

    1. Dalam kotak *Cipta penderia* dalam anak tetingkap *Penderia* , buka menu lungsur *Jenis penderia* dan pilih *Jarak*.

    1. Biarkan *Unit* sebagai `Millimeter`

    1. Penderia ini ialah penderia I<sup>2</sup>C, jadi tetapkan alamat kepada `0x29`. Jika anda menggunakan penderia VL53L0X fizikal, alamat ini akan ditetapkan secara kekal.

    1. Pilih butang **Tambah** untuk mencipta penderia jarak

    ![Tetapan penderia jarak](../../../../../translated_images/ms/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    Penderia jarak akan dicipta dan dipaparkan dalam senarai penderia.

    ![Penderia jarak yang dicipta](../../../../../translated_images/ms/counterfit-distance-sensor.079eefeeea0b68af.webp)

## Programkan penderia jarak

Peranti IoT maya kini boleh diprogramkan untuk menggunakan penderia jarak simulasi.

### Tugas - programkan penderia time-of-flight

1. Cipta fail baharu dalam `fruit-quality-detector` projek bernama `distance-sensor.py`.

    > 💁 Cara mudah untuk mensimulasikan berbilang peranti IoT adalah dengan membuat setiap satunya dalam fail Python yang berbeza, kemudian jalankannya pada masa yang sama.

1. Mulakan sambungan ke CounterFit dengan kod berikut:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Tambahkan kod berikut di bawah kod ini:

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Ini mengimport shim pustaka penderia untuk penderia time-of-flight VL53L0X.

1. Di bawahnya, tambahkan kod berikut untuk mengakses penderia:

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    Kod ini mengisytiharkan penderia jarak, kemudian memulakan penderia itu.

1. Akhir sekali, tambahkan gelung tanpa henti untuk membaca jarak:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Kod ini menunggu sehingga nilai sedia dibaca daripada penderia, kemudian mencetaknya ke konsol.

1. Jalankan kod ini.

    > 💁 Jangan lupa, nama fail ini ialah `distance-sensor.py`! Pastikan anda menjalankannya melalui Python, bukan `app.py`.

1. Anda akan melihat ukuran jarak dipaparkan dalam konsol. Tukar nilai dalam CounterFit untuk melihat perubahan pada nilai ini, atau gunakan nilai rawak.

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> 💁 Anda boleh menemui kod ini dalam folder [code-proximity/virtual-iot-device](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) .

😀 Program penderia kedekatan anda berjaya!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->