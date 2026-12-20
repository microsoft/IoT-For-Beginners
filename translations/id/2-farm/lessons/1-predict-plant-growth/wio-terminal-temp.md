# Mengukur suhu - Wio Terminal

Pada bagian pelajaran ini, Anda akan menambahkan sensor suhu ke Wio Terminal, lalu membaca nilai suhu darinya.

## Perangkat keras

Wio Terminal memerlukan sensor suhu.

Sensor yang akan Anda gunakan adalah [sensor kelembapan dan suhu DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), yang menggabungkan 2 sensor dalam satu paket. Sensor ini cukup populer, dengan sejumlah sensor yang tersedia secara komersial menggabungkan suhu, kelembapan, dan terkadang tekanan atmosfer. Komponen sensor suhunya adalah (NTC) termistor, yaitu termistor yang resistansinya menurun saat suhu meningkat.

Ini adalah sensor digital, sehingga memiliki ADC internal untuk menghasilkan sinyal digital yang berisi data suhu dan kelembapan yang dapat dibaca oleh mikrokontroler.

### Hubungkan sensor suhu

Sensor suhu Grove dapat dihubungkan ke port digital Wio Terminal.

#### Tugas - hubungkan sensor suhu

Hubungkan sensor suhu.

![Sensor suhu Grove](../../../../../translated_images/id/grove-dht11.07f8eafceee17004.webp)

1. Masukkan salah satu ujung kabel Grove ke soket pada sensor kelembapan dan suhu. Kabel hanya dapat dipasang dengan satu arah.

1. Saat Wio Terminal tidak terhubung ke komputer atau sumber daya lainnya, sambungkan ujung kabel Grove yang lain ke soket Grove di sisi kanan Wio Terminal saat Anda melihat layarnya. Soket ini adalah yang paling jauh dari tombol daya.

![Sensor suhu Grove yang terhubung ke soket di sisi kanan](../../../../../translated_images/id/wio-temperature-sensor.2934928f38c7f79a.webp)

## Program sensor suhu

Wio Terminal kini dapat diprogram untuk menggunakan sensor suhu yang terpasang.

### Tugas: program sensor suhu

Program perangkat.

1. Buat proyek Wio Terminal yang benar-benar baru menggunakan PlatformIO. Beri nama proyek ini `temperature-sensor`. Tambahkan kode di dalam `setup` fungsi untuk mengonfigurasi port serial.

    > ⚠️ Anda dapat merujuk ke [petunjuk membuat proyek PlatformIO di proyek 1, pelajaran 1 jika diperlukan](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Tambahkan dependensi pustaka untuk pustaka Seeed Grove Humidity and Temperature Sensor ke berkas `platformio.ini` proyek:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ Anda dapat merujuk ke [petunjuk menambahkan pustaka ke proyek PlatformIO di proyek 1, pelajaran 4 jika diperlukan](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. Tambahkan `#include` direktif berikut di bagian atas berkas, di bawah `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    Kode ini mengimpor berkas yang diperlukan untuk berinteraksi dengan sensor. Berkas header `DHT.h` berisi kode untuk sensornya, dan penambahan `SPI.h` header memastikan kode yang diperlukan untuk berkomunikasi dengan sensor ditautkan saat aplikasi dikompilasi.

1. Sebelum fungsi`setup` , deklarasikan sensor DHT:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    Ini mendeklarasikan sebuah instans dari kelas `DHT` yang mengelola sensor **D**igital **H**umidity dan **T**emperature. Sensor ini terhubung ke port `D0`, yaitu soket Grove di sisi kanan Wio Terminal. Parameter kedua memberi tahu kode jenis sensor yang digunakan, yaitu sensor *DHT11* - pustaka yang Anda gunakan mendukung varian lain dari sensor ini.

1. Di dalam fungsi `setup` , tambahkan kode untuk menyiapkan koneksi serial:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. Di akhir fungsi `setup` , setelah `delay`terakhir, tambahkan pemanggilan untuk memulai sensor DHT:

    ```cpp
    dht.begin();
    ```

1. Di dalam fungsi `loop` , tambahkan kode untuk memanggil sensor dan mencetak suhu ke port serial:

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

    Kode ini mendeklarasikan array kosong berisi 2 nilai float, lalu meneruskannya ke pemanggilan `readTempAndHumidity` pada instans `DHT` . Pemanggilan ini mengisi array dengan 2 nilai - kelembapan dimasukkan ke elemen ke-0 dalam array (ingat, dalam C++ indeks array dimulai dari 0, jadi elemen ke-0 adalah elemen 'pertama' dalam array), dan suhu dimasukkan ke elemen ke-1.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. Bangun dan unggah kode ke Wio Terminal.

    > ⚠️ Anda dapat merujuk ke [petunjuk membuat proyek PlatformIO di proyek 1, pelajaran 1 jika diperlukan](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Setelah diunggah, Anda dapat memantau suhu menggunakan monitor serial:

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

> 💁 Anda dapat menemukan kode ini di folder [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) .

😀 Program sensor suhu Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->