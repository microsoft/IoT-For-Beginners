# Ukur kelembapan tanah - Wio Terminal

Dalam bahagian pelajaran ini, anda akan menambahkan sensor kelembapan tanah kapasitif pada Wio Terminal anda, lalu membaca nilainya.

## Perkakasan

Wio Terminal memerlukan sensor kelembapan tanah kapasitif.

Sensor yang akan anda gunakan ialah [Sensor Kelembapan Tanah Kapasitif](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), yang mengukur kelembapan tanah dengan mengesan kapasitans tanah, iaitu sifat yang berubah apabila kelembapan tanah berubah. Apabila kelembapan tanah meningkat, voltan menurun.

Ini ialah sensor analog, jadi ia disambungkan kepada pin analog pada Wio Terminal, dengan menggunakan ADC terbina dalam untuk menghasilkan nilai daripada 0 hingga 1,023.

### Sambungkan sensor kelembapan tanah

Sensor kelembapan tanah Grove boleh disambungkan ke port analog/digital yang boleh dikonfigurasikan pada Wio Terminal.

#### Tugas - sambungkan sensor kelembapan tanah

Sambungkan sensor kelembapan tanah.

![Sensor kelembapan tanah Grove](../../../../../translated_images/ms/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Masukkan satu hujung kabel Grove ke dalam soket pada sensor kelembapan tanah. Kabel hanya boleh dimasukkan dengan satu arah.

1. Dengan Wio Terminal tidak disambungkan kepada komputer atau sumber kuasa lain, sambungkan hujung kabel Grove yang satu lagi ke soket Grove sebelah kanan pada Wio Terminal apabila anda melihat skrin. Soket ini paling jauh dari butang kuasa.

![Sensor kelembapan tanah Grove disambungkan ke soket sebelah kanan](../../../../../translated_images/ms/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. Masukkan sensor kelembapan tanah ke dalam tanah. Sensor ini mempunyai 'garisan kedudukan maksimum' - garisan putih merentasi sensor. Masukkan sensor sehingga garisan ini, tetapi jangan melebihinya.

![Sensor kelembapan tanah Grove di dalam tanah](../../../../../translated_images/ms/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. Kini anda boleh menyambungkan Wio Terminal kepada komputer.

## Programkan sensor kelembapan tanah

Kini Wio Terminal boleh diprogramkan untuk menggunakan sensor kelembapan tanah yang disambungkan.

### Tugas - programkan sensor kelembapan tanah

Programkan peranti.

1. Cipta projek Wio Terminal baharu menggunakan PlatformIO. Namakan projek ini `soil-moisture-sensor`. Tambahkan kod dalam `setup` fungsi untuk mengkonfigurasikan port bersiri.

    > ⚠️ Anda boleh merujuk kepada [arahan untuk mencipta projek PlatformIO dalam projek 1, pelajaran 1 jika perlu](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Tiada pustaka untuk sensor ini. Sebaliknya, anda boleh membaca daripada pin analog menggunakan fungsi Arduino terbina dalam [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) . Mulakan dengan mengkonfigurasikan pin analog sebagai input supaya nilainya boleh dibaca daripadanya, dengan menambahkan kod berikut pada fungsi `setup` .

    ```cpp
    pinMode(A0, INPUT);
    ```

    Ini menetapkan pin `A0` , iaitu pin analog//digital gabungan, sebagai pin input yang voltannya boleh dibaca.

1. Tambahkan kod berikut pada fungsi `loop` untuk membaca voltan daripada pin ini:

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. Di bawah kod ini, tambahkan kod berikut untuk mencetak nilai ke port bersiri:

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. Akhir sekali, tambahkan kelewatan selama 10 saat pada penghujungnya:

    ```cpp
    delay(10000);
    ```

1. Bina dan muat naik kod ke Wio Terminal.

    > ⚠️ Anda boleh merujuk kepada [arahan untuk mencipta projek PlatformIO dalam projek 1, pelajaran 1 jika perlu](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Selepas dimuat naik, anda boleh memantau kelembapan tanah menggunakan pemantau bersiri. Tambahkan sedikit air pada tanah, atau keluarkan sensor daripada tanah, kemudian lihat perubahan nilainya.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Soil Moisture: 526
    Soil Moisture: 529
    Soil Moisture: 521
    Soil Moisture: 494
    Soil Moisture: 454
    Soil Moisture: 456
    Soil Moisture: 395
    Soil Moisture: 388
    Soil Moisture: 394
    Soil Moisture: 391
    ```

    Dalam contoh output di atas, anda dapat melihat voltan menurun apabila air ditambahkan.

> 💁 Anda boleh mendapatkan kod ini dalam folder [kod/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) .

😀 Program sensor kelembapan tanah anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->