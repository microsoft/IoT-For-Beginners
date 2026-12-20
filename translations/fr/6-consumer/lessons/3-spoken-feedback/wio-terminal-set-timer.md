# Définir un minuteur - Wio Terminal

Dans cette partie de la leçon, vous allez appeler votre code sans serveur pour comprendre la parole et régler un minuteur sur votre Wio Terminal en fonction des résultats.

## Définir un minuteur

Le texte obtenu lors de l’appel de conversion de la parole en texte doit être envoyé à votre code sans serveur pour être traité par LUIS, qui renverra le nombre de secondes du minuteur. Ce nombre de secondes peut servir à régler un minuteur.

Les microcontrôleurs ne prennent pas en charge nativement plusieurs threads dans Arduino. Il n’existe donc pas de classes de minuteur standard comme celles que l’on trouve en programmant en Python ou dans d’autres langages de plus haut niveau. Vous pouvez plutôt utiliser des bibliothèques de minuteur qui fonctionnent en mesurant le temps écoulé dans la `loop` fonction et en appelant des fonctions lorsque le temps est écoulé.

### Tâche - envoyer le texte à la fonction sans serveur

1. Ouvrez le `smart-timer` projet dans VS Code s’il n’est pas déjà ouvert.

1. Ouvrez le `config.h` fichier d’en-tête et ajoutez l’URL de votre application de fonctions :

    ```cpp
    const char *TEXT_TO_TIMER_FUNCTION_URL = "<URL>";
    ```

    Remplacez `<URL>` par l’URL de votre application de fonctions obtenue à l’étape précédente de la leçon précédente, en indiquant l’adresse IP de votre machine locale sur laquelle l’application de fonctions est en cours d’exécution.

1. Créez un nouveau fichier dans le dossier `src` nommé `language_understanding.h`. Il servira à définir une classe qui enverra la parole reconnue à votre application de fonctions afin de la convertir en secondes à l’aide de LUIS.

1. Ajoutez ce qui suit en haut de ce fichier :

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    ```

    Cela inclut les fichiers d’en-tête nécessaires.

1. Définissez une classe appelée `LanguageUnderstanding`et déclarez une instance de cette classe :

    ```cpp
    class LanguageUnderstanding
    {
    public:
    private:
    };

    LanguageUnderstanding languageUnderstanding;
    ```

1. Pour appeler votre application de fonctions, vous devez déclarer un client WiFi. Ajoutez ce qui suit à la `private` section de la classe :

    ```cpp
    WiFiClient _client;
    ```

1. Dans la `public` section, déclarez une méthode appelée `GetTimerDuration` pour appeler l’application de fonctions :

    ```cpp
    int GetTimerDuration(String text)
    {
    }
    ```

1. Dans la `GetTimerDuration` méthode, ajoutez le code suivant pour créer le JSON à envoyer à l’application de fonctions :

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;

    String body;
    serializeJson(doc, body);
    ```

    Cela convertit le texte transmis à la `GetTimerDuration` méthode en JSON suivant :

    ```json
    {
        "text" : "<text>"
    }
    ```

    où `<text>` correspond au texte transmis à la fonction.

1. Ajoutez ensuite le code suivant pour appeler l’application de fonctions :

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TEXT_TO_TIMER_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

    Cela envoie une requête POST à l’application de fonctions, en transmettant le corps JSON et en récupérant le code de réponse.

1. Ajoutez le code suivant ci-dessous :

    ```cpp
    int seconds = 0;
    if (httpResponseCode == 200)
    {
        String result = httpClient.getString();
        Serial.println(result);

        DynamicJsonDocument doc(1024);
        deserializeJson(doc, result.c_str());

        JsonObject obj = doc.as<JsonObject>();
        seconds = obj["seconds"].as<int>();
    }
    else
    {
        Serial.print("Failed to understand text - error ");
        Serial.println(httpResponseCode);
    }
    ```

    Ce code vérifie le code de réponse. S’il est égal à 200 (succès), le nombre de secondes du minuteur est récupéré dans le corps de la réponse. Sinon, une erreur est envoyée au moniteur série et le nombre de secondes est défini sur 0.

1. Ajoutez le code suivant à la fin de cette méthode pour fermer la connexion HTTP et renvoyer le nombre de secondes :

    ```cpp
    httpClient.end();

    return seconds;
    ```

1. Dans le fichier `main.cpp` incluez ce nouvel en-tête :

    ```cpp
    #include "speech_to_text.h"
    ```

1. À la fin de la fonction `processAudio` appelez la méthode `GetTimerDuration` pour obtenir la durée du minuteur :

    ```cpp
    int total_seconds = languageUnderstanding.GetTimerDuration(text);
    ```

    Cela convertit le texte obtenu lors de l’appel à la classe `SpeechToText` en nombre de secondes pour le minuteur.

