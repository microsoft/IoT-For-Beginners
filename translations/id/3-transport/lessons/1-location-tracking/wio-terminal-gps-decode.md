# Dekode data GPS - Wio Terminal

Pada bagian pelajaran ini, Anda akan mendekode pesan NMEA yang dibaca Wio Terminal dari sensor GPS, lalu mengekstrak garis lintang dan garis bujur.

## Dekode data GPS

Setelah data NMEA mentah dibaca dari port serial, data tersebut dapat didekode menggunakan pustaka NMEA sumber terbuka.

### Tugas - mendekode data GPS

Program perangkat untuk mendekode data GPS.

1. Buka `gps-sensor` proyek aplikasi jika belum terbuka

1. Tambahkan dependensi pustaka untuk [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) ke file `platformio.ini` proyek. Pustaka ini berisi kode untuk mendekode data NMEA.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. Di `main.cpp`, tambahkan direktif include untuk pustaka TinyGPSPlus:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. Di bawah deklarasi `Serial3`, deklarasikan objek TinyGPSPlus untuk memproses kalimat NMEA:

    ```cpp
    TinyGPSPlus gps;
    ```

1. Ubah isi fungsi `printGPSData` menjadi seperti berikut:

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

    Kode ini membaca karakter berikutnya dari port serial UART ke dalam `gps` Dekoder NMEA. Setelah setiap karakter, kode akan memeriksa apakah dekoder telah membaca kalimat yang valid, lalu memeriksa apakah dekoder telah membaca lokasi yang valid. Jika lokasinya valid, data akan dikirim ke monitor serial, beserta jumlah satelit yang berkontribusi pada penentuan lokasi ini.

1. Bangun dan unggah kode ke Wio Terminal.

1. Setelah diunggah, Anda dapat memantau data lokasi GPS menggunakan monitor serial.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Anda dapat menemukan kode ini di folder [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) .

😀 Program sensor GPS Anda dengan dekode data berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->