# Tambah sensor - Wio Terminal

Dalam bahagian pelajaran ini, anda akan menggunakan sensor cahaya pada Wio Terminal anda.

## Perkakasan

Sensor untuk pelajaran ini ialah **sensor cahaya** yang menggunakan [fotodiod](https://wikipedia.org/wiki/Photodiode) untuk menukar cahaya kepada isyarat elektrik. Ini ialah sensor analog yang menghantar nilai integer dari 0 hingga 1,023 yang menunjukkan jumlah cahaya relatif, yang tidak dipetakan kepada mana-mana unit ukuran piawai seperti [lux](https://wikipedia.org/wiki/Lux).

Sensor cahaya terbina dalam Wio Terminal dan kelihatan melalui tingkap plastik lutsinar di bahagian belakang.

![Sensor cahaya di bahagian belakang Wio Terminal](../../../../../translated_images/ms/wio-light-sensor.b1f529f3c95f5165.webp)

## Programkan sensor cahaya

Peranti kini boleh diprogramkan untuk menggunakan sensor cahaya terbina dalam.

### Tugasan

Programkan peranti.

1. Buka projek nightlight dalam VS Code yang anda cipta dalam bahagian tugasan sebelumnya

1. Tambahkan baris berikut pada bahagian bawah `setup` fungsi:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    Baris ini mengkonfigurasi pin yang digunakan untuk berkomunikasi dengan perkakasan sensor.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. Padam kandungan `loop` fungsi.

1. Tambahkan kod berikut pada `loop` fungsi yang kini kosong.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    Kod ini membaca nilai analog daripada `WIO_LIGHT` pin. Ini membaca nilai dari 0 hingga 1,023 daripada sensor cahaya terbina dalam. Nilai ini kemudian dihantar ke port bersiri supaya anda boleh membacanya dalam Serial Monitor semasa kod ini berjalan. `Serial.print` menulis teks tanpa baris baharu di hujungnya, jadi setiap baris akan bermula dengan `Light value:` dan berakhir dengan nilai cahaya sebenar.

1. Tambahkan kelewatan singkat selama satu saat (1,000ms) pada penghujung `loop` kerana tahap cahaya tidak perlu diperiksa secara berterusan. Kelewatan mengurangkan penggunaan kuasa peranti.

    ```cpp
    delay(1000);
    ```

1. Sambungkan semula Wio Terminal ke komputer anda dan muat naik kod baharu seperti yang dilakukan sebelum ini.

1. Sambungkan Serial Monitor. Nilai cahaya akan dipaparkan pada terminal. Tutup dan dedahkan semula sensor cahaya di bahagian belakang Wio Terminal, dan nilainya akan berubah.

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

> Anda boleh menemukan kod ini dalam [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) folder.

😀 Penambahan sensor pada program lampu malam anda berjaya.!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->