# Kawal geganti - Raspberry Pi

Dalam bahagian pelajaran ini, anda akan menambahkan geganti pada Raspberry Pi anda selain sensor kelembapan tanah, dan mengawalnya berdasarkan tahap kelembapan tanah.

## Perkakasan

Raspberry Pi memerlukan geganti.

Geganti yang akan anda gunakan ialah [Grove relay](https://www.seeedstudio.com/Grove-Relay.html), iaitu geganti yang biasanya terbuka (yang bermaksud litar output terbuka atau terputus apabila tiada isyarat dihantar kepada geganti) yang boleh mengendalikan litar output sehingga 250 V dan 10 A.

Ini ialah penggerak digital, jadi ia disambungkan kepada pin digital pada Grove Base Hat.

### Sambungkan geganti

Grove relay boleh disambungkan kepada Raspberry Pi.

#### Tugasan

Sambungkan geganti.

![Grove relay](../../../../../translated_images/ms/grove-relay.d426958ca210fbd0.webp)

1. Masukkan satu hujung kabel Grove ke dalam soket pada geganti. Kabel ini hanya boleh dimasukkan dalam satu arah.

1. Dengan Raspberry Pi dimatikan, sambungkan hujung kabel Grove yang satu lagi kepada soket digital berlabel **D5** pada Grove Base Hat yang dipasang pada Pi. Soket ini ialah soket kedua dari kiri, pada barisan soket di sebelah pin GPIO. Biarkan sensor kelembapan tanah disambungkan kepada soket **A0** .

![Grove relay disambungkan kepada soket D5, dan sensor kelembapan tanah disambungkan kepada soket A0](../../../../../translated_images/ms/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. Masukkan sensor kelembapan tanah ke dalam tanah, jika belum dilakukan dalam pelajaran sebelumnya.

## Programkan geganti

Raspberry Pi kini boleh diprogramkan untuk menggunakan geganti yang disambungkan.

### Tugasan

Programkan peranti.

1. Hidupkan Pi dan tunggu sehingga but selesai

1. Buka `soil-moisture-sensor` projek daripada pelajaran sebelumnya dalam VS Code jika belum dibuka. Anda akan menambah kod pada projek ini.

1. Tambahkan kod berikut pada `app.py` fail di bawah import sedia ada:

    ```python
    from grove.grove_relay import GroveRelay
    ```

    Pernyataan ini mengimport `GroveRelay` daripada pustaka Grove Python untuk berinteraksi dengan Grove relay.

1. Tambahkan kod berikut di bawah pengisytiharan `ADC` kelas untuk mencipta tika `GroveRelay` :

    ```python
    relay = GroveRelay(5)
    ```

    Ini mencipta geganti menggunakan pin **D5**, iaitu pin digital yang anda sambungkan kepada geganti.

1. Untuk menguji sama ada geganti berfungsi, tambahkan kod berikut pada `while True:` gelung:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Kod ini menghidupkan geganti, menunggu 0.5 saat, kemudian mematikan geganti.

1. Jalankan aplikasi Python. Geganti akan hidup dan mati setiap 10 saat, dengan sela setengah saat antara hidup dan mati. Anda akan mendengar geganti berbunyi klik apabila hidup dan kemudian apabila mati. LED pada papan Grove akan menyala apabila geganti hidup, kemudian padam apabila geganti mati.

    ![Geganti hidup dan mati](../../../../../images/relay-turn-on-off.gif)

## Kawal geganti daripada bacaan kelembapan tanah

Kini geganti berfungsi dan boleh dikawal sebagai tindak balas terhadap bacaan kelembapan tanah.

### Tugasan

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

    Kod ini memeriksa tahap kelembapan tanah daripada sensor kelembapan tanah. Jika nilainya melebihi 450, kod ini menghidupkan geganti, dan mematikannya apabila nilainya kurang daripada 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Jalankan aplikasi Python. Anda akan melihat geganti hidup atau mati bergantung pada tahap kelembapan tanah. Cuba pada tanah kering, kemudian tambahkan air.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Anda boleh menemukan kod ini dalam folder [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) .

😀 Program sensor kelembapan tanah anda yang mengawal geganti telah berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->