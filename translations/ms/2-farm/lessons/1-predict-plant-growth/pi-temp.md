# Ukur suhu - Raspberry Pi

Dalam bahagian pelajaran ini, anda akan menambahkan penderia suhu pada Raspberry Pi anda.

## Perkakasan

Penderia yang akan anda gunakan ialah [penderia kelembapan dan suhu DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), yang menggabungkan 2 penderia dalam satu pakej. Penderia ini agak popular, dengan beberapa penderia yang tersedia secara komersial menggabungkan suhu, kelembapan dan kadangkala tekanan atmosfera. Komponen penderia suhu ini ialah (NTC) termistor, iaitu termistor yang rintangannya berkurang apabila suhu meningkat.

Ini ialah penderia digital, jadi ia mempunyai ADC terbina dalam untuk menghasilkan isyarat digital yang mengandungi data suhu dan kelembapan yang boleh dibaca oleh pengawal mikro.

### Sambungkan penderia suhu

Penderia suhu Grove boleh disambungkan kepada Raspberry Pi.

#### Tugasan

Sambungkan penderia suhu

![Penderia suhu Grove](../../../../../translated_images/ms/grove-dht11.07f8eafceee17004.webp)

1. Masukkan satu hujung kabel Grove ke dalam soket pada penderia kelembapan dan suhu. Kabel itu hanya boleh dimasukkan dalam satu arah.

1. Dengan Raspberry Pi dimatikan, sambungkan hujung kabel Grove yang satu lagi ke soket digital berlabel **D5** pada Grove Base hat yang dipasang pada Pi. Soket ini ialah soket kedua dari kiri, pada barisan soket bersebelahan pin GPIO.

![Penderia suhu Grove yang disambungkan ke soket A0](../../../../../translated_images/ms/pi-temperature-sensor.3ff82fff672c8e56.webp)

## Programkan penderia suhu

Kini peranti boleh diprogramkan untuk menggunakan penderia suhu yang disambungkan.

### Tugasan

Programkan peranti.

1. Hidupkan Pi dan tunggu sehingga ia but

1. Lancarkan VS Code, sama ada terus pada Pi atau sambungkan melalui sambungan Remote SSH.

    > ⚠️ Anda boleh merujuk kepada [arahan untuk menyediakan dan melancarkan VS Code dalam pelajaran 1 jika perlu](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Daripada terminal, cipta folder baharu dalam `pi` direktori utama pengguna yang bernama `temperature-sensor`. Cipta fail dalam folder ini yang bernama `app.py`:

    ```sh
    mkdir temperature-sensor
    cd temperature-sensor
    touch app.py
    ```

1. Buka folder ini dalam VS Code

1. Untuk menggunakan penderia suhu dan kelembapan, pakej Pip tambahan perlu dipasang. Daripada Terminal dalam VS Code, jalankan arahan berikut untuk memasang pakej Pip ini pada Pi:

    ```sh
    pip3 install seeed-python-dht
    ```

1. Tambahkan kod berikut pada fail `app.py` untuk mengimport pustaka yang diperlukan:

    ```python
    import time
    from seeed_dht import DHT
    ```

    Pernyataan `from seeed_dht import DHT` mengimport `DHT` kelas penderia untuk berinteraksi dengan penderia suhu Grove daripada modul `seeed_dht` .

1. Tambahkan kod berikut selepas kod di atas untuk mencipta tika kelas yang menguruskan penderia suhu:

    ```python
    sensor = DHT("11", 5)
    ```

    Ini mengisytiharkan tika kelas `DHT` yang menguruskan penderia **D**igital **H**umidity and **T**emperature. Parameter pertama memberitahu kod bahawa penderia yang digunakan ialah penderia *DHT11* - pustaka yang anda gunakan menyokong varian penderia ini yang lain. Parameter kedua memberitahu kod bahawa penderia disambungkan ke port digital `D5` pada Grove base hat.

    > ✅ Remember, all the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Tambahkan gelung tanpa henti selepas kod di atas untuk membaca nilai penderia suhu dan mencetaknya ke konsol:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Panggilan kepada `sensor.read()` mengembalikan tuple kelembapan dan suhu. Anda hanya memerlukan nilai suhu, jadi nilai kelembapan diabaikan. Nilai suhu kemudiannya dicetak ke konsol.

1. Tambahkan jeda singkat selama sepuluh saat pada penghujung `loop` kerana tahap suhu tidak perlu diperiksa secara berterusan. Jeda mengurangkan penggunaan kuasa peranti.

    ```python
    time.sleep(10)
    ```

1. Daripada Terminal VS Code, jalankan arahan berikut untuk menjalankan aplikasi Python anda:

    ```sh
    python3 app.py
    ```

    Anda sepatutnya melihat nilai suhu dipaparkan pada konsol. Gunakan sesuatu untuk memanaskan penderia, seperti menekannya dengan ibu jari atau menggunakan kipas, untuk melihat perubahan nilainya:

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py 
    Temperature 26°C
    Temperature 26°C
    Temperature 28°C
    Temperature 30°C
    Temperature 32°C
    ```

> 💁 Anda boleh menemukan kod ini dalam folder [code-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/pi) .

😀 Program penderia suhu anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->