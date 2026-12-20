# Mengukur kelembapan tanah - Raspberry Pi

Dalam bahagian pelajaran ini, anda akan menambahkan sensor kelembapan tanah kapasitif pada Raspberry Pi anda dan membaca nilainya.

## Perkakasan

Raspberry Pi memerlukan sensor kelembapan tanah kapasitif.

Sensor yang akan anda gunakan ialah [Sensor Kelembapan Tanah Kapasitif](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), yang mengukur kelembapan tanah dengan mengesan kapasitans tanah, iaitu sifat yang berubah apabila kelembapan tanah berubah. Apabila kelembapan tanah meningkat, voltan menurun.

Ini ialah sensor analog, jadi ia menggunakan pin analog dan ADC 10-bit pada Grove Base Hat di Pi untuk menukar voltan kepada isyarat digital daripada 1 hingga 1,023. Isyarat ini kemudian dihantar melalui I<sup>2</sup>C melalui pin GPIO pada Pi.

### Sambungkan sensor kelembapan tanah

Sensor kelembapan tanah Grove boleh disambungkan kepada Raspberry Pi.

#### Tugasan - sambungkan sensor kelembapan tanah

Sambungkan sensor kelembapan tanah.

![Sensor kelembapan tanah Grove](../../../../../translated_images/ms/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Masukkan satu hujung kabel Grove ke dalam soket pada sensor kelembapan tanah. Kabel itu hanya boleh dimasukkan dalam satu arah.

1. Apabila Raspberry Pi dimatikan, sambungkan hujung kabel Grove yang satu lagi ke soket analog berlabel **A0** pada Grove Base Hat yang dipasang pada Pi. Soket ini ialah soket kedua dari kanan, pada barisan soket di sebelah pin GPIO.

![Sensor kelembapan tanah Grove disambungkan ke soket A0](../../../../../translated_images/ms/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. Masukkan sensor kelembapan tanah ke dalam tanah. Sensor ini mempunyai 'garis kedudukan maksimum' — garisan putih pada sensor. Masukkan sensor sehingga ke garisan ini, tetapi jangan melebihinya.

![Sensor kelembapan tanah Grove di dalam tanah](../../../../../translated_images/ms/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## Programkan sensor kelembapan tanah

Raspberry Pi kini boleh diprogramkan untuk menggunakan sensor kelembapan tanah yang disambungkan.

### Tugasan - programkan sensor kelembapan tanah

Programkan peranti.

1. Hidupkan Pi dan tunggu sehingga but selesai

1. Lancarkan VS Code terus pada Pi atau sambungkan melalui sambungan Remote SSH.

    > ⚠️ Anda boleh merujuk kepada [arahan untuk menyediakan dan melancarkan VS Code dalam nightlight - pelajaran 1 jika perlu](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Daripada terminal, cipta folder baharu dalam `pi` direktori utama pengguna bernama `soil-moisture-sensor`. Cipta fail dalam folder ini bernama `app.py`.

1. Buka folder ini dalam VS Code

1. Tambahkan kod berikut pada fail `app.py` untuk mengimport beberapa pustaka yang diperlukan:

    ```python
    import time
    from grove.adc import ADC
    ```

    Pernyataan `import time` mengimport `time` modul yang akan digunakan kemudian dalam tugasan ini.

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. Tambahkan kod berikut di bawahnya untuk mencipta tika bagi kelas `ADC` :

    ```python
    adc = ADC()
    ```

1. Tambahkan gelung tanpa henti yang membaca daripada ADC ini pada pin A0, kemudian tulis hasilnya pada konsol. Gelung ini boleh tidur selama 10 saat antara setiap bacaan.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Jalankan aplikasi Python. Anda akan melihat ukuran kelembapan tanah dipaparkan pada konsol. Tambahkan sedikit air pada tanah atau keluarkan sensor dari tanah, kemudian lihat perubahan nilainya.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    Dalam output contoh di atas, anda dapat melihat voltan menurun apabila air ditambahkan.

> 💁 Anda boleh menemukan kod ini dalam folder [kod/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) .

😀 Program sensor kelembapan tanah anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->