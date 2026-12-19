# Gece lambası oluşturma - Wio Terminal

Dersin bu bölümünde Wio Terminal'inize bir LED ekleyecek ve bunu gece lambası oluşturmak için kullanacaksınız.

## Donanım

Gece lambası için artık bir aktüatör gerekiyor.

Aktüatör bir **LED**, yani bir [ışık yayan diyot](https://wikipedia.org/wiki/Light-emitting_diode) tur; içinden akım geçtiğinde ışık yayar. Bu, açık ve kapalı olmak üzere 2 durumu olan dijital bir aktüatördür. 1 değeri gönderildiğinde LED yanar, 0 gönderildiğinde ise söner. Bu, Wio Terminal'e bağlanması gereken harici bir Grove aktüatörüdür.

Gece lambasının sözde kodla gösterilen mantığı şöyledir:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### LED'i bağlama

Grove LED, aralarından renk seçebileceğiniz çeşitli LED'lerin bulunduğu bir modül olarak gelir.

#### Görev - LED'i bağlama

LED'i bağlayın.

![Bir Grove LED](../../../../../translated_images/tr/grove-led.6c853be93f473cf2.webp)

1. En sevdiğiniz LED'i seçin ve bacaklarını LED modülündeki iki deliğe takın.

    LED'ler ışık yayan diyotlardır ve diyotlar akımı yalnızca tek yönde iletebilen elektronik aygıtlardır. Bu, LED'in doğru yönde bağlanması gerektiği anlamına gelir; aksi takdirde çalışmaz.

    LED'in bacaklarından biri pozitif, diğeri negatif pindir. LED tamamen yuvarlak değildir ve bir kenarı biraz daha düzdür. Daha düz olan kenar negatif pindir. LED'i modüle bağlarken yuvarlak tarafa yakın bacağın, modülün dış tarafında **+** işaretli yuvaya; daha düz tarafın ise modülün ortasına daha yakın yuvaya bağlandığından emin olun.

1. LED modülünde parlaklığı kontrol etmenizi sağlayan bir ayar düğmesi bulunur. Küçük bir yıldız tornavidayla saat yönünün tersine sonuna kadar çevirerek işe en yüksek parlaklıkla başlayın.

1. Grove kablosunun bir ucunu LED modülündeki yuvaya takın. Yalnızca tek yönde takılabilir.

1. Wio Terminal bilgisayarınıza veya başka bir güç kaynağına bağlı değilken Grove kablosunun diğer ucunu, ekrana baktığınızda Wio Terminal'in sağ tarafında bulunan Grove yuvasına bağlayın. Bu, güç düğmesine en uzak olan yuvadır.

    > 💁 Sağdaki Grove yuvası analog veya dijital sensörler ve aktüatörlerle kullanılabilir. Soldaki yuva ise yalnızca I<sup>2</sup>C ve dijital sensörler ve aktüatörler içindir. I<sup>2</sup>C, sonraki bir derste ele alınacaktır.

![Sağdaki yuvaya bağlanmış Grove LED](../../../../../translated_images/tr/wio-led.265a1897e72d7f21.webp)

## Gece lambasını programlama

Gece lambası artık yerleşik ışık sensörü ve Grove LED kullanılarak programlanabilir.

### Görev - gece lambasını programlama

Gece lambasını programlayın.

1. Bu ödevin önceki bölümünde oluşturduğunuz gece lambası projesini VS Code'da açın.

1. Aşağıdaki satırı `setup` işlevinin en altına ekleyin:

    ```cpp
    pinMode(D0, OUTPUT);
    ```

    Bu satır, Grove bağlantı noktası üzerinden LED ile iletişim kurmak için kullanılan pini yapılandırır.

    The `D0` pin is the digital pin for the right-hand Grove socket. This pin is set to `OUTPUT`, meaning it connects to an actuator and data will be written to the pin.

1. Aşağıdaki kodu `delay` döngü işlevindeki satırın hemen öncesine ekleyin:

    ```cpp
    if (light < 300)
    {
        digitalWrite(D0, HIGH);
    }
    else
    {
        digitalWrite(D0, LOW);
    }
    ```

    Bu kod, `light` değerini kontrol eder. Değer 300'den küçükse `HIGH` değerini `D0` dijital pine gönderir. Bu `HIGH` değer 1'dir ve LED'i yakar. Işık 300'e eşit veya daha büyükse pine `LOW` değeri olan 0 gönderilir ve LED söner.

    > 💁 When sending digital values to actuators, a LOW value is 0v, and a HIGH value is the max voltage for the device. For the Wio Terminal, the HIGH voltage is 3.3V.

1. Wio Terminal'i bilgisayarınıza yeniden bağlayın ve yeni kodu önceki gibi yükleyin.

1. Seri Monitör'ü bağlayın. Işık değerleri terminale yazdırılacaktır.

    ```output
    > Executing task: platformio device monitor <

    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Light value: 4
    Light value: 5
    Light value: 4
    Light value: 158
    Light value: 343
    Light value: 348
    Light value: 344
    ```

1. Işık sensörünün üzerini kapatıp açın. Işık düzeyi 300 veya daha az olduğunda LED'in yandığını, 300'den yüksek olduğunda ise söndüğünü gözlemleyin.

![Işık düzeyi değiştikçe Wio Terminal'e bağlı LED'in yanıp sönmesi](../../../../../images/wio-running-assignment-1-1.gif)

> 💁 Bu kodu [code-actuator/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/wio-terminal) klasöründe bulabilirsiniz.

😀 Gece lambası programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->