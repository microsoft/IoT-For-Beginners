# Gece lambanızı İnternet üzerinden kontrol edin - Sanal IoT Donanımı ve Raspberry Pi

IoT cihazının iletişim kuracak şekilde kodlanması gerekir *test.mosquitto.org* ışık sensörü okumasıyla telemetri değerleri göndermek ve LED'i kontrol etmek için komutlar almak üzere MQTT kullanarak.

Dersin bu bölümünde Raspberry Pi'nizi veya sanal IoT cihazınızı bir MQTT aracısına bağlayacaksınız.

## MQTT istemci paketini yükleyin

MQTT aracısıyla iletişim kurmak için Pi'nize veya sanal bir cihaz kullanıyorsanız sanal ortamınıza bir MQTT kitaplığı pip paketi yüklemeniz gerekir.

### Görev

pip paketini yükleyin

1. VS Code'da gece lambası projesini açın.

1. Sanal bir IoT cihazı kullanıyorsanız terminalde sanal ortamın çalıştığından emin olun. Raspberry Pi kullanıyorsanız sanal ortam kullanmayacaksınız.

1. MQTT pip paketini yüklemek için aşağıdaki komutu çalıştırın:

    ```sh
    pip3 install "paho-mqtt>=2.1,<3"
    ```

## Cihazı kodlayın

Cihaz kodlanmaya hazır.

### Görev

Cihaz kodunu yazın.

1. Aşağıdaki içe aktarma satırını dosyanın en üstüne ekleyin `app.py` dosyasına:

    ```python
    import paho.mqtt.client as mqtt
    ```

    Bu `paho.mqtt.client` kitaplığı, uygulamanızın MQTT üzerinden iletişim kurmasını sağlar.

1. Işık sensörü ve LED tanımlarından sonra aşağıdaki kodu ekleyin:

    ```python
    id = '<ID>'

    client_name = id + 'nightlight_client'
    ```

    Aşağıdaki `<ID>` ifadesini, bu cihaz istemcisinin adı olarak kullanılacak benzersiz bir kimlikle ve daha sonra bu cihazın yayımladığı ve abone olduğu konularda kullanılacak benzersiz bir kimlikle değiştirin. *test.mosquitto.org* aracısı herkese açıktır ve bu ödev üzerinde çalışan diğer öğrenciler de dâhil olmak üzere pek çok kişi tarafından kullanılır. Benzersiz bir MQTT istemci adı ve konu adları kullanmak, kodunuzun başkalarınınkiyle çakışmasını önler. Ayrıca, ödevin ilerleyen bölümlerinde sunucu kodunu oluştururken de bu kimliğe ihtiyacınız olacak.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `client_name` is a unique name for this MQTT client on the broker.

1. Bir MQTT istemci nesnesi oluşturmak ve MQTT aracısına bağlanmak için bu yeni kodun altına aşağıdaki kodu ekleyin:

    ```python
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()

    print("MQTT connected!")
    ```

    Bu kod, Paho'nun 2. sürüm geri çağırma API'sini kullanarak istemci nesnesini oluşturur ve `client_id` benzersiz istemci adınıza ayarlanır. Herkese açık MQTT aracısına bağlanır ve abone olunan konulardaki iletileri dinleyen bir arka plan iş parçacığında çalışan bir işleme döngüsü başlatır. Paho 2, Python 3.7 veya daha yenisini gerektirir; hâlen desteklenen bir Python sürümü kullanın.

1. Kodu, ödevin önceki bölümündeki kodu çalıştırdığınız şekilde çalıştırın. Sanal bir IoT cihazı kullanıyorsanız CounterFit uygulamasının çalıştığından ve ışık sensörü ile LED'in doğru pinlerde oluşturulduğundan emin olun.

    ```output
    (.venv) ➜  nightlight python app.py 
    MQTT connected!
    Light level: 0
    Light level: 0
    ```

> 💁 Bu kodu [code-mqtt/virtual-device](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/virtual-device) klasöründe veya [code-mqtt/pi](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/pi) klasöründe bulabilirsiniz.

😀 Cihazınızı bir MQTT aracısına başarıyla bağladınız.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->