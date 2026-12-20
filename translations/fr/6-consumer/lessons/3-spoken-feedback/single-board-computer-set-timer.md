# Définir un minuteur - Matériel IoT virtuel et Raspberry Pi

Dans cette partie de la leçon, vous appellerez votre code sans serveur pour interpréter la parole et définir un minuteur sur votre appareil IoT virtuel ou votre Raspberry Pi en fonction des résultats.

## Définir un minuteur

Le texte renvoyé par l’appel de conversion de la parole en texte doit être envoyé à votre code sans serveur pour être traité par LUIS, qui renverra le nombre de secondes du minuteur. Ce nombre de secondes peut être utilisé pour définir un minuteur.

Les minuteurs peuvent être définis à l’aide de la classe Python `threading.Timer` . Cette classe prend une durée de délai et une fonction, puis exécute la fonction une fois le délai écoulé.

### Tâche - envoyer le texte à la fonction sans serveur

1. Ouvrez le `smart-timer` projet dans VS Code et vérifiez que l’environnement virtuel est chargé dans le terminal si vous utilisez un appareil IoT virtuel.

1. Au-dessus de la `process_text` fonction, déclarez une fonction appelée `get_timer_time` pour appeler le point de terminaison REST que vous avez créé :

    ```python
    def get_timer_time(text):
    ```

1. Ajoutez le code suivant à cette fonction pour définir l’URL à appeler :

    ```python
    url = '<URL>'
    ```

    Remplacez `<URL>` par l’URL de votre point de terminaison REST que vous avez créé lors de la leçon précédente, sur votre ordinateur ou dans le cloud.

1. Ajoutez le code suivant pour définir le texte comme propriété transmise au point de terminaison au format JSON :

    ```python
    body = {
        'text': text
    }
    
    response = requests.post(url, json=body)
    ```

1. En dessous, récupérez le `seconds` de la charge utile de la réponse, en renvoyant 0 si l’appel a échoué :

    ```python
    if response.status_code != 200:
        return 0
    
    payload = response.json()
    return payload['seconds']
    ```

    Les appels HTTP réussis renvoient un code d’état de la série 200, et votre code sans serveur renvoie 200 si le texte a été traité et reconnu comme l’intention de définir un minuteur.

### Tâche - définir un minuteur dans un thread d’arrière-plan

1. Ajoutez l’instruction d’importation suivante en haut du fichier pour importer la bibliothèque Python threading :

    ```python
    import threading
    ```

1. Au-dessus de la `process_text` fonction, ajoutez une fonction pour prononcer une réponse. Pour l’instant, elle écrira simplement dans la console, mais plus tard dans cette leçon, elle prononcera le texte.

    ```python
    def say(text):
        print(text)
    ```

1. Ajoutez en dessous une fonction qui sera appelée par un minuteur pour annoncer que le minuteur est terminé :

    ```python
    def announce_timer(minutes, seconds):
        announcement = 'Times up on your '
        if minutes > 0:
            announcement += f'{minutes} minute '
        if seconds > 0:
            announcement += f'{seconds} second '
        announcement += 'timer.'
        say(announcement)
    ```

    Cette fonction prend le nombre de minutes et de secondes du minuteur et construit une phrase annonçant que le minuteur est terminé. Elle vérifie le nombre de minutes et de secondes, et n’inclut chaque unité de temps que si elle a une valeur. Par exemple, si le nombre de minutes est égal à 0, le message ne mentionne que les secondes. Cette phrase est ensuite envoyée à la `say` fonction.

1. En dessous, ajoutez la fonction `create_timer` suivante pour créer un minuteur :

    ```python
    def create_timer(total_seconds):
        minutes, seconds = divmod(total_seconds, 60)
        threading.Timer(total_seconds, announce_timer, args=[minutes, seconds]).start()
    ```

    Cette fonction prend le nombre total de secondes du minuteur qui sera transmis dans la commande et le convertit en minutes et en secondes. Elle crée ensuite et démarre un objet minuteur à l’aide du nombre total de secondes, en transmettant la fonction `announce_timer` et une liste contenant les minutes et les secondes. Lorsque le délai du minuteur est écoulé, il appelle la fonction `announce_timer` et transmet le contenu de cette liste en tant que paramètres : le premier élément de la liste est donc transmis comme `minutes` paramètre, et le deuxième comme `seconds` paramètre.

1. À la fin de la `create_timer` fonction, ajoutez du code pour créer un message à prononcer à l’utilisateur afin d’annoncer que le minuteur démarre :

    ```python
    announcement = ''
    if minutes > 0:
        announcement += f'{minutes} minute '
    if seconds > 0:
        announcement += f'{seconds} second '    
    announcement += 'timer started.'
    say(announcement)
    ```

    Là encore, seule l’unité de temps qui a une valeur est incluse. Cette phrase est ensuite envoyée à la `say` fonction.

1. Ajoutez le code suivant à la fin de la `process_text` fonction pour récupérer le délai du minuteur à partir du texte, puis créer le minuteur :

    ```python
    seconds = get_timer_time(text)
    if seconds > 0:
        create_timer(seconds)
    ```

    Le minuteur est créé uniquement si le nombre de secondes est supérieur à 0.

1. Exécutez l’application et vérifiez que l’application de fonction est également en cours d’exécution. Définissez quelques minuteurs : la sortie affichera leur création, puis leur expiration :

    ```output
    pi@raspberrypi:~/smart-timer $ python3 app.py 
    Set a two minute 27 second timer.
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Vous trouverez ce code dans le dossier [code-timer/pi](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/pi) ou dans le dossier [code-timer/virtual-iot-device](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/virtual-iot-device) .

😀 Votre programme de minuteur a fonctionné!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->