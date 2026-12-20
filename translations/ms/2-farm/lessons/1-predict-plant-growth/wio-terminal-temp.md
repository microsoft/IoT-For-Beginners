# Ukur suhu - Wio Terminal

Dalam bahagian pelajaran ini, anda akan menambahkan penderia suhu pada Wio Terminal anda dan membaca nilai suhu daripadanya.

## Perkakasan

Wio Terminal memerlukan penderia suhu.

Penderia yang akan anda gunakan ialah [penderia kelembapan dan suhu DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), yang menggabungkan 2 penderia dalam satu pakej. Penderia ini agak popular, dengan beberapa penderia yang tersedia secara komersial menggabungkan suhu, kelembapan dan kadangkala tekanan atmosfera. Komponen penderia suhu ini ialah pekali suhu negatif (NTC) termistor, iaitu termistor yang rintangannya berkurang apabila suhu meningkat.

Ini ialah penderia digital, jadi ia mempunyai ADC terbina dalam untuk menghasilkan isyarat digital yang mengandungi data suhu dan kelembapan yang boleh dibaca oleh mikropengawal.

### Sambungkan penderia suhu

Penderia suhu Grove boleh disambungkan ke port digital Wio Terminal.

#### Tugasan - sambungkan penderia suhu

Sambungkan penderia suhu.

![Penderia suhu Grove](../../../../../translated_images/ms/grove-dht11.07f8eafceee17004.webp)

1. Masukkan satu hujung kabel Grove ke dalam soket pada penderia kelembapan dan suhu. Kabel hanya boleh dimasukkan dalam satu arah.

1. Dengan Wio Terminal tidak disambungkan kepada komputer atau bekalan kuasa lain, sambungkan hujung kabel Grove yang satu lagi ke soket Grove sebelah kanan pada Wio Terminal apabila anda menghadap skrin. Soket ini ialah soket yang paling jauh daripada butang kuasa.

![Penderia suhu Grove disambungkan ke soket sebelah kanan](../../../../../translated_images/ms/wio-temperature-sensor.2934928f38c7f79a.webp)

## Atur cara penderia suhu

Wio Terminal kini boleh diatur cara untuk menggunakan penderia suhu yang disambungkan.

### Tugasan: atur cara penderia suhu

Atur cara peranti.

1. Cipta projek Wio Terminal baharu menggunakan PlatformIO. Namakan projek ini `temperature-sensor`. Tambahkan kod dalam fungsi `setup` untuk mengkonfigurasi port bersiri.

    > ⚠️ Anda boleh merujuk kepada [arahan untuk mencipta projek PlatformIO dalam projek 1, pelajaran 1 jika perlu](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Tambahkan kebergantungan pustaka untuk pustaka penderia Kelembapan dan Suhu Seeed Grove pada fail `platformio.ini` projek:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ Anda boleh merujuk kepada [arahan untuk menambahkan pustaka pada projek PlatformIO dalam projek 1, pelajaran 4 jika perlu](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. Tambahkan arahan `#include` berikut pada bahagian atas fail, di bawah arahan sedia ada `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    Ini mengimport fail yang diperlukan untuk berinteraksi dengan penderia. Fail pengepala `DHT.h` mengandungi kod untuk penderia itu sendiri, dan penambahan fail pengepala `SPI.h` memastikan kod yang diperlukan untuk berkomunikasi dengan penderia dipautkan apabila aplikasi dikompil.

1. Sebelum fungsi`setup` , isytiharkan penderia DHT:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    Ini mengisytiharkan satu tika kelas `DHT` yang mengurus penderia **D**igital **H**umidity dan **T**emperature. Penderia ini disambungkan ke port `D0`, iaitu soket Grove sebelah kanan pada Wio Terminal. Parameter kedua memberitahu kod jenis penderia yang digunakan, iaitu penderia *DHT11* - pustaka yang anda gunakan menyokong varian penderia ini yang lain.

1. Dalam fungsi `setup` , tambahkan kod untuk menyediakan sambungan bersiri:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. Pada penghujung fungsi `setup` , selepas arahan terakhir `delay`, tambahkan panggilan untuk memulakan penderia DHT:

    ```cpp
    dht.begin();
    ```

1. Dalam fungsi `loop` , tambahkan kod untuk memanggil penderia dan mencetak suhu ke port bersiri:

    ```cpp
    void loop()
    {
        float temp_hum_val[2] = {0};
        dht.readTempAndHumidity(temp_hum_val);
        Serial.print("Temperature: ");
        Serial.print(temp_hum_val[1]);
        Serial.println ("°C");
    
        delay(10000);
    }
    ```

    Kod ini mengisytiharkan tatasusunan kosong yang mengandungi 2 nombor apung dan menghantarnya kepada panggilan untuk `readTempAndHumidity` pada tika `DHT` . Panggilan ini mengisi tatasusunan dengan 2 nilai - kelembapan dimasukkan ke dalam item ke-0 dalam tatasusunan (ingat bahawa tatasusunan dalam C++ bermula dari 0, jadi item ke-0 ialah item 'pertama' dalam tatasusunan), manakala suhu dimasukkan ke dalam item ke-1.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. Bina dan muat naik kod ke Wio Terminal.

    > ⚠️ Anda boleh merujuk kepada [arahan untuk mencipta projek PlatformIO dalam projek 1, pelajaran 1 jika perlu](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Selepas dimuat naik, anda boleh memantau suhu menggunakan monitor bersiri:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 24.00°C
    ```

> 💁 Anda boleh menemukan kod ini dalam folder [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) .

😀 Program penderia suhu anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->