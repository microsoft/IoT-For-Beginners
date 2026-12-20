# Toprak nemini ölçme - Raspberry Pi

Bu ders bölümünde Raspberry Pi'nize kapasitif bir toprak nem sensörü ekleyecek ve sensörden değerleri okuyacaksınız.

## Donanım

Raspberry Pi için kapasitif bir toprak nem sensörü gerekir.

Kullanacağınız sensör, [Kapasitif Toprak Nem Sensörü](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), toprağın nemi değiştikçe değişen bir özellik olan toprağın kapasitansını algılayarak toprak nemini ölçer. Toprak nemi arttıkça voltaj düşer.

Bu analog bir sensördür; bu nedenle analog bir pin kullanır ve voltajı 1-1.023 aralığında dijital bir sinyale dönüştürmek için Pi'deki Grove Base Hat üzerindeki 10 bitlik ADC'yi kullanır. Bu sinyal daha sonra Pi'nin GPIO pinleri üzerinden I<sup>2</sup>C ile gönderilir.

### Toprak nem sensörünü bağlama

Grove toprak nem sensörü Raspberry Pi'ye bağlanabilir.

#### Görev - toprak nem sensörünü bağlama

Toprak nem sensörünü bağlayın.

![Bir Grove toprak nem sensörü](../../../../../translated_images/tr/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Grove kablosunun bir ucunu toprak nem sensöründeki sokete takın. Yalnızca tek yönde takılabilir.

1. Raspberry Pi kapalıyken Grove kablosunun diğer ucunu Pi'ye takılı Grove Base Hat üzerindeki **A0** işaretli analog sokete bağlayın. Bu soket, GPIO pinlerinin yanındaki soket sırasının sağdan ikinci soketidir.

![A0 soketine bağlı Grove toprak nem sensörü](../../../../../translated_images/tr/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. Toprak nem sensörünü toprağa yerleştirin. Sensörde bir 'en yüksek yerleştirme çizgisi' vardır; sensörün üzerinde beyaz bir çizgidir. Sensörü bu çizgiye kadar, ancak çizgiyi geçmeyecek şekilde yerleştirin.

![Toprağa yerleştirilmiş Grove toprak nem sensörü](../../../../../translated_images/tr/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## Toprak nem sensörünü programlama

Raspberry Pi artık bağlı toprak nem sensörünü kullanacak şekilde programlanabilir.

### Görev - toprak nem sensörünü programlama

Aygıtı programlayın.

1. Pi'yi açın ve başlatılmasını bekleyin

1. VS Code'u doğrudan Pi'de başlatın veya Remote SSH uzantısıyla bağlanın.

    > ⚠️ Gerekirse [nightlight - ders 1'deki VS Code'u kurma ve başlatma talimatlarına başvurabilirsiniz](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Terminalden, şu konumda yeni bir klasör oluşturun: `pi` kullanıcının ana dizininde `soil-moisture-sensor`adını verin. Bu klasörde şu adlı bir dosya oluşturun: `app.py`.

1. Bu klasörü VS Code'da açın

1. Gerekli kitaplıkları içe aktarmak için `app.py` dosyasına aşağıdaki kodu ekleyin:

    ```python
    import time
    from grove.adc import ADC
    ```

    Şu `import time` ifadesi, `time` bu ödevin ilerleyen bölümlerinde kullanılacak modülü içe aktarır.

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. Bunun altına aşağıdaki kodu ekleyerek `ADC` sınıfının bir örneğini oluşturun:

    ```python
    adc = ADC()
    ```

1. A0 pinindeki bu ADC'den okuma yapan sonsuz bir döngü ekleyin ve sonucu konsola yazdırın. Bu döngü, okumalar arasında 10 saniye bekleyebilir.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Python uygulamasını çalıştırın. Toprak nemi ölçümlerinin konsola yazdırıldığını göreceksiniz. Toprağa biraz su ekleyin veya sensörü topraktan çıkarın ve değerin nasıl değiştiğini gözlemleyin.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    Yukarıdaki örnek çıktıda, su eklendikçe voltajın düştüğünü görebilirsiniz.

> 💁 Bu kodu [code/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) klasöründe bulabilirsiniz.

😀 Toprak nem sensörü programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->