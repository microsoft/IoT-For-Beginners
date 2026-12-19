# IoT cihazınızı buluta bağlayın - Wio Terminal

Bu dersin bu bölümünde, telemetri göndermek ve komutları almak için Wio Terminal'inizi IoT Hub'ınıza bağlayacaksınız.

## Cihazınızı IoT Hub'a bağlayın

Sonraki adım, cihazınızı IoT Hub'a bağlamaktır.

### Görev - IoT Hub'a bağlanma

1. Şunu açın `soil-moisture-sensor` VS Code'daki projesini

1. Şunu açın `platformio.ini` dosyasını açın. Şunu kaldırın: `knolleary/PubSubClient` kitaplık bağımlılığı. Bu, genel MQTT aracısına bağlanmak için kullanılıyordu ve IoT Hub'a bağlanmak için gerekli değil.

1. Aşağıdaki kitaplık bağımlılıklarını ekleyin:

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    Şu `Seeed Arduino RTC` kitaplığı, Wio Terminal'de zamanı izlemek için kullanılan gerçek zamanlı saatle etkileşim kuran kodu sağlar. Kalan kitaplıklar IoT cihazınızın IoT Hub'a bağlanmasına olanak tanır.

1. Aşağıdakileri şu dosyanın en altına ekleyin: `platformio.ini` dosyasına:

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Bu, Arduino IoT Hub kodunu derlerken gereken bir derleyici bayrağını ayarlar.

1. Şunu açın: `config.h` başlık dosyasını açın. Tüm MQTT ayarlarını kaldırın ve cihaz bağlantı dizesi için aşağıdaki sabiti ekleyin:

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    Şunu değiştirin: `<connection string>` daha önce kopyaladığınız cihazınızın bağlantı dizesiyle değiştirin.

1. IoT Hub bağlantısı zamana dayalı bir belirteç kullanır. Bu, IoT cihazının geçerli saati bilmesi gerektiği anlamına gelir. Windows, macOS veya Linux gibi işletim sistemlerinin aksine, mikro denetleyiciler geçerli saati İnternet üzerinden otomatik olarak eşitlemez. Bu nedenle, geçerli saati bir [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) sunucusundan almak için kod eklemeniz gerekir. Saat alındıktan sonra Wio Terminal'deki gerçek zamanlı saate kaydedilebilir. Böylece cihazın gücü kesilmediği sürece, daha sonra doğru saat alınabilir. Aşağıdaki kodu içeren `ntp.h` adlı yeni bir dosya ekleyin:

    ```cpp
    #pragma once
    
    #include "DateTime.h"
    #include <time.h>
    #include "samd/NTPClientAz.h"
    #include <sys/time.h>

    static void initTime()
    {
        WiFiUDP _udp;
        time_t epochTime = (time_t)-1;
        NTPClientAz ntpClient;

        ntpClient.begin();

        while (true)
        {
            epochTime = ntpClient.getEpochTime("0.pool.ntp.org");

            if (epochTime == (time_t)-1)
            {
                Serial.println("Fetching NTP epoch time failed! Waiting 2 seconds to retry.");
                delay(2000);
            }
            else
            {
                Serial.print("Fetched NTP epoch time is: ");

                char buff[32];
                sprintf(buff, "%.f", difftime(epochTime, (time_t)0));
                Serial.println(buff);
                break;
            }
        }

        ntpClient.end();

        struct timeval tv;
        tv.tv_sec = epochTime;
        tv.tv_usec = 0;

        settimeofday(&tv, NULL);
    }
    ```

    Bu kodun ayrıntıları bu dersin kapsamı dışındadır. Kod, `initTime` adlı bir işlev tanımlar. Bu işlev, geçerli saati bir NTP sunucusundan alır ve Wio Terminal'deki saati ayarlamak için kullanır.

