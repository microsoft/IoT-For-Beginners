# Acquisire audio - Raspberry Pi

In questa parte della lezione scriverai del codice per acquisire audio sul tuo Raspberry Pi. L'acquisizione audio sarà controllata da un pulsante.

## Hardware

Il Raspberry Pi ha bisogno di un pulsante per controllare l'acquisizione audio.

Il pulsante che userai è un pulsante Grove. È un sensore digitale che attiva o disattiva un segnale. Questi pulsanti possono essere configurati per inviare un segnale alto quando vengono premuti e basso quando non lo sono, oppure un segnale basso quando vengono premuti e alto quando non lo sono.

Se usi un ReSpeaker 2-Mics Pi HAT come microfono, non è necessario collegare un pulsante, perché questo hat ne include già uno. Vai alla sezione successiva.

### Collegare il pulsante

Il pulsante può essere collegato al Grove Base Hat.

#### Attività - collegare il pulsante

![Un pulsante Grove](../../../../../translated_images/it/grove-button.a70cfbb809a85636.webp)

1. Inserisci un'estremità di un cavo Grove nella presa del modulo pulsante. Può essere inserita in un solo verso.

1. Con il Raspberry Pi spento, collega l'altra estremità del cavo Grove alla presa digitale contrassegnata con **D5** sul Grove Base Hat collegato al Pi. Questa presa è la seconda da sinistra, nella fila di prese accanto ai pin GPIO.

![Il pulsante Grove collegato alla presa D5](../../../../../translated_images/it/pi-button.c7a1a4f55943341c.webp)

## Acquisire audio

Puoi acquisire audio dal microfono usando codice Python.

### Attività - acquisire audio

1. Accendi il Pi e attendi che si avvii

1. Avvia VS Code direttamente sul Pi oppure connettiti tramite l'estensione Remote SSH.

1. Il pacchetto Pip PyAudio include funzioni per registrare e riprodurre audio. Questo pacchetto dipende da alcune librerie audio che devono essere installate prima. Esegui i seguenti comandi nel terminale per installarle:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. Installa il pacchetto Pip PyAudio.

    ```sh
    pip3 install pyaudio
    ```

1. Crea una nuova cartella chiamata `smart-timer` e aggiungi un file chiamato `app.py` in questa cartella.

1. Aggiungi le seguenti istruzioni di importazione all'inizio del file:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    Questo importa il `pyaudio` modulo, alcuni moduli Python standard per gestire i file wave e il `grove.factory` modulo per importare un `Factory` per creare una classe pulsante.

1. Sotto, aggiungi il codice per creare un pulsante Grove.

    Se usi il ReSpeaker 2-Mics Pi HAT, usa il seguente codice:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    Questo crea un pulsante sulla porta **D17**, la porta a cui è collegato il pulsante del ReSpeaker 2-Mics Pi HAT. Questo pulsante è configurato per inviare un segnale basso quando viene premuto.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    Questo crea un pulsante sulla porta **D5** configurato per inviare un segnale alto quando viene premuto.

1. Sotto, crea un'istanza della classe PyAudio per gestire l'audio:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. Dichiara il numero della scheda hardware per il microfono e l'altoparlante. Sarà il numero della scheda che hai individuato eseguendo `arecord -l` e `aplay -l` in precedenza in questa lezione.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    Sostituisci `<microphone card number>` con il numero della scheda del microfono.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. Sotto, dichiara la frequenza di campionamento da usare per l'acquisizione e la riproduzione dell'audio. Potrebbe essere necessario modificarla a seconda dell'hardware che stai usando.

    ```python
    rate = 48000 #48KHz
    ```

    Se in seguito, eseguendo questo codice, ricevi errori relativi alla frequenza di campionamento, modifica questo valore impostandolo su `44100` oppure `16000`. Più alto è il valore, migliore è la qualità del suono.

1. Sotto, crea una nuova funzione chiamata `capture_audio`. Verrà chiamata per acquisire audio dal microfono:

    ```python
    def capture_audio():
    ```

1. All'interno di questa funzione, aggiungi il codice seguente per acquisire l'audio:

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

    Questo codice apre uno stream di ingresso audio usando l'oggetto PyAudio. Lo stream acquisisce audio dal microfono a 16KHz, raccogliendolo in buffer da 4096 byte.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. Aggiungi il codice seguente alla fine di questa funzione:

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

    Questo codice crea un buffer binario e vi scrive tutto l'audio acquisito come un [file WAV](https://wikipedia.org/wiki/WAV). Questo è un modo standard per scrivere audio non compresso in un file. Il buffer viene quindi restituito.

1. Aggiungi la seguente `play_audio` funzione per riprodurre il buffer audio:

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

    Questa funzione apre un altro stream audio, questa volta in uscita, per riprodurre l'audio. Usa le stesse impostazioni dello stream di ingresso. Il buffer viene quindi aperto come file wave e scritto nello stream di uscita in blocchi da 4096 byte, riproducendo l'audio. Lo stream viene poi chiuso.

1. Aggiungi il codice seguente sotto la funzione `capture_audio` per continuare a ripetere finché non viene premuto il pulsante. Quando il pulsante viene premuto, l'audio viene acquisito e poi riprodotto.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. Esegui il codice. Premi il pulsante e parla nel microfono. Rilascia il pulsante quando hai finito e sentirai la registrazione.

    Quando viene creata l'istanza di PyAudio, potresti ricevere alcuni errori ALSA. Sono dovuti alla configurazione dei dispositivi audio sul Pi, che include dispositivi che non hai. Puoi ignorare questi errori.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    Se ricevi il seguente errore:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    modifica quindi `rate` impostandolo su 44100 o 16000.

> 💁 Puoi trovare questo codice nella cartella [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) .

😀 Il tuo programma di registrazione audio ha funzionato con successo!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Questo documento è stato tradotto utilizzando il servizio di traduzione AI [Co-op Translator](https://github.com/Azure/co-op-translator). Sebbene ci impegniamo per garantire la precisione, si prega di notare che le traduzioni automatizzate possono contenere errori o imprecisioni. Il documento originale nella sua lingua nativa deve essere considerato la fonte autorevole. Per informazioni critiche, si raccomanda una traduzione professionale effettuata da un essere umano. Non siamo responsabili per eventuali malintesi o interpretazioni errate derivanti dall’uso di questa traduzione.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->