# Baca data GPS - Wio Terminal

Dalam bahagian pelajaran ini, anda akan menambahkan penderia GPS pada Wio Terminal anda dan membaca nilainya.

## Perkakasan

Wio Terminal memerlukan penderia GPS.

Penderia yang akan anda gunakan ialah [penderia Grove GPS Air530](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Penderia ini boleh bersambung kepada berbilang sistem GPS untuk mendapatkan kedudukan dengan cepat dan tepat. Penderia ini terdiri daripada 2 bahagian - elektronik teras penderia dan antena luaran yang disambungkan dengan wayar nipis untuk menangkap gelombang radio daripada satelit.

Ini ialah penderia UART, jadi ia menghantar data GPS melalui UART.

### Sambungkan penderia GPS

Penderia GPS Grove boleh disambungkan kepada Wio Terminal.

#### Tugasan - sambungkan penderia GPS

Sambungkan penderia GPS.

![Penderia GPS Grove](../../../../../translated_images/ms/grove-gps-sensor.247943bf69b03f0d.webp)

1. Masukkan satu hujung kabel Grove ke dalam soket pada penderia GPS. Kabel itu hanya boleh dimasukkan dalam satu arah.

1. Dengan Wio Terminal tidak disambungkan kepada komputer atau bekalan kuasa lain, sambungkan hujung kabel Grove yang satu lagi kepada soket Grove di sebelah kiri Wio Terminal apabila anda melihat skrin. Soket ini ialah soket yang paling hampir dengan butang kuasa.

    ![Penderia GPS Grove disambungkan kepada soket sebelah kiri](../../../../../translated_images/ms/wio-gps-sensor.19fd52b81ce58095.webp)

1. Letakkan penderia GPS supaya antena yang dipasang mempunyai pandangan ke langit - sebaik-baiknya berdekatan tingkap terbuka atau di luar. Isyarat lebih jelas lebih mudah diperoleh apabila tiada apa-apa yang menghalang antena.

1. Kini anda boleh menyambungkan Wio Terminal kepada komputer anda.

1. Penderia GPS mempunyai 2 LED - LED biru yang berkelip apabila data dihantar, dan LED hijau yang berkelip setiap saat apabila menerima data daripada satelit. Pastikan LED biru berkelip apabila anda menghidupkan Wio Terminal. Selepas beberapa minit, LED hijau akan berkelip - jika tidak, anda mungkin perlu mengubah kedudukan antena.

## Programkan penderia GPS

Kini Wio Terminal boleh diprogramkan untuk menggunakan penderia GPS yang disambungkan.

### Tugasan - programkan penderia GPS

Programkan peranti.

1. Cipta projek Wio Terminal baharu menggunakan PlatformIO. Namakan projek ini `gps-sensor`. Tambahkan kod dalam `setup` fungsi untuk mengkonfigurasi port bersiri.

1. Tambahkan arahan include berikut pada bahagian atas `main.cpp` fail. Arahan ini menyertakan fail pengepala dengan fungsi untuk mengkonfigurasi port Grove sebelah kiri bagi UART.

    ```cpp
    #include <wiring_private.h>
    ```

1. Di bawah ini, tambahkan baris kod berikut untuk mengisytiharkan sambungan port bersiri kepada port UART:

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. Anda perlu menambahkan kod untuk mengalihkan beberapa pengendali isyarat dalaman ke port bersiri ini. Tambahkan kod berikut di bawah pengisytiharan `Serial3` :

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

1. Dalam `setup` fungsi di bawah, tempat `Serial` port dikonfigurasi, konfigurasikan port bersiri UART dengan kod berikut:

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. Di bawah kod ini dalam `setup` fungsi, tambahkan kod berikut untuk menyambungkan pin Grove kepada port bersiri:

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. Tambahkan fungsi berikut sebelum `loop` fungsi untuk menghantar data GPS ke monitor bersiri:

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. Dalam `loop` fungsi, tambahkan kod berikut untuk membaca daripada port bersiri UART dan mencetak output ke monitor bersiri:

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    Kod ini membaca daripada port bersiri UART. Fungsi `readStringUntil` membaca sehingga aksara penamat, dalam kes ini baris baharu. Ini akan membaca satu ayat NMEA yang lengkap (Ayat NMEA ditamatkan dengan aksara baris baharu). Sepanjang data boleh dibaca daripada port bersiri UART, data itu dibaca dan dihantar ke monitor bersiri melalui fungsi `printGPSData` . Setelah tiada lagi data yang boleh dibaca, fungsi `loop` menunggu selama 1 saat (1,000ms).

1. Bina dan muat naik kod ke Wio Terminal.

1. Selepas dimuat naik, anda boleh memantau data GPS menggunakan monitor bersiri.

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

> 💁 Anda boleh menemukan kod ini dalam folder [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) .

😀 Program penderia GPS anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->