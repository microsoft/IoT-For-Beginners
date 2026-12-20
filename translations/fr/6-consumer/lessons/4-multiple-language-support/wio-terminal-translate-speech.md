# Traduire la parole - Wio Terminal

Dans cette partie de la leçon, vous allez écrire du code pour traduire du texte à l’aide du service de traduction.

## Convertir du texte en parole à l’aide du service de traduction

L’API REST du service de reconnaissance vocale ne prend pas en charge les traductions directes. Vous pouvez plutôt utiliser le service Translator pour traduire le texte généré par le service de conversion de la parole en texte, ainsi que le texte de la réponse parlée. Ce service dispose d’une API REST que vous pouvez utiliser pour traduire le texte, mais pour en faciliter l’utilisation, cette API sera encapsulée dans un autre déclencheur HTTP de votre application de fonctions.

### Tâche - créer une fonction sans serveur pour traduire du texte

1. Ouvrez votre `smart-timer-trigger` projet dans VS Code, puis ouvrez le terminal en vérifiant que l’environnement virtuel est activé. Si ce n’est pas le cas, fermez le terminal et créez-en un nouveau.

1. Ouvrez le fichier `local.settings.json` et ajoutez les paramètres de la clé API et de l’emplacement du service Translator :

    ```json
    "TRANSLATOR_KEY": "<key>",
    "TRANSLATOR_LOCATION": "<location>"
    ```

    Remplacez `<key>` par la clé API de la ressource de votre service Translator. Remplacez `<location>` par l’emplacement que vous avez utilisé lors de la création de la ressource de votre service Translator.

1. Ajoutez à cette application un nouveau déclencheur HTTP appelé `translate-text` à l’aide de la commande suivante dans le terminal VS Code, depuis le dossier racine du projet de l’application de fonctions :

    ```sh
    func new --name translate-text --template "HTTP trigger"
    ```

    Cette commande crée un déclencheur HTTP appelé `translate-text`.

1. Remplacez le contenu du fichier `__init__.py` dans le dossier `translate-text` par ce qui suit :

    ```python
    import logging
    import os
    import requests
    
    import azure.functions as func
    
    location = os.environ['TRANSLATOR_LOCATION']
    translator_key = os.environ['TRANSLATOR_KEY']
    
    def main(req: func.HttpRequest) -> func.HttpResponse:
        req_body = req.get_json()
        from_language = req_body['from_language']
        to_language = req_body['to_language']
        text = req_body['text']
        
        logging.info(f'Translating {text} from {from_language} to {to_language}')
    
        url = f'https://api.cognitive.microsofttranslator.com/translate?api-version=3.0'
    
        headers = {
            'Ocp-Apim-Subscription-Key': translator_key,
            'Ocp-Apim-Subscription-Region': location,
            'Content-type': 'application/json'
        }
    
        params = {
            'from': from_language,
            'to': to_language
        }
    
        body = [{
            'text' : text
        }]
        
        response = requests.post(url, headers=headers, params=params, json=body)
        return func.HttpResponse(response.json()[0]['translations'][0]['text'])
    ```

    Ce code extrait le texte et les langues de la requête HTTP. Il envoie ensuite une requête à l’API REST de Translator, en transmettant les langues comme paramètres de l’URL et le texte à traduire dans le corps de la requête. Enfin, la traduction est renvoyée.

1. Exécutez votre application de fonctions localement. Vous pouvez ensuite l’appeler à l’aide d’un outil comme curl, de la même manière que vous avez testé votre déclencheur HTTP `text-to-timer` . Veillez à transmettre le texte à traduire et les langues dans un corps JSON :

    ```json
    {
        "text": "Définir une minuterie de 30 secondes",
        "from_language": "fr-FR",
        "to_language": "en-US"
    }
    ```

    Cet exemple traduit *Définir une minuterie de 30 secondes* du français vers l’anglais américain. Le résultat sera *Set a 30-second timer*.

> 💁 Vous trouverez ce code dans le dossier [code/functions](../../../../../6-consumer/lessons/4-multiple-language-support/code/functions) .

