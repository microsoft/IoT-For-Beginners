# Bina lampu malam - Raspberry Pi

Dalam bahagian pelajaran ini, anda akan menambahkan penderia cahaya pada Raspberry Pi anda.

## Perkakasan

Penderia untuk pelajaran ini ialah **penderia cahaya** yang menggunakan [fotodiod](https://wikipedia.org/wiki/Photodiode) untuk menukarkan cahaya kepada isyarat elektrik. Ini ialah penderia analog yang menghantar nilai integer dari 0 hingga 1,000 untuk menunjukkan jumlah cahaya relatif yang tidak sepadan dengan mana-mana unit ukuran piawai seperti [lux](https://wikipedia.org/wiki/Lux).

Penderia cahaya ini ialah penderia Grove luaran dan perlu disambungkan kepada Grove Base hat pada Raspberry Pi.

### Sambungkan penderia cahaya

Penderia cahaya Grove yang digunakan untuk mengesan aras cahaya perlu disambungkan kepada Raspberry Pi.

#### Tugasan - sambungkan penderia cahaya

Sambungkan penderia cahaya

![Penderia cahaya Grove](../../../../../translated_images/ms/grove-light-sensor.b8127b7c434e632d.webp)

1. Masukkan satu hujung kabel Grove ke dalam soket pada modul penderia cahaya. Kabel ini hanya boleh dimasukkan dalam satu arah.

1. Dengan Raspberry Pi dimatikan, sambungkan hujung kabel Grove yang satu lagi kepada soket analog bertanda **A0** pada Grove Base hat yang dipasang pada Pi. Soket ini ialah soket kedua dari kanan, pada barisan soket di sebelah pin GPIO.

![Penderia cahaya Grove disambungkan kepada soket A0](../../../../../translated_images/ms/pi-light-sensor.66cc1e31fa48cd7d.webp)

## Programkan penderia cahaya

Peranti kini boleh diprogramkan menggunakan penderia cahaya Grove.

### Tugasan - programkan penderia cahaya

Programkan peranti.

1. Hidupkan Pi dan tunggu sehingga ia but

1. Buka projek lampu malam dalam VS Code yang anda cipta dalam bahagian tugasan sebelum ini, sama ada dengan menjalankannya terus pada Pi atau menyambungkannya menggunakan sambungan Remote SSH.

1. Buka `app.py` fail dan buang semua kod daripadanya

1. Tambahkan kod berikut pada `app.py` fail untuk mengimport beberapa pustaka yang diperlukan:

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Pernyataan `import time` mengimport `time` modul yang akan digunakan kemudian dalam tugasan ini.

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. Tambahkan kod berikut selepas kod di atas untuk mencipta tika kelas yang menguruskan penderia cahaya:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Baris `light_sensor = GroveLightSensor(0)` mencipta tika kelas `GroveLightSensor` yang disambungkan kepada pin **A0** - pin Grove analog yang disambungkan kepada penderia cahaya.

1. Tambahkan gelung tanpa henti selepas kod di atas untuk membaca nilai penderia cahaya dan mencetaknya pada konsol:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Kod ini akan membaca aras cahaya semasa pada skala 0-1,023 menggunakan sifat `light` bagi kelas `GroveLightSensor` . Sifat ini membaca nilai analog daripada pin. Nilai ini kemudian dicetak pada konsol.

1. Tambahkan jeda singkat selama satu saat pada hujung `loop` kerana aras cahaya tidak perlu diperiksa secara berterusan. Jeda mengurangkan penggunaan kuasa peranti.

    ```python
    time.sleep(1)
    ```

1. Daripada Terminal VS Code, jalankan arahan berikut untuk menjalankan aplikasi Python anda:

    ```sh
    python3 app.py
    ```

    Nilai cahaya akan dipaparkan pada konsol. Tutup dan dedahkan semula penderia cahaya, dan nilainya akan berubah:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 Anda boleh menemui kod ini dalam folder [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) .

😀 Berjaya menambahkan penderia pada program lampu malam anda!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->