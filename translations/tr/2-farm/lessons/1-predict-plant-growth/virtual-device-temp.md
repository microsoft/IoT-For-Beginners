# Sıcaklığı ölçme - Sanal IoT Donanımı

Bu dersin bu bölümünde sanal IoT cihazınıza bir sıcaklık sensörü ekleyeceksiniz.

## Sanal Donanım

Sanal IoT cihazı, benzetilmiş bir Grove Dijital Nem ve Sıcaklık sensörü kullanacak. Böylece bu laboratuvar, fiziksel bir Grove DHT11 sensörüyle Raspberry Pi kullanıldığında olduğu gibi çalışır.

Sensör, bir **sıcaklık sensörünü** bir **nem sensörüyle**, birleştirir; ancak bu laboratuvarda yalnızca sıcaklık sensörü bileşeniyle ilgileniyorsunuz. Fiziksel bir IoT cihazında sıcaklık sensörü, sıcaklık değiştikçe dirençteki değişimi algılayarak sıcaklığı ölçen bir [termistör](https://wikipedia.org/wiki/Thermistor) olurdu. Sıcaklık sensörleri genellikle, ölçülen direnci dahili olarak Santigrat derece cinsinden sıcaklığa dönüştüren dijital sensörlerdir (ya da Kelvin veya Fahrenheit cinsinden).

### Sensörleri CounterFit'e ekleme

Sanal bir nem ve sıcaklık sensörü kullanmak için iki sensörü de CounterFit uygulamasına eklemeniz gerekir

#### Görev - sensörleri CounterFit'e ekleme

Nem ve sıcaklık sensörlerini CounterFit uygulamasına ekleyin.

1. Bilgisayarınızda, adlı bir klasörde yeni bir Python uygulaması oluşturun `temperature-sensor` adlı tek bir dosya `app.py` ve bir Python sanal ortamı oluşturup CounterFit pip paketlerini ekleyin.

    > ⚠️ Gerekirse [1. derste CounterFit Python projesi oluşturma ve kurma talimatlarına başvurabilirsiniz](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. DHT11 sensörü için bir CounterFit shim'i yüklemek üzere ek bir Pip paketi yükleyin. Bunu, sanal ortam etkinleştirilmiş bir terminalden yüklediğinizden emin olun.

    ```sh
    pip install counterfit-shims-seeed-python-dht
    ```

1. CounterFit web uygulamasının çalıştığından emin olun

1. Bir nem sensörü oluşturun:

    1. içindeki *Sensör oluştur* kutusunda, *Sensörler* bölmesinde, açılır *Sensör türü* kutusunu açıp *Nem*.

    1. öğesini seçin *Birimler* ayarını *Yüzde*

    1. olarak bırakın *Pin* ayarının *5*

    1. olduğundan emin olun **Ekle** düğmesini seçerek Pin 5'te nem sensörünü oluşturun

    ![Nem sensörü ayarları](../../../../../translated_images/tr/counterfit-create-humidity-sensor.2750e27b6f30e09c.webp)

    Nem sensörü oluşturulur ve sensörler listesinde görünür.

    ![Oluşturulan nem sensörü](../../../../../translated_images/tr/counterfit-humidity-sensor.7b12f7f339e430cb.webp)

1. Bir sıcaklık sensörü oluşturun:

    1. içindeki *Sensör oluştur* kutusunda, *Sensörler* bölmesinde, açılır *Sensör türü* kutusunu açıp *Sıcaklık*.

    1. öğesini seçin *Birimler* ayarını *Santigrat*

    1. olarak bırakın *Pin* ayarının *6*

    1. olduğundan emin olun **Ekle** düğmesini seçerek Pin 6'da sıcaklık sensörünü oluşturun

    ![Sıcaklık sensörü ayarları](../../../../../translated_images/tr/counterfit-create-temperature-sensor.199350ed34f7343d.webp)

    Sıcaklık sensörü oluşturulur ve sensörler listesinde görünür.

    ![Oluşturulan sıcaklık sensörü](../../../../../translated_images/tr/counterfit-temperature-sensor.f0560236c96a9016.webp)

## Sıcaklık sensörü uygulamasını programlama

Sıcaklık sensörü uygulaması artık CounterFit sensörleri kullanılarak programlanabilir.

### Görev - sıcaklık sensörü uygulamasını programlama

Sıcaklık sensörü uygulamasını programlayın.

1. öğesinin `temperature-sensor` VS Code'da açık olduğundan emin olun

1. dosyasını `app.py` açın

1. Uygulamayı CounterFit'e bağlamak için aşağıdaki kodu `app.py` başına ekleyin:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Gerekli kitaplıkları içe aktarmak için aşağıdaki kodu `app.py` dosyasına ekleyin:

    ```python
    import time
    from counterfit_shims_seeed_python_dht import DHT
    ```

    Buradaki `from seeed_dht import DHT` ifadesi, `DHT` modülündeki bir shim kullanarak sanal bir Grove sıcaklık sensörüyle etkileşim kuran sensör sınıfını içe aktarır. `counterfit_shims_seeed_python_dht` modülünden.

1. Sanal nem ve sıcaklık sensörünü yöneten sınıfın bir örneğini oluşturmak için yukarıdaki kodun ardından aşağıdaki kodu ekleyin:

    ```python
    sensor = DHT("11", 5)
    ```

    Bu, sanal `DHT` sensörünü yöneten **D**ijital **N**em ve **S**ıcaklık sensörü sınıfının bir örneğini tanımlar. İlk parametre, kullanılan sensörün sanal bir *DHT11* sensörü olduğunu koda bildirir. İkinci parametre, sensörün şu porta bağlı olduğunu koda bildirir `5`.

    > 💁 CounterFit simulates this combined humidity and temperature sensor by connecting to 2 sensors, a humidity sensor on the pin given when the `DHT` class is created, and a temperature sensor that runs on the next pin. If the humidity sensor is on pin 5, the shim expects the temperatures sensor to be on pin 6.

1. Sıcaklık sensörü değerini sorgulamak ve konsola yazdırmak için yukarıdaki kodun sonuna sonsuz bir döngü ekleyin:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    çağrısı `sensor.read()` nem ve sıcaklık değerlerinden oluşan bir demet döndürür. Yalnızca sıcaklık değeri gerektiğinden nem yoksayılır. Ardından sıcaklık değeri konsola yazdırılır.

1. Sıcaklık düzeylerinin sürekli kontrol edilmesi gerekmediğinden, `loop` sonuna on saniyelik kısa bir bekleme ekleyin. Bekleme, cihazın güç tüketimini azaltır.

    ```python
    time.sleep(10)
    ```

1. Etkin bir sanal ortamın bulunduğu VS Code Terminalinde, Python uygulamanızı çalıştırmak için aşağıdakini yürütün:

    ```sh
    python app.py
    ```

1. CounterFit uygulamasında, uygulama tarafından okunacak sıcaklık sensörünün değerini değiştirin. Bunu iki yoldan biriyle yapabilirsiniz:

    * Sıcaklık sensörünün *Değer* kutusuna bir sayı girin, ardından **Ayarla** düğmesini seçin. Girdiğiniz sayı, sensör tarafından döndürülen değer olacaktır.

    * Sıcaklık sensörünün *Rastgele* onay kutusunu işaretleyin ve bir *En düşük* ve *En yüksek* değer girin, ardından **Ayarla** düğmesini seçin. Sensör her değer okuduğunda, arasında rastgele bir sayı okuyacaktır: *En düşük* ve *En yüksek*.

    Belirlediğiniz değerlerin konsolda göründüğünü görmelisiniz. Değerin değiştiğini görmek için *Değer* veya *Rastgele* ayarlarını değiştirin.

    ```output
    (.venv) ➜  temperature-sensor python app.py
    Temperature 28.25°C
    Temperature 30.71°C
    Temperature 25.17°C
    ```

> 💁 Bu kodu [code-temperature/virtual-device](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/virtual-device) klasöründe bulabilirsiniz.

😀 Sıcaklık sensörü programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->