### Tâche - définir un minuteur

Le nombre de secondes peut servir à définir un minuteur.

1. Ajoutez la dépendance de bibliothèque suivante au fichier `platformio.ini` pour ajouter une bibliothèque permettant de définir un minuteur :

    ```ini
    contrem/arduino-timer @ 2.3.0
    ```

1. Ajoutez une directive d’inclusion pour cette bibliothèque au fichier `main.cpp` :

    ```cpp
    #include <arduino-timer.h>
    ```

1. Au-dessus de la fonction `processAudio` ajoutez le code suivant :

    ```cpp
    auto timer = timer_create_default();
    ```

    Ce code déclare un minuteur appelé `timer`.

1. Ajoutez ensuite le code suivant :

    ```cpp
    void say(String text)
    {
        Serial.print("Saying ");
        Serial.println(text);
    }
    ```

    Cette fonction `say` convertira éventuellement le texte en parole, mais pour l’instant elle affichera simplement le texte reçu sur le moniteur série.

1. Sous la fonction `say` ajoutez le code suivant :

    ```cpp
    bool timerExpired(void *announcement)
    {
        say((char *)announcement);
        return false;
    }
    ```

    Il s’agit d’une fonction de rappel qui sera appelée à l’expiration d’un minuteur. Elle reçoit un message à prononcer à l’expiration du minuteur. Les minuteurs peuvent se répéter, et la valeur de retour de cette fonction de rappel permet de contrôler cela : elle renvoie `false`, pour indiquer au minuteur qu’il ne doit pas s’exécuter à nouveau.

1. Ajoutez le code suivant à la fin de la fonction `processAudio` :

    ```cpp
    if (total_seconds == 0)
    {
        return;
    }

    int minutes = total_seconds / 60;
    int seconds = total_seconds % 60;
    ```

    Ce code vérifie le nombre total de secondes et, s’il est égal à 0, quitte la fonction sans définir de minuteur. Il convertit ensuite le nombre total de secondes en minutes et en secondes.

1. Ajoutez sous ce code ce qui suit pour créer un message indiquant le démarrage du minuteur :

    ```cpp
    String begin_message;
    if (minutes > 0)
    {
        begin_message += minutes;
        begin_message += " minute ";
    }
    if (seconds > 0)
    {
        begin_message += seconds;
        begin_message += " second ";
    }

    begin_message += "timer started.";
    ```

1. Ajoutez ensuite un code similaire pour créer un message indiquant l’expiration du minuteur :

    ```cpp
    String end_message("Times up on your ");
    if (minutes > 0)
    {
        end_message += minutes;
        end_message += " minute ";
    }
    if (seconds > 0)
    {
        end_message += seconds;
        end_message += " second ";
    }

    end_message += "timer.";
    ```

1. Après cela, prononcez le message de démarrage du minuteur :

    ```cpp
    say(begin_message);
    ```

1. À la fin de cette fonction, démarrez le minuteur :

    ```cpp
    timer.in(total_seconds * 1000, timerExpired, (void *)(end_message.c_str()));
    ```

    Cela déclenche le minuteur. Le minuteur est réglé en millisecondes, donc le nombre total de secondes est multiplié par 1 000 pour le convertir en millisecondes. La fonction `timerExpired` est transmise comme fonction de rappel, et la valeur `end_message` est transmise comme argument à fournir à la fonction de rappel. Cette fonction de rappel ne prend qu’un `void *` argument, la chaîne est donc convertie en conséquence.

1. Enfin, le minuteur doit *avancer*, et cela se fait dans la fonction `loop` Ajoutez le code suivant à la fin de la fonction `loop` :

    ```cpp
    timer.tick();
    ```

1. Compilez ce code, téléversez-le sur votre Wio Terminal et testez-le à l’aide du moniteur série. Lorsque vous voyez `Ready` dans le moniteur série, appuyez sur le bouton C (celui situé à gauche, le plus proche de l’interrupteur d’alimentation), puis parlez. Quatre secondes d’audio seront capturées, converties en texte, puis envoyées à votre application de fonctions, et un minuteur sera défini. Assurez-vous que votre application de fonctions est exécutée localement.

    Vous verrez quand le minuteur démarre et quand il s’arrête.

    ```output
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Set a 2 minute and 27 second timer.","Offset":4700000,"Duration":35300000}
    Set a 2 minute and 27 second timer.
    {"seconds": 147}
    2 minute 27 second timer started.
    Times up on your 2 minute 27 second timer.
    ```

> 💁 Vous trouverez ce code dans le dossier [code-timer/wio-terminal](../../../../../6-consumer/lessons/3-spoken-feedback/code-timer/wio-terminal) .

😀 Votre programme de minuteur fonctionne avec succès!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->