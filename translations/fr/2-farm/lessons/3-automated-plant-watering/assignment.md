# Créer un cycle d’arrosage plus efficace

## Instructions

Cette leçon a montré comment contrôler un relais à l’aide des données d’un capteur, et comment ce relais peut à son tour contrôler une pompe pour un système d’irrigation. Pour une quantité de sol donnée, faire fonctionner une pompe pendant une durée fixe devrait toujours avoir le même effet sur l’humidité du sol. Cela signifie que vous pouvez déterminer combien de secondes d’irrigation correspondent à une certaine baisse de la valeur mesurée de l’humidité du sol. À partir de ces données, vous pouvez créer un système d’irrigation mieux contrôlé.

Pour cet exercice, vous allez calculer combien de temps la pompe doit fonctionner pour obtenir une augmentation donnée de l’humidité du sol.

> ⚠️ Si vous utilisez du matériel IoT virtuel, vous pouvez suivre cette procédure, mais simulez les résultats en augmentant manuellement la valeur de l’humidité du sol d’une quantité fixe pour chaque seconde pendant laquelle le relais est activé.

1. Commencez avec un sol sec. Mesurez son humidité.

1. Ajoutez une quantité d’eau fixe, soit en faisant fonctionner la pompe pendant 1 seconde, soit en versant une quantité fixe.

    > La pompe doit toujours fonctionner à un débit constant : chaque seconde de fonctionnement doit donc fournir la même quantité d’eau.

1. Attendez que le niveau d’humidité du sol se stabilise, puis relevez la mesure.

1. Répétez cette opération plusieurs fois et créez un tableau des résultats. Vous trouverez ci-dessous un exemple de tableau.

    | Durée totale de fonctionnement de la pompe | Humidité du sol | Baisse |
    | --- | --: | -: |
    | Sec | 643 |  0 |
    | 1 s  | 621 | 22 |
    | 2 s  | 601 | 20 |
    | 3 s  | 579 | 22 |
    | 4 s  | 560 | 19 |
    | 5 s  | 539 | 21 |
    | 6 s  | 521 | 18 |

1. Calculez l’augmentation moyenne de l’humidité du sol par seconde d’arrosage. Dans l’exemple ci-dessus, chaque seconde d’arrosage fait baisser la valeur mesurée de 20,3 en moyenne.

1. Utilisez ces données pour améliorer l’efficacité du code de votre serveur, en faisant fonctionner la pompe pendant la durée nécessaire pour amener l’humidité du sol au niveau souhaité.

## Barème

| Critères | Excellent | Satisfaisant | À améliorer |
| -------- | --------- | -------- | ----------------- |
| Relever les données d’humidité du sol | Est capable de relever plusieurs mesures après avoir ajouté des quantités d’eau fixes | Est capable de relever quelques mesures en ajoutant des quantités d’eau fixes | Ne peut relever qu’une ou deux mesures, ou est incapable d’utiliser des quantités d’eau fixes |
| Étalonner le code du serveur | Est capable de calculer la baisse moyenne de la valeur mesurée de l’humidité du sol et de mettre à jour le code du serveur en conséquence | Est capable de calculer une baisse moyenne, mais ne peut pas mettre à jour le code du serveur, ou est incapable de calculer correctement une moyenne, mais utilise cette valeur pour mettre correctement à jour le code du serveur | Est incapable de calculer une moyenne ou de mettre à jour le code du serveur |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->