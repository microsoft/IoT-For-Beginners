# Bir sensör ekleme - Wio Terminal

Bu dersin bu bölümünde Wio Terminal'inizdeki ışık sensörünü kullanacaksınız.

## Donanım

Bu dersin sensörü, **ışık sensörüdür** ve ışığı elektrik sinyaline dönüştürmek için bir [fotodiyot](https://wikipedia.org/wiki/Photodiode) kullanır. Bu analog sensör, ışık miktarını göreli olarak belirten 0 ile 1.023 arasında bir tam sayı değeri gönderir; bu değer [lüks](https://wikipedia.org/wiki/Lux).

gibi standart bir ölçü birimine karşılık gelmez. Işık sensörü Wio Terminal'in içine yerleştirilmiştir ve arka taraftaki şeffaf plastik pencereden görülebilir.

![Wio Terminal'in arkasındaki ışık sensörü](../../../../../translated_images/tr/wio-light-sensor.b1f529f3c95f5165.webp)

## Işık sensörünü programlama

Cihaz artık yerleşik ışık sensörünü kullanacak şekilde programlanabilir.

### Görev

Cihazı programlayın.

1. Bu ödevin önceki bölümünde oluşturduğunuz nightlight projesini VS Code'da açın

1. Aşağıdaki satırı `setup` işlevinin en altına ekleyin:

    ```cpp
    pinMode(WIO_LIGHT, INPUT);
    ```

    Bu satır, sensör donanımıyla iletişim kurmak için kullanılan pinleri yapılandırır.

    The `WIO_LIGHT` pin is the number of the GPIO pin connected to the on-board light sensor. This pin is set to `INPUT`, meaning it connects to a sensor and data will be read from the pin.

1. İçeriğini silin `loop` işlevinin.

1. Aşağıdaki kodu artık boş olan `loop` işlevine ekleyin.

    ```cpp
    int light = analogRead(WIO_LIGHT);
    Serial.print("Light value: ");
    Serial.println(light);
    ```

    Bu kod, `WIO_LIGHT` pininden analog bir değer okur. Bu işlem, yerleşik ışık sensöründen 0-1.023 arasında bir değer okur. Ardından bu değer seri bağlantı noktasına gönderilir; böylece kod çalışırken Seri Monitör'de okuyabilirsiniz. `Serial.print` metni sonuna yeni satır eklemeden yazar; böylece her satır `Light value:` ile başlayıp gerçek ışık değeriyle bitecektir.

1. Sonuna bir saniyelik kısa bir gecikme ekleyin (1.000 ms) süren bu gecikmeyi `loop` sonuna ekleyin; çünkü ışık düzeylerinin sürekli kontrol edilmesi gerekmez. Gecikme, cihazın güç tüketimini azaltır.

    ```cpp
    delay(1000);
    ```

1. Wio Terminal'i bilgisayarınıza yeniden bağlayın ve yeni kodu daha önce yaptığınız gibi yükleyin.

1. Seri Monitör'ü bağlayın. Işık değerleri terminale yazdırılır. Wio Terminal'in arkasındaki ışık sensörünün üzerini kapatıp açın; değerler değişecektir.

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

> 💁 Bu kodu [code-sensor/wio-terminal](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/wio-terminal) klasöründe bulabilirsiniz.

😀 Gece lambası programınıza sensör eklemeyi başardınız!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->