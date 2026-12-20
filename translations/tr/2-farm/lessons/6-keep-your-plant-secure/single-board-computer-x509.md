# Cihaz kodunuzda X.509 sertifikasını kullanın - Sanal IoT Donanımı ve Raspberry Pi

Dersin bu bölümünde sanal IoT cihazınızı veya Raspberry Pi'nizi X.509 sertifikasını kullanarak IoT Hub'ınıza bağlayacaksınız.

## Cihazınızı IoT Hub'a bağlayın

Sonraki adım, X.509 sertifikalarını kullanarak cihazınızı IoT Hub'a bağlamaktır.

### Görev - IoT Hub'a bağlanma

1. Anahtar ve sertifika dosyalarını IoT cihazı kodunuzun bulunduğu klasöre kopyalayın. VS Code Remote SSH aracılığıyla Raspberry Pi kullanıyorsanız ve anahtarları PC'nizde veya Mac'inizde oluşturduysanız, dosyaları kopyalamak için VS Code'daki gezgin bölümüne sürükleyip bırakabilirsiniz.

1. Açın `app.py` dosyasını

1. X.509 sertifikası kullanarak bağlanmak için IoT Hub'ın ana bilgisayar adına ve X.509 sertifikasına ihtiyacınız olacaktır. Önce, cihaz istemcisi oluşturulmadan önce aşağıdaki kodu ekleyerek ana bilgisayar adını içeren bir değişken oluşturun:

    ```python
    host_name = "<host_name>"
    ```

    Değiştirin `<host_name>` öğesini IoT Hub'ınızın ana bilgisayar adıyla. Bunu `HostName` bölümünde, `connection_string`bölümünde bulabilirsiniz. Bu, IoT Hub'ınızın adı olacak ve şu ifadeyle bitecektir: `.azure-devices.net`

1. Bunun altına cihaz kimliğini içeren bir değişken bildirin:

    ```python
    device_id = "soil-moisture-sensor-x509"
    ```

1. Bir `X509` sınıfının X.509 dosyalarını içeren bir örneğine ihtiyacınız olacak. Şunu ekleyin `X509` modülünden içe aktarılan sınıflar listesine `azure.iot.device` modülüne:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse, X509
    ```

1. Bir `X509` sınıfının bir örneğini sertifika ve anahtar dosyalarınızı kullanarak oluşturun; bu kodu `host_name` bildiriminin altına ekleyin:

    ```python
    x509 = X509("./soil-moisture-sensor-x509-cert.pem", "./soil-moisture-sensor-x509-key.pem")
    ```

    Bu, `X509` sınıfını daha önce oluşturulan `soil-moisture-sensor-x509-cert.pem` ve `soil-moisture-sensor-x509-key.pem` dosyalarını kullanarak oluşturur.

1. Bağlantı dizesinden `device_client` oluşturan kod satırını aşağıdakiyle değiştirin:

    ```python
    device_client = IoTHubDeviceClient.create_from_x509_certificate(x509, host_name, device_id)
    ```

    Bu, bağlantı dizesi yerine X.509 sertifikasını kullanarak bağlanır.
    
1. Şu `connection_string` değişkenini içeren satırı silin.

1. Kodunuzu çalıştırın. IoT Hub'a gönderilen iletileri izleyin ve daha önce olduğu gibi doğrudan yöntem istekleri gönderin. Cihazın bağlandığını ve toprak nemi ölçümlerini gönderdiğini, ayrıca doğrudan yöntem isteklerini aldığını göreceksiniz.

> Bu kodu şu klasörde bulabilirsiniz: [code/pi](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/pi) veya [code/virtual-device](../../../../../2-farm/lessons/6-keep-your-plant-secure/code/virtual-device) klasöründe.

😀 Toprak nemi sensörü programınız, X.509 sertifikası kullanarak IoT Hub'ınıza bağlandı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->