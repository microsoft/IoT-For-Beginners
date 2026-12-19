# Metinden konuşmaya - Raspberry Pi

Bu ders bölümünde, konuşma hizmetini kullanarak metni konuşmaya dönüştüren kodlar yazacaksınız.

## Konuşma hizmetini kullanarak metni konuşmaya dönüştürme

Metin, IoT cihazınızda oynatılabilecek bir ses dosyası olarak konuşma hizmetinden alınmak üzere REST API'ye gönderilebilir. Konuşma isterken kullanılacak sesi belirtmeniz gerekir; çünkü konuşma çeşitli farklı seslerle oluşturulabilir.

Her dil çeşitli farklı sesleri destekler. Her dil için desteklenen seslerin listesini almak üzere konuşma hizmetine REST isteği gönderebilirsiniz.

### Görev - bir ses alma

1. Şunu açın: `smart-timer` VS Code'daki proje.

1. Bir dil için ses listesini istemek üzere aşağıdaki kodu `say` işlevinin üstüne ekleyin:

    ```python
    def get_voice():
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/voices/list'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token()
        }
    
        response = requests.get(url, headers=headers)
        voices_json = json.loads(response.text)
    
        first_voice = next(x for x in voices_json if x['Locale'].lower() == language.lower() and x['VoiceType'] == 'Neural')
        return first_voice['ShortName']
    
    voice = get_voice()
    print(f'Using voice {voice}')
    ```

    Bu kod, adı `get_voice` olan bir işlev tanımlar. Bu işlev, ses listesini almak için konuşma hizmetini kullanır. Ardından kullanılan dille eşleşen ilk sesi bulur.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### Görev - metni konuşmaya dönüştürme

1. Bunun altına, konuşma hizmetinden alınacak ses biçimi için bir sabit tanımlayın. Ses isterken çeşitli farklı biçimler arasından seçim yapabilirsiniz.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    Kullanabileceğiniz biçim donanımınıza bağlıdır. Sesi oynatırken `Invalid sample rate` hataları alırsanız bunu başka bir değerle değiştirin. Desteklenen değerlerin listesini [Microsoft Docs'taki Metinden konuşmaya REST API belgelerinde](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs)bulabilirsiniz. Şunu kullanmanız gerekir: `riff` biçimindeki ses; deneyebileceğiniz değerler `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` ve `riff-48khz-16bit-mono-pcm`.

1. Bunun altına, adı `get_speech` olan ve konuşma hizmetinin REST API'sini kullanarak metni konuşmaya dönüştürecek bir işlev tanımlayın:

    ```python
    def get_speech(text):
    ```

1. işlevinde, çağrılacak URL'yi ve gönderilecek üstbilgileri tanımlayın: `get_speech` işlevinde, çağrılacak URL'yi ve gönderilecek üstbilgileri tanımlayın:

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    Bu kod, oluşturulan bir erişim belirtecini kullanacak şekilde üstbilgileri ayarlar, içeriği SSML olarak belirler ve gereken ses biçimini tanımlar.

1. Bunun altına, REST API'ye gönderilecek SSML'yi tanımlayın:

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    Bu SSML, dönüştürülecek metnin yanı sıra kullanılacak dili ve sesi ayarlar.

1. Son olarak, REST isteğini göndermek ve ikili ses verilerini döndürmek için bu işleve kod ekleyin:

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### Görev - sesi oynatma

1. İşlevin altına `get_speech` REST API çağrısının döndürdüğü sesi oynatmak için yeni bir işlev tanımlayın:

    ```python
    def play_speech(speech):
    ```

1. Bu işleve geçirilen `speech` değer, REST API'nin döndürdüğü ikili ses verileri olacaktır. Bunu bir WAV dosyası olarak açıp sesi oynatması için PyAudio'ya aktarmak üzere aşağıdaki kodu kullanın:

    ```python
    def play_speech(speech):
        with wave.open(speech, 'rb') as wave_file:
            stream = audio.open(format=audio.get_format_from_width(wave_file.getsampwidth()),
                                channels=wave_file.getnchannels(),
                                rate=wave_file.getframerate(),
                                output_device_index=speaker_card_number,
                                output=True)

            data = wave_file.readframes(4096)

            while len(data) > 0:
                stream.write(data)
                data = wave_file.readframes(4096)

            stream.stop_stream()
            stream.close()
    ```

    Bu kod, ses yakalamada kullanılanla aynı olan bir PyAudio akışını kullanır. Buradaki fark, akışın çıkış akışı olarak ayarlanması ve ses verilerinin okunarak akışa aktarılmasıdır.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. İçeriğini değiştirin: `say` işlevini aşağıdaki kodla:

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    Bu kod, metni ikili ses verilerine dönüştürür ve sesi oynatır.

1. Uygulamayı çalıştırın ve işlev uygulamasının da çalıştığından emin olun. Birkaç zamanlayıcı ayarlayın; zamanlayıcınızın ayarlandığını söyleyen bir sesli yanıt, ardından zamanlayıcı tamamlandığında başka bir sesli yanıt duyacaksınız.

    Eğer `Invalid sample rate` hataları alırsanız, `playback_format` yukarıda açıklandığı gibi değiştirin.

> 💁 Bu kodu şu klasörde bulabilirsiniz: [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) klasörü.

😀 Zamanlayıcı programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->