# Mengukur kelembapan tanah - Wio Terminal

Pada bagian pelajaran ini, Anda akan menambahkan sensor kelembapan tanah kapasitif ke Wio Terminal, lalu membaca nilainya.

## Perangkat keras

Wio Terminal memerlukan sensor kelembapan tanah kapasitif.

Sensor yang akan Anda gunakan adalah [Sensor Kelembapan Tanah Kapasitif](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), yang mengukur kelembapan tanah dengan mendeteksi kapasitansi tanah, yaitu sifat yang berubah seiring perubahan kelembapan tanah. Saat kelembapan tanah meningkat, tegangan menurun.

Ini adalah sensor analog, jadi sensor ini terhubung ke pin analog pada Wio Terminal, yang menggunakan ADC terpasang untuk menghasilkan nilai dari 0 hingga 1.023.

### Hubungkan sensor kelembapan tanah

Sensor kelembapan tanah Grove dapat dihubungkan ke port analog/digital Wio Terminal yang dapat dikonfigurasi.

#### Tugas - hubungkan sensor kelembapan tanah

Hubungkan sensor kelembapan tanah.

![Sensor kelembapan tanah Grove](../../../../../translated_images/id/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Masukkan salah satu ujung kabel Grove ke soket pada sensor kelembapan tanah. Kabel hanya dapat dipasang dengan satu arah.

1. Saat Wio Terminal tidak terhubung ke komputer atau sumber daya lainnya, hubungkan ujung kabel Grove yang lain ke soket Grove di sisi kanan Wio Terminal saat Anda menghadap layar. Soket ini adalah yang paling jauh dari tombol daya.

![Sensor kelembapan tanah Grove terhubung ke soket sebelah kanan](../../../../../translated_images/id/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. Tancapkan sensor kelembapan tanah ke tanah. Sensor ini memiliki 'garis posisi tertinggi'—garis putih melintang pada sensor. Tancapkan sensor hingga garis ini, tetapi jangan melewatinya.

![Sensor kelembapan tanah Grove di dalam tanah](../../../../../translated_images/id/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. Sekarang Anda dapat menghubungkan Wio Terminal ke komputer.

## Memprogram sensor kelembapan tanah

Sekarang Wio Terminal dapat diprogram untuk menggunakan sensor kelembapan tanah yang terpasang.

### Tugas - program sensor kelembapan tanah

Program perangkat.

1. Buat proyek Wio Terminal baru menggunakan PlatformIO. Beri nama proyek ini `soil-moisture-sensor`. Tambahkan kode di dalam `setup` fungsi untuk mengonfigurasi port serial.

    > ⚠️ Anda dapat merujuk ke [petunjuk untuk membuat proyek PlatformIO di proyek 1, pelajaran 1 jika diperlukan](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Tidak ada pustaka untuk sensor ini. Sebagai gantinya, Anda dapat membaca pin analog menggunakan fungsi bawaan Arduino [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) . Mulailah dengan mengonfigurasi pin analog sebagai input agar nilainya dapat dibaca dengan menambahkan kode berikut ke dalam `setup` fungsi.

    ```cpp
    pinMode(A0, INPUT);
    ```

    Kode ini menetapkan `A0` pin, yaitu pin gabungan analog/digital, sebagai pin input yang tegangannya dapat dibaca.

1. Tambahkan kode berikut ke dalam `loop` fungsi untuk membaca tegangan dari pin ini:

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. Di bawah kode ini, tambahkan kode berikut untuk mencetak nilai ke port serial:

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. Terakhir, tambahkan penundaan selama 10 detik:

    ```cpp
    delay(10000);
    ```

1. Bangun dan unggah kode ke Wio Terminal.

    > ⚠️ Anda dapat merujuk ke [petunjuk untuk membuat proyek PlatformIO di proyek 1, pelajaran 1 jika diperlukan](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Setelah diunggah, Anda dapat memantau kelembapan tanah menggunakan monitor serial. Tambahkan sedikit air ke tanah, atau keluarkan sensor dari tanah, lalu lihat perubahan nilainya.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Soil Moisture: 526
    Soil Moisture: 529
    Soil Moisture: 521
    Soil Moisture: 494
    Soil Moisture: 454
    Soil Moisture: 456
    Soil Moisture: 395
    Soil Moisture: 388
    Soil Moisture: 394
    Soil Moisture: 391
    ```

    Pada contoh keluaran di atas, Anda dapat melihat tegangan menurun saat air ditambahkan.

> 💁 Anda dapat menemukan kode ini di folder [kode/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) .

😀 Program sensor kelembapan tanah Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->