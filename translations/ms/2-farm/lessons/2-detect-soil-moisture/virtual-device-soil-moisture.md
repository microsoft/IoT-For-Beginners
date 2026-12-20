# Mengukur kelembapan tanah - Perkakasan IoT Maya

Dalam bahagian pelajaran ini, anda akan menambahkan penderia kelembapan tanah kapasitif pada peranti IoT maya anda dan membaca nilainya.

## Perkakasan Maya

Peranti IoT maya akan menggunakan penderia kelembapan tanah kapasitif Grove yang disimulasikan. Ini memastikan makmal ini sama seperti menggunakan Raspberry Pi dengan penderia kelembapan tanah kapasitif Grove fizikal.

Dalam peranti IoT fizikal, penderia kelembapan tanah ialah penderia kapasitif yang mengukur kelembapan tanah dengan mengesan kemuatan tanah, iaitu sifat yang berubah apabila kelembapan tanah berubah. Apabila kelembapan tanah meningkat, voltan menurun.

Ini ialah penderia analog, jadi ia menggunakan ADC 10-bit yang disimulasikan untuk melaporkan nilai daripada 1 hingga 1,023.

### Tambahkan penderia kelembapan tanah pada CounterFit

Untuk menggunakan penderia kelembapan tanah maya, anda perlu menambahkannya pada aplikasi CounterFit

#### Tugas - Tambahkan penderia kelembapan tanah pada CounterFit

Tambahkan penderia kelembapan tanah pada aplikasi CounterFit.

1. Cipta aplikasi Python baharu pada komputer anda dalam folder bernama `soil-moisture-sensor` dengan satu fail bernama `app.py` serta persekitaran maya Python, dan tambahkan pakej pip CounterFit.

    > ⚠️ Anda boleh merujuk kepada [arahan untuk mencipta dan menyediakan projek Python CounterFit dalam pelajaran 1 jika perlu](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Pastikan aplikasi web CounterFit sedang berjalan

1. Cipta penderia kelembapan tanah:

    1. Dalam *Create sensor* kotak dalam *Sensors* anak tetingkap, buka menu lungsur *Sensor type* kotak dan pilih *Soil Moisture*.

    1. Biarkan *Units* ditetapkan kepada *NoUnits*

    1. Pastikan *Pin* ditetapkan kepada *0*

    1. Pilih butang **Add** untuk mencipta penderia *Soil Moisture* pada Pin 0

    ![Tetapan penderia kelembapan tanah](../../../../../translated_images/ms/counterfit-create-soil-moisture-sensor.35266135a5e0ae68.webp)

    Penderia kelembapan tanah akan dicipta dan dipaparkan dalam senarai penderia.

    ![Penderia kelembapan tanah yang telah dicipta](../../../../../translated_images/ms/counterfit-soil-moisture-sensor.81742b2de0e9de60.webp)

## Programkan aplikasi penderia kelembapan tanah

Aplikasi penderia kelembapan tanah kini boleh diprogramkan menggunakan penderia CounterFit.

### Tugas - programkan aplikasi penderia kelembapan tanah

Programkan aplikasi penderia kelembapan tanah.

1. Pastikan `soil-moisture-sensor` aplikasi dibuka dalam VS Code

1. Buka fail `app.py` fail

1. Tambahkan kod berikut pada bahagian atas `app.py` untuk menyambungkan aplikasi kepada CounterFit:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Tambahkan kod berikut pada fail `app.py` untuk mengimport beberapa pustaka yang diperlukan:

    ```python
    import time
    from counterfit_shims_grove.adc import ADC
    ```

    Pernyataan `import time` mengimport kelas `time` modul yang akan digunakan kemudian dalam tugasan ini.

    The `from counterfit_shims_grove.adc import ADC` statement imports the `ADC` class to interact with a virtual analog to digital converter that can connect to a CounterFit sensor.

1. Tambahkan kod berikut di bawah untuk mencipta tika bagi kelas `ADC` :

    ```python
    adc = ADC()
    ```

1. Tambahkan gelung tanpa henti yang membaca daripada ADC ini pada pin 0 dan menulis hasilnya ke konsol. Gelung ini kemudiannya boleh tidur selama 10 saat antara bacaan.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)
    
        time.sleep(10)
    ```

1. Dalam aplikasi CounterFit, ubah nilai penderia kelembapan tanah yang akan dibaca oleh aplikasi. Anda boleh berbuat demikian dengan salah satu daripada dua cara:

    * Masukkan nombor dalam kotak *Value* untuk penderia kelembapan tanah, kemudian pilih butang **Set** . Nombor yang anda masukkan akan menjadi nilai yang dikembalikan oleh penderia.

    * Tandakan kotak semak *Random* , dan masukkan nilai *Min* dan *Max* , kemudian pilih butang **Set** . Setiap kali penderia membaca nilai, ia akan membaca nombor rawak antara *Min* dengan *Max*.

1. Jalankan aplikasi Python. Anda akan melihat ukuran kelembapan tanah ditulis pada konsol. Ubah tetapan *Value* atau *Random* untuk melihat perubahan nilai.

    ```output
    (.venv) ➜ soil-moisture-sensor $ python app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

> 💁 Anda boleh menemukan kod ini dalam folder [code/virtual-device](../../../../../2-farm/lessons/2-detect-soil-moisture/code/virtual-device) .

😀 Program penderia kelembapan tanah anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->