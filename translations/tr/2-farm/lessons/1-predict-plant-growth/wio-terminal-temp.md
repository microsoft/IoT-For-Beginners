# Sıcaklığı ölçme - Wio Terminal

Bu ders bölümünde Wio Terminal'inize bir sıcaklık sensörü ekleyecek ve sıcaklık değerlerini okuyacaksınız.

## Donanım

Wio Terminal bir sıcaklık sensörüne ihtiyaç duyar.

Kullanacağınız sensör, bir [DHT11 nem ve sıcaklık sensörüdür](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), tek bir pakette 2 sensörü bir araya getirir. Bu oldukça yaygın bir sensör türüdür; piyasada sıcaklık, nem ve bazen atmosfer basıncını bir arada ölçen çeşitli sensörler bulunur. Sıcaklık sensörü bileşeni, negatif sıcaklık katsayılı bir (NTC) termistördür; sıcaklık arttıkça direnci azalan bir termistör.

Bu dijital bir sensördür; dolayısıyla mikrodenetleyicinin okuyabileceği sıcaklık ve nem verilerini içeren bir dijital sinyal oluşturmak için yerleşik bir ADC'ye sahiptir.

### Sıcaklık sensörünü bağlama

Grove sıcaklık sensörü, Wio Terminal'in dijital bağlantı noktasına bağlanabilir.

#### Görev - sıcaklık sensörünü bağlama

Sıcaklık sensörünü bağlayın.

![Bir Grove sıcaklık sensörü](../../../../../translated_images/tr/grove-dht11.07f8eafceee17004.webp)

1. Grove kablosunun bir ucunu nem ve sıcaklık sensöründeki yuvaya takın. Yalnızca tek yönde takılabilir.

1. Wio Terminal bilgisayarınıza veya başka bir güç kaynağına bağlı değilken Grove kablosunun diğer ucunu, ekrana baktığınızda Wio Terminal'in sağ tarafındaki Grove yuvasına bağlayın. Bu yuva, güç düğmesinden en uzakta olan yuvadır.

![Sağdaki yuvaya bağlı Grove sıcaklık sensörü](../../../../../translated_images/tr/wio-temperature-sensor.2934928f38c7f79a.webp)

## Sıcaklık sensörünü programlama

Wio Terminal artık bağlı sıcaklık sensörünü kullanacak şekilde programlanabilir.

### Görev: sıcaklık sensörünü programlama

Cihazı programlayın.

1. PlatformIO kullanarak yepyeni bir Wio Terminal projesi oluşturun. Bu projeyi `temperature-sensor`olarak adlandırın. `setup` işlevine seri bağlantı noktasını yapılandıran kodu ekleyin.

    > ⚠️ Gerekirse [1. proje, 1. derste PlatformIO projesi oluşturma talimatlarına başvurabilirsiniz](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Seeed Grove Nem ve Sıcaklık sensörü kitaplığı için kitaplık bağımlılığını projenin `platformio.ini` dosyasına ekleyin:

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ Gerekirse [1. proje, 4. derste PlatformIO projesine kitaplık ekleme talimatlarına başvurabilirsiniz](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. Aşağıdaki `#include` yönergelerini dosyanın üst kısmına, mevcut `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    Bu, sensörle etkileşim kurmak için gereken dosyaları içe aktarır. `DHT.h` başlık dosyası sensörün kodunu içerir; `SPI.h` başlığının eklenmesi, uygulama derlenirken sensörle iletişim kurmak için gereken kodun bağlanmasını sağlar.

1. işlevinden önce DHT sensörünü bildirin:`setup` DHT sensörünü bildirin:

    ```cpp
    DHT dht(D0, DHT11);
    ```

    Bu, `DHT` sınıfının, yani **D**igital **H**umidity ve **T**emperature sensörünü yöneten sınıfın bir örneğini bildirir. Bu, `D0`bağlantı noktasına, yani Wio Terminal'in sağ tarafındaki Grove yuvasına bağlıdır. İkinci parametre, koda kullanılan sensörün *DHT11* sensörü olduğunu belirtir; kullandığınız kitaplık bu sensörün diğer çeşitlerini de destekler.

1. işlevinde seri bağlantıyı kurmak için kod ekleyin: `setup` Seri bağlantıyı kurmak için kod ekleyin:

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. işlevinin sonuna, son `setup` ifadesinden sonra, DHT sensörünü başlatmak için bir çağrı ekleyin: `delay`DHT sensörünü başlatmak için bir çağrı ekleyin:

    ```cpp
    dht.begin();
    ```

1. işlevinde sensörü çağıran ve sıcaklığı seri bağlantı noktasına yazdıran kodu ekleyin: `loop` Sensörü çağıran ve sıcaklığı seri bağlantı noktasına yazdıran kodu ekleyin:

    ```cpp
    void loop()
    {
        float temp_hum_val[2] = {0};
        dht.readTempAndHumidity(temp_hum_val);
        Serial.print("Temperature: ");
        Serial.print(temp_hum_val[1]);
        Serial.println ("°C");
    
        delay(10000);
    }
    ```

    Bu kod, 2 float değerinden oluşan boş bir dizi bildirir ve bunu `readTempAndHumidity` çağrısına, `DHT` örneğinde geçirir. Bu çağrı, diziyi 2 değerle doldurur; nem dizinin 0. öğesine yazılır (C++'ta dizilerin 0 tabanlı olduğunu unutmayın; dolayısıyla 0. öğe dizinin 'ilk' öğesidir)ve sıcaklık 1. öğeye yazılır.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. Kodu derleyip Wio Terminal'e yükleyin.

    > ⚠️ Gerekirse [1. proje, 1. derste PlatformIO projesi oluşturma talimatlarına başvurabilirsiniz](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Yükleme tamamlandıktan sonra sıcaklığı seri monitörü kullanarak izleyebilirsiniz:

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 24.00°C
    ```

> 💁 Bu kodu [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) klasöründe bulabilirsiniz.

😀 Sıcaklık sensörü programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->