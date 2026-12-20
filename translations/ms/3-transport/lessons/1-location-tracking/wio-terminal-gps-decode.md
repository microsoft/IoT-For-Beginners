# Nyahkod data GPS - Wio Terminal

Dalam bahagian pelajaran ini, anda akan menyahkod mesej NMEA yang dibaca daripada sensor GPS oleh Wio Terminal, lalu mengekstrak latitud dan longitud.

## Nyahkod data GPS

Selepas data NMEA mentah dibaca daripada port bersiri, data itu boleh dinyahkod menggunakan pustaka NMEA sumber terbuka.

### Tugasan - nyahkod data GPS

Programkan peranti untuk menyahkod data GPS.

1. Buka `gps-sensor` projek aplikasi jika belum dibuka

1. Tambahkan kebergantungan pustaka untuk [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) ke dalam projek `platformio.ini` fail. Pustaka ini mengandungi kod untuk menyahkod data NMEA.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. Dalam `main.cpp`, tambahkan arahan include untuk pustaka TinyGPSPlus:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. Di bawah pengisytiharan `Serial3`, isytiharkan objek TinyGPSPlus untuk memproses ayat NMEA:

    ```cpp
    TinyGPSPlus gps;
    ```

1. Tukar kandungan `printGPSData` fungsi kepada yang berikut:

    ```cpp
    if (gps.encode(Serial3.read()))
    {
        if (gps.location.isValid())
        {
            Serial.print(gps.location.lat(), 6);
            Serial.print(F(","));
            Serial.print(gps.location.lng(), 6);
            Serial.print(" - from ");
            Serial.print(gps.satellites.value());
            Serial.println(" satellites");
        }
    }
    ```

    Kod ini membaca aksara seterusnya daripada port bersiri UART ke dalam `gps` penyahkod NMEA. Selepas setiap aksara, kod ini akan menyemak sama ada penyahkod telah membaca ayat yang sah, kemudian menyemak sama ada ia telah membaca lokasi yang sah. Jika lokasi itu sah, kod ini akan menghantarnya ke monitor bersiri bersama-sama bilangan satelit yang menyumbang kepada penentuan lokasi ini.

1. Bina dan muat naik kod ke Wio Terminal.

1. Selepas dimuat naik, anda boleh memantau data lokasi GPS menggunakan monitor bersiri.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Anda boleh menemukan kod ini dalam folder [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) .

😀 Program sensor GPS anda dengan penyahkodan data telah berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->