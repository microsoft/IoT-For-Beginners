# Une plongée plus approfondie dans l’IoT

![Un aperçu de cette leçon sous forme de sketchnote](../../../../../translated_images/fr/lesson-2.324b0580d620c25e.webp)

> Sketchnote de [Nitya Narasimhan](https://github.com/nitya). Cliquez sur l’image pour l’agrandir.

Cette leçon a été enseignée dans le cadre de la série [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) de [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). La leçon a été présentée en 2 vidéos : une leçon d’une heure et une séance de questions-réponses d’une heure, consacrée à l’approfondissement de certains points et aux réponses aux questions.

[![Leçon 2 : Une plongée plus approfondie dans l’IoT](https://img.youtube.com/vi/t0SySWw3z9M/0.jpg)](https://youtu.be/t0SySWw3z9M)

[![Leçon 2 : Une plongée plus approfondie dans l’IoT — séance de questions-réponses](https://img.youtube.com/vi/tTZYf9EST1E/0.jpg)](https://youtu.be/tTZYf9EST1E)

> 🎥 Cliquez sur les images ci-dessus pour regarder les vidéos

## Quiz préparatoire

[Quiz préparatoire](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/3)

## Introduction

Cette leçon approfondit certains concepts abordés lors de la leçon précédente.

Dans cette leçon, nous aborderons :

* [Les composants d’une application IoT](#components-of-an-iot-application)
* [Une plongée plus approfondie dans les microcontrôleurs](#deeper-dive-into-microcontrollers)
* [Une plongée plus approfondie dans les ordinateurs monocartes](#deeper-dive-into-single-board-computers)

## Les composants d’une application IoT

Les deux composants d’une application IoT sont *Internet* et l’ *objet*. Examinons ces deux composants un peu plus en détail.

### L’objet

![Un Raspberry Pi 4](../../../../../translated_images/fr/raspberry-pi-4.fd4590d308c3d456.webp)

La partie **objet** de l’IoT désigne un appareil capable d’interagir avec le monde physique. Ces appareils sont généralement de petits ordinateurs peu coûteux, fonctionnant à basse vitesse et consommant peu d’énergie — par exemple, de simples microcontrôleurs avec quelques kilo-octets de RAM (contre des gigaoctets sur un PC) fonctionnant à seulement quelques centaines de mégahertz (contre des gigahertz sur un PC), mais consommant parfois si peu d’énergie qu’ils peuvent fonctionner pendant des semaines, des mois, voire des années sur batterie.

Ces appareils interagissent avec le monde physique, soit en utilisant des capteurs pour recueillir des données de leur environnement, soit en commandant des sorties ou des actionneurs pour provoquer des changements physiques. Un thermostat intelligent en est un exemple typique : il s’agit d’un appareil équipé d’un capteur de température, d’un moyen de régler la température souhaitée, comme une molette ou un écran tactile, et d’une connexion à un système de chauffage ou de refroidissement qui peut être activé lorsque la température détectée sort de la plage souhaitée. Le capteur de température détecte que la pièce est trop froide et un actionneur met le chauffage en marche.

![Schéma montrant la température et une molette comme entrées d’un appareil IoT, et la commande d’un radiateur comme sortie](../../../../../translated_images/fr/basic-thermostat.a923217fd1f37e5a.webp)

Un très grand nombre d’objets différents peuvent servir d’appareils IoT, depuis du matériel dédié à la détection d’un seul élément jusqu’aux appareils à usage général, et même votre smartphone! Un smartphone peut utiliser des capteurs pour détecter le monde qui l’entoure et des actionneurs pour interagir avec lui — par exemple, utiliser un capteur GPS pour détecter votre position et un haut-parleur pour vous guider jusqu’à une destination.

✅ Pensez à d’autres systèmes autour de vous qui lisent les données d’un capteur et s’en servent pour prendre des décisions. Le thermostat d’un four en est un exemple. En trouverez-vous d’autres ?

### Internet

Le **volet Internet** d’une application IoT comprend les applications auxquelles l’appareil IoT peut se connecter pour envoyer et recevoir des données, ainsi que d’autres applications capables de traiter les données de l’appareil IoT et de contribuer à décider quelles commandes envoyer aux actionneurs des appareils IoT.

Une configuration typique consiste à disposer d’un service cloud auquel l’appareil IoT se connecte. Ce service cloud gère notamment la sécurité, ainsi que la réception des messages de l’appareil IoT et l’envoi de messages à celui-ci. Il se connecte ensuite à d’autres applications qui peuvent traiter ou stocker les données des capteurs, ou les combiner aux données d’autres systèmes pour prendre des décisions.

Les appareils ne se connectent pas toujours directement à Internet par Wi-Fi ou par une connexion filaire. Certains utilisent un réseau maillé pour communiquer entre eux au moyen de technologies comme Bluetooth et se connectent par l’intermédiaire d’un appareil passerelle doté d’une connexion Internet.

Dans l’exemple d’un thermostat intelligent, le thermostat se connecterait à un service cloud via le Wi-Fi domestique. Il enverrait les données de température à ce service cloud, qui les écrirait dans une base de données afin que le propriétaire puisse consulter les températures actuelles et passées dans une application pour téléphone. Un autre service dans le cloud connaîtrait la température souhaitée par le propriétaire et enverrait des messages à l’appareil IoT via le service cloud pour indiquer au système de chauffage de s’allumer ou de s’éteindre.

![Schéma montrant la température et une molette comme entrées d’un appareil IoT, l’appareil IoT communiquant dans les deux sens avec le cloud, lequel communique à son tour dans les deux sens avec un téléphone, et la commande d’un radiateur comme sortie de l’appareil IoT](../../../../../translated_images/fr/mobile-controlled-thermostat.4a994010473d8d6a.webp)

Une version encore plus intelligente pourrait utiliser l’IA dans le cloud et les données d’autres capteurs connectés à d’autres appareils IoT, comme des capteurs de présence qui détectent les pièces occupées, ainsi que des données comme la météo et même votre calendrier, pour décider comment régler la température de manière intelligente. Par exemple, elle pourrait couper le chauffage si votre calendrier indique que vous êtes en vacances, ou couper le chauffage pièce par pièce selon celles que vous utilisez, en tirant parti des données pour gagner en précision au fil du temps.

![Schéma montrant plusieurs capteurs de température et une molette comme entrées d’un appareil IoT, l’appareil IoT communiquant dans les deux sens avec le cloud, lequel communique à son tour dans les deux sens avec un téléphone, un calendrier et un service météo, et la commande d’un radiateur comme sortie de l’appareil IoT](../../../../../translated_images/fr/smarter-thermostat.a75855f15d2d9e63.webp)

✅ Quelles autres données pourraient rendre plus intelligent un thermostat connecté à Internet ?

### L’IoT en périphérie

Bien que le I de IoT signifie Internet, ces appareils ne sont pas obligés de se connecter à Internet. Dans certains cas, ils peuvent se connecter à des appareils « en périphérie », c’est-à-dire des appareils passerelles exécutés sur votre réseau local, ce qui permet de traiter les données sans faire appel à Internet. Cette solution peut être plus rapide lorsque vous avez beaucoup de données ou une connexion Internet lente. Elle permet de fonctionner hors ligne lorsqu’une connexion Internet n’est pas possible, par exemple sur un navire ou dans une zone sinistrée lors d’une intervention humanitaire, et permet de préserver la confidentialité des données. Certains appareils intègrent du code de traitement créé à l’aide d’outils cloud et l’exécutent localement afin de recueillir les données et d’y répondre sans utiliser une connexion Internet pour prendre une décision.

Un appareil domestique intelligent comme un Apple HomePod, un Amazon Alexa ou un Google Home en est un exemple. Il écoute votre voix à l’aide de modèles d’IA entraînés dans le cloud, mais exécutés localement sur l’appareil. Ces appareils s’« activent » lorsqu’un mot ou une phrase précise est prononcé, puis envoient votre voix sur Internet pour qu’elle soit traitée. L’appareil cesse d’envoyer votre voix au moment opportun, par exemple lorsqu’il détecte une pause dans votre discours. Tout ce que vous dites avant d’activer l’appareil avec le mot de réveil, ainsi que tout ce que vous dites après qu’il a cessé d’écouter, n’est pas envoyé sur Internet au fournisseur de l’appareil et reste donc privé.

✅ Pensez à d’autres situations où la confidentialité est importante et où il serait préférable de traiter les données en périphérie plutôt que dans le cloud. Indice : pensez aux appareils IoT équipés de caméras ou d’autres dispositifs d’imagerie.

### Sécurité de l’IoT

Avec toute connexion Internet, la sécurité est un élément important à prendre en compte. Une vieille plaisanterie prétend que le S de IoT signifie « Security » (sécurité) — il n’y a pas de « S » dans IoT, ce qui sous-entend que ce n’est pas sécurisé.

Les appareils IoT se connectent à un service cloud et ne sont donc aussi sécurisés que celui-ci : si votre service cloud autorise n’importe quel appareil à se connecter, des données malveillantes peuvent être envoyées ou des virus peuvent être propagés. Cela peut avoir de très réelles conséquences, car les appareils IoT interagissent avec d’autres appareils et les commandent. Par exemple, le ver [Stuxnet](https://wikipedia.org/wiki/Stuxnet) a manipulé les vannes de centrifugeuses pour les endommager. Des pirates ont également profité d’une [sécurité insuffisante pour accéder à des babyphones](https://www.npr.org/sections/thetwo-way/2018/06/05/617196788/s-c-mom-says-baby-monitor-was-hacked-experts-say-many-devices-are-vulnerable) et à d’autres appareils de surveillance domestique.

> 💁 Parfois, les appareils IoT et les appareils en périphérie fonctionnent sur un réseau complètement isolé d’Internet afin de préserver la confidentialité et la sécurité des données. C’est ce qu’on appelle l’ [isolement physique](https://wikipedia.org/wiki/Air_gap_(networking)).

## Une plongée plus approfondie dans les microcontrôleurs

Lors de la dernière leçon, nous avons présenté les microcontrôleurs. Approfondissons maintenant le sujet.

### CPU

La CPU est le « cerveau » du microcontrôleur. C’est le processeur qui exécute votre code et peut envoyer des données à tous les appareils connectés et en recevoir. Les CPU peuvent comporter un ou plusieurs cœurs — autrement dit, une ou plusieurs unités de traitement capables de travailler ensemble pour exécuter votre code.

Les CPU s’appuient sur une horloge qui bat des millions, voire des milliards de fois par seconde. Chaque battement, ou cycle, synchronise les actions que peut effectuer la CPU. À chaque battement, la CPU peut exécuter une instruction d’un programme, par exemple récupérer des données d’un appareil externe ou effectuer un calcul mathématique. Ce cycle régulier permet de terminer toutes les actions avant le traitement de l’instruction suivante.

Plus le cycle d’horloge est rapide, plus le nombre d’instructions traitées chaque seconde est élevé, et plus la CPU est rapide. La vitesse des CPU se mesure en [hertz (Hz)](https://wikipedia.org/wiki/Hertz), une unité standard dans laquelle 1 Hz correspond à un cycle, ou battement d’horloge, par seconde.

> 🎓 La vitesse des CPU est souvent exprimée en MHz ou en GHz. 1 MHz équivaut à 1 million de Hz, et 1 GHz à 1 milliard de Hz.

> 💁 Les CPU exécutent les programmes selon le [cycle recherche-décodage-exécution](https://wikipedia.org/wiki/Instruction_cycle). À chaque battement d’horloge, la CPU récupère l’instruction suivante en mémoire, la décode, puis l’exécute, par exemple à l’aide d’une unité arithmétique et logique (ALU) pour additionner 2 nombres. Certaines opérations nécessitent plusieurs battements ; le cycle suivant ne commence donc qu’au battement qui suit la fin de l’instruction.

![Les cycles recherche-décodage-exécution : l’instruction est récupérée dans le programme stocké dans la RAM, puis décodée et exécutée par une CPU](../../../../../translated_images/fr/fetch-decode-execute.2fd6f150f6280392.webp)

Les microcontrôleurs ont des fréquences d’horloge bien plus basses que les ordinateurs de bureau ou portables, voire que la plupart des smartphones. Le Wio Terminal, par exemple, est équipé d’une CPU fonctionnant à 120 MHz, soit 120 000 000 cycles par seconde.

✅ Un PC ou un Mac moyen possède une CPU multicœur fonctionnant à plusieurs gigahertz, ce qui signifie que l’horloge bat des milliards de fois par seconde. Recherchez la fréquence d’horloge de votre ordinateur et comparez-la à celle du Wio Terminal pour savoir combien de fois elle est plus élevée.

Chaque cycle d’horloge consomme de l’énergie et produit de la chaleur. Plus les battements sont rapides, plus la consommation d’énergie et la chaleur produite sont importantes. Les PC sont équipés de dissipateurs thermiques et de ventilateurs pour évacuer la chaleur ; sans eux, ils surchaufferaient et s’arrêteraient en quelques secondes. Les microcontrôleurs n’ont souvent ni l’un ni l’autre, car ils chauffent beaucoup moins et fonctionnent donc beaucoup plus lentement. Les PC fonctionnent sur secteur ou avec de grosses batteries pendant quelques heures ; les microcontrôleurs peuvent fonctionner pendant des jours, des mois, voire des années avec de petites batteries. Les microcontrôleurs peuvent aussi comporter des cœurs fonctionnant à différentes vitesses et passer à des cœurs plus lents et moins énergivores lorsque la charge de la CPU est faible, afin de réduire la consommation d’énergie.

> 💁 Certains PC et Mac adoptent la même combinaison de cœurs rapides et puissants et de cœurs plus lents et moins énergivores, en basculant entre eux pour économiser la batterie. Par exemple, la puce M1 des derniers ordinateurs portables Apple peut alterner entre 4 cœurs performants et 4 cœurs économes en énergie afin d’optimiser l’autonomie ou la vitesse en fonction de la tâche exécutée.

✅ Faites quelques recherches : lisez l’article de Wikipédia sur les CPU [Article Wikipédia sur les CPU](https://wikipedia.org/wiki/Central_processing_unit)

#### Tâche

Étudiez le Wio Terminal.

Si vous utilisez un Wio Terminal pour ces leçons, essayez d’identifier la CPU. Repérez la section *Aperçu du matériel* de la [page produit du Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) pour voir une image de ses composants internes, puis essayez de repérer la CPU à travers la fenêtre en plastique transparent située à l’arrière.

### Mémoire

Les microcontrôleurs possèdent généralement deux types de mémoire : la mémoire programme et la mémoire vive (RAM).

La mémoire programme est non volatile, ce qui signifie que son contenu est conservé lorsque l’appareil n’est plus alimenté. Elle stocke le code de votre programme.

La RAM est la mémoire utilisée par le programme pour s’exécuter. Elle contient les variables allouées par votre programme ainsi que les données recueillies par les périphériques. La RAM est volatile : en cas de coupure de courant, son contenu est perdu, ce qui réinitialise de fait votre programme.

> 🎓 La mémoire programme stocke votre code et le conserve lorsque l’appareil n’est plus alimenté.

> 🎓 La RAM sert à exécuter votre programme et est réinitialisée lorsque l’appareil n’est plus alimenté.

Comme pour le processeur, la mémoire d’un microcontrôleur est plusieurs ordres de grandeur plus petite que celle d’un PC ou d’un Mac. Un PC typique peut avoir 8 gigaoctets (GB) de RAM, soit 8 000 000 000 octets, chaque octet pouvant stocker une seule lettre ou un nombre compris entre 0 et 255. Un microcontrôleur ne disposerait que de quelques kilooctets (KB) de RAM, un kilooctet correspondant à 1 000 octets. Le Wio Terminal mentionné plus haut dispose de 192 KB de RAM, soit 192 000 octets — plus de 40 000 fois moins qu’un PC moyen!

Le schéma ci-dessous montre la différence de taille relative entre 192 KB et 8 GB : le petit point au centre représente 192 KB.

![Comparaison entre 192 KB et 8 GB — plus de 40 000 fois plus grand](../../../../../translated_images/fr/ram-comparison.6beb73541b42ac6f.webp)

Le stockage des programmes est également plus limité que sur un PC. Un PC typique peut avoir un disque dur de 500 GB pour stocker les programmes, tandis qu’un microcontrôleur ne peut disposer que de quelques kilooctets, voire de quelques mégaoctets (MB) de stockage (1 MB correspond à 1 000 KB, soit 1 000 000 octets). Le Wio Terminal dispose de 4 MB de stockage des programmes.

✅ Faites quelques recherches : quelle quantité de RAM et d’espace de stockage possède l’ordinateur que vous utilisez pour lire ceci ? Comment cela se compare-t-il à un microcontrôleur ?

### Entrée/Sortie

Les microcontrôleurs ont besoin de connexions d’entrée et de sortie (I/O) pour lire les données des capteurs et envoyer des signaux de commande aux actionneurs. Ils comprennent généralement plusieurs broches d’entrée/sortie (GPIO) . Ces broches peuvent être configurées par logiciel comme des entrées (c’est-à-dire qu’elles reçoivent un signal)ou comme des sorties (elles envoient un signal).

🧠⬅️ Les broches d’entrée servent à lire les valeurs des capteurs

🧠➡️ Les broches de sortie envoient des instructions aux actionneurs

✅ Vous en apprendrez davantage à ce sujet dans une prochaine leçon.

#### Tâche

Étudiez le Wio Terminal.

Si vous utilisez un Wio Terminal pour ces leçons, repérez les broches GPIO. Consultez la section *Schéma des broches* de la [page produit du Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) pour savoir quelles broches sont lesquelles. Le Wio Terminal est fourni avec un autocollant à apposer au dos, indiquant les numéros des broches. Ajoutez-le maintenant si ce n’est pas déjà fait.

### Taille physique

Les microcontrôleurs sont généralement de petite taille. Le plus petit, le [MCU Freescale Kinetis KL03 est assez petit pour tenir dans la fossette d’une balle de golf](https://www.edn.com/tiny-arm-cortex-m0-based-mcu-shrinks-package/). Le processeur d’un PC peut à lui seul mesurer 40 mm x 40 mm, sans compter les dissipateurs thermiques et les ventilateurs nécessaires pour qu’il puisse fonctionner plus de quelques secondes sans surchauffer : il est donc nettement plus grand qu’un microcontrôleur complet. Le kit de développement Wio Terminal, avec son microcontrôleur, son boîtier, son écran et divers connecteurs et composants, n’est pas beaucoup plus grand qu’un processeur Intel i9 nu et est nettement plus petit qu’un processeur muni d’un dissipateur thermique et d’un ventilateur!

| Appareil                          | Taille                  |
| ------------------------------- | --------------------- |
| Freescale Kinetis KL03          | 1,6 mm x 2 mm x 1 mm     |
| Wio Terminal                    | 72 mm x 57 mm x 12 mm    |
| Processeur Intel i9, dissipateur thermique et ventilateur | 136 mm x 145 mm x 103 mm |

### Frameworks et systèmes d’exploitation

En raison de leur faible vitesse et de leur mémoire limitée, les microcontrôleurs n’exécutent pas de système d’exploitation (OS) au sens où on l’entend sur un ordinateur de bureau. Le système d’exploitation qui fait fonctionner votre ordinateur (Windows, Linux ou macOS) nécessite beaucoup de mémoire et de puissance de calcul pour exécuter des tâches qui sont tout à fait inutiles pour un microcontrôleur. Rappelez-vous que les microcontrôleurs sont généralement programmés pour effectuer une ou plusieurs tâches très précises, contrairement à un ordinateur polyvalent comme un PC ou un Mac, qui doit prendre en charge une interface utilisateur, lire de la musique ou des films, fournir des outils pour rédiger des documents ou du code, faire tourner des jeux ou naviguer sur Internet.

Pour programmer un microcontrôleur sans système d’exploitation, vous avez besoin d’outils qui vous permettent de compiler votre code afin que le microcontrôleur puisse l’exécuter, en utilisant des API capables de communiquer avec les périphériques. Chaque microcontrôleur est différent. Les fabricants prennent donc généralement en charge des frameworks standard qui vous permettent de suivre une « recette » commune pour compiler votre code et l’exécuter sur tout microcontrôleur compatible avec ce framework.

Vous pouvez programmer des microcontrôleurs avec un système d’exploitation, souvent appelé système d’exploitation temps réel (RTOS), car ces systèmes sont conçus pour gérer en temps réel l’envoi et la réception de données vers et depuis les périphériques. Ils sont très légers et offrent des fonctionnalités telles que :

* Le multithreading, qui permet à votre code d’exécuter plusieurs blocs de code en même temps, soit sur plusieurs cœurs, soit en alternant sur un seul cœur
* La mise en réseau, qui permet de communiquer de manière sécurisée sur Internet
* Une interface utilisateur graphique (GUI) et des composants permettant de créer des interfaces utilisateur (UI) sur les appareils dotés d’un écran.

✅ Renseignez-vous sur quelques systèmes d’exploitation temps réel : [Azure RTOS](https://azure.microsoft.com/services/rtos/?WT.mc_id=academic-17441-jabenn), [FreeRTOS](https://www.freertos.org), [Zephyr](https://www.zephyrproject.org)

#### Arduino

![Le logo Arduino](../../../../../images/arduino-logo.svg)

[Arduino](https://www.arduino.cc) est probablement le framework pour microcontrôleurs le plus populaire, en particulier auprès des étudiants, des amateurs et des makers. Arduino est une plateforme électronique open source qui associe logiciel et matériel. Vous pouvez acheter des cartes compatibles Arduino auprès d’Arduino ou d’autres fabricants, puis les programmer avec le framework Arduino.

Les cartes Arduino sont programmées en C ou en C++. L’utilisation du C/C++ permet de compiler votre code en un programme très petit et rapide, ce qui est nécessaire sur un appareil aux ressources limitées comme un microcontrôleur. Le cœur d’une application Arduino est appelé un sketch et consiste en du code C/C++ comportant 2 fonctions : `setup` et `loop`fonction `setup` fonction `loop` de nouveau, en boucle, jusqu’à la coupure de l’alimentation.

Vous écririez le code de configuration dans la fonction `setup` , par exemple pour vous connecter au Wi-Fi et aux services cloud ou initialiser les broches d’entrée et de sortie. Votre boucle contiendrait ensuite le code de traitement, par exemple la lecture d’un capteur et l’envoi de sa valeur vers le cloud. En général, vous ajouteriez un délai à chaque boucle. Par exemple, si vous ne souhaitez envoyer les données du capteur que toutes les 10 secondes, vous ajouteriez un délai de 10 secondes à la fin de la boucle afin que le microcontrôleur puisse se mettre en veille pour économiser de l’énergie, puis relancer la boucle 10 secondes plus tard, au moment voulu.

![Un sketch Arduino qui exécute d’abord setup, puis relance loop en continu](../../../../../translated_images/fr/arduino-sketch.79590cb837ff7a7c.webp)

✅ Cette architecture de programme est appelée *boucle événementielle* ou *boucle de messages*. De nombreuses applications utilisent ce mécanisme en arrière-plan, qui est la norme pour la plupart des applications de bureau exécutées sur des systèmes d’exploitation comme Windows, macOS ou Linux. La `loop` écoute les messages provenant des composants de l’interface utilisateur, tels que les boutons, ou d’appareils comme le clavier, puis y répond. Vous pouvez en apprendre davantage dans cet [article sur la boucle événementielle](https://wikipedia.org/wiki/Event_loop).

Arduino fournit des bibliothèques standard pour interagir avec les microcontrôleurs et les broches d’E/S/, avec différentes implémentations internes permettant de fonctionner sur différents microcontrôleurs. Par exemple, la [`delay` fonction](https://www.arduino.cc/reference/en/language/functions/time/delay/) met le programme en pause pendant une durée donnée, la [`digitalRead` fonction](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalread/) lit une valeur `HIGH` ou `LOW` sur la broche indiquée, quelle que soit la carte sur laquelle le code est exécuté. Grâce à ces bibliothèques standard, le code Arduino écrit pour une carte peut être recompilé et exécuté sur toute autre carte Arduino, à condition que les broches soient les mêmes et que les cartes prennent en charge les mêmes fonctionnalités.

Il existe un vaste écosystème de bibliothèques Arduino tierces qui vous permettent d’ajouter des fonctionnalités à vos projets Arduino, par exemple l’utilisation de capteurs et d’actionneurs ou la connexion à des services cloud IoT.

##### Tâche

Étudiez le Wio Terminal.

Si vous utilisez un Wio Terminal pour ces leçons, relisez le code écrit lors de la dernière leçon. Repérez les fonctions `setup` et `loop` . Surveillez la sortie série et vérifiez que la fonction loop est appelée à plusieurs reprises. Essayez d’ajouter du code à la fonction `setup` pour écrire sur le port série, puis observez que ce code n’est appelé qu’une seule fois à chaque redémarrage. Essayez de redémarrer votre appareil à l’aide de l’interrupteur situé sur le côté pour constater que ce code est exécuté à chaque redémarrage.

## Approfondissement : les ordinateurs monocartes

Dans la dernière leçon, nous avons présenté les ordinateurs monocartes. Examinons-les maintenant plus en détail.

### Raspberry Pi

![Le logo Raspberry Pi](../../../../../translated_images/fr/raspberry-pi-logo.4efaa16605cee054.webp)

La [Raspberry Pi Foundation](https://www.raspberrypi.org) est une association caritative britannique fondée en 2009 pour promouvoir l’étude de l’informatique, en particulier dans les écoles. Dans le cadre de cette mission, elle a développé un ordinateur monocarte appelé Raspberry Pi. Les Raspberry Pi sont actuellement disponibles en 3 variantes : un modèle standard, le plus petit Pi Zero et un module de calcul qui peut être intégré à votre appareil IoT final.

![Un Raspberry Pi 4](../../../../../translated_images/fr/raspberry-pi-4.fd4590d308c3d456.webp)

La dernière version du Raspberry Pi standard est le Raspberry Pi 4B. Celui-ci est doté d’un processeur (à 4 cœurs) fonctionnant à 1,5 GHz, de 2, 4 ou 8 GB de RAM, d’un port Ethernet gigabit, du Wi-Fi, de 2 ports HDMI compatibles avec les écrans 4K, d’un port de sortie audio et vidéo composite, de ports USB (2 USB 2.0, 2 USB 3.0), de 40 broches GPIO, d’un connecteur pour module caméra Raspberry Pi et d’un emplacement pour carte SD. Le tout est intégré sur une carte de 88 mm x 58 mm x 19,5 mm, alimentée par un bloc d’alimentation USB-C de 3 A. Les prix commencent à$35, bien moins cher qu’un PC ou un Mac.

> 💁 Il existe également le Pi400, un ordinateur tout-en-un avec un Pi4 intégré à un clavier.

![Un Raspberry Pi Zero](../../../../../translated_images/fr/raspberry-pi-zero.f7a4133e1e7d54bb.webp)

Le Pi Zero est beaucoup plus petit et consomme moins d’énergie. Il possède un processeur monocœur de 1 GHz, 512 MB de RAM et le Wi-Fi (sur le modèle Zero W), un seul port HDMI, un port micro-USB, 40 broches GPIO, un connecteur pour module caméra Raspberry Pi et un emplacement pour carte SD. Il mesure 65 mm x 30 mm x 5 mm et consomme très peu d’énergie. Le Zero coûte$5, et la version W avec Wi-Fi coûte US$10.

> 🎓 Les processeurs de ces deux appareils sont des processeurs ARM, contrairement aux processeurs Intel/AMD x86 ou x64 que l’on trouve dans la plupart des PC et des Mac. Ils sont similaires aux processeurs de certains microcontrôleurs, ainsi que de presque tous les téléphones mobiles, du Microsoft Surface X et des nouveaux Mac Apple équipés de puces Apple Silicon.

Toutes les variantes du Raspberry Pi utilisent une version de Debian Linux appelée Raspberry Pi OS. Celle-ci existe en version allégée, sans environnement de bureau, idéale pour les projets « headless » qui ne nécessitent pas d’écran, ou en version complète avec un environnement de bureau, un navigateur Web, des applications bureautiques, des outils de programmation et des jeux. Comme le système d’exploitation est une version de Debian Linux, vous pouvez installer toute application ou tout outil fonctionnant sous Debian et conçu pour le processeur ARM intégré au Pi.

#### Tâche

Étudiez le Raspberry Pi.

Si vous utilisez un Raspberry Pi pour ces leçons, renseignez-vous sur les différents composants matériels de la carte.

* Vous trouverez des renseignements sur les processeurs utilisés sur la [page de documentation sur le matériel Raspberry Pi](https://www.raspberrypi.org/documentation/hardware/raspberrypi/). Renseignez-vous sur le processeur utilisé dans le Pi que vous possédez.
* Repérez les broches GPIO. Pour en savoir plus, consultez la [documentation GPIO Raspberry Pi](https://www.raspberrypi.org/documentation/hardware/raspberrypi/gpio/README.md). Utilisez le [guide d’utilisation des broches GPIO](https://www.raspberrypi.org/documentation/usage/gpio/README.md) pour identifier les différentes broches de votre Pi.

### Programmation des ordinateurs monocartes

Les ordinateurs monocartes sont des ordinateurs complets qui exécutent un système d’exploitation complet. Vous pouvez donc utiliser un large éventail de langages de programmation, de frameworks et d’outils pour les programmer, contrairement aux microcontrôleurs qui dépendent de la prise en charge de la carte par des frameworks comme Arduino. La plupart des langages de programmation disposent de bibliothèques permettant d’accéder aux broches GPIO pour envoyer et recevoir des données provenant des capteurs et des actionneurs.

✅ Quels langages de programmation connaissez-vous ? Sont-ils pris en charge sous Linux ?

Python est le langage de programmation le plus couramment utilisé pour créer des applications IoT sur un Raspberry Pi. Il existe un vaste écosystème de matériel conçu pour le Pi, et presque tous ces éléments comprennent le code nécessaire pour les utiliser sous forme de bibliothèques Python. Certains éléments de ces écosystèmes reposent sur des « hats » — ainsi appelés parce qu’ils se placent sur le Pi comme un chapeau et se connectent à une grande prise reliée aux 40 broches GPIO. Ces hats offrent des fonctionnalités supplémentaires, comme des écrans, des capteurs, des voitures télécommandées ou des adaptateurs permettant de brancher des capteurs à l’aide de câbles standardisés

### Utilisation des ordinateurs monocartes dans les déploiements IoT professionnels

Les ordinateurs monocartes sont utilisés pour des déploiements IoT professionnels, et pas seulement comme kits de développement. Ils peuvent offrir un moyen puissant de contrôler du matériel et d’exécuter des tâches complexes, comme l’exécution de modèles d’apprentissage automatique. Par exemple, il existe un [module de calcul Raspberry Pi 4](https://www.raspberrypi.org/blog/raspberry-pi-compute-module-4/) qui fournit toute la puissance d’un Raspberry Pi 4 dans un format compact et moins coûteux, sans la plupart des ports, conçu pour être intégré à du matériel personnalisé.

---

## 🚀 Défi

Le défi de la dernière leçon consistait à répertorier autant d’appareils IoT que possible présents chez vous, à l’école ou sur votre lieu de travail. Pour chacun de ces appareils, pensez-vous qu’il repose sur des microcontrôleurs, des ordinateurs monocartes, ou même un mélange des deux ?

## Quiz de fin de cours

[Quiz de fin de cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/4)

## Révision et étude autonome

* Lisez le [guide de démarrage d’Arduino](https://www.arduino.cc/en/Guide/Introduction) pour mieux comprendre la plateforme Arduino.
* Lisez l’ [introduction au Raspberry Pi 4](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/) pour en savoir plus sur les Raspberry Pi.
* Pour en savoir plus sur certains concepts et acronymes, consultez l’article [Que signifient les CPU, MPU, MCU et GPU ? — article du Electrical Engineering Journal](https://www.eejournal.com/article/what-the-faq-are-cpus-mpus-mcus-and-gpus/).

✅ Utilisez ces guides, ainsi que les coûts indiqués en suivant les liens du [guide du matériel](../../../hardware.md) pour choisir la plateforme matérielle que vous souhaitez utiliser, ou décider si vous préférez utiliser un appareil virtuel.

## Devoir

[Comparer les microcontrôleurs et les ordinateurs monocartes et établir leurs différences](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->