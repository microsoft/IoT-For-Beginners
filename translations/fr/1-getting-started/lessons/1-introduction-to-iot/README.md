# Introduction à l’IoT

![Aperçu de cette leçon sous forme de sketchnote](../../../../../translated_images/fr/lesson-1.2606670fa61ee904.webp)

> Sketchnote réalisée par [Nitya Narasimhan](https://github.com/nitya). Cliquez sur l’image pour l’agrandir.

Cette leçon a été présentée dans le cadre de la série [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) de [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). La leçon a été présentée sous la forme de deux vidéos : une leçon d’une heure et une séance de questions-réponses d’une heure pour approfondir certains points et répondre aux questions.

[![Leçon 1 : Introduction à l’IoT](https://img.youtube.com/vi/bVFfcYh6UBw/0.jpg)](https://youtu.be/bVFfcYh6UBw)

[![Leçon 1 : Introduction à l’IoT - Questions-réponses](https://img.youtube.com/vi/YI772q5v3yI/0.jpg)](https://youtu.be/YI772q5v3yI)

> 🎥 Cliquez sur les images ci-dessus pour regarder les vidéos

## Quiz préparatoire

[Quiz préparatoire](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/1)

## Introduction

Cette leçon aborde quelques notions introductives sur l’Internet des objets et vous guide dans la configuration de votre matériel.

Dans cette leçon, nous allons voir :

* [Qu’est-ce que l’« Internet des objets » ?](#what-is-the-internet-of-things)
* [Les appareils IoT](#iot-devices)
* [Configurer votre appareil](#set-up-your-device)
* [Applications de l’IoT](#applications-of-iot)
* [Exemples d’appareils IoT que vous pourriez avoir autour de vous](#examples-of-iot-devices-you-may-have-around-you)

## Qu’est-ce que l’« Internet des objets » ?

Le terme « Internet des objets » a été inventé par [Kevin Ashton](https://wikipedia.org/wiki/Kevin_Ashton) en 1999 pour désigner la connexion de l’Internet au monde physique par l’intermédiaire de capteurs. Depuis, ce terme désigne tout appareil qui interagit avec le monde physique qui l’entoure, soit en recueillant des données à l’aide de capteurs, soit en produisant des interactions avec le monde réel au moyen d’actionneurs (des appareils qui effectuent une action, comme activer un interrupteur ou allumer une LED), généralement connectés à d’autres appareils ou à Internet.

> **Les capteurs** recueillent des informations sur le monde, par exemple la vitesse, la température ou la position.
>
> **Les actionneurs** transforment les signaux électriques en interactions avec le monde réel, par exemple en déclenchant un interrupteur, en allumant des lumières, en produisant des sons ou en envoyant des signaux de commande à d’autres équipements, par exemple pour allumer une prise électrique.

L’IoT, en tant que domaine technologique, ne se limite pas aux appareils : il comprend des services cloud capables de traiter les données des capteurs ou d’envoyer des requêtes aux actionneurs connectés aux appareils IoT. Il comprend également des appareils qui ne disposent pas d’une connexion Internet ou n’en ont pas besoin, souvent appelés appareils de périphérie. Ces appareils peuvent traiter les données des capteurs et y réagir eux-mêmes, généralement à l’aide de modèles d’IA entraînés dans le cloud.

L’IoT est un domaine technologique en pleine croissance. On estime qu’à la fin de 2020, 30 milliards d’appareils IoT étaient déployés et connectés à Internet. Pour l’avenir, on estime que d’ici 2025, les appareils IoT recueilleront près de 80 zettaoctets de données, soit 80 000 milliards de gigaoctets. Cela représente une quantité considérable de données!

![Graphique montrant le nombre d’appareils IoT actifs au fil du temps, en hausse de moins de 5 milliards en 2015 à plus de 30 milliards en 2025](../../../../../images/connected-iot-devices.svg)

✅ Faites quelques recherches : quelle part des données générées par les appareils IoT est réellement utilisée, et quelle part est gaspillée ? Pourquoi tant de données sont-elles ignorées ?

Ces données sont essentielles à la réussite de l’IoT. Pour réussir en tant que développeur IoT, vous devez comprendre quelles données recueillir, comment les recueillir, comment prendre des décisions à partir de celles-ci et, si nécessaire, comment utiliser ces décisions pour interagir avec le monde physique.

## Appareils IoT

Le **T** de IoT signifie **objets** - des appareils qui interagissent avec le monde physique qui les entoure, soit en recueillant des données à l’aide de capteurs, soit en produisant des interactions avec le monde réel au moyen d’actionneurs.

Les appareils destinés à un usage commercial ou à la production, comme les bracelets d’activité grand public ou les contrôleurs de machines industrielles, sont généralement fabriqués sur mesure. Ils utilisent des circuits imprimés personnalisés, voire des processeurs conçus spécialement pour répondre aux exigences d’une tâche particulière : être assez petits pour tenir au poignet, ou assez robustes pour fonctionner dans un environnement industriel soumis à des températures élevées, à de fortes contraintes ou à des vibrations importantes.

Si vous êtes développeur et que vous découvrez l’IoT ou créez un prototype d’appareil, vous devrez commencer par un kit de développement. Il s’agit d’appareils IoT polyvalents conçus pour les développeurs. Ils offrent souvent des fonctionnalités qu’on ne trouverait pas sur un appareil de production, comme des broches externes permettant de connecter des capteurs ou des actionneurs, du matériel facilitant le débogage ou des ressources supplémentaires qui entraîneraient des coûts inutiles lors d’une fabrication à grande échelle.

Ces kits de développement se répartissent généralement en deux catégories : les microcontrôleurs et les ordinateurs monocartes. Nous allons les présenter ici, puis les étudier plus en détail dans la prochaine leçon.

> 💁 Votre téléphone peut également être considéré comme un appareil IoT polyvalent, doté de capteurs et d’actionneurs intégrés. Différentes applications utilisent ces capteurs et actionneurs de différentes façons et avec différents services cloud. Vous trouverez même des tutoriels IoT qui utilisent une application mobile comme appareil IoT.

### Microcontrôleurs

Un microcontrôleur (également appelé MCU, abréviation de microcontroller unit) est un petit ordinateur composé de :

🧠 Un ou plusieurs processeurs centraux (CPU) - le « cerveau » du microcontrôleur qui exécute votre programme

💾 Mémoire (RAM et mémoire de programme) - où sont stockés votre programme, vos données et vos variables

🔌 Connexions d’entrée/et de sortie (E/S) programmables, permettant de communiquer avec des périphériques externes (appareils connectés) tels que des capteurs et des actionneurs

Les microcontrôleurs sont généralement des appareils informatiques peu coûteux. Le prix moyen de ceux utilisés dans du matériel personnalisé a baissé jusqu’à environ$0.50, et certains appareils ne coûtent que$0.03. Le prix des kits de développement peut commencer à$4, et augmente à mesure que l’on ajoute des fonctionnalités. Le [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html), un kit de développement pour microcontrôleur de [Seeed studios](https://www.seeedstudio.com) équipé de capteurs, d’actionneurs, du Wi-Fi et d’un écran coûte environ$30.

![Un Wio Terminal](../../../../../translated_images/fr/wio-terminal.b8299ee16587db9a.webp)

> 💁 Lorsque vous recherchez des microcontrôleurs sur Internet, méfiez-vous du terme **MCU** car vous obtiendrez de nombreux résultats sur l’univers cinématographique Marvel, et non sur les microcontrôleurs.

Les microcontrôleurs sont conçus pour être programmés afin d’effectuer un nombre limité de tâches très précises, contrairement aux ordinateurs polyvalents comme les PC ou les Mac. À quelques cas très particuliers près, vous ne pouvez pas leur connecter un écran, un clavier et une souris pour les utiliser comme un ordinateur polyvalent.

Les kits de développement pour microcontrôleurs sont généralement équipés de capteurs et d’actionneurs supplémentaires. La plupart des cartes comportent une ou plusieurs LED que vous pouvez programmer, ainsi que d’autres composants, par exemple des connecteurs standard permettant d’ajouter des capteurs ou des actionneurs issus des écosystèmes de différents fabricants, ou des capteurs intégrés (généralement les plus courants, comme les capteurs de température). Certains microcontrôleurs disposent d’une connectivité sans fil intégrée, comme le Bluetooth ou le Wi-Fi, ou sont équipés de microcontrôleurs supplémentaires qui assurent cette connectivité.

> 💁 Les microcontrôleurs sont généralement programmés en C/C++.

### Ordinateurs monocartes

Un ordinateur monocarte est un petit appareil informatique qui réunit tous les composants d’un ordinateur complet sur une seule petite carte. Ses caractéristiques sont proches de celles d’un PC ou d’un Mac de bureau ou portable. Il exécute un système d’exploitation complet, mais il est plus petit, consomme moins d’énergie et coûte beaucoup moins cher.

![Un Raspberry Pi 4](../../../../../translated_images/fr/raspberry-pi-4.fd4590d308c3d456.webp)

Le Raspberry Pi est l’un des ordinateurs monocartes les plus populaires.

Comme les microcontrôleurs, les ordinateurs monocartes sont dotés d’un CPU, de mémoire et de broches d’entrée/et de sortie, mais ils disposent également d’autres fonctionnalités, comme une puce graphique permettant de connecter des écrans, des sorties audio et des ports USB pour brancher des claviers, des souris et d’autres périphériques USB standard, tels que des webcams ou des supports de stockage externes. Les programmes sont stockés sur des cartes SD ou des disques durs, avec le système d’exploitation, plutôt que sur une puce mémoire intégrée à la carte.

> 🎓 Vous pouvez considérer un ordinateur monocarte comme une version plus petite et moins chère du PC ou du Mac sur lequel vous lisez ceci, à laquelle s’ajoutent des broches GPIO (d’entrée générale/et de sortie) permettant d’interagir avec des capteurs et des actionneurs.

Les ordinateurs monocartes sont des ordinateurs complets et peuvent donc être programmés dans n’importe quel langage. Les appareils IoT sont généralement programmés en Python.

### Choix du matériel pour les leçons suivantes

Toutes les leçons suivantes comprennent des exercices dans lesquels vous utiliserez un appareil IoT pour interagir avec le monde physique et communiquer avec le cloud. Chaque leçon propose trois choix d’appareils : Arduino (avec un Wio Terminal de Seeed Studios), ou un ordinateur monocarte, sous la forme d’un appareil physique (un Raspberry Pi 4) ou d’un ordinateur monocarte virtuel exécuté sur votre PC ou Mac.

Vous pouvez consulter les informations sur le matériel nécessaire pour réaliser tous les exercices dans le [guide matériel](../../../hardware.md).

> 💁 Vous n’avez pas besoin d’acheter de matériel IoT pour réaliser les exercices : vous pouvez tout faire à l’aide d’un ordinateur monocarte virtuel.

Le choix du matériel vous appartient. Il dépend de ce dont vous disposez chez vous ou dans votre établissement scolaire, ainsi que du langage de programmation que vous connaissez ou souhaitez apprendre. Les deux variantes matérielles utilisent le même écosystème de capteurs ; vous pouvez donc passer de l’une à l’autre sans avoir à remplacer la majeure partie du kit. L’ordinateur monocarte virtuel vous permettra d’apprendre comme sur un Raspberry Pi, et la majeure partie du code pourra être transférée sur le Pi si vous obtenez finalement un appareil et des capteurs.

### Kit de développement Arduino

Si vous souhaitez apprendre à développer pour microcontrôleur, vous pouvez réaliser les exercices avec un appareil Arduino. Vous devrez avoir des bases en C/et en programmation C++, car les leçons n’enseignent que le code lié au framework Arduino, aux capteurs et actionneurs utilisés, ainsi qu’aux bibliothèques qui communiquent avec le cloud.

Les exercices utiliseront [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn) avec l’ [extension PlatformIO pour le développement de microcontrôleurs](https://platformio.org). Si vous maîtrisez déjà cet outil, vous pouvez également utiliser l’IDE Arduino, mais aucune instruction ne sera fournie à ce sujet.

### Kit de développement pour ordinateur monocarte

Si vous souhaitez apprendre le développement IoT avec des ordinateurs monocartes, vous pouvez réaliser les exercices avec un Raspberry Pi ou un appareil virtuel exécuté sur votre PC ou Mac.

Vous devrez avoir des bases en programmation Python, car les leçons n’enseignent que le code lié aux capteurs et actionneurs utilisés, ainsi qu’aux bibliothèques qui communiquent avec le cloud.

> 💁 Si vous souhaitez apprendre à programmer en Python, consultez les deux séries de vidéos suivantes :
>
> * [Python pour les débutants](https://channel9.msdn.com/Series/Intro-to-Python-Development?WT.mc_id=academic-17441-jabenn)
> * [Encore plus de Python pour les débutants](https://channel9.msdn.com/Series/More-Python-for-Beginners?WT.mc_id=academic-7372-jabenn)

Les exercices utiliseront [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn).

Si vous utilisez un Raspberry Pi, vous pouvez soit utiliser la version de bureau complète de Raspberry Pi OS sur votre Pi et y effectuer toute la programmation directement avec [la version de VS Code pour Raspberry Pi OS](https://code.visualstudio.com/docs/setup/raspberry-pi?WT.mc_id=academic-17441-jabenn), soit utiliser votre Pi en mode sans écran et programmer depuis votre PC ou Mac avec VS Code et l’ [extension Remote SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) qui vous permet de vous connecter à votre Pi pour modifier, déboguer et exécuter du code comme si vous programmiez directement sur celui-ci.

Si vous choisissez l’appareil virtuel, vous programmerez directement sur votre ordinateur. Au lieu d’accéder à des capteurs et à des actionneurs, vous utiliserez un outil qui simule ce matériel, fournit les valeurs des capteurs que vous pouvez définir et affiche à l’écran les résultats des actionneurs.

## Configurer votre appareil

Avant de commencer à programmer votre appareil IoT, vous devrez effectuer quelques réglages. Suivez les instructions correspondantes ci-dessous en fonction de l’appareil que vous utiliserez.

> 💁 Si vous n’avez pas encore d’appareil, consultez le [guide matériel](../../../hardware.md) pour vous aider à choisir l’appareil que vous allez utiliser et le matériel supplémentaire à acheter. Vous n’avez pas besoin d’acheter de matériel, car tous les projets peuvent être exécutés sur du matériel virtuel.

Ces instructions comprennent des liens vers des sites tiers créés par les fabricants du matériel ou des outils que vous utiliserez. Cela vous permet de toujours suivre les instructions les plus récentes pour les différents outils et équipements.

Suivez le guide correspondant pour configurer votre appareil et réaliser un projet « Hello World ». Ce sera la première étape de la création d’une veilleuse IoT, au fil des quatre leçons de cette partie d’initiation.

* [Arduino - Wio Terminal](wio-terminal.md)
* [Ordinateur monocarte - Raspberry Pi](pi.md)
* [Ordinateur monocarte - Appareil virtuel](virtual-device.md)

✅ Vous utiliserez VS Code avec Arduino comme avec les ordinateurs monocartes. Si vous ne l’avez jamais utilisé, découvrez-le sur le [site de VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

## Applications de l’IoT

L’IoT couvre un vaste éventail de cas d’utilisation, répartis en quelques grandes catégories :

* IoT grand public
* IoT commercial
* IoT industriel
* IoT des infrastructures

✅ Faites quelques recherches : pour chacun des domaines décrits ci-dessous, trouvez un exemple concret qui n’est pas mentionné dans le texte.

### IoT grand public

L’IoT grand public désigne les appareils IoT que les consommateurs achètent et utilisent chez eux. Certains de ces appareils sont incroyablement utiles, comme les enceintes intelligentes, les systèmes de chauffage intelligents et les aspirateurs robots. D’autres sont d’une utilité discutable, comme les robinets à commande vocale, qu’on ne peut ensuite plus fermer parce que la commande vocale ne parvient pas à vous entendre par-dessus le bruit de l’eau qui coule.

Les appareils IoT grand public permettent aux gens d’accomplir davantage dans leur environnement, en particulier aux 1 milliard de personnes en situation de handicap. Les aspirateurs robots peuvent aider les personnes à mobilité réduite qui ne peuvent pas passer l’aspirateur elles-mêmes à garder leurs sols propres ; les fours à commande vocale permettent aux personnes ayant une vision ou une motricité limitées de faire chauffer leur four à la voix uniquement ; les dispositifs de suivi de la santé permettent aux patients de surveiller eux-mêmes leurs maladies chroniques grâce à des mises à jour plus régulières et détaillées de leur état. Ces appareils sont devenus si omniprésents que même les jeunes enfants les utilisent au quotidien. Par exemple, pendant la pandémie de COVID, des élèves suivant des cours à distance réglaient des minuteries sur des appareils domestiques intelligents pour suivre leur travail scolaire, ou des alarmes pour leur rappeler leurs prochains cours.

✅ Quels appareils IoT grand public avez-vous sur vous ou chez vous ?

### IoT commercial

L’IoT commercial recouvre l’utilisation de l’IoT sur le lieu de travail. Dans un bureau, des capteurs de présence et des détecteurs de mouvement peuvent gérer l’éclairage et le chauffage afin de ne les activer que lorsque c’est nécessaire, ce qui réduit les coûts et les émissions de carbone. Dans une usine, les appareils IoT peuvent détecter des risques pour la sécurité, comme des employés ne portant pas de casque ou un niveau sonore devenu dangereux. Dans le commerce de détail, les appareils IoT peuvent mesurer la température des espaces de stockage réfrigérés et avertir le propriétaire du magasin si un réfrigérateur ou un congélateur se trouve en dehors de la plage de température requise ; ils peuvent aussi surveiller les produits en rayon afin d’indiquer au personnel lesquels doivent être réapprovisionnés. Le secteur des transports s’appuie de plus en plus sur l’IoT pour surveiller la position des véhicules, suivre les kilomètres parcourus sur la route aux fins de la tarification routière, vérifier les heures de conduite et le respect des pauses, ou avertir le personnel lorsqu’un véhicule approche d’un dépôt afin de préparer son chargement ou son déchargement.

✅ Quels appareils IoT commerciaux avez-vous dans votre établissement scolaire ou sur votre lieu de travail ?

### IoT industriel (IIoT)

L’IoT industriel, ou IIoT, consiste à utiliser des appareils IoT pour contrôler et gérer des machines à grande échelle. Ses applications sont nombreuses et variées, des usines à l’agriculture numérique.

Les usines utilisent les appareils IoT de bien des façons. Les machines peuvent être surveillées à l’aide de plusieurs capteurs qui suivent notamment la température, les vibrations et la vitesse de rotation. Ces données peuvent ensuite être surveillées afin d’arrêter la machine si elle sort de certaines limites — par exemple, si elle chauffe trop. Ces données peuvent également être recueillies et analysées au fil du temps pour effectuer de la maintenance prédictive : des modèles d’IA examinent les données précédant une panne et s’en servent pour prévoir d’autres pannes avant qu’elles ne surviennent.

L’agriculture numérique est essentielle pour nourrir une population croissante à l’échelle de la planète, en particulier les 2 milliards de personnes réparties dans 500 millions de foyers qui vivent de [l’agriculture de subsistance](https://wikipedia.org/wiki/Subsistence_agriculture). L’agriculture numérique peut aller de quelques capteurs coûtant quelques dollars chacun à d’immenses installations commerciales. Un agriculteur peut commencer par surveiller les températures et utiliser les [degrés-jours de croissance](https://wikipedia.org/wiki/Growing_degree-day) pour prévoir quand une récolte sera prête. Il peut relier le suivi de l’humidité du sol à des systèmes d’arrosage automatisés afin d’apporter à ses plantes la quantité d’eau nécessaire, sans en utiliser davantage, pour éviter que les cultures ne se dessèchent et ne pas gaspiller d’eau. Les agriculteurs vont même plus loin en utilisant des drones, des données satellitaires et l’IA pour surveiller la croissance des cultures, les maladies et la qualité des sols sur de vastes étendues agricoles.

✅ Quels autres appareils IoT pourraient aider les agriculteurs ?

### IoT des infrastructures

L’IoT des infrastructures consiste à surveiller et à contrôler les infrastructures locales et mondiales que les gens utilisent tous les jours.

[Les villes intelligentes](https://wikipedia.org/wiki/Smart_city) sont des zones urbaines qui utilisent des appareils IoT pour recueillir des données sur la ville et s’en servir afin d’en améliorer le fonctionnement. Elles reposent généralement sur une collaboration entre les collectivités locales, le milieu universitaire et les entreprises locales, et suivent et gèrent des domaines aussi variés que les transports, le stationnement et la pollution. À Copenhague, au Danemark, par exemple, la pollution de l’air est une préoccupation importante pour les habitants. Elle est donc mesurée, et les données servent à indiquer les itinéraires les moins pollués pour faire du vélo ou du jogging.

[Les réseaux électriques intelligents](https://wikipedia.org/wiki/Smart_grid) permettent de mieux analyser la demande en électricité en recueillant des données de consommation à l’échelle de chaque foyer. Ces données peuvent orienter les décisions à l’échelle nationale, notamment sur l’emplacement de nouvelles centrales électriques, et à l’échelle individuelle, en indiquant aux utilisateurs la quantité d’électricité qu’ils consomment, à quel moment, et même comment réduire leurs coûts, par exemple en rechargeant leur voiture électrique la nuit.

✅ Si vous pouviez ajouter des appareils IoT pour mesurer n’importe quoi là où vous vivez, que mesureriez-vous ?

## Exemples d’appareils IoT que vous pourriez avoir autour de vous

Vous seriez étonné de voir à quel point vous avez d’appareils IoT autour de vous. J’écris ces lignes depuis chez moi et j’ai les appareils suivants connectés à Internet, avec des fonctions intelligentes comme le contrôle par application ou à la voix, ou la possibilité de m’envoyer des données sur mon téléphone :

* Plusieurs enceintes intelligentes
* Réfrigérateur, lave-vaisselle, four et micro-ondes
* Moniteur de consommation électrique pour panneaux solaires
* Prises intelligentes
* Sonnette vidéo et caméras de sécurité
* Thermostat intelligent avec plusieurs capteurs intelligents dans les pièces
* Ouvre-porte de garage
* Systèmes de divertissement à domicile et téléviseurs à commande vocale
* Éclairages
* Bracelets et appareils de suivi de l’activité physique et de la santé

Tous ces types d’appareils sont dotés de capteurs et/ou d’actionneurs, et communiquent avec Internet. Je peux vérifier sur mon téléphone si la porte de mon garage est ouverte, puis demander à mon enceinte intelligente de la fermer. Je peux même programmer une minuterie pour qu’elle se ferme automatiquement si elle est encore ouverte la nuit. Quand la sonnette retentit, je peux voir sur mon téléphone qui est là, où que je sois dans le monde, et lui parler grâce au haut-parleur et au microphone intégrés à la sonnette. Je peux suivre ma glycémie, mon rythme cardiaque et mes habitudes de sommeil, et repérer des tendances dans les données pour améliorer ma santé. Je peux contrôler mes lumières via le cloud et rester dans le noir si ma connexion Internet tombe en panne.

---

## 🚀 Défi

Dressez la liste du plus grand nombre possible d’appareils IoT présents chez vous, dans votre établissement scolaire ou sur votre lieu de travail : il y en a peut-être plus que vous ne le pensez!

## Quiz de fin de cours

[Quiz de fin de cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/2)

## Révision et travail personnel

Renseignez-vous sur les avantages et les échecs des projets d’IoT grand public. Consultez les sites d’actualité pour trouver des articles sur les cas où les choses ont mal tourné, par exemple en raison de problèmes de confidentialité, de problèmes matériels ou d’un manque de connectivité.

Quelques exemples :

* Consultez le compte Twitter **[Internet of Sh*t](https://twitter.com/internetofshit)** *(avertissement : langage grossier)* pour découvrir de bons exemples d’échecs de l’IoT grand public.
* [C|NET – Mon Apple Watch m’a sauvé la vie : 5 personnes racontent leur histoire](https://www.cnet.com/news/apple-watch-lifesaving-health-features-read-5-peoples-stories/)
* [C|NET – Un technicien d’ADT plaide coupable après avoir espionné pendant des années les flux des caméras de ses clients](https://www.cnet.com/news/adt-home-security-technician-pleads-guilty-to-spying-on-customer-camera-feeds-for-years/) *(avertissement : voyeurisme sans consentement)*

## Devoir

[Étudiez un projet IoT](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->