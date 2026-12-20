# Metinden konuşmaya - Sanal IoT cihazı

Dersin bu bölümünde, konuşma hizmetini kullanarak metni konuşmaya dönüştüren kod yazacaksınız.

## Metni konuşmaya dönüştürme

Geçen derste konuşmayı metne dönüştürmek için kullandığınız konuşma hizmetleri SDK'sı, metni yeniden konuşmaya dönüştürmek için de kullanılabilir. Konuşma isterken kullanılacak sesi belirtmeniz gerekir; çünkü konuşma çeşitli farklı seslerle oluşturulabilir.

Her dil çeşitli farklı sesleri destekler ve her dil için desteklenen seslerin listesini konuşma hizmetleri SDK'sından alabilirsiniz.

### Görev - metni konuşmaya dönüştürme

1. Şu `smart-timer` projesini VS Code'da açın ve terminalde sanal ortamın etkin olduğundan emin olun.

1. Şunu içe aktarın: `SpeechSynthesizer` şu `azure.cognitiveservices.speech` paketinden; bunu mevcut içe aktarmalara ekleyin:

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. Şu `say` işlevinin üstünde, konuşma sentezleyicisiyle kullanmak üzere bir konuşma yapılandırması oluşturun:

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    Bu, tanıyıcıda kullanılan API anahtarını, konumu ve dili kullanır.

1. Bunun altına, bir ses almak ve bunu konuşma yapılandırmasında ayarlamak için aşağıdaki kodu ekleyin:

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    Bu kod, kullanılabilir tüm seslerin listesini alır ve ardından kullanılan dille eşleşen ilk sesi bulur.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. Şu `say` işlevin içeriğini, yanıt için SSML oluşturacak şekilde güncelleyin:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. Bunun altına, konuşma tanımayı durdurup SSML'yi seslendirin ve ardından tanımayı yeniden başlatın:

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    Zamanlayıcı başlatılıyor duyurusunun algılanıp LUIS'e gönderilmesini ve yeni bir zamanlayıcı ayarlama isteği olarak yorumlanmasını önlemek için metin seslendirilirken tanıma durdurulur.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. Uygulamayı çalıştırın ve işlev uygulamasının da çalıştığından emin olun. Birkaç zamanlayıcı ayarlayın; zamanlayıcınızın ayarlandığını bildiren sözlü bir yanıt, ardından zamanlayıcı tamamlandığında başka bir sözlü yanıt duyacaksınız.

> 💁 Bu kodu şu [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) klasöründe bulabilirsiniz.

😀 Zamanlayıcı programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->