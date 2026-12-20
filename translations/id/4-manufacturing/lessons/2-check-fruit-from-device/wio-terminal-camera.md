# Mengambil gambar - Wio Terminal

Pada bagian pelajaran ini, Anda akan menambahkan kamera ke Wio Terminal dan mengambil gambar dengannya.

## Perangkat keras

Wio Terminal memerlukan kamera.

Kamera yang akan Anda gunakan adalah [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). Kamera 2 megapiksel ini menggunakan sensor gambar OV2640. Kamera berkomunikasi melalui antarmuka SPI untuk mengambil gambar, dan menggunakan I<sup>2</sup>C untuk mengonfigurasi sensor.

## Menghubungkan kamera

ArduCam tidak memiliki soket Grove. Sebagai gantinya, kamera ini terhubung ke bus SPI dan I<sup>2</sup>C melalui pin GPIO pada Wio Terminal.

### Tugas - menghubungkan kamera

Hubungkan kamera.

![Sensor ArduCam](../../../../../translated_images/id/arducam.20e4e4cbb2682965.webp)

1. Pin di bagian bawah ArduCam perlu dihubungkan ke pin GPIO pada Wio Terminal. Agar pin yang tepat lebih mudah ditemukan, pasang stiker pin GPIO yang disertakan bersama Wio Terminal di sekitar pin:

    ![Wio Terminal dengan stiker pin GPIO terpasang](../../../../../translated_images/id/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. Gunakan kabel jumper untuk membuat sambungan berikut:

    | Pin ArduCAM | Pin Wio Terminal | Deskripsi                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | Pemilih Chip SPI                         |
    | MOSI        | 19 (SPI_MOSI)    | Keluaran Pengontrol SPI, Masukan Periferal |
    | MISO        | 21 (SPI_MISO)    | Masukan Pengontrol SPI, Keluaran Periferal |
    | SCK         | 23 (SPI_SCLK)    | Clock Serial SPI                        |
    | GND         | 6 (GND)          | Ground - 0V                             |
    | VCC         | 4 (5V)           | Catu daya 5V                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C Data Serial              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C Clock Serial             |

    ![Wio Terminal terhubung ke ArduCam dengan kabel jumper](../../../../../translated_images/id/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    Sambungan GND dan VCC menyediakan catu daya 5V untuk ArduCam. ArduCam beroperasi pada 5V, tidak seperti sensor Grove yang beroperasi pada 3V. Daya ini berasal langsung dari sambungan USB-C yang memberi daya pada perangkat.

    > 💁 Untuk sambungan SPI, label pin pada ArduCam dan nama pin Wio Terminal yang digunakan dalam kode masih memakai konvensi penamaan lama. Petunjuk dalam pelajaran ini akan menggunakan konvensi penamaan baru, kecuali saat nama pin digunakan dalam kode.

1. Sekarang Anda dapat menghubungkan Wio Terminal ke komputer.

## Memprogram perangkat agar terhubung ke kamera

Sekarang Wio Terminal dapat diprogram untuk menggunakan kamera ArduCAM yang terpasang.

### Tugas - memprogram perangkat agar terhubung ke kamera

1. Buat proyek Wio Terminal baru menggunakan PlatformIO. Beri nama proyek ini `fruit-quality-detector`. Tambahkan kode ke dalam `setup` fungsi untuk mengonfigurasi port serial.

1. Tambahkan kode untuk terhubung ke WiFi, dengan kredensial WiFi Anda di file bernama `config.h`. Jangan lupa menambahkan pustaka yang diperlukan ke file `platformio.ini` .

1. Pustaka ArduCam tidak tersedia sebagai pustaka Arduino yang dapat dipasang dari file `platformio.ini` . Sebagai gantinya, pustaka ini perlu dipasang dari kode sumber di halaman GitHub mereka. Anda dapat memperolehnya dengan cara:

    * Mengkloning repositori dari [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * Membuka repositori di GitHub melalui [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) dan mengunduh kode sebagai file zip dari tombol **Code** .

1. Anda hanya memerlukan folder `ArduCAM` dari kode ini. Salin seluruh folder ke folder `lib` di proyek Anda.

    > ⚠️ Seluruh folder harus disalin, sehingga kodenya berada di `lib/ArduCam`. Jangan hanya menyalin isi folder `ArduCam` ke dalam folder `lib` , salin seluruh folder.

1. Kode pustaka ArduCam berfungsi untuk beberapa jenis kamera. Jenis kamera yang ingin Anda gunakan dikonfigurasi menggunakan flag kompiler - ini membuat pustaka hasil build sekecil mungkin dengan menghapus kode untuk kamera yang tidak digunakan. Untuk mengonfigurasi pustaka bagi kamera OV2640, tambahkan berikut ini di akhir file `platformio.ini` :

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    Ini menetapkan 2 flag kompiler:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. Tambahkan file header ke folder `src` bernama `camera.h`. File ini akan berisi kode untuk berkomunikasi dengan kamera. Tambahkan kode berikut ke file ini:

    ```cpp
    #pragma once
    
    #include <ArduCAM.h>
    #include <Wire.h>
    
    class Camera
    {
    public:
        Camera(int format, int image_size) : _arducam(OV2640, PIN_SPI_SS)
        {
            _format = format;
            _image_size = image_size;
        }
    
        bool init()
        {
            // Reset the CPLD
            _arducam.write_reg(0x07, 0x80);
            delay(100);
    
            _arducam.write_reg(0x07, 0x00);
            delay(100);
    
            // Check if the ArduCAM SPI bus is OK
            _arducam.write_reg(ARDUCHIP_TEST1, 0x55);
            if (_arducam.read_reg(ARDUCHIP_TEST1) != 0x55)
            {
                return false;
            }
                
            // Change MCU mode
            _arducam.set_mode(MCU2LCD_MODE);
    
            uint8_t vid, pid;
    
            // Check if the camera module type is OV2640
            _arducam.wrSensorReg8_8(0xff, 0x01);
            _arducam.rdSensorReg8_8(OV2640_CHIPID_HIGH, &vid);
            _arducam.rdSensorReg8_8(OV2640_CHIPID_LOW, &pid);
            if ((vid != 0x26) && ((pid != 0x41) || (pid != 0x42)))
            {
                return false;
            }
            
            _arducam.set_format(_format);
            _arducam.InitCAM();
            _arducam.OV2640_set_JPEG_size(_image_size);
            _arducam.OV2640_set_Light_Mode(Auto);
            _arducam.OV2640_set_Special_effects(Normal);
            delay(1000);
    
            return true;
        }
    
        void startCapture()
        {
            _arducam.flush_fifo();
            _arducam.clear_fifo_flag();
            _arducam.start_capture();
        }
    
        bool captureReady()
        {
            return _arducam.get_bit(ARDUCHIP_TRIG, CAP_DONE_MASK);
        }
    
        bool readImageToBuffer(byte **buffer, uint32_t &buffer_length)
        {
            if (!captureReady()) return false;
    
            // Get the image file length
            uint32_t length = _arducam.read_fifo_length();
            buffer_length = length;
    
            if (length >= MAX_FIFO_SIZE)
            {
                return false;
            }
            if (length == 0)
            {
                return false;
            }
    
            // create the buffer
            byte *buf = new byte[length];
    
            uint8_t temp = 0, temp_last = 0;
            int i = 0;
            uint32_t buffer_pos = 0;
            bool is_header = false;
    
            _arducam.CS_LOW();
            _arducam.set_fifo_burst();
            
            while (length--)
            {
                temp_last = temp;
                temp = SPI.transfer(0x00);
                //Read JPEG data from FIFO
                if ((temp == 0xD9) && (temp_last == 0xFF)) //If find the end ,break while,
                {
                    buf[buffer_pos] = temp;
    
                    buffer_pos++;
                    i++;
                    
                    _arducam.CS_HIGH();
                }
                if (is_header == true)
                {
                    //Write image data to buffer if not full
                    if (i < 256)
                    {
                        buf[buffer_pos] = temp;
                        buffer_pos++;
                        i++;
                    }
                    else
                    {
                        _arducam.CS_HIGH();
    
                        i = 0;
                        buf[buffer_pos] = temp;
    
                        buffer_pos++;
                        i++;
    
                        _arducam.CS_LOW();
                        _arducam.set_fifo_burst();
                    }
                }
                else if ((temp == 0xD8) & (temp_last == 0xFF))
                {
                    is_header = true;
    
                    buf[buffer_pos] = temp_last;
                    buffer_pos++;
                    i++;
    
                    buf[buffer_pos] = temp;
                    buffer_pos++;
                    i++;
                }
            }
            
            _arducam.clear_fifo_flag();
    
            _arducam.set_format(_format);
            _arducam.InitCAM();
            _arducam.OV2640_set_JPEG_size(_image_size);
    
            // return the buffer
            *buffer = buf;
        }
    
    private:
        ArduCAM _arducam;
        int _format;
        int _image_size;
    };
    ```

    Ini adalah kode tingkat rendah yang mengonfigurasi kamera menggunakan pustaka ArduCam dan mengambil gambar saat diperlukan melalui bus SPI. Kode ini sangat khusus untuk ArduCam, jadi Anda tidak perlu khawatir tentang cara kerjanya untuk saat ini.

1. Di dalam `main.cpp`, tambahkan kode berikut di bawah pernyataan `include` lainnya untuk menyertakan file baru ini dan membuat instance kelas kamera:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    Ini membuat `Camera` yang menyimpan gambar sebagai JPEG dengan resolusi 640 x 480. Meskipun resolusi yang lebih tinggi didukung (hingga 3280x2464), pengklasifikasi gambar bekerja dengan gambar yang jauh lebih kecil (227x227) sehingga tidak perlu mengambil dan mengirim gambar yang lebih besar.

1. Tambahkan kode berikut di bawah ini untuk menentukan fungsi yang menyiapkan kamera:

    ```cpp
    void setupCamera()
    {
        pinMode(PIN_SPI_SS, OUTPUT);
        digitalWrite(PIN_SPI_SS, HIGH);
    
        Wire.begin();
        SPI.begin();
    
        if (!camera.init())
        {
            Serial.println("Error setting up the camera!");
        }
    }
    ```

    Fungsi `setupCamera` ini dimulai dengan mengatur pin pemilih chip SPI (`PIN_SPI_SS`) ke nilai tinggi, sehingga Wio Terminal menjadi pengontrol SPI. Lalu, fungsi ini memulai bus I<sup>2</sup>C dan SPI. Terakhir, fungsi ini menginisialisasi kelas kamera, yang mengonfigurasi pengaturan sensor kamera dan memastikan semuanya terhubung dengan benar.

1. Panggil fungsi ini di akhir fungsi `setup` :

    ```cpp
    setupCamera();
    ```

1. Build dan unggah kode ini, lalu periksa keluaran dari monitor serial. Jika Anda melihat `Error setting up the camera!` maka periksa kabel untuk memastikan semua kabel menghubungkan pin yang benar pada ArduCam ke pin GPIO yang benar pada Wio Terminal, dan semua kabel jumper terpasang dengan baik.

## Mengambil gambar

Sekarang Wio Terminal dapat diprogram untuk mengambil gambar saat tombol ditekan.

### Tugas - mengambil gambar

1. Mikrokontroler menjalankan kode Anda secara terus-menerus, sehingga tidak mudah memicu sesuatu seperti pengambilan foto tanpa merespons sensor. Wio Terminal memiliki tombol, jadi kamera dapat diatur agar dipicu oleh salah satu tombol tersebut. Tambahkan kode berikut di akhir fungsi `setup` untuk mengonfigurasi tombol C (salah satu dari tiga tombol di bagian atas, yaitu yang paling dekat dengan sakelar daya).

    ![Tombol C di bagian atas yang paling dekat dengan sakelar daya](../../../../../translated_images/id/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    Mode `INPUT_PULLUP` pada dasarnya membalik masukan. Biasanya, tombol mengirim sinyal rendah saat tidak ditekan dan sinyal tinggi saat ditekan. Jika diatur ke `INPUT_PULLUP`, tombol akan mengirim sinyal tinggi saat tidak ditekan dan sinyal rendah saat ditekan.

1. Tambahkan fungsi kosong untuk merespons penekanan tombol sebelum fungsi `loop` :

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. Panggil fungsi ini dalam metode `loop` saat tombol ditekan:

    ```cpp
    void loop()
    {
        if (digitalRead(WIO_KEY_C) == LOW)
        {
            buttonPressed();
            delay(2000);
        }
    
        delay(200);
    }
    ```

    Kode ini memeriksa apakah tombol ditekan. Jika ditekan, fungsi `buttonPressed` akan dipanggil, lalu perulangan ditunda selama 2 detik. Ini memberi waktu agar tombol dilepas sehingga penekanan lama tidak tercatat dua kali.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. Tambahkan kode berikut ke fungsi `buttonPressed` :

    ```cpp
    camera.startCapture();
 
    while (!camera.captureReady())
        delay(100);

    Serial.println("Image captured");

    byte *buffer;
    uint32_t length;

    if (camera.readImageToBuffer(&buffer, length))
    {
        Serial.print("Image read to buffer with length ");
        Serial.println(length);

        delete(buffer);
    }
    ```

    Kode ini memulai pengambilan gambar oleh kamera dengan memanggil `startCapture`. Perangkat keras kamera tidak bekerja dengan mengembalikan data saat Anda memintanya. Sebagai gantinya, Anda mengirim instruksi untuk mulai mengambil gambar, lalu kamera bekerja di latar belakang untuk mengambil gambar, mengubahnya menjadi JPEG, dan menyimpannya dalam buffer lokal di kamera itu sendiri. Pemanggilan `captureReady` kemudian memeriksa apakah pengambilan gambar telah selesai.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. Build dan unggah kode ini, lalu periksa keluaran di monitor serial. Setiap kali Anda menekan tombol C, gambar akan diambil dan ukuran gambar akan ditampilkan di monitor serial.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    Ukuran gambar yang berbeda akan berbeda-beda. Gambar dikompresi sebagai JPEG, dan ukuran file JPEG untuk resolusi tertentu bergantung pada isi gambar.

> 💁 Anda dapat menemukan kode ini di folder [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) .

😀 Anda telah berhasil mengambil gambar menggunakan Wio Terminal.

## Opsional - memverifikasi gambar kamera menggunakan kartu SD

Cara termudah untuk melihat gambar yang diambil kamera adalah dengan menyimpannya ke kartu SD di Wio Terminal, lalu melihatnya di komputer. Lakukan langkah ini jika Anda memiliki kartu microSD cadangan dan slot kartu microSD di komputer, atau sebuah adaptor.

Wio Terminal hanya mendukung kartu microSD hingga ukuran 16GB. Kartu SD yang lebih besar tidak akan berfungsi.

### Tugas - memverifikasi gambar kamera menggunakan kartu SD

1. Format kartu microSD sebagai FAT32 atau exFAT menggunakan aplikasi yang sesuai di komputer Anda (Disk Utility di macOS, File Explorer di Windows, atau alat baris perintah di Linux)

1. Masukkan kartu microSD ke slot tepat di bawah sakelar daya. Pastikan kartu masuk sepenuhnya hingga terdengar bunyi klik dan tetap pada tempatnya. Anda mungkin perlu mendorongnya dengan kuku atau alat tipis.

1. Tambahkan pernyataan include berikut di bagian atas file `main.cpp` :

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. Tambahkan fungsi berikut sebelum fungsi `setup` :

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    Fungsi ini mengonfigurasi kartu SD menggunakan bus SPI.

1. Panggil fungsi ini dari fungsi `setup` :

    ```cpp
    setupSDCard();
    ```

1. Tambahkan kode berikut di atas fungsi `buttonPressed` :

    ```cpp
    int fileNum = 1;

    void saveToSDCard(byte *buffer, uint32_t length)
    {
        char buff[16];
        sprintf(buff, "%d.jpg", fileNum);
        fileNum++;
    
        File outFile = SD.open(buff, FILE_WRITE );
        outFile.write(buffer, length);
        outFile.close();

        Serial.print("Image written to file ");
        Serial.println(buff);
    }
    ```

    Kode ini menentukan variabel global untuk menghitung jumlah file. Variabel ini digunakan untuk nama file gambar agar beberapa gambar dapat diambil dengan nama file yang bertambah - `1.jpg`, `2.jpg` dan seterusnya.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. Panggil fungsi `saveToSDCard` dari fungsi `buttonPressed` . Pemanggilan ini harus dilakukan **sebelum** buffer dihapus:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. Build dan unggah kode ini, lalu periksa keluaran di monitor serial. Setiap kali Anda menekan tombol C, gambar akan diambil dan disimpan ke kartu SD.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 16392
    Image written to file 1.jpg
    Image captured
    Image read to buffer with length 14344
    Image written to file 2.jpg
    ```

1. Matikan daya kartu microSD, lalu keluarkan dengan mendorongnya sedikit ke dalam dan melepaskannya; kartu akan terdorong keluar. Anda mungkin perlu menggunakan alat tipis. Masukkan kartu microSD ke komputer untuk melihat gambar.

    ![Foto pisang yang diambil menggunakan ArduCam](../../../../../translated_images/id/banana-arducam.be1b32d4267a8194.webp)

    > 💁 Kamera mungkin memerlukan beberapa kali pengambilan gambar agar keseimbangan putihnya menyesuaikan. Anda akan melihatnya dari warna gambar yang diambil; beberapa gambar pertama mungkin tampak memiliki warna yang kurang tepat. Anda selalu dapat mengatasinya dengan mengubah kode agar mengambil beberapa gambar yang diabaikan di dalam fungsi `setup` .

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan layanan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Meskipun kami berupaya untuk mencapai akurasi, harap diketahui bahwa terjemahan otomatis mungkin mengandung kesalahan atau ketidakakuratan. Dokumen asli dalam bahasa aslinya harus dianggap sebagai sumber yang sah. Untuk informasi penting, disarankan menggunakan terjemahan profesional oleh manusia. Kami tidak bertanggung jawab atas kesalahpahaman atau penafsiran yang keliru yang timbul dari penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->