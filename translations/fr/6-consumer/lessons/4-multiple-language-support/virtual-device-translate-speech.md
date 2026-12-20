# Traduire la parole - Appareil IoT virtuel

Dans cette partie de la leçon, vous allez écrire du code pour traduire la parole lors de sa conversion en texte à l’aide du service Speech, puis traduire le texte à l’aide du service Translator avant de générer une réponse parlée.

## Utiliser le service Speech pour traduire la parole

Le service Speech peut traiter la parole et non seulement la convertir en texte dans la même langue, mais aussi traduire le résultat dans d’autres langues.

### Tâche - utiliser le service Speech pour traduire la parole

1. Ouvrez le `smart-timer` projet dans VS Code et vérifiez que l’environnement virtuel est chargé dans le terminal.

1. Ajoutez les instructions d’importation suivantes sous les importations existantes :

    ```python
    from azure.cognitiveservices import speech
    from azure.cognitiveservices.speech.translation import SpeechTranslationConfig, TranslationRecognizer
    import requests
    ```

    Cela importe les classes utilisées pour traduire la parole, ainsi qu’une `requests` bibliothèque qui sera utilisée plus tard dans cette leçon pour appeler le service Translator.

1. Votre minuteur intelligent utilisera 2 langues : la langue du serveur qui a été utilisée pour entraîner LUIS (cette même langue est également utilisée pour créer les messages à prononcer à l’utilisateur), et la langue parlée par l’utilisateur. Mettez à jour la `language` variable pour qu’elle corresponde à la langue que l’utilisateur parlera, puis ajoutez une nouvelle variable appelée `server_language` pour la langue utilisée pour entraîner LUIS :

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Remplacez `<user language>` par le nom de paramètres régionaux correspondant à la langue que vous allez parler, par exemple `fr-FR` pour le français ou `zn-HK` pour le cantonais.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text. Be aware that the speech recognizer will ignore some audio output from your device, so you may need to use an additional device to play the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/fr/bing-translate.348aa796d6efe2a9.webp)

1. Remplacez les déclarations `recognizer_config` et `recognizer` par ce qui suit :

    ```python
    translation_config = SpeechTranslationConfig(subscription=speech_api_key,
                                                 region=location,
                                                 speech_recognition_language=language,
                                                 target_languages=(language, server_language))
    
    recognizer = TranslationRecognizer(translation_config=translation_config)
    ```

    Cela crée une configuration de traduction qui reconnaît la parole dans la langue de l’utilisateur et crée des traductions dans les langues de l’utilisateur et du serveur. Cette configuration sert ensuite à créer un outil de reconnaissance avec traduction : un outil de reconnaissance vocale capable de traduire le résultat de la reconnaissance vocale en plusieurs langues.

    > 💁 The original language needs to be specified in the `target_languages`, otherwise you won't get any translations.

1. Mettez à jour la `recognized` fonction en remplaçant tout son contenu par ce qui suit :

    ```python
    if args.result.reason == speech.ResultReason.TranslatedSpeech:
        language_match = next(l for l in args.result.translations if server_language.lower().startswith(l.lower()))
        text = args.result.translations[language_match]
        if (len(text) > 0):
            print(f'Translated text: {text}')
    
            message = Message(json.dumps({ 'speech': text }))
            device_client.send_message(message)
    ```

    Ce code vérifie si l’événement de reconnaissance a été déclenché parce que la parole a été traduite (cet événement peut se produire à d’autres moments, par exemple lorsque la parole est reconnue, mais pas traduite). Si la parole a été traduite, le code recherche la traduction dans le `args.result.translations` dictionnaire qui correspond à la langue du serveur.

    The `args.result.translations` dictionary is keyed off the language part of the locale setting, not the whole setting. For example, if you request a translation into `fr-FR` for French, the dictionary will contain an entry for `fr`, not `fr-FR`.

    The translated text is then sent to the IoT Hub.

1. Exécutez ce code pour tester les traductions. Vérifiez que votre application de fonction est en cours d’exécution, puis demandez un minuteur dans la langue de l’utilisateur, soit en parlant vous-même cette langue, soit en utilisant une application de traduction.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    ```

## Traduire du texte à l’aide du service Translator

Le service Speech ne prend pas en charge la traduction de texte en parole. Vous pouvez plutôt utiliser le service Translator pour traduire le texte. Ce service dispose d’une API REST que vous pouvez utiliser pour traduire le texte.

### Tâche - utiliser la ressource Translator pour traduire du texte

1. Ajoutez la clé API de Translator sous `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Remplacez `<key>` par la clé API de votre ressource du service Translator.

1. Au-dessus de la `say` fonction, définissez une `translate_text` fonction qui traduira le texte de la langue du serveur vers celle de l’utilisateur :

    ```python
    def translate_text(text):
    ```

1. Dans cette fonction, définissez l’URL et les en-têtes de l’appel à l’API REST :

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    L’URL de cette API ne dépend pas de l’emplacement ; celui-ci est transmis dans un en-tête. La clé API est utilisée directement. Contrairement au service Speech, il n’est donc pas nécessaire d’obtenir un jeton d’accès auprès de l’API d’émission de jetons.

1. Définissez ensuite les paramètres et le corps de la requête :

    ```python
    params = {
        'from': server_language,
        'to': language
    }

    body = [{
        'text' : text
    }]
    ```

    Les `params` définissent les paramètres à transmettre à l’appel API, en indiquant les langues source et cible. Cet appel traduira le texte de la langue `from` vers la langue `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Effectuez l’appel à l’API REST et récupérez la réponse :

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    La réponse reçue est un tableau JSON contenant un élément, qui regroupe les traductions. Cet élément contient un tableau avec les traductions de tous les éléments transmis dans le corps de la requête.

    ```json
    [
        {
            "translations": [
                {
                    "text": "Chronométrant votre minuterie de 2 minutes 27 secondes.",
                    "to": "fr"
                }
            ]
        }
    ]
    ```

1. Renvoyez la `test` propriété de la première traduction du premier élément du tableau :

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Mettez à jour la `say` fonction afin de traduire le texte à prononcer avant la génération du SSML :

    ```python
    print('Original:', text)
    text = translate_text(text)
    print('Translated:', text)
    ```

    Ce code affiche également dans la console les versions originale et traduite du texte.

1. Exécutez votre code. Vérifiez que votre application de fonction est en cours d’exécution, puis demandez un minuteur dans la langue de l’utilisateur, soit en parlant vous-même cette langue, soit en utilisant une application de traduction.

    ```output
    (.venv) ➜  smart-timer python app.py
    Connecting
    Connected
    Translated text: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 Comme les façons de dire une même chose varient d’une langue à l’autre, les traductions obtenues peuvent légèrement différer des exemples fournis à LUIS. Si c’est le cas, ajoutez d’autres exemples à LUIS, réentraînez le modèle, puis publiez-le à nouveau.

> 💁 Vous trouverez ce code dans le dossier [code/virtual-iot-device](../../../../../6-consumer/lessons/4-multiple-language-support/code/virtual-iot-device) .

😀 Votre programme de minuteur multilingue a fonctionné!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->