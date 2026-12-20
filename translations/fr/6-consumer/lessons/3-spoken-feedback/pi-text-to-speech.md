# Synthèse vocale - Raspberry Pi

Dans cette partie de la leçon, vous allez écrire du code pour convertir du texte en parole à l’aide du service de synthèse vocale.

## Convertir du texte en parole à l’aide du service de synthèse vocale

Le texte peut être envoyé au service de synthèse vocale à l’aide de l’API REST afin d’obtenir un fichier audio pouvant être lu sur votre appareil IoT. Lorsque vous demandez la génération de parole, vous devez indiquer la voix à utiliser, car la parole peut être générée avec différentes voix.

Chaque langue propose plusieurs voix, et vous pouvez envoyer une requête REST au service de synthèse vocale pour obtenir la liste des voix prises en charge pour chaque langue.

### Tâche - obtenir une voix

1. Ouvrez le `smart-timer` projet dans VS Code.

1. Ajoutez le code suivant au-dessus de la `say` fonction pour demander la liste des voix d’une langue :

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

    Ce code définit une fonction appelée `get_voice` qui utilise le service de synthèse vocale pour obtenir une liste de voix. Elle recherche ensuite la première voix correspondant à la langue utilisée.

    This function is then called to store the first voice, and the voice name is printed to the console. This voice can be requested once and the value used for every call to convert text to speech.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > voice = 'hi-IN-SwaraNeural'
    > ```

### Tâche - convertir du texte en parole

1. En dessous, définissez une constante pour le format audio à récupérer auprès des services de synthèse vocale. Lorsque vous demandez de l’audio, vous pouvez choisir parmi différents formats.

    ```python
    playback_format = 'riff-48khz-16bit-mono-pcm'
    ```

    Le format que vous pouvez utiliser dépend de votre matériel. Si vous obtenez des `Invalid sample rate` erreurs lors de la lecture de l’audio, remplacez cette valeur par une autre. Vous trouverez la liste des valeurs prises en charge dans la [documentation de l’API REST de synthèse vocale sur Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/rest-text-to-speech?WT.mc_id=academic-17441-jabenn#audio-outputs). Vous devrez utiliser le format `riff` audio, et les valeurs à essayer sont `riff-16khz-16bit-mono-pcm`, `riff-24khz-16bit-mono-pcm` et `riff-48khz-16bit-mono-pcm`.

1. En dessous, déclarez une fonction appelée `get_speech` qui convertira le texte en parole à l’aide de l’API REST du service de synthèse vocale :

    ```python
    def get_speech(text):
    ```

1. Dans la fonction `get_speech` , définissez l’URL à appeler et les en-têtes à transmettre :

    ```python
        url = f'https://{location}.tts.speech.microsoft.com/cognitiveservices/v1'
    
        headers = {
            'Authorization': 'Bearer ' + get_access_token(),
            'Content-Type': 'application/ssml+xml',
            'X-Microsoft-OutputFormat': playback_format
        }
    ```

    Ces en-têtes configurent l’utilisation d’un jeton d’accès généré, définissent le contenu au format SSML et précisent le format audio requis.

1. En dessous, définissez le SSML à envoyer à l’API REST :

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{voice}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

    Ce SSML définit la langue et la voix à utiliser, ainsi que le texte à convertir.

1. Enfin, ajoutez du code à cette fonction pour effectuer la requête REST et renvoyer les données audio binaires :

    ```python
    response = requests.post(url, headers=headers, data=ssml.encode('utf-8'))
    return io.BytesIO(response.content)
    ```

### Tâche - lire l’audio

1. Sous la fonction `get_speech` , définissez une nouvelle fonction pour lire l’audio renvoyé par l’appel à l’API REST :

    ```python
    def play_speech(speech):
    ```

1. Les données `speech` transmises à cette fonction seront les données audio binaires renvoyées par l’API REST. Utilisez le code suivant pour les ouvrir en tant que fichier wave et les transmettre à PyAudio afin de lire l’audio :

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

    Ce code utilise un flux PyAudio, comme pour la capture audio. La différence est que le flux est configuré en sortie, et que les données audio y sont lues puis envoyées.

    Rather than hard coding the stream details such as the sample rate, it is read from the audio data.

1. Remplacez le contenu de la `say` fonction par ce qui suit :

    ```python
    speech = get_speech(text)
    play_speech(speech)
    ```

    Ce code convertit le texte en données audio binaires, puis lit l’audio.

1. Exécutez l’application et assurez-vous que l’application de fonction est également en cours d’exécution. Réglez quelques minuteurs : vous entendrez une réponse vocale indiquant que votre minuteur a été réglé, puis une autre lorsque le minuteur sera terminé.

    Si vous obtenez des `Invalid sample rate` erreurs, modifiez le `playback_format` comme indiqué ci-dessus.

> 💁 Vous trouverez ce code dans le dossier [code-spoken-response/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/pi) .

😀 Votre programme de minuterie a fonctionné!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->