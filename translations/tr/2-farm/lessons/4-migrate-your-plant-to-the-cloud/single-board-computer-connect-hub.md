# IoT cihazınızı buluta bağlayın - Sanal IoT Donanımı ve Raspberry Pi

Bu dersin bu bölümünde, telemetri göndermek ve komutları almak için sanal IoT cihazınızı veya Raspberry Pi'nizi IoT Hub'ınıza bağlayacaksınız.

## Cihazınızı IoT Hub'a bağlayın

Sonraki adım, cihazınızı IoT Hub'a bağlamaktır.

### Görev - IoT Hub'a bağlanma

1. Şunu açın: `soil-moisture-sensor` VS Code'daki klasör. Sanal bir IoT cihazı kullanıyorsanız terminalde sanal ortamın çalıştığından emin olun.

1. Bazı ek Pip paketlerini yükleyin:

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` IoT Hub'ınızla iletişim kurmak için kullanılan bir kitaplıktır.

1. Aşağıdaki içe aktarma ifadelerini `app.py` dosyasının üst kısmına, mevcut içe aktarma ifadelerinin altına ekleyin:

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    Bu kod, IoT Hub'ınızla iletişim kurmak için SDK'yı içe aktarır.

1. Şu satırı `import paho.mqtt.client as mqtt` kaldırın; bu kitaplık artık gerekli değil. Konu adları da dahil olmak üzere tüm MQTT kodunu, ayrıca `mqtt_client` kullanan tüm kodu ve `handle_command`satırını kaldırın. `while True:` döngüsünü bırakın, yalnızca bu döngüdeki `mqtt_client.publish` satırını silin.

1. Aşağıdaki kodu içe aktarma ifadelerinin altına ekleyin:

    ```python
    connection_string = "<connection string>"
    ```

    Şunu `<connection string>` bu dersin önceki bölümünde cihaz için aldığınız bağlantı dizesiyle değiştirin.

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. Bu kodun altına, IoT Hub ile iletişim kurabilen bir cihaz istemcisi nesnesi oluşturup onu bağlamak için aşağıdakileri ekleyin:

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. Bu kodu çalıştırın. Cihazınızın bağlandığını göreceksiniz.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## Telemetri gönderin

Artık cihazınız bağlı olduğuna göre, telemetriyi MQTT aracısı yerine IoT Hub'a gönderebilirsiniz.

### Görev - telemetri gönderme

1. Aşağıdaki kodu `while True` döngüsünün içine, sleep satırının hemen öncesine ekleyin:

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    Bu kod, toprak nemi ölçümünü JSON dizesi olarak içeren bir IoT Hub `Message` oluşturur ve ardından bunu cihazdan buluta mesajı olarak IoT Hub'a gönderir.

## Komutları işleyin

Cihazınızın, röleyi kontrol etmek için sunucu kodundan gelen bir komutu işlemesi gerekir. Bu komut doğrudan yöntem isteği olarak gönderilir.

## Görev - doğrudan yöntem isteğini işleme

1. Aşağıdaki kodu `while True` döngüsünden önce ekleyin:

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    Bir yöntem tanımlar: `handle_method_request`. IoT Hub bir doğrudan yöntem çağırdığında bu yöntem çağrılır. Her doğrudan yöntemin bir adı vardır ve bu kod röleyi açmak için `relay_on` adlı bir yöntem, röleyi kapatmak için de `relay_off` adlı bir yöntem bekler.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. Doğrudan yöntemler, çağıran koda isteğin işlendiğini bildirmek için yanıt gerektirir. İsteğe bir yanıt oluşturmak için aşağıdaki kodu `handle_method_request` işlevinin sonuna ekleyin:

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    Bu kod, doğrudan yöntem isteğine HTTP 200 durum koduyla yanıt verir ve yanıtı IoT Hub'a geri gönderir.

1. Aşağıdaki kodu bu işlev tanımının altına ekleyin:

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    Bu kod, doğrudan bir yöntem çağrıldığında IoT Hub istemcisinin `handle_method_request` işlevini çağırmasını sağlar.

> 💁 Bu kodu şu klasörde bulabilirsiniz: [kod/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) veya [kod/sanal-cihaz](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) klasörü.

😀 Toprak nemi sensörü programınız IoT Hub'ınıza bağlandı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->