# Capturer l’audio - Raspberry Pi

Dans cette partie de la leçon, vous allez écrire du code pour capturer de l’audio sur votre Raspberry Pi. La capture audio sera contrôlée par un bouton.

## Matériel

Le Raspberry Pi a besoin d’un bouton pour contrôler la capture audio.

Le bouton que vous allez utiliser est un bouton Grove. Il s’agit d’un capteur numérique qui active ou désactive un signal. Ces boutons peuvent être configurés pour envoyer un signal haut lorsque le bouton est enfoncé et un signal bas lorsqu’il ne l’est pas, ou un signal bas lorsqu’il est enfoncé et un signal haut lorsqu’il ne l’est pas.

Si vous utilisez un ReSpeaker 2-Mics Pi HAT comme microphone, il n’est pas nécessaire de connecter un bouton, car ce HAT en intègre déjà un. Passez à la section suivante.

### Connecter le bouton

Le bouton peut être connecté au Grove Base Hat.

#### Tâche - connecter le bouton

![Un bouton Grove](../../../../../translated_images/fr/grove-button.a70cfbb809a85636.webp)

1. Insérez une extrémité d’un câble Grove dans la prise du module bouton. Il ne peut être inséré que dans un sens.

1. Lorsque le Raspberry Pi est éteint, connectez l’autre extrémité du câble Grove à la prise numérique marquée **D5** sur le Grove Base Hat fixé au Pi. Cette prise est la deuxième en partant de la gauche, sur la rangée de prises à côté des broches GPIO.

![Le bouton Grove connecté à la prise D5](../../../../../translated_images/fr/pi-button.c7a1a4f55943341c.webp)

## Capturer l’audio

Vous pouvez capturer de l’audio à partir du microphone à l’aide de code Python.

### Tâche - capturer l’audio

1. Allumez le Pi et attendez qu’il démarre

1. Lancez VS Code directement sur le Pi ou connectez-vous à distance à l’aide de l’extension Remote SSH.

1. Le paquet PyAudio Pip contient des fonctions permettant d’enregistrer et de lire de l’audio. Ce paquet dépend de certaines bibliothèques audio qui doivent d’abord être installées. Exécutez les commandes suivantes dans le terminal pour les installer :

    ```sh
    sudo apt update
    sudo apt install libportaudio0 libportaudio2 libportaudiocpp0 portaudio19-dev libasound2-plugins --yes 
    ```

1. Installez le paquet PyAudio Pip.

    ```sh
    pip3 install pyaudio
    ```

1. Créez un nouveau dossier nommé `smart-timer` et ajoutez un fichier nommé `app.py` dans ce dossier.

1. Ajoutez les imports suivants en haut de ce fichier :

    ```python
    import io
    import pyaudio
    import time
    import wave
    
    from grove.factory import Factory
    ```

    Cela importe le `pyaudio` module, certains modules Python standard pour gérer les fichiers wave, ainsi que le `grove.factory` module pour importer une `Factory` afin de créer une classe de bouton.

1. En dessous, ajoutez le code permettant de créer un bouton Grove.

    Si vous utilisez le ReSpeaker 2-Mics Pi HAT, utilisez le code suivant :

    ```python
    # The button on the ReSpeaker 2-Mics Pi HAT
    button = Factory.getButton("GPIO-LOW", 17)
    ```

    Cela crée un bouton sur le port **D17**, le port auquel est connecté le bouton du ReSpeaker 2-Mics Pi HAT. Ce bouton est configuré pour envoyer un signal bas lorsqu’il est enfoncé.

    If you are not using the ReSpeaker 2-Mics Pi HAT, and are using a Grove button connected to the base hat, use this code.

    ```python
    button = Factory.getButton("GPIO-HIGH", 5)
    ```

    Cela crée un bouton sur le port **D5** qui est configuré pour envoyer un signal haut lorsqu’il est enfoncé.

