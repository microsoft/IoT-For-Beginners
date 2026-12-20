# Nyahkod data GPS - Perkakasan IoT Maya dan Raspberry Pi

Dalam bahagian pelajaran ini, anda akan menyahkod mesej NMEA yang dibaca daripada sensor GPS oleh Raspberry Pi atau Peranti IoT Maya, serta mengekstrak latitud dan longitud.

## Nyahkod data GPS

Setelah data NMEA mentah dibaca daripada port bersiri, data tersebut boleh dinyahkod menggunakan pustaka NMEA sumber terbuka.

### Tugas - nyahkod data GPS

Programkan peranti untuk menyahkod data GPS.

1. Buka `gps-sensor` projek aplikasi jika belum dibuka

1. Pasang pakej `pynmea2` Pip. Pakej ini mengandungi kod untuk menyahkod mesej NMEA.

    ```sh
    pip3 install pynmea2
    ```

1. Tambahkan kod berikut pada bahagian import dalam fail `app.py` untuk mengimport modul `pynmea2` :

    ```python
    import pynmea2
    ```

1. Gantikan kandungan fungsi dalam `print_gps_data` dengan yang berikut:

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

    Kod ini akan menggunakan pustaka `pynmea2` untuk menghurai baris yang dibaca daripada port bersiri UART.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. Jalankan kod tersebut. Jika anda menggunakan peranti IoT maya, pastikan aplikasi CounterFit sedang berjalan dan data GPS sedang dihantar.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Anda boleh menemukan kod ini dalam folder [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) atau dalam folder [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) .

😀 Program sensor GPS anda dengan penyahkodan data telah berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->