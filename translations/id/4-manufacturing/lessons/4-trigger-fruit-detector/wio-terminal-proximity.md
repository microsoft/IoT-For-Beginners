# Deteksi kedekatan - Wio Terminal

Pada bagian pelajaran ini, Anda akan menambahkan sensor kedekatan ke Wio Terminal, lalu membaca jarak darinya.

## Perangkat keras

Wio Terminal memerlukan sensor kedekatan.

Sensor yang akan Anda gunakan adalah [sensor jarak Time of Flight Grove](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Sensor ini menggunakan modul pengukur jarak laser untuk mendeteksi jarak. Sensor ini memiliki jangkauan 10 mm hingga 2000 mm (1 cm - 2 m), dan akan melaporkan nilai dalam rentang tersebut dengan cukup akurat, dengan jarak di atas 1000 mm dilaporkan sebagai 8109 mm.

Pengukur jarak laser berada di bagian belakang sensor, di sisi yang berlawanan dengan soket Grove.

Ini adalah sensor I<sup>2</sup>C.

### Sambungkan sensor time of flight

Sensor time of flight Grove dapat disambungkan ke Wio Terminal.

#### Tugas - sambungkan sensor time of flight

Sambungkan sensor time of flight.

![Sensor time of flight Grove](../../../../../translated_images/id/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Masukkan salah satu ujung kabel Grove ke soket pada sensor time of flight. Kabel hanya dapat dimasukkan dengan satu orientasi.

1. Saat Wio Terminal tidak tersambung ke komputer atau sumber daya lainnya, sambungkan ujung kabel Grove yang lain ke soket Grove di sisi kiri Wio Terminal saat Anda melihat layarnya. Soket ini adalah yang paling dekat dengan tombol daya. Soket ini merupakan gabungan soket digital dan I<sup>2</sup>C.

![Sensor time of flight Grove yang tersambung ke soket kiri](../../../../../translated_images/id/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. Sekarang Anda dapat menyambungkan Wio Terminal ke komputer.

## Memprogram sensor time of flight

Wio Terminal kini dapat diprogram untuk menggunakan sensor time of flight yang terpasang.

### Tugas - program sensor time of flight

1. Buat proyek Wio Terminal baru menggunakan PlatformIO. Beri nama proyek ini `distance-sensor`. Tambahkan kode di dalam `setup` fungsi untuk mengonfigurasi port serial.

1. Tambahkan dependensi pustaka untuk pustaka sensor jarak time of flight Seeed Grove ke `platformio.ini` file proyek:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. Di `main.cpp`, tambahkan kode berikut di bawah direktif include yang sudah ada untuk mendeklarasikan sebuah instans dari kelas `Seeed_vl53l0x` untuk berinteraksi dengan sensor time of flight:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. Tambahkan kode berikut di bagian akhir fungsi `setup` untuk menginisialisasi sensor:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. Di dalam fungsi `loop` , baca nilai dari sensor:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    Kode ini menginisialisasi struktur data untuk menampung data, lalu meneruskannya ke metode `PerformSingleRangingMeasurement` yang akan mengisinya dengan pengukuran jarak.

1. Di bawah kode ini, tuliskan hasil pengukuran jarak, lalu beri jeda selama 1 detik:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. Bangun, unggah, dan jalankan kode ini. Anda dapat melihat hasil pengukuran jarak menggunakan monitor serial. Letakkan objek di dekat sensor dan Anda akan melihat hasil pengukuran jarak:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Pengukur jarak berada di bagian belakang sensor, jadi pastikan Anda menggunakan sisi yang benar saat mengukur jarak.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/id/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Anda dapat menemukan kode ini di folder [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) .

😀 Program sensor kedekatan Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->