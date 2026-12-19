# Bir gece lambası yapın - Raspberry Pi

Bu dersin bu bölümünde Raspberry Pi'nize bir LED ekleyecek ve onu kullanarak bir gece lambası yapacaksınız.

## Donanım

Gece lambası için artık bir eyleyici gerekiyor.

Eyleyici bir **LED'dir**, bir [ışık yayan diyot](https://wikipedia.org/wiki/Light-emitting_diode) ve içinden akım geçtiğinde ışık yayar. Bu, açık ve kapalı olmak üzere 2 durumu olan dijital bir eyleyicidir. 1 değeri göndermek LED'i yakar, 0 değeri göndermek ise söndürür. LED, harici bir Grove eyleyicisidir ve Raspberry Pi üzerindeki Grove Base hat'a bağlanmalıdır.

Gece lambasının sözde kodla mantığı şöyledir:

```output
Check the light level.
If the light is less than 300
    Turn the LED on
Otherwise
    Turn the LED off
```

### LED'i bağlayın

Grove LED, rengini seçmenize olanak tanıyan çeşitli LED'lerden oluşan bir modül olarak sunulur.

#### Görev - LED'i bağlama

LED'i bağlayın.

![Bir Grove LED](../../../../../translated_images/tr/grove-led.6c853be93f473cf2.webp)

1. En sevdiğiniz LED'i seçin ve bacaklarını LED modülündeki iki deliğe yerleştirin.

    LED'ler ışık yayan diyotlardır ve diyotlar akımı yalnızca tek yönde iletebilen elektronik aygıtlardır. Bu nedenle LED doğru yönde bağlanmalıdır; aksi takdirde çalışmaz.

    LED'in bacaklarından biri pozitif, diğeri negatif pindir. LED tam yuvarlak değildir ve bir tarafı biraz daha düzdür. Biraz daha düz olan taraf negatif pindir. LED'i modüle bağlarken, yuvarlak tarafa yakın pinin, üzerinde **+** işareti bulunan modülün dış tarafındaki yuvaya, daha düz tarafın ise modülün ortasına daha yakın yuvaya bağlandığından emin olun.

1. LED modülünde parlaklığı kontrol etmenizi sağlayan döner bir düğme vardır. Başlangıçta küçük bir yıldız tornavidayla saat yönünün tersine gidebildiği kadar çevirerek düğmeyi sonuna kadar açın.

1. Grove kablosunun bir ucunu LED modülündeki yuvaya takın. Yalnızca tek yönde takılabilir.

1. Raspberry Pi'nin gücü kapalıyken Grove kablosunun diğer ucunu, üzerinde **D5** işareti bulunan ve Pi'ye takılı Grove Base hat üzerindeki dijital yuvaya bağlayın. Bu yuva, GPIO pinlerinin yanındaki yuva sırasının en solundan ikinci sıradadır.

![D5 yuvasına bağlı Grove LED](../../../../../translated_images/tr/pi-led.97f1d474981dc35d.webp)

## Gece lambasını programlayın

Artık Grove ışık sensörünü ve Grove LED'i kullanarak gece lambasını programlayabilirsiniz.

### Görev - gece lambasını programlama

Gece lambasını programlayın.

1. Pi'yi açın ve önyüklemenin tamamlanmasını bekleyin

1. Ödevin önceki bölümünde oluşturduğunuz gece lambası projesini, doğrudan Pi üzerinde çalıştırarak veya Remote SSH eklentisiyle bağlanarak VS Code'da açın.

1. Gerekli bir kitaplığı içe aktarmak için aşağıdaki kodu `app.py` dosyasına ekleyin. Bu kod dosyanın en üstüne, diğer `import` satırlarının altına eklenmelidir.

    ```python
    from grove.grove_led import GroveLed
    ```

    Bu `from grove.grove_led import GroveLed` ifadesi `GroveLed` Grove Python kitaplıklarındaki sınıfı içe aktarır. Bu kitaplıkta bir Grove LED ile etkileşim kurmaya yarayan kod bulunur.

1. LED'i yöneten sınıfın bir örneğini oluşturmak için aşağıdaki kodu `light_sensor` bildiriminden sonra ekleyin:

    ```python
    led = GroveLed(5)
    ```

    Bu satır `led = GroveLed(5)` sınıfının bir örneğini oluşturur ve `GroveLed` pinine bağlar: **D5** LED'nin bağlı olduğu dijital Grove pini.

    > 💁 All the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Işık düzeylerini kontrol etmek ve LED'i açıp kapatmak için `while` döngüsünün içine ve `time.sleep` satırından önce bir denetim ekleyin:

    ```python
    if light < 300:
        led.on()
    else:
        led.off()
    ```

    Bu kod `light` değerini denetler. Değer 300'den küçükse, LED'e 1 dijital değeri gönderen ve LED'i yakan `on` yöntemini `GroveLed` sınıfında çağırır. Işık değeri 300'e eşit veya daha büyükse, LED'e 0 dijital değeri gönderip LED'i söndüren `off` yöntemini çağırır.

    > 💁 This code should be indented to the same level as the `print('Light level:', light)` line to be inside the while loop!

    > 💁 When sending digital values to actuators, a 0 value is 0V, and a 1 value is the max voltage for the device. For the Raspberry Pi with Grove sensors and actuators, the 1 voltage is 3.3V.

1. Python uygulamanızı çalıştırmak için VS Code Terminali'nde aşağıdaki komutu çalıştırın:

    ```sh
    python3 app.py
    ```

    Işık değerleri konsola yazdırılır.

    ```output
    pi@raspberrypi:~/nightlight $ python3 app.py 
    Light level: 634
    Light level: 634
    Light level: 634
    Light level: 230
    Light level: 104
    Light level: 290
    ```

1. Işık sensörünün üzerini kapatıp tekrar açın. Işık düzeyi 300 veya daha düşük olduğunda LED'in yandığını, 300'den yüksek olduğunda ise söndüğünü gözlemleyin.

    > 💁 LED yanmazsa doğru yönde bağlandığından ve döner düğmenin tamamen açık olduğundan emin olun.

![Işık düzeyi değiştikçe Pi'ye bağlı LED'in yanıp sönmesi](../../../../../images/pi-running-assignment-1-1.gif)

> Bu kodu [code-actuator/pi](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-actuator/pi) klasöründe bulabilirsiniz.

😀 Gece lambası programınız başarıyla tamamlandı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->