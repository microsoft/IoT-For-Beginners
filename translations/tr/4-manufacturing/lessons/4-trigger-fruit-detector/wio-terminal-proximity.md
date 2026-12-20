# Yakınlığı algılama - Wio Terminal

Bu dersin bu bölümünde Wio Terminal'inize bir yakınlık sensörü ekleyecek ve sensörden mesafeyi okuyacaksınız.

## Donanım

Wio Terminal için bir yakınlık sensörü gerekir.

Kullanacağınız sensör bir [Grove Time of Flight mesafe sensörü](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Bu sensör mesafeyi algılamak için lazerli bir mesafe ölçüm modülü kullanır. Sensörün menzili 10 mm ile 2000 mm arasındadır (1 cm - 2 m)ve bu aralıktaki değerleri oldukça doğru bir şekilde bildirir. 1000 mm'nin üzerindeki mesafeler 8109 mm olarak bildirilir.

Lazerli mesafe ölçer, sensörün arka tarafında, Grove soketinin karşı tarafındadır.

Bu bir I<sup>2</sup>C sensörüdür.

### Time of Flight sensörünü bağlama

Grove Time of Flight sensörü Wio Terminal'e bağlanabilir.

#### Görev - Time of Flight sensörünü bağlama

Time of Flight sensörünü bağlayın.

![Bir Grove Time of Flight sensörü](../../../../../translated_images/tr/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Grove kablosunun bir ucunu Time of Flight sensöründeki sokete takın. Yalnızca tek yönde takılabilir.

1. Wio Terminal bilgisayarınızdan veya başka bir güç kaynağından ayrılmış durumdayken, Grove kablosunun diğer ucunu ekrana baktığınızda Wio Terminal'in sol tarafındaki Grove soketine bağlayın. Bu soket, güç düğmesine en yakın olan sokettir. Bu, birleşik bir dijital ve I<sup>2</sup>C soketidir.

![Grove Time of Flight sensörü sol sokete bağlanmış durumda](../../../../../translated_images/tr/wio-time-of-flight-sensor.c4c182131d2ea73d.webp)

1. Artık Wio Terminal'i bilgisayarınıza bağlayabilirsiniz.

## Time of Flight sensörünü programlama

Artık Wio Terminal, bağlı Time of Flight sensörünü kullanacak şekilde programlanabilir.

### Görev - Time of Flight sensörünü programlama

1. PlatformIO kullanarak yepyeni bir Wio Terminal projesi oluşturun. Bu projeyi şu adla adlandırın `distance-sensor`. Seri bağlantı noktasını yapılandırmak için `setup` işlevine kod ekleyin.

1. Seeed Grove Time of Flight mesafe sensörü kitaplığı için projelerin `platformio.ini` dosyasına bir kitaplık bağımlılığı ekleyin:

    ```ini
    lib_deps =
        seeed-studio/Grove Ranging sensor - VL53L0X @ ^1.1.1
    ```

1. İçine `main.cpp`mevcut include yönergelerinin altına, Time of Flight sensörüyle etkileşim kurmak için kullanılan `Seeed_vl53l0x` sınıfının bir örneğini bildiren aşağıdaki kodu ekleyin:

    ```cpp
    #include "Seeed_vl53l0x.h"
    
    Seeed_vl53l0x VL53L0X;
    ```

1. Aşağıdaki kodu `setup` işlevinin sonuna ekleyerek sensörü başlatın:

    ```cpp
    VL53L0X.VL53L0X_common_init();
    VL53L0X.VL53L0X_high_accuracy_ranging_init();
    ```

1. içinde `loop` işlevinde sensörden bir değer okuyun:

    ```cpp
    VL53L0X_RangingMeasurementData_t RangingMeasurementData;
    memset(&RangingMeasurementData, 0, sizeof(VL53L0X_RangingMeasurementData_t));

    VL53L0X.PerformSingleRangingMeasurement(&RangingMeasurementData);
    ```

    Bu kod, verileri okumak için bir veri yapısı başlatır ve ardından bu yapıyı mesafe ölçümüyle doldurulacağı `PerformSingleRangingMeasurement` yöntemine iletir.

1. Bunun altına mesafe ölçümünü yazdırın, ardından 1 saniye bekleyin:

    ```cpp
    Serial.print("Distance = ");
    Serial.print(RangingMeasurementData.RangeMilliMeter);
    Serial.println(" mm");

    delay(1000);
    ```

1. Bu kodu derleyin, yükleyin ve çalıştırın. Seri monitörle mesafe ölçümlerini görebilirsiniz. Sensörün yakınına nesneler yerleştirdiğinizde mesafe ölçümünü göreceksiniz:

    ```output
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Mesafe ölçer sensörün arka tarafındadır; bu nedenle mesafeyi ölçerken doğru tarafı kullandığınızdan emin olun.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/tr/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Bu kodu şu klasörde bulabilirsiniz: [code-proximity/wio-terminal](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/wio-terminal) klasörü.

😀 Yakınlık sensörü programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->