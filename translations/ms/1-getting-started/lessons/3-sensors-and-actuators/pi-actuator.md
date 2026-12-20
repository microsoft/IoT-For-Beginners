# Bina lampu malam - Raspberry Pi

Dalam bahagian pelajaran ini, anda akan menambahkan LED pada Raspberry Pi dan menggunakannya untuk mencipta lampu malam.

## Perkakasan

Lampu malam kini memerlukan penggerak.

Penggerak itu ialah **LED**, sejenis [diod pemancar cahaya](https://wikipedia.org/wiki/Light-emitting_diode) yang memancarkan cahaya apabila arus mengalir melaluinya. Ini ialah penggerak digital yang mempunyai 2 keadaan, hidup dan mati. Menghantar nilai 1 akan menghidupkan LED, manakala nilai 0 akan mematikannya. LED itu ialah penggerak Grove luaran dan perlu disambungkan kepada Grove Base Hat pada Raspberry Pi.

Logik lampu malam dalam pseudokod ialah:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Sambungkan LED

LED Grove hadir sebagai modul dengan pilihan LED, membolehkan anda memilih warna.

#### Tugasan - sambungkan LED

Sambungkan LED.

![LED Grove](../../../../../translated_images/ms/grove-led.6c853be93f473cf2.webp)

1. Pilih LED kegemaran anda dan masukkan kakinya ke dalam dua lubang pada modul LED.

    LED ialah diod pemancar cahaya, dan diod ialah peranti elektronik yang hanya boleh mengalirkan arus dalam satu arah. Ini bermakna LED perlu disambungkan dengan arah yang betul, jika tidak, ia tidak akan berfungsi.

    Salah satu kaki LED ialah pin positif, manakala yang satu lagi ialah pin negatif. LED tidak bulat sepenuhnya dan sedikit leper pada satu sisi. Bahagian yang sedikit leper itu ialah pin negatif. Apabila anda menyambungkan LED kepada modul, pastikan pin di bahagian yang membulat disambungkan kepada soket yang ditandakan **+** pada bahagian luar modul, manakala bahagian yang lebih leper disambungkan kepada soket yang lebih dekat dengan bahagian tengah modul.

1. Modul LED mempunyai tombol putar yang membolehkan anda mengawal kecerahan. Untuk memulakan, naikkan kecerahan sepenuhnya dengan memutarkannya melawan arah jam sejauh yang boleh menggunakan pemutar skru Phillips kecil.

1. Masukkan satu hujung kabel Grove ke dalam soket pada modul LED. Kabel itu hanya boleh dimasukkan dengan satu arah.

1. Dengan Raspberry Pi dimatikan, sambungkan hujung kabel Grove yang satu lagi kepada soket digital yang ditandakan **D5** pada Grove Base Hat yang dipasang pada Pi. Soket ini ialah soket kedua dari kiri, pada barisan soket bersebelahan pin GPIO.

![LED Grove disambungkan kepada soket D5](../../../../../translated_images/ms/pi-led.97f1d474981dc35d.webp)

## Programkan lampu malam

Lampu malam kini boleh diprogramkan menggunakan penderia cahaya Grove dan LED Grove.

### Tugasan - programkan lampu malam

Programkan lampu malam.

1. Hidupkan Pi dan tunggu sehingga ia dimulakan

1. Buka projek lampu malam dalam VS Code yang anda cipta dalam bahagian tugasan sebelum ini, sama ada dengan menjalankannya terus pada Pi atau menyambung menggunakan sambungan Remote SSH.

1. Tambahkan kod berikut pada `app.py` fail untuk mengimport pustaka yang diperlukan. Kod ini perlu ditambahkan di bahagian atas, di bawah baris `import` yang lain.

    ```python
    from grove.grove_led import GroveLed
    ```

    Baris `from grove.grove_led import GroveLed` import `GroveLed` daripada pustaka Grove Python. Pustaka ini mengandungi kod untuk berinteraksi dengan LED Grove.

1. Tambahkan kod berikut selepas pengisytiharan `light_sensor` untuk mencipta tika kelas yang menguruskan LED:

    ```python
    led = GroveLed(5)
    ```

    Baris `led = GroveLed(5)` mencipta tika bagi kelas `GroveLed` yang disambungkan kepada pin **D5** - pin Grove digital yang disambungkan kepada LED.

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Tambahkan semakan di dalam gelung `while` dan sebelum `time.sleep` untuk memeriksa aras cahaya dan menghidupkan atau mematikan LED:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Kod ini memeriksa nilai `light` . Jika nilainya kurang daripada 300, kod ini memanggil kaedah `on` bagi kelas `GroveLed` yang menghantar nilai digital 1 kepada LED lalu menghidupkannya. Jika nilai cahaya lebih besar daripada atau sama dengan 300, kod ini memanggil kaedah `off` lalu menghantar nilai digital 0 kepada LED untuk mematikannya.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. Dari Terminal VS Code, jalankan arahan berikut untuk menjalankan aplikasi Python anda:

    ```sh
    python3 app.py
    ```

    Nilai cahaya akan dipaparkan pada konsol.

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. Tutup dan buka penderia cahaya. Perhatikan bahawa LED akan menyala jika aras cahaya ialah 300 atau kurang, dan akan terpadam apabila aras cahaya melebihi 300.

    > 💁 Jika LED tidak menyala, pastikan ia disambungkan dengan arah yang betul dan tombol putar ditetapkan pada tahap maksimum.

![LED yang disambungkan kepada Pi menyala dan terpadam apabila aras cahaya berubah](../../../../../images/pi-running-assignment-1-1.gif)

> 💁 Anda boleh menemukan kod ini dalam folder [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) .

😀 Program lampu malam anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->