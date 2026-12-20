# Créer un traducteur universel

## Instructions

Un traducteur universel est un appareil capable de traduire plusieurs langues, permettant ainsi à des personnes parlant des langues différentes de communiquer. Mettez en pratique ce que vous avez appris au cours des dernières leçons pour créer un traducteur universel à l’aide de 2 appareils IoT.

> Si vous ne disposez pas de 2 appareils, suivez les étapes des dernières leçons pour configurer un appareil IoT virtuel qui servira de l’un des appareils IoT.

Vous devez configurer un appareil pour une langue et l’autre pour une autre langue. Chaque appareil doit recevoir la parole, la convertir en texte, l’envoyer à l’autre appareil via IoT Hub et une application Functions, puis la traduire et lire la parole traduite.

> 💁 Conseil : lorsque vous envoyez la parole d’un appareil à un autre, indiquez également la langue dans laquelle elle est prononcée afin de faciliter la traduction. Vous pourriez même commencer par enregistrer chaque appareil à l’aide d’IoT Hub et d’une application Functions, en transmettant la langue qu’il prend en charge pour qu’elle soit stockée dans Azure Storage. Vous pourriez ensuite utiliser une application Functions pour effectuer les traductions et envoyer le texte traduit à l’appareil IoT.

## Barème

| Critères | Excellent | Satisfaisant | À améliorer |
| -------- | --------- | -------- | ----------------- |
| Créer un traducteur universel | A réussi à créer un traducteur universel, en convertissant la parole détectée par un appareil en parole diffusée par un autre appareil dans une langue différente | A réussi à faire fonctionner certains composants, comme la capture de la parole ou la traduction, mais n’a pas réussi à créer une solution de bout en bout | N’a réussi à créer aucune partie d’un traducteur universel fonctionnel |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->