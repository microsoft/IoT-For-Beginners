# Prédire la croissance des plantes avec l’IoT

![Vue d’ensemble de cette leçon sous forme de sketchnote](../../../../../translated_images/fr/lesson-5.42b234299279d263.webp)

> Sketchnote par [Nitya Narasimhan](https://github.com/nitya). Cliquez sur l’image pour l’agrandir.

## Quiz préliminaire

[Quiz préliminaire](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Introduction

Les plantes ont besoin de certains éléments pour pousser : de l’eau, du dioxyde de carbone, des nutriments, de la lumière et de la chaleur. Dans cette leçon, vous apprendrez à calculer les taux de croissance et de maturité des plantes en mesurant la température de l’air.

Dans cette leçon, nous aborderons :

* [Agriculture numérique](#digital-agriculture)
* [Pourquoi la température est-elle importante en agriculture ?](#why-is-temperature-important-when-farming)
* [Mesurer la température ambiante](#measure-ambient-temperature)
* [Degrés-jours de croissance (GDC)](#growing-degree-days)
* [Calculer les GDC à partir des données d’un capteur de température](#calculate-gdd-using-temperature-sensor-data)

## Agriculture numérique

L’agriculture numérique transforme les pratiques agricoles en utilisant des outils pour collecter, stocker et analyser les données agricoles. Nous vivons actuellement une période que le Forum économique mondial qualifie de « quatrième révolution industrielle », et l’essor de l’agriculture numérique a été désigné comme la « quatrième révolution agricole », ou « Agriculture 4.0 ».

> 🎓 Le terme « agriculture numérique » englobe également toute la « chaîne de valeur agricole », c’est-à-dire le parcours complet de la ferme à la table. Cela comprend le suivi de la qualité des produits pendant leur transport et leur transformation, les systèmes d’entrepôt et de commerce électronique, et même les applications de location de tracteurs!

Ces changements permettent aux agriculteurs d’augmenter les rendements, d’utiliser moins d’engrais et de pesticides, et de gérer l’irrigation plus efficacement. Bien qu’ils soient principalement utilisés dans les pays riches, les capteurs et autres appareils deviennent peu à peu moins coûteux et donc plus accessibles dans les pays en développement.

Voici quelques techniques rendues possibles par l’agriculture numérique :

* Mesure de la température : mesurer la température permet aux agriculteurs de prédire la croissance et la maturité des plantes.
* Irrigation automatisée : mesurer l’humidité du sol et activer les systèmes d’irrigation lorsque le sol est trop sec, plutôt que d’arroser selon un calendrier. L’arrosage programmé peut entraîner un manque d’eau pour les cultures pendant une période chaude et sèche, ou un excès d’eau lorsqu’il pleut. En n’arrosant que lorsque le sol en a besoin, les agriculteurs peuvent optimiser leur consommation d’eau.
* Lutte contre les ravageurs : les agriculteurs peuvent utiliser des caméras installées sur des robots automatisés ou des drones pour repérer les ravageurs, puis appliquer des pesticides uniquement là où c’est nécessaire, réduisant ainsi la quantité de pesticides utilisée et leur ruissellement vers les réserves d’eau locales.

✅ Faites quelques recherches. Quelles autres techniques sont utilisées pour améliorer les rendements agricoles ?

> 🎓 Le terme « agriculture de précision » désigne l’observation, la mesure et le traitement des cultures à l’échelle d’un champ, voire de certaines parties d’un champ. Cela comprend la mesure de l’eau, des nutriments et des ravageurs, ainsi que des interventions précises, comme l’arrosage d’une petite partie seulement d’un champ.

## Pourquoi la température est-elle importante en agriculture ?

Quand on étudie les plantes, on apprend généralement que l’eau, la lumière, le dioxyde de carbone (CO<sub>2</sub>) et les nutriments sont indispensables. Les plantes ont aussi besoin de chaleur pour pousser. C’est pourquoi elles fleurissent au printemps, lorsque la température augmente, pourquoi les perce-neige ou les jonquilles peuvent germer tôt après une courte période de chaleur et pourquoi les serres et les serres chauffées favorisent si bien la croissance des plantes.

> 🎓 Les serres chauffées et les serres remplissent des fonctions similaires, mais présentent une différence importante. Les serres chauffées le sont artificiellement et permettent aux agriculteurs de contrôler plus précisément la température. Les serres ordinaires tirent leur chaleur du soleil et le seul moyen de contrôle consiste généralement à ouvrir les fenêtres ou d’autres ouvertures pour laisser sortir la chaleur.

Les plantes ont une température de base ou minimale, une température optimale et une température maximale, toutes définies en fonction des températures moyennes quotidiennes.

* Température de base : c’est la température moyenne quotidienne minimale nécessaire à la croissance d’une plante.
* Température optimale : c’est la meilleure température moyenne quotidienne pour obtenir la croissance la plus importante.
* Température maximale : c’est la température la plus élevée qu’une plante peut supporter. Au-delà, la plante interrompt sa croissance pour tenter de conserver son eau et de survivre.

> 💁 Il s’agit de températures moyennes, calculées à partir des températures du jour et de la nuit. Les plantes ont également besoin de températures différentes le jour et la nuit pour optimiser la photosynthèse et économiser de l’énergie pendant la nuit.

Chaque espèce végétale a ses propres températures de base, optimale et maximale. C’est pourquoi certaines plantes prospèrent dans les pays chauds et d’autres dans les pays plus froids.

✅ Faites quelques recherches. Pour les plantes de votre jardin, de votre école ou du parc de votre quartier, essayez de trouver leur température de base.

![Un graphique montrant le taux de croissance augmenter avec la température, puis diminuer lorsque la température devient trop élevée](../../../../../translated_images/fr/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

Le graphique ci-dessus montre un exemple de taux de croissance en fonction de la température. En dessous de la température de base, il n’y a pas de croissance. Le taux de croissance augmente jusqu’à la température optimale, puis diminue après avoir atteint ce maximum. À la température maximale, la croissance s’arrête.

La forme de ce graphique varie selon les espèces végétales. Pour certaines, la baisse au-delà de la température optimale est plus marquée ; pour d’autres, l’augmentation entre la température de base et la température optimale est plus lente.

> 💁 Pour obtenir la meilleure croissance, un agriculteur doit connaître les trois valeurs de température et comprendre la forme des graphiques correspondant aux plantes qu’il cultive.

Si un agriculteur peut contrôler la température, par exemple dans une serre chauffée commerciale, il peut l’optimiser pour ses plantes. Une serre commerciale qui cultive des tomates, par exemple, maintiendra une température d’environ 25 °C le jour et de 20 °C la nuit pour obtenir une croissance aussi rapide que possible.

> 🍅 En combinant ces températures avec un éclairage artificiel, des engrais et des niveaux contrôlés de CO<sub>2</sub> ces producteurs commerciaux peuvent cultiver et récolter toute l’année.

## Mesurer la température ambiante

Les capteurs de température peuvent être utilisés avec des appareils IoT pour mesurer la température ambiante.

### Exercice : mesurer la température

Suivez le guide correspondant pour surveiller les températures à l’aide de votre appareil IoT :

* [Arduino - Wio Terminal](wio-terminal-temp.md)
* [Ordinateur monocarte - Raspberry Pi](pi-temp.md)
* [Ordinateur monocarte - appareil virtuel](virtual-device-temp.md)

## Degrés-jours de croissance

Les degrés-jours de croissance (également appelés unités de degrés-jours de croissance,) sont une façon de mesurer la croissance des plantes à partir de la température. Si une plante dispose d’assez d’eau, de nutriments et de CO<sub>2</sub>, c’est la température qui détermine son taux de croissance.

Les degrés-jours de croissance, ou GDC, se calculent chaque jour en prenant la température moyenne en degrés Celsius de la journée, à condition qu’elle dépasse la température de base de la plante. Chaque plante a besoin d’un certain nombre de GDC pour pousser, fleurir ou produire une récolte arrivée à maturité. Plus le nombre de GDC par jour est élevé, plus la plante pousse vite.

> 🇺🇸 Pour les Américains, les degrés-jours de croissance peuvent également être calculés en degrés Fahrenheit. 5 GDC<sup>C</sup> (degrés-jours de croissance en degrés Celsius) équivalent à 9 GDC<sup>F</sup> (degrés-jours de croissance en degrés Fahrenheit).

La formule complète des GDC est un peu compliquée, mais une équation simplifiée, souvent utilisée comme bonne approximation, existe :

![GDC = T max + T min divisé par 2, le tout moins T base](../../../../../translated_images/fr/gdd-calculation.79b3660f9c5757aa.webp)

* **GDC** - nombre de degrés-jours de croissance
* **T<sub>max</sub>** - température maximale quotidienne en degrés Celsius
* **T<sub>min</sub>** - température minimale quotidienne en degrés Celsius
* **T<sub>base</sub>** - température de base de la plante en degrés Celsius

> 💁 Il existe des variantes qui tiennent compte de T<sub>max</sub> au-dessus de 30 °C ou de T<sub>min</sub> en dessous de T<sub>base</sub>, mais nous les ignorerons pour l’instant.

### Exemple : le maïs/Maïs 🌽

Selon la variété, le maïs (ou maïs) a besoin de 800 à 2 700 GDC pour arriver à maturité, avec une température de base de 10 °C.

Le premier jour où la température a dépassé la température de base, les températures suivantes ont été mesurées :

| Mesure | Temp. °C |
| :---------- | :-----: |
| Maximum     | 16      |
| Minimum     | 12      |

En intégrant ces nombres à notre calcul :

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

On obtient le calcul suivant :

![GDC = 16 + 12 divisé par 2, le tout moins 10, soit un résultat de 4](../../../../../translated_images/fr/gdd-calculation-corn.64a58b7a7afcd0df.webp)

Le maïs a reçu 4 GDC ce jour-là. En supposant qu’une variété de maïs ait besoin de 800 GDC pour arriver à maturité, il lui faudra encore 796 GDC pour y parvenir.

✅ Faites quelques recherches. Pour les plantes de votre jardin, de votre école ou du parc de votre quartier, essayez de trouver le nombre de GDC nécessaire pour qu’elles arrivent à maturité ou produisent une récolte.

## Calculer les GDC à partir des données d’un capteur de température

Les plantes ne poussent pas selon un calendrier fixe : par exemple, on ne peut pas planter une graine et savoir que la plante portera des fruits exactement 100 jours plus tard. En tant qu’agriculteur, vous pouvez plutôt estimer la durée de croissance d’une plante, puis vérifier chaque jour quand les cultures sont prêtes.

Cela représente une charge de travail considérable dans une grande exploitation et risque de faire manquer à l’agriculteur des cultures qui arrivent à maturité plus tôt que prévu. En mesurant les températures, l’agriculteur peut calculer les GDC reçus par une plante et ne vérifier les cultures qu’à l’approche de la date prévue de maturité.

En recueillant des données de température avec un appareil IoT, un agriculteur peut être automatiquement averti lorsque les plantes approchent de la maturité. Une architecture courante consiste à utiliser des appareils IoT pour mesurer la température, puis à publier ces données de télémétrie sur Internet avec un protocole comme MQTT. Le code exécuté sur le serveur reçoit ensuite ces données et les enregistre quelque part, par exemple dans une base de données. Les données peuvent ainsi être analysées ultérieurement, par exemple par un traitement nocturne qui calcule les GDC de la journée, additionne les GDC reçus jusque-là pour chaque culture et envoie une alerte lorsqu’une plante approche de la maturité.

![Les données de télémétrie sont envoyées à un serveur, puis enregistrées dans une base de données](../../../../../translated_images/fr/save-telemetry-database.ddc9c6bea0c5ba39.webp)

Le code du serveur peut également enrichir les données en y ajoutant des informations. Par exemple, l’appareil IoT peut publier un identifiant indiquant de quel appareil il s’agit, puis le code du serveur peut utiliser cet identifiant pour rechercher son emplacement et les cultures qu’il surveille. Il peut également ajouter des données de base, comme l’heure actuelle, car certains appareils IoT ne disposent pas du matériel nécessaire pour suivre l’heure avec précision ou nécessitent du code supplémentaire pour la lire sur Internet.

✅ À votre avis, pourquoi la température pourrait-elle varier d’un champ à l’autre ?

### Exercice : publier des informations sur la température

Suivez le guide correspondant pour publier des données de température par MQTT à l’aide de votre appareil IoT, afin qu’elles puissent être analysées ultérieurement :

* [Arduino - Wio Terminal](wio-terminal-temp-publish.md)
* [Ordinateur monocarte - Raspberry Pi/Appareil IoT virtuel](single-board-computer-temp-publish.md)

### Exercice : capturer et stocker les informations sur la température

Une fois que l’appareil IoT publie des données de télémétrie, le code du serveur peut être écrit pour s’y abonner et les stocker. Au lieu de les enregistrer dans une base de données, le code du serveur les enregistrera dans un fichier de valeurs séparées par des virgules (CSV) . Les fichiers CSV stockent les données sous forme de lignes de valeurs textuelles, chaque valeur étant séparée par une virgule et chaque enregistrement occupant une nouvelle ligne. C’est un format pratique, lisible par l’être humain et largement pris en charge pour enregistrer des données dans un fichier.

Le fichier CSV comportera deux colonnes : *date* et *température*. La colonne *date* est définie sur la date et l’heure auxquelles le message a été reçu par le serveur ; la colonne *température* provient du message de télémétrie.

1. Répétez les étapes de la leçon 4 pour créer le code du serveur qui s’abonne aux données de télémétrie. Vous n’avez pas besoin d’ajouter du code pour publier des commandes.

    Voici les étapes à suivre :

    * Configurer et activer un environnement virtuel Python

    * Installer le paquet pip paho-mqtt

    * Écrire le code pour écouter les messages MQTT publiés sur le sujet de télémétrie

      > ⚠️ Vous pouvez consulter [les instructions de la leçon 4 pour créer une application Python qui reçoit des données de télémétrie, si nécessaire](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Nommez le dossier de ce projet `temperature-sensor-server`.

1. Assurez-vous que le nom du fichier `client_name` correspond à ce projet :

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Ajoutez les imports suivants en haut du fichier, sous les imports déjà présents :

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Cela importe une bibliothèque pour lire des fichiers, une bibliothèque pour interagir avec des fichiers CSV et une bibliothèque pour gérer les dates et les heures.

1. Ajoutez le code suivant avant la fonction `handle_telemetry` :

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Ce code définit des constantes pour le nom du fichier dans lequel écrire et pour les noms des en-têtes de colonnes du fichier CSV. Traditionnellement, la première ligne d’un fichier CSV contient les en-têtes des colonnes, séparés par des virgules.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Ajoutez le code suivant à la fin de la `handle_telemetry` fonction :

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Ce code ouvre le fichier CSV, puis ajoute une nouvelle ligne à la fin. Cette ligne contient la date et l’heure actuelles dans un format lisible, suivies de la température reçue de l’appareil IoT. Les données sont enregistrées au [format ISO 8601](https://wikipedia.org/wiki/ISO_8601) avec le fuseau horaire, mais sans les microsecondes.

1. Exécutez ce code de la même manière que précédemment, en veillant à ce que votre appareil IoT envoie des données. Un fichier CSV nommé `temperature.csv` sera créé dans le même dossier. Si vous l’affichez, vous verrez les dates/et les heures ainsi que les relevés de température :

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Exécutez ce code pendant un certain temps pour collecter des données. Dans l’idéal, exécutez-le pendant une journée entière afin de recueillir suffisamment de données pour les calculs des DJC.

    > 💁 Si vous utilisez l’appareil IoT virtuel, cochez la case aléatoire et définissez une plage pour éviter d’obtenir toujours la même température à chaque fois que la valeur de température est renvoyée.
    ![Cochez la case aléatoire et définissez une plage](../../../../../translated_images/fr/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Si vous souhaitez exécuter ce programme pendant une journée entière, vous devez vous assurer que l’ordinateur sur lequel s’exécute votre code serveur ne se mettra pas en veille, soit en modifiant vos paramètres d’alimentation, soit en exécutant un programme comme [ce script Python qui maintient le système actif](https://github.com/jaqsparow/keep-system-active).
    
> 💁 Vous trouverez ce code dans le dossier [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) dossier.

### Tâche - calculer les DJC à partir des données enregistrées

Une fois que le serveur a collecté des données de température, il est possible de calculer les DJC d’une plante.

Voici les étapes à suivre pour le faire manuellement :

1. Trouvez la température de base de la plante. Par exemple, pour les fraises, la température de base est de 10 °C.

1. À partir du `temperature.csv`, trouvez les températures maximale et minimale de la journée

1. Utilisez le calcul des DJC présenté précédemment pour calculer les DJC

Par exemple, si la température maximale de la journée est de 25 °C et la température minimale de 12 °C :

![DJC = 25 + 12 divisé par 2, puis soustrayez 10 au résultat, ce qui donne 8,5](../../../../../translated_images/fr/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Les fraises ont donc reçu **8.5** DJC. Les fraises ont besoin d’environ 250 DJC pour produire des fruits ; il faudra donc encore patienter un peu.

---

## 🚀 Défi

Les plantes ont besoin de plus que de la chaleur pour pousser. De quoi d’autre ont-elles besoin ?

Pour ces éléments, cherchez s’il existe des capteurs capables de les mesurer. Qu’en est-il des actionneurs qui pourraient contrôler ces niveaux ? Comment pourriez-vous assembler un ou plusieurs appareils IoT pour optimiser la croissance des plantes ?

## Quiz de fin de cours

[Quiz de fin de cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Révision et étude autonome

* Pour en savoir plus sur l’agriculture numérique, consultez la [page Wikipédia sur l’agriculture numérique](https://wikipedia.org/wiki/Digital_agriculture). Consultez également la [page Wikipédia sur l’agriculture de précision](https://wikipedia.org/wiki/Precision_agriculture).
* Le calcul complet des degrés-jours de croissance est plus complexe que la formule simplifiée présentée ici. Pour en savoir plus sur l’équation plus complexe et sur la façon de traiter les températures inférieures à la valeur de référence, consultez la [page Wikipédia sur les degrés-jours de croissance](https://wikipedia.org/wiki/Growing_degree-day).
* À l’avenir, la nourriture pourrait venir à manquer, même si nous continuons à utiliser les mêmes méthodes agricoles. Découvrez les techniques agricoles de haute technologie dans cette [vidéo YouTube sur les fermes de haute technologie du futur](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Devoir

[Visualiser les données des DJC à l’aide d’un notebook Jupyter](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->