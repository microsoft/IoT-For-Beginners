# Réagir aux résultats de classification

## Instructions

Votre appareil a classifié des images et dispose des valeurs des prédictions. Il peut utiliser ces informations pour effectuer une action : les envoyer à IoT Hub afin que d’autres systèmes les traitent, ou commander un actionneur, par exemple une LED qui s’allume lorsque le fruit n’est pas mûr.

Ajoutez du code à votre appareil pour qu’il réagisse comme vous le souhaitez : envoyez des données à IoT Hub, commandez un actionneur, ou combinez les deux en envoyant des données à IoT Hub avec du code sans serveur qui détermine si le fruit est mûr et renvoie une commande pour contrôler un actionneur.

## Barème

| Critères | Excellent | Satisfaisant | À améliorer |
| -------- | --------- | -------- | ----------------- |
| Réagir aux prédictions | A réussi à mettre en œuvre une réaction aux prédictions qui fonctionne de manière cohérente pour des prédictions de même valeur. | A réussi à mettre en œuvre une réaction qui ne dépend pas des prédictions, par exemple en envoyant simplement des données brutes à IoT Hub. | N’a pas réussi à programmer l’appareil pour qu’il réagisse aux prédictions. |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->