# Classer une image à l’aide d’un classificateur d’images basé sur IoT Edge - Wio Terminal

Dans cette partie de la leçon, vous utiliserez le classificateur d’images exécuté sur l’appareil IoT Edge.

## Utiliser le classificateur IoT Edge

L’appareil IoT peut être redirigé pour utiliser le classificateur d’images IoT Edge. L’URL du classificateur d’images est `http://<IP address or name>/image`, en remplaçant `<IP address or name>` par l’adresse IP ou le nom d’hôte de l’ordinateur exécutant IoT Edge.

### Tâche - utiliser le classificateur IoT Edge

1. Ouvrez `fruit-quality-detector` le projet d’application si ce n’est pas déjà fait.

1. Le classificateur d’images s’exécute comme une API REST utilisant HTTP, et non HTTPS. L’appel doit donc utiliser un client Wi-Fi qui fonctionne uniquement avec les appels HTTP. Cela signifie que le certificat n’est pas nécessaire. Supprimez le `CERTIFICATE` du `config.h` fichier.

1. L’URL de prédiction dans le fichier `config.h` doit être mise à jour avec la nouvelle URL. Vous pouvez également supprimer le `PREDICTION_KEY` car il n’est pas nécessaire.

    ```cpp
    const char *PREDICTION_URL = "<URL>";
    ```

    Remplacez `<URL>` par l’URL de votre classificateur.

1. Dans `main.cpp`, modifiez la directive d’inclusion du client WiFi Client Secure pour importer la version HTTP standard :

    ```cpp
    #include <WiFiClient.h>
    ```

1. Modifiez la déclaration de `WiFiClient` pour utiliser la version HTTP :

    ```cpp
    WiFiClient client;
    ```

1. Sélectionnez la ligne qui définit le certificat du client Wi-Fi. Supprimez la ligne `client.setCACert(CERTIFICATE);` de la fonction `connectWiFi` .

1. Dans la fonction `classifyImage` , supprimez la ligne `httpClient.addHeader("Prediction-Key", PREDICTION_KEY);` qui définit la clé de prédiction dans l’en-tête.

1. Téléversez et exécutez votre code. Dirigez la caméra vers des fruits et appuyez sur le bouton C. Vous verrez le résultat dans le moniteur série :

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 8200
    ripe:   56.84%
    unripe: 43.16%
    ```

> 💁 Vous trouverez ce code dans le dossier [code-classify/wio-terminal](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-classify/wio-terminal) dossier.

😀 Le programme de classification de la qualité de vos fruits a fonctionné avec succès!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->