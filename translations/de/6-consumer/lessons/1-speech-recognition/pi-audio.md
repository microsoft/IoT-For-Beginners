# Audio aufnehmen – Raspberry Pi

In diesem Teil der Lektion schreiben Sie Code, um Audio auf Ihrem Raspberry Pi aufzunehmen. Die Audioaufnahme wird über eine Taste gesteuert.

## Hardware

Der Raspberry Pi benötigt eine Taste, um die Audioaufnahme zu steuern.

Die Taste, die Sie verwenden, ist eine Grove-Taste. Dabei handelt es sich um einen digitalen Sensor, der ein Signal ein- oder ausschaltet. Diese Tasten können so konfiguriert werden, dass sie ein High-Signal senden, wenn die Taste gedrückt wird, und andernfalls ein Low-Signal – oder umgekehrt: ein Low-Signal beim Drücken und ein High-Signal, wenn sie nicht gedrückt wird.

Wenn Sie ein ReSpeaker 2-Mics Pi HAT als Mikrofon verwenden, müssen Sie keine Taste anschließen, da dieses HAT bereits eine Taste besitzt. Fahren Sie mit dem nächsten Abschnitt fort.

### Taste anschließen

Die Taste kann an das Grove Base HAT angeschlossen werden.

#### Aufgabe – Taste anschließen

![Eine Grove-Taste](../../../../../translated_images/de/grove-button.a70cfbb809a85636.webp)

1. Stecken Sie ein Ende eines Grove-Kabels in die Buchse am Tastenmodul. Es lässt sich nur in einer Richtung einstecken.

1. Schalten Sie den Raspberry Pi aus und verbinden Sie das andere Ende des Grove-Kabels mit der digitalen Buchse, die mit **D5** gekennzeichnet ist, auf dem am Pi angeschlossenen Grove Base HAT. Diese Buchse ist die zweite von links in der Buchsenreihe neben den GPIO-Pins.

![Die Grove-Taste ist mit der Buchse D5 verbunden](../../../../../translated_images/de/pi-button.c7a1a4f55943341c.webp)

## Audio aufnehmen

Sie können mit Python-Code Audio vom Mikrofon aufnehmen.

### Aufgabe – Audio aufnehmen

1. Schalten Sie den Pi ein und warten Sie, bis er hochgefahren ist.

1. Starten Sie VS Code entweder direkt auf dem Pi oder stellen Sie über die Erweiterung Remote SSH eine Verbindung her.

1. Das PyAudio-Pip-Paket enthält Funktionen zum Aufnehmen und Wiedergeben von Audio. Dieses Paket hängt von einigen Audiobibliotheken ab, die zuerst installiert werden müssen. Führen Sie die folgenden Befehle im Terminal aus, um sie zu installieren:

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. Installieren Sie das PyAudio-Pip-Paket.

    ```sh
    pip3 install pyaudio
    ```

1. Erstellen Sie einen neuen Ordner namens `smart-timer` und fügen Sie eine Datei namens `app.py` in diesen Ordner ein.

1. Fügen Sie am Anfang dieser Datei die folgenden Imports ein:

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    Damit wird das `pyaudio` Modul sowie einige standardmäßige Python-Module zur Verarbeitung von Wave-Dateien und das `grove.factory` Modul zum Importieren einer `Factory` importiert, um eine Tastenklasse zu erstellen.

1. Fügen Sie darunter Code hinzu, um eine Grove-Taste zu erstellen.

    Wenn Sie das ReSpeaker 2-Mics Pi HAT verwenden, nutzen Sie den folgenden Code:

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    Damit wird eine Taste am Port **D17**, erstellt, an den die Taste des ReSpeaker 2-Mics Pi HAT angeschlossen ist. Diese Taste ist so eingestellt, dass sie beim Drücken ein Low-Signal sendet.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    Damit wird eine Taste am Port **D5** erstellt, die so eingestellt ist, dass sie beim Drücken ein High-Signal sendet.

1. Erstellen Sie darunter eine Instanz der PyAudio-Klasse, um Audio zu verarbeiten:

    ```python
    audio = pyaudio.PyAudio()
    ```

