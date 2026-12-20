# Kesan kedekatan - Wio Terminal

Dalam bahagian pelajaran ini, anda akan menambahkan penderia kedekatan pada Wio Terminal anda dan membaca jarak daripadanya.

## Perkakasan

Wio Terminal memerlukan penderia kedekatan.

Penderia yang akan anda gunakan ialah [penderia jarak Grove Time of Flight](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Penderia ini menggunakan modul pengukur jarak laser untuk mengesan jarak. Julat penderia ini ialah 10 mm hingga 2000 mm (1 cm - 2 m), dan akan melaporkan nilai dalam julat itu dengan agak tepat, dengan jarak melebihi 1000 mm dilaporkan sebagai 8109 mm.

Pengukur jarak laser berada di bahagian belakang penderia, bertentangan dengan bahagian soket Grove.

Ini ialah penderia I<sup>2</sup>C.

### Sambungkan penderia time of flight

Penderia Grove time of flight boleh disambungkan kepada Wio Terminal.

#### Tugas - sambungkan penderia time of flight

Sambungkan penderia time of flight.

![Penderia Grove time of flight](../../../../../translated_images/ms/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Masukkan satu hujung kabel Grove ke dalam soket pada penderia time of flight. Kabel ini hanya boleh dimasukkan dengan satu arah sahaja.

1. Dengan Wio Terminal diputuskan sambungannya daripada komputer atau bekalan kuasa lain, sambungkan hujung kabel Grove yang satu lagi kepada soket Grove sebelah kiri pada Wio Terminal apabila anda menghadap skrin. Soket ini paling hampir dengan butang kuasa. Ini ialah soket digital dan I<sup>2</sup>C gabungan.

![Penderia Grove time of flight disambungkan pada soket sebelah kiri](../../../../../translated_images/ms/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. Anda kini boleh menyambungkan Wio Terminal kepada komputer anda.

## Programkan penderia time of flight

Wio Terminal kini boleh diprogramkan untuk menggunakan penderia time of flight yang disambungkan.

### Tugas - programkan penderia time of flight

1. Cipta projek Wio Terminal baharu menggunakan PlatformIO. Namakan projek ini `distance-sensor`. Tambahkan kod dalam fungsi `setup` untuk mengkonfigurasi port bersiri.

1. Tambahkan kebergantungan pustaka bagi pustaka penderia jarak Seeed Grove time of flight pada projek `platformio.ini` fail:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. Dalam `main.cpp`, tambahkan yang berikut di bawah arahan include sedia ada untuk mengisytiharkan tika bagi kelas `Seeed_vl53l0x` untuk berinteraksi dengan penderia time of flight:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. Tambahkan yang berikut di bahagian bawah fungsi `setup` untuk memulakan penderia:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. Dalam fungsi `loop` , baca nilai daripada penderia:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    Kod ini memulakan struktur data untuk membaca data, kemudian menghantarkannya kepada kaedah `PerformSingleRangingMeasurement` yang akan mengisinya dengan ukuran jarak.

1. Di bawahnya, tulis ukuran jarak, kemudian tunggu selama 1 saat:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. Bina, muat naik dan jalankan kod ini. Anda akan dapat melihat ukuran jarak menggunakan monitor bersiri. Letakkan objek berhampiran penderia dan anda akan melihat ukuran jarak:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Pengukur jarak berada di bahagian belakang penderia, jadi pastikan anda menggunakan bahagian yang betul semasa mengukur jarak.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/ms/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Anda boleh menemui kod ini dalam folder [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) .

😀 Program penderia kedekatan anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->