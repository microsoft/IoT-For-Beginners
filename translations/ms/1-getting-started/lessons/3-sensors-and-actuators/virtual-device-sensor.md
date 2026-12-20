# Bina lampu malam - Perkakasan IoT Maya

Dalam bahagian pelajaran ini, anda akan menambahkan sensor cahaya pada peranti IoT maya anda.

## Perkakasan Maya

Lampu malam memerlukan satu sensor yang dicipta dalam aplikasi CounterFit.

Sensor itu ialah **sensor cahaya**. Dalam peranti IoT fizikal, sensor itu ialah [fotodiod](https://wikipedia.org/wiki/Photodiode) yang menukarkan cahaya kepada isyarat elektrik. Sensor cahaya ialah sensor analog yang menghantar nilai integer yang menunjukkan jumlah cahaya relatif, yang tidak dipadankan dengan mana-mana unit ukuran piawai seperti [lux](https://wikipedia.org/wiki/Lux).

### Tambahkan sensor pada CounterFit

Untuk menggunakan sensor cahaya maya, anda perlu menambahkannya pada aplikasi CounterFit

#### Tugas - tambahkan sensor pada CounterFit

Tambahkan sensor cahaya pada aplikasi CounterFit.

1. Pastikan aplikasi web CounterFit sedang berjalan daripada bahagian tugasan sebelum ini. Jika tidak, mulakannya.

1. Cipta sensor cahaya:

    1. Dalam kotak *Cipta sensor* pada panel *Sensor* tarik turun kotak *Jenis sensor* dan pilih *Cahaya*.

    1. Biarkan *Unit* ditetapkan kepada *NoUnits*

    1. Pastikan *Pin* ditetapkan kepada *0*

    1. Pilih butang **Tambah** untuk mencipta sensor cahaya pada Pin 0

    ![Tetapan sensor cahaya](../../../../../translated_images/ms/counterfit-create-light-sensor.9f36a5e0d4458d8d.webp)

    Sensor cahaya akan dicipta dan dipaparkan dalam senarai sensor.

    ![Sensor cahaya yang dicipta](../../../../../translated_images/ms/counterfit-light-sensor.5d0f5584df56b90f.webp)

## Programkan sensor cahaya

Peranti kini boleh diprogramkan untuk menggunakan sensor cahaya terbina dalam.

### Tugas - programkan sensor cahaya

Programkan peranti.

1. Buka projek lampu malam dalam VS Code yang anda cipta dalam bahagian tugasan sebelum ini. Matikan dan cipta semula terminal untuk memastikan ia berjalan menggunakan persekitaran maya jika perlu.

1. Buka fail `app.py` fail

1. Tambahkan kod berikut pada bahagian atas `app.py` fail bersama-sama pernyataan `import` yang lain untuk mengimport beberapa pustaka yang diperlukan:

    ```python
    import time
    from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Pernyataan `import time` mengimport modul Python `time` yang akan digunakan kemudian dalam tugasan ini.

    The `from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the CounterFit Grove shim Python libraries. This library has code to interact with a light sensor created in the CounterFit app.

1. Tambahkan kod berikut pada bahagian bawah fail untuk mencipta tika kelas yang menguruskan sensor cahaya:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Baris `light_sensor = GroveLightSensor(0)` mencipta tika kelas `GroveLightSensor` yang bersambung ke pin **0** - pin CounterFit Grove yang disambungkan kepada sensor cahaya.

1. Tambahkan gelung tanpa henti selepas kod di atas untuk membaca nilai sensor cahaya secara berkala dan mencetaknya pada konsol:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Ini akan membaca aras cahaya semasa menggunakan sifat `light` daripada kelas `GroveLightSensor` . Sifat ini membaca nilai analog daripada pin. Nilai ini kemudiannya dicetak pada konsol.

1. Tambahkan jeda singkat selama satu saat pada penghujung gelung `while` kerana aras cahaya tidak perlu diperiksa secara berterusan. Jeda mengurangkan penggunaan kuasa peranti.

    ```python
    time.sleep(1)
    ```

1. Daripada Terminal VS Code, jalankan arahan berikut untuk menjalankan aplikasi Python anda:

    ```sh
    python3 app.py
    ```

    Nilai cahaya akan dipaparkan pada konsol. Pada mulanya, nilai ini ialah 0.

1. Daripada aplikasi CounterFit, ubah nilai sensor cahaya yang akan dibaca oleh aplikasi. Anda boleh melakukannya dengan salah satu daripada dua cara:

    * Masukkan nombor dalam kotak *Nilai* untuk sensor cahaya, kemudian pilih butang **Tetapkan** . Nombor yang anda masukkan akan menjadi nilai yang dikembalikan oleh sensor.

    * Tandakan kotak pilihan *Rawak* , dan masukkan nilai *Minimum* dan *Maksimum* , kemudian pilih butang **Tetapkan** . Setiap kali sensor membaca nilai, ia akan membaca nombor rawak antara *Minimum* dan *Maksimum*.

    Nilai yang anda tetapkan akan dipaparkan pada konsol. Ubah tetapan *Nilai* atau *Rawak* untuk mengubah nilai.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

> 💁 Anda boleh menemukan kod ini dalam folder [code-sensor/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/virtual-device) .

😀 Program lampu malam anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->