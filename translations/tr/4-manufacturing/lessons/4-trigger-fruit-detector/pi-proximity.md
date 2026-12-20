# Yakınlığı algılama - Raspberry Pi

Bu ders bölümünde Raspberry Pi'nize bir yakınlık sensörü ekleyecek ve sensörden mesafe okuyacaksınız.

## Donanım

Raspberry Pi'nin bir yakınlık sensörüne ihtiyacı var.

Kullanacağınız sensör [Grove Uçuş Süresi mesafe sensörü](https://www.seeedstudio.com/Grove-Time-of-Flight-Distance-Sensor-VL53L0X.html). Bu sensör, mesafeyi algılamak için lazerli bir mesafe ölçüm modülü kullanır. Sensörün ölçüm aralığı 10 mm ile 2000 mm arasındadır (1 cm - 2 m)ve bu aralıktaki değerleri oldukça doğru bildirir; 1000 mm'nin üzerindeki mesafeler 8109 mm olarak bildirilir.

Lazerli mesafe ölçer sensörün arka tarafındadır; Grove soketinin bulunduğu tarafın karşısındadır.

Bu, bir I<sup>2</sup>C sensörüdür.

### Uçuş süresi sensörünü bağlama

Grove uçuş süresi sensörü Raspberry Pi'ye bağlanabilir.

#### Görev - uçuş süresi sensörünü bağlama

Uçuş süresi sensörünü bağlayın.

![Bir Grove uçuş süresi sensörü](../../../../../translated_images/tr/grove-time-of-flight-sensor.d82ff2165bfded9f.webp)

1. Grove kablosunun bir ucunu uçuş süresi sensöründeki sokete takın. Yalnızca tek yönde takılabilir.

1. Raspberry Pi kapalıyken Grove kablosunun diğer ucunu<sup>2</sup>ile işaretlenmiş I²C soketlerinden birine bağlayın **I<sup>2</sup>C** Pi'ye takılı Grove Base şapkasında. Bu soketler alt sıradadır; GPI pinlerinin karşı ucunda ve kamera kablosu yuvasının yanındadır.

![I²C soketine bağlanmış Grove uçuş süresi sensörü](../../../../../translated_images/tr/pi-time-of-flight-sensor.58c8dc04eb3bfb57.webp)

## Uçuş süresi sensörünü programlama

Artık Raspberry Pi, bağlı uçuş süresi sensörünü kullanacak şekilde programlanabilir.

### Görev - uçuş süresi sensörünü programlama

Cihazı programlayın.

1. Pi'yi açın ve başlamasını bekleyin.

1. Şunu açın `fruit-quality-detector` VS Code'da; doğrudan Pi üzerinde veya Remote SSH uzantısı aracılığıyla bağlanarak.

1. VL53L0X uçuş süresi mesafe sensörüyle etkileşim kuran bir Python paketi olan rpi-vl53l0x Pip paketini yükleyin. Şu pip komutunu kullanarak yükleyin

    ```sh
    pip install rpi-vl53l0x
    ```

1. Bu projede yeni bir dosya oluşturun ve adını şöyle koyun: `distance-sensor.py`.

    > 💁 Birden fazla IoT cihazını taklit etmenin kolay bir yolu, her biri için farklı bir Python dosyası oluşturup bunları aynı anda çalıştırmaktır.

1. Bu dosyaya aşağıdaki kodu ekleyin:

    ```python
    import time
    
    from grove.i2c import Bus
    from rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Bu kod, Grove I<sup>2</sup>C veri yolu kitaplığını ve Grove uçuş süresi sensöründe bulunan temel sensör donanımı için bir sensör kitaplığını içe aktarır.

1. Bunun altına, sensöre erişmek için aşağıdaki kodu ekleyin:

    ```python
    distance_sensor = VL53L0X(bus = Bus().bus)
    distance_sensor.begin()    
    ```

    Bu kod, Grove I<sup>2</sup>C veri yolunu kullanarak bir mesafe sensörü tanımlar ve ardından sensörü başlatır.

1. Son olarak, mesafeleri okumak için sonsuz bir döngü ekleyin:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Bu kod, sensörden okunmaya hazır bir değer gelmesini bekler ve ardından bu değeri konsola yazdırır.

1. Bu kodu çalıştırın.

    > 💁 Bu dosyanın adının `distance-sensor.py`! Bunu Python ile çalıştırdığınızdan, şu yöntemle değil `app.py`.

1. Konsolda mesafe ölçümlerinin belirdiğini göreceksiniz. Sensörün yakınına nesneler yerleştirirseniz mesafe ölçümünü görebilirsiniz:

    ```output
    pi@raspberrypi:~/fruit-quality-detector $ python3 distance_sensor.py 
    Distance = 29 mm
    Distance = 28 mm
    Distance = 30 mm
    Distance = 151 mm
    ```

    Mesafe ölçer sensörün arka tarafındadır; bu nedenle mesafeyi ölçerken doğru tarafı kullandığınızdan emin olun.

    ![The rangefinder on the back of the time of flight sensor pointing at a banana](../../../../../translated_images/tr/time-of-flight-banana.079921ad8b1496e4.webp)

> 💁 Bu kodu şu klasörde bulabilirsiniz: [code-proximity/pi](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/pi) klasörü.

😀 Yakınlık sensörü programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->