# Wio Terminal

Wio Terminal [Wio Terminal dari Seeed Studios](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) adalah mikrokontroler yang kompatibel dengan Arduino, dilengkapi WiFi serta beberapa sensor dan aktuator, juga port untuk menambahkan sensor dan aktuator lainnya menggunakan ekosistem perangkat keras bernama [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Wio Terminal dari Seeed Studios](../../../../../translated_images/id/wio-terminal.b8299ee16587db9a.webp)

## Penyiapan

Untuk menggunakan Wio Terminal, Anda perlu menginstal beberapa perangkat lunak gratis di komputer. Anda juga perlu memperbarui firmware Wio Terminal sebelum dapat menghubungkannya ke WiFi.

### Tugas - penyiapan

Instal perangkat lunak yang diperlukan dan perbarui firmware.

1. Instal Visual Studio Code (VS Code). Editor inilah yang akan Anda gunakan untuk menulis kode perangkat dalam C/C++. Lihat [dokumentasi VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) untuk petunjuk menginstal VS Code.

    > 💁 IDE populer lainnya untuk pengembangan Arduino adalah [Arduino IDE](https://www.arduino.cc/en/software). Jika Anda sudah terbiasa dengan alat ini, Anda dapat menggunakannya sebagai pengganti VS Code dan PlatformIO, tetapi pelajaran ini akan memberikan petunjuk berdasarkan penggunaan VS Code.

1. Instal ekstensi PlatformIO untuk VS Code. Ekstensi ini mendukung pemrograman mikrokontroler dalam C/C++. Lihat [dokumentasi ekstensi PlatformIO](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) untuk petunjuk menginstal ekstensi ini di VS Code. Ekstensi ini bergantung pada ekstensi Microsoft C/C++ agar dapat digunakan dengan kode C dan C++, dan ekstensi C/C++ diinstal secara otomatis saat Anda menginstal PlatformIO.

1. Hubungkan Wio Terminal ke komputer. Wio Terminal memiliki port USB-C di bagian bawah, yang perlu dihubungkan ke port USB di komputer. Wio Terminal disertai kabel USB-C ke USB-A, tetapi jika komputer Anda hanya memiliki port USB-C, Anda perlu menggunakan kabel USB-C atau adaptor USB-A ke USB-C.

1. Ikuti petunjuk dalam [dokumentasi Ringkasan WiFi Wio Terminal Wiki](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) untuk menyiapkan Wio Terminal dan memperbarui firmware.

## Halo dunia

Secara tradisional, saat mulai mempelajari bahasa pemrograman atau teknologi baru, kita membuat aplikasi 'Hello World' — aplikasi kecil yang menampilkan sesuatu seperti teks `"Hello World"` untuk menunjukkan bahwa semua alat telah dikonfigurasi dengan benar.

Aplikasi Hello World untuk Wio Terminal akan memastikan bahwa Visual Studio Code telah diinstal dengan benar bersama PlatformIO dan disiapkan untuk pengembangan mikrokontroler.

### Buat proyek PlatformIO

Langkah pertama adalah membuat proyek baru menggunakan PlatformIO yang dikonfigurasi untuk Wio Terminal.

#### Tugas - membuat proyek PlatformIO

Buat proyek PlatformIO.

1. Hubungkan Wio Terminal ke komputer

1. Buka VS Code

1. Ikon PlatformIO akan ada di bilah menu samping:

    ![Opsi menu PlatformIO](../../../../../translated_images/id/vscode-platformio-menu.297be26b9733e5c4.webp)

    Pilih item menu ini, lalu pilih *PIO Home -> Buka*

    ![Opsi buka PlatformIO](../../../../../translated_images/id/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. Dari layar selamat datang, pilih tombol **+ Proyek Baru** button

    ![Tombol proyek baru](../../../../../translated_images/id/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. Konfigurasikan proyek di *Wizard Proyek*:

    1. Beri nama proyek Anda `nightlight`

    1. Dari menu tarik-turun *Papan* ketik `WIO` untuk memfilter papan, lalu pilih *Seeeduino Wio Terminal*

    1. Biarkan *Framework* sebagai *Arduino*

    1. Biarkan kotak centang *Gunakan lokasi default* tercentang, atau hapus centangnya lalu pilih lokasi untuk proyek Anda

    1. Pilih tombol **Selesai** button

    ![Wizard proyek yang telah selesai](../../../../../translated_images/id/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO akan mengunduh komponen yang diperlukan untuk mengompilasi kode bagi Wio Terminal dan membuat proyek Anda. Proses ini mungkin memerlukan waktu beberapa menit.

### Pelajari proyek PlatformIO

Penjelajah VS Code akan menampilkan sejumlah file dan folder yang dibuat oleh wizard PlatformIO.

#### Folder

* `.pio` - folder ini berisi data sementara yang diperlukan PlatformIO, seperti pustaka atau kode yang telah dikompilasi. Folder ini dibuat ulang secara otomatis jika dihapus, dan Anda tidak perlu menambahkannya ke kontrol kode sumber jika membagikan proyek di situs seperti GitHub.
* `.vscode` - folder ini berisi konfigurasi yang digunakan PlatformIO dan VS Code. Folder ini dibuat ulang secara otomatis jika dihapus, dan Anda tidak perlu menambahkannya ke kontrol kode sumber jika membagikan proyek di situs seperti GitHub.
* `include` - folder ini digunakan untuk file header eksternal yang diperlukan saat menambahkan pustaka tambahan ke kode Anda. Anda tidak akan menggunakan folder ini dalam pelajaran mana pun.
* `lib` - folder ini digunakan untuk pustaka eksternal yang ingin Anda panggil dari kode. Anda tidak akan menggunakan folder ini dalam pelajaran mana pun.
* `src` - folder ini berisi kode sumber utama untuk aplikasi Anda. Awalnya, folder ini akan berisi satu file - `main.cpp`.
* `test` - folder ini adalah tempat untuk menyimpan pengujian unit bagi kode Anda

#### File

* `main.cpp` - file ini di dalam folder `src` berisi titik masuk untuk aplikasi Anda. Buka file ini, dan isinya akan berupa kode berikut:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    Saat perangkat mulai menyala, framework Arduino akan menjalankan fungsi `setup` sekali, lalu menjalankan fungsi `loop` berulang kali hingga perangkat dimatikan.

* `.gitignore` - file ini mencantumkan file dan direktori yang harus diabaikan saat menambahkan kode ke kontrol kode sumber git, misalnya saat mengunggah ke repositori di GitHub.

* `platformio.ini` - file ini berisi konfigurasi untuk perangkat dan aplikasi Anda. Buka file ini, dan isinya akan berupa kode berikut:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    Bagian `[env:seeed_wio_terminal]` berisi konfigurasi untuk Wio Terminal. Anda dapat memiliki beberapa bagian `env` agar kode dapat dikompilasi untuk beberapa papan.

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` menentukan perangkat keras yang digunakan Wio Terminal (mikrokontroler berbasis ATSAMD51)
  * `board = seeed_wio_terminal` menentukan jenis papan mikrokontroler (Wio Terminal)
  * `framework = arduino` menentukan bahwa proyek ini menggunakan framework Arduino.

### Tulis aplikasi Hello World

Kini Anda siap menulis aplikasi Hello World.

#### Tugas - menulis aplikasi Hello World

Tulis aplikasi Hello World.

1. Buka file `main.cpp` di VS Code

1. Ubah kode agar sesuai dengan yang berikut:

    ```cpp
    #include <Arduino.h>

    void setup()
    {
        Serial.begin(9600);

        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    
    void loop()
    {
        Serial.println("Hello World");
        delay(5000);
    }
    ```

    Fungsi `setup` menginisialisasi koneksi ke port serial — dalam hal ini, port USB yang digunakan untuk menghubungkan Wio Terminal ke komputer. Parameternya `9600` adalah [laju baud](https://wikipedia.org/wiki/Symbol_rate) (yang juga dikenal sebagai laju simbol), atau kecepatan pengiriman data melalui port serial dalam bit per detik. Pengaturan ini berarti 9.600 bit (0 dan 1) data dikirim setiap detik. Setelah itu, fungsi menunggu hingga port serial siap.

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. Masukkan Wio Terminal ke mode unggah. Anda perlu melakukan ini setiap kali mengunggah kode baru ke perangkat:

    1. Tarik sakelar daya ke bawah dua kali dengan cepat — sakelar akan kembali ke posisi nyala setiap kali.

    1. Periksa LED status biru di sebelah kanan port USB. LED tersebut seharusnya berkedip berdenyut.
    
    [![Video yang menunjukkan cara memasukkan Wio Terminal ke mode unggah](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    Klik gambar di atas untuk melihat video yang menunjukkan cara melakukannya.

1. Bangun dan unggah kode ke Wio Terminal

    1. Buka palet perintah VS Code

    1. Ketik `PlatformIO Upload` untuk mencari opsi unggah, lalu pilih *PlatformIO: Upload*

        ![Opsi unggah PlatformIO di palet perintah](../../../../../translated_images/id/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        PlatformIO akan otomatis membangun kode jika diperlukan sebelum mengunggahnya.

    1. Kode akan dikompilasi dan diunggah ke Wio Terminal

        > 💁 Jika Anda menggunakan macOS, pemberitahuan tentang *DISK TIDAK DIKELUARKAN DENGAN BENAR* akan muncul. Ini karena Wio Terminal dipasang sebagai drive selama proses pemrograman, lalu terputus saat kode yang telah dikompilasi ditulis ke perangkat. Anda dapat mengabaikan pemberitahuan ini.

    ⚠️ Jika muncul kesalahan bahwa port unggah tidak tersedia, pastikan terlebih dahulu Wio Terminal terhubung ke komputer, dinyalakan menggunakan sakelar di sisi kiri layar, dan berada dalam mode unggah. Lampu hijau di bagian bawah harus menyala dan lampu biru harus berkedip berdenyut. Jika kesalahan masih muncul, tarik sakelar nyala//mati ke bawah dua kali dengan cepat untuk memaksa Wio Terminal masuk ke mode unggah, lalu coba unggah lagi.

PlatformIO memiliki Serial Monitor yang dapat memantau data yang dikirim melalui kabel USB dari Wio Terminal. Fitur ini memungkinkan Anda memantau data yang dikirim oleh perintah `Serial.println("Hello World");` .

1. Buka palet perintah VS Code

1. Ketik `PlatformIO Serial` untuk mencari opsi Serial Monitor, lalu pilih *PlatformIO: Serial Monitor*

    ![Opsi Serial Monitor PlatformIO di palet perintah](../../../../../translated_images/id/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    Terminal baru akan terbuka, dan data yang dikirim melalui port serial akan dialirkan ke terminal ini:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` akan mencetak ke serial monitor setiap 5 detik.

> 💁 Anda dapat menemukan kode ini di folder [kode/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) .

😀 Program 'Hello World' Anda berhasil!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->