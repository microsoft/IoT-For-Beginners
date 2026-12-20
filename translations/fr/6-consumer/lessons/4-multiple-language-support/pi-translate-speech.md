# Traduire la parole - Raspberry Pi

Dans cette partie de la leçon, vous allez écrire du code pour traduire du texte à l’aide du service Translator.

## Convertir du texte en parole à l’aide du service Translator

L’API REST du service Speech ne prend pas en charge les traductions directes. Vous pouvez plutôt utiliser le service Translator pour traduire le texte généré par le service de conversion de la parole en texte, ainsi que le texte de la réponse prononcée. Ce service possède une API REST que vous pouvez utiliser pour traduire le texte.

### Tâche - utiliser la ressource Translator pour traduire du texte

1. Votre minuteur intelligent utilisera deux langues : la langue du serveur utilisée pour entraîner LUIS (la même langue sert également à construire les messages à prononcer à l’utilisateur), et la langue parlée par l’utilisateur. Modifiez la `language` variable pour qu’elle corresponde à la langue parlée par l’utilisateur, et ajoutez une nouvelle variable appelée `server_language` pour la langue utilisée pour entraîner LUIS :

    ```python
    language = '<user language>'
    server_language = '<server language>'
    ```

    Remplacez `<user language>` par le nom de paramètres régionaux correspondant à la langue dans laquelle vous allez parler, par exemple `fr-FR` pour le français, ou `zn-HK` pour le cantonais.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/fr/bing-translate.348aa796d6efe2a9.webp)

1. Ajoutez la clé API Translator sous `speech_api_key`:

    ```python
    translator_api_key = '<key>'
    ```

    Remplacez `<key>` par la clé API de votre ressource de service Translator.

1. Au-dessus de la `say` fonction, définissez une `translate_text` fonction qui traduira le texte de la langue du serveur vers celle de l’utilisateur :

    ```python
    def translate_text(text, from_language, to_language):
    ```

    Les langues source et cible sont transmises à cette fonction : votre application doit convertir de la langue de l’utilisateur vers celle du serveur lors de la reconnaissance vocale, et de la langue du serveur vers celle de l’utilisateur lorsqu’elle fournit un retour vocal.

1. Dans cette fonction, définissez l’URL et les en-têtes de l’appel à l’API REST :

    ```python
    url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'

    headers = {
        'Ocp-Apim-Subscription-Key': translator_api_key,
        'Ocp-Apim-Subscription-Region': location,
        'Content-type': 'application/json'
    }
    ```

    L’URL de cette API ne dépend pas de la région ; celle-ci est plutôt transmise dans un en-tête. La clé API est utilisée directement : contrairement au service Speech, il n’est donc pas nécessaire d’obtenir un jeton d’accès auprès de l’API émettrice de jetons.

1. Définissez ensuite les paramètres et le corps de la requête :

    ```python
    params = {
        'from': from_language,
        'to': to_language
    }

    body = [{
        'text' : text
    }]
    ```

    Le `params` définit les paramètres à transmettre à l’appel API, en indiquant les langues source et cible. Cet appel traduira le texte de la langue `from` vers la langue `to` .

    The `body` contains the text to translate. This is an array, as multiple blocks of text can be translated in the same call.

1. Effectuez l’appel à l’API REST et récupérez la réponse :

    ```python
    response = requests.post(url, headers=headers, params=params, json=body)
    ```

    La réponse renvoyée est un tableau JSON contenant un élément avec les traductions. Cet élément possède un tableau contenant les traductions de tous les éléments transmis dans le corps de la requête.

    ```json
    [
        {
            "translations": [
                {
                    "text": "Set a 2 minute 27 second timer.",
                    "to": "en"
                }
            ]
        }
    ]
    ```

1. Renvoyez la propriété `test` de la première traduction du premier élément du tableau :

    ```python
    return response.json()[0]['translations'][0]['text']
    ```

1. Mettez à jour la boucle `while True` pour traduire le texte de l’appel à `convert_speech_to_text` de la langue de l’utilisateur vers celle du serveur :

    ```python
    if len(text) > 0:
        print('Original:', text)
        text = translate_text(text, language, server_language)
        print('Translated:', text)

        message = Message(json.dumps({ 'speech': text }))
        device_client.send_message(message)
    ```

    Ce code affiche également dans la console les versions originales et traduites du texte.

1. Mettez à jour la fonction `say` pour traduire le texte à prononcer de la langue du serveur vers celle de l’utilisateur :

    ```python
    def say(text):
        print('Original:', text)
        text = translate_text(text, server_language, language)
        print('Translated:', text)
        speech = get_speech(text)
        play_speech(speech)
    ```

    Ce code affiche également dans la console les versions originales et traduites du texte.

1. Exécutez votre code. Vérifiez que votre application de fonction est en cours d’exécution, puis demandez un minuteur dans la langue de l’utilisateur, soit en parlant vous-même cette langue, soit à l’aide d’une application de traduction.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py
    Connecting
    Connected
    Using voice fr-FR-DeniseNeural
    Original: Définir une minuterie de 2 minutes et 27 secondes.
    Translated: Set a timer of 2 minutes and 27 seconds.
    Original: 2 minute 27 second timer started.
    Translated: 2 minute 27 seconde minute a commencé.
    Original: Times up on your 2 minute 27 second timer.
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

    > 💁 Comme les façons de dire une même chose varient selon les langues, les traductions obtenues peuvent différer légèrement des exemples fournis à LUIS. Dans ce cas, ajoutez d’autres exemples à LUIS, réentraînez le modèle, puis publiez-le à nouveau.

> 💁 Vous trouverez ce code dans le dossier [de code/pi](../../../../../6-consumer/lessons/4-multiple-language-support/code/pi) .

😀 Votre programme de minuteur multilingue a fonctionné avec succès!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->