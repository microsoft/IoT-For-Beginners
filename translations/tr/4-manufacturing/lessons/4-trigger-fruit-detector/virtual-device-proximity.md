# Yakınlığı algılama - Sanal IoT Donanımı

Bu ders bölümünde sanal IoT cihazınıza bir yakınlık sensörü ekleyecek ve sensörden uzaklık bilgisini okuyacaksınız.

## Donanım

Sanal IoT cihazı, simüle edilmiş bir uzaklık sensörü kullanacak.

Fiziksel bir IoT cihazında uzaklığı algılamak için lazer mesafe ölçüm modülüne sahip bir sensör kullanırdınız.

### Uzaklık sensörünü CounterFit'e ekleme

Sanal bir uzaklık sensörü kullanmak için CounterFit uygulamasına bir tane eklemeniz gerekir

#### Görev - uzaklık sensörünü CounterFit'e ekleme

Uzaklık sensörünü CounterFit uygulamasına ekleyin.

1. Şunu açın: `fruit-quality-detector` VS Code'daki kodu açın ve sanal ortamın etkinleştirildiğinden emin olun.

1. Bir uzaklık sensörüyle konuşabilen CounterFit uyarlama katmanını yüklemek için ek bir Pip paketi yükleyin; bu katman, [rpi-vl53l0x Pip paketi](https://pypi.org/project/rpi-vl53l0x/)ile etkileşim kuran bir Python paketini simüle eder: [bir VL53L0X uçuş süresi uzaklık sensörü](https://wiki.seeedstudio.com/Grove-Time_of_Flight_Distance_Sensor-VL53L0X/). Bunu, sanal ortamın etkin olduğu bir terminalden yüklediğinizden emin olun.

    ```sh
    pip install counterfit-shims-rpi-vl53l0x
    ```

1. CounterFit web uygulamasının çalıştığından emin olun

1. Bir uzaklık sensörü oluşturun:

    1. Şuradaki *Sensör oluştur* kutusunda, *Sensörler* bölmesindeki *Sensör türü* kutusunu açılır listeden seçin ve *Uzaklık*.

    1. Ayarını *Birimler* olarak bırakın `Millimeter`

    1. Bu sensör bir I<sup>2</sup>C sensörüdür; bu nedenle adresini `0x29`olarak ayarlayın. Fiziksel bir VL53L0X sensörü kullansaydınız, adresi sabit kodlanmış olurdu.

    1. Şunu seçin: **Ekle** uzaklık sensörünü oluşturmak için düğmesine basın

    ![Uzaklık sensörünün ayarları](../../../../../translated_images/tr/counterfit-create-distance-sensor.967c9fb98f27888d.webp)

    Uzaklık sensörü oluşturulur ve sensörler listesinde görünür.

    ![Oluşturulan uzaklık sensörü](../../../../../translated_images/tr/counterfit-distance-sensor.079eefeeea0b68af.webp)

## Uzaklık sensörünü programlama

Sanal IoT cihazı artık simüle edilmiş uzaklık sensörünü kullanacak şekilde programlanabilir.

### Görev - uçuş süresi sensörünü programlama

1. Yeni bir dosya oluşturun `fruit-quality-detector` projesinde, adı `distance-sensor.py`.

    > 💁 Birden fazla IoT cihazını simüle etmenin kolay bir yolu, her birini farklı bir Python dosyasında tanımlayıp aynı anda çalıştırmaktır.

1. Aşağıdaki kodla CounterFit'e bağlantı başlatın:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Bunun altına aşağıdaki kodu ekleyin:

    ```python
    import time
    
    from counterfit_shims_rpi_vl53l0x.vl53l0x import VL53L0X
    ```

    Bu, VL53L0X uçuş süresi sensörünün sensör kitaplığı uyarlama katmanını içe aktarır.

1. Bunun altına, sensöre erişmek için aşağıdaki kodu ekleyin:

    ```python
    distance_sensor = VL53L0X()
    distance_sensor.begin()
    ```

    Bu kod bir uzaklık sensörü tanımlar ve ardından sensörü başlatır.

1. Son olarak, uzaklıkları okumak için sonsuz bir döngü ekleyin:

    ```python
    while True:
        distance_sensor.wait_ready()
        print(f'Distance = {distance_sensor.get_distance()} mm')
        time.sleep(1)
    ```

    Bu kod, sensörden okunmaya hazır bir değer gelmesini bekler ve ardından bu değeri konsola yazdırır.

1. Bu kodu çalıştırın.

    > 💁 Bu dosyanın adının `distance-sensor.py`! olduğunu unutmayın; bunu `app.py`.

1. Python ile çalıştırdığınızdan emin olun.

    ```output
    (.venv) ➜  fruit-quality-detector python distance-sensor.py 
    Distance = 37 mm
    Distance = 42 mm
    Distance = 29 mm
    ```

> Konsolda uzaklık ölçümlerinin göründüğünü göreceksiniz. Değerin değiştiğini görmek için CounterFit'teki değeri değiştirin veya rastgele değerler kullanın. [💁 Bu kodu şu klasörde bulabilirsiniz:/code-proximity](../../../../../4-manufacturing/lessons/4-trigger-fruit-detector/code-proximity/virtual-iot-device) virtual-iot-device

klasörü.!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->