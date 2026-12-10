# Mengendalikan relai - Wio Terminal

Pada bagian pelajaran ini, Anda akan menambahkan relai ke Wio Terminal selain sensor kelembapan tanah, lalu mengendalikannya berdasarkan tingkat kelembapan tanah.

## Perangkat keras

Wio Terminal memerlukan relai.

Relai yang akan Anda gunakan adalah [relai Grove](https://www.seeedstudio.com/Grove-Relay.html), relai yang normalnya terbuka (artinya rangkaian output terbuka atau terputus saat tidak ada sinyal yang dikirim ke relai) yang dapat menangani rangkaian output hingga 250 V dan 10 A.

Ini adalah aktuator digital, jadi terhubung ke pin digital pada Wio Terminal. Port analog/digital gabungan sudah digunakan oleh sensor kelembapan tanah, jadi relai ini dipasang ke port lainnya, yaitu port gabungan I<sub>2</sub>C dan digital.

### Menghubungkan relai

Relai Grove dapat dihubungkan ke port digital Wio Terminal.

#### Tugas

Hubungkan relai.

![Relai Grove](../../../../../translated_images/id/grove-relay.d426958ca210fbd0.webp)

1. Masukkan salah satu ujung kabel Grove ke soket pada relai. Kabel hanya dapat dimasukkan dengan satu orientasi.

1. Saat Wio Terminal tidak terhubung ke komputer atau catu daya lainnya, hubungkan ujung kabel Grove yang lain ke soket Grove sebelah kiri pada Wio Terminal jika dilihat dari arah layar. Biarkan sensor kelembapan tanah tetap terhubung ke soket sebelah kanan.

![Relai Grove terhubung ke soket sebelah kiri, dan sensor kelembapan tanah terhubung ke soket sebelah kanan](../../../../../translated_images/id/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. Tancapkan sensor kelembapan tanah ke tanah, jika belum dilakukan pada pelajaran sebelumnya.

## Memprogram relai

Wio Terminal sekarang dapat diprogram untuk menggunakan relai yang terpasang.

### Tugas

Program perangkat.

1. Buka `soil-moisture-sensor` proyek dari pelajaran sebelumnya di VS Code jika belum terbuka. Anda akan menambahkan sesuatu ke proyek ini.

2. Tidak ada pustaka untuk aktuator ini—ini adalah aktuator digital yang dikendalikan oleh sinyal tinggi atau rendah. Untuk menyalakannya, kirim sinyal tinggi ke pin (3,3 V), dan untuk mematikannya, kirim sinyal rendah (0 V). Anda dapat melakukannya menggunakan fungsi bawaan Arduino [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) . Mulailah dengan menambahkan kode berikut di bagian bawah fungsi `setup` untuk mengatur port gabungan I<sub>2</sub>C/dan digital sebagai pin output untuk mengirim tegangan ke relai:

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` adalah nomor port untuk port gabungan I<sub>2</sub>C/dan digital.

1. Untuk menguji apakah relai berfungsi, tambahkan kode berikut ke fungsi `loop` , di bawah kode terakhir `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    Kode ini menulis sinyal tinggi ke pin yang terhubung ke relai untuk menyalakannya, lalu menunggu 500 ms (setengah detik), kemudian menulis sinyal rendah untuk mematikan relai.

1. Bangun dan unggah kode ke Wio Terminal.

1. Setelah diunggah, relai akan menyala dan mati setiap 10 detik, dengan jeda setengah detik antara menyala dan mati. Anda akan mendengar relai berbunyi klik saat menyala, lalu berbunyi klik lagi saat mati. LED pada papan Grove akan menyala saat relai aktif, lalu padam saat relai mati.

    ![Relai menyala dan mati](../../../../../images/relay-turn-on-off.gif)

## Mengendalikan relai dari kelembapan tanah

Setelah relai berfungsi, relai dapat dikendalikan berdasarkan pembacaan kelembapan tanah.

### Tugas

Kendalikan relai.

1. Hapus 3 baris kode yang Anda tambahkan untuk menguji relai. Ganti dengan kode berikut:

    ```cpp
    if (soil_moisture > 450)
    {
        Serial.println("Soil Moisture is too low, turning relay on.");
        digitalWrite(PIN_WIRE_SCL, HIGH);
    }
    else
    {
        Serial.println("Soil Moisture is ok, turning relay off.");
        digitalWrite(PIN_WIRE_SCL, LOW);
    }
    ```

    Kode ini memeriksa tingkat kelembapan tanah dari sensor kelembapan tanah. Jika nilainya di atas 450, relai akan menyala, dan akan mati saat nilainya turun di bawah 450.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Bangun dan unggah kode ke Wio Terminal.

1. Pantau perangkat melalui monitor serial. Anda akan melihat relai menyala atau mati bergantung pada tingkat kelembapan tanah. Cobalah pada tanah kering, lalu tambahkan air.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Anda dapat menemukan kode ini di folder [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) .

😀 Program sensor kelembapan tanah yang mengendalikan relai berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->