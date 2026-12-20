# Wio Terminal

Terminal [Wio Terminal daripada Seeed Studios](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) ialah mikropengawal yang serasi dengan Arduino, dilengkapi WiFi serta beberapa penderia dan penggerak terbina dalam, di samping port untuk menambah lebih banyak penderia dan penggerak menggunakan ekosistem perkakasan yang dipanggil [Grove](https://www.seeedstudio.com/category/Grove-c-1003.html).

![Wio Terminal daripada Seeed Studios](../../../../../translated_images/ms/wio-terminal.b8299ee16587db9a.webp)

## Persediaan

Untuk menggunakan Wio Terminal anda, anda perlu memasang beberapa perisian percuma pada komputer anda. Anda juga perlu mengemas kini perisian tegar Wio Terminal sebelum anda boleh menyambungkannya ke WiFi.

### Tugas - persediaan

Pasang perisian yang diperlukan dan kemas kini perisian tegar.

1. Pasang Visual Studio Code (VS Code). Inilah editor yang akan anda gunakan untuk menulis kod peranti anda dalam C/C++. Rujuk [dokumentasi VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) untuk mendapatkan arahan memasang VS Code.

    > 💁 Satu lagi IDE yang popular untuk pembangunan Arduino ialah [Arduino IDE](https://www.arduino.cc/en/software). Jika anda sudah biasa menggunakan alat ini, anda boleh menggunakannya sebagai ganti VS Code dan PlatformIO, tetapi pelajaran ini akan memberikan arahan berdasarkan penggunaan VS Code.

1. Pasang sambungan PlatformIO VS Code. Sambungan ini untuk VS Code dan menyokong pengaturcaraan mikropengawal dalam C/C++. Rujuk [dokumentasi sambungan PlatformIO](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=platformio.platformio-ide) untuk mendapatkan arahan memasang sambungan ini dalam VS Code. Sambungan ini bergantung pada sambungan Microsoft C/C++ untuk berfungsi dengan kod C dan C++, dan sambungan C/C++ dipasang secara automatik apabila anda memasang PlatformIO.

1. Sambungkan Wio Terminal anda ke komputer. Wio Terminal mempunyai port USB-C di bahagian bawah dan port ini perlu disambungkan ke port USB pada komputer anda. Wio Terminal disertakan dengan kabel USB-C ke USB-A, tetapi jika komputer anda hanya mempunyai port USB-C, anda perlu mendapatkan kabel USB-C atau penyesuai USB-A ke USB-C.

1. Ikuti arahan dalam [dokumentasi Gambaran Keseluruhan WiFi Wiki Wio Terminal](https://wiki.seeedstudio.com/Wio-Terminal-Network-Overview/) untuk menyediakan Wio Terminal anda dan mengemas kini perisian tegar.

## Helo dunia

Apabila mula menggunakan bahasa pengaturcaraan atau teknologi baharu, sudah menjadi kebiasaan untuk mencipta aplikasi 'Hello World' - aplikasi kecil yang memaparkan sesuatu seperti teks `"Hello World"` untuk menunjukkan bahawa semua alat telah dikonfigurasikan dengan betul.

Aplikasi Hello World untuk Wio Terminal akan memastikan Visual Studio Code telah dipasang dengan betul bersama PlatformIO dan disediakan untuk pembangunan mikropengawal.

### Cipta projek PlatformIO

Langkah pertama ialah mencipta projek baharu menggunakan PlatformIO yang dikonfigurasikan untuk Wio Terminal.

#### Tugas - cipta projek PlatformIO

Cipta projek PlatformIO.

1. Sambungkan Wio Terminal ke komputer anda

1. Lancarkan VS Code

1. Ikon PlatformIO akan berada pada bar menu sisi:

    ![Pilihan menu PlatformIO](../../../../../translated_images/ms/vscode-platformio-menu.297be26b9733e5c4.webp)

    Pilih item menu ini, kemudian pilih *Laman Utama PIO -> Buka*

    ![Pilihan buka PlatformIO](../../../../../translated_images/ms/vscode-platformio-home-open.3f9a41bfd3f4da1c.webp)

1. Pada skrin alu-aluan, pilih butang **+ Projek Baharu** butang

    ![Butang projek baharu](../../../../../translated_images/ms/vscode-platformio-welcome-new-button.ba6fc8a4c7b78cc8.webp)

1. Konfigurasikan projek dalam *Wizard Projek*:

    1. Namakan projek anda `nightlight`

    1. Daripada menu lungsur *Papan* , taip `WIO` untuk menapis papan, kemudian pilih *Seeeduino Wio Terminal*

    1. Biarkan *Rangka kerja* sebagai *Arduino*

    1. Sama ada biarkan kotak pilihan *Gunakan lokasi lalai* ditandakan, atau nyahpilihnya dan pilih lokasi untuk projek anda

    1. Pilih butang **Selesai** butang

    ![Wizard projek yang telah dilengkapkan](../../../../../translated_images/ms/vscode-platformio-nightlight-project-wizard.5c64db4da6037420.webp)

    PlatformIO akan memuat turun komponen yang diperlukan untuk menyusun kod bagi Wio Terminal dan mencipta projek anda. Proses ini mungkin mengambil masa beberapa minit.

### Terokai projek PlatformIO

Penjelajah VS Code akan memaparkan beberapa fail dan folder yang dicipta oleh wizard PlatformIO.

#### Folder

* `.pio` - folder ini mengandungi data sementara yang diperlukan oleh PlatformIO, seperti pustaka atau kod yang telah disusun. Folder ini akan dicipta semula secara automatik jika dipadamkan, dan anda tidak perlu menambahkannya pada kawalan kod sumber jika anda berkongsi projek di tapak seperti GitHub.
* `.vscode` - folder ini mengandungi konfigurasi yang digunakan oleh PlatformIO dan VS Code. Folder ini akan dicipta semula secara automatik jika dipadamkan, dan anda tidak perlu menambahkannya pada kawalan kod sumber jika anda berkongsi projek di tapak seperti GitHub.
* `include` - folder ini digunakan untuk fail pengepala luaran yang diperlukan apabila menambahkan pustaka tambahan pada kod anda. Anda tidak akan menggunakan folder ini dalam mana-mana pelajaran ini.
* `lib` - folder ini digunakan untuk pustaka luaran yang ingin anda panggil daripada kod anda. Anda tidak akan menggunakan folder ini dalam mana-mana pelajaran ini.
* `src` - folder ini mengandungi kod sumber utama untuk aplikasi anda. Pada mulanya, folder ini akan mengandungi satu fail sahaja - `main.cpp`.
* `test` - folder ini digunakan untuk meletakkan sebarang ujian unit bagi kod anda

#### Fail

* `main.cpp` - fail ini dalam folder `src` mengandungi titik masuk untuk aplikasi anda. Buka fail ini dan anda akan melihat kod berikut:

    ```cpp
    #include <Arduino.h>
    
    void setup() {
      // put your setup code here, to run once:
    }
    
    void loop() {
      // put your main code here, to run repeatedly:
    }
    ```

    Apabila peranti dimulakan, rangka kerja Arduino akan menjalankan fungsi `setup` sekali, kemudian menjalankan fungsi `loop` berulang kali sehingga peranti dimatikan.

* `.gitignore` - fail ini menyenaraikan fail dan direktori yang perlu diabaikan apabila kod anda ditambahkan pada kawalan kod sumber git, contohnya semasa memuat naiknya ke repositori di GitHub.

* `platformio.ini` - fail ini mengandungi konfigurasi untuk peranti dan aplikasi anda. Buka fail ini dan anda akan melihat kod berikut:

    ```ini
    [env:seeed_wio_terminal]
    platform = atmelsam
    board = seeed_wio_terminal
    framework = arduino
    ```

    Bahagian `[env:seeed_wio_terminal]` mengandungi konfigurasi untuk Wio Terminal. Anda boleh mempunyai berbilang bahagian `env` supaya kod anda boleh disusun untuk berbilang papan.

    The other values match the configuration from the project wizard:

  * `platform = atmelsam` menentukan perkakasan yang digunakan oleh Wio Terminal (mikropengawal berasaskan ATSAMD51)
  * `board = seeed_wio_terminal` menentukan jenis papan mikropengawal (Wio Terminal)
  * `framework = arduino` menentukan bahawa projek ini menggunakan rangka kerja Arduino.

### Tulis aplikasi Hello World

Kini anda sudah bersedia untuk menulis aplikasi Hello World.

#### Tugas - tulis aplikasi Hello World

Tulis aplikasi Hello World.

1. Buka fail `main.cpp` dalam VS Code

1. Ubah kod supaya sepadan dengan yang berikut:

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

    Fungsi `setup` memulakan sambungan ke port bersiri - dalam kes ini, port USB yang digunakan untuk menyambungkan Wio Terminal ke komputer anda. Parameternya `9600` ialah [kadar baud](https://wikipedia.org/wiki/Symbol_rate) (juga dikenali sebagai kadar simbol), atau kelajuan penghantaran data melalui port bersiri dalam bit sesaat. Tetapan ini bermaksud 9,600 bit (0 dan 1) data dihantar setiap saat. Selepas itu, fungsi ini menunggu sehingga port bersiri sedia.

    The `loop` function sends the line `Hello World!` to the serial port, so the characters of `Hello World!` along with a new line character. It then sleeps for 5,000 milliseconds or 5 seconds. After the `loop` ends, it is run again, and again, and so on all the time the microcontroller is powered on.

1. Tetapkan Wio Terminal anda kepada mod muat naik. Anda perlu melakukan ini setiap kali anda memuat naik kod baharu ke peranti:

    1. Tarik suis kuasa ke bawah dua kali dengan pantas - suis itu akan kembali ke kedudukan hidup setiap kali.

    1. Periksa LED status biru di sebelah kanan port USB. LED itu sepatutnya berkelip berdenyut.
    
    [![Video yang menunjukkan cara menetapkan Wio Terminal kepada mod muat naik](https://img.youtube.com/vi/LeKU_7zLRrQ/0.jpg)](https://youtu.be/LeKU_7zLRrQ)
    
    Klik imej di atas untuk menonton video yang menunjukkan cara melakukannya.

1. Bina dan muat naik kod ke Wio Terminal

    1. Buka palet arahan VS Code

    1. Taip `PlatformIO Upload` untuk mencari pilihan muat naik, kemudian pilih *PlatformIO: Muat Naik*

        ![Pilihan muat naik PlatformIO dalam palet arahan](../../../../../translated_images/ms/vscode-platformio-upload-command-palette.9e0f49cf80d1f1c3.webp)

        PlatformIO akan membina kod secara automatik jika perlu sebelum memuat naiknya.

    1. Kod akan disusun dan dimuat naik ke Wio Terminal

        > 💁 Jika anda menggunakan macOS, pemberitahuan tentang *CAKERA TIDAK DILUAR PASANG DENGAN BETUL* akan dipaparkan. Hal ini kerana Wio Terminal dipasang sebagai pemacu semasa proses pemancaran, lalu diputuskan sambungannya apabila kod yang disusun ditulis ke peranti. Anda boleh mengabaikan pemberitahuan ini.

    ⚠️ Jika anda mendapat ralat bahawa port muat naik tidak tersedia, pastikan dahulu Wio Terminal disambungkan ke komputer anda, dihidupkan menggunakan suis di sebelah kiri skrin dan ditetapkan kepada mod muat naik. Lampu hijau di bahagian bawah sepatutnya menyala dan lampu biru sepatutnya berkelip berdenyut. Jika ralat masih berlaku, tarik suis hidup/mati ke bawah dua kali dengan pantas sekali lagi untuk memaksa Wio Terminal memasuki mod muat naik, kemudian cuba muat naik sekali lagi.

PlatformIO mempunyai Pemantau Bersiri yang boleh memantau data yang dihantar melalui kabel USB daripada Wio Terminal. Ini membolehkan anda memantau data yang dihantar oleh arahan `Serial.println("Hello World");` .

1. Buka palet arahan VS Code

1. Taip `PlatformIO Serial` untuk mencari pilihan Pemantau Bersiri, kemudian pilih *PlatformIO: Pemantau Bersiri*

    ![Pilihan Pemantau Bersiri PlatformIO dalam palet arahan](../../../../../translated_images/ms/vscode-platformio-serial-monitor-command-palette.b348ec841b8a1c14.webp)

    Terminal baharu akan dibuka dan data yang dihantar melalui port bersiri akan disalurkan ke terminal ini:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Hello World
    Hello World
    ```

    `Hello World` akan mencetak pada pemantau bersiri setiap 5 saat.

> 💁 Anda boleh menemui kod ini dalam folder [kod/wio-terminal](../../../../../1-getting-started/lessons/1-introduction-to-iot/code/wio-terminal) .

😀 Program 'Hello World' anda berjaya!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->