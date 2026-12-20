# Zajem zvoka – Raspberry Pi

V tem delu lekcije boste napisali kodo za zajem zvoka na Raspberry Pi. Zajem zvoka bo upravljal gumb.

## Strojna oprema

Raspberry Pi potrebuje gumb za upravljanje zajema zvoka.

Uporabili boste gumb Grove. To je digitalno tipalo, ki vklopi ali izklopi signal. Te gumbe lahko nastavite tako, da ob pritisku pošiljajo visok signal, ko niso pritisnjeni pa nizek signal, ali pa ob pritisku nizek signal in sicer visok signal.

Če kot mikrofon uporabljate ReSpeaker 2-Mics Pi HAT, vam gumba ni treba priključiti, saj je že vgrajen v to ploščico. Preskočite na naslednji razdelek.

### Priključite gumb

Gumb lahko priključite na osnovno ploščico Grove.

#### Naloga – priključite gumb

![Gumb Grove](../../../../../translated_images/sl/grove-button.a70cfbb809a85636.webp)

1. En konec kabla Grove vstavite v vtičnico na modulu gumba. Vstaviti ga je mogoče samo v eni smeri.

1. Ko je Raspberry Pi izklopljen, drugi konec kabla Grove priključite v digitalno vtičnico z oznako **D5** na osnovni ploščici Grove, priključeni na Pi. Ta vtičnica je druga z leve v vrsti vtičnic poleg nožic GPIO.

![Gumb Grove, priključen na vtičnico D5](../../../../../translated_images/sl/pi-button.c7a1a4f55943341c.webp)

## Zajem zvoka

Zvok iz mikrofona lahko zajamete s kodo Python.

### Naloga – zajemite zvok

1. Vklopite Pi in počakajte, da se zažene

1. Zaženite VS Code neposredno na Pi ali pa se povežite z razširitvijo Remote SSH.

1. Paket PyAudio Pip vsebuje funkcije za snemanje in predvajanje zvoka. Ta paket je odvisen od nekaterih zvočnih knjižnic, ki jih je treba najprej namestiti. Za namestitev zaženite naslednje ukaze v terminalu:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. Namestite paket PyAudio Pip.

    ```sh
    pip3 install pyaudio
    ```

1. Ustvarite novo mapo z imenom `smart-timer` in v njej ustvarite datoteko z imenom `app.py` v tej mapi.

1. Na vrh te datoteke dodajte naslednje uvoze:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    S tem uvozite `pyaudio` modul, nekaj standardnih modulov Python za obravnavo datotek wave in modul `grove.factory` za uvoz `Factory` za ustvarjanje razreda gumba.

1. Pod to kodo dodajte kodo za ustvarjanje gumba Grove.

    Če uporabljate ReSpeaker 2-Mics Pi HAT, uporabite naslednjo kodo:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    S tem ustvarite gumb na vratih **D17**, vratih, na katera je priključen gumb na ReSpeaker 2-Mics Pi HAT. Ta gumb je nastavljen tako, da ob pritisku pošilja nizek signal.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    S tem ustvarite gumb na vratih **D5** ki je nastavljen tako, da ob pritisku pošilja visok signal.

1. Pod to kodo ustvarite primerek razreda PyAudio za obravnavo zvoka:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. Določite številko strojne kartice za mikrofon in zvočnik. To je številka kartice, ki ste jo našli z zagonom `arecord -l` in `aplay -l` na začetku te lekcije.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    Zamenjajte `<microphone card number>` s številko kartice mikrofona.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. Pod to kodo določite hitrost vzorčenja za zajemanje in predvajanje zvoka. Morda jo boste morali spremeniti glede na uporabljeno strojno opremo.

    ```python
    rate = 48000 #48KHz
    ```

    Če se pozneje pri izvajanju te kode prikažejo napake glede hitrosti vzorčenja, spremenite to vrednost na `44100` ali `16000`. Višja vrednost pomeni boljšo kakovost zvoka.

1. Pod to kodo ustvarite novo funkcijo z imenom `capture_audio`. Ta funkcija bo zajemala zvok iz mikrofona:

    ```python
    def capture_audio():
    ```

1. Znotraj te funkcije dodajte naslednjo kodo za zajem zvoka:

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

    Ta koda z objektom PyAudio odpre vhodni zvočni tok. Tok zajema zvok iz mikrofona pri frekvenci 16 kHz in ga zajema v medpomnilnike velikosti 4096 bajtov.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. Na konec te funkcije dodajte naslednjo kodo:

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

    Ta koda ustvari binarni medpomnilnik in vanj zapiše ves zajeti zvok kot datoteko [WAV](https://wikipedia.org/wiki/WAV). To je standardni način zapisovanja nestisnjenega zvoka v datoteko. Nato se ta medpomnilnik vrne.

1. Dodajte naslednjo `play_audio` funkcijo za predvajanje zvočnega medpomnilnika:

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

    Ta funkcija odpre še en zvočni tok, tokrat za izhod – za predvajanje zvoka. Uporablja enake nastavitve kot vhodni tok. Medpomnilnik se nato odpre kot datoteka wave in zapiše v izhodni tok v kosih po 4096 bajtov ter tako predvaja zvok. Nato se tok zapre.

1. Pod funkcijo `capture_audio` dodajte naslednjo kodo, ki se ponavlja, dokler ne pritisnete gumba. Ko pritisnete gumb, se zvok zajame in nato predvaja.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. Zaženite kodo. Pritisnite gumb in govorite v mikrofon. Ko končate, spustite gumb in slišali boste posnetek.

    Ob ustvarjanju primerka PyAudio se lahko prikažejo nekatere napake ALSA. Do njih pride zaradi nastavitev zvočnih naprav na Pi, ki jih nimate. Te napake lahko prezrete.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    Če se prikaže naslednja napaka:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    spremenite `rate` na 44100 ali 16000.

> 💁 To kodo najdete v mapi [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) .

😀 Vaš program za snemanje zvoka je uspešno deloval!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->