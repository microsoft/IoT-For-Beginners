# Tangkap imej - Wio Terminal

Dalam bahagian pelajaran ini, anda akan menambahkan kamera pada Wio Terminal anda dan menangkap imej dengannya.

## Perkakasan

Wio Terminal memerlukan kamera.

Kamera yang akan anda gunakan ialah [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). Kamera 2 megapiksel ini berasaskan sensor imej OV2640. Kamera ini berkomunikasi melalui antara muka SPI untuk menangkap imej dan menggunakan I<sup>2</sup>C untuk mengkonfigurasi sensor.

## Sambungkan kamera

ArduCam tidak mempunyai soket Grove. Sebaliknya, ia bersambung kepada bas SPI dan I<sup>2</sup>C melalui pin GPIO pada Wio Terminal.

### Tugasan - sambungkan kamera

Sambungkan kamera.

![Sensor ArduCam](../../../../../translated_images/ms/arducam.20e4e4cbb2682965.webp)

1. Pin pada bahagian bawah ArduCam perlu disambungkan kepada pin GPIO pada Wio Terminal. Untuk memudahkan anda mencari pin yang betul, pasangkan pelekat pin GPIO yang disertakan bersama Wio Terminal di sekeliling pin:

    ![Wio Terminal dengan pelekat pin GPIO terpasang](../../../../../translated_images/ms/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. Gunakan wayar pelompat untuk membuat sambungan berikut:

    | Pin ArduCAM | Pin Wio Terminal | Perihalan                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | Pemilihan Cip SPI                         |
    | MOSI        | 19 (SPI_MOSI)    | Output Pengawal SPI, Input Peranti |
    | MISO        | 21 (SPI_MISO)    | Input Pengawal SPI, Output Peranti |
    | SCK         | 23 (SPI_SCLK)    | Jam Bersiri SPI                        |
    | GND         | 6 (GND)          | Bumi - 0V                             |
    | VCC         | 4 (5V)           | Bekalan kuasa 5V                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C Data Bersiri              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C Jam Bersiri             |

    ![Wio Terminal disambungkan kepada ArduCam dengan wayar pelompat](../../../../../translated_images/ms/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    Sambungan GND dan VCC membekalkan kuasa 5V kepada ArduCam. ArduCam beroperasi pada 5V, tidak seperti sensor Grove yang beroperasi pada 3V. Kuasa ini datang terus daripada sambungan USB-C yang membekalkan kuasa kepada peranti.

    > 💁 Untuk sambungan SPI, label pin pada ArduCam dan nama pin Wio Terminal yang digunakan dalam kod masih menggunakan konvensyen penamaan lama. Arahan dalam pelajaran ini akan menggunakan konvensyen penamaan baharu, kecuali apabila nama pin digunakan dalam kod.

1. Kini anda boleh menyambungkan Wio Terminal kepada komputer anda.

## Programkan peranti untuk menyambung kepada kamera

Kini Wio Terminal boleh diprogramkan untuk menggunakan kamera ArduCAM yang disambungkan.

### Tugasan - programkan peranti untuk menyambung kepada kamera

1. Cipta projek Wio Terminal baharu sepenuhnya menggunakan PlatformIO. Namakan projek ini `fruit-quality-detector`. Tambahkan kod dalam `setup` fungsi untuk mengkonfigurasi port bersiri.

1. Tambahkan kod untuk menyambung kepada WiFi, dengan kelayakan WiFi anda dalam fail bernama `config.h`. Jangan lupa tambahkan pustaka yang diperlukan pada fail `platformio.ini` .

1. Pustaka ArduCam tidak tersedia sebagai pustaka Arduino yang boleh dipasang daripada fail `platformio.ini` . Sebaliknya, pustaka ini perlu dipasang daripada kod sumber di halaman GitHub mereka. Anda boleh mendapatkannya dengan salah satu cara berikut:

    * Klon repositori daripada [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * Pergi ke repositori di GitHub pada [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) dan muat turun kod sebagai fail zip daripada butang **Code** itu

1. Anda hanya memerlukan folder `ArduCAM` daripada kod ini. Salin seluruh folder ke dalam folder `lib` dalam projek anda.

    > ⚠️ Seluruh folder mesti disalin supaya kod berada dalam `lib/ArduCam`. Jangan hanya salin kandungan folder `ArduCam` ke dalam folder `lib` , salin keseluruhan folder itu.

1. Kod pustaka ArduCam berfungsi dengan pelbagai jenis kamera. Jenis kamera yang ingin anda gunakan dikonfigurasikan menggunakan bendera pengkompil - ini memastikan pustaka yang dibina sekecil mungkin dengan membuang kod untuk kamera yang tidak anda gunakan. Untuk mengkonfigurasi pustaka bagi kamera OV2640, tambahkan yang berikut pada penghujung fail `platformio.ini` :

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    Ini menetapkan 2 bendera pengkompil:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. Tambahkan fail pengepala ke dalam folder `src` bernama `camera.h`. Fail ini akan mengandungi kod untuk berkomunikasi dengan kamera. Tambahkan kod berikut pada fail ini:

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

    Ini ialah kod peringkat rendah yang mengkonfigurasi kamera menggunakan pustaka ArduCam dan mendapatkan imej apabila diperlukan menggunakan bas SPI. Kod ini khusus untuk ArduCam, jadi anda tidak perlu bimbang tentang cara ia berfungsi buat masa ini.

1. Dalam `main.cpp`, tambahkan kod berikut di bawah pernyataan `include` yang lain untuk memasukkan fail baharu ini dan mencipta tika kelas kamera:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    Ini mencipta `Camera` untuk menyimpan imej sebagai JPEG pada resolusi 640 kali 480. Walaupun resolusi yang lebih tinggi disokong (sehingga 3280x2464), pengelas imej berfungsi dengan imej yang jauh lebih kecil (227x227) jadi tidak perlu menangkap dan menghantar imej yang lebih besar.

1. Tambahkan kod berikut di bawah kod ini untuk mentakrifkan fungsi bagi menyediakan kamera:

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

    Fungsi ini `setupCamera` bermula dengan mengkonfigurasi pin pemilihan cip SPI (`PIN_SPI_SS`) sebagai tinggi, menjadikan Wio Terminal pengawal SPI. Kemudian ia memulakan bas I<sup>2</sup>C dan SPI. Akhir sekali, ia memulakan kelas kamera yang mengkonfigurasi tetapan sensor kamera dan memastikan semuanya disambungkan dengan betul.

1. Panggil fungsi ini pada penghujung fungsi `setup` :

    ```cpp
    setupCamera();
    ```

1. Bina dan muat naik kod ini, kemudian periksa output daripada pemantau bersiri. Jika anda melihat `Error setting up the camera!` maka periksa pendawaian untuk memastikan semua kabel menyambungkan pin yang betul pada ArduCam kepada pin GPIO yang betul pada Wio Terminal, dan semua kabel pelompat terpasang dengan betul.

## Tangkap imej

Kini Wio Terminal boleh diprogramkan untuk menangkap imej apabila butang ditekan.

### Tugasan - tangkap imej

1. Pengawal mikro menjalankan kod anda secara berterusan, jadi tidak mudah untuk mencetuskan sesuatu seperti mengambil foto tanpa bertindak balas terhadap sensor. Wio Terminal mempunyai butang, jadi kamera boleh ditetapkan untuk dicetuskan oleh salah satu butang. Tambahkan kod berikut pada penghujung fungsi `setup` untuk mengkonfigurasi butang C (salah satu daripada tiga butang di bahagian atas, iaitu butang yang paling hampir dengan suis kuasa).

    ![Butang C di bahagian atas yang paling hampir dengan suis kuasa](../../../../../translated_images/ms/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    Mod `INPUT_PULLUP` pada asasnya menyongsangkan input. Contohnya, biasanya butang menghantar isyarat rendah apabila tidak ditekan dan isyarat tinggi apabila ditekan. Apabila ditetapkan kepada `INPUT_PULLUP`, butang menghantar isyarat tinggi apabila tidak ditekan dan isyarat rendah apabila ditekan.

1. Tambahkan fungsi kosong untuk bertindak balas terhadap penekanan butang sebelum fungsi `loop` :

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. Panggil fungsi ini dalam kaedah `loop` apabila butang ditekan:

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

    Kunci ini memeriksa sama ada butang ditekan. Jika ditekan, fungsi `buttonPressed` akan dipanggil dan gelung akan berhenti seketika selama 2 saat. Ini memberi masa untuk melepaskan butang supaya tekanan yang lama tidak dikira dua kali.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. Tambahkan kod berikut pada fungsi `buttonPressed` :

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

    Kod ini memulakan tangkapan kamera dengan memanggil `startCapture`. Perkakasan kamera tidak berfungsi dengan memulangkan data apabila anda memintanya. Sebaliknya, anda menghantar arahan untuk memulakan tangkapan, lalu kamera akan menangkap imej di latar belakang, menukarkannya kepada JPEG dan menyimpannya dalam penimbal setempat pada kamera itu sendiri. Panggilan `captureReady` kemudian memeriksa sama ada tangkapan imej telah selesai.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. Bina dan muat naik kod ini, kemudian periksa output pada pemantau bersiri. Setiap kali anda menekan butang C, imej akan ditangkap dan saiz imej yang dihantar akan dipaparkan pada pemantau bersiri.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    Saiz imej yang berbeza akan berbeza-beza. Imej dimampatkan sebagai JPEG dan saiz fail JPEG bagi resolusi tertentu bergantung pada kandungan imej tersebut.

> 💁 Anda boleh menemui kod ini dalam folder [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) .

😀 Anda telah berjaya menangkap imej dengan Wio Terminal anda.

## Pilihan - sahkan imej kamera menggunakan kad SD

Cara paling mudah untuk melihat imej yang ditangkap oleh kamera adalah dengan menulisnya ke kad SD dalam Wio Terminal, kemudian melihatnya pada komputer anda. Lakukan langkah ini jika anda mempunyai kad microSD tambahan dan slot kad microSD pada komputer anda, atau penyesuai.

Wio Terminal hanya menyokong kad microSD sehingga saiz 16GB. Jika kad SD anda lebih besar, kad itu tidak akan berfungsi.

### Tugasan - sahkan imej kamera menggunakan kad SD

1. Formatkan kad microSD sebagai FAT32 atau exFAT menggunakan aplikasi yang sesuai pada komputer anda (Disk Utility pada macOS, File Explorer pada Windows atau alat baris perintah pada Linux)

1. Masukkan kad microSD ke dalam slot yang terletak betul-betul di bawah suis kuasa. Pastikan kad ditolak masuk sepenuhnya sehingga berbunyi klik dan kekal pada tempatnya. Anda mungkin perlu menolaknya menggunakan kuku atau alat yang nipis.

1. Tambahkan pernyataan include berikut di bahagian atas fail `main.cpp` :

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

    Ini mengkonfigurasi kad SD menggunakan bas SPI.

1. Panggil fungsi ini daripada fungsi `setup` :

    ```cpp
    setupSDCard();
    ```

1. Tambahkan kod berikut di atas fungsi `buttonPressed` :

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

    Ini mentakrifkan pemboleh ubah global untuk kiraan fail. Pemboleh ubah ini digunakan untuk nama fail imej supaya berbilang imej boleh ditangkap dengan nama fail yang bertambah - `1.jpg`, `2.jpg` dan seterusnya.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. Panggil fungsi `saveToSDCard` daripada fungsi `buttonPressed` . Panggilan itu hendaklah dibuat **sebelum** penimbal dipadamkan:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. Bina dan muat naik kod ini, kemudian periksa output pada pemantau bersiri. Setiap kali anda menekan butang C, imej akan ditangkap dan disimpan ke kad SD.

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

1. Matikan kuasa, kemudian keluarkan kad microSD dengan menolaknya sedikit ke dalam dan melepaskannya; kad itu akan terkeluar. Anda mungkin perlu menggunakan alat yang nipis untuk melakukannya. Masukkan kad microSD ke dalam komputer anda untuk melihat imej.

    ![Gambar pisang yang ditangkap menggunakan ArduCam](../../../../../translated_images/ms/banana-arducam.be1b32d4267a8194.webp)

    > 💁 Mungkin perlu beberapa tangkapan imej sebelum imbangan putih kamera dilaraskan. Anda akan menyedarinya daripada warna imej yang ditangkap; beberapa imej pertama mungkin kelihatan berwarna pelik. Anda boleh mengatasinya dengan mengubah kod supaya beberapa imej ditangkap tetapi diabaikan dalam fungsi `setup` .

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Penafian**:
Dokumen ini telah diterjemahkan menggunakan perkhidmatan terjemahan AI [Co-op Translator](https://github.com/Azure/co-op-translator). Walaupun kami berusaha untuk ketepatan, sila ambil maklum bahawa terjemahan automatik mungkin mengandungi kesilapan atau ketidaktepatan. Dokumen asal dalam bahasa asalnya harus dianggap sebagai sumber yang sahih. Untuk maklumat penting, terjemahan oleh manusia profesional adalah disyorkan. Kami tidak bertanggungjawab terhadap sebarang salah faham atau salah tafsir yang timbul daripada penggunaan terjemahan ini.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->