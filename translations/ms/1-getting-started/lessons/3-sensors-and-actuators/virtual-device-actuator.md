# Bina lampu malam - Perkakasan IoT Maya

Dalam bahagian pelajaran ini, anda akan menambahkan LED pada peranti IoT maya anda dan menggunakannya untuk mencipta lampu malam.

## Perkakasan Maya

Lampu malam memerlukan satu aktuator yang dicipta dalam aplikasi CounterFit.

Aktuator itu ialah **LED**. Dalam peranti IoT fizikal, ia ialah [diod pemancar cahaya](https://wikipedia.org/wiki/Light-emitting_diode) yang memancarkan cahaya apabila arus mengalir melaluinya. Ini ialah aktuator digital yang mempunyai 2 keadaan, hidup dan mati. Menghantar nilai 1 akan menghidupkan LED, manakala 0 akan mematikannya.

Logik lampu malam dalam pseudokod ialah:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Tambahkan aktuator pada CounterFit

Untuk menggunakan LED maya, anda perlu menambahkannya pada aplikasi CounterFit

#### Tugas - tambahkan aktuator pada CounterFit

Tambahkan LED pada aplikasi CounterFit.

1. Pastikan aplikasi web CounterFit masih berjalan daripada bahagian tugasan sebelumnya. Jika tidak, mulakannya dan tambahkan semula penderia cahaya.

1. Cipta LED:

    1. Dalam kotak *Cipta aktuator* di anak tetingkap *Aktuator* , buka senarai juntai bawah *Jenis aktuator* dan pilih *LED*.

    1. Tetapkan *Pin* kepada *5*

    1. Pilih butang **Tambah** untuk mencipta LED pada Pin 5

    ![Tetapan LED](../../../../../translated_images/ms/counterfit-create-led.ba9db1c9b8c622a6.webp)

    LED akan dicipta dan dipaparkan dalam senarai aktuator.

    ![LED yang dicipta](../../../../../translated_images/ms/counterfit-led.c0ab02de6d256ad8.webp)

    Setelah LED dicipta, anda boleh menukar warnanya menggunakan *pemilih* warna. Pilih butang **Tetapkan** untuk menukar warna selepas anda memilihnya.

### Programkan lampu malam

Lampu malam kini boleh diprogramkan menggunakan penderia cahaya dan LED CounterFit.

#### Tugas - programkan lampu malam

Programkan lampu malam.

1. Buka projek lampu malam dalam VS Code yang anda cipta dalam bahagian tugasan sebelumnya. Jika perlu, hentikan dan cipta semula terminal untuk memastikan ia berjalan menggunakan persekitaran maya.

1. Buka `app.py` fail

1. Tambahkan kod berikut pada `app.py` fail untuk mengimport pustaka yang diperlukan. Kod ini perlu ditambahkan di bahagian atas, di bawah `import` baris yang lain.

    ```python
    from counterfit_shims_grove.grove_led import GroveLed
    ```

    Pernyataan `from counterfit_shims_grove.grove_led import GroveLed` mengimport `GroveLed` daripada pustaka Python shim CounterFit Grove. Pustaka ini mengandungi kod untuk berinteraksi dengan LED yang dicipta dalam aplikasi CounterFit.

1. Tambahkan kod berikut selepas pengisytiharan `light_sensor` untuk mencipta tika kelas yang menguruskan LED:

    ```python
    led = GroveLed(5)
    ```

    Baris `led = GroveLed(5)` mencipta tika kelas `GroveLed` yang menyambung kepada pin **5** - pin CounterFit Grove yang disambungkan kepada LED.

1. Tambahkan pemeriksaan dalam gelung `while` , dan sebelum `time.sleep` untuk memeriksa tahap cahaya dan menghidupkan atau mematikan LED:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Kod ini memeriksa nilai `light` . Jika nilainya kurang daripada 300, kod ini memanggil kaedah `on` bagi kelas `GroveLed` yang menghantar nilai digital 1 kepada LED lalu menghidupkannya. Jika nilai cahaya lebih besar daripada atau sama dengan 300, kod ini memanggil kaedah `off` yang menghantar nilai digital 0 kepada LED lalu mematikannya.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

1. Daripada Terminal VS Code, jalankan arahan berikut untuk menjalankan aplikasi Python anda:

    ```sh
    python3 app.py
    ```

    Nilai cahaya akan dipaparkan pada konsol.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

1. Ubah tetapan *Nilai* atau *Rawak* untuk mengubah tahap cahaya supaya berada di atas dan di bawah 300. LED akan dihidupkan dan dimatikan.

![LED dalam aplikasi CounterFit yang dihidupkan dan dimatikan apabila tahap cahaya berubah](../../../../../images/virtual-device-running-assignment-1-1.gif)

> 💁 Anda boleh menemui kod ini dalam folder [code-actuator/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/virtual-device) .

😀 Program lampu malam anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->