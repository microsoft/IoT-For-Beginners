# Baca data GPS - Perkakasan IoT Maya

Dalam bahagian pelajaran ini, anda akan menambahkan sensor GPS pada peranti IoT maya anda dan membaca nilainya.

## Perkakasan Maya

Peranti IoT maya akan menggunakan sensor GPS simulasi yang boleh diakses melalui UART menerusi port bersiri.

Sensor GPS fizikal mempunyai antena untuk menangkap gelombang radio daripada satelit GPS dan menukarkan isyarat GPS kepada data GPS. Versi maya mensimulasikannya dengan membolehkan anda menetapkan latitud dan longitud, menghantar ayat NMEA mentah, atau memuat naik fail GPX dengan berbilang lokasi yang boleh dikembalikan secara berurutan.

> 🎓 Ayat NMEA akan dibincangkan kemudian dalam pelajaran ini

### Tambahkan sensor pada CounterFit

Untuk menggunakan sensor GPS maya, anda perlu menambahkannya pada aplikasi CounterFit

#### Tugas - tambahkan sensor pada CounterFit

Tambahkan sensor GPS pada aplikasi CounterFit.

1. Cipta aplikasi Python baharu pada komputer anda dalam folder bernama `gps-sensor` dengan satu fail bernama `app.py` serta persekitaran maya Python, dan tambahkan pakej pip CounterFit.

    > ⚠️ Anda boleh merujuk kepada [arahan untuk mencipta dan menyediakan projek Python CounterFit dalam pelajaran 1 jika perlu](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Pasang pakej Pip tambahan untuk memasang shim CounterFit yang boleh berkomunikasi dengan sensor berasaskan UART melalui sambungan bersiri. Pastikan anda memasangnya daripada terminal dengan persekitaran maya diaktifkan.

    ```sh
    pip install counterfit-shims-serial
    ```

1. Pastikan aplikasi web CounterFit sedang berjalan

1. Cipta sensor GPS:

    1. Dalam *kotak Cipta sensor* dalam *panel Sensor* buka menu lungsur *kotak Jenis sensor* dan pilih *UART GPS*.

    1. Biarkan *Port* ditetapkan kepada */dev/ttyAMA0*

    1. Pilih butang **Tambah** untuk mencipta sensor GPS pada port `/dev/ttyAMA0`

    ![Tetapan sensor GPS](../../../../../translated_images/ms/counterfit-create-gps-sensor.6385dc9357d85ad1.webp)

    Sensor GPS akan dicipta dan dipaparkan dalam senarai sensor.

    ![Sensor GPS yang dicipta](../../../../../translated_images/ms/counterfit-gps-sensor.3fbb15af0a536756.webp)

## Atur cara sensor GPS

Peranti IoT Maya kini boleh diatur cara untuk menggunakan sensor GPS maya.

### Tugas - atur cara sensor GPS

Atur cara aplikasi sensor GPS.

1. Pastikan `gps-sensor` aplikasi dibuka dalam VS Code

1. Buka fail `app.py` fail

1. Tambahkan kod berikut di bahagian atas `app.py` untuk menyambungkan aplikasi kepada CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Tambahkan kod berikut di bawah ini untuk mengimport beberapa pustaka yang diperlukan, termasuk pustaka untuk port bersiri CounterFit:

    ```python
    import time
    import counterfit_shims_serial
    
    serial = counterfit_shims_serial.Serial('/dev/ttyAMA0')
    ```

    Kod ini mengimport modul `serial` daripada pakej `counterfit_shims_serial` Pip. Kemudian kod ini menyambung kepada port bersiri `/dev/ttyAMA0` - ini ialah alamat port bersiri yang digunakan oleh sensor GPS maya untuk port UART-nya.

1. Tambahkan kod berikut di bawah ini untuk membaca daripada port bersiri dan mencetak nilai pada konsol:

    ```python
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    Fungsi bernama `print_gps_data` ditakrifkan untuk mencetak baris yang dihantar kepadanya pada konsol.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Jalankan kod ini, pastikan anda menggunakan terminal yang berbeza daripada terminal tempat aplikasi CounterFit dijalankan, supaya aplikasi CounterFit terus berjalan.

1. Dalam aplikasi CounterFit, ubah nilai sensor GPS. Anda boleh melakukannya dengan salah satu cara berikut:

    * Tetapkan **Sumber** kepada `Lat/Lon`, dan tetapkan latitud, longitud serta bilangan satelit yang digunakan untuk mendapatkan penetapan GPS secara khusus. Nilai ini hanya akan dihantar sekali, jadi tandakan kotak **Ulang** untuk mengulang penghantaran data setiap saat.

      ![Sensor GPS dengan latitud dan longitud dipilih](../../../../../translated_images/ms/counterfit-gps-sensor-latlon.008c867d75464fbe.webp)

    * Tetapkan **Sumber** kepada `NMEA` dan tambahkan beberapa ayat NMEA ke dalam kotak teks. Semua nilai ini akan dihantar, dengan sela masa 1 saat sebelum setiap ayat GGA baharu (penetapan kedudukan) boleh dibaca.

      ![Sensor GPS dengan ayat NMEA ditetapkan](../../../../../translated_images/ms/counterfit-gps-sensor-nmea.c62eea442171e17e.webp)

      Anda boleh menggunakan alat seperti [nmeagen.org](https://www.nmeagen.org) untuk menjana ayat ini dengan melukis pada peta. Nilai ini hanya akan dihantar sekali, jadi tandakan kotak **Ulang** untuk mengulang penghantaran data satu saat selepas semua data dihantar.

    * Tetapkan **Sumber** kepada fail GPX, dan muat naik fail GPX yang mengandungi lokasi laluan. Anda boleh memuat turun fail GPX daripada pelbagai laman pemetaan dan pendakian popular, seperti [AllTrails](https://www.alltrails.com/). Fail ini mengandungi berbilang lokasi GPS sebagai laluan, dan sensor GPS akan mengembalikan setiap lokasi baharu pada sela masa 1 saat.

      ![Sensor GPS dengan fail GPX ditetapkan](../../../../../translated_images/ms/counterfit-gps-sensor-gpxfile.8310b063ce8a425c.webp)

      Nilai ini hanya akan dihantar sekali, jadi tandakan kotak **Ulang** untuk mengulang penghantaran data satu saat selepas semua data dihantar.

    Setelah anda mengkonfigurasi tetapan GPS, pilih butang **Tetapkan** untuk menggunakan nilai ini pada sensor.

1. Anda akan melihat output mentah daripada sensor GPS, lebih kurang seperti berikut:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    ```

> 💁 Anda boleh menemukan kod ini dalam folder [code-gps/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps/virtual-device) .

😀 Atur cara sensor GPS anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->