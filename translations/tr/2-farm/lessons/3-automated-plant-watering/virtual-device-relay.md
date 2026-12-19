# Bir röleyi kontrol et - Sanal IoT Donanımı

Bu ders bölümünde, toprak nemi sensörüne ek olarak sanal IoT cihazınıza bir röle ekleyecek ve toprak nemi düzeyine göre kontrol edeceksiniz.

## Sanal Donanım

Sanal IoT cihazı, simüle edilmiş bir Grove rölesi kullanacak. Böylece bu laboratuvar, fiziksel bir Grove rölesiyle Raspberry Pi kullanmaya benzer.

Fiziksel bir IoT cihazında röle normalde açık olur (yani röleye sinyal gönderilmediğinde çıkış devresi açık veya bağlantısızdır). Böyle bir röle, 250 V ve 10 A değerlerine kadar çıkış devrelerini idare edebilir.

### CounterFit'e röle ekleme

Sanal bir röle kullanmak için onu CounterFit uygulamasına eklemeniz gerekir

#### Görev

Röleyi CounterFit uygulamasına ekleyin.

1. Önceki derste kullanılan `soil-moisture-sensor` projesini, zaten açık değilse VS Code'da açın. Bu projeye eklemeler yapacaksınız.

1. CounterFit web uygulamasının çalıştığından emin olun

1. Bir röle oluşturun:

    1. Şu *Eyleyici oluştur* kutusunda, şu *Eyleyiciler* bölmesinde, açılır menüden *Eyleyici türü* seçeneğini belirleyin ve *Röle'yi seçin*.

    1. Şunu *Pin* olarak ayarlayın: *5*

    1. Ardından **Ekle** düğmesini seçerek röleyi Pin 5'te oluşturun

    ![Röle ayarları](../../../../../translated_images/tr/counterfit-create-relay.fa7c40fd0f2f6afc.webp)

    Röle oluşturulur ve eyleyiciler listesinde görünür.

    ![Oluşturulan röle](../../../../../translated_images/tr/counterfit-relay.bbf74c1dbdc8b9ac.webp)

## Röleyi programlama

Toprak nemi sensörü uygulaması artık sanal röleyi kullanacak şekilde programlanabilir.

### Görev

Sanal cihazı programlayın.

1. Önceki derste kullanılan `soil-moisture-sensor` projesini, zaten açık değilse VS Code'da açın. Bu projeye eklemeler yapacaksınız.

1. Mevcut içe aktarma ifadelerinin altındaki `app.py` dosyaya aşağıdaki kodu ekleyin:

    ```python
    from counterfit_shims_grove.grove_relay import GroveRelay
    ```

    Bu ifade `GroveRelay` sanal Grove rölesiyle etkileşim kurmak için Grove Python shim kitaplıklarından içe aktarır.

1. Bir `ADC` sınıfının bildiriminden sonra, bir `GroveRelay` örneği oluşturmak için aşağıdaki kodu ekleyin:

    ```python
    relay = GroveRelay(5)
    ```

    Bu, röleyi **5**, piniyle oluşturur; röleyi bu pine bağladınız.

1. Rölenin çalıştığını test etmek için aşağıdakileri `while True:` döngüsüne ekleyin:

    ```python
    relay.on()
    time.sleep(.5)
    relay.off()
    ```

    Kod röleyi açar, 0,5 saniye bekler ve ardından röleyi kapatır.

1. Python uygulamasını çalıştırın. Röle her 10 saniyede bir açılıp kapanacak ve açılma ile kapanma arasında yarım saniyelik bir gecikme olacaktır. Röle açılıp kapandıkça CounterFit uygulamasındaki sanal rölenin kapanıp açıldığını göreceksiniz.

    ![Sanal rölenin açılıp kapanması](../../../../../images/virtual-relay-turn-on-off.gif)

## Röleyi toprak nemine göre kontrol etme

Artık röle çalıştığına göre, toprak nemi ölçümlerine yanıt verecek şekilde kontrol edilebilir.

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

    Bu kod, toprak nemi sensöründen toprak nemi düzeyini denetler. Değer 450'nin üzerindeyse röleyi açar; 450'nin altına düşerse kapatır.

    > 💁 Remember the capacitive soil moisture sensor reads the lower the soil moisture level, the more moisture there is in the soil and vice versa.

1. Python uygulamasını çalıştırın. Toprak nemi düzeyine bağlı olarak rölenin açılıp kapandığını göreceksiniz. Değeri değiştirmek için toprak nemi sensörünün *Değer* veya *Rastgele* ayarlarını değiştirin.

    ```output
    Soil Moisture: 638
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 452
    Soil Moisture is too low, turning relay on.
    Soil Moisture: 347
    Soil Moisture is ok, turning relay off.
    ```

> Bu kodu şu konumda bulabilirsiniz: [code-relay/virtual-device](../../../../../2-farm/lessons/3-automated-plant-watering/code-relay/virtual-device) klasöründe.

😀 Sanal toprak nemi sensörünüzün röleyi kontrol ettiği program başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->