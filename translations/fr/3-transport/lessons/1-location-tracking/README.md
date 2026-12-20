# Suivi de localisation

![Vue d’ensemble de cette leçon sous forme de sketchnote](../../../../../translated_images/fr/lesson-11.9fddbac4b664c6d5.webp)

> Sketchnote réalisée par [Nitya Narasimhan](https://github.com/nitya). Cliquez sur l’image pour l’agrandir.

## Quiz de pré-cours

[Quiz de pré-cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/21)

## Introduction

Pour acheminer des aliments d’un agriculteur à un consommateur, il faut notamment charger des caisses de produits frais sur des camions, des navires, des avions ou d’autres véhicules de transport commercial, puis livrer les aliments quelque part, directement à un client ou dans un centre ou un entrepôt où ils seront traités. L’ensemble du processus, de la ferme au consommateur, fait partie d’un processus appelé *chaîne d’approvisionnement*. La vidéo ci-dessous, réalisée par la W. P. Carey School of Business de l’Arizona State University, explique plus en détail le concept de chaîne d’approvisionnement et sa gestion.

[![Qu’est-ce que la gestion de la chaîne d’approvisionnement ? Vidéo de la W. P. Carey School of Business de l’Arizona State University](https://img.youtube.com/vi/Mi1QBxVjZAw/0.jpg)](https://www.youtube.com/watch?v=Mi1QBxVjZAw)

> 🎥 Cliquez sur l’image ci-dessus pour regarder une vidéo

L’ajout d’appareils IoT peut considérablement améliorer votre chaîne d’approvisionnement, en vous permettant de savoir où se trouvent les articles, de mieux planifier le transport et la manutention des marchandises, et de réagir plus rapidement aux problèmes.

Lorsqu’on gère un parc de véhicules comme des camions, il est utile de savoir où se trouve chaque véhicule à un moment donné. Les véhicules peuvent être équipés de capteurs GPS qui transmettent leur position aux systèmes IoT. Les propriétaires peuvent ainsi localiser les véhicules, voir l’itinéraire qu’ils ont emprunté et savoir quand ils arriveront à destination. La plupart des véhicules circulent hors de portée du Wi-Fi et utilisent donc les réseaux cellulaires pour envoyer ce type de données. Parfois, le capteur GPS est intégré à des appareils IoT plus complexes, comme les journaux de bord électroniques. Ces appareils enregistrent la durée pendant laquelle un camion est en route afin de vérifier que les conducteurs respectent les lois locales sur le temps de travail.

Dans cette leçon, vous apprendrez à suivre la position d’un véhicule à l’aide d’un système de positionnement mondial (GPS) capteur.

Dans cette leçon, nous aborderons les sujets suivants :

* [Véhicules connectés](#connected-vehicles)
* [Coordonnées géospatiales](#geospatial-coordinates)
* [Systèmes de positionnement mondial (GPS)](#global-positioning-systems-gps)
* [Lire les données d’un capteur GPS](#read-gps-sensor-data)
* [Données GPS NMEA](#nmea-gps-data)
* [Décoder les données d’un capteur GPS](#decode-gps-sensor-data)

## Véhicules connectés

L’IoT transforme le transport des marchandises en créant des flottes de *véhicules connectés*. Ces véhicules sont connectés à des systèmes informatiques centraux qui transmettent des informations sur leur position ainsi que les données d’autres capteurs. Une flotte de véhicules connectés présente de nombreux avantages :

* Suivi de la position : vous pouvez localiser un véhicule à tout moment, ce qui vous permet de :

  * Recevoir des alertes lorsqu’un véhicule est sur le point d’arriver à destination afin de préparer une équipe au déchargement
  * Localiser les véhicules volés
  * Combiner les données de position et d’itinéraire avec les informations sur la circulation pour réacheminer les véhicules en cours de trajet
  * Respecter les obligations fiscales. Certains pays taxent les véhicules en fonction du nombre de kilomètres parcourus sur les routes publiques (comme [la RUC de Nouvelle-Zélande](https://www.nzta.govt.nz/vehicles/licensing-rego/road-user-charges/)), donc savoir si un véhicule circule sur des routes publiques ou privées facilite le calcul des taxes dues.
  * Savoir où envoyer des équipes de maintenance en cas de panne

* Télémétrie du conducteur : vérifier que les conducteurs respectent les limitations de vitesse, prennent les virages à une vitesse adaptée, freinent suffisamment tôt et efficacement, et conduisent en toute sécurité. Les véhicules connectés peuvent également être équipés de caméras pour enregistrer les incidents. Ces données peuvent être associées à l’assurance et permettre aux bons conducteurs de bénéficier de tarifs réduits.

* Respect des heures de conduite : s’assurer que les conducteurs ne conduisent que pendant le nombre d’heures autorisé par la loi, en fonction des heures auxquelles ils démarrent et arrêtent le moteur.

Ces avantages peuvent être combinés. Par exemple, le respect des heures de conduite peut être associé au suivi de la position afin de réacheminer les conducteurs s’ils ne peuvent pas atteindre leur destination dans le temps de conduite autorisé. On peut aussi associer ces données à d’autres mesures de télémétrie propres au véhicule, comme la température relevée dans les camions réfrigérés, afin de réacheminer les véhicules si leur itinéraire actuel risque de ne pas permettre de conserver les marchandises à la bonne température.

> 🎓 La logistique consiste à transporter des marchandises d’un endroit à un autre, par exemple d’une ferme à un supermarché en passant par un ou plusieurs entrepôts. Un agriculteur met des tomates en caisse, qui sont ensuite chargées dans un camion et livrées à un entrepôt central. Elles sont alors chargées dans un deuxième camion, qui peut transporter plusieurs types de produits frais, puis livrées à un supermarché.

Le GPS est le composant essentiel du suivi des véhicules : ces capteurs peuvent déterminer leur position partout sur Terre. Dans cette leçon, vous apprendrez à utiliser un capteur GPS, en commençant par découvrir comment définir un emplacement sur Terre.

## Coordonnées géospatiales

Les coordonnées géospatiales servent à définir des points à la surface de la Terre, tout comme des coordonnées permettent de dessiner un pixel sur un écran d’ordinateur ou de positionner des points de broderie. Un point est défini par une paire de coordonnées. Par exemple, le campus Microsoft de Redmond, dans l’État de Washington, aux États-Unis, se trouve aux coordonnées 47.6423109, -122.1390293.

### Latitude et longitude

La Terre est une sphère, c’est-à-dire un cercle en trois dimensions. C’est pourquoi les points sont définis en la divisant en 360 degrés, comme pour la géométrie des cercles. La latitude mesure le nombre de degrés du nord au sud, tandis que la longitude mesure le nombre de degrés d’est en ouest.

> 💁 Personne ne connaît vraiment la raison initiale pour laquelle les cercles sont divisés en 360 degrés. La page Wikipédia consacrée à l’ [angle (en degrés) explique](https://wikipedia.org/wiki/Degree_(angle)) certaines des raisons possibles.

![Lignes de latitude : 90° au pôle Nord, 45° à mi-chemin entre le pôle Nord et l’équateur, 0° à l’équateur, -45° à mi-chemin entre l’équateur et le pôle Sud, et -90° au pôle Sud](../../../../../translated_images/fr/latitude-lines.11d8d91dfb2014a5.webp)

La latitude se mesure à l’aide de lignes qui font le tour de la Terre et sont parallèles à l’équateur. Elles divisent les hémisphères Nord et Sud en deux parties de 90° chacune. L’équateur est à 0°, le pôle Nord à 90° — également appelé 90° Nord — et le pôle Sud à -90°, ou 90° Sud.

La longitude se mesure en degrés vers l’est et vers l’ouest. Le méridien d’origine, à 0° de longitude, est appelé *méridien de Greenwich*, et a été défini en 1884 comme une ligne allant du pôle Nord au pôle Sud et passant par l’ [Observatoire royal de Greenwich, en Angleterre](https://wikipedia.org/wiki/Royal_Observatory,_Greenwich).

![Lignes de longitude allant de -180° à l’ouest du méridien de Greenwich, à 0° sur le méridien de Greenwich, puis à 180° à l’est du méridien de Greenwich](../../../../../translated_images/fr/longitude-meridians.ab4ef1c91c064586.webp)

> 🎓 Un méridien est une ligne droite imaginaire qui va du pôle Nord au pôle Sud et forme un demi-cercle.

Pour mesurer la longitude d’un point, on mesure le nombre de degrés le long de l’équateur entre le méridien de Greenwich et le méridien qui passe par ce point. La longitude va de -180°, ou 180° Ouest, à 0° sur le méridien de Greenwich, puis à 180°, ou 180° Est. 180° et -180° désignent le même point, l’antiméridien ou le 180e méridien. Il s’agit du méridien situé à l’opposé du méridien de Greenwich, de l’autre côté de la Terre.

> 💁 Il ne faut pas confondre l’antiméridien avec la ligne internationale de changement de date. Celle-ci se trouve à peu près au même endroit, mais n’est pas une ligne droite et varie afin de contourner les frontières géopolitiques.

✅ Faites quelques recherches : essayez de trouver la latitude et la longitude de votre position actuelle.

### Degrés, minutes et secondes ou degrés décimaux

Traditionnellement, les mesures de latitude et de longitude étaient exprimées en système sexagésimal, ou en base 60, un système de numération utilisé par les anciens Babyloniens, qui ont effectué les premières mesures et consigné les premières données sur le temps et les distances. Vous utilisez probablement le système sexagésimal tous les jours sans même vous en rendre compte : les heures sont divisées en 60 minutes, et les minutes en 60 secondes.

La longitude et la latitude se mesurent en degrés, minutes et secondes ; une minute correspond à/60 d’un degré, et une seconde correspond à/60 minute.

Par exemple, à l’équateur :

* 1° de latitude équivaut à **111,3 kilomètres**
* 1 minute de latitude équivaut à 111,3/60 = **1,855 kilomètres**
* 1 seconde de latitude équivaut à 1,855/60 = **0,031 kilomètre**

Le symbole d’une minute est une apostrophe, et celui d’une seconde, un guillemet. Par exemple, 2 degrés, 17 minutes et 43 secondes s’écrivent 2°17'43". Les fractions de seconde s’écrivent en décimales : une demi-seconde s’écrit par exemple 0°0'0.5".

Les ordinateurs ne fonctionnent pas en base 60 ; lorsqu’on utilise des données GPS dans la plupart des systèmes informatiques, ces coordonnées sont donc exprimées en degrés décimaux. Par exemple, 2°17'43" équivaut à 2.295277. Le symbole du degré est généralement omis.

Les coordonnées d’un point sont toujours indiquées sous la forme `latitude, longitude`, donc, dans l’exemple précédent du campus Microsoft, situé aux coordonnées 47.6423109,-122.117198, on a :

* Une latitude de 47.6423109 (47.6423109 degrés au nord de l’équateur)
* Une longitude de -122.1390293 (122.1390293 degrés à l’ouest du méridien de Greenwich).

![Le campus Microsoft aux coordonnées 47.6423109,-122.117198](../../../../../translated_images/fr/microsoft-gps-location-world.a321d481b010f6ad.webp)

## Systèmes de positionnement mondial (GPS)

Les systèmes GPS utilisent plusieurs satellites en orbite autour de la Terre pour déterminer votre position. Vous avez probablement déjà utilisé un système GPS sans même le savoir : pour trouver votre position dans une application de cartographie sur votre téléphone, comme Apple Maps ou Google Maps ; pour voir où se trouve votre véhicule dans une application de VTC comme Uber ou Lyft ; ou encore avec un système de navigation par satellite (GPS) dans votre voiture.

> 🎓 Les satellites des systèmes de navigation par satellite sont des satellites GPS!

Les systèmes GPS fonctionnent grâce à des satellites qui transmettent chacun leur position actuelle et un horodatage précis. Ces signaux sont envoyés par ondes radio et détectés par une antenne du capteur GPS. Le capteur GPS détecte ces signaux et, à l’aide de l’heure actuelle, mesure le temps qu’a mis le signal pour parvenir du satellite jusqu’au capteur. Comme la vitesse des ondes radio est constante, le capteur GPS peut utiliser l’horodatage transmis pour calculer la distance entre lui-même et le satellite. En combinant les données d’au moins trois satellites avec les positions transmises, le capteur GPS peut déterminer sa position sur Terre.

> 💁 Les capteurs GPS ont besoin d’antennes pour détecter les ondes radio. Les antennes intégrées aux camions et aux voitures équipés d’un GPS embarqué sont placées de façon à capter un bon signal, généralement sur le pare-brise ou le toit. Si vous utilisez un appareil GPS indépendant, comme un smartphone ou un appareil IoT, veillez à ce que l’antenne intégrée au système GPS ou au téléphone ait une vue dégagée du ciel, par exemple en fixant l’appareil sur votre pare-brise.

![En connaissant la distance entre le capteur et plusieurs satellites, on peut calculer la position](../../../../../translated_images/fr/gps-satellites.04acf1148fe25fbf.webp)

Les satellites GPS tournent autour de la Terre et ne restent pas à un point fixe au-dessus du capteur. Les données de position comprennent donc l’altitude au-dessus du niveau de la mer, ainsi que la latitude et la longitude.

Le GPS a autrefois été soumis à des restrictions de précision imposées par l’armée américaine, qui limitaient la précision à environ 5 mètres. Cette restriction a été levée en 2000, ce qui a permis d’atteindre une précision de 30 centimètres. Cette précision n’est pas toujours possible à cause des interférences avec les signaux.

✅ Si vous avez un smartphone, ouvrez l’application de cartographie et vérifiez la précision de votre position. Il se peut que votre téléphone ait besoin d’un peu de temps pour détecter plusieurs satellites et déterminer votre position avec plus de précision.

> 💁 Les satellites sont équipés d’horloges atomiques extrêmement précises, mais elles prennent 38 microsecondes de retard (0,0000038 seconde) par jour par rapport aux horloges atomiques terrestres, car le temps ralentit lorsque la vitesse augmente, comme le prédisent les théories de la relativité restreinte et générale d’Einstein. Les satellites se déplacent plus vite que la rotation de la Terre. Ce décalage a permis de confirmer les prédictions de la relativité restreinte et générale et doit être compensé dans la conception des systèmes GPS. Le temps s’écoule littéralement plus lentement sur un satellite GPS.

Les systèmes GPS ont été développés et déployés par plusieurs pays et unions politiques, notamment les États-Unis, la Russie, le Japon, l’Inde, l’Union européenne et la Chine. Les capteurs GPS modernes peuvent se connecter à la plupart de ces systèmes afin de déterminer une position plus rapidement et avec plus de précision.

> 🎓 Les groupes de satellites de chaque système sont appelés des constellations.

## Lire les données d’un capteur GPS

La plupart des capteurs GPS envoient les données GPS via UART.

> ⚠️ UART a été abordé dans le [projet 2, leçon 2](../../../2-farm/lessons/2-detect-soil-moisture/README.md#universal-asynchronous-receiver-transmitter-uart). Consultez à nouveau cette leçon si nécessaire.

Vous pouvez utiliser un capteur GPS sur votre appareil IoT pour obtenir des données GPS.

### Tâche : connecter un capteur GPS et lire les données GPS

Suivez le guide correspondant pour lire les données GPS à l’aide de votre appareil IoT :

* [Arduino - Wio Terminal](wio-terminal-gps-sensor.md)
* [Ordinateur monocarte - Raspberry Pi](pi-gps-sensor.md)
* [Ordinateur monocarte - appareil virtuel](virtual-device-gps-sensor.md)

## Données GPS NMEA

Lorsque vous avez exécuté votre code, vous avez peut-être vu dans la sortie ce qui pouvait sembler être du charabia. Il s’agit en fait de données GPS standard, et chaque élément a une signification.

Les capteurs GPS transmettent des données au moyen de messages NMEA, conformément à la norme NMEA 0183. NMEA est l’acronyme de l’ [Association nationale des fabricants d’électronique marine](https://www.nmea.org), un organisme professionnel basé aux États-Unis qui établit des normes de communication entre les équipements électroniques marins.

> 💁 Cette norme est propriétaire et se vend au moins US$2 000, mais suffisamment d’informations à son sujet sont dans le domaine public pour que la majeure partie de la norme ait été rétroconçue et puisse être utilisée dans des logiciels libres et d’autres codes non commerciaux.

Ces messages sont textuels. Chaque message se compose d’une *phrase* qui commence par un `$` caractère, suivi de 2 caractères indiquant la source du message ((par exemple, GP pour le système GPS des États-Unis, GN pour GLONASS, le système GPS russe)), puis de 3 caractères indiquant le type de message. Le reste du message est constitué de champs séparés par des virgules et se termine par un caractère de nouvelle ligne.

Voici quelques types de messages qui peuvent être reçus :

| Type | Description |
| ---- | ----------- |
| GGA | Données de position GPS, notamment la latitude, la longitude et l’altitude du capteur GPS, ainsi que le nombre de satellites visibles utilisés pour calculer cette position. |
| ZDA | Date et heure actuelles, y compris le fuseau horaire local |
| GSV | Détails des satellites visibles — c’est-à-dire des satellites dont le capteur GPS peut détecter les signaux |

> 💁 Les données GPS comportent des horodatages. Votre appareil IoT peut donc obtenir l’heure à partir d’un capteur GPS si nécessaire, au lieu de dépendre d’un serveur NTP ou d’une horloge interne en temps réel.

Le message GGA indique la position actuelle au format `(dd)dmm.mmmm` , accompagné d’un caractère unique indiquant la direction. Le `d` dans ce format correspond aux degrés, le `m` aux minutes, les secondes étant exprimées en fractions décimales de minute. Par exemple, 2°17'43" correspond à 217,716666667 — 2 degrés et 17,716666667 minutes.

Le caractère de direction peut être `N` ou `S` pour indiquer le nord ou le sud pour la latitude, et `E` ou `W` pour indiquer l’est ou l’ouest pour la longitude. Par exemple, une latitude de 2°17'43" aurait comme caractère de direction `N`, tandis qu’une latitude de -2°17'43" aurait comme caractère de direction `S`.

Par exemple, la phrase NMEA `$GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67`

* La partie correspondant à la latitude est `4738.538654,N`, ce qui correspond à 47,6423109 en degrés décimaux. `4738.538654` correspond à 47,6423109, et la direction est `N` (nord), la latitude est donc positive.

* La partie correspondant à la longitude est `12208.341758,W`, ce qui correspond à -122,1390293 en degrés décimaux. `12208.341758` correspond à 122,1390293°, et la direction est `W` (ouest), la longitude est donc négative.

## Décoder les données du capteur GPS

Plutôt que d’utiliser les données NMEA brutes, il est préférable de les décoder dans un format plus utile. Plusieurs bibliothèques open source peuvent vous aider à extraire des informations utiles des messages NMEA bruts.

### Tâche — décoder les données du capteur GPS

Suivez le guide pertinent pour décoder les données du capteur GPS à l’aide de votre appareil IoT :

* [Arduino — Wio Terminal](wio-terminal-gps-decode.md)
* [Ordinateur monocarte — Raspberry Pi/Appareil IoT virtuel](single-board-computer-gps-decode.md)

---

## 🚀 Défi

Écrivez votre propre décodeur NMEA! Au lieu de vous fier à des bibliothèques tierces pour décoder les phrases NMEA, pouvez-vous écrire votre propre décodeur pour extraire la latitude et la longitude des phrases NMEA ?

## Quiz de fin de cours

[Quiz de fin de cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/22)

## Révision et étude autonome

* Pour en savoir plus sur les coordonnées géospatiales, consultez la [page sur le système de coordonnées géographiques de Wikipédia](https://wikipedia.org/wiki/Geographic_coordinate_system).
* Renseignez-vous sur les méridiens d’origine d’autres corps célestes que la Terre sur la [page Wikipédia sur le méridien d’origine](https://wikipedia.org/wiki/Prime_meridian#Prime_meridian_on_other_planetary_bodies)
* Faites des recherches sur les différents systèmes GPS mis en place par les gouvernements et unions politiques du monde, notamment l’UE, le Japon, la Russie, l’Inde et les États-Unis.

## Devoir

[Étudiez d’autres données GPS](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->