# Déclencher la détection de la qualité des fruits à l’aide d’un capteur

![Aperçu de cette leçon sous forme de sketchnote](../../../../../translated_images/fr/lesson-18.92c32ed1d354caa5.webp)

> Sketchnote par [Nitya Narasimhan](https://github.com/nitya). Cliquez sur l’image pour l’afficher en plus grand.

## Quiz avant le cours

[Quiz avant le cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/35)

## Introduction

Une application IoT ne se limite pas à un seul appareil qui capture des données et les envoie vers le cloud. Le plus souvent, plusieurs appareils fonctionnent ensemble pour capturer des données du monde physique à l’aide de capteurs, prendre des décisions à partir de ces données et interagir avec le monde physique au moyen d’actionneurs ou de visualisations.

Dans cette leçon, vous en apprendrez davantage sur la conception d’architectures pour des applications IoT complexes, intégrant plusieurs capteurs et services cloud pour analyser et stocker des données, ainsi que sur la présentation d’une réponse via un actionneur. Vous apprendrez à concevoir un prototype de système de contrôle de la qualité des fruits, notamment à utiliser des capteurs de proximité pour déclencher l’application IoT et à définir l’architecture de ce prototype.

Dans cette leçon, nous aborderons les sujets suivants :

* [Concevoir l’architecture d’applications IoT complexes](#architect-complex-iot-applications)
* [Concevoir un système de contrôle de la qualité des fruits](#design-a-fruit-quality-control-system)
* [Déclencher le contrôle de la qualité des fruits à l’aide d’un capteur](#trigger-fruit-quality-checking-from-a-sensor)
* [Données utilisées par un détecteur de qualité des fruits](#data-used-for-a-fruit-quality-detector)
* [Utiliser des appareils de développement pour simuler plusieurs appareils IoT](#using-developer-devices-to-simulate-multiple-iot-devices)
* [Passer en production](#moving-to-production)

> 🗑 Il s’agit de la dernière leçon de ce projet. Après avoir terminé cette leçon et le devoir, n’oubliez pas de nettoyer vos services cloud. Vous aurez besoin de ces services pour terminer le devoir, alors veillez à le faire d’abord.
>
> Consultez [le guide de nettoyage de votre projet](../../../clean-up.md) si nécessaire, pour savoir comment procéder.

## Concevoir l’architecture d’applications IoT complexes

Les applications IoT sont composées de nombreux éléments, notamment différents types d’appareils et de services Internet.

Les applications IoT peuvent être décrites comme des *objets* (appareils) qui envoient des données générant des *informations utiles*. Ces *informations utiles* génèrent des *actions* visant à améliorer une entreprise ou un processus. Par exemple, un moteur est (l’objet) qui envoie des données de température. Ces données servent à évaluer si le moteur fonctionne comme prévu (l’information utile). Cette information sert à planifier de manière proactive les opérations de maintenance du moteur (l’action).

* Différents objets recueillent différents types de données.
* Les services IoT tirent des informations utiles de ces données, parfois en les enrichissant avec des données provenant d’autres sources.
* Ces informations utiles permettent de prendre des mesures, notamment de contrôler les actionneurs des appareils ou de visualiser les données.

### Architecture IoT de référence

![Une architecture IoT de référence](../../../../../translated_images/fr/iot-reference-architecture.2278b98b55c6d4e8.webp)

Le diagramme ci-dessus présente une architecture IoT de référence.

> 🎓 Une *architecture de référence* est un exemple d’architecture auquel vous pouvez vous référer lors de la conception de nouveaux systèmes. Dans le cas présent, si vous conceviez un nouveau système IoT, vous pourriez suivre cette architecture de référence en remplaçant les appareils et services par les vôtres, le cas échéant.

* **Objets** : appareils qui recueillent des données à l’aide de capteurs et peuvent interagir avec des services de périphérie pour interpréter ces données, par exemple des classificateurs d’images. Les données des appareils sont envoyées à un service IoT.
* **Informations utiles** : elles proviennent d’applications sans serveur ou de l’analyse de données stockées.
* **Actions** : commandes envoyées aux appareils ou visualisation des données pour aider les humains à prendre des décisions.

![Une architecture IoT de référence](../../../../../translated_images/fr/iot-reference-architecture-azure.0b8d2161af924cb1.webp)

Le diagramme ci-dessus présente certains des composants et services abordés dans ces leçons et montre comment ils s’articulent dans une architecture IoT de référence.

* **Objets** : vous avez écrit du code pour des appareils qui capture des données provenant de capteurs et analyse des images à l’aide de Custom Vision, exécuté à la fois dans le cloud et sur un appareil de périphérie. Ces données ont été envoyées à IoT Hub.
* **Informations utiles** : vous avez utilisé Azure Functions pour répondre aux messages envoyés à IoT Hub et stocké des données dans Azure Storage pour les analyser ultérieurement.
* **Actions** : vous avez contrôlé des actionneurs en fonction de décisions prises dans le cloud et de commandes envoyées aux appareils, et visualisé des données à l’aide d’Azure Maps.


✅ Pensez à d’autres appareils IoT que vous avez utilisés, comme les appareils électroménagers intelligents. Quels objets, informations utiles et actions sont associés à cet appareil et à son logiciel ?

Ce modèle peut être adapté à une échelle plus ou moins grande selon vos besoins, en ajoutant davantage d’appareils et de services.

### Données et sécurité

Lorsque vous définissez l’architecture de votre système, vous devez constamment prendre en compte les données et la sécurité.

* Quelles données votre appareil envoie-t-il et reçoit-il ?
* Comment ces données doivent-elles être sécurisées et protégées ?
* Comment l’accès à l’appareil et au service cloud doit-il être contrôlé ?

✅ Réfléchissez à la sécurité des données de vos appareils IoT. Quelle part de ces données est personnelle et doit rester privée, aussi bien pendant le transfert que lorsqu’elle est stockée ? Quelles données ne devraient pas être stockées ?

## Concevoir un système de contrôle de la qualité des fruits

Appliquons maintenant les notions d’objets, d’informations utiles et d’actions à notre détecteur de qualité des fruits afin de concevoir une application complète, de bout en bout.

Imaginez que l’on vous confie la création d’un détecteur de qualité des fruits destiné à une usine de transformation. Les fruits circulent sur un tapis roulant et, pour l’instant, les employés passent du temps à les vérifier à la main et à retirer les fruits pas encore mûrs à leur arrivée. Pour réduire les coûts, le propriétaire de l’usine souhaite automatiser ce processus.

✅ L’une des tendances liées à l’essor de l’IoT (et des technologies en général) est le remplacement des emplois manuels par des machines. Faites des recherches : combien d’emplois estime-t-on que l’IoT fera disparaître ? Combien de nouveaux emplois seront créés pour concevoir des appareils IoT ?

Vous devez créer un système qui détecte les fruits à leur arrivée sur le tapis roulant, les photographie et les examine à l’aide d’un modèle d’IA exécuté en périphérie. Les résultats sont ensuite envoyés dans le cloud pour y être stockés et, si le fruit n’est pas mûr, une notification est envoyée afin qu’il puisse être retiré.

|   |   |
| - | - |
| **Objets** | Détecteur de fruits à leur arrivée sur le tapis roulant<br>Caméra qui photographie et classe les fruits<br>Appareil de périphérie exécutant le classificateur<br>Appareil qui signale la présence de fruits pas encore mûrs |
| **Informations utiles** | Décider de vérifier la maturité du fruit<br>Stocker les résultats de la classification de maturité<br>Déterminer s’il faut signaler la présence de fruits pas encore mûrs |
| **Actions** | Envoyer une commande à un appareil pour photographier le fruit et l’examiner à l’aide d’un classificateur d’images<br>Envoyer une commande à un appareil pour signaler que le fruit n’est pas mûr |

### Prototyper votre application

![Une architecture IoT de référence pour le contrôle de la qualité des fruits](../../../../../translated_images/fr/iot-reference-architecture-fruit-quality.cc705f121c3b6fa7.webp)

Le diagramme ci-dessus présente une architecture de référence pour cette application prototype.

* Un appareil IoT doté d’un capteur de proximité détecte l’arrivée d’un fruit. Il envoie alors un message au cloud pour signaler qu’un fruit a été détecté.
* Une application sans serveur dans le cloud envoie une commande à un autre appareil pour qu’il prenne une photo et classe l’image.
* Un appareil IoT doté d’une caméra prend une photo et l’envoie à un classificateur d’images exécuté en périphérie. Les résultats sont ensuite envoyés au cloud.
* Une application sans serveur dans le cloud stocke ces informations pour les analyser ultérieurement et déterminer le pourcentage de fruits pas encore mûrs. Si un fruit n’est pas mûr, elle envoie une commande à un autre appareil IoT pour signaler sa présence aux employés de l’usine au moyen d’une LED.

> 💁 Cette application IoT pourrait être entièrement mise en œuvre sur un seul appareil, avec toute la logique intégrée pour lancer la classification des images et contrôler la LED. Elle pourrait utiliser IoT Hub uniquement pour suivre le nombre de fruits pas encore mûrs détectés et configurer l’appareil. Dans cette leçon, l’application est étendue afin de présenter les concepts utilisés dans les applications IoT à grande échelle.

Pour le prototype, vous mettrez tout cela en œuvre sur un seul appareil. Si vous utilisez un microcontrôleur, vous aurez besoin d’un appareil de périphérie distinct pour exécuter le classificateur d’images. Vous avez déjà appris la plupart des notions nécessaires à sa réalisation.

## Déclencher le contrôle de la qualité des fruits à l’aide d’un capteur

L’appareil IoT a besoin d’un déclencheur pour indiquer qu’un fruit est prêt à être classé. Pour cela, on peut mesurer la distance entre un capteur et le fruit afin de déterminer si celui-ci se trouve au bon endroit sur le tapis roulant.

![Les capteurs de proximité émettent des faisceaux laser vers des objets comme les bananes et mesurent le temps que met le faisceau à revenir](../../../../../translated_images/fr/proximity-sensor.f5cd752c77fb62fe.webp)

Les capteurs de proximité permettent de mesurer la distance entre le capteur et un objet. Ils émettent généralement un rayonnement électromagnétique, par exemple un faisceau laser ou de la lumière infrarouge, puis détectent le rayonnement réfléchi par un objet. Le temps écoulé entre l’émission du faisceau laser et le retour du signal permet de calculer la distance jusqu’au capteur.

> 💁 Vous avez probablement déjà utilisé des capteurs de proximité sans le savoir. La plupart des smartphones éteignent l’écran lorsque vous les portez à votre oreille pour éviter que votre lobe ne mette fin à l’appel par inadvertance. Cette fonction repose sur un capteur de proximité qui détecte un objet près de l’écran pendant un appel et désactive les fonctions tactiles jusqu’à ce que le téléphone soit à une certaine distance.

### Tâche : déclencher la détection de la qualité des fruits à l’aide d’un capteur de distance

Suivez le guide correspondant pour utiliser un capteur de proximité afin de détecter un objet avec votre appareil IoT :

* [Arduino - Wio Terminal](wio-terminal-proximity.md)
* [Ordinateur monocarte - Raspberry Pi](pi-proximity.md)
* [Ordinateur monocarte - appareil virtuel](virtual-device-proximity.md)

## Données utilisées par un détecteur de qualité des fruits

Le détecteur de fruits prototype comporte plusieurs composants qui communiquent entre eux.

![Les composants qui communiquent entre eux](../../../../../translated_images/fr/fruit-quality-detector-message-flow.adf2a65da8fd8741.webp)

* Un capteur de proximité mesure la distance jusqu’à un fruit et envoie cette information à IoT Hub
* La commande de contrôle de la caméra, envoyée par IoT Hub à l’appareil qui en est équipé
* Les résultats de la classification de l’image, envoyés à IoT Hub
* La commande de contrôle d’une LED, envoyée par IoT Hub à l’appareil qui en est équipé pour signaler qu’un fruit n’est pas mûr

Il est préférable de définir la structure de ces messages à l’avance, avant de développer l’application.

> 💁 Presque tous les développeurs expérimentés ont passé, à un moment de leur carrière, des heures, des jours, voire des semaines à rechercher des bogues causés par des différences entre les données envoyées et les données attendues.

Par exemple, si vous envoyez des informations sur la température, comment définiriez-vous le JSON ? Vous pourriez avoir un champ appelé `temperature`ou utiliser l’abréviation courante `temp`.

```json
{
    "temperature": 20.7
}
```

par rapport à :

```json
{
    "temp": 20.7
}
```

Vous devez également tenir compte des unités : la température est-elle exprimée en °C ou en °F ? Si vous mesurez la température avec un appareil grand public et que vous en modifiez les unités d’affichage, vous devez vous assurer que les unités envoyées au cloud restent cohérentes.

✅ Faites des recherches : comment des problèmes d’unités ont-ils provoqué le crash de $la sonde Mars Climate Orbiter de 125 millions de dollars ?

Réfléchissez aux données envoyées par le détecteur de qualité des fruits. Comment définiriez-vous chaque message ? Où analyseriez-vous les données et prendriez-vous les décisions concernant les données à envoyer ?

Par exemple, pour déclencher la classification de l’image à l’aide du capteur de proximité : l’appareil IoT mesure la distance, mais où la décision est-elle prise ? L’appareil décide-t-il que le fruit est assez proche et envoie-t-il un message à IoT Hub pour déclencher la classification ? Ou envoie-t-il les mesures de proximité et laisse-t-il IoT Hub prendre la décision ?

La réponse à ce type de questions est : cela dépend. Chaque cas d’utilisation est différent. En tant que développeur IoT, vous devez donc comprendre le système que vous concevez, son utilisation et les données détectées.

* Si la décision est prise par IoT Hub, vous devez envoyer plusieurs mesures de distance.
* Si vous envoyez trop de messages, le coût d’IoT Hub augmente, tout comme la bande passante nécessaire à vos appareils IoT (en particulier dans une usine qui compte des millions d’appareils). Cela peut également ralentir votre appareil.
* Si vous prenez la décision sur l’appareil, vous devrez prévoir un moyen de le configurer afin d’affiner le réglage de la machine.

## Utiliser des appareils de développement pour simuler plusieurs appareils IoT

Pour créer votre prototype, vous devrez faire jouer à votre kit de développement IoT le rôle de plusieurs appareils, en envoyant des données de télémétrie et en répondant aux commandes.

### Simuler plusieurs appareils IoT sur un Raspberry Pi ou du matériel IoT virtuel

Avec un ordinateur monocarte comme le Raspberry Pi, vous pouvez exécuter plusieurs applications à la fois. Cela vous permet de simuler plusieurs appareils IoT en créant plusieurs applications, une par « appareil IoT ». Vous pouvez, par exemple, mettre en œuvre chaque appareil dans un fichier Python distinct et exécuter les fichiers dans des sessions de terminal différentes.

> 💁 Gardez à l’esprit que certains composants matériels ne fonctionneront pas s’ils sont utilisés simultanément par plusieurs applications.

### Simuler plusieurs appareils sur un microcontrôleur

La simulation de plusieurs appareils est plus complexe sur les microcontrôleurs. Contrairement aux ordinateurs monocartes, ils ne permettent pas d’exécuter plusieurs applications à la fois. Vous devez inclure toute la logique de chaque appareil IoT dans une seule application.

Voici quelques suggestions pour faciliter ce processus :

* Créez une ou plusieurs classes par appareil IoT, par exemple des classes nommées `DistanceSensor`, `ClassifierCamera`, `LEDController`. Chacune peut avoir ses propres `setup` et `loop` appelées par la fonction principale `setup` et `loop` fonctions.
* Gérez les commandes en un seul endroit et dirigez-les vers la classe de l’appareil concerné, selon les besoins.
* Dans la fonction principale `loop` , vous devrez tenir compte du rythme de traitement de chaque appareil. Par exemple, si une classe d’appareil doit traiter des données toutes les 10 secondes et une autre toutes les secondes, alors, dans votre `loop` , utilisez un délai d’une seconde. Chaque appel à `loop` déclenche le code correspondant à l’appareil qui doit traiter des données chaque seconde. Utilisez un compteur pour compter chaque boucle et traiter l’autre appareil lorsque le compteur atteint 10 (puis réinitialisez le compteur).

## Passage à la production

Le prototype servira de base au système final de production. Voici quelques différences possibles lors du passage à la production :

* Composants renforcés : utiliser du matériel conçu pour résister au bruit, à la chaleur, aux vibrations et aux contraintes d’une usine.
* Utilisation de communications internes : certains composants communiqueraient directement entre eux, en évitant le détour par le cloud, et n’enverraient les données au cloud que pour y être stockées. La manière de procéder dépend de la configuration de l’usine : les communications peuvent être directes ou une partie du service IoT peut être exécutée en périphérie au moyen d’une passerelle.
* Options de configuration : chaque usine et chaque cas d’utilisation sont différents, le matériel doit donc pouvoir être configuré. Par exemple, le capteur de proximité peut devoir détecter différents fruits à différentes distances. Au lieu de coder en dur la distance à laquelle la classification se déclenche, il faudrait pouvoir la configurer via le cloud, par exemple à l’aide d’un jumeau d’appareil
* Retrait automatisé des fruits : au lieu d’une LED signalant qu’un fruit n’est pas mûr, des appareils automatisés le retireraient.

✅ Faites quelques recherches : de quelles autres façons les appareils de production différeraient-ils des kits de développement ?

---

## 🚀 Défi

Dans cette leçon, vous avez découvert certains des concepts à connaître pour concevoir l’architecture d’un système IoT. Repensez aux projets précédents. Comment s’intégreraient-ils dans l’architecture de référence présentée ci-dessus ?

Choisissez l’un des projets réalisés jusqu’à présent et imaginez la conception d’une solution plus complexe qui réunirait plusieurs fonctionnalités allant au-delà de celles abordées dans les projets. Dessinez l’architecture et réfléchissez à tous les appareils et services dont vous auriez besoin.

Par exemple : un dispositif de suivi de véhicule combinant un GPS et des capteurs pour surveiller des éléments tels que les températures dans un camion frigorifique, les heures de marche et d’arrêt du moteur et l’identité du conducteur. Quels appareils et services seraient impliqués ? Quelles données seraient transmises ? Quelles considérations relatives à la sécurité et à la confidentialité faudrait-il prendre en compte ?

## Quiz de fin de leçon

[Quiz de fin de leçon](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/36)

## Révision et autoformation

* En savoir plus sur l’architecture IoT dans la [documentation sur l’architecture de référence Azure IoT sur Microsoft Docs](https://docs.microsoft.com/azure/architecture/reference-architectures/iot?WT.mc_id=academic-17441-jabenn)
* En savoir plus sur les jumeaux d’appareil dans la documentation [sur la compréhension et l’utilisation des jumeaux d’appareil dans IoT Hub sur Microsoft Docs](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-device-twins?WT.mc_id=academic-17441-jabenn)
* En savoir plus sur OPC-UA, un protocole de communication de machine à machine utilisé dans l’automatisation industrielle, sur la [page Wikipédia consacrée à OPC-UA](https://wikipedia.org/wiki/OPC_Unified_Architecture)

## Devoir

[Construire un détecteur de qualité des fruits](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->