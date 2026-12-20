# Toprak nemini ölçme - Sanal IoT Donanımı

Dersin bu bölümünde sanal IoT cihazınıza kapasitif bir toprak nemi sensörü ekleyecek ve sensörden değerler okuyacaksınız.

## Sanal Donanım

Sanal IoT cihazı, simüle edilmiş bir Grove kapasitif toprak nemi sensörü kullanacak. Böylece bu laboratuvar, fiziksel bir Grove kapasitif toprak nemi sensörü kullanılan Raspberry Pi ile yapılan laboratuvarla aynı kalır.

Fiziksel bir IoT cihazında toprak nemi sensörü, toprağın kapasitansını algılayarak toprak nemini ölçen kapasitif bir sensör olurdu. Kapasitans, toprak nemi değiştikçe değişen bir özelliktir. Toprak nemi arttıkça gerilim azalır.

Bu analog bir sensördür; bu nedenle 1-1.023 arasında bir değer bildirmek için simüle edilmiş 10 bitlik bir ADC kullanır.

### CounterFit'e toprak nemi sensörünü ekleme

Sanal bir toprak nemi sensörü kullanmak için onu CounterFit uygulamasına eklemeniz gerekir

#### Görev - CounterFit'e toprak nemi sensörünü ekleme

Toprak nemi sensörünü CounterFit uygulamasına ekleyin.

1. Bilgisayarınızda adlı bir klasörde yeni bir Python uygulaması oluşturun `soil-moisture-sensor` adlı tek bir dosyayla `app.py` ve bir Python sanal ortamı oluşturup CounterFit pip paketlerini ekleyin.

    > ⚠️ Gerekirse [CounterFit Python projesi oluşturma ve kurma yönergelerine 1. dersten başvurabilirsiniz](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. CounterFit web uygulamasının çalıştığından emin olun

1. Bir toprak nemi sensörü oluşturun:

    1. Şu *Sensör oluştur* kutusunda, *Sensörler* bölmesinde, *Sensör türü* kutusunu açıp *Toprak Nemi'ni seçin*.

    1. Şunu *Birimler* olarak *BirimYok*

    1. Şundan emin olun: *Pin* değeri *0*

    1. Şu düğmeyi seçin: **Ekle** düğmesiyle *Toprak Nemi* sensörünü 0 numaralı pine ekleyin

    ![Toprak nemi sensörü ayarları](../../../../../translated_images/tr/counterfit-create-soil-moisture-sensor.35266135a5e0ae68.webp)

    Toprak nemi sensörü oluşturulur ve sensör listesinde görünür.

    ![Oluşturulan toprak nemi sensörü](../../../../../translated_images/tr/counterfit-soil-moisture-sensor.81742b2de0e9de60.webp)

## Toprak nemi sensörü uygulamasını programlama

Toprak nemi sensörü uygulaması artık CounterFit sensörleri kullanılarak programlanabilir.

### Görev - toprak nemi sensörü uygulamasını programlama

Toprak nemi sensörü uygulamasını programlayın.

1. Şundan emin olun: `soil-moisture-sensor` uygulaması VS Code'da açık

1. Şunu açın: `app.py` dosyasını

1. Aşağıdaki kodu dosyanın en üstüne ekleyin: `app.py` uygulamayı CounterFit'e bağlamak için:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Aşağıdaki kodu `app.py` dosyasına ekleyerek gerekli kitaplıkları içe aktarın:

    ```python
    import time
    from counterfit_shims_grove.adc import ADC
    ```

    Bu `import time` ifadesi, `time` modülünü içe aktarır; bu modül bu ödevin ilerleyen bölümlerinde kullanılacaktır.

    The `from counterfit_shims_grove.adc import ADC` statement imports the `ADC` class to interact with a virtual analog to digital converter that can connect to a CounterFit sensor.

1. Sınıfın bir örneğini oluşturmak için aşağıdaki kodu bunun altına ekleyin: `ADC` sınıfı:

    ```python
    adc = ADC()
    ```

1. Bu ADC'den 0 numaralı pine bağlı olarak okuma yapan ve sonucu konsola yazan sonsuz bir döngü ekleyin. Döngü, okumalar arasında 10 saniye bekleyebilir.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)
    
        time.sleep(10)
    ```

1. Uygulama tarafından okunacak toprak nemi sensörünün değerini CounterFit uygulamasından değiştirin. Bunu iki yoldan biriyle yapabilirsiniz:

    * Toprak nemi sensörünün *Değer* kutusuna bir sayı girin, ardından **Ayarla** düğmesini seçin. Girdiğiniz sayı, sensörün döndürdüğü değer olur.

    * Şunu işaretleyin: *Rastgele* onay kutusunu işaretleyip *En Az* ve *En Çok* değerlerini girin, ardından **Ayarla** düğmesini seçin. Sensör her değer okuduğunda, *En Az* ile *En Çok*.

1. arasında rastgele bir sayı okur. *Python uygulamasını çalıştırın. Toprak nemi ölçümlerinin konsola yazıldığını göreceksiniz. Değerin değiştiğini görmek için* Değer *veya* Rastgele ayarlarını değiştirin.

    ```output
    (.venv) ➜ soil-moisture-sensor $ python app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

> Bu kodu [code/virtual-device](../../../../../2-farm/lessons/2-detect-soil-moisture/code/virtual-device) klasöründe bulabilirsiniz.

😀 Toprak nemi sensörü programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->