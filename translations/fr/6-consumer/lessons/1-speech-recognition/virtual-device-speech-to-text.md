# Reconnaissance vocale — appareil IoT virtuel

Dans cette partie de la leçon, vous allez écrire du code pour convertir en texte la parole captée par votre microphone à l’aide du service vocal.

## Convertir la parole en texte

Sous Windows, Linux et macOS, le SDK Python des services vocaux peut écouter votre microphone et convertir en texte toute parole détectée. Il écoute en continu, détecte les niveaux audio et envoie la parole à convertir en texte lorsque le niveau audio baisse, par exemple à la fin d’un bloc de parole.

### Tâche — convertir la parole en texte

1. Créez une nouvelle application Python sur votre ordinateur dans un dossier appelé `smart-timer` avec un seul fichier appelé `app.py` et un environnement virtuel Python.

1. Installez le package Pip des services vocaux. Veillez à effectuer l’installation depuis un terminal où l’environnement virtuel est activé.

    ```sh
    pip install azure-cognitiveservices-speech
    ```

    > ⚠️ Si vous obtenez l’erreur suivante :
    >
    > ```output
    > ERROR: Could not find a version that satisfies the requirement azure-cognitiveservices-speech (from versions: none)
    > ERROR: No matching distribution found for azure-cognitiveservices-speech
    > ```
    >
    > Vous devrez mettre Pip à jour. Exécutez la commande suivante, puis essayez à nouveau d’installer le package
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. Ajoutez les imports suivants au fichier `app.py` :

    ```python
    import requests
    import time
    from azure.cognitiveservices.speech import SpeechConfig, SpeechRecognizer
    ```

    Cela importe certaines classes utilisées pour reconnaître la parole.

1. Ajoutez le code suivant pour déclarer la configuration :

    ```python
    speech_api_key = '<key>'
    location = '<location>'
    language = '<language>'

    recognizer_config = SpeechConfig(subscription=speech_api_key,
                                     region=location,
                                     speech_recognition_language=language)
    ```

    Remplacez `<key>` par la clé API de votre service vocal. Remplacez `<location>` par l’emplacement que vous avez utilisé lors de la création de la ressource du service vocal.

    Replace `<language>` with the locale name for language you will be speaking in, for example `en-GB` for English, or `zn-HK` for Cantonese. You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    This configuration is then used to create a `SpeechConfig` object that will be used to configure the speech services.

1. Ajoutez le code suivant pour créer un reconnaisseur vocal :

    ```python
    recognizer = SpeechRecognizer(speech_config=recognizer_config)
    ```

1. Le reconnaisseur vocal s’exécute sur un thread d’arrière-plan, où il écoute l’audio et convertit toute parole qu’il contient en texte. Vous pouvez récupérer le texte à l’aide d’une fonction de rappel, que vous définissez et transmettez au reconnaisseur. Chaque fois qu’une parole est détectée, la fonction de rappel est appelée. Ajoutez le code suivant pour définir une fonction de rappel et la transmettre au reconnaisseur, ainsi que pour définir une fonction qui traite le texte et l’écrit dans la console :

    ```python
    def process_text(text):
        print(text)

    def recognized(args):
        process_text(args.result.text)
    
    recognizer.recognized.connect(recognized)
    ```

1. Le reconnaisseur ne commence à écouter que lorsque vous le démarrez explicitement. Ajoutez le code suivant pour lancer la reconnaissance. Comme elle s’exécute en arrière-plan, votre application doit également contenir une boucle infinie qui attend pour rester en cours d’exécution.

    ```python
    recognizer.start_continuous_recognition()

    while True:
        time.sleep(1)
    ```

1. Exécutez cette application. Parlez dans votre microphone : l’audio converti en texte s’affichera dans la console.

    ```output
    (.venv) ➜  smart-timer python3 app.py
    Hello world.
    Welcome to IoT for beginners.
    ```

    Essayez différents types de phrases, notamment des phrases contenant des mots qui se prononcent de la même façon, mais ont des sens différents. Par exemple, si vous parlez anglais, dites « I want to buy two bananas and an apple too » et remarquez que le système choisit le bon mot parmi to, two et too en fonction du contexte, et pas seulement de sa prononciation.

> 💁 Vous trouverez ce code dans le dossier [code-speech-to-text/virtual-iot-device](../../../../../6-consumer/lessons/1-speech-recognition/code-speech-to-text/virtual-iot-device) .

😀 Votre programme de reconnaissance vocale a fonctionné avec succès!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->