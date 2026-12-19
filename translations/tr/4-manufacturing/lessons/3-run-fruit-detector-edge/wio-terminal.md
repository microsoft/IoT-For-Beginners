# IoT Edge tabanlı görüntü sınıflandırıcı kullanarak bir görüntüyü sınıflandırma - Wio Terminal

Dersin bu bölümünde, IoT Edge cihazında çalışan Görüntü Sınıflandırıcı'yı kullanacaksınız.

## IoT Edge sınıflandırıcısını kullanma

IoT cihazı, IoT Edge görüntü sınıflandırıcısını kullanacak şekilde yönlendirilebilir. Görüntü Sınıflandırıcı'nın URL'si `http://<IP address or name>/image`, `<IP address or name>` yerine IoT Edge çalıştıran bilgisayarın IP adresini veya ana bilgisayar adını kullanarak.

### Görev - IoT Edge sınıflandırıcısını kullanma

1. Açın `fruit-quality-detector` uygulama projesini; henüz açık değilse.

1. Görüntü sınıflandırıcı, HTTPS yerine HTTP kullanan bir REST API olarak çalışıyor. Bu nedenle, çağrı yalnızca HTTP çağrılarıyla çalışan bir WiFi istemcisi kullanmalıdır. Bu da sertifikanın gerekli olmadığı anlamına gelir. `CERTIFICATE` öğesini `config.h` dosyasından silin.

1. Tahmin URL'si `config.h` dosyasında yeni URL ile güncellenmelidir. Ayrıca `PREDICTION_KEY` öğesini de silebilirsiniz; buna gerek yoktur.

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    Şunu `<URL>` sınıflandırıcınızın URL'siyle değiştirin.

1. Şu dosyada `main.cpp`WiFi Client Secure için kullanılan include yönergesini, standart HTTP sürümünü içe aktaracak şekilde değiştirin:

    ```cpp
    #include <WiFiClient.h>
    ```

1. Şu değişkenin `WiFiClient` bildirimini HTTP sürümü olacak şekilde değiştirin:

    ```cpp
    WiFiClient client;
    ```

1. WiFi istemcisinde sertifikayı ayarlayan satırı seçin. `client.setCACert(CERTIFICATE);` satırını `connectWiFi` işlevinden kaldırın.

1. İşlevinde, `classifyImage` başlıkta tahmin anahtarını ayarlayan `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` satırını kaldırın.

1. Kodunuzu yükleyip çalıştırın. Kamerayı bir meyveye doğrultun ve C düğmesine basın. Çıktıyı seri monitörde göreceksiniz:

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> Bu kodu [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) klasöründe bulabilirsiniz.

😀 Meyve kalitesi sınıflandırıcı programınız başarıyla çalıştı!!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->