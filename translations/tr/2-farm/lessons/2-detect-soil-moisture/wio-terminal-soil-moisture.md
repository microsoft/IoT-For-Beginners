# Toprak nemini ölçme - Wio Terminal

Bu ders bölümünde Wio Terminal'inize kapasitif bir toprak nemi sensörü ekleyecek ve sensörden değerler okuyacaksınız.

## Donanım

Wio Terminal için kapasitif bir toprak nemi sensörü gerekir.

Kullanacağınız sensör bir [Kapasitif Toprak Nemi Sensörü](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), toprağın nemi değiştikçe değişen bir özellik olan toprağın kapasitansını algılayarak toprak nemini ölçer. Toprak nemi arttıkça gerilim azalır.

Bu analog bir sensördür; bu nedenle Wio Terminal'deki analog pinlere bağlanır ve yerleşik bir ADC kullanarak 0-1.023 aralığında bir değer oluşturur.

### Toprak nemi sensörünü bağlama

Grove toprak nemi sensörü, Wio Terminal'in yapılandırılabilir analog/dijital bağlantı noktasına bağlanabilir.

#### Görev - toprak nemi sensörünü bağlama

Toprak nemi sensörünü bağlayın.

![Bir Grove toprak nemi sensörü](../../../../../translated_images/tr/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Grove kablosunun bir ucunu toprak nemi sensöründeki yuvaya takın. Yalnızca tek yönde takılabilir.

1. Wio Terminal bilgisayarınıza veya başka bir güç kaynağına bağlı değilken Grove kablosunun diğer ucunu, ekrana baktığınızda Wio Terminal'in sağ tarafında bulunan Grove yuvasına takın. Bu yuva, güç düğmesinden en uzakta olan yuvadır.

![Sağdaki yuvaya bağlanmış Grove toprak nemi sensörü](../../../../../translated_images/tr/wio-soil-moisture-sensor.46919b61c3f6cb74.webp)

1. Toprak nemi sensörünü toprağa yerleştirin. Sensörün üzerinde beyaz bir çizgiyle belirtilen bir "en yüksek konum çizgisi" vardır. Sensörü bu çizgiye kadar, ancak çizgiyi aşmayacak şekilde toprağa yerleştirin.

![Toprağa yerleştirilmiş Grove toprak nemi sensörü](../../../../../translated_images/tr/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

1. Artık Wio Terminal'i bilgisayarınıza bağlayabilirsiniz.

## Toprak nemi sensörünü programlama

Artık Wio Terminal, bağlı toprak nemi sensörünü kullanacak şekilde programlanabilir.

### Görev - toprak nemi sensörünü programlama

Cihazı programlayın.

1. PlatformIO kullanarak yepyeni bir Wio Terminal projesi oluşturun. Bu projeye şu adı verin `soil-moisture-sensor`. İçine kod ekleyerek `setup` işlevinde seri bağlantı noktasını yapılandırın.

    > ⚠️ Gerekirse [1. proje, 1. derste PlatformIO projesi oluşturma talimatlarına başvurabilirsiniz](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Bu sensör için bir kitaplık yok; bunun yerine yerleşik Arduino [`analogRead`](https://www.arduino.cc/reference/en/language/functions/analog-io/analogread/) işlevini kullanarak analog pinden okuyabilirsiniz. Değerlerin okunabilmesi için analog pini giriş olarak yapılandırın ve aşağıdaki kodu `setup` işlevine ekleyerek başlayın.

    ```cpp
    pinMode(A0, INPUT);
    ```

    Bu kod, `A0` pinini, birleşik analog/dijital pini, gerilimin okunabileceği bir giriş pini olarak ayarlar.

1. Gerilimi bu pinden okumak için aşağıdaki kodu `loop` işlevine ekleyin:

    ```cpp
    int soil_moisture = analogRead(A0);
    ```

1. Bu kodun altına, değeri seri bağlantı noktasına yazdırmak için aşağıdaki kodu ekleyin:

    ```cpp
    Serial.print("Soil Moisture: ");
    Serial.println(soil_moisture);
    ```

1. Son olarak, kodun sonuna 10 saniyelik bir gecikme ekleyin:

    ```cpp
    delay(10000);
    ```

1. Kodu derleyip Wio Terminal'e yükleyin.

    > ⚠️ Gerekirse [1. proje, 1. derste PlatformIO projesi oluşturma talimatlarına başvurabilirsiniz](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Yükleme tamamlandıktan sonra seri monitörü kullanarak toprak nemini izleyebilirsiniz. Toprağa biraz su ekleyin veya sensörü topraktan çıkarın ve değerin nasıl değiştiğini gözlemleyin.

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

    Yukarıdaki örnek çıktıda su eklendikçe gerilimin düştüğünü görebilirsiniz.

> 💁 Bu kodu [kod/wio-terminal](../../../../../2-farm/lessons/2-detect-soil-moisture/code/wio-terminal) klasöründe bulabilirsiniz.

😀 Toprak nemi sensörü programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->