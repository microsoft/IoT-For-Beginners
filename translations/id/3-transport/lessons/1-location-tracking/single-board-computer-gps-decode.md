# Dekode data GPS - Perangkat Keras IoT Virtual dan Raspberry Pi

Pada bagian pelajaran ini, Anda akan mendekode pesan NMEA yang dibaca dari sensor GPS oleh Raspberry Pi atau Perangkat IoT Virtual, lalu mengekstrak garis lintang dan garis bujur.

## Dekode data GPS

Setelah data NMEA mentah dibaca dari port serial, data tersebut dapat didekode menggunakan pustaka NMEA sumber terbuka.

### Tugas - dekode data GPS

Program perangkat untuk mendekode data GPS.

1. Buka `gps-sensor` proyek aplikasi jika belum terbuka

1. Instal `pynmea2` paket Pip. Paket ini berisi kode untuk mendekode pesan NMEA.

    ```sh
    pip3 install pynmea2
    ```

1. Tambahkan kode berikut ke bagian impor dalam file `app.py` untuk mengimpor modul `pynmea2` :

    ```python
    import pynmea2
    ```

1. Ganti isi fungsi `print_gps_data` dengan kode berikut:

    ```python
    msg = pynmea2.parse(line)
    if msg.sentence_type == 'GGA':
        lat = pynmea2.dm_to_sd(msg.lat)
        lon = pynmea2.dm_to_sd(msg.lon)

        if msg.lat_dir == 'S':
            lat = lat * -1

        if msg.lon_dir == 'W':
            lon = lon * -1

        print(f'{lat},{lon} - from {msg.num_sats} satellites')
    ```

    Kode ini akan menggunakan pustaka `pynmea2` untuk mengurai baris yang dibaca dari port serial UART.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. Jalankan kode. Jika Anda menggunakan perangkat IoT virtual, pastikan aplikasi CounterFit sedang berjalan dan data GPS sedang dikirim.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Anda dapat menemukan kode ini di [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) folder, atau di folder [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) .

😀 Program sensor GPS Anda berhasil mendekode data!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->