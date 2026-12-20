# Reconnaissance vocale – Raspberry Pi

Dans cette partie de la leçon, vous allez écrire du code pour convertir en texte la parole contenue dans l’audio capturé à l’aide du service vocal.

## Envoyer l’audio au service vocal

L’audio peut être envoyé au service vocal à l’aide de l’API REST. Pour utiliser le service vocal, vous devez d’abord demander un jeton d’accès, puis utiliser ce jeton pour accéder à l’API REST. Ces jetons d’accès expirent au bout de 10 minutes ; votre code doit donc les demander régulièrement afin qu’ils soient toujours à jour.

### Tâche – obtenir un jeton d’accès

1. Ouvrez le `smart-timer` projet sur votre Pi.

1. Supprimez la `play_audio` fonction. Elle n’est plus nécessaire, car vous ne voulez pas qu’un minuteur intelligent répète ce que vous avez dit.

1. Ajoutez l’importation suivante en haut du `app.py` fichier :

    ```python
    import requests
    ```

1. Ajoutez le code suivant au-dessus de la `while True` boucle pour déclarer certains paramètres du service vocal :

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'
    ```

    Remplacez `<key>` par la clé API de votre ressource de service vocal. Remplacez `<location>` par l’emplacement utilisé lors de la création de la ressource de service vocal.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

1. En dessous, ajoutez la fonction suivante pour obtenir un jeton d’accès :

    ```python
    def get_access_token():
        headers = {
            'Ocp-Apim-Subscription-Key': speech_api_key
        }
    
        token_endpoint = f'https://{location}.api.cognitive.microsoft.com/sts/v1.0/issuetoken'
        response = requests.post(token_endpoint, headers=headers)
        return str(response.text)
    ```

    Cet appel vise un point de terminaison qui émet des jetons et transmet la clé API dans un en-tête. Il renvoie un jeton d’accès qui peut être utilisé pour appeler les services vocaux.

1. En dessous, déclarez une fonction qui convertit en texte, à l’aide de l’API REST, la parole contenue dans l’audio capturé :

    ```python
    def convert_speech_to_text(buffer):
    ```

1. Dans cette fonction, configurez l’URL et les en-têtes de l’API REST :

    ```python
    url = f'https://{location}.stt.speech.microsoft.com/speech/recognition/conversation/cognitiveservices/v1'

    headers = {
        'Authorization': 'Bearer ' + get_access_token(),
        'Content-Type': f'audio/wav; codecs=audio/pcm; samplerate={rate}',
        'Accept': 'application/json;text/xml'
    }

    params = {
        'language': language
    }
    ```

    Cela construit une URL à l’aide de l’emplacement de la ressource des services vocaux. Le code renseigne ensuite les en-têtes avec le jeton d’accès provenant de la `get_access_token` fonction, ainsi qu’avec la fréquence d’échantillonnage utilisée pour capturer l’audio. Enfin, il définit des paramètres à transmettre avec l’URL et contenant la langue de l’audio.

1. En dessous, ajoutez le code suivant pour appeler l’API REST et récupérer le texte :

    ```python
    response = requests.post(url, headers=headers, params=params, data=buffer)
    response_json = response.json()

    if response_json['RecognitionStatus'] == 'Success':
        return response_json['DisplayText']
    else:
        return ''
    ```

    Cet appel vise l’URL et décode la valeur JSON reçue dans la réponse. La valeur `RecognitionStatus` de la réponse indique si l’appel a réussi à convertir la parole en texte, et si c’est `Success` le cas, le texte est renvoyé par la fonction ; sinon, une chaîne vide est renvoyée.

1. Au-dessus de la `while True:` boucle, définissez une fonction pour traiter le texte renvoyé par le service de reconnaissance vocale. Pour l’instant, cette fonction affichera simplement le texte dans la console.

    ```python
    def process_text(text):
        print(text)
    ```

1. Enfin, remplacez l’appel à `play_audio` dans la `while True` boucle par un appel à la `convert_speech_to_text` fonction, en transmettant le texte à la `process_text` fonction :

    ```python
    text = convert_speech_to_text(buffer)
    process_text(text)
    ```

1. Exécutez le code. Appuyez sur le bouton et parlez dans le microphone. Relâchez le bouton lorsque vous avez terminé : l’audio sera converti en texte et affiché dans la console.

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Hello world.
    Welcome to IoT for beginners.
    ```

    Essayez différents types de phrases, ainsi que des phrases contenant des mots qui se prononcent de la même façon, mais ont des sens différents. Par exemple, si vous parlez anglais, dites « I want to buy two bananas and an apple too » et remarquez comment le système choisit correctement « to », « two » et « too » en fonction du contexte, et non uniquement de leur prononciation.

> 💁 Vous trouverez ce code dans le dossier [code-speech-to-text/pi](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/pi) .

😀 Votre programme de reconnaissance vocale a fonctionné!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->