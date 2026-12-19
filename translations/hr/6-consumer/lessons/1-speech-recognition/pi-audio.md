# Snimanje zvuka – Raspberry Pi

U ovom dijelu lekcije napisat ćete kod za snimanje zvuka na Raspberry Pi uređaju. Snimanjem zvuka upravljat će se pomoću gumba.

## Hardver

Raspberry Pi treba gumb za upravljanje snimanjem zvuka.

Gumb koji ćete koristiti jest Grove gumb. To je digitalni senzor koji uključuje ili isključuje signal. Ove gumbe moguće je konfigurirati tako da šalju visoki signal kada je gumb pritisnut, a niski kada nije, ili niski kada je pritisnut i visoki kada nije.

Ako kao mikrofon koristite ReSpeaker 2-Mics Pi HAT, ne morate spajati gumb jer je već ugrađen u ovu pločicu. Prijeđite na sljedeći odjeljak.

### Povežite gumb

Gumb se može povezati s Grove osnovnom pločicom.

#### Zadatak – povezivanje gumba

![Grove gumb](../../../../../translated_images/hr/grove-button.a70cfbb809a85636.webp)

1. Umetnite jedan kraj Grove kabela u utičnicu na modulu gumba. Može se umetnuti samo u jednom smjeru.

1. Dok je Raspberry Pi isključen, spojite drugi kraj Grove kabela na digitalnu utičnicu označenu **D5** na Grove Base HAT-u pričvršćenom na Pi. Ova je utičnica druga slijeva, u nizu utičnica pokraj GPIO pinova.

![Grove gumb spojen na utičnicu D5](../../../../../translated_images/hr/pi-button.c7a1a4f55943341c.webp)

## Snimanje zvuka

Zvuk s mikrofona možete snimati pomoću Python koda.

### Zadatak – snimanje zvuka

1. Uključite Pi i pričekajte da se pokrene

1. Pokrenite VS Code izravno na Pi-ju ili se povežite putem proširenja Remote SSH.

1. PyAudio Pip paket sadrži funkcije za snimanje i reprodukciju zvuka. Ovaj paket ovisi o nekim zvučnim bibliotekama koje je potrebno prethodno instalirati. Pokrenite sljedeće naredbe u terminalu da biste ih instalirali:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. Instalirajte PyAudio Pip paket.

    ```sh
    pip3 install pyaudio
    ```

1. Napravite novu mapu naziva `smart-timer` i dodajte datoteku naziva `app.py` u ovu mapu.

1. Dodajte sljedeće importe na početak ove datoteke:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    Ovo uvozi modul `pyaudio` , neke standardne Python module za rukovanje wave datotekama i modul `grove.factory` za uvoz `Factory` za izradu klase gumba.

1. Ispod toga dodajte kod za izradu Grove gumba.

    Ako koristite ReSpeaker 2-Mics Pi HAT, upotrijebite sljedeći kod:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    Ovo stvara gumb na priključku **D17**, , priključku na koji je spojen gumb na ReSpeaker 2-Mics Pi HAT-u. Ovaj je gumb postavljen tako da pri pritisku šalje niski signal.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    Ovo stvara gumb na priključku **D5** koji je postavljen tako da pri pritisku šalje visoki signal.

1. Ispod toga stvorite instancu klase PyAudio za rukovanje zvukom:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. Deklarirajte broj hardverske kartice za mikrofon i zvučnik. To će biti broj kartice koji ste pronašli pokretanjem `arecord -l` i `aplay -l` ranije u ovoj lekciji.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    Zamijenite `<microphone card number>` brojem kartice mikrofona.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. Ispod toga deklarirajte frekvenciju uzorkovanja koja će se koristiti za snimanje i reprodukciju zvuka. Možda ćete je morati promijeniti ovisno o hardveru koji koristite.

    ```python
    rate = 48000 #48KHz
    ```

    Ako se kasnije pri pokretanju ovog koda pojave pogreške s frekvencijom uzorkovanja, promijenite ovu vrijednost na `44100` ili `16000`. Što je vrijednost veća, to je kvaliteta zvuka bolja.

1. Ispod toga stvorite novu funkciju naziva `capture_audio`. Ona će se pozivati za snimanje zvuka s mikrofona:

    ```python
    def capture_audio():
    ```

1. Unutar ove funkcije dodajte sljedeće za snimanje zvuka:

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

    Ovaj kod otvara ulazni zvučni tok pomoću objekta PyAudio. Taj će tok snimati zvuk s mikrofona na 16 KHz, u međuspremnike veličine 4096 bajtova.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. Dodajte sljedeće na kraj ove funkcije:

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

    Ovaj kod stvara binarni međuspremnik i u njega zapisuje sav snimljeni zvuk kao [WAV datoteku](https://wikipedia.org/wiki/WAV). Ovo je standardni način zapisivanja nekomprimiranog zvuka u datoteku. Zatim se ovaj međuspremnik vraća.

1. Dodajte sljedeću `play_audio` funkciju za reprodukciju međuspremnika zvuka:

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

    Ova funkcija otvara drugi zvučni tok, ovaj put za izlaz – reprodukciju zvuka. Koristi iste postavke kao ulazni tok. Zatim se međuspremnik otvara kao wave datoteka i zapisuje u izlazni tok u dijelovima od 4096 bajtova, čime se reproducira zvuk. Zatim se tok zatvara.

1. Dodajte sljedeći kod ispod funkcije `capture_audio` kako bi se ponavljala sve dok se ne pritisne gumb. Kada se gumb pritisne, zvuk se snima, a zatim reproducira.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. Pokrenite kod. Pritisnite gumb i govorite u mikrofon. Otpustite gumb kad završite i čut ćete snimku.

    Pri stvaranju instance PyAudio mogu se pojaviti neke ALSA pogreške. To je posljedica konfiguracije zvučnih uređaja na Pi-ju koje nemate. Te pogreške možete zanemariti.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    Ako dobijete sljedeću pogrešku:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    promijenite `rate` na 44100 ili 16000.

> 💁 Ovaj kod možete pronaći u mapi [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) mapi.

😀 Vaš program za snimanje zvuka uspješno je izrađen!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->