1. Şunu açın: `main.cpp` dosyasını açın ve MQTT kodunun tamamını kaldırın. Bunlara şunlar da dahildir: `PubSubClient.h` başlık dosyası ve `PubSubClient` değişkeninin bildirimi, `reconnectMQTTClient` ve `createMQTTClient` yöntemleri ile bu değişkenlere ve yöntemlere yapılan tüm çağrılar. Bu dosyada yalnızca WiFi'ye bağlanmak, toprak nemini almak ve bunu içeren bir JSON belgesi oluşturmak için gereken kod bulunmalıdır.

1. Aşağıdaki `#include` yönergelerini, IoT Hub kitaplıklarının başlık dosyalarını ve saati ayarlamak için gerekenleri dahil etmek üzere, `main.cpp` dosyasının en üstüne ekleyin:

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. Geçerli saati ayarlamak için aşağıdaki çağrıyı `setup` işlevinin sonuna ekleyin:

    ```cpp
    initTime();
    ```

1. Aşağıdaki değişken bildirimini, dosyanın en üstünde, include yönergelerinin hemen altına ekleyin:

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    Bir `IOTHUB_DEVICE_CLIENT_LL_HANDLE`bildirir; bu, IoT Hub bağlantısına yönelik bir tanıtıcıdır.

1. Bunun altına aşağıdaki kodu ekleyin:

    ```cpp
    static void connectionStatusCallback(IOTHUB_CLIENT_CONNECTION_STATUS result, IOTHUB_CLIENT_CONNECTION_STATUS_REASON reason, void *user_context)
    {
        if (result == IOTHUB_CLIENT_CONNECTION_AUTHENTICATED)
        {
            Serial.println("The device client is connected to iothub");
        }
        else
        {
            Serial.println("The device client has been disconnected");
        }
    }
    ```

    Bu kod, IoT Hub bağlantısının bağlanma veya bağlantıyı kesme gibi durum değişikliklerinde çağrılacak bir geri çağırma işlevi tanımlar. Durum seri bağlantı noktasına gönderilir.

1. Bunun altına, IoT Hub'a bağlanmak için bir işlev ekleyin:

    ```cpp
    void connectIoTHub()
    {
        IoTHub_Init();
    
        _device_ll_handle = IoTHubDeviceClient_LL_CreateFromConnectionString(CONNECTION_STRING, MQTT_Protocol);
        
        if (_device_ll_handle == NULL)
        {
            Serial.println("Failure creating Iothub device. Hint: Check your connection string.");
            return;
        }
    
        IoTHubDeviceClient_LL_SetConnectionStatusCallback(_device_ll_handle, connectionStatusCallback, NULL);
    }
    ```

    Bu kod, IoT Hub kitaplık kodunu başlatır ve ardından `config.h` başlık dosyasındaki bağlantı dizesini kullanarak bir bağlantı oluşturur. Bu bağlantı MQTT tabanlıdır. Bağlantı başarısız olursa bu durum seri bağlantı noktasına gönderilir. Çıktıda bunu görürseniz bağlantı dizesini kontrol edin. Son olarak bağlantı durumu geri çağırması ayarlanır.

