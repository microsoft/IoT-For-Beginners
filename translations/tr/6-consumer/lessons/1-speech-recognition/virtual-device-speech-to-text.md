# Metinden konuşmaya - Sanal IoT cihazı

Bu ders bölümünde, mikrofonunuzdan yakalanan konuşmayı konuşma hizmetini kullanarak metne dönüştürecek kodu yazacaksınız.

## Konuşmayı metne dönüştürme

Windows, Linux ve macOS'ta konuşma hizmetleri Python SDK'sı mikrofonunuzu dinlemek ve algılanan konuşmaları metne dönüştürmek için kullanılabilir. Ses düzeylerini algılayarak sürekli dinler ve ses düzeyi düştüğünde (örneğin bir konuşma bölümünün sonunda) konuşmayı metne dönüştürülmesi için gönderir.

### Görev - konuşmayı metne dönüştürme

1. Bilgisayarınızda şu adlı bir klasörde yeni bir Python uygulaması oluşturun `smart-timer` adlı tek bir dosya içeren `app.py` ve bir Python sanal ortamı oluşturun.

1. Konuşma hizmetleri için Pip paketini yükleyin. Yüklemeyi, sanal ortam etkinleştirilmiş durumdayken bir terminalden yaptığınızdan emin olun.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ Aşağıdaki hatayı alırsanız:
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > Pip'i güncellemeniz gerekir. Bunu aşağıdaki komutla yapın, ardından paketi yeniden yüklemeyi deneyin
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Aşağıdaki içe aktarma ifadelerini şu dosyaya ekleyin `app.py` dosyasına:

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    Bu işlem, konuşmayı tanımak için kullanılan bazı sınıfları içe aktarır.

1. Bazı yapılandırmaları tanımlamak için aşağıdaki kodu ekleyin:

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    Şunu `<key>` konuşma hizmetinizin API anahtarıyla değiştirin. Şunu `<location>` konuşma hizmeti kaynağını oluştururken kullandığınız konumla değiştirin.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. Bir konuşma tanıyıcı oluşturmak için aşağıdaki kodu ekleyin:

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. Konuşma tanıyıcı, sesleri dinleyip içlerindeki konuşmaları metne dönüştürmek için arka plan iş parçacığında çalışır. Metni bir geri çağırma işlevi kullanarak alabilirsiniz; bu, tanımlayıp tanıyıcıya ilettiğiniz bir işlevdir. Konuşma her algılandığında geri çağırma işlevi çağrılır. Geri çağırma işlevini tanımlamak ve bunu tanıyıcıya iletmek, ayrıca metni işleyip konsola yazan bir işlev tanımlamak için aşağıdaki kodu ekleyin:

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. Tanıyıcı yalnızca dinlemeyi açıkça başlattığınızda dinlemeye başlar. Tanımayı başlatmak için aşağıdaki kodu ekleyin. Bu işlem arka planda çalışır; bu nedenle uygulamanın çalışır durumda kalması için uygulamanızın uyuyan sonsuz bir döngüye de ihtiyacı olacaktır.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. Bu uygulamayı çalıştırın. Mikrofonunuza konuşun; metne dönüştürülen ses konsola yazdırılır.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    Farklı türde cümleler deneyin; ayrıca söylenişleri aynı, anlamları farklı sözcüklerin yer aldığı cümleler de kurun. Örneğin İngilizce konuşuyorsanız, 'I want to buy two bananas and an apple too' deyin ve yalnızca sözcüklerin sesine değil bağlama bakarak doğru to, two ve too sözcüklerini nasıl seçtiğine dikkat edin.

> 💁 Bu kodu şu klasörde bulabilirsiniz: [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) klasöründe.

😀 Konuşmayı metne dönüştürme programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->