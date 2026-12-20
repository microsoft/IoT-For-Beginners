# Capturarea sunetului - Raspberry Pi

În această parte a lecției, vei scrie cod pentru a captura sunet pe Raspberry Pi. Capturarea sunetului va fi controlată de un buton.

## Hardware

Raspberry Pi are nevoie de un buton pentru a controla capturarea sunetului.

Butonul pe care îl vei folosi este un buton Grove. Acesta este un senzor digital care activează sau dezactivează un semnal. Aceste butoane pot fi configurate să trimită un semnal de nivel înalt când butonul este apăsat și unul de nivel scăzut când nu este apăsat sau un semnal de nivel scăzut când este apăsat și unul de nivel înalt când nu este apăsat.

Dacă folosești un ReSpeaker 2-Mics Pi HAT ca microfon, nu este nevoie să conectezi un buton, deoarece acest HAT are deja unul încorporat. Treci la secțiunea următoare.

### Conectarea butonului

Butonul poate fi conectat la placa de bază Grove.

#### Sarcină - conectarea butonului

![Un buton Grove](../../../../../translated_images/ro/grove-button.a70cfbb809a85636.webp)

1. Introdu un capăt al unui cablu Grove în mufa de pe modulul butonului. Poate fi introdus într-un singur sens.

1. Cu Raspberry Pi oprit, conectează celălalt capăt al cablului Grove la soclul digital marcat **D5** de pe placa de bază Grove atașată la Pi. Acest soclu este al doilea din stânga, pe rândul de socluri de lângă pinii GPIO.

![Butonul Grove conectat la soclul D5](../../../../../translated_images/ro/pi-button.c7a1a4f55943341c.webp)

## Capturarea sunetului

Poți captura sunet de la microfon folosind cod Python.

### Sarcină - capturarea sunetului

1. Pornește Pi și așteaptă să pornească.

1. Deschide VS Code, fie direct pe Pi, fie conectându-te prin extensia Remote SSH.

1. Pachetul pip PyAudio conține funcții pentru înregistrarea și redarea sunetului. Acest pachet depinde de câteva biblioteci audio care trebuie instalate mai întâi. Rulează următoarele comenzi în terminal pentru a le instala:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. Instalează pachetul pip PyAudio.

    ```sh
    pip3 install pyaudio
    ```

1. Creează un dosar nou numit `smart-timer` și adaugă un fișier numit `app.py` în acest dosar.

1. Adaugă următoarele instrucțiuni de import la începutul acestui fișier:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    Acestea importă modulul `pyaudio` , câteva module Python standard pentru gestionarea fișierelor wave și modulul `grove.factory` pentru a importa o clasă `Factory` cu care să creezi o clasă pentru buton.

1. Mai jos, adaugă codul pentru a crea un buton Grove.

    Dacă folosești un ReSpeaker 2-Mics Pi HAT, utilizează următorul cod:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    Acesta creează un buton pe portul **D17**, , portul la care este conectat butonul de pe ReSpeaker 2-Mics Pi HAT. Acest buton este configurat să trimită un semnal de nivel scăzut când este apăsat.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    Acesta creează un buton pe portul **D5** , configurat să trimită un semnal de nivel înalt când este apăsat.

1. Mai jos, creează o instanță a clasei PyAudio pentru a gestiona sunetul:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. Declară numărul plăcii hardware pentru microfon și difuzor. Acesta va fi numărul plăcii pe care l-ai aflat rulând `arecord -l` și `aplay -l` mai devreme în această lecție.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    Înlocuiește `<microphone card number>` cu numărul plăcii pentru microfoane.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. Mai jos, declară rata de eșantionare care va fi folosită pentru capturarea și redarea sunetului. Este posibil să fie nevoie să o modifici în funcție de hardware-ul pe care îl folosești.

    ```python
    rate = 48000 #48KHz
    ```

    Dacă apar erori legate de rata de eșantionare când rulezi acest cod mai târziu, schimbă această valoare în `44100` sau `16000`. Cu cât valoarea este mai mare, cu atât calitatea sunetului este mai bună.

1. Mai jos, creează o funcție nouă numită `capture_audio`. Aceasta va fi apelată pentru a captura sunet de la microfon:

    ```python
    def capture_audio():
    ```

1. În interiorul acestei funcții, adaugă următorul cod pentru a captura sunetul:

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

    Acest cod deschide un flux de intrare audio folosind obiectul PyAudio. Fluxul va captura sunet de la microfon la 16 KHz, în buffere cu dimensiunea de 4096 de octeți.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. Adaugă următorul cod la sfârșitul acestei funcții:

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

    Acest cod creează un buffer binar și scrie în el tot sunetul capturat, ca fișier [WAV](https://wikipedia.org/wiki/WAV). Aceasta este o metodă standard de a scrie sunet necomprimat într-un fișier. Bufferul este apoi returnat.

1. Adaugă următoarea `play_audio` funcție pentru a reda bufferul audio:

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

    Această funcție deschide un alt flux audio, de data aceasta pentru ieșire, pentru a reda sunetul. Folosește aceleași setări ca fluxul de intrare. Bufferul este apoi deschis ca fișier wave și scris în fluxul de ieșire în blocuri de 4096 de octeți, redând sunetul. Apoi, fluxul este închis.

1. Adaugă următorul cod sub funcția `capture_audio` pentru a rula o buclă până când este apăsat butonul. După apăsarea butonului, sunetul este capturat și apoi redat.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. Rulează codul. Apasă butonul și vorbește în microfon. Eliberează butonul când ai terminat și vei auzi înregistrarea.

    Este posibil să apară unele erori ALSA când este creată instanța PyAudio. Acestea sunt cauzate de configurarea dispozitivelor audio de pe Pi pe care nu le ai. Poți ignora aceste erori.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    Dacă apare următoarea eroare:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    atunci schimbă valoarea `rate` în 44100 sau 16000.

> 💁 Poți găsi acest cod în dosarul [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) .

😀 Programul tău de înregistrare audio a funcționat cu succes!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->