### Tâche - utiliser la fonction Translator pour traduire du texte

1. Ouvrez le `smart-timer` projet dans VS Code s’il n’est pas déjà ouvert.

1. Votre minuterie intelligente aura deux langues définies : la langue du serveur utilisée pour entraîner LUIS (cette même langue est également utilisée pour créer les messages à prononcer à l’utilisateur), et la langue parlée par l’utilisateur. Mettez à jour la constante `LANGUAGE` dans le fichier d’en-tête `config.h` pour qu’elle corresponde à la langue parlée par l’utilisateur, puis ajoutez une nouvelle constante appelée `SERVER_LANGUAGE` pour la langue utilisée pour entraîner LUIS :

    ```cpp
    const char *LANGUAGE = "<user language>";
    const char *SERVER_LANGUAGE = "<server language>";
    ```

    Remplacez `<user language>` par le nom de paramètres régionaux de la langue que vous allez parler, par exemple `fr-FR` pour le français, ou `zn-HK` pour le cantonais.

    Replace `<server language>` with the locale name for language used to train LUIS.

    You can find a list of the supported languages and their locale names in the [Language and voice support documentation on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn#speech-to-text).

    > 💁 If you don't speak multiple languages you can use a service like [Bing Translate](https://www.bing.com/translator) or [Google Translate](https://translate.google.com) to translate from your preferred language to a language of your choice. These services can then play audio of the translated text.
    >
    > For example, if you train LUIS in English, but want to use French as the user language, you can translate sentences like "set a 2 minute and 27 second timer" from English into French using Bing Translate, then use the **Listen translation** button to speak the translation into your microphone.
    >
    > ![The listen translation button on Bing translate](../../../../../translated_images/fr/bing-translate.348aa796d6efe2a9.webp)

1. Ajoutez la clé API et l’emplacement de Translator sous `SPEECH_LOCATION`:

    ```cpp
    const char *TRANSLATOR_API_KEY = "<KEY>";
    const char *TRANSLATOR_LOCATION = "<LOCATION>";
    ```

    Remplacez `<KEY>` par la clé API de la ressource de votre service Translator. Remplacez `<LOCATION>` par l’emplacement que vous avez utilisé lors de la création de la ressource de votre service Translator.

1. Ajoutez l’URL du déclencheur Translator sous `VOICE_URL`:

    ```cpp
    const char *TRANSLATE_FUNCTION_URL = "<URL>";
    ```

    Remplacez `<URL>` par l’URL du déclencheur HTTP `translate-text` de votre application de fonctions. Cette URL sera identique à la valeur de `TEXT_TO_TIMER_FUNCTION_URL`, sauf que le nom de la fonction sera `translate-text` au lieu de `text-to-timer`.

1. Ajoutez un nouveau fichier au dossier `src` appelé `text_translator.h`.

1. Ce nouveau fichier d’en-tête `text_translator.h` contiendra une classe permettant de traduire du texte. Ajoutez ce qui suit à ce fichier pour déclarer cette classe :

    ```cpp
    #pragma once
    
    #include <Arduino.h>
    #include <ArduinoJson.h>
    #include <HTTPClient.h>
    #include <WiFiClient.h>
    
    #include "config.h"
    
    class TextTranslator
    {
    public:   
    private:
        WiFiClient _client;
    };
    
    TextTranslator textTranslator;
    ```

    Cela déclare la classe `TextTranslator` ainsi qu’une instance de cette classe. La classe possède un seul champ pour le client Wi-Fi.

1. Dans la section `public` de cette classe, ajoutez une méthode pour traduire du texte :

    ```cpp
    String translateText(String text, String from_language, String to_language)
    {
    }
    ```

    Cette méthode prend la langue source et la langue cible. Lors du traitement de la parole, celle-ci est traduite de la langue de l’utilisateur vers la langue du serveur LUIS ; pour les réponses, le texte est traduit de la langue du serveur LUIS vers celle de l’utilisateur.

1. Dans cette méthode, ajoutez du code pour construire un corps JSON contenant le texte à traduire et les langues :

    ```cpp
    DynamicJsonDocument doc(1024);
    doc["text"] = text;
    doc["from_language"] = from_language;
    doc["to_language"] = to_language;

    String body;
    serializeJson(doc, body);

    Serial.print("Translating ");
    Serial.print(text);
    Serial.print(" from ");
    Serial.print(from_language);
    Serial.print(" to ");
    Serial.print(to_language);
    ```

1. Ajoutez ensuite le code suivant pour envoyer le corps à l’application de fonctions sans serveur :

    ```cpp
    HTTPClient httpClient;
    httpClient.begin(_client, TRANSLATE_FUNCTION_URL);

    int httpResponseCode = httpClient.POST(body);
    ```

1. Ajoutez ensuite du code pour obtenir la réponse :

    ```cpp
    String translated_text = "";

    if (httpResponseCode == 200)
    {
        translated_text = httpClient.getString();
        Serial.print("Translated: ");
        Serial.println(translated_text);
    }
    else
    {
        Serial.print("Failed to translate text - error ");
        Serial.println(httpResponseCode);
    }
    ```

1. Enfin, ajoutez du code pour fermer la connexion et renvoyer le texte traduit :

    ```cpp
    httpClient.end();

    return translated_text;
    ```

### Tâche - traduire la parole reconnue et les réponses

1. Ouvrez le fichier `main.cpp` .

1. Ajoutez en haut du fichier une directive include pour le fichier d’en-tête de la classe `TextTranslator` :

    ```cpp
    #include "text_translator.h"
    ```

1. Le texte prononcé lorsqu’une minuterie est réglée ou expire doit être traduit. Pour ce faire, ajoutez ce qui suit comme première ligne de la fonction `say` :

    ```cpp
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Cela traduira le texte dans la langue de l’utilisateur.

1. Dans la fonction `processAudio` , le texte est extrait de l’audio capturé à l’aide de l’appel `String text = speechToText.convertSpeechToText();` . Traduisez le texte après cet appel :

    ```cpp
    String text = speechToText.convertSpeechToText();
    text = textTranslator.translateText(text, LANGUAGE, SERVER_LANGUAGE);
    ```

    Cela traduira le texte de la langue de l’utilisateur vers celle utilisée sur le serveur.

1. Compilez ce code, chargez-le sur votre Wio Terminal et testez-le à l’aide du moniteur série. Lorsque vous voyez `Ready` dans le moniteur série, appuyez sur le bouton C (celui situé à gauche, le plus proche de l’interrupteur d’alimentation), puis parlez. Vérifiez que votre application de fonctions est en cours d’exécution et demandez une minuterie dans la langue de l’utilisateur, soit en parlant vous-même cette langue, soit en utilisant une application de traduction.

    ```output
    Connecting to WiFi..
    Connected!
    Got access token.
    Ready.
    Starting recording...
    Finished recording
    Sending speech...
    Speech sent!
    {"RecognitionStatus":"Success","DisplayText":"Définir une minuterie de 2 minutes 27 secondes.","Offset":9600000,"Duration":40400000}
    Translating Définir une minuterie de 2 minutes 27 secondes. from fr-FR to en-US
    Translated: Set a timer of 2 minutes 27 seconds.
    Set a timer of 2 minutes 27 seconds.
    {"seconds": 147}
    Translating 2 minute 27 second timer started. from en-US to fr-FR
    Translated: 2 minute 27 seconde minute a commencé.
    2 minute 27 seconde minute a commencé.
    Translating Times up on your 2 minute 27 second timer. from en-US to fr-FR
    Translated: Chronométrant votre minuterie de 2 minutes 27 secondes.
    Chronométrant votre minuterie de 2 minutes 27 secondes.
    ```

> 💁 Vous trouverez ce code dans le dossier [code/wio-terminal](../../../../../6-consumer/lessons/4-multiple-language-support/code/wio-terminal) .

😀 Votre programme de minuterie multilingue a fonctionné!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->