# GPS verilerini oku - Sanal IoT Donanımı

Bu dersin bu bölümünde sanal IoT cihazınıza bir GPS sensörü ekleyecek ve sensörden değerler okuyacaksınız.

## Sanal Donanım

Sanal IoT cihazı, seri bağlantı noktası üzerinden UART aracılığıyla erişilebilen simüle edilmiş bir GPS sensörü kullanacak.

Fiziksel bir GPS sensöründe, GPS uydularından gelen radyo dalgalarını yakalayan ve GPS sinyallerini GPS verilerine dönüştüren bir anten bulunur. Sanal sürüm ise enlem ve boylam ayarlamanıza, ham NMEA cümleleri göndermenize veya sırayla döndürülebilecek birden fazla konum içeren bir GPX dosyası yüklemenize olanak tanıyarak bunu simüle eder.

> 🎓 NMEA cümleleri bu dersin ilerleyen bölümlerinde ele alınacaktır

### Sensörü CounterFit'e ekleyin

Sanal bir GPS sensörü kullanmak için CounterFit uygulamasına bir tane eklemeniz gerekir

#### Görev - sensörü CounterFit'e ekleme

GPS sensörünü CounterFit uygulamasına ekleyin.

1. Bilgisayarınızda, adlı bir klasörde yeni bir Python uygulaması oluşturun `gps-sensor` adlı tek bir dosyayla `app.py` ve bir Python sanal ortamı oluşturup CounterFit pip paketlerini ekleyin.

    > ⚠️ Gerekirse [1. derste bir CounterFit Python projesi oluşturma ve ayarlama talimatlarına başvurabilirsiniz](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Seri bağlantı üzerinden UART tabanlı sensörlerle iletişim kurabilen bir CounterFit shim'i yüklemek için ek bir Pip paketi kurun. Bu paketi, sanal ortam etkin durumdayken bir terminalden yüklediğinizden emin olun.

    ```sh
    pip install counterfit-shims-serial
    ```

1. CounterFit web uygulamasının çalıştığından emin olun

1. Bir GPS sensörü oluşturun:

    1. Şuradaki *Sensör oluştur* kutusunda, *Sensörler* bölmesindeki *Sensör türü* kutusunu açılır listeden seçip *UART GPS*.

    1. Bırakın *Bağlantı noktası* olarak ayarlı kalsın: */dev/ttyAMA0*

    1. Şunu seçin: **Ekle** GPS sensörünü şu bağlantı noktasında oluşturmak için: `/dev/ttyAMA0`

    ![GPS sensörünün ayarları](../../../../../translated_images/tr/counterfit-create-gps-sensor.6385dc9357d85ad1.webp)

    GPS sensörü oluşturulacak ve sensörler listesinde görünecektir.

    ![Oluşturulan GPS sensörü](../../../../../translated_images/tr/counterfit-gps-sensor.3fbb15af0a536756.webp)

## GPS sensörünü programlayın

Sanal IoT cihazı artık sanal GPS sensörünü kullanacak şekilde programlanabilir.

### Görev - GPS sensörünü programlama

GPS sensörü uygulamasını programlayın.

1. Şundan emin olun: `gps-sensor` uygulama VS Code'da açık olsun

1. Şunu açın: `app.py` dosyasını

1. Uygulamayı CounterFit'e bağlamak için aşağıdaki kodu şunun en üstüne ekleyin: `app.py` Gerekli bazı kitaplıkları ve CounterFit seri bağlantı noktası kitaplığını içe aktarmak için aşağıdaki kodu bunun altına ekleyin:

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Seri bağlantı noktasından okuyup değerleri konsola yazdırmak için aşağıdaki kodu bunun altına ekleyin:

    ```python
    import time
    import counterfit_shims_serial
    
    serial = counterfit_shims_serial.Serial('/dev/ttyAMA0')
    ```

    Bu kod, `serial` modülünü `counterfit_shims_serial` Pip paketinden içe aktarır. Ardından `/dev/ttyAMA0` seri bağlantı noktasına bağlanır. Bu, sanal GPS sensörünün UART bağlantı noktası için kullandığı seri bağlantı noktası adresidir.

1. Seri bağlantı noktasından okumak ve değerleri konsola yazdırmak için aşağıdaki kodu bunun altına ekleyin:

    ```python
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    Adlı bir işlev `print_gps_data` tanımlanır; bu işlev, kendisine iletilen satırı konsola yazdırır.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Bu kodu çalıştırırken CounterFit uygulamasının çalıştığı terminalden farklı bir terminal kullandığınızdan emin olun; böylece CounterFit uygulaması çalışmaya devam eder.

1. CounterFit uygulamasında GPS sensörünün değerini değiştirin. Bunu şu yollardan biriyle yapabilirsiniz:

    * Şunu ayarlayın: **Kaynak** olarak `Lat/Lon`, ardından açıkça bir enlem, boylam ve GPS konum sabitlemesi için kullanılan uydu sayısı belirleyin. Bu değer yalnızca bir kez gönderilir; bu nedenle **Yinele** verilerin her saniye yinelenmesi için kutusunu işaretleyin.

      ![Enlem ve boylam seçiliyken GPS sensörü](../../../../../translated_images/tr/counterfit-gps-sensor-latlon.008c867d75464fbe.webp)

    * Şunu ayarlayın: **Kaynak** olarak `NMEA` ve metin kutusuna birkaç NMEA cümlesi ekleyin. Bu değerlerin tümü, her yeni GGA cümlesinden önce 1 saniye gecikmeyle gönderilir; böylece (konum sabitlemesi) cümlesi okunabilir.

      ![NMEA cümleleri ayarlanmış GPS sensörü](../../../../../translated_images/tr/counterfit-gps-sensor-nmea.c62eea442171e17e.webp)

      Şunun gibi bir araç kullanarak [nmeagen.org](https://www.nmeagen.org) harita üzerinde çizim yapıp bu cümleleri oluşturabilirsiniz. Bu değerler yalnızca bir kez gönderilir; bu nedenle **Yinele** tüm veriler gönderildikten bir saniye sonra yinelenmeleri için kutusunu işaretleyin.

    * Şunu ayarlayın: **Kaynak** GPX dosyası olarak ayarlayın ve iz konumları içeren bir GPX dosyası yükleyin. GPX dosyalarını aşağıdaki gibi birçok popüler harita ve doğa yürüyüşü sitesinden indirebilirsiniz: [AllTrails](https://www.alltrails.com/). Bu dosyalar iz olarak birden fazla GPS konumu içerir ve GPS sensörü her yeni konumu 1 saniye aralıklarla döndürür.

      ![GPX dosyası ayarlanmış GPS sensörü](../../../../../translated_images/tr/counterfit-gps-sensor-gpxfile.8310b063ce8a425c.webp)

      Bu değerler yalnızca bir kez gönderilir; bu nedenle **Yinele** tüm veriler gönderildikten bir saniye sonra yinelenmeleri için kutusunu işaretleyin.

    GPS ayarlarını yapılandırdıktan sonra **Ayarla** bu değerleri sensöre uygulamak için düğmesini seçin.

1. GPS sensöründen aşağıdakine benzer ham çıktıyı göreceksiniz:

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    ```

> 💁 Bu kodu şurada bulabilirsiniz: [code-gps/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps/virtual-device) klasöründe.

😀 GPS sensörü programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->