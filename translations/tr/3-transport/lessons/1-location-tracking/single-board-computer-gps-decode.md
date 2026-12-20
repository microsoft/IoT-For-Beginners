# GPS verilerinin kodunu çözme - Sanal IoT Donanımı ve Raspberry Pi

Dersin bu bölümünde, Raspberry Pi veya Sanal IoT Aygıtı tarafından GPS sensöründen okunan NMEA mesajlarının kodunu çözecek ve enlem ile boylamı çıkaracaksınız.

## GPS verilerinin kodunu çözme

Ham NMEA verileri seri bağlantı noktasından okunduktan sonra, açık kaynaklı bir NMEA kitaplığı kullanılarak kodları çözülebilir.

### Görev - GPS verilerinin kodunu çözme

Aygıtı GPS verilerinin kodunu çözecek şekilde programlayın.

1. Şunu açın: `gps-sensor` henüz açık değilse uygulama projesi

1. Şunu yükleyin: `pynmea2` Pip paketi. Bu pakette NMEA mesajlarının kodunu çözmeye yarayan kod bulunur.

    ```sh
    pip3 install pynmea2
    ```

1. Aşağıdaki kodu, içe aktarmak için şu dosyadaki içe aktarma ifadelerine ekleyin: `app.py` dosyası; `pynmea2` modülünü:

    ```python
    import pynmea2
    ```

1. Şunun içeriğini değiştirin: `print_gps_data` işlevini aşağıdaki kodla:

    ```python
    msg = pynmea2.parse(line)
    if msg.sentence_type == 'GGA':
        lat = pynmea2.dm_to_sd(msg.lat)
        lon = pynmea2.dm_to_sd(msg.lon)

        if msg.lat_dir == 'S':
            lat = lat * -1

        if msg.lon_dir == 'W':
            lon = lon * -1

        print(f'{lat},{lon} - from {msg.num_sats} satellites')
    ```

    Bu kod, UART seri bağlantı noktasından okunan satırı ayrıştırmak için `pynmea2` kitaplığını kullanır.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. Kodu çalıştırın. Sanal bir IoT aygıtı kullanıyorsanız CounterFit uygulamasının çalıştığından ve GPS verilerinin gönderildiğinden emin olun.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Bu kodu şu klasörde bulabilirsiniz: [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) klasörü veya şu klasör: [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) klasörü.

😀 GPS sensörü programınız verilerin kodunu başarıyla çözdü!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->