# Bir röleyi kontrol etme - Wio Terminal

Bu dersin bu bölümünde, toprak nem sensörüne ek olarak Wio Terminal'inize bir röle ekleyecek ve röleyi toprak nem seviyesine göre kontrol edeceksiniz.

## Donanım

Wio Terminal için bir röle gerekir.

Kullanacağınız röle bir [Grove rölesidir](https://www.seeedstudio.com/Grove-Relay.html), normalde açık bir röle (yani röleye sinyal gönderilmediğinde çıkış devresi açık veya bağlantısızdır) ve 250 V ile 10 A'ya kadar olan çıkış devrelerini destekleyebilir.

Bu dijital bir aktüatördür, bu nedenle Wio Terminal üzerindeki dijital pinlere bağlanır. Birleşik analog/dijital bağlantı noktası toprak nem sensörüyle zaten kullanılıyor, bu nedenle bu röleyi birleşik I<sub>2</sub>C ve dijital bağlantı noktası olan diğer bağlantı noktasına takın.

### Röleyi bağlama

Grove rölesi, Wio Terminal'in dijital bağlantı noktasına bağlanabilir.

#### Görev

Röleyi bağlayın.

![Bir Grove rölesi](../../../../../translated_images/tr/grove-relay.d426958ca210fbd0.webp)

1. Bir Grove kablosunun bir ucunu rölenin yuvasına takın. Yalnızca tek yönde takılabilir.

1. Wio Terminal bilgisayarınızdan veya başka bir güç kaynağından ayrılmış durumdayken, Grove kablosunun diğer ucunu ekrana bakarken Wio Terminal'in sol tarafındaki Grove yuvasına bağlayın. Toprak nem sensörünü sağ yuvadaki bağlantısında bırakın.

![Sol yuvaya bağlı Grove rölesi ve sağ yuvaya bağlı toprak nem sensörü](../../../../../translated_images/tr/wio-relay-and-soil-moisture-sensor.ed722202d42babe0.webp)

1. Önceki dersten beri takılı değilse toprak nem sensörünü toprağa yerleştirin.

## Röleyi programlama

Artık Wio Terminal, bağlı röleyi kullanacak şekilde programlanabilir.

### Görev

Cihazı programlayın.

1. Açın `soil-moisture-sensor` henüz açık değilse VS Code'da önceki derste oluşturduğunuz projeyi. Bu projeye ekleme yapacaksınız.

2. Bu aktüatör için bir kitaplık yoktur; yüksek veya düşük sinyalle kontrol edilen dijital bir aktüatördür. Açmak için pine yüksek sinyal gönderirsiniz (3.3V), kapatmak içinse düşük sinyal gönderirsiniz (0V). Bunu yerleşik Arduino [`digitalWrite`](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalwrite/) işlevini kullanarak yapabilirsiniz. Önce röleye gerilim göndermek üzere birleşik I `setup` işlevinin altına aşağıdakileri ekleyerek birleşik I<sub>2</sub>C/dijital bağlantı noktasını çıkış pini olarak ayarlayın:

    ```cpp
    pinMode(PIN_WIRE_SCL, OUTPUT);
    ```

    `PIN_WIRE_SCL` birleşik I bağlantı noktasının numarasıdır<sub>2</sub>C/dijital bağlantı noktası.

1. Rölenin çalıştığını test etmek için aşağıdakileri `loop` işlevine, son `delay`:

    ```cpp
    digitalWrite(PIN_WIRE_SCL, HIGH);
    delay(500);
    digitalWrite(PIN_WIRE_SCL, LOW);
    ```

    Kod, röleyi açmak için bağlı olduğu pine yüksek sinyal yazar ve 500 ms bekler (yarım saniye), ardından röleyi kapatmak için düşük sinyal yazar.

1. Kodu derleyin ve Wio Terminal'e yükleyin.

1. Yüklendikten sonra röle, açılıp kapanma arasında yarım saniye gecikmeyle her 10 saniyede bir açılıp kapanır. Rölenin açılırken ve kapanırken çıkardığı tık sesini duyacaksınız. Röle açıkken Grove kartındaki bir LED yanar, kapalıyken söner.

    ![Rölenin açılıp kapanması](../../../../../images/relay-turn-on-off.gif)

## Röleyi toprak nemine göre kontrol etme

Röle artık çalıştığına göre toprak nemi ölçümlerine göre kontrol edilebilir.

### Görev

Röleyi kontrol edin.

1. Röleyi test etmek için eklediğiniz 3 kod satırını silin. Yerlerine aşağıdaki kodu ekleyin:

    ```cpp
    if (soil_moisture > 450)
    {
        Serial.println("Soil Moisture is too low, turning relay on.");
        digitalWrite(PIN_WIRE_SCL, HIGH);
    }
    else
    {
        Serial.println("Soil Moisture is ok, turning relay off.");
        digitalWrite(PIN_WIRE_SCL, LOW);
    }
    ```

    Bu kod, toprak nem sensöründen toprak nemi seviyesini kontrol eder. Değer 450'nin üzerindeyse röleyi açar, 450'nin altına düştüğünde ise kapatır.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Kodu derleyin ve Wio Terminal'e yükleyin.

1. Cihazı seri monitör üzerinden izleyin. Toprak nemi seviyesine bağlı olarak rölenin açılıp kapandığını göreceksiniz. Önce kuru toprakta deneyin, ardından su ekleyin.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> 💁 Bu kodu [code-relay/wio-terminal](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/wio-terminal) klasöründe bulabilirsiniz.

😀 Toprak nem sensörünüzü kullanarak röleyi kontrol eden programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->