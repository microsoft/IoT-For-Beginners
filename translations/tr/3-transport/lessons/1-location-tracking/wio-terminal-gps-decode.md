# GPS verilerinin kodunu çözme - Wio Terminal

Dersin bu bölümünde, Wio Terminal tarafından GPS sensöründen okunan NMEA iletilerinin kodunu çözecek ve enlem ile boylamı çıkaracaksınız.

## GPS verilerinin kodunu çözme

Ham NMEA verileri seri bağlantı noktasından okunduktan sonra, açık kaynaklı bir NMEA kitaplığı kullanılarak kodları çözülebilir.

### Görev - GPS verilerinin kodunu çözme

GPS verilerinin kodunu çözmesi için cihazı programlayın.

1. Açın `gps-sensor` uygulama projesini (zaten açık değilse)

1. Şunun için bir kitaplık bağımlılığı ekleyin [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) kitaplığını projenin `platformio.ini` dosyasına. Bu kitaplık, NMEA verilerinin kodunu çözmeye yönelik kod içerir.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. Şu `main.cpp`dosyasına, TinyGPSPlus kitaplığı için bir include yönergesi ekleyin:

    ```cpp
    #include <TinyGPS++.h>
    ```

1. Şunun bildiriminden sonra `Serial3`NMEA cümlelerini işlemek için bir TinyGPSPlus nesnesi tanımlayın:

    ```cpp
    TinyGPSPlus gps;
    ```

1. Aşağıdaki kodu `printGPSData` işlevinin içeriği olarak kullanın:

    ```cpp
    if (gps.encode(Serial3.read()))
    {
        if (gps.location.isValid())
        {
            Serial.print(gps.location.lat(), 6);
            Serial.print(F(","));
            Serial.print(gps.location.lng(), 6);
            Serial.print(" - from ");
            Serial.print(gps.satellites.value());
            Serial.println(" satellites");
        }
    }
    ```

    Bu kod, UART seri bağlantı noktasından bir sonraki karakteri okuyarak `gps` NMEA kod çözücüsüne aktarır. Her karakterden sonra, kod çözücünün geçerli bir cümle okuyup okumadığını, ardından geçerli bir konum okuyup okumadığını kontrol eder. Konum geçerliyse, bu düzeltmeye katkıda bulunan uydu sayısıyla birlikte seri monitöre gönderir.

1. Kodu derleyip Wio Terminal'e yükleyin.

1. Yüklendikten sonra, seri monitörü kullanarak GPS konum verilerini izleyebilirsiniz.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> Bu kodu [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) klasöründe bulabilirsiniz.

😀 Veri kod çözme özelliğine sahip GPS sensörü programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->