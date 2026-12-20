# Sécurisez votre plante

![Vue d’ensemble de cette leçon sous forme de sketchnote](../../../../../translated_images/fr/lesson-10.829c86b80b9403bb.webp)

> Sketchnote réalisée par [Nitya Narasimhan](https://github.com/nitya). Cliquez sur l’image pour l’agrandir.

## Quiz préliminaire

[Quiz préliminaire](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/19)

## Introduction

Au cours des dernières leçons, vous avez créé un appareil IoT de surveillance du sol et l’avez connecté au cloud. Mais que se passerait-il si des pirates travaillant pour un agriculteur rival parvenaient à prendre le contrôle de vos appareils IoT ? Et s’ils envoyaient des relevés d’humidité du sol élevés afin que vos plantes ne soient jamais arrosées, ou s’ils activaient votre système d’arrosage en permanence, tuant vos plantes par excès d’eau et vous coûtant une petite fortune en eau ?

Dans cette leçon, vous apprendrez à sécuriser les appareils IoT. Comme il s’agit de la dernière leçon de ce projet, vous apprendrez également à supprimer vos ressources cloud afin de réduire les coûts éventuels.

Dans cette leçon, nous aborderons :

* [Pourquoi faut-il sécuriser les appareils IoT ?](#why-do-you-need-to-secure-iot-devices)
* [Cryptographie](#cryptography)
* [Sécuriser vos appareils IoT](#secure-your-iot-devices)
* [Générer et utiliser un certificat X.509](#generate-and-use-an-x.509-certificates)

> 🗑 Il s’agit de la dernière leçon de ce projet. Après avoir terminé cette leçon et le devoir, n’oubliez donc pas de supprimer vos services cloud. Vous aurez besoin de ces services pour terminer le devoir ; assurez-vous donc de le faire d’abord.
>
> Consultez [le guide de nettoyage de votre projet](../../../clean-up.md) si nécessaire pour savoir comment procéder.

## Pourquoi faut-il sécuriser les appareils IoT ?

La sécurité de l’IoT consiste à s’assurer que seuls les appareils prévus peuvent se connecter à votre service IoT cloud et lui transmettre des données de télémétrie, et que seul votre service cloud peut envoyer des commandes à vos appareils. Les données IoT peuvent également être personnelles, notamment des données médicales ou intimes ; toute votre application doit donc tenir compte de la sécurité afin d’empêcher la fuite de ces données.

Si votre application IoT n’est pas sécurisée, elle comporte plusieurs risques :

* Un appareil contrefait pourrait envoyer des données incorrectes et amener votre application à réagir de manière inappropriée. Par exemple, il pourrait envoyer constamment des relevés d’humidité du sol élevés, empêchant votre système d’irrigation de se mettre en marche et entraînant la mort de vos plantes par manque d’eau
* Des utilisateurs non autorisés pourraient lire les données des appareils IoT, notamment des données personnelles ou des données essentielles à une entreprise
* Des pirates pourraient envoyer des commandes pour contrôler un appareil d’une manière susceptible d’endommager celui-ci ou le matériel qui y est connecté
* En se connectant à un appareil IoT, des pirates peuvent s’en servir pour accéder à d’autres réseaux et ainsi pénétrer dans des systèmes privés
* Des utilisateurs malveillants pourraient accéder à des données personnelles et s’en servir pour faire du chantage

Ces situations existent dans le monde réel et se produisent constamment. Quelques exemples ont été présentés dans les leçons précédentes, mais en voici d’autres :

* En 2018, des pirates ont utilisé un point d’accès Wi-Fi ouvert sur le thermostat d’un aquarium pour accéder au réseau d’un casino et voler des données. [The Hacker News – Un casino piraté par l’intermédiaire du thermomètre connecté de son aquarium](https://thehackernews.com/2018/04/iot-hacking-thermometer.html)
* En 2016, le botnet Mirai a lancé une attaque par déni de service contre Dyn, un fournisseur d’accès à Internet, paralysant une grande partie d’Internet. Ce botnet utilisait un logiciel malveillant pour se connecter à des appareils IoT, tels que des enregistreurs vidéo numériques et des caméras, qui utilisaient des noms d’utilisateur et des mots de passe par défaut, puis lançait l’attaque à partir de ceux-ci. [The Guardian – Selon des experts, l’attaque DDoS qui a perturbé Internet est la plus importante de l’histoire](https://www.theguardian.com/technology/2016/oct/26/ddos-attack-dyn-mirai-botnet)
* Spiral Toys avait rendu accessible sur Internet une base de données contenant les utilisateurs de ses jouets connectés CloudPets. [Troy Hunt – Les données des peluches connectées CloudPets ont fuité et ont été prises en otage, exposant les messages vocaux d’enfants](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/).
* Strava a identifié les coureurs que vous aviez croisés et affiché leurs itinéraires, permettant ainsi à des inconnus de voir où vous habitez. [Kim Komndo – Une application de fitness peut conduire un inconnu directement chez vous : modifiez ce paramètre](https://www.komando.com/security-privacy/strava-fitness-app-privacy/755349/).

✅ Faites quelques recherches : cherchez d’autres exemples de piratages IoT et de fuites de données IoT, en particulier concernant des objets personnels comme les brosses à dents ou les balances connectées à Internet. Réfléchissez aux conséquences que ces piratages pourraient avoir pour les victimes ou les clients.

> 💁 La sécurité est un sujet immense, et cette leçon ne couvrira que quelques notions de base sur la connexion de votre appareil au cloud. D’autres sujets ne seront pas abordés, notamment la surveillance des modifications de données pendant leur transmission, le piratage direct des appareils ou la modification de leur configuration. Le piratage IoT représente une menace telle que des outils comme [Azure Defender for IoT](https://azure.microsoft.com/services/azure-defender-for-iot/?WT.mc_id=academic-17441-jabenn) ont été développés. Ces outils ressemblent aux antivirus et aux outils de sécurité que vous pourriez avoir sur votre ordinateur, mais ils sont conçus pour les appareils IoT de petite taille et à faible consommation d’énergie.

## Cryptographie

Lorsqu’un appareil se connecte à un service IoT, il utilise un identifiant pour s’identifier. Le problème, c’est que cet identifiant peut être cloné : un pirate pourrait configurer un appareil malveillant qui utilise le même identifiant qu’un appareil réel, mais envoie de fausses données.

![Des appareils légitimes et malveillants pourraient utiliser le même identifiant pour envoyer des données de télémétrie](../../../../../translated_images/fr/iot-device-and-hacked-device-connecting.e0671675df74d6d9.webp)

Pour contourner ce problème, on convertit les données envoyées en un format brouillé, à l’aide d’une valeur connue uniquement de l’appareil et du cloud pour brouiller les données. Ce procédé s’appelle le *chiffrement*, et la valeur utilisée pour chiffrer les données s’appelle une *clé de chiffrement*.

![Si le chiffrement est utilisé, seuls les messages chiffrés seront acceptés ; les autres seront rejetés](../../../../../translated_images/fr/iot-device-and-hacked-device-connecting-encryption.5941aff601fc978f.webp)

Le service cloud peut ensuite convertir les données dans un format lisible à l’aide d’un procédé appelé *déchiffrement*, qui utilise soit la même clé de chiffrement, soit une *clé de déchiffrement*. Si la clé ne permet pas de déchiffrer le message chiffré, cela signifie que l’appareil a été piraté et le message est rejeté.

La technique utilisée pour chiffrer et déchiffrer s’appelle la *cryptographie*.

### Les débuts de la cryptographie

Les premières formes de cryptographie étaient des chiffrements par substitution, qui remontent à 3 500 ans. Ces chiffrements consistent à remplacer une lettre par une autre. Par exemple, le [chiffrement de César](https://wikipedia.org/wiki/Caesar_cipher) consiste à décaler l’alphabet d’un nombre défini de lettres ; seul l’expéditeur du message chiffré et son destinataire prévu savent de combien de lettres le décaler.

Le [chiffrement de Vigenère](https://wikipedia.org/wiki/Vigenère_cipher) a poussé cette idée plus loin en utilisant des mots pour chiffrer le texte, de sorte que chaque lettre du texte original soit décalée d’un nombre différent, au lieu de toujours décaler les lettres du même nombre de positions.

La cryptographie a servi à de nombreuses fins, comme protéger la recette d’un émail de potier dans l’ancienne Mésopotamie, écrire des billets d’amour secrets en Inde ou garder secrètes les formules magiques de l’Égypte ancienne.

### La cryptographie moderne

La cryptographie moderne est beaucoup plus avancée, ce qui la rend plus difficile à déchiffrer que les méthodes anciennes. Elle utilise des mathématiques complexes pour chiffrer les données avec un nombre bien trop important de clés possibles pour qu’une attaque par force brute soit réalisable.

La cryptographie est utilisée de nombreuses façons pour sécuriser les communications. Si vous lisez cette page sur GitHub, vous remarquerez peut-être que l’adresse du site Web commence par *HTTPS*, ce qui signifie que les communications entre votre navigateur et les serveurs Web de GitHub sont chiffrées. Si quelqu’un parvenait à lire le trafic Internet circulant entre votre navigateur et GitHub, il ne pourrait pas lire les données, puisqu’elles sont chiffrées. Votre ordinateur peut même chiffrer toutes les données de votre disque dur ; ainsi, si quelqu’un le vole, il ne pourra lire aucune de vos données sans votre mot de passe.

> 🎓 HTTPS signifie HyperText Transfer Protocol **Secure**

Malheureusement, tout n’est pas sécurisé. Certains appareils n’ont aucune sécurité ; d’autres sont protégés par des clés faciles à déchiffrer, ou parfois par une clé identique pour tous les appareils du même type. Des appareils IoT très personnels ont été signalés comme partageant tous le même mot de passe pour s’y connecter par Wi-Fi ou Bluetooth. Si vous pouvez vous connecter à votre propre appareil, vous pouvez aussi vous connecter à celui de quelqu’un d’autre. Une fois connecté, vous pourriez accéder à des données très privées ou prendre le contrôle de son appareil.

> 💁 Malgré la complexité de la cryptographie moderne et les affirmations selon lesquelles le déchiffrement pourrait prendre des milliards d’années, l’essor de l’informatique quantique laisse entrevoir la possibilité de déchiffrer toutes les formes de chiffrement connues en très peu de temps!

### Clés symétriques et asymétriques

Il existe deux types de chiffrement : symétrique et asymétrique.

**Le chiffrement symétrique** utilise la même clé pour chiffrer et déchiffrer les données. L’expéditeur et le destinataire doivent tous deux connaître la même clé. C’est le type le moins sécurisé, car la clé doit être partagée d’une manière ou d’une autre. Pour envoyer un message chiffré à un destinataire, l’expéditeur pourrait d’abord devoir lui envoyer la clé.

![Le chiffrement à clé symétrique utilise la même clé pour chiffrer et déchiffrer un message](../../../../../translated_images/fr/send-message-symmetric-key.a2e8ad0d495896ff.webp)

Si la clé est volée pendant son transfert, ou si l’expéditeur ou le destinataire est piraté et que la clé est découverte, le chiffrement peut être compromis.

![Le chiffrement à clé symétrique n’est sécurisé que si un pirate n’obtient pas la clé ; sinon, il peut intercepter et déchiffrer le message](../../../../../translated_images/fr/send-message-symmetric-key-hacker.e7cb53db1707adfb.webp)

**Le chiffrement asymétrique** utilise deux clés : une clé de chiffrement et une clé de déchiffrement, désignées comme une paire de clés publique/et privée. La clé publique sert à chiffrer le message, mais ne peut pas servir à le déchiffrer ; la clé privée sert à déchiffrer le message, mais ne peut pas servir à le chiffrer.

![Le chiffrement asymétrique utilise une clé différente pour chiffrer et déchiffrer. La clé de chiffrement est transmise aux expéditeurs des messages afin qu’ils puissent chiffrer un message avant de l’envoyer au destinataire qui possède les clés](../../../../../translated_images/fr/send-message-asymmetric.7abe327c62615b8c.webp)

Le destinataire partage sa clé publique, que l’expéditeur utilise pour chiffrer le message. Une fois le message envoyé, le destinataire le déchiffre à l’aide de sa clé privée. Le chiffrement asymétrique est plus sûr, car le destinataire garde sa clé privée secrète et ne la partage jamais. N’importe qui peut obtenir la clé publique, puisqu’elle ne sert qu’à chiffrer les messages.

Le chiffrement symétrique est plus rapide que le chiffrement asymétrique, tandis que le chiffrement asymétrique est plus sûr. Certains systèmes utilisent les deux : le chiffrement asymétrique sert à chiffrer et à partager la clé symétrique, puis la clé symétrique sert à chiffrer toutes les données. Cela rend le partage de la clé symétrique entre l’expéditeur et le destinataire plus sûr, et le chiffrement et le déchiffrement des données plus rapides.

## Sécuriser vos appareils IoT

Les appareils IoT peuvent être sécurisés à l’aide du chiffrement symétrique ou asymétrique. Le chiffrement symétrique est plus simple, mais moins sûr.

### Clés symétriques

Lorsque vous avez configuré votre appareil IoT pour interagir avec IoT Hub, vous avez utilisé une chaîne de connexion. Voici un exemple de chaîne de connexion :

```output
HostName=soil-moisture-sensor.azure-devices.net;DeviceId=soil-moisture-sensor;SharedAccessKey=Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=
```

Cette chaîne de connexion se compose de trois parties séparées par des points-virgules, chaque partie comprenant une clé et une valeur :

| Clé | Valeur | Description |
| --- | ----- | ----------- |
| HostName | `soil-moisture-sensor.azure-devices.net` | L’URL d’IoT Hub |
| DeviceId | `soil-moisture-sensor` | L’identifiant unique de l’appareil |
| SharedAccessKey | `Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=` | Une clé symétrique connue de l’appareil et d’IoT Hub |

La dernière partie de cette chaîne de connexion, la `SharedAccessKey`, est la clé symétrique connue à la fois de l’appareil et d’IoT Hub. Cette clé n’est jamais envoyée de l’appareil vers le cloud, ni du cloud vers l’appareil. Elle sert plutôt à chiffrer les données envoyées ou reçues.

✅ Faites une expérience. Que pensez-vous qu’il se passera si vous modifiez la partie `SharedAccessKey` de la chaîne de connexion utilisée pour connecter votre appareil IoT ? Essayez.

Lorsque l’appareil tente de se connecter pour la première fois, il envoie une signature d’accès partagé (SAS) sous forme de jeton, qui comprend l’URL d’IoT Hub, un horodatage indiquant l’expiration de la signature d’accès (généralement un jour après l’heure actuelle)et une signature. Cette signature se compose de l’URL et de l’heure d’expiration chiffrées à l’aide de la clé d’accès partagé de la chaîne de connexion.

IoT Hub déchiffre cette signature avec la clé d’accès partagé et, si la valeur déchiffrée correspond à l’URL et à l’expiration, l’appareil est autorisé à se connecter. Il vérifie également que l’heure actuelle est antérieure à l’expiration, afin d’empêcher un appareil malveillant de capturer le jeton SAS d’un appareil réel et de l’utiliser.

C’est une manière ingénieuse de vérifier que l’expéditeur est bien l’appareil attendu. En envoyant des données connues sous forme déchiffrée et chiffrée, le serveur peut vérifier l’appareil en s’assurant que, lorsqu’il déchiffre les données chiffrées, le résultat correspond à la version déchiffrée qui a été envoyée. Si les deux correspondent, l’expéditeur et le destinataire possèdent la même clé de chiffrement symétrique.

> 💁 En raison de l’heure d’expiration, votre appareil IoT doit connaître l’heure exacte, généralement obtenue auprès d’un serveur [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) . Si l’heure n’est pas exacte, la connexion échouera.

Une fois la connexion établie, toutes les données envoyées par l’appareil à IoT Hub, ou par IoT Hub à l’appareil, seront chiffrées à l’aide de la clé d’accès partagé.

✅ Que pensez-vous qu’il se passera si plusieurs appareils partagent la même chaîne de connexion ?

> 💁 Il est déconseillé, du point de vue de la sécurité, de stocker cette clé dans le code. Si un pirate obtient votre code source, il peut obtenir votre clé. C'est également plus difficile lors de la publication du code, car vous devrez recompiler avec une clé mise à jour pour chaque appareil. Il vaut mieux charger cette clé depuis un module de sécurité matériel : une puce sur l'appareil IoT qui stocke des valeurs chiffrées que votre code peut lire.
>
> Lorsqu'on apprend l'IoT, il est souvent plus facile de mettre la clé dans le code, comme vous l'avez fait dans une leçon précédente, mais vous devez veiller à ne pas l'inclure dans un système public de gestion du code source.

Les appareils disposent de 2 clés et de 2 chaînes de connexion correspondantes. Cela vous permet de faire une rotation des clés, c'est-à-dire de passer d'une clé à une autre si la première est compromise, puis de régénérer la première clé.

### Certificats X.509

Lorsque vous utilisez le chiffrement asymétrique avec une clé publique et une/clé privée, vous devez fournir votre clé publique à toute personne qui souhaite vous envoyer des données. Le problème est le suivant : comment le destinataire de votre clé peut-il être sûr qu'il s'agit bien de votre clé publique, et non de celle de quelqu'un d'autre qui se fait passer pour vous ? Au lieu de fournir une clé, vous pouvez fournir votre clé publique dans un certificat vérifié par un tiers de confiance, appelé certificat X.509.

Les certificats X.509 sont des documents numériques qui contiennent la partie clé publique de la paire de clés publique/et privée. Ils sont généralement délivrés par l'une des nombreuses organisations de confiance appelées [autorités de certification](https://wikipedia.org/wiki/Certificate_authority) (AC), et signés numériquement par l'AC pour indiquer que la clé est valide et qu'elle vous appartient. Vous faites confiance au certificat et au fait que la clé publique appartient à la personne indiquée par le certificat, parce que vous faites confiance à l'AC, comme vous feriez confiance à un passeport ou à un permis de conduire parce que vous faites confiance au pays qui l'a délivré. Les certificats sont payants ; vous pouvez donc aussi créer un certificat « auto-signé », c'est-à-dire un certificat que vous créez et signez vous-même, à des fins de test.

> 💁 Vous ne devez jamais utiliser de certificat auto-signé pour une version de production.

Ces certificats contiennent plusieurs champs, notamment l'identité du propriétaire de la clé publique, les informations sur l'AC qui l'a délivré, sa période de validité et la clé publique elle-même. Avant d'utiliser un certificat, il est recommandé de le vérifier en contrôlant qu'il a été signé par l'AC d'origine.

✅ Vous pouvez consulter la liste complète des champs du certificat dans le [Tutoriel Microsoft Comprendre les certificats à clé publique X.509](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-certificates?WT.mc_id=academic-17441-jabenn#certificate-fields)

Lorsqu'ils utilisent des certificats X.509, l'expéditeur et le destinataire possèdent chacun leurs propres clés publique et privée, ainsi qu'un certificat X.509 contenant leur clé publique. Ils échangent ensuite leurs certificats X.509, d'une manière ou d'une autre, et utilisent les clés publiques de l'autre pour chiffrer les données envoyées, ainsi que leur propre clé privée pour déchiffrer les données reçues.

![Au lieu de partager une clé publique, vous pouvez partager un certificat. L'utilisateur du certificat peut vérifier qu'il provient bien de vous en contactant l'autorité de certification qui l'a signé.](../../../../../translated_images/fr/send-message-certificate.9cc576ac1e46b76e.webp)

L'un des grands avantages des certificats X.509 est qu'ils peuvent être partagés entre les appareils. Vous pouvez créer un certificat, le charger dans IoT Hub et l'utiliser pour tous vos appareils. Chaque appareil doit alors simplement connaître la clé privée pour déchiffrer les messages qu'il reçoit d'IoT Hub.

Le certificat utilisé par votre appareil pour chiffrer les messages envoyés à IoT Hub est publié par Microsoft. C'est le même certificat qu'utilisent de nombreux services Azure, et il est parfois intégré aux SDK

> 💁 N'oubliez pas qu'une clé publique est publique, tout simplement. La clé publique Azure ne peut servir qu'à chiffrer les données envoyées à Azure, et non à les déchiffrer ; elle peut donc être partagée partout, y compris dans le code source. Par exemple, vous pouvez la voir dans le [code source du SDK Azure IoT C](https://github.com/Azure/azure-iot-sdk-c/blob/master/certs/certs.c).

✅ Les certificats X.509 s'accompagnent de beaucoup de jargon. Vous pouvez consulter les définitions de certains termes que vous pourriez rencontrer dans [Le guide profane du jargon des certificats X.509](https://techcommunity.microsoft.com/t5/internet-of-things/the-layman-s-guide-to-x-509-certificate-jargon/ba-p/2203540?WT.mc_id=academic-17441-jabenn)

## Générer et utiliser un certificat X.509

Voici les étapes à suivre pour générer un certificat X.509 :

1. Créer une paire de clés publique/et privée. L'un des algorithmes les plus utilisés pour générer une paire de clés publique/et privée s'appelle [Rivest–Shamir–Adleman](https://wikipedia.org/wiki/RSA_(cryptosystem))(RSA).

1. Soumettre la clé publique et les données associées pour signature, soit par une AC, soit par auto-signature

L'interface Azure CLI comporte des commandes permettant de créer une identité d'appareil dans IoT Hub et de générer automatiquement la paire de clés publique/et privée, ainsi qu'un certificat auto-signé.

> 💁 Si vous souhaitez consulter les étapes détaillées au lieu d'utiliser Azure CLI, vous les trouverez dans le [Tutoriel sur la création de certificats auto-signés avec OpenSSL dans la documentation Microsoft IoT Hub](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-self-sign?WT.mc_id=academic-17441-jabenn)

### Tâche : créer une identité d'appareil à l'aide d'un certificat X.509

1. Exécutez la commande suivante pour inscrire la nouvelle identité d'appareil et générer automatiquement les clés et les certificats :

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor-x509 \
                                      --am x509_thumbprint \
                                      --output-dir . \
                                      --hub-name <hub_name>
    ```

    Remplacez `<hub_name>` par le nom que vous avez utilisé pour votre IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor-x509` to distinguish from the device identity you created in the last lesson. This command will also create 2 files in the current directory:

    * `soil-moisture-sensor-x509-key.pem` - this file contains the private key for the device.
    * `soil-moisture-sensor-x509-cert.pem` - this is the X.509 certificate file for the device.

    Keep these files safe! The private key file should not be checked into public source code control.

### Tâche : utiliser le certificat X.509 dans le code de votre appareil

Suivez le guide correspondant pour connecter votre appareil IoT au cloud à l'aide du certificat X.509 :

* [Arduino - Wio Terminal](wio-terminal-x509.md)
* [Ordinateur monocarte - Raspberry Pi/Appareil IoT virtuel](single-board-computer-x509.md)

---

## 🚀 Défi

Il existe plusieurs façons de créer, gérer et supprimer des services Azure tels que des groupes de ressources et des IoT Hubs. L'une d'elles consiste à utiliser le [portail Azure](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) - une interface Web qui fournit une interface graphique pour gérer vos services Azure.

Rendez-vous sur [portal.azure.com](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) et explorez le portail. Voyez si vous pouvez y créer un IoT Hub, puis le supprimer.

**Conseil** - lorsque vous créez des services depuis le portail, vous n'avez pas besoin de créer un groupe de ressources au préalable : vous pouvez en créer un pendant la création du service. Veillez à le supprimer lorsque vous avez terminé!

Vous trouverez de nombreuses documentations, tutoriels et guides sur le portail Azure dans la [documentation du portail Azure](https://docs.microsoft.com/azure/azure-portal/?WT.mc_id=academic-17441-jabenn).

## Quiz de fin de cours

[Quiz de fin de cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/20)

## Révision et autoformation

* Renseignez-vous sur l'histoire de la cryptographie sur la page [Histoire de la cryptographie sur Wikipédia](https://wikipedia.org/wiki/History_of_cryptography).
* Renseignez-vous sur les certificats X.509 sur la page [X.509 sur Wikipédia](https://wikipedia.org/wiki/X.509).

## Devoir

[Construire un nouvel appareil IoT](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->