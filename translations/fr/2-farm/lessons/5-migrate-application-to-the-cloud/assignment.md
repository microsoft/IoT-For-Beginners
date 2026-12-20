# Ajouter un contrôle manuel du relais

## Instructions

Le code sans serveur peut être déclenché de nombreuses façons, notamment par des requêtes HTTP. Vous pouvez utiliser des déclencheurs HTTP pour ajouter une commande manuelle à votre contrôle du relais et permettre à quelqu’un de l’allumer ou de l’éteindre à partir d’une requête Web.

Pour cet exercice, vous devez ajouter deux déclencheurs HTTP à votre application Functions afin d’allumer et d’éteindre le relais, en réutilisant ce que vous avez appris dans cette leçon pour envoyer des commandes à l’appareil.

Quelques conseils :

* Vous pouvez ajouter un déclencheur HTTP à votre application Functions existante à l’aide de la commande suivante :

    ```sh
    func new --name <trigger name> --template "HTTP trigger"
    ```

    Remplacez `<trigger name>` par le nom de votre déclencheur HTTP. Utilisez quelque chose comme `relay_on` et `relay_off`

* Les déclencheurs HTTP peuvent être soumis à un contrôle d’accès. Par défaut, ils nécessitent qu’une clé d’API propre à la fonction soit transmise avec l’URL pour s’exécuter. Pour cet exercice, vous pouvez supprimer cette restriction afin que tout le monde puisse exécuter la fonction. Pour ce faire, mettez à jour le `authLevel` paramètre `function.json` fichier pour les déclencheurs HTTP comme suit :

    ```json
    "authLevel": "anonymous"
    ```

    > 💁 Vous pouvez en savoir plus sur ce contrôle d’accès dans la [documentation sur les clés d’accès aux fonctions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn#authorization-keys).

* Par défaut, les déclencheurs HTTP prennent en charge les requêtes GET et POST. Vous pouvez donc les appeler à l’aide de votre navigateur Web : les navigateurs Web envoient des requêtes GET.

    Lorsque vous exécutez votre application Functions localement, vous verrez l’URL du déclencheur :

    ```output
    Functions:

        relay_off: [GET,POST] http://localhost:7071/api/relay_off

        relay_on: [GET,POST] http://localhost:7071/api/relay_on

        iot-hub-trigger: eventHubTrigger
    ```

    Collez l’URL dans votre navigateur et appuyez sur `return`, ou `Ctrl+click` (`Cmd+click` sur macOS) sur le lien dans la fenêtre du terminal de VS Code pour l’ouvrir dans votre navigateur par défaut. Cela exécutera le déclencheur.

    > 💁 Notice that the URL has `/api` in it - HTTP triggers are by default in the `api` subdomain.

* Lorsque vous déployez l’application Functions, l’URL du déclencheur HTTP sera :

    `https://<functions app name>.azurewebsites.net/api/<trigger name>`

    Où `<functions app name>` est le nom de votre application Functions, et `<trigger name>` est le nom de votre déclencheur.

## Barème

| Critères | Excellent | Suffisant | À améliorer |
| -------- | --------- | -------- | ----------------- |
| Créer des déclencheurs HTTP | A créé 2 déclencheurs pour allumer et éteindre le relais, avec des noms appropriés | A créé un déclencheur avec un nom approprié | N’a pas réussi à créer de déclencheur |
| Contrôler le relais à partir des déclencheurs HTTP | A réussi à connecter les deux déclencheurs à IoT Hub et à contrôler correctement le relais | A réussi à connecter un déclencheur à IoT Hub et à contrôler correctement le relais | N’a pas réussi à connecter les déclencheurs à IoT Hub |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->