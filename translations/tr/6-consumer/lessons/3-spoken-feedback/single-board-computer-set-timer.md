# Zamanlayıcı ayarlama - Sanal IoT Donanımı ve Raspberry Pi

Dersin bu bölümünde, konuşmayı anlamak ve sonuçlara göre sanal IoT cihazınızda veya Raspberry Pi'nizde bir zamanlayıcı ayarlamak için sunucusuz kodunuzu çağıracaksınız.

## Zamanlayıcı ayarlama

Konuşmayı metne dönüştürme çağrısından dönen metnin, LUIS tarafından işlenmesi ve zamanlayıcı için saniye sayısının alınması amacıyla sunucusuz kodunuza gönderilmesi gerekir. Bu saniye sayısı, bir zamanlayıcı ayarlamak için kullanılabilir.

Zamanlayıcılar Python `threading.Timer` sınıfı kullanılarak ayarlanabilir. Bu sınıf bir gecikme süresi ve bir işlev alır; gecikme süresi dolduktan sonra işlev yürütülür.

### Görev - metni sunucusuz işleve gönderme

1. Sanal IoT cihazı kullanıyorsanız `smart-timer` projesini VS Code'da açın ve terminalde sanal ortamın yüklendiğinden emin olun.

1. İşlevin üstüne `process_text` REST uç noktasını çağırmak için `get_timer_time` adlı bir işlev tanımlayın:

    ```python
    def get_timer_time(text):
    ```

1. Çağrılacak URL'yi tanımlamak için bu işleve aşağıdaki kodu ekleyin:

    ```python
    url = '<URL>'
    ```

    Yer tutucuyu `<URL>` geçen derste oluşturduğunuz REST uç noktasının URL'siyle değiştirin; bu uç nokta bilgisayarınızda veya bulutta olabilir.

1. Metni çağrıya JSON olarak aktarılan bir özellik şeklinde ayarlamak için aşağıdaki kodu ekleyin:

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. Bunun altında, yanıt yükünden `seconds` değerini alın; çağrı başarısız olursa 0 döndürün:

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    Başarılı HTTP çağrıları 200 aralığında bir durum kodu döndürür; sunucusuz kodunuz da metin işlenip zamanlayıcı ayarla amacı olarak tanındığında 200 döndürür.

### Görev - arka plan iş parçacığında zamanlayıcı ayarlama

1. Python iş parçacığı kitaplığını içe aktarmak için dosyanın en üstüne aşağıdaki içe aktarma ifadesini ekleyin:

    ```python
    import threading
    ```

1. İşlevin üstüne `process_text` bir yanıtı seslendirmek için bir işlev ekleyin. Şimdilik bu yalnızca konsola yazdıracak; ancak dersin ilerleyen bölümlerinde metni seslendirecek.

    ```python
    def say(text):
        print(text)
    ```

1. Bunun altına, zamanlayıcı tamamlandığında bunu bildirmek üzere zamanlayıcı tarafından çağrılacak bir işlev ekleyin:

    ```python
    def announce_timer(minutes, seconds):
        announcement = 'Times up on your '
        if minutes > 0:
            announcement += f'{minutes} minute '
        if seconds > 0:
            announcement += f'{seconds} second '
        announcement += 'timer.'
        say(announcement)
    ```

    Bu işlev zamanlayıcı için dakika ve saniye sayılarını alır ve zamanlayıcının tamamlandığını bildiren bir cümle oluşturur. Dakika ve saniye sayılarını kontrol eder ve yalnızca değeri olan zaman birimlerini ekler. Örneğin dakika sayısı 0 ise iletiye yalnızca saniyeler eklenir. Bu cümle daha sonra `say` işlevine gönderilir.

1. Bunun altına, zamanlayıcı oluşturmak için aşağıdaki `create_timer` işlevini ekleyin:

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    Bu işlev, komutta gönderilecek zamanlayıcının toplam saniye sayısını alır ve bunu dakika ve saniyeye dönüştürür. Ardından toplam saniye sayısını kullanarak bir zamanlayıcı nesnesi oluşturup başlatır; `announce_timer` işlevini ve dakika ile saniyeleri içeren bir listeyi aktarır. Zamanlayıcı süresi dolduğunda `announce_timer` işlevini çağırır ve bu listenin içeriğini parametre olarak aktarır; böylece listedeki ilk öğe `minutes` parametresi, ikinci öğe ise `seconds` parametresi olarak aktarılır.

1. İşlevin `create_timer` sonuna, zamanlayıcının başladığını bildirmek üzere kullanıcıya seslendirilecek bir ileti oluşturmak için biraz kod ekleyin:

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    Burada da yalnızca değeri olan zaman birimi eklenir. Bu cümle daha sonra `say` işlevine gönderilir.

1. Zamanlayıcı için metinden süreyi almak ve ardından zamanlayıcıyı oluşturmak üzere `process_text` işlevinin sonuna aşağıdakileri ekleyin:

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    Zamanlayıcı yalnızca saniye sayısı 0'dan büyükse oluşturulur.

1. Uygulamayı çalıştırın ve işlev uygulamasının da çalıştığından emin olun. Birkaç zamanlayıcı ayarlayın; çıktıda zamanlayıcının ayarlandığı ve süresi dolduğunda da bu durum gösterilir:

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Bu kodu şu klasörde bulabilirsiniz: [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) veya [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) klasörü.

😀 Zamanlayıcı programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->