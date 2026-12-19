# GPS Verilerini Oku - Wio Terminal

Dersin bu bölümünde Wio Terminal'inize bir GPS sensörü ekleyecek ve sensörden değerleri okuyacaksınız.

## Donanım

Wio Terminal için bir GPS sensörü gerekir.

Kullanacağınız sensör [Grove GPS Air530 sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Bu sensör, hızlı ve doğru konum belirleme için birden fazla GPS sistemine bağlanabilir. Sensör 2 parçadan oluşur: sensörün temel elektroniği ve uydulardan gelen radyo dalgalarını almak için ince bir kabloyla bağlanan harici bir anten.

Bu bir UART sensörüdür, yani GPS verilerini UART üzerinden gönderir.

### GPS sensörünü bağlayın

Grove GPS sensörü Wio Terminal'e bağlanabilir.

#### Görev - GPS sensörünü bağlayın

GPS sensörünü bağlayın.

![Bir Grove GPS sensörü](../../../../../translated_images/tr/grove-gps-sensor.247943bf69b03f0d.webp)

1. Grove kablosunun bir ucunu GPS sensöründeki sokete takın. Yalnızca tek yönde takılabilir.

1. Wio Terminal bilgisayarınıza veya başka bir güç kaynağına bağlı değilken, Grove kablosunun diğer ucunu ekrana baktığınızda Wio Terminal'in sol tarafında kalan Grove soketine takın. Bu soket, güç düğmesine en yakın olanıdır.

    ![Sol taraftaki sokete bağlanmış Grove GPS sensörü](../../../../../translated_images/tr/wio-gps-sensor.19fd52b81ce58095.webp)

1. GPS sensörünü, bağlı anten gökyüzünü görecek şekilde konumlandırın; mümkünse açık bir pencerenin yanında veya dışarıda olsun. Antenin önünde engel yoksa daha net sinyal almak daha kolaydır.

1. Artık Wio Terminal'i bilgisayarınıza bağlayabilirsiniz.

1. GPS sensöründe 2 LED vardır: veri iletildiğinde yanıp sönen mavi bir LED ve uydulardan veri alınırken her saniye yanıp sönen yeşil bir LED. Wio Terminal'i açtığınızda mavi LED'in yanıp söndüğünden emin olun. Birkaç dakika sonra yeşil LED yanıp sönecektir; yanıp sönmezse antenin yerini değiştirmeniz gerekebilir.

## GPS sensörünü programlayın

Artık Wio Terminal, bağlı GPS sensörünü kullanacak şekilde programlanabilir.

### Görev - GPS sensörünü programlayın

Cihazı programlayın.

1. PlatformIO kullanarak yepyeni bir Wio Terminal projesi oluşturun. Projeye adını verin `gps-sensor`. `setup` işlevine seri bağlantı noktasını yapılandıracak kodu ekleyin.

1. Aşağıdaki include yönergesini `main.cpp` dosyasının en üstüne ekleyin. Bu yönerge, sol taraftaki Grove bağlantı noktasını UART için yapılandırmaya yönelik işlevleri içeren bir başlık dosyasını ekler.

    ```cpp
    #include <wiring_private.h>
    ```

1. Bunun altına, UART bağlantı noktasına seri bağlantı tanımlamak için aşağıdaki kod satırını ekleyin:

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. Bazı dahili sinyal işleyicilerini bu seri bağlantı noktasına yönlendirmek için kod eklemeniz gerekir. Aşağıdaki kodu `Serial3` bildiriminden sonra ekleyin:

    ```cpp
    void SERCOM3_0_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_1_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_2_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_3_Handler()
    {
        Serial3.IrqHandler();
    }
    ```

1. işlevinde, `setup` bağlantı noktasının yapılandırıldığı yerin altında, UART seri bağlantı noktasını aşağıdaki kodla yapılandırın: `Serial` port

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. işlevindeki bu kodun altına, Grove pinini seri bağlantı noktasına bağlamak için aşağıdaki kodu ekleyin: `setup` Grove pinini seri bağlantı noktasına bağlamak için aşağıdaki kodu ekleyin:

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. Aşağıdaki işlevden önce, GPS verilerini seri monitöre göndermek için aşağıdaki işlevi ekleyin: `loop` işlevi

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. işlevinde, UART seri bağlantı noktasından okumak ve çıktıyı seri monitöre yazdırmak için aşağıdaki kodu ekleyin: `loop` işlevi

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    Bu kod, UART seri bağlantı noktasından okuma yapar. `readStringUntil` işlevi bir sonlandırıcı karaktere kadar okur; bu örnekte bu karakter yeni satırdır. Böylece bir NMEA cümlesinin tamamı okunur (NMEA cümleleri yeni satır karakteriyle sonlandırılır). UART seri bağlantı noktasından veri okunabildiği sürece, veriler okunur ve `printGPSData` işlevi aracılığıyla seri monitöre gönderilir. Okunabilecek başka veri kalmadığında, `loop` 1 saniye bekler (1.000 ms).

1. Kodu derleyip Wio Terminal'e yükleyin.

1. Yüklendikten sonra GPS verilerini seri monitörü kullanarak izleyebilirsiniz.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

> 💁 Bu kodu [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) klasöründe bulabilirsiniz.

😀 GPS sensörü programınız başarıyla çalıştı!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->