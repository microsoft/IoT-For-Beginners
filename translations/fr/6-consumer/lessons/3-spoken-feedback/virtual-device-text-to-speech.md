# Synthèse vocale - Appareil IoT virtuel

Dans cette partie de la leçon, vous allez écrire du code pour convertir du texte en parole à l’aide du service de reconnaissance vocale.

## Convertir du texte en parole

Le SDK des services vocaux que vous avez utilisé lors de la leçon précédente pour convertir la parole en texte peut également convertir du texte en parole. Pour demander la génération de parole, vous devez fournir la voix à utiliser, car la parole peut être générée avec différentes voix.

Chaque langue prend en charge différentes voix, et vous pouvez obtenir la liste des voix prises en charge pour chaque langue à partir du SDK des services vocaux.

### Tâche - convertir du texte en parole

1. Ouvrez le `smart-timer` projet dans VS Code et assurez-vous que l’environnement virtuel est chargé dans le terminal.

1. Importez le `SpeechSynthesizer` depuis le `azure.cognitiveservices.speech` package en l’ajoutant aux imports existants :

    ```python
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer, SpeechSynthesizer
    ```

1. Au-dessus de la `say` fonction, créez une configuration vocale à utiliser avec le synthétiseur vocal :

    ```python
    speech_config = SpeechConfig(subscription=speech_api_key,
                                 region=location)
    speech_config.speech_synthesis_language = language
    speech_synthesizer = SpeechSynthesizer(speech_config=speech_config)
    ```

    Cette configuration utilise la même clé d’API, le même emplacement et la même langue que ceux utilisés par le système de reconnaissance vocale.

1. En dessous, ajoutez le code suivant pour récupérer une voix et la définir dans la configuration vocale :

    ```python
    voices = speech_synthesizer.get_voices_async().get().voices
    first_voice = next(x for x in voices if x.locale.lower() == language.lower())
    speech_config.speech_synthesis_voice_name = first_voice.short_name
    ```

    Cela récupère la liste de toutes les voix disponibles, puis trouve la première voix correspondant à la langue utilisée.

    > 💁 You can get the full list of supported voices from the [Language and voice support documentation on Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#text-to-speech). If you want to use a specific voice, then you can remove this function and hard code the voice to the voice name from this documentation. For example:
    >
    > ```python
    > speech_config.speech_synthesis_voice_name = 'hi-IN-SwaraNeural'
    > ```

1. Mettez à jour le contenu de la `say` fonction pour générer le SSML de la réponse :

    ```python
    ssml =  f'<speak version=\'1.0\' xml:lang=\'{language}\'>'
    ssml += f'<voice xml:lang=\'{language}\' name=\'{first_voice.short_name}\'>'
    ssml += text
    ssml += '</voice>'
    ssml += '</speak>'
    ```

1. En dessous, arrêtez la reconnaissance vocale, faites parler le SSML, puis relancez la reconnaissance :

    ```python
    recognizer.stop_continuous_recognition()
    speech_synthesizer.speak_ssml(ssml)
    recognizer.start_continuous_recognition()
    ```

    La reconnaissance est arrêtée pendant la lecture du texte afin d’éviter que l’annonce du démarrage du minuteur soit détectée, envoyée à LUIS et éventuellement interprétée comme une demande de création d’un nouveau minuteur.

    > 💁 You can test this out by commenting out the lines to stop and restart the recognition. Set one timer, and you may find the announcement sets a new timer, which causes a new announcement, leading to a new timer, and so on for ever!

1. Lancez l’application et assurez-vous que l’application de fonction est également en cours d’exécution. Réglez quelques minuteurs : vous entendrez une réponse vocale indiquant que votre minuteur a été réglé, puis une autre lorsque le minuteur sera terminé.

> 💁 Vous trouverez ce code dans le [code-spoken-response/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-spoken-response/virtual-iot-device) dossier.

😀 Votre programme de minuterie a fonctionné!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->