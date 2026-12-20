# Ukur suhu - Perkakasan IoT Maya

Dalam bahagian pelajaran ini, anda akan menambahkan penderia suhu pada peranti IoT maya anda.

## Perkakasan Maya

Peranti IoT maya akan menggunakan penderia Kelembapan dan Suhu Digital Grove yang disimulasikan. Ini menjadikan makmal ini sama seperti menggunakan Raspberry Pi dengan penderia Grove DHT11 fizikal.

Penderia ini menggabungkan **penderia suhu** dengan **penderia kelembapan**, tetapi dalam makmal ini anda hanya berminat dengan komponen penderia suhu. Dalam peranti IoT fizikal, penderia suhu ialah [termistor](https://wikipedia.org/wiki/Thermistor) yang mengukur suhu dengan mengesan perubahan rintangan apabila suhu berubah. Penderia suhu biasanya merupakan penderia digital yang menukar rintangan yang diukur secara dalaman kepada suhu dalam darjah Celsius (atau Kelvin, atau Fahrenheit).

### Tambahkan penderia pada CounterFit

Untuk menggunakan penderia kelembapan dan suhu maya, anda perlu menambahkan kedua-dua penderia pada aplikasi CounterFit

#### Tugasan - tambahkan penderia pada CounterFit

Tambahkan penderia kelembapan dan suhu pada aplikasi CounterFit.

1. Cipta aplikasi Python baharu pada komputer anda dalam folder bernama `temperature-sensor` dengan satu fail bernama `app.py` serta persekitaran maya Python, kemudian tambahkan pakej pip CounterFit.

    > ⚠️ Anda boleh merujuk kepada [arahan untuk mencipta dan menyediakan projek Python CounterFit dalam pelajaran 1 jika perlu](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Pasang pakej Pip tambahan untuk memasang shim CounterFit bagi penderia DHT11. Pastikan anda memasangnya daripada terminal dengan persekitaran maya diaktifkan.

    ```sh
    pip install counterfit-shims-seeed-python-dht
    ```

1. Pastikan aplikasi web CounterFit sedang berjalan

1. Cipta penderia kelembapan:

    1. Dalam kotak *Cipta penderia* dalam anak tetingkap *Penderia* lungsurkan kotak *Jenis penderia* dan pilih *Kelembapan*.

    1. Biarkan *Unit* ditetapkan kepada *Peratusan*

    1. Pastikan *Pin* ditetapkan kepada *5*

    1. Pilih butang **Tambah** untuk mencipta penderia kelembapan pada Pin 5

    ![Tetapan penderia kelembapan](../../../../../translated_images/ms/counterfit-create-humidity-sensor.2750e27b6f30e09c.webp)

    Penderia kelembapan akan dicipta dan muncul dalam senarai penderia.

    ![Penderia kelembapan yang dicipta](../../../../../translated_images/ms/counterfit-humidity-sensor.7b12f7f339e430cb.webp)

1. Cipta penderia suhu:

    1. Dalam kotak *Cipta penderia* dalam anak tetingkap *Penderia* lungsurkan kotak *Jenis penderia* dan pilih *Suhu*.

    1. Biarkan *Unit* ditetapkan kepada *Celsius*

    1. Pastikan *Pin* ditetapkan kepada *6*

    1. Pilih butang **Tambah** untuk mencipta penderia suhu pada Pin 6

    ![Tetapan penderia suhu](../../../../../translated_images/ms/counterfit-create-temperature-sensor.199350ed34f7343d.webp)

    Penderia suhu akan dicipta dan muncul dalam senarai penderia.

    ![Penderia suhu yang dicipta](../../../../../translated_images/ms/counterfit-temperature-sensor.f0560236c96a9016.webp)

## Programkan aplikasi penderia suhu

Aplikasi penderia suhu kini boleh diprogramkan menggunakan penderia CounterFit.

### Tugasan - programkan aplikasi penderia suhu

Programkan aplikasi penderia suhu.

1. Pastikan aplikasi `temperature-sensor` dibuka dalam VS Code

1. Buka fail `app.py` fail

1. Tambahkan kod berikut di bahagian atas `app.py` untuk menyambungkan aplikasi kepada CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Tambahkan kod berikut pada `app.py` fail untuk mengimport pustaka yang diperlukan:

    ```python
    import time
    from counterfit_shims_seeed_python_dht import DHT
    ```

    Pernyataan `from seeed_dht import DHT` mengimport kelas penderia `DHT` untuk berinteraksi dengan penderia suhu Grove maya menggunakan shim daripada `counterfit_shims_seeed_python_dht` modul.

1. Tambahkan kod berikut selepas kod di atas untuk mencipta tika kelas yang menguruskan penderia kelembapan dan suhu maya:

    ```python
    sensor = DHT("11", 5)
    ```

    Ini mengisytiharkan tika kelas `DHT` yang menguruskan penderia maya **D**igital **H**umidity dan **T**emperature. Parameter pertama memberitahu kod bahawa penderia yang digunakan ialah penderia maya *DHT11* . Parameter kedua memberitahu kod bahawa penderia disambungkan ke port `5`.

    > 💁 CounterFit simulates this combined humidity and temperature sensor by connecting to 2 sensors, a humidity sensor on the pin given when the `DHT` class is created, and a temperature sensor that runs on the next pin. If the humidity sensor is on pin 5, the shim expects the temperatures sensor to be on pin 6.

1. Tambahkan gelung tanpa henti selepas kod di atas untuk membaca nilai penderia suhu dan mencetaknya ke konsol:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Panggilan kepada `sensor.read()` mengembalikan tupel kelembapan dan suhu. Anda hanya memerlukan nilai suhu, jadi nilai kelembapan diabaikan. Nilai suhu kemudian dicetak ke konsol.

1. Tambahkan jeda singkat selama sepuluh saat pada penghujung `loop` kerana paras suhu tidak perlu diperiksa secara berterusan. Jeda mengurangkan penggunaan kuasa peranti.

    ```python
    time.sleep(10)
    ```

1. Daripada Terminal VS Code dengan persekitaran maya yang diaktifkan, jalankan arahan berikut untuk menjalankan aplikasi Python anda:

    ```sh
    python app.py
    ```

1. Daripada aplikasi CounterFit, ubah nilai penderia suhu yang akan dibaca oleh aplikasi. Anda boleh melakukannya dengan salah satu daripada dua cara berikut:

    * Masukkan nombor dalam kotak *Nilai* bagi penderia suhu, kemudian pilih butang **Tetapkan** . Nombor yang anda masukkan akan menjadi nilai yang dikembalikan oleh penderia.

    * Tandakan kotak pilihan *Rawak* , dan masukkan nilai *Min* dan *Maks* , kemudian pilih butang **Tetapkan** . Setiap kali penderia membaca nilai, penderia akan membaca nombor rawak antara *Min* dan *Maks*.

    Anda sepatutnya melihat nilai yang anda tetapkan muncul dalam konsol. Ubah tetapan *Nilai* atau *Rawak* untuk melihat nilai berubah.

    ```output
    (.venv) ➜  temperature-sensor python app.py
    Temperature 28.25°C
    Temperature 30.71°C
    Temperature 25.17°C
    ```

> 💁 Anda boleh menemui kod ini dalam folder [code-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/virtual-device) .

😀 Program penderia suhu anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->