1. En dessous, créez une instance de la classe PyAudio pour gérer l’audio :

    ```python
    audio = pyaudio.PyAudio()
    ```

1. Déclarez le numéro de la carte matérielle du microphone et du haut-parleur. Il s’agit du numéro de la carte que vous avez trouvé en exécutant `arecord -l` et `aplay -l` plus tôt dans cette leçon.

    ```python
    microphone_card_number = <microphone card number>
    speaker_card_number = <speaker card number>
    ```

    Remplacez `<microphone card number>` par le numéro de la carte de vos microphones.

    Replace `<speaker card number>` with the number of your speakers card, the same number you set in the `alsa.conf` file.

1. En dessous, déclarez la fréquence d’échantillonnage à utiliser pour la capture et la lecture audio. Vous devrez peut-être la modifier en fonction du matériel utilisé.

    ```python
    rate = 48000 #48KHz
    ```

    Si vous obtenez des erreurs de fréquence d’échantillonnage lors de l’exécution de ce code plus tard, remplacez cette valeur par `44100` ou `16000`. Plus la valeur est élevée, meilleure est la qualité du son.

1. En dessous, créez une nouvelle fonction nommée `capture_audio`. Elle sera appelée pour capturer l’audio du microphone :

    ```python
    def capture_audio():
    ```

1. Dans cette fonction, ajoutez le code suivant pour capturer l’audio :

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

    Ce code ouvre un flux d’entrée audio à l’aide de l’objet PyAudio. Ce flux capture l’audio du microphone à 16 kHz, dans des tampons de 4096 octets.

    The code then loops whilst the Grove button is pressed, reading these 4096 byte buffers into an array each time.

    > 💁 You can read more on the options passed to the `open` method in the [PyAudio documentation](https://people.csail.mit.edu/hubert/pyaudio/docs/).

    Once the button is released, the stream is stopped and closed.

1. Ajoutez ce qui suit à la fin de cette fonction :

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

    Ce code crée un tampon binaire et y écrit tout l’audio capturé sous forme de fichier [WAV](https://wikipedia.org/wiki/WAV). Il s’agit d’une méthode standard pour écrire un fichier audio non compressé. Ce tampon est ensuite renvoyé.

1. Ajoutez la fonction suivante `play_audio` pour lire le tampon audio :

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

    Cette fonction ouvre un autre flux audio, cette fois en sortie, pour lire l’audio. Elle utilise les mêmes paramètres que le flux d’entrée. Le tampon est ensuite ouvert comme fichier wave et écrit dans le flux de sortie par blocs de 4096 octets, ce qui permet de lire l’audio. Le flux est ensuite fermé.

1. Ajoutez le code suivant sous la fonction `capture_audio` pour boucler jusqu’à ce que le bouton soit enfoncé. Une fois le bouton enfoncé, l’audio est capturé, puis lu.

    ```python
    while True:
        while not button.is_pressed():
            time.sleep(.1)
        
        buffer = capture_audio()
        play_audio(buffer)
    ```

1. Exécutez le code. Appuyez sur le bouton et parlez dans le microphone. Relâchez le bouton lorsque vous avez terminé : vous entendrez l’enregistrement.

    Des erreurs ALSA peuvent s’afficher lors de la création de l’instance PyAudio. Elles sont dues à la configuration audio du Pi pour des appareils que vous ne possédez pas. Vous pouvez les ignorer.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.front
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.rear
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.center_lfe
    ALSA lib pcm.c:2565:(snd_pcm_open_noupdate) Unknown PCM cards.pcm.side
    ```

    Si vous obtenez l’erreur suivante :

    ```output
    OSError: [Errno -9997] Invalid sample rate
    ```

    remplacez alors `rate` par 44100 ou 16000.

> 💁 Vous trouverez ce code dans le dossier [code-record/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-record/pi) .

😀 Votre programme d’enregistrement audio a fonctionné!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->