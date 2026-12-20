# Bir gece lambası oluşturun - Raspberry Pi

Dersin bu bölümünde Raspberry Pi'nize bir ışık sensörü ekleyeceksiniz.

## Donanım

Bu derste kullanılan sensör, bir **ışık sensörüdür** ve ışığı elektrik sinyaline dönüştürmek için bir [fotodiyot](https://wikipedia.org/wiki/Photodiode) kullanır. Bu analog sensör, lüks gibi standart bir ölçüm birimine karşılık gelmeyen göreli ışık miktarını belirten, 0 ile 1.000 arasında bir tam sayı değeri gönderir [lüks](https://wikipedia.org/wiki/Lux).

Işık sensörü harici bir Grove sensörüdür ve Raspberry Pi'deki Grove Base HAT'e bağlanmalıdır.

### Işık sensörünü bağlayın

Işık düzeylerini algılamak için kullanılan Grove ışık sensörünün Raspberry Pi'ye bağlanması gerekir.

#### Görev - ışık sensörünü bağlayın

Işık sensörünü bağlayın

![Bir Grove ışık sensörü](../../../../../translated_images/tr/grove-light-sensor.b8127b7c434e632d.webp)

1. Bir Grove kablosunun ucunu ışık sensörü modülündeki yuvaya takın. Yalnızca tek yönde takılabilir.

1. Raspberry Pi kapalıyken Grove kablosunun diğer ucunu **A0** olarak işaretlenmiş analog yuvaya bağlayın. Bu yuva, GPIO pinlerinin yanındaki yuva sırasının sağdan ikinci yuvasıdır.

![A0 yuvasına bağlanmış Grove ışık sensörü](../../../../../translated_images/tr/pi-light-sensor.66cc1e31fa48cd7d.webp)

## Işık sensörünü programlayın

Artık cihazı Grove ışık sensörünü kullanacak şekilde programlayabilirsiniz.

### Görev - ışık sensörünü programlayın

Cihazı programlayın.

1. Pi'yi açın ve başlatılmasını bekleyin

1. Bu ödevin önceki bölümünde oluşturduğunuz gece lambası projesini VS Code'da açın. Projeyi doğrudan Pi'de çalıştırabilir veya Remote SSH uzantısını kullanarak bağlanabilirsiniz.

1. Şu dosyayı açın: `app.py` ve içindeki tüm kodu silin

1. Gerekli kitaplıkları içe aktarmak için aşağıdaki kodu `app.py` dosyasına ekleyin:

    ```python
    import time
    from grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    Şu `import time` ifadesi içe aktarır `time` bu ödevin ilerleyen bölümlerinde kullanılacak modülü.

    The `from grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the Grove Python libraries. This library has code to interact with a Grove light sensor, and was installed globally during the Pi setup.

1. Işık sensörünü yöneten sınıfın bir örneğini oluşturmak için yukarıdaki kodun sonuna şu kodu ekleyin:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Satır `light_sensor = GroveLightSensor(0)` sınıfının `GroveLightSensor` pinine bağlanan bir örneğini oluşturur **A0** — ışık sensörünün bağlı olduğu analog Grove pini.

1. Işık sensörünün değerini sorgulamak ve konsola yazdırmak için yukarıdaki kodun sonuna sonsuz bir döngü ekleyin:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Bu işlem, `light` özelliğini kullanan `GroveLightSensor` sınıfıyla mevcut ışık düzeyini 0-1.023 ölçeğinde okur. Bu özellik, pindeki analog değeri okur. Ardından bu değer konsola yazdırılır.

1. Işık düzeylerinin sürekli kontrol edilmesi gerekmediğinden, `loop` sonuna bir saniyelik kısa bir bekleme ekleyin. Bekleme, cihazın güç tüketimini azaltır.

    ```python
    time.sleep(1)
    ```

1. Python uygulamanızı çalıştırmak için VS Code Terminali'nde şu komutu çalıştırın:

    ```sh
    python3 app.py
    ```

    Işık değerleri konsola yazdırılır. Işık sensörünün üzerini kapatıp açtığınızda değerler değişir:

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

> 💁 Bu kodu şu klasörde bulabilirsiniz: [code-sensor/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/pi) klasöründe.

😀 Gece lambası programınıza bir sensör eklemeyi başardınız!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->