1. Bu işlevi `setup` işlevinde, `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. çağrısının altına ekleyin. `loop` Tıpkı MQTT istemcisinde olduğu gibi, bu kod tek bir iş parçacığında çalışır; bu nedenle hub tarafından gönderilen ve hub'a gönderilecek iletileri işlemek için zaman tanınması gerekir. Bunu yapmak için aşağıdakileri

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. işlevinin en üstüne ekleyin:

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    Bu kodu derleyip yükleyin. Seri monitörde bağlantıyı göreceksiniz:

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## Çıktıda, NTP saatinin alınmasının ardından cihaz istemcisinin bağlandığını görebilirsiniz. Bağlantının kurulması birkaç saniye sürebilir; bu nedenle cihaz bağlanırken çıktıda toprak nemini görebilirsiniz.

Telemetri gönderme

### Artık cihazınız bağlı olduğuna göre, MQTT aracısı yerine IoT Hub'a telemetri gönderebilirsiniz.

1. Görev - telemetri gönderme `setup` Aşağıdaki işlevi

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    işlevinin üzerine ekleyin:

1. Bu kod, parametre olarak aktarılan bir dizeden IoT Hub iletisi oluşturur, iletiyi hub'a gönderir ve ardından ileti nesnesini temizler. `loop` Bu kodu, telemetrinin seri bağlantı noktasına gönderildiği satırın hemen ardından,

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## işlevinde çağırın:

Komutları işleme

## Cihazınızın, röleyi kontrol etmek için sunucu kodundan gelen bir komutu işlemesi gerekir. Bu, doğrudan yöntem isteği olarak gönderilir.

1. Görev - doğrudan yöntem isteğini işleme `connectIoTHub` Aşağıdaki kodu

    ```cpp
    int directMethodCallback(const char *method_name, const unsigned char *payload, size_t size, unsigned char **response, size_t *response_size, void *userContextCallback)
    {
        Serial.printf("Direct method received %s\r\n", method_name);
    
        if (strcmp(method_name, "relay_on") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, HIGH);
        }
        else if (strcmp(method_name, "relay_off") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, LOW);
        }
    }
    ```

    işlevinden önce ekleyin: `method_name` Bu kod, doğrudan yöntem isteği aldığında IoT Hub kitaplığının çağırabileceği bir geri çağırma yöntemi tanımlar. İstenen yöntem

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. parametresinde gönderilir. Bu işlev, çağrılan yöntemi seri bağlantı noktasına yazdırır ve ardından yöntem adına bağlı olarak röleyi açar veya kapatır. `directMethodCallback` Aşağıdaki kodu

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    işlevinin sonuna ekleyin:

    ```JSON
    {
        "Result": ""
    }
    ```

    Doğrudan yöntem istekleri bir yanıt gerektirir ve yanıt iki bölümden oluşur: metin olarak bir yanıt ve bir dönüş kodu. Bu kod, aşağıdaki JSON belgesine benzer bir sonuç oluşturur: `response` Bu daha sonra `response_size` parametresine kopyalanır ve bu yanıtın boyutu `IOTHUB_CLIENT_OK` parametresinde ayarlanır. Ardından bu kod, yöntemin başarıyla işlendiğini belirtmek için

1. döndürür. `connectIoTHub` Aşağıdakileri

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. işlevinin sonuna ekleyerek geri çağırmayı bağlayın: `loop` İşlevi `IoTHubDeviceClient_LL_DoWork` IoT Hub tarafından gönderilen olayları işlemek için `delay`işlevini çağırır. Bu işlev, `IoTHubDeviceClient_LL_DoWork` nedeniyle yalnızca her 10 saniyede bir çağrılır; bu da doğrudan yöntemlerin yalnızca her 10 saniyede bir işlenmesi anlamına gelir. Verimliliği artırmak için 10 saniyelik gecikme, her seferinde `loop` çağrılarak çok sayıda kısa gecikmeye bölünebilir. Bunu yapmak için aşağıdaki kodu

    ```cpp
    void work_delay(int delay_time)
    {
        int current = 0;
        do
        {
            IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
            delay(100);
            current += 100;
        } while (current < delay_time);
    }
    ```

    işlevinin üzerine ekleyin: `IoTHubDeviceClient_LL_DoWork` Bu kod, tekrar tekrar döngüye girerek her seferinde  `delay_time` işlevini çağırır ve 100 ms gecikir. Bunu,

1. parametresinde verilen süre kadar gecikme sağlanana dek gerektiği kadar yapar. Böylece cihaz, doğrudan yöntem isteklerini işlemek için en fazla 100 ms bekler. `loop` İşlevinde `IoTHubDeviceClient_LL_DoWork`çağrısını kaldırın ve `delay(10000)` çağrısı yerine aşağıdakini kullanarak bu yeni işlevi çağırın:

    ```cpp
    work_delay(10000);
    ```

> Bu kodu [kod klasöründe bulabilirsiniz:/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) klasöründe.

😀 Toprak nemi sensörü programınız IoT Hub'ınıza bağlandı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->