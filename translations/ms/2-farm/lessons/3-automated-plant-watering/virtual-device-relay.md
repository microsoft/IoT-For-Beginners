# Kawal geganti - Perkakasan IoT Maya

Dalam bahagian pelajaran ini, anda akan menambahkan geganti pada peranti IoT maya anda selain penderia kelembapan tanah, dan mengawalnya berdasarkan tahap kelembapan tanah.

## Perkakasan Maya

Peranti IoT maya akan menggunakan geganti Grove simulasi. Ini memastikan makmal ini sama seperti menggunakan Raspberry Pi dengan geganti Grove fizikal.

Dalam peranti IoT fizikal, geganti itu biasanya terbuka (iaitu litar output terbuka atau terputus apabila tiada isyarat dihantar kepada geganti). Geganti seperti ini boleh mengendalikan litar output sehingga 250 V dan 10 A.

### Tambahkan geganti pada CounterFit

Untuk menggunakan geganti maya, anda perlu menambahkannya pada aplikasi CounterFit

#### Tugas

Tambahkan geganti pada aplikasi CounterFit.

1. Buka `soil-moisture-sensor` projek daripada pelajaran lepas dalam VS Code jika belum dibuka. Anda akan menambah kod pada projek ini.

1. Pastikan aplikasi web CounterFit sedang berjalan

1. Cipta geganti:

    1. Dalam kotak *Cipta penggerak* dalam panel *Penggerak* jatuhkan kotak *Jenis penggerak* dan pilih *Geganti*.

    1. Tetapkan *Pin* kepada *5*

    1. Pilih butang **Tambah** untuk mencipta geganti pada Pin 5

    ![Tetapan geganti](../../../../../translated_images/ms/counterfit-create-relay.fa7c40fd0f2f6afc.webp)

    Geganti akan dicipta dan dipaparkan dalam senarai penggerak.

    ![Geganti yang dicipta](../../../../../translated_images/ms/counterfit-relay.bbf74c1dbdc8b9ac.webp)

## Programkan geganti

Aplikasi penderia kelembapan tanah kini boleh diprogramkan untuk menggunakan geganti maya.

### Tugas

Programkan peranti maya.

1. Buka `soil-moisture-sensor` projek daripada pelajaran lepas dalam VS Code jika belum dibuka. Anda akan menambah kod pada projek ini.

1. Tambahkan kod berikut pada fail `app.py` di bawah import sedia ada:

    ```python
    from counterfit_shims_grove.grove_relay import GroveRelay
    ```

    Pernyataan ini mengimport `GroveRelay` daripada pustaka shim Python Grove untuk berinteraksi dengan geganti Grove maya.

1. Tambahkan kod berikut di bawah pengisytiharan kelas `ADC` untuk mencipta tika `GroveRelay` :

    ```python
    relay = GroveRelay(5)
    ```

    Ini mencipta geganti menggunakan pin **5**, 5, pin yang anda sambungkan kepada geganti.

1. Untuk menguji sama ada geganti berfungsi, tambahkan kod berikut pada `while True:` :

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Kod ini menghidupkan geganti, menunggu 0.5 saat, kemudian mematikan geganti.

1. Jalankan aplikasi Python. Geganti akan hidup dan mati setiap 10 saat, dengan sela setengah saat antara waktu dihidupkan dan dimatikan. Anda akan melihat geganti maya dalam aplikasi CounterFit tertutup dan terbuka apabila geganti dihidupkan dan dimatikan.

    ![Geganti maya dihidupkan dan dimatikan](../../../../../images/virtual-relay-turn-on-off.gif)

## Kawal geganti berdasarkan kelembapan tanah

Kini setelah geganti berfungsi, ia boleh dikawal sebagai tindak balas kepada bacaan kelembapan tanah.

### Tugas

Kawal geganti.

1. Padamkan 3 baris kod yang anda tambahkan untuk menguji geganti. Gantikannya dengan kod berikut:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Kod ini menyemak tahap kelembapan tanah daripada penderia kelembapan tanah. Jika nilainya melebihi 450, geganti akan dihidupkan; geganti akan dimatikan jika nilainya turun di bawah 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Jalankan aplikasi Python. Anda akan melihat geganti dihidupkan atau dimatikan bergantung pada tahap kelembapan tanah. Tukar tetapan *Nilai* atau *Rawak* untuk penderia kelembapan tanah bagi melihat perubahan nilai.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Anda boleh menemukan kod ini dalam folder [code-relay/virtual-device](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/virtual-device) .

😀 Program penderia kelembapan tanah maya anda yang mengawal geganti telah berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->