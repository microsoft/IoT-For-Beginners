# Bir röleyi kontrol etme - Raspberry Pi

Dersin bu bölümünde, toprak nem sensörüne ek olarak Raspberry Pi'nize bir röle ekleyecek ve röleyi toprak nemi seviyesine göre kontrol edeceksiniz.

## Donanım

Raspberry Pi için bir röle gerekir.

Kullanacağınız röle, [Grove rölesi](https://www.seeedstudio.com/Grove-Relay.html), normalde açık bir röledir (yani röleye sinyal gönderilmediğinde çıkış devresi açıktır veya bağlantısı kesiktir) ve 250 V'a ve 10 A'e kadar olan çıkış devrelerini kontrol edebilir.

Bu dijital bir aktüatördür; bu nedenle Grove Base Hat üzerindeki bir dijital pine bağlanır.

### Röleyi bağlama

Grove rölesi Raspberry Pi'ye bağlanabilir.

#### Görev

Röleyi bağlayın.

![Bir Grove rölesi](../../../../../translated_images/tr/grove-relay.d426958ca210fbd0.webp)

1. Grove kablosunun bir ucunu röle üzerindeki yuvaya takın. Kablo yalnızca tek yönde takılabilir.

1. Raspberry Pi kapalıyken Grove kablosunun diğer ucunu, Grove Base Hat üzerindeki **D5** işaretli dijital yuvaya bağlayın. Bu yuva, GPIO pinlerinin yanındaki yuva sırasının soldan ikinci yuvasıdır. Toprak nem sensörünü **A0** yuvasına bağlı bırakın.

![D5 yuvasına bağlanmış Grove rölesi ve A0 yuvasına bağlanmış toprak nem sensörü](../../../../../translated_images/tr/pi-relay-and-soil-moisture-sensor.02f3198975b8c53e.webp)

1. Önceki dersten beri toprak nem sensörünü toprağa yerleştirmediyseniz şimdi yerleştirin.

## Röleyi programlama

Artık Raspberry Pi, bağlı röleyi kullanacak şekilde programlanabilir.

### Görev

Aygıtı programlayın.

1. Pi'yi açın ve başlatılmasını bekleyin

1. Açın `soil-moisture-sensor` önceki dersteki projeyi; henüz açık değilse VS Code'da açın. Bu projeye eklemeler yapacaksınız.

1. Aşağıdaki kodu `app.py` dosyasına, mevcut içe aktarma ifadelerinin altına ekleyin:

    ```python
    from grove.grove_relay import GroveRelay
    ```

    Bu ifade `GroveRelay` Grove rölesiyle etkileşim kurmak için Grove Python kitaplıklarından içe aktarır.

1. Aşağıdaki kodu `ADC` sınıf bildiriminin altına ekleyerek bir `GroveRelay` örneği oluşturun:

    ```python
    relay = GroveRelay(5)
    ```

    Bu, röleyi bağladığınız dijital pin olan **D5**, pinini kullanarak bir röle oluşturur.

1. Rölenin çalışıp çalışmadığını test etmek için aşağıdaki kodu `while True:` döngüsüne ekleyin:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Kod röleyi açar, 0,5 saniye bekler ve ardından röleyi kapatır.

1. Python uygulamasını çalıştırın. Röle her 10 saniyede bir açılıp kapanır ve açılmasıyla kapanması arasında yarım saniye bekler. Rölenin açılıp kapandığını tıklama sesinden duyacaksınız. Röle açıkken Grove kartındaki bir LED yanar, röle kapalıyken ise söner.

    ![Rölenin açılıp kapanması](../../../../../images/relay-turn-on-off.gif)

## Röleyi toprak nemine göre kontrol etme

Artık röle çalıştığına göre toprak nemi ölçümlerine göre kontrol edilebilir.

### Görev

Röleyi kontrol edin.

1. Röleyi test etmek için eklediğiniz 3 kod satırını silin. Yerlerine aşağıdaki kodu ekleyin:

    ```python
    if soil_moisture > 450:
        print("Soil Moisture is too low, turning relay on.")
        relay.on()
    else:
        print("Soil Moisture is ok, turning relay off.")
        relay.off()
    ```

    Bu kod, toprak nem sensöründen toprak nemi seviyesini kontrol eder. Seviye 450'nin üzerindeyse röleyi açar; 450'nin altına düştüğünde ise kapatır.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Python uygulamasını çalıştırın. Toprak nemi seviyesine bağlı olarak rölenin açıldığını veya kapandığını göreceksiniz. Kuru toprakta deneyin, ardından su ekleyin.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Bu kodu [code-relay/pi](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/pi) klasöründe bulabilirsiniz.

😀 Toprak nem sensörünüzün bir röleyi kontrol ettiği program başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->