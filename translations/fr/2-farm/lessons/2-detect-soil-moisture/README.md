# Détecter l’humidité du sol

![Un aperçu de cette leçon sous forme de sketchnote](../../../../../translated_images/fr/lesson-6.3e493b60eee85adc.webp)

> Sketchnote de [Nitya Narasimhan](https://github.com/nitya). Cliquez sur l’image pour l’agrandir.

Cette leçon a été présentée dans le cadre de la [série IoT pour débutants, projet 2 – Agriculture numérique](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) du [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Capteurs d’humidité du sol et agriculture numérique](https://img.youtube.com/vi/ZzpTu3x4c6M/0.jpg)](https://youtu.be/ZzpTu3x4c6M)

## Quiz avant le cours

[Quiz avant le cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/11)

## Introduction

Dans la dernière leçon, nous avons étudié la mesure d’une propriété ambiante et son utilisation pour prédire la croissance des plantes. La température peut être contrôlée, mais cela coûte cher, car il faut des environnements contrôlés. La propriété ambiante la plus facile à contrôler pour les plantes est l’eau – une ressource dont l’approvisionnement est géré chaque jour, des systèmes d’irrigation à grande échelle aux jeunes enfants qui arrosent leur jardin avec un arrosoir.

![Un enfant qui arrose un jardin](../../../../../translated_images/fr/child-watering-garden.9a5d3f1bfe6d0d8d.webp)

Dans cette leçon, vous apprendrez à mesurer l’humidité du sol, et dans la prochaine, vous apprendrez à contrôler un système d’arrosage automatisé. Cette leçon présente un troisième capteur : vous avez déjà utilisé un capteur de lumière et un capteur de température. Vous en apprendrez donc également davantage sur la communication entre les capteurs, les actionneurs et les appareils IoT, afin de mieux comprendre comment un capteur d’humidité du sol peut envoyer des données à un appareil IoT.

Dans cette leçon, nous aborderons :

* [L’humidité du sol](#soil-moisture)
* [La communication entre les capteurs et les appareils IoT](#how-sensors-communicate-with-iot-devices)
* [Mesurer le taux d’humidité du sol](#measure-the-moisture-levels-in-soil)
* [L’étalonnage des capteurs](#sensor-calibration)

## L’humidité du sol

Les plantes ont besoin d’eau pour pousser. Elles absorbent l’eau dans toute la plante, mais la majeure partie est absorbée par le système racinaire. La plante utilise l’eau pour trois choses :

* [La photosynthèse](https://wikipedia.org/wiki/Photosynthesis) - les plantes créent une réaction chimique entre l’eau, le dioxyde de carbone et la lumière pour produire des glucides et de l’oxygène.
* [La transpiration](https://wikipedia.org/wiki/Transpiration) - les plantes utilisent l’eau pour faire diffuser le dioxyde de carbone de l’air vers la plante par les pores des feuilles. Ce processus transporte également les nutriments dans la plante et la refroidit, comme la transpiration chez les humains.
* La structure - les plantes ont également besoin d’eau pour maintenir leur structure : elles sont constituées à 90 % d’eau (contre seulement 60 % chez les humains), et cette eau maintient la rigidité des cellules. Si une plante manque d’eau, elle se flétrira et finira par mourir.

![L’eau est absorbée par les racines des plantes puis transportée dans la plante, où elle est utilisée pour la photosynthèse et la structure de la plante](../../../../../translated_images/fr/transpiration.b735aa34e4372e65.webp)

✅ Faites quelques recherches : quelle quantité d’eau est perdue par transpiration ?

Le système racinaire puise l’eau présente dans le sol où pousse la plante. Si le sol contient trop peu d’eau, la plante ne peut pas en absorber suffisamment pour pousser ; s’il en contient trop, les racines ne peuvent pas absorber suffisamment d’oxygène pour fonctionner. Les racines meurent alors, et la plante ne peut plus obtenir assez de nutriments pour survivre.

Pour qu’un agriculteur obtienne la meilleure croissance des plantes, le sol ne doit être ni trop humide ni trop sec. Les appareils IoT peuvent y contribuer en mesurant l’humidité du sol, ce qui permet à l’agriculteur d’arroser uniquement lorsque c’est nécessaire.

### Méthodes de mesure de l’humidité du sol

Il existe plusieurs types de capteurs permettant de mesurer l’humidité du sol :

* Résistif - un capteur résistif comporte 2 sondes insérées dans le sol. Un courant électrique est envoyé dans l’une des sondes et reçu par l’autre. Le capteur mesure ensuite la résistance du sol, c’est-à-dire la diminution du courant au niveau de la deuxième sonde. L’eau est un bon conducteur d’électricité : plus le sol contient d’eau, plus la résistance est faible.

    ![Un capteur résistif d’humidité du sol](../../../../../translated_images/fr/resistive-soil-moisture-sensor.728a138a3d109e06.webp)

    > 💁 Vous pouvez fabriquer un capteur résistif d’humidité du sol avec deux morceaux de métal, comme des clous, séparés de quelques centimètres, et mesurer la résistance entre eux à l’aide d’un multimètre.

* Capacitif - un capteur capacitif d’humidité mesure la quantité de charge électrique pouvant être stockée entre une plaque électrique positive et une plaque négative, autrement dit la [capacité](https://wikipedia.org/wiki/Capacitance). La capacité du sol varie en fonction de son taux d’humidité, et peut être convertie en une tension mesurable par un appareil IoT. Plus le sol est humide, plus la tension obtenue est faible.

    ![Un capteur capacitif d’humidité du sol](../../../../../translated_images/fr/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

Il s’agit dans les deux cas de capteurs analogiques qui renvoient une tension indiquant l’humidité du sol. Alors, comment cette tension parvient-elle à votre code ? Avant d’aller plus loin avec ces capteurs, voyons comment les capteurs et les actionneurs communiquent avec les appareils IoT.

## La communication entre les capteurs et les appareils IoT

Jusqu’à présent, dans ces leçons, vous avez découvert plusieurs capteurs et actionneurs, qui ont communiqué avec votre kit de développement IoT si vous avez réalisé les travaux pratiques sur le matériel. Mais comment fonctionne cette communication ? Comment une mesure de résistance effectuée par un capteur d’humidité du sol devient-elle un nombre que vous pouvez utiliser dans votre code ?

Pour communiquer avec la plupart des capteurs et des actionneurs, vous avez besoin de matériel et d’un protocole de communication, c’est-à-dire d’une méthode bien définie pour envoyer et recevoir des données. Prenons l’exemple d’un capteur capacitif d’humidité du sol :

* Comment ce capteur est-il connecté à l’appareil IoT ?
* S’il mesure une tension, qui est un signal analogique, il lui faudra un ADC pour créer une représentation numérique de la valeur, et cette valeur est envoyée sous forme de tension alternée pour transmettre des 0 et des 1 – mais pendant combien de temps chaque bit est-il envoyé ?
* Si le capteur renvoie une valeur numérique, il s’agit d’un flux de 0 et de 1 ; là encore, pendant combien de temps chaque bit est-il envoyé ?
* Si la tension reste élevée pendant 0,1 s, s’agit-il d’un seul bit 1, de 2 bits 1 consécutifs ou de 10 ?
* À quel moment le nombre commence-t-il ? Est-ce que `00001101` correspond à 25, ou bien les 5 premiers bits sont-ils la fin de la valeur précédente ?

Le matériel fournit la connectivité physique par laquelle les données sont envoyées. Les différents protocoles de communication garantissent que les données sont envoyées ou reçues correctement afin de pouvoir être interprétées.

### Broches d’entrée/sortie à usage général (GPIO)

GPIO est un ensemble de broches que vous pouvez utiliser pour connecter du matériel à votre appareil IoT. Elles sont souvent disponibles sur les kits de développement IoT tels que le Raspberry Pi ou le Wio Terminal. Vous pouvez utiliser les différents protocoles de communication abordés dans cette section par l’intermédiaire des broches GPIO. Certaines broches GPIO fournissent une tension, généralement de 3,3 V ou 5 V ; certaines sont reliées à la masse, et d’autres peuvent être configurées par programmation pour envoyer une tension (sortie) ou recevoir une tension (entrée).

> 💁 Un circuit électrique doit relier une tension à la masse par l’intermédiaire du circuit que vous utilisez. Vous pouvez considérer la tension comme la borne positive (+ve) d’une pile et la masse comme sa borne négative (-ve).

Vous pouvez utiliser directement les broches GPIO avec certains capteurs et actionneurs numériques lorsque seules les valeurs marche et arrêt vous intéressent : marche correspond à un niveau haut, arrêt à un niveau bas. Voici quelques exemples :

* Bouton. Vous pouvez relier un bouton entre une broche 5 V et une broche configurée en entrée. Lorsque vous appuyez sur le bouton, il ferme un circuit entre la broche 5 V et la broche d’entrée, en passant par le bouton. Dans le code, vous pouvez lire la tension sur la broche d’entrée ; si elle est élevée (5 V), le bouton est enfoncé ; si elle est basse (0 V), le bouton ne l’est pas. N’oubliez pas que la tension elle-même n’est pas lue : vous obtenez plutôt un signal numérique de 1 ou de 0 selon que la tension dépasse ou non un seuil.

    ![Un bouton reçoit 5 volts. Lorsqu’il n’est pas enfoncé, il renvoie 0 volt, soit 0 ; lorsqu’il est enfoncé, il renvoie 5 volts, soit 1](../../../../../translated_images/fr/button-with-digital.3749edea8eb885af.webp)

* LED. Vous pouvez relier une LED entre une broche de sortie et une broche de masse (en utilisant une résistance, sinon vous risquez de griller la LED). Dans le code, vous pouvez régler la broche de sortie sur un niveau haut ; elle enverra alors 3,3 V, créant ainsi un circuit entre la broche 3,3 V, la LED et la broche de masse. La LED s’allumera.

    ![Une LED reçoit un signal de 0 (3,3 V), ce qui l’allume. Si elle reçoit 0 (0 V), elle reste éteinte.](../../../../../translated_images/fr/led-digital-control.13b9be14077ea49f.webp)

Pour les capteurs plus évolués, vous pouvez utiliser les broches GPIO pour envoyer et recevoir directement des données numériques avec des capteurs et des actionneurs numériques, ou par l’intermédiaire de cartes contrôleurs dotées d’ADC et de DAC pour communiquer avec des capteurs et des actionneurs analogiques.

> 💁 Si vous utilisez un Raspberry Pi pour ces travaux pratiques, le Grove Base Hat comporte du matériel qui convertit les signaux des capteurs analogiques en signaux numériques à envoyer par GPIO.

✅ Si votre appareil IoT est équipé de broches GPIO, repérez-les et trouvez un schéma indiquant quelles broches fournissent une tension, sont reliées à la masse ou sont programmables.

### Broches analogiques

Certains appareils, comme les appareils Arduino, sont dotés de broches analogiques. Elles sont semblables aux broches GPIO, mais au lieu de ne prendre en charge qu’un signal numérique, elles possèdent un ADC qui convertit les plages de tension en valeurs numériques. Habituellement, l’ADC a une résolution de 10 bits, ce qui signifie qu’il convertit les tensions en une valeur comprise entre 0 et 1 023.

Par exemple, sur une carte 3,3 V, si le capteur renvoie 3,3 V, la valeur obtenue sera 1 023. Si la tension renvoyée est de 1,65 V, la valeur obtenue sera 511.

![Un capteur d’humidité du sol envoie 3,3 V et renvoie 1,65 V, soit une valeur de 511](../../../../../translated_images/fr/analog-sensor-voltage.3b6f315392247399.webp)

> 💁 Dans le projet veilleuse - leçon 3, le capteur de lumière renvoyait une valeur comprise entre 0 et 1 023. Si vous utilisez un Wio Terminal, le capteur était connecté à une broche analogique. Si vous utilisez un Raspberry Pi, le capteur était connecté à une broche analogique sur le base hat, doté d’un ADC intégré pour communiquer par GPIO. L’appareil virtuel était configuré pour envoyer une valeur comprise entre 0 et 1 023 afin de simuler une broche analogique.

Les capteurs d’humidité du sol reposent sur des tensions. Ils utiliseront donc des broches analogiques et fourniront des valeurs comprises entre 0 et 1 023.

### Circuit inter-intégré  (I<sup>2</sup>C)

I<sup>2</sup>C, prononcé *I-carré-C*, est un protocole multi-contrôleur et multi-périphérique, dans lequel tout appareil connecté peut jouer le rôle de contrôleur ou de périphérique en communiquant sur le bus I<sup>2</sup>C (nom donné à un système de communication qui transfère des données). Les données sont envoyées sous forme de paquets adressés, chaque paquet contenant l’adresse de l’appareil connecté auquel il est destiné.

> 💁 Ce modèle était auparavant désigné par les termes maître/esclave, mais cette terminologie est abandonnée en raison de son association à l’esclavage. La [Open Source Hardware Association a adopté les termes contrôleur/périphérique](https://www.oshwa.org/a-resolution-to-redefine-spi-signal-names/), mais vous pouvez encore rencontrer des références à l’ancienne terminologie.

Les appareils ont une adresse utilisée lorsqu’ils se connectent au bus I<sup>2</sup>C. Cette adresse est généralement codée en dur dans l’appareil. Par exemple, chaque type de capteur Grove de Seeed possède la même adresse : tous les capteurs de lumière ont la même adresse, et tous les boutons ont une adresse différente de celle des capteurs de lumière. Certains appareils permettent de modifier leur adresse en changeant les réglages des cavaliers ou en soudant des broches entre elles.

Le bus I<sup>2</sup>C est composé de 2 fils principaux et de 2 fils d’alimentation :

| Fil | Nom | Description |
| ---- | --------- | ----------- |
| SDA | Données série | Ce fil permet d’envoyer des données entre les appareils. |
| SCL | Horloge série | Ce fil envoie un signal d’horloge à une fréquence définie par le contrôleur. |
| VCC | Alimentation commune | Alimentation des appareils. Ce fil est relié aux fils SDA et SCL pour les alimenter par l’intermédiaire d’une résistance de rappel qui désactive le signal lorsqu’aucun appareil ne joue le rôle de contrôleur. |
| GND | Masse | Cette broche fournit une masse commune au circuit électrique. |

![Bus I2C avec 3 appareils connectés aux fils SDA et SCL et partageant un fil de masse commun](../../../../../translated_images/fr/i2c.83da845dde02256b.webp)

Pour envoyer des données, un appareil émet une condition de démarrage afin d’indiquer qu’il est prêt à envoyer des données. Il devient alors le contrôleur. Le contrôleur envoie ensuite l’adresse de l’appareil avec lequel il souhaite communiquer, ainsi que l’indication qu’il veut lire ou écrire des données. Une fois les données transmises, le contrôleur envoie une condition d’arrêt pour indiquer qu’il a terminé. Un autre appareil peut alors devenir contrôleur et envoyer ou recevoir des données.

Le bus I<sup>2</sup>C est soumis à des limites de vitesse et propose 3 modes fonctionnant à des vitesses fixes. Le plus rapide est le mode haute vitesse, dont le débit maximal est de 3,4 Mbps (mégabits par seconde), bien que très peu d’appareils prennent cette vitesse en charge. Le Raspberry Pi, par exemple, est limité au mode rapide à 400 Kbps (kilobits par seconde). Le mode standard fonctionne à 100 Kbps.

> 💁 Si vous utilisez un Raspberry Pi avec un Grove Base hat comme matériel IoT, vous pourrez voir sur la carte plusieurs prises I<sup>2</sup>C que vous pouvez utiliser pour communiquer avec des capteurs I<sup>2</sup>C. Les capteurs Grove analogiques utilisent également I<sup>2</sup>C avec un ADC pour envoyer des valeurs analogiques sous forme de données numériques. Ainsi, le capteur de lumière que vous avez utilisé simulait une broche analogique, dont la valeur était envoyée via I<sup>2</sup>C, car le Raspberry Pi ne prend en charge que les broches numériques.

### Récepteur-émetteur asynchrone universel (UART)

L'UART implique des circuits physiques qui permettent à deux appareils de communiquer. Chaque appareil possède 2 broches de communication : émission (Tx) et réception (Rx). La broche Tx du premier appareil est connectée à la broche Rx du second, et la broche Tx du second appareil est connectée à la broche Rx du premier. Cela permet d'envoyer des données dans les deux sens.

* L'appareil 1 transmet des données depuis sa broche Tx, qui sont reçues par l'appareil 2 sur sa broche Rx
* L'appareil 1 reçoit des données sur sa broche Rx, transmises par l'appareil 2 depuis sa broche Tx

![UART avec la broche Tx d'une puce connectée à la broche Rx d'une autre, et vice versa](../../../../../translated_images/fr/uart.d0dbd3fb9e3728c6.webp)

> 🎓 Les données sont envoyées bit par bit, ce que l'on appelle la communication *série*. La plupart des systèmes d'exploitation et des microcontrôleurs disposent de *ports série*, c'est-à-dire de connexions capables d'envoyer et de recevoir des données série, accessibles à votre code.

Les appareils UART ont un [débit en bauds](https://wikipedia.org/wiki/Symbol_rate) (également appelé débit de symboles), qui correspond à la vitesse à laquelle les données sont envoyées et reçues en bits par seconde. Un débit en bauds courant est de 9 600, ce qui signifie que 9 600 bits (0 et 1) de données sont envoyés chaque seconde.

L'UART utilise des bits de départ et d'arrêt : il envoie un bit de départ pour indiquer qu'il va envoyer un octet (8 bits) de données, puis un bit d'arrêt après l'envoi des 8 bits.

La vitesse de l'UART dépend du matériel, mais même les implémentations les plus rapides ne dépassent pas 6,5 Mbps (mégabits par seconde, ou millions de bits, 0 ou 1, envoyés par seconde).

Vous pouvez utiliser l'UART via les broches GPIO : vous pouvez configurer une broche en Tx et une autre en Rx, puis les connecter à un autre appareil.

> 💁 Si vous utilisez un Raspberry Pi avec un Grove Base hat comme matériel IoT, vous pourrez voir sur la carte une prise UART que vous pouvez utiliser pour communiquer avec les capteurs utilisant le protocole UART.

### Interface périphérique série (SPI)

SPI est conçu pour communiquer sur de courtes distances, par exemple lorsqu'un microcontrôleur communique avec un périphérique de stockage tel qu'une mémoire flash. Il repose sur un modèle contrôleur/périphérique, dans lequel un contrôleur unique (généralement le processeur de l'appareil IoT) interagit avec plusieurs périphériques. Le contrôleur gère tout en sélectionnant un périphérique et en lui envoyant des données ou en lui en demandant.

> 💁 Comme pour I<sup>2</sup>C, les termes contrôleur et périphérique ont été adoptés récemment. Il est donc possible que vous voyiez encore les anciens termes utilisés.

Les contrôleurs SPI utilisent 3 fils, auxquels s'ajoute 1 fil par périphérique. Les périphériques utilisent 4 fils. Ces fils sont :

| Fil | Nom | Description |
| ---- | --------- | ----------- |
| COPI | Sortie du contrôleur, entrée du périphérique | Ce fil sert à envoyer des données du contrôleur au périphérique. |
| CIPO | Entrée du contrôleur, sortie du périphérique | Ce fil sert à envoyer des données du périphérique au contrôleur. |
| SCLK | Horloge série | Ce fil envoie un signal d'horloge à une fréquence définie par le contrôleur. |
| CS   | Sélection de puce | Le contrôleur possède plusieurs fils, un par périphérique, et chaque fil est connecté au fil CS du périphérique correspondant. |

![SPI avec un contrôleur et deux périphériques](../../../../../translated_images/fr/spi.297431d6f98b386b.webp)

Le fil CS sert à activer un périphérique à la fois, les communications passant par les fils COPI et CIPO. Lorsque le contrôleur doit changer de périphérique, il désactive le fil CS connecté au périphérique actuellement actif, puis active le fil connecté au périphérique avec lequel il souhaite communiquer.

SPI est *bidirectionnel simultané*, ce qui signifie que le contrôleur peut envoyer et recevoir des données en même temps depuis un même périphérique à l'aide des fils COPI et CIPO. SPI utilise un signal d'horloge sur le fil SCLK pour synchroniser les appareils. Ainsi, contrairement à l'envoi direct via UART, il n'a pas besoin de bits de départ et d'arrêt.

Il n'existe pas de limites de vitesse définies pour SPI, et les implémentations peuvent souvent transmettre plusieurs mégaoctets de données par seconde.

Les kits de développement IoT prennent souvent en charge SPI sur certaines broches GPIO. Par exemple, sur un Raspberry Pi, vous pouvez utiliser les broches GPIO 19, 21, 23, 24 et 26 pour SPI.

### Sans fil

Certains capteurs peuvent communiquer à l'aide de protocoles sans fil standard, tels que Bluetooth (principalement Bluetooth Low Energy, ou BLE), LoRaWAN (un protocole de réseau basse consommation à **Lo**ng **Ra**nge, ou longue portée) ou Wi-Fi. Ceux-ci permettent d'utiliser des capteurs distants qui ne sont pas physiquement connectés à un appareil IoT.

Les capteurs d'humidité du sol commerciaux en sont un exemple. Ils mesurent l'humidité du sol d'un champ, puis envoient les données via LoRaWan à un appareil passerelle, qui les traite ou les transmet sur Internet. Cela permet d'éloigner le capteur de l'appareil IoT qui gère les données, réduisant ainsi la consommation d'énergie et le besoin de grands réseaux Wi-Fi ou de longs câbles.

Le BLE est populaire pour les capteurs avancés, tels que les bracelets d'activité portés au poignet. Ceux-ci combinent plusieurs capteurs et envoient les données des capteurs à un appareil IoT, sous la forme de votre téléphone, via BLE.

✅ Avez-vous des capteurs Bluetooth sur vous, chez vous ou dans votre école ? Il peut s'agir de capteurs de température, de présence, de suivi d'appareils ou d'appareils de suivi de la condition physique.

Zigbee est une méthode populaire de connexion des appareils commerciaux. Zigbee utilise le Wi-Fi pour former des réseaux maillés entre les appareils, où chaque appareil se connecte au plus grand nombre possible d'appareils à proximité, créant un grand nombre de connexions comme une toile d'araignée. Lorsqu'un appareil souhaite envoyer un message sur Internet, il peut l'envoyer aux appareils les plus proches, qui le retransmettent à d'autres appareils voisins, et ainsi de suite, jusqu'à ce qu'il atteigne un coordinateur qui peut l'envoyer sur Internet.

> 🐝 Le nom Zigbee fait référence à la danse frétillante des abeilles après leur retour à la ruche.

## Mesurer le niveau d'humidité du sol

Vous pouvez mesurer le niveau d'humidité du sol à l'aide d'un capteur d'humidité du sol, d'un appareil IoT et d'une plante d'intérieur ou d'une parcelle de terre à proximité.

### Tâche - mesurer l'humidité du sol

Suivez le guide correspondant pour mesurer l'humidité du sol à l'aide de votre appareil IoT :

* [Arduino - Wio Terminal](wio-terminal-soil-moisture.md)
* [Ordinateur monocarte - Raspberry Pi](pi-soil-moisture.md)
* [Ordinateur monocarte - Appareil virtuel](virtual-device-soil-moisture.md)

## Étalonnage des capteurs

Les capteurs s'appuient sur la mesure de propriétés électriques telles que la résistance ou la capacité.

> 🎓 La résistance, mesurée en ohms (Ω), correspond à l'opposition au passage du courant électrique dans un matériau. Lorsqu'une tension est appliquée à un matériau, l'intensité du courant qui le traverse dépend de la résistance du matériau. Pour en savoir plus, consultez la [page sur la résistance électrique sur Wikipédia](https://wikipedia.org/wiki/Electrical_resistance_and_conductance).

> 🎓 La capacité, mesurée en farads (F), est la capacité d'un composant ou d'un circuit à recueillir et à stocker de l'énergie électrique. Pour en savoir plus sur la capacité, consultez la [page sur la capacité électrique sur Wikipédia](https://wikipedia.org/wiki/Capacitance).

Ces mesures ne sont pas toujours utiles : imaginez un capteur de température qui vous donne une mesure de 22,5 kΩ ! La valeur mesurée doit plutôt être convertie en une unité utile grâce à l'étalonnage, c'est-à-dire en faisant correspondre les valeurs mesurées à la grandeur mesurée afin de convertir les nouvelles mesures dans la bonne unité.

Certains capteurs sont préétalonnés. Par exemple, le capteur de température que vous avez utilisé lors de la leçon précédente était déjà étalonné pour pouvoir renvoyer une mesure de température en °C. À l'usine, le premier capteur fabriqué serait exposé à une gamme de températures connues, et sa résistance serait mesurée. Ces données serviraient ensuite à établir un calcul permettant de convertir la valeur mesurée en Ω (l'unité de résistance) en °C.

> 💁 La formule permettant de calculer la résistance à partir de la température s'appelle l'[équation de Steinhart–Hart](https://wikipedia.org/wiki/Steinhart–Hart_equation).

### Étalonnage d'un capteur d'humidité du sol

L'humidité du sol se mesure à l'aide de la teneur en eau gravimétrique ou volumétrique.

* La teneur gravimétrique correspond au poids d'eau dans une unité de poids de sol mesurée, exprimé en kilogrammes d'eau par kilogramme de sol sec
* La teneur volumétrique correspond au volume d'eau dans une unité de volume de sol mesurée, exprimé en mètres cubes d'eau par mètre cube de sol sec

> 🇺🇸 Pour les Américains, en raison de la cohérence des unités, ces valeurs peuvent être exprimées en livres plutôt qu'en kilogrammes, ou en pieds cubes plutôt qu'en mètres cubes.

Les capteurs d'humidité du sol mesurent la résistance ou la capacité électrique. Ces valeurs varient non seulement en fonction de l'humidité du sol, mais aussi de son type, car les composants du sol peuvent modifier ses caractéristiques électriques. Idéalement, les capteurs devraient être étalonnés, c'est-à-dire que leurs mesures devraient être relevées et comparées à des mesures obtenues par une méthode plus scientifique. Par exemple, un laboratoire peut calculer l'humidité gravimétrique du sol à partir d'échantillons prélevés plusieurs fois par an dans un champ donné. Ces valeurs servent alors à étalonner le capteur, en faisant correspondre ses relevés à l'humidité gravimétrique du sol.

![Un graphique de la tension en fonction de la teneur en humidité du sol](../../../../../translated_images/fr/soil-moisture-to-voltage.df86d80cda158700.webp)

Le graphique ci-dessus montre comment étalonner un capteur. La tension est relevée pour un échantillon de sol, qui est ensuite mesuré en laboratoire en comparant son poids humide à son poids sec (en mesurant son poids humide, puis en le séchant dans un four et en mesurant son poids sec). Après avoir effectué quelques relevés, il est possible de les reporter sur un graphique et d'ajuster une droite aux points. Cette droite peut ensuite servir à convertir les relevés du capteur d'humidité du sol pris par un appareil IoT en mesures réelles de l'humidité du sol.

💁 Pour les capteurs d'humidité du sol résistifs, la tension augmente avec l'humidité du sol. Pour les capteurs d'humidité du sol capacitifs, la tension diminue lorsque l'humidité du sol augmente. Leurs graphiques seraient donc descendants et non ascendants.

![Une valeur d'humidité du sol interpolée à partir du graphique](../../../../../translated_images/fr/soil-moisture-to-voltage-with-reading.681cb3e1f8b68caf.webp)

Le graphique ci-dessus montre une mesure de tension provenant d'un capteur d'humidité du sol. En la reportant sur la droite du graphique, il est possible de calculer l'humidité réelle du sol.

Cette méthode signifie que l'agriculteur n'a besoin d'effectuer que quelques mesures en laboratoire pour un champ. Il peut ensuite utiliser des appareils IoT pour mesurer l'humidité du sol, ce qui réduit considérablement le temps nécessaire aux mesures.

---

## 🚀 Défi

Les capteurs d'humidité du sol résistifs et capacitifs présentent plusieurs différences. Quelles sont-elles, et lequel de ces types (le cas échéant) est le mieux adapté à un agriculteur ? La réponse change-t-elle entre les pays en développement et les pays développés ?

## Quiz de fin de cours

[Quiz de fin de cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/12)

## Révision et autoformation

Renseignez-vous sur le matériel et les protocoles utilisés par les capteurs et les actionneurs :

* [Page Wikipédia sur GPIO](https://wikipedia.org/wiki/General-purpose_input/output)
* [Page Wikipédia sur UART](https://wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter)
* [Page Wikipédia sur SPI](https://wikipedia.org/wiki/Serial_Peripheral_Interface)
* [Page Wikipédia sur I<sup>2</sup>C](https://wikipedia.org/wiki/I²C)
* [Page Wikipédia sur Zigbee](https://wikipedia.org/wiki/Zigbee)

## Devoir

[Étalonnez votre capteur](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->