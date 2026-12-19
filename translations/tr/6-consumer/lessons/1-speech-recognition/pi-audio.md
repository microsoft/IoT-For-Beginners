# Sesi yakalama - Raspberry Pi

Bu dersin bu bölümünde Raspberry Pi'nizde ses yakalamak için kod yazacaksınız. Ses yakalama bir düğmeyle kontrol edilecek.

## Donanım

Ses yakalamayı kontrol etmek için Raspberry Pi'nin bir düğmeye ihtiyacı vardır.

Kullanacağınız düğme bir Grove düğmesidir. Bu, sinyali açıp kapatan dijital bir sensördür. Bu düğmeler, basıldığında yüksek, basılmadığında düşük sinyal gönderecek veya basıldığında düşük, basılmadığında yüksek sinyal gönderecek şekilde yapılandırılabilir.

Mikrofon olarak ReSpeaker 2-Mics Pi HAT kullanıyorsanız, bu HAT'te zaten bir düğme bulunduğundan ayrıca bir düğme bağlamanız gerekmez. Sonraki bölüme geçin.

### Düğmeyi bağlayın

Düğme, Grove base hat'e bağlanabilir.

#### Görev - düğmeyi bağlayın

![Bir Grove düğmesi](../../../../../translated_images/tr/grove-button.a70cfbb809a85636.webp)

1. Grove kablosunun bir ucunu düğme modülündeki yuvaya takın. Yalnızca tek yönde takılabilir.

1. Raspberry Pi kapalıyken Grove kablosunun diğer ucunu, üzerinde şu işaret bulunan dijital yuvaya bağlayın: **D5** Pi'ye takılı Grove Base hat üzerindeki. Bu yuva, GPIO pinlerinin yanındaki sıra üzerinde soldan ikinci yuvadır.

![D5 yuvasına bağlı Grove düğmesi](../../../../../translated_images/tr/pi-button.c7a1a4f55943341c.webp)

## Sesi yakalama

Python kodunu kullanarak mikrofondan ses yakalayabilirsiniz.

### Görev - sesi yakalayın

1. Pi'yi açın ve başlatılmasını bekleyin

1. VS Code'u doğrudan Pi'de başlatın veya Remote SSH uzantısıyla bağlanın.

1. PyAudio Pip paketi, ses kaydetme ve oynatma işlevlerine sahiptir. Bu paket, önce yüklenmesi gereken bazı ses kitaplıklarına bağlıdır. Bunları yüklemek için terminalde aşağıdaki komutları çalıştırın:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. PyAudio Pip paketini yükleyin.

    ```sh
    pip3 install pyaudio
    ```

1. adlı yeni bir klasör oluşturun `smart-timer` adlı bir dosyayı `app.py` bu klasöre ekleyin.

1. Bu dosyanın en üstüne aşağıdaki içe aktarma satırlarını ekleyin:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    Bu, `pyaudio` modülünü, wave dosyalarını işlemek için bazı standart Python modüllerini ve `grove.factory` bir `Factory` düğme sınıfı oluşturmak için içe aktarır.

1. Bunun altına, Grove düğmesi oluşturacak kodu ekleyin.

    ReSpeaker 2-Mics Pi HAT kullanıyorsanız aşağıdaki kodu kullanın:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    Bu, **D17**, bağlantı noktasında bir düğme oluşturur; bu, ReSpeaker 2-Mics Pi HAT üzerindeki düğmenin bağlı olduğu bağlantı noktasıdır. Bu düğme, basıldığında düşük sinyal gönderecek şekilde ayarlanmıştır.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    Bu, **D5** bağlantı noktasında, basıldığında yüksek sinyal gönderecek şekilde ayarlanmış bir düğme oluşturur.

1. Bunun altına, sesi işlemek için PyAudio sınıfının bir örneğini oluşturun:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. Mikrofon ve hoparlör için donanım kartı numarasını tanımlayın. Bu, bu derste daha önce `arecord -l` ve `aplay -l` komutlarını çalıştırarak bulduğunuz kart numarası olacaktır.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    Mikrofon kartınızın numarasıyla `<microphone card number>` yer tutucusunu değiştirin.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. Bunun altına, ses yakalama ve oynatma için kullanılacak örnekleme hızını tanımlayın. Kullandığınız donanıma bağlı olarak bu değeri değiştirmeniz gerekebilir.

    ```python
    rate = 48000 #48KHz
    ```

    Bu kodu daha sonra çalıştırırken örnekleme hızı hataları alırsanız, bu değeri `44100` veya `16000`olarak değiştirin. Değer ne kadar yüksek olursa ses kalitesi de o kadar iyi olur.

