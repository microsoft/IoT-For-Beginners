# Bina lampu malam - Wio Terminal

Dalam bahagian pelajaran ini, anda akan menambahkan LED pada Wio Terminal dan menggunakannya untuk mencipta lampu malam.

## Perkakasan

Lampu malam kini memerlukan penggerak.

Penggerak itu ialah sebuah **LED**, iaitu [diod pemancar cahaya](https://wikipedia.org/wiki/Light-emitting_diode) yang memancarkan cahaya apabila arus mengalir melaluinya. Ini ialah penggerak digital yang mempunyai 2 keadaan, hidup dan mati. Menghantar nilai 1 akan menghidupkan LED, manakala 0 akan mematikannya. Ini ialah penggerak Grove luaran dan perlu disambungkan kepada Wio Terminal.

Logik lampu malam dalam pseudokod ialah:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### Sambungkan LED

LED Grove disediakan sebagai modul dengan pilihan LED, yang membolehkan anda memilih warna.

#### Tugasan - sambungkan LED

Sambungkan LED.

![LED Grove](../../../../../translated_images/ms/grove-led.6c853be93f473cf2.webp)

1. Pilih LED kegemaran anda dan masukkan kakinya ke dalam dua lubang pada modul LED.

    LED ialah diod pemancar cahaya, dan diod ialah peranti elektronik yang hanya boleh mengalirkan arus dalam satu arah. Ini bermakna LED perlu disambungkan dengan arah yang betul, jika tidak, ia tidak akan berfungsi.

    Salah satu kaki LED ialah pin positif, manakala satu lagi ialah pin negatif. LED tidak bulat sepenuhnya dan sedikit leper pada satu sisi. Sisi yang sedikit leper itu ialah pin negatif. Apabila anda menyambungkan LED kepada modul, pastikan pin di sisi yang membulat disambungkan kepada soket berlabel **+** pada bahagian luar modul, dan sisi yang lebih leper disambungkan kepada soket yang lebih hampir dengan bahagian tengah modul.

1. Modul LED mempunyai butang putar yang membolehkan anda mengawal kecerahan. Sebagai permulaan, putarkannya sehingga maksimum dengan memutarnya sejauh yang boleh mengikut arah lawan jam menggunakan pemutar skru Phillips kecil.

1. Masukkan satu hujung kabel Grove ke dalam soket pada modul LED. Kabel ini hanya boleh dimasukkan dalam satu arah.

1. Dengan Wio Terminal tidak disambungkan kepada komputer atau sumber kuasa lain, sambungkan hujung kabel Grove yang satu lagi kepada soket Grove di sebelah kanan Wio Terminal apabila anda melihat skrin. Soket ini terletak paling jauh dari butang kuasa.

    > 💁 Soket Grove di sebelah kanan boleh digunakan dengan sensor dan penggerak analog atau digital. Soket di sebelah kiri hanya untuk I<sup>2</sup>C serta sensor dan penggerak digital. I<sup>2</sup>C akan dibincangkan dalam pelajaran yang akan datang.

![LED Grove disambungkan kepada soket sebelah kanan](../../../../../translated_images/ms/wio-led.265a1897e72d7f21.webp)

## Programkan lampu malam

Kini lampu malam boleh diprogramkan menggunakan sensor cahaya terbina dalam dan LED Grove.

### Tugasan - programkan lampu malam

Programkan lampu malam.

1. Buka projek lampu malam dalam VS Code yang anda cipta dalam bahagian tugasan ini yang terdahulu

1. Tambahkan baris berikut di bahagian bawah `setup` fungsi:

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    Baris ini mengkonfigurasi pin yang digunakan untuk berkomunikasi dengan LED melalui port Grove.

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. Tambahkan kod berikut tepat sebelum `delay` dalam fungsi loop:

    ```cpp
    if (light < 300)
    {
        digitalWrite(D0, HIGH);
    }
    else
    {
        digitalWrite(D0, LOW);
    }
    ```

    Kod ini menyemak nilai `light` . Jika nilainya kurang daripada 300, kod menghantar nilai `HIGH` kepada pin digital `D0` . Nilai ini `HIGH` ialah 1, yang menghidupkan LED. Jika cahaya lebih besar daripada atau sama dengan 300, nilai `LOW` 0 dihantar kepada pin, lalu mematikan LED.

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. Sambungkan semula Wio Terminal kepada komputer anda, kemudian muat naik kod baharu seperti yang anda lakukan sebelum ini.

1. Sambungkan Serial Monitor. Nilai cahaya akan dipaparkan pada terminal.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

1. Tutup dan dedahkan semula sensor cahaya. Perhatikan bahawa LED akan menyala jika aras cahaya ialah 300 atau kurang, dan padam apabila aras cahaya lebih besar daripada 300.

![LED yang disambungkan kepada WIO hidup dan mati apabila aras cahaya berubah](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 Anda boleh menemukan kod ini dalam folder [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) .

😀 Program lampu malam anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->