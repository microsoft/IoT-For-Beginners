# Görüntü yakalama - Wio Terminal

Bu ders bölümünde Wio Terminal'inize bir kamera ekleyecek ve kamerayla görüntüler yakalayacaksınız.

## Donanım

Wio Terminal için bir kamera gerekir.

Kullanacağınız kamera bir [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/)kamerasıdır. OV2640 görüntü sensörünü temel alan 2 megapiksellik bir kameradır. Görüntü yakalamak için SPI arabirimi üzerinden iletişim kurar ve sensörü yapılandırmak için I<sup>2</sup>C kullanır.

## Kamerayı bağlama

ArduCam'de Grove soketi yoktur; bunun yerine Wio Terminal'deki GPIO pinleri üzerinden hem SPI hem de I<sup>2</sup>C veriyollarına bağlanır.

### Görev - kamerayı bağlama

Kamerayı bağlayın.

![Bir ArduCam sensörü](../../../../../translated_images/tr/arducam.20e4e4cbb2682965.webp)

1. ArduCam'in tabanındaki pinlerin Wio Terminal'deki GPIO pinlerine bağlanması gerekir. Doğru pinleri bulmayı kolaylaştırmak için Wio Terminal ile birlikte gelen GPIO pin etiketini pinlerin çevresine yapıştırın:

    ![GPIO pin etiketi yapıştırılmış Wio Terminal](../../../../../translated_images/tr/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. Jumper kabloları kullanarak aşağıdaki bağlantıları yapın:

    | ArduCAM pini | Wio Terminal pini | Açıklama                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | SPI Çip Seçimi                         |
    | MOSI        | 19 (SPI_MOSI)    | SPI Denetleyici Çıkışı, Çevre Birimi Girişi |
    | MISO        | 21 (SPI_MISO)    | SPI Denetleyici Girişi, Çevre Birimi Çıkışı |
    | SCK         | 23 (SPI_SCLK)    | SPI Seri Saati                        |
    | GND         | 6 (GND)          | Toprak - 0V                             |
    | VCC         | 4 (5V)           | 5V güç kaynağı                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C Seri Verisi              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C Seri Saati             |

    ![Jumper kablolarıyla ArduCam'e bağlanmış Wio Terminal](../../../../../translated_images/tr/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    GND ve VCC bağlantıları ArduCam'e 5V güç sağlar. Grove sensörleri 3V ile çalışırken ArduCam 5V ile çalışır. Bu güç, cihaza güç veren USB-C bağlantısından doğrudan gelir.

    > 💁 SPI bağlantısı için ArduCam'deki pin etiketleri ve kodda kullanılan Wio Terminal pin adları hâlâ eski adlandırma kuralını kullanır. Bu dersteki yönergelerde, pin adlarının kodda kullanıldığı durumlar dışında yeni adlandırma kuralı kullanılacaktır.

1. Artık Wio Terminal'i bilgisayarınıza bağlayabilirsiniz.

## Cihaza kameraya bağlanacak şekilde program yazma

Artık Wio Terminal, bağlı ArduCAM kamerayı kullanacak şekilde programlanabilir.

### Görev - cihaza kameraya bağlanacak şekilde program yazma

1. PlatformIO kullanarak yepyeni bir Wio Terminal projesi oluşturun. Projeye şu adı verin: `fruit-quality-detector`. `setup` işlevine seri bağlantı noktasını yapılandıracak kodu ekleyin.

1. WiFi kimlik bilgilerinizi adlı bir dosyaya koyarak WiFi'ye bağlanacak kodu ekleyin: `config.h`. Gerekli kitaplıkları `platformio.ini` dosyasına eklemeyi unutmayın.

1. ArduCam kitaplığı, `platformio.ini` dosyasından yüklenebilen bir Arduino kitaplığı olarak mevcut değildir. Bunun yerine GitHub sayfalarındaki kaynak koddan yüklenmesi gerekir. Bunu şu yollardan biriyle edinebilirsiniz:

    * Depoyu şu adresten klonlayın: [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * GitHub'daki depoya şu adresten gidin: [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) ve kodu **Code** düğmesinden ZIP dosyası olarak indirin.

1. Bu kodun yalnızca `ArduCAM` klasörüne ihtiyacınız var. Klasörün tamamını projenizdeki `lib` klasörüne kopyalayın.

    > ⚠️ Kodun `lib/ArduCam`içinde olması için klasörün tamamı kopyalanmalıdır. Yalnızca `ArduCam` klasörünün içeriğini `lib` klasörüne kopyalamayın; klasörün tamamını kopyalayın.

1. ArduCam kitaplık kodu birden fazla kamera türüyle çalışır. Kullanmak istediğiniz kamera türü derleyici bayraklarıyla yapılandırılır. Böylece kullanmadığınız kameraların kodu kaldırılarak derlenen kitaplık olabildiğince küçük tutulur. Kitaplığı OV2640 kamera için yapılandırmak üzere aşağıdakileri `platformio.ini` dosyasının sonuna ekleyin:

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    Bu, iki derleyici bayrağı ayarlar:

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. Şu `src` klasörüne adlı bir başlık dosyası ekleyin: `camera.h`. Bu dosya, kamerayla iletişim kuracak kodu içerir. Aşağıdaki kodu bu dosyaya ekleyin:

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

    Bu, ArduCam kitaplıklarını kullanarak kamerayı yapılandıran ve gerektiğinde SPI veriyolunu kullanarak görüntüleri alan düşük seviyeli bir koddur. Bu kod ArduCam'e özgüdür, bu nedenle şu aşamada nasıl çalıştığı konusunda endişelenmenize gerek yoktur.

1. Dosyada `main.cpp`diğer `include` ifadelerinin altına aşağıdaki kodu ekleyerek bu yeni dosyayı içe aktarın ve kamera sınıfının bir örneğini oluşturun:

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    Bu, görüntüleri JPEG olarak `Camera` 640 x 480 çözünürlükte kaydeder. Daha yüksek çözünürlükler desteklense de (3280x2464'e kadar), görüntü sınıflandırıcısı çok daha küçük görüntülerle çalışır (227x227) ; bu nedenle daha büyük görüntüleri yakalayıp göndermeye gerek yoktur.

1. Kamerayı kuracak bir işlev tanımlamak için bunun altına aşağıdaki kodu ekleyin:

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

    Bu `setupCamera` işlevi, SPI çip seçme pinini önce yüksek olarak yapılandırarak başlar (`PIN_SPI_SS`) ; böylece Wio Terminal SPI denetleyicisi olur. Ardından I<sup>2</sup>C ve SPI veriyollarını başlatır. Son olarak, kamera sensörü ayarlarını yapılandıran ve tüm bağlantıların doğru şekilde yapıldığından emin olan kamera sınıfını başlatır.

1. Bu işlevi `setup` işlevinin sonunda çağırın:

    ```cpp
    setupCamera();
    ```

1. Bu kodu derleyip yükleyin ve seri monitör çıktısını kontrol edin. Şunu görürseniz: `Error setting up the camera!` kabloların tümünün ArduCam'deki doğru pinlerle Wio Terminal'deki doğru GPIO pinlerini birbirine bağladığını ve tüm jumper kablolarının doğru şekilde takıldığını kontrol edin.

## Görüntü yakalama

Artık Wio Terminal, bir düğmeye basıldığında görüntü yakalayacak şekilde programlanabilir.

### Görev - görüntü yakalama

1. Mikrodenetleyiciler kodunuzu sürekli çalıştırır; bu nedenle bir sensörden tepki almadan fotoğraf çekme gibi bir işlemi tetiklemek kolay değildir. Wio Terminal'de düğmeler bulunur; bu nedenle kamera düğmelerden biriyle tetiklenecek şekilde ayarlanabilir. Aşağıdaki kodu `setup` işlevinin sonuna ekleyerek C düğmesini yapılandırın (üstteki üç düğmeden, güç düğmesine en yakın olanı).

    ![Güç düğmesine en yakın üstteki C düğmesi](../../../../../translated_images/tr/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    modu `INPUT_PULLUP` bir girişi temelde tersine çevirir. Örneğin, normalde bir düğme basılı değilken düşük, basılıyken yüksek sinyal gönderir. Şu değere ayarlandığında `INPUT_PULLUP`, basılı değilken yüksek, basılıyken düşük sinyal gönderir.

1. Düğmeye basılmasına tepki verecek boş bir işlevi `loop` işlevinden önce ekleyin:

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. Düğmeye basıldığında bu işlevi `loop` yönteminde çağırın:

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

    Bu kod, düğmeye basılı olup olmadığını kontrol eder. Düğmeye basılmışsa `buttonPressed` işlevi çağrılır ve uzun basışın iki kez algılanmaması için döngü 2 saniye bekletilir; böylece düğmenin bırakılmasına zaman tanınır.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. Aşağıdaki kodu `buttonPressed` işlevine ekleyin:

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

    Bu kod, `startCapture`çağrısıyla kamera yakalamasını başlatır. Kamera donanımı, verileri istendiğinde döndürerek çalışmaz. Bunun yerine, yakalamayı başlatma talimatı gönderirsiniz; kamera da arka planda görüntüyü yakalar, JPEG'e dönüştürür ve kameranın kendisindeki yerel bir arabelleğe kaydeder. Ardından `captureReady` çağrısı, görüntü yakalamanın tamamlanıp tamamlanmadığını kontrol eder.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. Bu kodu derleyip yükleyin ve seri monitör çıktısını kontrol edin. C düğmesine her bastığınızda bir görüntü yakalanır ve görüntünün boyutunun seri monitöre gönderildiğini görürsünüz.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    Farklı görüntülerin boyutları farklı olur. Görüntüler JPEG olarak sıkıştırılır ve belirli bir çözünürlükteki JPEG dosyasının boyutu, görüntüde ne olduğuna bağlıdır.

> 💁 Bu kodu şu klasörde bulabilirsiniz: [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) .

😀 Wio Terminal'inizle başarıyla görüntüler yakaladınız.

## İsteğe bağlı - kamera görüntülerini SD kart kullanarak doğrulama

Kamerayla yakalanan görüntüleri görmenin en kolay yolu, görüntüleri Wio Terminal'deki bir SD karta yazıp ardından bilgisayarınızda görüntülemektir. Yedek bir microSD kartınız ve bilgisayarınızda microSD kart yuvası ya da bir adaptör varsa bu adımı uygulayın.

Wio Terminal yalnızca 16 GB'a kadar microSD kartları destekler. Daha büyük bir SD kartınız varsa çalışmaz.

### Görev - kamera görüntülerini SD kart kullanarak doğrulama

1. Bilgisayarınızdaki uygun uygulamaları kullanarak bir microSD kartı FAT32 veya exFAT olarak biçimlendirin (macOS'te Disk Utility, Windows'ta Dosya Gezgini veya Linux'ta komut satırı araçlarını kullanın)

1. microSD kartı güç düğmesinin hemen altındaki yuvaya takın. Tıklayıp yerine oturana kadar tamamen içeri girdiğinden emin olun; itmek için tırnağınızı veya ince bir aleti kullanmanız gerekebilir.

1. Aşağıdaki include ifadelerini `main.cpp` dosyasının en üstüne ekleyin:

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. Aşağıdaki işlevi `setup` işlevinden önce ekleyin:

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    Bu, SD kartı SPI veriyolunu kullanarak yapılandırır.

1. Bunu `setup` işlevinden çağırın:

    ```cpp
    setupSDCard();
    ```

1. Aşağıdaki kodu `buttonPressed` işlevinin üstüne ekleyin:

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

    Bu, dosya sayısı için genel bir değişken tanımlar. Bu değişken, artan dosya adlarıyla birden fazla görüntünün yakalanabilmesi için görüntü dosyalarının adlarında kullanılır: `1.jpg`, `2.jpg` ve bu şekilde devam eder.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. İşlevi `saveToSDCard` işlevinden çağırın. Çağrı `buttonPressed` işlevinde yapılmalıdır. Çağrı **önce** arabellek silinmelidir:

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. Bu kodu derleyip yükleyin ve seri monitör çıktısını kontrol edin. C düğmesine her bastığınızda bir görüntü yakalanıp SD karta kaydedilir.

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

1. microSD kartın gücünü kesin ve hafifçe içeri itip bırakarak çıkarın; kart dışarı fırlayacaktır. Bunu yapmak için ince bir alet kullanmanız gerekebilir. Görüntüleri görüntülemek için microSD kartı bilgisayarınıza takın.

    ![ArduCam ile yakalanmış bir muz görüntüsü](../../../../../translated_images/tr/banana-arducam.be1b32d4267a8194.webp)

    > 💁 Kameranın beyaz dengesinin ayarlanması birkaç görüntü sürebilir. Bunu, yakalanan görüntülerin renklerinden fark edebilirsiniz; ilk birkaç görüntünün renkleri doğru görünmeyebilir. Bunu, `setup` işlevinde yok sayılacak birkaç görüntü yakalayacak şekilde kodu değiştirerek her zaman çözebilirsiniz.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->