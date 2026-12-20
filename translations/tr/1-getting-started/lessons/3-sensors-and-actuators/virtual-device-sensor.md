# Gece lambası oluşturma - Sanal IoT donanımı

Bu dersin bu bölümünde sanal IoT cihazınıza bir ışık sensörü ekleyeceksiniz.

## Sanal donanım

Gece lambası, CounterFit uygulamasında oluşturulan bir sensöre ihtiyaç duyar.

Sensör bir **ışık sensörüdür**. Fiziksel bir IoT cihazında bu, bir [fotodiyot](https://wikipedia.org/wiki/Photodiode) olurdu; ışığı elektrik sinyaline dönüştürür. Işık sensörleri, [lüks](https://wikipedia.org/wiki/Lux).

### Sensörleri CounterFit'e ekleme

Sanal bir ışık sensörü kullanmak için onu CounterFit uygulamasına eklemeniz gerekir

#### Görev - sensörleri CounterFit'e ekleme

CounterFit uygulamasına ışık sensörünü ekleyin.

1. Bu ödevin önceki bölümünden CounterFit web uygulamasının çalıştığından emin olun. Çalışmıyorsa başlatın.

1. Bir ışık sensörü oluşturun:

    1. içindeki *Sensör oluştur* kutusunda, *Sensörler* bölmesinde *Sensör türü* kutusunun açılır menüsüne tıklayın ve *Işık*.

    1. öğesini seçin. *Birimler* ayarını *NoUnits*

    1. olarak bırakın. *Pim* değerinin *0*

    1. olarak ayarlandığından emin olun. **Ekle** düğmesini seçerek Pim 0'da ışık sensörü oluşturun

    ![Işık sensörü ayarları](../../../../../translated_images/tr/counterfit-create-light-sensor.9f36a5e0d4458d8d.webp)

    Işık sensörü oluşturulacak ve sensörler listesinde görünecektir.

    ![Oluşturulan ışık sensörü](../../../../../translated_images/tr/counterfit-light-sensor.5d0f5584df56b90f.webp)

## Işık sensörünü programlama

Artık cihaz, yerleşik ışık sensörünü kullanacak şekilde programlanabilir.

### Görev - ışık sensörünü programlama

Cihazı programlayın.

1. Bu ödevin önceki bölümünde oluşturduğunuz gece lambası projesini VS Code'da açın. Gerekirse sanal ortamı kullandığından emin olmak için terminali sonlandırıp yeniden oluşturun.

1. Şu `app.py` dosyasını açın

1. Aşağıdaki kodu `app.py` dosyasının en üstüne, geri kalan `import` ifadeleriyle birlikte gerekli kitaplıkları içe aktarmak için ekleyin:

    ```python
    import time
    from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor
    ```

    ifadesi `import time` Python `time` modülünü içe aktarır; bu modül ödevin ilerleyen kısmında kullanılacaktır.

    The `from counterfit_shims_grove.grove_light_sensor_v1_2 import GroveLightSensor` statement imports the `GroveLightSensor` from the CounterFit Grove shim Python libraries. This library has code to interact with a light sensor created in the CounterFit app.

1. Işık sensörünü yöneten sınıfların örneklerini oluşturmak için aşağıdaki kodu dosyanın en altına ekleyin:

    ```python
    light_sensor = GroveLightSensor(0)
    ```

    Bu satır `light_sensor = GroveLightSensor(0)` sınıfının bir örneğini oluşturur ve `GroveLightSensor` pimine bağlar **0** - ışık sensörünün bağlı olduğu CounterFit Grove pini.

1. Işık sensörü değerini sorgulamak ve konsola yazdırmak için yukarıdaki kodun ardından sonsuz bir döngü ekleyin:

    ```python
    while True:
        light = light_sensor.light
        print('Light level:', light)
    ```

    Bu, geçerli ışık düzeyini `light` özelliğini kullanarak okuyacaktır; bu özellik `GroveLightSensor` sınıfına aittir. Bu özellik pinden analog değeri okur. Ardından bu değer konsola yazdırılır.

1. Saniyede bir kez kısa bir bekleme eklemek için `while` döngüsünün sonuna küçük bir uyku süresi ekleyin; ışık düzeylerinin sürekli kontrol edilmesi gerekmez. Uyku süresi cihazın güç tüketimini azaltır.

    ```python
    time.sleep(1)
    ```

1. Python uygulamanızı çalıştırmak için VS Code Terminal'de aşağıdaki komutu çalıştırın:

    ```sh
    python3 app.py
    ```

    Işık değerleri konsola yazdırılır. Başlangıçta bu değer 0 olacaktır.

1. Uygulama tarafından okunacak ışık sensörü değerini CounterFit uygulamasından değiştirin. Bunu iki yoldan biriyle yapabilirsiniz:

    * Işık sensörü için *Değer* kutusuna bir sayı girin, ardından **Ayarla** düğmesini seçin. Girdiğiniz sayı, sensör tarafından döndürülen değer olacaktır.

    * Işık sensörü için *Rastgele* onay kutusunu işaretleyin ve bir *En Düşük* ve *En Yüksek* değer girin, ardından **Ayarla** düğmesini seçin. Sensör her değer okuduğunda, *En Düşük* ile *En Yüksek*.

    arasında rastgele bir sayı okuyacaktır. Ayarladığınız değerler konsola yazdırılır. Değerin değişmesini sağlamak için *Değer* veya *Rastgele* ayarlarını değiştirin.

    ```output
    (.venv) ➜  GroveTest python3 app.py 
    Light level: 143
    Light level: 244
    Light level: 246
    Light level: 253
    ```

> 💁 Bu kodu şu klasörde bulabilirsiniz: [code-sensor/virtual-device](../../../../../1-getting-started/lessons/3-sensors-and-actuators/code-sensor/virtual-device) klasörü.

😀 Gece lambası programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->