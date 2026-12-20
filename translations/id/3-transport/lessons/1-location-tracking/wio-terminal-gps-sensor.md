# Membaca data GPS - Wio Terminal

Pada bagian pelajaran ini, Anda akan menambahkan sensor GPS ke Wio Terminal, lalu membaca nilainya.

## Perangkat keras

Wio Terminal memerlukan sensor GPS.

Sensor yang akan Anda gunakan adalah [sensor Grove GPS Air530](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Sensor ini dapat terhubung ke beberapa sistem GPS untuk mendapatkan lokasi dengan cepat dan akurat. Sensor ini terdiri dari 2 bagian: komponen elektronik inti sensor dan antena eksternal yang terhubung dengan kabel tipis untuk menangkap gelombang radio dari satelit.

Ini adalah sensor UART, jadi sensor ini mengirimkan data GPS melalui UART.

### Menghubungkan sensor GPS

Sensor Grove GPS dapat dihubungkan ke Wio Terminal.

#### Tugas - menghubungkan sensor GPS

Hubungkan sensor GPS.

![Sensor GPS Grove](../../../../../translated_images/id/grove-gps-sensor.247943bf69b03f0d.webp)

1. Masukkan salah satu ujung kabel Grove ke soket pada sensor GPS. Kabel hanya dapat dimasukkan dengan satu orientasi.

1. Saat Wio Terminal tidak terhubung ke komputer atau sumber daya lainnya, sambungkan ujung kabel Grove yang lain ke soket Grove di sisi kiri Wio Terminal jika dilihat dari sisi layar. Soket ini adalah soket yang paling dekat dengan tombol daya.

    ![Sensor GPS Grove yang terhubung ke soket kiri](../../../../../translated_images/id/wio-gps-sensor.19fd52b81ce58095.webp)

1. Posisikan sensor GPS agar antena yang terpasang dapat menghadap langit—idealnya di dekat jendela terbuka atau di luar ruangan. Sinyal yang lebih jelas lebih mudah diperoleh jika tidak ada penghalang di depan antena.

1. Sekarang Anda dapat menghubungkan Wio Terminal ke komputer.

1. Sensor GPS memiliki 2 LED: LED biru yang berkedip saat data dikirim, dan LED hijau yang berkedip setiap detik saat menerima data dari satelit. Pastikan LED biru berkedip saat Anda menyalakan Wio Terminal. Setelah beberapa menit, LED hijau akan berkedip. Jika tidak, Anda mungkin perlu mengubah posisi antena.

## Memprogram sensor GPS

Sekarang Wio Terminal dapat diprogram untuk menggunakan sensor GPS yang terpasang.

### Tugas - memprogram sensor GPS

Program perangkat.

1. Buat proyek Wio Terminal baru menggunakan PlatformIO. Beri nama proyek ini `gps-sensor`gps-sensor `setup` fungsi

1. Tambahkan direktif include berikut di bagian atas `main.cpp` file. Ini menyertakan file header yang berisi fungsi untuk mengonfigurasi port Grove sisi kiri untuk UART.

    ```cpp
    #include <wiring_private.h>
    ```

1. Di bawahnya, tambahkan baris kode berikut untuk mendeklarasikan koneksi port serial ke port UART:

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. Anda perlu menambahkan kode untuk mengalihkan beberapa penangan sinyal internal ke port serial ini. Tambahkan kode berikut di bawah deklarasi `Serial3` :

    ```cpp
    void SERCOM3_0_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_1_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_2_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_3_Handler()
    {
        Serial3.IrqHandler();
    }
    ```

1. Di dalam fungsi `setup` di bawah, tempat port `Serial` dikonfigurasi, konfigurasikan port serial UART dengan kode berikut:

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. Di bawah kode ini, di dalam fungsi `setup` , tambahkan kode berikut untuk menghubungkan pin Grove ke port serial:

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. Tambahkan fungsi berikut sebelum fungsi `loop` untuk mengirim data GPS ke monitor serial:

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. Di dalam fungsi `loop` , tambahkan kode berikut untuk membaca dari port serial UART dan mencetak hasilnya ke monitor serial:

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    Kode ini membaca dari port serial UART. Fungsi `readStringUntil` membaca hingga karakter terminator, dalam hal ini baris baru. Ini akan membaca satu kalimat NMEA secara utuh (Kalimat NMEA diakhiri dengan karakter baris baru). Selama data masih dapat dibaca dari port serial UART, data dibaca dan dikirim ke monitor serial melalui fungsi `printGPSData` . Setelah tidak ada lagi data yang dapat dibaca, fungsi `loop` menunggu selama 1 detik (1.000 ms).

1. Bangun dan unggah kode ke Wio Terminal.

1. Setelah diunggah, Anda dapat memantau data GPS menggunakan monitor serial.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

> 💁 Anda dapat menemukan kode ini di folder [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) .

😀 Program sensor GPS Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->