1. Geben Sie die Hardware-Kartennummer für das Mikrofon und den Lautsprecher an. Das ist die Nummer der Karte, die Sie zuvor in dieser Lektion durch Ausführen von `arecord -l` und `aplay -l` ermittelt haben.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    Ersetzen Sie `<microphone card number>` durch die Nummer Ihrer Mikrofonkarte.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. Geben Sie darunter die Abtastrate für die Audioaufnahme und -wiedergabe an. Je nach verwendeter Hardware müssen Sie diesen Wert möglicherweise ändern.

    ```python
    rate = 48000 #48KHz
    ```

    Wenn beim späteren Ausführen dieses Codes Fehler bezüglich der Abtastrate auftreten, ändern Sie diesen Wert in `44100` oder `16000`. Je höher der Wert ist, desto besser ist die Klangqualität.

1. Erstellen Sie darunter eine neue Funktion namens `capture_audio`. Diese wird aufgerufen, um Audio vom Mikrofon aufzunehmen:

    ```python
    def capture_audio():
    ```

1. Fügen Sie innerhalb dieser Funktion den folgenden Code ein, um Audio aufzunehmen:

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

    Dieser Code öffnet mithilfe des PyAudio-Objekts einen Audio-Eingabestream. Über diesen Stream wird Audio mit 16 kHz vom Mikrofon aufgenommen und in Puffern mit einer Größe von 4096 Byte erfasst.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. Fügen Sie am Ende dieser Funktion den folgenden Code ein:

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

    Dieser Code erstellt einen binären Puffer und schreibt das gesamte aufgenommene Audio als [WAV-Datei](https://wikipedia.org/wiki/WAV). Dies ist eine gängige Methode, unkomprimiertes Audio in eine Datei zu schreiben. Anschließend wird dieser Puffer zurückgegeben.

1. Fügen Sie die folgende `play_audio` Funktion hinzu, um den Audiopuffer wiederzugeben:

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

    Diese Funktion öffnet einen weiteren Audiostream, diesmal zur Ausgabe und Wiedergabe des Audios. Dabei werden dieselben Einstellungen wie für den Eingabestream verwendet. Anschließend wird der Puffer als Wave-Datei geöffnet und in 4096-Byte-Blöcken in den Ausgabestream geschrieben, wodurch das Audio wiedergegeben wird. Danach wird der Stream geschlossen.

1. Fügen Sie den folgenden Code unterhalb der `capture_audio` Funktion ein, um so lange eine Schleife auszuführen, bis die Taste gedrückt wird. Sobald die Taste gedrückt wird, wird Audio aufgenommen und anschließend wiedergegeben.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. Führen Sie den Code aus. Drücken Sie die Taste und sprechen Sie ins Mikrofon. Lassen Sie die Taste los, wenn Sie fertig sind. Anschließend hören Sie die Aufnahme.

    Beim Erstellen der PyAudio-Instanz können einige ALSA-Fehler auftreten. Diese sind auf die Audiogerätekonfiguration des Pi für Geräte zurückzuführen, die Sie nicht besitzen. Sie können diese Fehler ignorieren.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    Wenn der folgende Fehler auftritt:

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    ändern Sie dann den Wert von `rate` entweder in 44100 oder in 16000.

> 💁 Diesen Code finden Sie im [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) -Ordner.

😀 Ihr Audiorecording-Programm war erfolgreich!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Haftungsausschluss**:
Dieses Dokument wurde mit dem KI-Übersetzungsdienst [Co-op Translator](https://github.com/Azure/co-op-translator) übersetzt. Obwohl wir uns um Genauigkeit bemühen, beachten Sie bitte, dass automatisierte Übersetzungen Fehler oder Ungenauigkeiten enthalten können. Das Originaldokument in seiner Ursprungssprache gilt als maßgebliche Quelle. Bei kritischen Informationen wird eine professionelle menschliche Übersetzung empfohlen. Wir übernehmen keine Haftung für Missverständnisse oder Fehlinterpretationen, die aus der Verwendung dieser Übersetzung entstehen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->