# Prédire la croissance des plantes avec l’IoT

![Aperçu de cette leçon sous forme de sketchnote](../../../../../translated_images/fr/lesson-5.42b234299279d263.webp)

> Sketchnote réalisée par [Nitya Narasimhan](https://github.com/nitya). Cliquez sur l’image pour l’agrandir.

## Quiz préalable au cours

[Quiz préalable au cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Introduction

Les plantes ont besoin de certaines choses pour pousser : de l’eau, du dioxyde de carbone, des nutriments, de la lumière et de la chaleur. Dans cette leçon, vous apprendrez à calculer les taux de croissance et de maturité des plantes en mesurant la température de l’air.

Dans cette leçon, nous aborderons :

* [Agriculture numérique](#digital-agriculture)
* [Pourquoi la température est-elle importante en agriculture ?](#why-is-temperature-important-when-farming)
* [Mesurer la température ambiante](#measure-ambient-temperature)
* [Degrés-jours de croissance (GDD)](#growing-degree-days)
* [Calculer les GDD à partir des données d’un capteur de température](#calculate-gdd-using-temperature-sensor-data)

## Agriculture numérique

L’agriculture numérique transforme les pratiques agricoles en utilisant des outils pour collecter, stocker et analyser les données agricoles. Nous sommes actuellement dans une période que le Forum économique mondial décrit comme la « quatrième révolution industrielle », et l’essor de l’agriculture numérique a été appelé la « quatrième révolution agricole », ou « Agriculture 4.0 ».

> 🎓 Le terme « agriculture numérique » englobe également toute la « chaîne de valeur agricole », c’est-à-dire le parcours complet de la ferme à l’assiette. Cela comprend le suivi de la qualité des produits pendant leur expédition et leur transformation, les systèmes d’entrepôt et de commerce électronique, et même les applications de location de tracteurs!

Ces changements permettent aux agriculteurs d’augmenter les rendements, d’utiliser moins d’engrais et de pesticides et de gérer l’eau plus efficacement. Bien que ces technologies soient principalement utilisées dans les pays les plus riches, les capteurs et autres appareils deviennent progressivement moins coûteux et donc plus accessibles dans les pays en développement.

Voici quelques techniques rendues possibles par l’agriculture numérique :

* Mesure de la température : elle permet aux agriculteurs de prévoir la croissance et la maturité des plantes.
* Arrosage automatisé : mesurer l’humidité du sol et activer les systèmes d’irrigation lorsque le sol est trop sec, plutôt que d’arroser selon un horaire fixe. Un arrosage programmé peut conduire à un manque d’eau pour les cultures pendant une période chaude et sèche, ou à un excès d’eau lorsqu’il pleut. En arrosant uniquement lorsque le sol en a besoin, les agriculteurs peuvent optimiser leur consommation d’eau.
* Lutte contre les ravageurs : les agriculteurs peuvent utiliser des caméras montées sur des robots autonomes ou des drones pour repérer les ravageurs, puis appliquer des pesticides uniquement là où c’est nécessaire, réduisant ainsi la quantité de pesticides utilisée et leur ruissellement dans les réserves d’eau locales.

✅ Faites quelques recherches. Quelles autres techniques sont utilisées pour améliorer les rendements agricoles ?

> 🎓 Le terme « agriculture de précision » désigne l’observation, la mesure et le traitement des cultures parcelle par parcelle, voire sur des parties d’une parcelle. Cela comprend la mesure de l’eau, des nutriments et des ravageurs, ainsi qu’une intervention ciblée, par exemple en n’arrosant qu’une petite partie d’un champ.

## Pourquoi la température est-elle importante en agriculture ?

Quand on étudie les plantes, la plupart des élèves apprennent que l’eau, la lumière et le dioxyde de carbone (CO<sub>2</sub>) ainsi que les nutriments sont indispensables. Les plantes ont aussi besoin de chaleur pour pousser : c’est pourquoi elles fleurissent au printemps lorsque la température augmente, pourquoi les perce-neige ou les jonquilles peuvent sortir tôt après une courte période de chaleur, et pourquoi les châssis et les serres favorisent si bien leur croissance.

> 🎓 Les châssis et les serres remplissent des fonctions similaires, mais présentent une différence importante. Les châssis sont chauffés artificiellement et permettent aux agriculteurs de contrôler plus précisément la température. Les serres, elles, utilisent la chaleur du soleil et le seul moyen de réguler la température consiste généralement à ouvrir les fenêtres ou d’autres ouvertures pour laisser sortir la chaleur.

Les plantes ont une température de base ou minimale, une température optimale et une température maximale, toutes fondées sur les températures moyennes quotidiennes.

* Température de base : c’est la température moyenne quotidienne minimale nécessaire à la croissance d’une plante.
* Température optimale : c’est la température moyenne quotidienne qui permet d’obtenir la croissance la plus importante.
* Température maximale : c’est la température maximale qu’une plante peut supporter. Au-delà, la plante arrête sa croissance pour tenter de conserver l’eau et de survivre.

> 💁 Il s’agit de températures moyennes, calculées à partir des températures du jour et de la nuit. Les plantes ont également besoin de températures différentes le jour et la nuit pour effectuer la photosynthèse plus efficacement et économiser de l’énergie pendant la nuit.

Chaque espèce végétale a des valeurs différentes pour ses températures de base, optimale et maximale. C’est pourquoi certaines plantes prospèrent dans les pays chauds et d’autres dans les pays plus froids.

✅ Faites quelques recherches. Pour les plantes de votre jardin, de votre école ou du parc de votre quartier, essayez de trouver la température de base.

![Un graphique montrant le taux de croissance augmenter avec la température, puis diminuer lorsque la température devient trop élevée](../../../../../translated_images/fr/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

Le graphique ci-dessus montre un exemple de relation entre le taux de croissance et la température. En dessous de la température de base, il n’y a aucune croissance. Le taux de croissance augmente jusqu’à la température optimale, puis diminue après avoir atteint ce pic. À la température maximale, la croissance s’arrête.

La forme de ce graphique varie selon les espèces végétales. Pour certaines, la baisse au-dessus de la température optimale est plus prononcée ; pour d’autres, l’augmentation de la température de base à la température optimale est plus lente.

> 💁 Pour obtenir la meilleure croissance, un agriculteur doit connaître les trois valeurs de température et comprendre la forme des graphiques correspondant aux plantes qu’il cultive.

Si un agriculteur peut contrôler la température, par exemple dans une serre commerciale, il peut l’optimiser en fonction de ses plantes. Une serre commerciale où l’on cultive des tomates, par exemple, sera réglée autour de 25 °C le jour et de 20 °C la nuit afin d’obtenir la croissance la plus rapide.

> 🍅 En combinant ces températures à un éclairage artificiel, à des engrais et à des niveaux contrôlés de CO<sub>2</sub> les producteurs commerciaux peuvent cultiver et récolter toute l’année.

## Mesurer la température ambiante

Les capteurs de température peuvent être utilisés avec des appareils IoT pour mesurer la température ambiante.

### Tâche : mesurer la température

Suivez le guide correspondant pour surveiller les températures à l’aide de votre appareil IoT :

* [Arduino - Wio Terminal](wio-terminal-temp.md)
* [Ordinateur monocarte - Raspberry Pi](pi-temp.md)
* [Ordinateur monocarte - appareil virtuel](virtual-device-temp.md)

## Degrés-jours de croissance

Les degrés-jours de croissance (également appelés unités de degrés-jours de croissance) permettent de mesurer la croissance des plantes en fonction de la température. Si l’on suppose qu’une plante dispose de suffisamment d’eau, de nutriments et de CO<sub>2</sub>, la température détermine le taux de croissance.

Les degrés-jours de croissance, ou GDD, sont calculés chaque jour en prenant la température moyenne en degrés Celsius d’une journée et en soustrayant la température de base de la plante. Chaque plante a besoin d’un certain nombre de GDD pour pousser, fleurir, produire et arriver à maturité. Plus le nombre de GDD est élevé chaque jour, plus la plante poussera rapidement.

> 🇺🇸 Pour les Américains, les degrés-jours de croissance peuvent également être calculés en degrés Fahrenheit. 5 GDD<sup>C</sup> (degrés-jours de croissance en degrés Celsius) équivalent à 9 GDD<sup>F</sup> (degrés-jours de croissance en degrés Fahrenheit).

La formule complète des GDD est un peu compliquée, mais une équation simplifiée, souvent utilisée comme bonne approximation, est la suivante :

![GDD = T max + T min divisés par 2, moins T base](../../../../../translated_images/fr/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** - il s’agit du nombre de degrés-jours de croissance
* **T<sub>max</sub>** - il s’agit de la température maximale quotidienne en degrés Celsius
* **T<sub>min</sub>** - il s’agit de la température minimale quotidienne en degrés Celsius
* **T<sub>base</sub>** - il s’agit de la température de base de la plante en degrés Celsius

> 💁 Il existe des variantes qui tiennent compte de T<sub>max</sub> au-dessus de 30 °C ou de T<sub>min</sub> en dessous de T<sub>base</sub>, mais nous n’en tiendrons pas compte pour l’instant.

### Exemple : maïs/Maïs 🌽

Selon la variété, le maïs (ou maïs) a besoin de 800 à 2 700 GDD pour arriver à maturité, avec une température de base de 10 °C.

Le premier jour où la température a dépassé la température de base, les températures suivantes ont été relevées :

| Mesure | Température °C |
| :---------- | :-----: |
| Maximum     | 16      |
| Minimum     | 12      |

En utilisant ces valeurs dans notre calcul :

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

On obtient le calcul suivant :

![GDD = 16 + 12 divisés par 2, moins 10, soit 4](../../../../../translated_images/fr/gdd-calculation-corn.64a58b7a7afcd0df.webp)

Le maïs a reçu 4 GDD ce jour-là. En supposant qu’il s’agit d’une variété de maïs qui a besoin de 800 GDD pour arriver à maturité, il lui faudra encore 796 GDD.

✅ Faites quelques recherches. Pour les plantes de votre jardin, de votre école ou du parc de votre quartier, essayez de trouver le nombre de GDD nécessaire pour arriver à maturité ou produire une récolte.

## Calculer les GDD à partir des données d’un capteur de température

Les plantes ne poussent pas selon un calendrier fixe : par exemple, il est impossible de planter une graine et de savoir que la plante portera exactement 100 jours plus tard. En tant qu’agriculteur, vous pouvez plutôt estimer le temps de croissance d’une plante, puis vérifier chaque jour si les cultures sont prêtes.

Cela représente une énorme charge de travail dans une grande exploitation et risque d’amener l’agriculteur à manquer des récoltes prêtes plus tôt que prévu. En mesurant les températures, l’agriculteur peut calculer les GDD reçus par une plante et n’effectuer des vérifications qu’à l’approche de la maturité prévue.

En recueillant des données de température à l’aide d’un appareil IoT, un agriculteur peut être automatiquement averti lorsque les plantes approchent de la maturité. Une architecture classique consiste à faire mesurer la température par les appareils IoT, puis à publier ces données de télémétrie sur Internet à l’aide d’un protocole tel que MQTT. Le code du serveur écoute ensuite ces données et les enregistre quelque part, par exemple dans une base de données. Les données peuvent alors être analysées ultérieurement, par exemple par une tâche nocturne qui calcule les GDD de la journée, additionne les GDD accumulés pour chaque culture et signale lorsqu’une plante approche de la maturité.

![Les données de télémétrie sont envoyées à un serveur, puis enregistrées dans une base de données](../../../../../translated_images/fr/save-telemetry-database.ddc9c6bea0c5ba39.webp)

Le code du serveur peut également enrichir les données en y ajoutant des informations supplémentaires. Par exemple, l’appareil IoT peut publier un identifiant indiquant de quel appareil il s’agit, et le code du serveur peut s’en servir pour trouver son emplacement et les cultures qu’il surveille. Il peut également ajouter des données de base comme l’heure actuelle, car certains appareils IoT ne disposent pas du matériel nécessaire pour suivre l’heure avec précision ou nécessitent du code supplémentaire pour lire l’heure actuelle sur Internet.

✅ Pourquoi pensez-vous que les températures peuvent varier d’un champ à l’autre ?

### Tâche : publier des informations sur la température

Suivez le guide correspondant pour publier des données de température via MQTT à l’aide de votre appareil IoT afin qu’elles puissent être analysées ultérieurement :

* [Arduino - Wio Terminal](wio-terminal-temp-publish.md)
* [Ordinateur monocarte - Raspberry Pi/Appareil IoT virtuel](single-board-computer-temp-publish.md)

### Tâche : capturer et stocker les informations de température

Une fois que l’appareil IoT publie des données de télémétrie, le code du serveur peut être écrit pour s’abonner à ces données et les stocker. Au lieu de les enregistrer dans une base de données, le code du serveur les enregistrera dans un fichier de valeurs séparées par des virgules (CSV) Les fichiers CSV stockent les données sous forme de lignes de valeurs textuelles, chaque valeur étant séparée par une virgule et chaque enregistrement figurant sur une nouvelle ligne. C’est un format pratique, lisible par les humains et largement pris en charge pour enregistrer des données dans un fichier.

Le fichier CSV comportera deux colonnes : *date* et *temperature*. La colonne *date* est définie sur la date et l’heure auxquelles le serveur a reçu le message, et la colonne *temperature* provient du message de télémétrie.

1. Répétez les étapes de la leçon 4 pour créer le code du serveur qui s’abonne aux données de télémétrie. Vous n’avez pas besoin d’ajouter du code pour publier des commandes.

    Voici les étapes à suivre :

    * Configurer et activer un environnement virtuel Python

    * Installer le paquet pip paho-mqtt

    * Écrire le code qui écoute les messages MQTT publiés sur le sujet de télémétrie

      > ⚠️ Vous pouvez consulter [les instructions de la leçon 4 pour créer une application Python qui reçoit des données de télémétrie, si nécessaire](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Nommez le dossier de ce projet `temperature-sensor-server`.

1. Assurez-vous que le `client_name` correspond à ce projet :

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Ajoutez les importations suivantes au début du fichier, après les importations existantes :

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Cela importe une bibliothèque pour lire des fichiers, une bibliothèque permettant d’interagir avec des fichiers CSV et une bibliothèque utile pour gérer les dates et les heures.

1. Ajoutez le code suivant avant la `handle_telemetry` fonction :

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Ce code déclare des constantes indiquant le nom du fichier dans lequel écrire et les noms des en-têtes de colonnes du fichier CSV. La première ligne d’un fichier CSV contient traditionnellement les en-têtes de colonnes séparés par des virgules.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Ajoutez le code suivant à la fin de la `handle_telemetry` fonction :

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Ce code ouvre le fichier CSV, puis ajoute une nouvelle ligne à la fin. Cette ligne contient la date et l’heure actuelles dans un format lisible, suivies de la température reçue de l’appareil IoT. Les données sont stockées au [format ISO 8601](https://wikipedia.org/wiki/ISO_8601) avec le fuseau horaire, mais sans les microsecondes.

1. Exécutez ce code comme précédemment, en veillant à ce que votre appareil IoT envoie des données. Un fichier CSV nommé `temperature.csv` sera créé dans le même dossier. Si vous l’ouvrez, vous verrez les dates/et les mesures de température :

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Exécutez ce code pendant un certain temps pour collecter des données. Dans l’idéal, exécutez-le pendant une journée entière afin de recueillir suffisamment de données pour les calculs de GDD.

    > 💁 Si vous utilisez Virtual IoT Device, cochez la case aléatoire et définissez une plage pour éviter d’obtenir toujours la même température lorsque la valeur de température est renvoyée.
    ![Cochez la case aléatoire et définissez une plage](../../../../../translated_images/fr/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Si vous souhaitez exécuter ce code pendant une journée entière, vous devez veiller à ce que l’ordinateur sur lequel votre code serveur s’exécute ne se mette pas en veille, soit en modifiant les paramètres d’alimentation, soit en exécutant un programme comme [ce script Python qui maintient le système actif](https://github.com/jaqsparow/keep-system-active).
    
> 💁 Vous trouverez ce code dans le dossier [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) .

### Tâche - calculer les GDD à l’aide des données stockées

Une fois que le serveur a collecté des données de température, il est possible de calculer les GDD d’une plante.

Voici les étapes à suivre pour le faire manuellement :

1. Trouvez la température de base de la plante. Par exemple, pour les fraises, la température de base est de 10 °C.

1. Dans le `temperature.csv`, trouvez les températures maximale et minimale de la journée

1. Utilisez le calcul des GDD présenté précédemment pour calculer les GDD

Par exemple, si la température maximale de la journée est de 25 °C et la température minimale de 12 °C :

![GDD = 25 + 12 divisé par 2, puis on soustrait 10 au résultat, ce qui donne 8,5](../../../../../translated_images/fr/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Les fraises ont donc reçu **8.5** GDD. Les fraises ont besoin d’environ 250 GDD pour porter des fruits, il faudra donc encore patienter un moment.

---

## 🚀 Défi

La chaleur n’est pas le seul élément nécessaire à la croissance des plantes. De quoi d’autre ont-elles besoin ?

Pour ces éléments, déterminez s’il existe des capteurs permettant de les mesurer. Et des actionneurs pour en contrôler les niveaux ? Comment assembler un ou plusieurs appareils IoT pour optimiser la croissance des plantes ?

## Quiz de fin de cours

[Quiz de fin de cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Révision et travail personnel

* Pour en savoir plus sur l’agriculture numérique, consultez la page Wikipédia sur l’ [agriculture numérique](https://wikipedia.org/wiki/Digital_agriculture). Consultez également la page Wikipédia sur l’agriculture de précision, l’ [agriculture de précision](https://wikipedia.org/wiki/Precision_agriculture).
* Le calcul complet des degrés-jours de croissance est plus complexe que la version simplifiée présentée ici. Pour en savoir plus sur l’équation plus complexe et sur la façon de traiter les températures inférieures à la température de base, consultez la page Wikipédia sur les [degrés-jours de croissance](https://wikipedia.org/wiki/Growing_degree-day).
* À l’avenir, la nourriture pourrait venir à manquer si nous continuons à utiliser les mêmes méthodes agricoles. Découvrez les techniques agricoles de haute technologie dans cette [vidéo YouTube sur les fermes de haute technologie du futur](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Devoir

[Visualiser les données GDD à l’aide d’un notebook Jupyter](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->