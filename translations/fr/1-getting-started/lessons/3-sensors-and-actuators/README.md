# Interagir avec le monde physique à l’aide de capteurs et d’actionneurs

![Aperçu de cette leçon sous forme de sketchnote](../../../../../translated_images/fr/lesson-3.cc3b7b4cd646de59.webp)

> Sketchnote réalisée par [Nitya Narasimhan](https://github.com/nitya). Cliquez sur l’image pour l’agrandir.

Cette leçon a été présentée dans le cadre de la série [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) de [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). La leçon a été présentée sous forme de deux vidéos : une leçon d’une heure, puis une heure de permanence consacrée à approfondir certaines parties de la leçon et à répondre aux questions.

[![Leçon 3 : Interagir avec le monde physique à l’aide de capteurs et d’actionneurs](https://img.youtube.com/vi/Lqalu1v6aF4/0.jpg)](https://youtu.be/Lqalu1v6aF4)

[![Leçon 3 : Interagir avec le monde physique à l’aide de capteurs et d’actionneurs — permanence](https://img.youtube.com/vi/qR3ekcMlLWA/0.jpg)](https://youtu.be/qR3ekcMlLWA)

> 🎥 Cliquez sur les images ci-dessus pour regarder les vidéos

## Quiz avant le cours

[Quiz avant le cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/5)

## Introduction

Cette leçon présente deux concepts importants pour votre appareil IoT : les capteurs et les actionneurs. Vous pourrez également les mettre en pratique en ajoutant un capteur de lumière à votre projet IoT, puis une LED commandée par le niveau de luminosité, afin de créer une veilleuse.

Dans cette leçon, nous aborderons :

* [Que sont les capteurs ?](#what-are-sensors)
* [Utiliser un capteur](#use-a-sensor)
* [Types de capteurs](#sensor-types)
* [Que sont les actionneurs ?](#what-are-actuators)
* [Utiliser un actionneur](#use-an-actuator)
* [Types d’actionneurs](#actuator-types)

## Que sont les capteurs ?

Les capteurs sont des composants matériels qui perçoivent le monde physique : ils mesurent une ou plusieurs propriétés de leur environnement et transmettent ces informations à un appareil IoT. Il existe un très grand nombre de capteurs, car on peut mesurer une multitude de choses, des propriétés naturelles comme la température de l’air aux interactions physiques comme le mouvement.

Voici quelques capteurs courants :

* Capteurs de température : ils détectent la température de l’air ou celle du milieu dans lequel ils sont immergés. Pour les amateurs et les développeurs, ils sont souvent associés à un capteur de pression atmosphérique et d’humidité dans un même dispositif.
* Boutons : ils détectent lorsqu’on appuie dessus.
* Capteurs de lumière : ils détectent le niveau de luminosité et peuvent être conçus pour des couleurs spécifiques, la lumière UV, la lumière IR ou la lumière visible en général.
* Caméras : elles capturent une représentation visuelle du monde en prenant des photos ou en diffusant de la vidéo.
* Accéléromètres : ils détectent les mouvements dans plusieurs directions.
* Microphones : ils détectent les sons, qu’il s’agisse du niveau sonore général ou de sons provenant d’une direction donnée.

✅ Faites quelques recherches. Quels capteurs votre téléphone possède-t-il ?

Tous les capteurs ont un point commun : ils convertissent ce qu’ils détectent en un signal électrique qu’un appareil IoT peut interpréter. L’interprétation de ce signal dépend du capteur et du protocole de communication utilisé pour communiquer avec l’appareil IoT.

## Utiliser un capteur

Suivez le guide correspondant ci-dessous pour ajouter un capteur à votre appareil IoT :

* [Arduino — Wio Terminal](wio-terminal-sensor.md)
* [Ordinateur monocarte — Raspberry Pi](pi-sensor.md)
* [Ordinateur monocarte — appareil virtuel](virtual-device-sensor.md)

## Types de capteurs

Les capteurs sont analogiques ou numériques.

### Capteurs analogiques

Certains des capteurs les plus simples sont analogiques. L’appareil IoT envoie une tension à ces capteurs, dont les composants modifient cette tension. La tension renvoyée par le capteur est ensuite mesurée pour obtenir la valeur détectée.

> 🎓 La tension mesure la force qui pousse l’électricité à se déplacer d’un point à un autre, par exemple de la borne positive d’une pile à sa borne négative. Une pile AA standard fournit par exemple 1,5 V (V est le symbole du volt) et peut pousser l’électricité avec une tension de 1,5 V de sa borne positive à sa borne négative. Les différents composants électriques nécessitent des tensions différentes pour fonctionner. Par exemple, une LED peut s’allumer avec une tension comprise entre 2 et 3 V, tandis qu’une ampoule à incandescence de 100 W nécessite 240 V. Vous pouvez en savoir plus sur la tension sur la [page Wikipédia consacrée à la tension](https://wikipedia.org/wiki/Voltage).

Un potentiomètre en est un exemple. Il s’agit d’un bouton que l’on peut tourner entre deux positions et dont le capteur mesure la rotation.

![Un potentiomètre réglé à mi-course reçoit 5 volts et renvoie 3,8 volts](../../../../../translated_images/fr/potentiometer.35a348b9ce22f6ec.webp)

L’appareil IoT envoie au potentiomètre un signal électrique d’une tension donnée, par exemple 5 volts (5 V). Lorsque l’on règle le potentiomètre, la tension qui en sort change. Imaginez un potentiomètre avec un cadran gradué de 0 à [11](https://wikipedia.org/wiki/Up_to_eleven), comme le bouton de volume d’un amplificateur. Lorsque le potentiomètre est réglé au minimum (0) alors 0 V (0 volt) sera renvoyé. Lorsqu’il est réglé au maximum (11), 5 V (5 volts) seront renvoyés.

> 🎓 Il s’agit d’une simplification. Vous pouvez en savoir plus sur les potentiomètres et les résistances variables sur la [page Wikipédia consacrée au potentiomètre](https://wikipedia.org/wiki/Potentiometer).

L’appareil IoT lit ensuite la tension qui sort du capteur et peut y réagir. Selon le capteur, cette tension peut être une valeur arbitraire ou correspondre à une unité standard. Par exemple, un capteur de température analogique basé sur une [thermistance](https://wikipedia.org/wiki/Thermistor) modifie sa résistance en fonction de la température. La tension de sortie peut ensuite être convertie en température en kelvins, puis en °C ou en °F, à l’aide de calculs dans le code.

✅ À votre avis, que se passe-t-il si le capteur renvoie une tension supérieure à celle qui lui a été envoyée (par exemple si elle provient d’une alimentation externe)? ⛔️ NE faites PAS ce test.

#### Conversion analogique-numérique

Les appareils IoT sont numériques : ils ne peuvent pas traiter les valeurs analogiques, mais uniquement des 0 et des 1. Les valeurs des capteurs analogiques doivent donc être converties en signal numérique avant de pouvoir être traitées. De nombreux appareils IoT possèdent des convertisseurs analogique-numérique (CAN) pour convertir les entrées analogiques en représentations numériques. Les capteurs peuvent aussi utiliser des CAN par l’intermédiaire d’une carte de connexion. Par exemple, dans l’écosystème Seeed Grove avec un Raspberry Pi, les capteurs analogiques se connectent à des ports spécifiques d’un « hat » installé sur le Pi et relié à ses broches GPIO. Ce hat contient un CAN qui convertit la tension en signal numérique pouvant être transmis par les broches GPIO du Pi.

Imaginez qu’un capteur de lumière analogique soit connecté à un appareil IoT qui utilise 3,3 V et qu’il renvoie une valeur de 1 V. Cette valeur de 1 V n’a aucune signification dans le monde numérique et doit donc être convertie. La tension sera convertie en valeur analogique à l’aide d’une échelle qui dépend de l’appareil et du capteur. Par exemple, le capteur de lumière Seeed Grove fournit des valeurs de 0 à 1 023. Pour ce capteur alimenté en 3,3 V, une sortie de 1 V correspondrait à une valeur de 300. Un appareil IoT ne peut pas traiter 300 comme une valeur analogique : cette valeur serait donc convertie en `0000000100101100`, la représentation binaire de 300 par le hat Grove. L’appareil IoT pourrait ensuite la traiter.

✅ Si vous ne connaissez pas le système binaire, faites quelques recherches pour apprendre comment les nombres sont représentés par des 0 et des 1. Le cours d’introduction au binaire de [BBC Bitesize](https://www.bbc.co.uk/bitesize/guides/zwsbwmn/revision/1) est un excellent point de départ.

Du point de vue du code, tout cela est généralement pris en charge par les bibliothèques fournies avec les capteurs. Vous n’avez donc pas à vous préoccuper vous-même de cette conversion. Pour le capteur de lumière Grove, vous utiliseriez la bibliothèque Python et appelleriez la `light` propriété, ou utiliseriez la bibliothèque Arduino et appelleriez `analogRead` pour obtenir une valeur de 300.

### Capteurs numériques

Comme les capteurs analogiques, les capteurs numériques détectent le monde qui les entoure grâce aux variations de tension électrique. La différence, c’est qu’ils produisent un signal numérique, soit en mesurant uniquement deux états, soit en utilisant un CAN intégré. Les capteurs numériques sont de plus en plus courants, car ils évitent d’avoir à utiliser un CAN, que ce soit sur une carte de connexion ou directement sur l’appareil IoT.

Le capteur numérique le plus simple est un bouton ou un interrupteur. Il s’agit d’un capteur qui possède deux états : activé ou désactivé.

![Un bouton reçoit 5 volts. Lorsqu’il n’est pas enfoncé, il renvoie 0 volt ; lorsqu’il est enfoncé, il renvoie 5 volts](../../../../../translated_images/fr/button.eadb560b77ac45e5.webp)

Les broches des appareils IoT, comme les broches GPIO, peuvent mesurer directement ce signal sous la forme d’un 0 ou d’un 1. Si la tension envoyée est identique à la tension renvoyée, la valeur lue est 1 ; sinon, elle est 0. Il n’est pas nécessaire de convertir le signal : sa valeur ne peut être que 1 ou 0.

> 💁 Les tensions ne sont jamais exactes, en particulier parce que les composants d’un capteur présentent une certaine résistance. Il existe donc généralement une marge de tolérance. Par exemple, les broches GPIO d’un Raspberry Pi fonctionnent sous 3,3 V et interprètent un signal renvoyé supérieur à 1,8 V comme un 1, et un signal inférieur à 1,8 V comme un 0.

* Une tension de 3,3 V arrive au bouton. Le bouton est désactivé, donc il renvoie 0 V, ce qui donne une valeur de 0
* Une tension de 3,3 V arrive au bouton. Le bouton est activé, donc il renvoie 3,3 V, ce qui donne une valeur de 1

Les capteurs numériques plus complexes lisent des valeurs analogiques, puis les convertissent en signaux numériques à l’aide de CAN intégrés. Par exemple, un capteur de température numérique utilise toujours un thermocouple, comme un capteur analogique, et mesure toujours la variation de tension causée par la résistance du thermocouple à la température actuelle. Au lieu de renvoyer une valeur analogique et de dépendre de l’appareil ou de la carte de connexion pour la convertir en signal numérique, un CAN intégré au capteur convertit la valeur et l’envoie à l’appareil IoT sous la forme d’une série de 0 et de 1. Ces 0 et ces 1 sont transmis de la même manière que le signal numérique d’un bouton : 1 correspond à la tension maximale et 0 à 0 V.

![Un capteur de température numérique convertit une mesure analogique en données binaires, où 0 correspond à 0 volt et 1 à 5 volts, avant de l’envoyer à un appareil IoT](../../../../../translated_images/fr/temperature-as-digital.85004491b977bae1.webp)

La transmission de données numériques permet aux capteurs d’être plus complexes et d’envoyer des données plus détaillées, voire chiffrées pour les capteurs sécurisés. La caméra en est un exemple. Ce capteur capture une image et l’envoie sous forme de données numériques contenant cette image, généralement dans un format compressé comme JPEG, que l’appareil IoT peut lire. Il peut même diffuser de la vidéo en capturant des images et en envoyant soit chaque image complète, soit un flux vidéo compressé.

## Que sont les actionneurs ?

Les actionneurs sont l’inverse des capteurs : ils convertissent un signal électrique provenant de votre appareil IoT en une interaction avec le monde physique, par exemple en émettant de la lumière ou du son, ou en faisant tourner un moteur.

Voici quelques actionneurs courants :

* LED : elles émettent de la lumière lorsqu’elles sont allumées
* Haut-parleur : il émet des sons en fonction du signal reçu, qu’il s’agisse d’un simple buzzer ou d’un haut-parleur capable de diffuser de la musique
* Moteur pas à pas : il convertit un signal en une rotation d’amplitude déterminée, par exemple en faisant tourner un cadran de 90°
* Relais : ces interrupteurs peuvent être activés ou désactivés par un signal électrique. Ils permettent à une faible tension provenant d’un appareil IoT d’activer des tensions plus élevées.
* Écrans : ces actionneurs plus complexes affichent des informations sur un écran à segments multiples. Il en existe de simples, comme les afficheurs à LED, jusqu’aux moniteurs vidéo haute résolution.

✅ Faites quelques recherches. Quels actionneurs votre téléphone possède-t-il ?

## Utiliser un actionneur

Suivez le guide correspondant ci-dessous pour ajouter à votre appareil IoT un actionneur commandé par le capteur, afin de créer une veilleuse IoT. Le capteur de lumière mesurera la luminosité et un actionneur, sous la forme d’une LED, émettra de la lumière lorsque le niveau détecté sera trop faible.

![Organigramme de l’exercice : le niveau de luminosité est mesuré puis vérifié, et la LED est activée](../../../../../translated_images/fr/assignment-1-flow.7552a51acb1a5ec8.webp)

* [Arduino — Wio Terminal](wio-terminal-actuator.md)
* [Ordinateur monocarte — Raspberry Pi](pi-actuator.md)
* [Ordinateur monocarte — appareil virtuel](virtual-device-actuator.md)

## Types d’actionneurs

Comme les capteurs, les actionneurs sont analogiques ou numériques.

### Actionneurs analogiques

Les actionneurs analogiques reçoivent un signal analogique et le convertissent en une forme d’interaction dont l’intensité varie en fonction de la tension fournie.

Une lumière à intensité réglable en est un exemple, comme celles que l’on peut avoir chez soi. La tension fournie détermine l’intensité de la lumière.

![Une lumière réglée à faible intensité avec une faible tension et plus brillante avec une tension plus élevée](../../../../../translated_images/fr/dimmable-light.9ceffeb195dec1a8.webp)

Comme pour les capteurs, le véritable appareil IoT fonctionne avec des signaux numériques, et non analogiques. Cela signifie que, pour envoyer un signal analogique, l’appareil IoT a besoin d’un convertisseur numérique-analogique (DAC), soit directement intégré à l’appareil IoT, soit sur une carte de connexion. Il convertira les 0 et les 1 de l’appareil IoT en une tension analogique que l’actionneur peut utiliser.

✅ À votre avis, que se passe-t-il si l’appareil IoT envoie une tension plus élevée que celle que l’actionneur peut supporter ?
⛔️ NE TESTEZ PAS cela.

#### Modulation de largeur d’impulsion

Une autre option pour convertir les signaux numériques d’un appareil IoT en signal analogique est la modulation de largeur d’impulsion. Elle consiste à envoyer de nombreuses impulsions numériques courtes qui agissent comme un signal analogique.

Par exemple, vous pouvez utiliser la PWM pour contrôler la vitesse d’un moteur.

Imaginez que vous contrôliez un moteur alimenté en 5V. Vous envoyez une impulsion brève au moteur, en faisant passer la tension à l’état haut (5V) pendant deux centièmes de seconde (0.02s). Pendant ce temps, votre moteur peut effectuer un dixième de tour, soit 36°. Le signal s’interrompt ensuite pendant deux centièmes de seconde (0.02s), en envoyant un signal bas (0V). Chaque cycle de marche puis d’arrêt dure 0.04s. Le cycle se répète ensuite.

![Rotation d’un moteur par modulation de largeur d’impulsion à 150 tr/min](../../../../../translated_images/fr/pwm-motor-150rpm.83347ac04ca38482.webp)

Cela signifie qu’en une seconde, vous avez 25 impulsions de 5V durant 0.02s qui font tourner le moteur, chacune suivie d’une pause de 0.02s à 0V pendant laquelle le moteur ne tourne pas. Chaque impulsion fait tourner le moteur d’un dixième de tour, ce qui signifie que le moteur effectue 2.5 tours par seconde. Vous avez utilisé un signal numérique pour faire tourner le moteur à 2.5 tours par seconde, soit 150 [tours par minute](https://wikipedia.org/wiki/Revolutions_per_minute) (une mesure non standard de la vitesse de rotation).

```output
25 pulses per second x 0.1 rotations per pulse = 2.5 rotations per second
2.5 rotations per second x 60 seconds in a minute = 150rpm
```

> 🎓 Lorsqu’un signal PWM est actif pendant la moitié du temps et inactif pendant l’autre moitié, on parle d’un [rapport cyclique de 50 %](https://wikipedia.org/wiki/Duty_cycle). Les rapports cycliques sont mesurés comme le pourcentage du temps pendant lequel le signal est à l’état actif, par rapport à l’état inactif.

![Rotation d’un moteur par modulation de largeur d’impulsion à 75 tr/min](../../../../../translated_images/fr/pwm-motor-75rpm.a5e4c939934b6e14.webp)

Vous pouvez modifier la vitesse du moteur en changeant la durée des impulsions. Par exemple, avec le même moteur, vous pouvez conserver la même durée de cycle de 0.04s, en réduisant de moitié l’impulsion active à 0.01s et en portant l’impulsion inactive à 0.03s. Vous avez le même nombre d’impulsions par seconde (25), mais chaque impulsion active dure moitié moins longtemps. Une impulsion deux fois plus courte ne fait tourner le moteur que d’un vingtième de tour, et avec 25 impulsions par seconde, le moteur effectue 1.25 tour par seconde, soit 75 tr/min. En modifiant la fréquence des impulsions d’un signal numérique, vous avez réduit de moitié la vitesse d’un moteur analogique.

```output
25 pulses per second x 0.05 rotations per pulse = 1.25 rotations per second
1.25 rotations per second x 60 seconds in a minute = 75rpm
```

✅ Comment maintiendriez-vous une rotation régulière du moteur, surtout à faible vitesse ? Utiliseriez-vous un petit nombre de longues impulsions séparées par de longues pauses, ou de nombreuses impulsions très courtes séparées par de très courtes pauses ?

> 💁 Certains capteurs utilisent également la PWM pour convertir des signaux analogiques en signaux numériques.

> 🎓 Pour en savoir plus sur la modulation de largeur d’impulsion, consultez la [page Wikipédia sur la modulation de largeur d’impulsion](https://wikipedia.org/wiki/Pulse-width_modulation).

### Actionneurs numériques

Les actionneurs numériques, comme les capteurs numériques, ont soit deux états commandés par une tension haute ou basse, soit un DAC intégré qui leur permet de convertir un signal numérique en signal analogique.

Une LED est un actionneur numérique simple. Lorsqu’un appareil envoie un signal numérique de 1, une tension élevée est envoyée et allume la LED. Lorsqu’un signal numérique de 0 est envoyé, la tension chute à 0V et la LED s’éteint.

![Une LED est éteinte à 0 volt et allumée à 5V](../../../../../translated_images/fr/led.ec6d94f66676a174.webp)

✅ À quels autres actionneurs simples à 2 états pouvez-vous penser ? Un exemple est un solénoïde, un électroaimant qui peut être activé pour effectuer des tâches comme déplacer le verrou d’une porte afin de la verrouiller/ou de la déverrouiller.

Les actionneurs numériques plus perfectionnés, comme les écrans, nécessitent que les données numériques soient envoyées dans des formats spécifiques. Ils sont généralement fournis avec des bibliothèques qui facilitent l’envoi des données appropriées pour les commander.

---

## 🚀 Défi

Le défi des deux dernières leçons consistait à répertorier autant d’appareils IoT que possible présents chez vous, à l’école ou sur votre lieu de travail, et à déterminer s’ils reposent sur des microcontrôleurs, des ordinateurs monocartes, ou même un mélange des deux.

Pour chaque appareil répertorié, à quels capteurs et actionneurs est-il connecté ? Quel est le rôle de chaque capteur et actionneur connecté à ces appareils ?

## Quiz après le cours

[Quiz après le cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/6)

## Révision et étude autonome

* Renseignez-vous sur l’électricité et les circuits sur [ThingLearn](http://thinglearn.jenlooper.com/curriculum/).
* Découvrez les différents types de capteurs de température dans le [guide des capteurs de température de Seeed Studios](https://www.seeedstudio.com/blog/2019/10/14/temperature-sensors-for-arduino-projects/)
* Lisez la page sur les LED de [Wikipédia](https://wikipedia.org/wiki/Light-emitting_diode)

## Devoir

[Étudier les capteurs et les actionneurs](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->