# Créer un détecteur de qualité des fruits

## Instructions

Créer le détecteur de qualité des fruits!

Mettez en pratique tout ce que vous avez appris jusqu’à présent et créez le prototype du détecteur de qualité des fruits. Déclenchez la classification d’images en fonction de la proximité à l’aide d’un modèle d’IA exécuté en périphérie, stockez les résultats de la classification et contrôlez une LED en fonction du degré de maturité du fruit.

Vous devriez pouvoir assembler tout cela en utilisant le code que vous avez écrit dans les leçons précédentes.

## Barème

| Critères | Excellent | Satisfaisant | À améliorer |
| -------- | --------- | -------- | ----------------- |
| Configurer tous les services | A réussi à configurer un IoT Hub, une application Azure Functions et Azure Storage | A réussi à configurer l’IoT Hub, mais ni l’application Azure Functions ni Azure Storage | N’a réussi à configurer aucun service IoT sur Internet |
| Surveiller la proximité et envoyer les données à l’IoT Hub si un objet est plus proche qu’une distance prédéfinie, puis déclencher la caméra à l’aide d’une commande | A réussi à mesurer la distance et à envoyer un message à un IoT Hub lorsqu’un objet est suffisamment proche, et à envoyer une commande pour déclencher la caméra | A réussi à mesurer la proximité et à envoyer les données à l’IoT Hub, mais n’a pas réussi à envoyer une commande à la caméra | N’a pas réussi à mesurer la distance et à envoyer un message à l’IoT Hub, ni à déclencher une commande  |
| Capturer une image, la classifier et envoyer les résultats à l’IoT Hub | A réussi à capturer une image, à la classifier à l’aide d’un appareil en périphérie et à envoyer les résultats à l’IoT Hub | A réussi à classifier l’image, mais pas à l’aide d’un appareil en périphérie, ou n’a pas réussi à envoyer les résultats à l’IoT Hub | N’a pas réussi à classifier une image |
| Allumer ou éteindre la LED en fonction des résultats de la classification, à l’aide d’une commande envoyée à un appareil | A réussi à allumer une LED à l’aide d’une commande si le fruit n’était pas mûr | A réussi à envoyer la commande à l’appareil, mais pas à contrôler la LED | N’a pas réussi à envoyer une commande pour contrôler la LED |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->