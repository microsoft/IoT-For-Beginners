# Konuşmayı metne dönüştürme - Raspberry Pi

Dersin bu bölümünde, kaydedilen ses içindeki konuşmayı konuşma hizmetini kullanarak metne dönüştüren kod yazacaksınız.

## Sesi konuşma hizmetine gönderme

Ses, REST API kullanılarak konuşma hizmetine gönderilebilir. Konuşma hizmetini kullanmak için önce bir erişim belirteci istemeniz, ardından REST API'ye erişmek için bu belirteci kullanmanız gerekir. Bu erişim belirteçlerinin süresi 10 dakika sonra dolar; bu nedenle kodunuz, her zaman güncel olmalarını sağlamak için düzenli aralıklarla yeni belirteçler istemelidir.

### Görev - erişim belirteci alma

1. Pi'nizdeki `smart-timer` projesini açın.

1. Şu `play_audio` işlevini kaldırın. Söylediklerinizi akıllı bir zamanlayıcının size tekrar etmesini istemediğiniz için artık buna gerek yok.

1. Aşağıdaki içe aktarma ifadesini `app.py` dosyasının en üstüne ekleyin:

    ```python
    import requests
    ```

1. Aşağıdaki kodu `while True` döngüsünün üzerine ekleyerek konuşma hizmeti için bazı ayarları tanımlayın:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    Şunun yerine `<key>` konuşma hizmeti kaynağınızın API anahtarını kullanın. Şunun yerine `<location>` konuşma hizmeti kaynağını oluştururken kullandığınız konumu kullanın.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. Bunun altına, erişim belirteci almak için aşağıdaki işlevi ekleyin:

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Bu, API anahtarını üstbilgi olarak ileterek belirteç veren bir uç noktayı çağırır. Bu çağrı, konuşma hizmetlerini çağırmak için kullanılabilecek bir erişim belirteci döndürür.

1. Bunun altına, kaydedilen ses içindeki konuşmayı REST API kullanarak metne dönüştüren bir işlev tanımlayın:

    ```python
    def convert_speech_to_text(buffer):
    ```

1. Bu işlevin içinde REST API URL'sini ve üstbilgileri ayarlayın:

    ```python
    url = f'https://{location}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1'

    headers = {
        'Authorization': 'Bearer ' + get_access_token(),
        'Content-Type': f'audio/wav; codecs=audio/pcm; samplerate={rate}',
        'Accept': 'application/json;text/xml'
    }

    params = {
        'language': language
    }
    ```

    Bu, konuşma hizmeti kaynağının konumunu kullanarak bir URL oluşturur. Ardından üstbilgileri, `get_access_token` işlevinden alınan erişim belirteci ve sesi kaydetmek için kullanılan örnekleme hızıyla doldurur. Son olarak, sesin dilini içeren URL ile iletilecek bazı parametreleri tanımlar.

1. Bunun altına, REST API'yi çağırıp metni almak için aşağıdaki kodu ekleyin:

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    Bu, URL'yi çağırır ve yanıtta gelen JSON değerini çözümler. Yanıttaki `RecognitionStatus` değeri, çağrının konuşmayı metne başarıyla dönüştürüp dönüştüremediğini belirtir; eğer bu değer `Success` ise metin işlevden döndürülür, aksi takdirde boş bir dize döndürülür.

1. Döngünün `while True:` üstünde, konuşmayı metne dönüştürme hizmetinden dönen metni işlemek için bir işlev tanımlayın. Şimdilik bu işlev metni konsola yazdıracaktır.

    ```python
    def process_text(text):
        print(text)
    ```

1. Son olarak, `play_audio` çağrısını `while True` döngüsünde `convert_speech_to_text` işlevini çağıracak şekilde değiştirin ve metni `process_text` işlevine iletin:

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. Kodu çalıştırın. Düğmeye basın ve mikrofona konuşun. İşiniz bittiğinde düğmeyi bırakın; ses metne dönüştürülüp konsola yazdırılacaktır.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    Kelimelerin aynı duyulduğu ancak farklı anlamlara geldiği cümlelerin yanı sıra farklı türde cümleler de deneyin. Örneğin İngilizce konuşuyorsanız, “İki muz satın almak istiyorum, bir elma da” deyin ve doğru to, two ve too sözcüklerinin yalnızca seslerine göre değil, bağlama göre seçildiğine dikkat edin.

> Bu kodu [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) klasöründe bulabilirsiniz.

😀 Konuşmayı metne dönüştürme programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->