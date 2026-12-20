# Sıcaklığı ölçme - Raspberry Pi

Bu ders bölümünde Raspberry Pi'nize bir sıcaklık sensörü ekleyeceksiniz.

## Donanım

Kullanacağınız sensör, [DHT11 nem ve sıcaklık sensörüdür](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html). Tek bir pakette 2 sensörü bir araya getiren bu sensör oldukça yaygındır; ticari olarak satılan pek çok sensör sıcaklık, nem ve bazen atmosfer basıncını bir arada ölçer. Sıcaklık sensörü bileşeni, negatif sıcaklık katsayılı bir (NTC) termistördür; sıcaklık arttıkça direnci azalan bir termistör.

Bu dijital bir sensördür; bu nedenle, mikrodenetleyicinin okuyabileceği sıcaklık ve nem verilerini içeren dijital bir sinyal oluşturmak için dahili bir ADC'si vardır.

### Sıcaklık sensörünü bağlama

Grove sıcaklık sensörü Raspberry Pi'ye bağlanabilir.

#### Görev

Sıcaklık sensörünü bağlayın

![Bir Grove sıcaklık sensörü](../../../../../translated_images/tr/grove-dht11.07f8eafceee17004.webp)

1. Grove kablosunun bir ucunu nem ve sıcaklık sensöründeki yuvaya takın. Yalnızca tek yönde takılabilir.

1. Raspberry Pi kapalıyken Grove kablosunun diğer ucunu, üzerinde **D5** yazan dijital yuvaya bağlayın. Bu yuva, Pi'ye takılı Grove Base hat üzerindeki GPIO pinlerinin yanındaki yuva sırasının solundan ikinci yuvadır.

![A0 yuvasına bağlanmış Grove sıcaklık sensörü](../../../../../translated_images/tr/pi-temperature-sensor.3ff82fff672c8e56.webp)

## Sıcaklık sensörünü programlama

Artık bağlı sıcaklık sensörünü kullanmak üzere cihaz programlanabilir.

### Görev

Cihazı programlayın.

1. Pi'yi açın ve başlatılmasını bekleyin

1. VS Code'u doğrudan Pi'de başlatın veya Remote SSH uzantısıyla bağlanın.

    > ⚠️ Gerekirse 1. dersteki [VS Code'u kurma ve başlatma talimatlarına başvurabilirsiniz](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Terminalden, `pi` kullanıcının ana dizininde adı `temperature-sensor`. Bu klasörde adı şu olan bir dosya oluşturun: `app.py`:

    ```sh
    mkdir temperature-sensor
    cd temperature-sensor
    touch app.py
    ```

1. Bu klasörü VS Code'da açın

1. Sıcaklık ve nem sensörünü kullanmak için ek bir Pip paketinin yüklenmesi gerekir. Bu Pip paketini Pi'ye yüklemek için VS Code'daki Terminal'de şu komutu çalıştırın:

    ```sh
    pip3 install seeed-python-dht
    ```

1. Aşağıdaki kodu `app.py` dosyasına ekleyerek gereken kitaplıkları içe aktarın:

    ```python
    import time
    from seeed_dht import DHT
    ```

    Bu `from seeed_dht import DHT` ifadesi, `DHT` Grove sıcaklık sensörüyle etkileşim kurmak için sensör sınıfını `seeed_dht` modülünden içe aktarır.

1. Sıcaklık sensörünü yöneten sınıfın bir örneğini oluşturmak için yukarıdaki kodun ardından aşağıdaki kodu ekleyin:

    ```python
    sensor = DHT("11", 5)
    ```

    Bu, `DHT` sınıfının ve **D**ijital **H**umidity ve **T**emperature sensörünün bir örneğini tanımlar. İlk parametre, kullanılan sensörün *DHT11* sensörü olduğunu belirtir; kullandığınız kitaplık bu sensörün diğer çeşitlerini de destekler. İkinci parametre, sensörün Grove Base hat üzerindeki dijital `D5` porta bağlı olduğunu belirtir.

    > ✅ Remember, all the sockets have unique pin numbers. Pins 0, 2, 4, and 6 are analog pins, pins 5, 16, 18, 22, 24, and 26 are digital pins.

1. Sıcaklık sensörü değerini sorgulayıp konsola yazdırmak için yukarıdaki kodun ardından sonsuz bir döngü ekleyin:

    ```python
    while True:
        _, temp = sensor.read()
        print(f'Temperature {temp}°C')
    ```

    Çağrısı `sensor.read()` nem ve sıcaklıktan oluşan bir demet döndürür. Yalnızca sıcaklık değerine ihtiyacınız olduğundan nem değeri yok sayılır. Ardından sıcaklık değeri konsola yazdırılır.

1. sonuna on saniyelik kısa bir bekleme ekleyin `loop` çünkü sıcaklık seviyelerinin sürekli kontrol edilmesi gerekmez. Bekleme, cihazın güç tüketimini azaltır.

    ```python
    time.sleep(10)
    ```

1. Python uygulamanızı çalıştırmak için VS Code Terminali'nde şu komutu çalıştırın:

    ```sh
    python3 app.py
    ```

    Konsola sıcaklık değerlerinin yazdırıldığını görmeniz gerekir. Değerlerin değiştiğini görmek için sensörü başparmağınızla bastırarak veya bir vantilatör kullanarak ısıtabilirsiniz:

    ```output
    pi@raspberrypi:~/temperature-sensor $ python3 app.py 
    Temperature 26°C
    Temperature 26°C
    Temperature 28°C
    Temperature 30°C
    Temperature 32°C
    ```

> 💁 Bu kodu [code-temperature/pi](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/pi) klasöründe bulabilirsiniz.

😀 Sıcaklık sensörü programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->