1. Bunun altına, `capture_audio`adlı yeni bir işlev oluşturun. Bu işlev, mikrofondan ses yakalamak için çağrılacaktır:

    ```python
    def capture_audio():
    ```

1. Sesi yakalamak için bu işlevin içine aşağıdakileri ekleyin:

    ```python
    stream = audio.open(format = pyaudio.paInt16,
                        rate = rate,
                        channels = 1, 
                        input_device_index = microphone_card_number,
                        input = True,
                        frames_per_buffer = 4096)

    frames = []

    while button.is_pressed():
        frames.append(stream.read(4096))

    stream.stop_stream()
    stream.close()
    ```

    Bu kod, PyAudio nesnesini kullanarak bir ses giriş akışı açar. Bu akış, mikrofondan 16 KHz'de ses yakalar ve sesi her biri 4096 bayt boyutunda arabelleklerde toplar.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. Bu işlevin sonuna aşağıdakileri ekleyin:

    ```python
    wav_buffer = io.BytesIO()
    with wave.open(wav_buffer, 'wb') as wavefile:
        wavefile.setnchannels(1)
        wavefile.setsampwidth(audio.get_sample_size(pyaudio.paInt16))
        wavefile.setframerate(rate)
        wavefile.writeframes(b''.join(frames))
        wav_buffer.seek(0)

    return wav_buffer
    ```

    Bu kod bir ikili arabellek oluşturur ve yakalanan tüm sesi bu arabelleğe bir [WAV dosyası](https://wikipedia.org/wiki/WAV)olarak yazar. Bu, sıkıştırılmamış sesi bir dosyaya yazmanın standart bir yoludur. Ardından bu arabellek döndürülür.

1. Ses arabelleğini oynatmak için aşağıdaki `play_audio` işlevini ekleyin:

    ```python
    def play_audio(buffer):
        stream = audio.open(format = pyaudio.paInt16,
                            rate = rate,
                            channels = 1,
                            output_device_index = speaker_card_number,
                            output = True)
    
        with wave.open(buffer, 'rb') as wf:
            data = wf.readframes(4096)
    
            while len(data) > 0:
                stream.write(data)
                data = wf.readframes(4096)
    
            stream.close()
    ```

    Bu işlev, bu kez ses çıkışı için, yani sesi oynatmak üzere başka bir ses akışı açar. Giriş akışıyla aynı ayarları kullanır. Ardından arabellek bir wave dosyası olarak açılır ve ses oynatılırken 4096 baytlık parçalar halinde çıkış akışına yazılır. Sonra akış kapatılır.

1. Düğmeye basılana kadar döngü oluşturmak için aşağıdaki kodu `capture_audio` işlevinin altına ekleyin. Düğmeye basıldığında ses yakalanır ve ardından oynatılır.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. Kodu çalıştırın. Düğmeye basın ve mikrofona konuşun. İşiniz bittiğinde düğmeyi bırakın; kaydı duyacaksınız.

    PyAudio örneği oluşturulurken bazı ALSA hataları alabilirsiniz. Bunun nedeni, Pi'de sahip olmadığınız ses aygıtlarına yönelik yapılandırmadır. Bu hataları yok sayabilirsiniz.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    Aşağıdaki hatayı alırsanız:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    şu değeri `rate` 44100 veya 16000 olarak değiştirin.

> 💁 Bu kodu [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) klasöründe bulabilirsiniz.

😀 Ses kayıt programınız başarıyla çalıştı!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Feragatname**:
Bu belge, AI çeviri hizmeti [Co-op Translator](https://github.com/Azure/co-op-translator) kullanılarak çevrilmiştir. Doğruluk için çaba sarf etsek de, otomatik çevirilerin hata veya yanlışlık içerebileceğini lütfen unutmayınız. Orijinal belge, kendi dilinde yetkili kaynak olarak kabul edilmelidir. Kritik bilgiler için profesyonel insan çevirisi önerilir. Bu çevirinin kullanımı sonucu ortaya çıkabilecek yanlış anlamalardan veya yanlış yorumlamalardan sorumlu değiliz.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->