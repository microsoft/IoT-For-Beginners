# Reconnaître la parole avec un appareil IoT

![Vue d’ensemble de cette leçon sous forme de sketchnote](../../../../../translated_images/fr/lesson-21.e34de51354d6606f.webp)

> Sketchnote de [Nitya Narasimhan](https://github.com/nitya). Cliquez sur l’image pour l’agrandir.

Cette vidéo donne un aperçu du service Speech d’Azure, un sujet qui sera abordé dans cette leçon :

[![Premiers pas avec votre ressource Speech de Cognitive Services sur la chaîne YouTube Microsoft Azure](https://img.youtube.com/vi/iW0Fw0l3mrA/0.jpg)](https://www.youtube.com/watch?v=iW0Fw0l3mrA)

> 🎥 Cliquez sur l’image ci-dessus pour regarder une vidéo

## Quiz préliminaire

[Quiz préliminaire](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/41)

## Introduction

« Alexa, règle un minuteur de 12 minutes »

« Alexa, quel est l’état du minuteur ? »

« Alexa, règle un minuteur de 8 minutes appelé brocoli vapeur »

Les appareils intelligents sont de plus en plus omniprésents. On les trouve non seulement sous la forme d’enceintes intelligentes comme les HomePods, les Echos et les Google Homes, mais aussi intégrés à nos téléphones, à nos montres, et même aux luminaires et aux thermostats.

> 💁 J’ai au moins 19 appareils chez moi dotés d’assistants vocaux, et ce sont seulement ceux dont je suis au courant!

Le contrôle vocal améliore l’accessibilité en permettant aux personnes à mobilité réduite d’interagir avec les appareils. Qu’il s’agisse d’un handicap permanent, comme être né sans bras, ou temporaire, comme avoir les bras cassés, ou encore d’avoir les mains prises par des courses ou de jeunes enfants, pouvoir contrôler nos maisons par la voix plutôt qu’avec nos mains ouvre tout un monde de possibilités. Crier « Dis Siri, ferme la porte de mon garage » tout en changeant un bébé et en s’occupant d’un tout-petit turbulent peut apporter une amélioration modeste, mais efficace, au quotidien.

L’une des utilisations les plus répandues des assistants vocaux consiste à régler des minuteurs, notamment en cuisine. Pouvoir en régler plusieurs simplement avec la voix est très pratique dans la cuisine : pas besoin d’interrompre le pétrissage de la pâte, de cesser de remuer la soupe ou de se laver les mains pour en retirer la farce des raviolis avant d’utiliser un minuteur physique.

Dans cette leçon, vous apprendrez à intégrer la reconnaissance vocale aux appareils IoT. Vous découvrirez les microphones en tant que capteurs, comment capturer le son d’un microphone connecté à un appareil IoT et comment utiliser l’IA pour convertir en texte ce qui est entendu. Dans la suite de ce projet, vous allez créer un minuteur de cuisine intelligent, capable de régler des minuteurs à la voix et dans plusieurs langues.

Dans cette leçon, nous aborderons :

* [Les microphones](#microphones)
* [Capturer du son depuis votre appareil IoT](#capture-audio-from-your-iot-device)
* [La parole en texte](#speech-to-text)
* [Convertir la parole en texte](#convert-speech-to-text)

## Microphones

Les microphones sont des capteurs analogiques qui convertissent les ondes sonores en signaux électriques. Les vibrations de l’air font bouger très légèrement des composants du microphone, ce qui entraîne de minuscules variations des signaux électriques. Ces variations sont ensuite amplifiées pour générer une sortie électrique.

### Types de microphones

Il existe différents types de microphones :

* Dynamique - Les microphones dynamiques comportent un aimant fixé à une membrane mobile qui se déplace dans une bobine de fil, créant ainsi un courant électrique. C’est l’inverse de la plupart des haut-parleurs, qui utilisent un courant électrique pour déplacer un aimant dans une bobine de fil, laquelle fait bouger une membrane afin de produire du son. Cela signifie que les haut-parleurs peuvent servir de microphones dynamiques et que les microphones dynamiques peuvent servir de haut-parleurs. Dans des appareils tels que les interphones, où l’utilisateur écoute ou parle, mais ne fait pas les deux à la fois, un même appareil peut servir à la fois de haut-parleur et de microphone.

    Les microphones dynamiques n’ont pas besoin d’alimentation pour fonctionner : le signal électrique est entièrement généré par le microphone.

    ![Patti Smith chante dans un Shure SM58 (de type cardioïde dynamique) microphone](../../../../../translated_images/fr/dynamic-mic.8babac890a2d80df.webp)

* À ruban - Les microphones à ruban ressemblent aux microphones dynamiques, à ceci près qu’ils comportent un ruban métallique plutôt qu’une membrane. Ce ruban se déplace dans un champ magnétique et génère un courant électrique. Comme les microphones dynamiques, les microphones à ruban n’ont pas besoin d’alimentation pour fonctionner.

    ![Edmund Lowe, acteur américain, debout devant un microphone de radio (portant la mention (NBC) Blue Network), tenant un script, 1942](../../../../../translated_images/fr/ribbon-mic.eacc8e092c7441ca.webp)

* À condensateur - Les microphones à condensateur comportent une fine membrane métallique et une plaque arrière métallique fixe. Une tension électrique est appliquée aux deux et, lorsque la membrane vibre, la charge électrostatique entre les plaques varie, générant un signal. Les microphones à condensateur ont besoin d’une alimentation pour fonctionner, appelée *alimentation fantôme*.

    ![Microphone à condensateur à petite membrane C451B d’AKG Acoustics](../../../../../translated_images/fr/condenser-mic.6f6ed5b76ca19e0e.webp)

* MEMS - Les microphones des systèmes microélectromécaniques, ou MEMS, sont des microphones intégrés sur une puce. Ils comportent une membrane sensible à la pression gravée sur une puce de silicium et fonctionnent comme un microphone à condensateur. Ces microphones peuvent être minuscules et intégrés à des circuits.

    ![Un microphone MEMS sur une carte de circuit imprimé](../../../../../translated_images/fr/mems-microphone.80574019e1f5e4d9.webp)

    Dans l’image ci-dessus, la puce portant l’inscription **LEFT** est un microphone MEMS, doté d’une minuscule membrane de moins d’un millimètre de large.

✅ Faites des recherches : quels microphones avez-vous autour de vous, que ce soit dans votre ordinateur, votre téléphone, votre casque ou d’autres appareils ? De quel type sont-ils ?

### Audio numérique

Le son est un signal analogique qui contient des informations très détaillées. Pour convertir ce signal en numérique, il faut échantillonner le son plusieurs milliers de fois par seconde.

> 🎓 L’échantillonnage consiste à convertir le signal audio en une valeur numérique qui représente le signal à un instant donné.

![Graphique linéaire montrant un signal avec des points discrets à intervalles fixes](../../../../../translated_images/fr/sampling.6f4fadb3f2d9dfe7.webp)

Le son numérique est échantillonné à l’aide de la modulation par impulsions codées, ou PCM. La PCM consiste à lire la tension du signal et à sélectionner la valeur discrète définie la plus proche de cette tension.

> 💁 Vous pouvez voir la PCM comme l’équivalent, pour les capteurs, de la modulation de largeur d’impulsion, ou PWM (La PWM a été abordée dans la [leçon 3 du projet de démarrage](../../../1-getting-started/lessons/3-sensors-and-actuators/README.md#pulse-width-modulation)). La PCM convertit un signal analogique en numérique, tandis que la PWM convertit un signal numérique en analogique.

Par exemple, la plupart des services de musique en streaming proposent de l’audio 16 bits ou 24 bits. Cela signifie qu’ils convertissent la tension en une valeur qui tient dans un entier de 16 ou de 24 bits. L’audio 16 bits représente la valeur par un nombre compris entre -32 768 et 32 767 ; l’audio 24 bits, par un nombre compris entre −8 388 608 et 8 388 607. Plus le nombre de bits est élevé, plus l’échantillon se rapproche de ce que nos oreilles entendent réellement.

> 💁 Vous avez peut-être entendu parler de l’audio 8 bits, souvent appelé LoFi. Il s’agit d’un son échantillonné sur seulement 8 bits, soit des valeurs allant de -128 à 127. Le son des premiers ordinateurs était limité à 8 bits en raison des contraintes matérielles ; on le retrouve donc souvent dans les jeux vidéo rétro.

Ces échantillons sont prélevés plusieurs milliers de fois par seconde, selon des fréquences d’échantillonnage bien définies, mesurées en kHz (milliers de mesures par seconde). Les services de musique en streaming utilisent 48 kHz pour la plupart des contenus audio, mais certains contenus « sans perte » utilisent jusqu’à 96 kHz, voire 192 kHz. Plus la fréquence d’échantillonnage est élevée, plus le son se rapproche de l’original, jusqu’à une certaine limite. On débat encore de la capacité des humains à percevoir une différence au-delà de 48 kHz.

✅ Faites des recherches : si vous utilisez un service de musique en streaming, quelle fréquence d’échantillonnage et quelle résolution utilise-t-il ? Si vous utilisez des CD, quelle est la fréquence d’échantillonnage et la résolution du son d’un CD ?

Il existe différents formats pour les données audio. Vous avez probablement déjà entendu parler des fichiers mp3 : des données audio compressées pour réduire leur taille sans perte de qualité. Le son non compressé est souvent enregistré dans un fichier WAV : ce fichier comporte 44 octets d’informations d’en-tête, suivis des données audio brutes. L’en-tête contient des informations telles que la fréquence d’échantillonnage (par exemple 16000 pour 16 kHz) et la résolution de l’échantillon (16 pour 16 bits), ainsi que le nombre de canaux. Après l’en-tête, le fichier WAV contient les données audio brutes.

> 🎓 Le nombre de canaux indique combien de flux audio différents composent le son. Par exemple, un son stéréo avec un canal gauche et un canal droit comporte 2 canaux. Le son surround 7.1 d’un système de cinéma maison en comporte 8.

### Taille des données audio

Les données audio sont relativement volumineuses. Par exemple, l’enregistrement d’un son non compressé en 16 bits à 16 kHz (une fréquence suffisante pour un modèle de conversion de la parole en texte)occupe 32 Ko de données par seconde de son :

* 16 bits correspondent à 2 octets par échantillon (1 octet équivaut à 8 bits).
* 16 kHz correspondent à 16 000 échantillons par seconde.
* 16 000 x 2 octets = 32 000 octets par seconde.

Cela semble représenter peu de données, mais si vous utilisez un microcontrôleur à mémoire limitée, cela peut être beaucoup. Par exemple, le Wio Terminal dispose de 192 Ko de mémoire, qui doit aussi contenir le code du programme et les variables. Même si votre code était minuscule, vous ne pourriez pas enregistrer plus de 5 secondes de son.

Les microcontrôleurs peuvent accéder à des espaces de stockage supplémentaires, comme des cartes SD ou de la mémoire flash. Lorsque vous créez un appareil IoT qui capture du son, vous devez vous assurer non seulement de disposer d’un espace de stockage supplémentaire, mais aussi que votre code écrit directement les données capturées par le microphone dans cet espace et, lors de leur envoi vers le cloud, les transmet depuis le stockage dans la requête Web. Vous éviterez ainsi de manquer de mémoire en essayant de conserver tout le bloc de données audio en mémoire à la fois.

## Capturer du son depuis votre appareil IoT

Votre appareil IoT peut être connecté à un microphone pour capturer du son, qui pourra ensuite être converti en texte. Il peut également être connecté à des haut-parleurs pour diffuser du son. Dans les leçons suivantes, ceux-ci serviront à fournir un retour audio, mais il est utile de configurer les haut-parleurs dès maintenant pour tester le microphone.

### Tâche - configurer votre microphone et vos haut-parleurs

Suivez le guide correspondant pour configurer le microphone et les haut-parleurs de votre appareil IoT :

* [Arduino - Wio Terminal](wio-terminal-microphone.md)
* [Ordinateur monocarte - Raspberry Pi](pi-microphone.md)
* [Ordinateur monocarte - appareil virtuel](virtual-device-microphone.md)

### Tâche - capturer du son

Suivez le guide correspondant pour capturer du son sur votre appareil IoT :

* [Arduino - Wio Terminal](wio-terminal-audio.md)
* [Ordinateur monocarte - Raspberry Pi](pi-audio.md)
* [Ordinateur monocarte - appareil virtuel](virtual-device-audio.md)

## Parole en texte

La conversion de la parole en texte, ou reconnaissance vocale, consiste à utiliser l’IA pour convertir en texte les mots d’un signal audio.

### Modèles de reconnaissance vocale

Pour convertir la parole en texte, les échantillons du signal audio sont regroupés et transmis à un modèle d’apprentissage automatique basé sur un réseau neuronal récurrent (RNN). Il s’agit d’un type de modèle d’apprentissage automatique qui peut utiliser des données antérieures pour prendre une décision concernant les données entrantes. Par exemple, le RNN pourrait identifier un bloc d’échantillons audio comme le son « bon », puis, en recevant un autre bloc qu’il identifie comme le son « jour », le combiner avec le son précédent, reconnaître que « bonjour » est un mot valide et le sélectionner comme résultat.

Les modèles d’apprentissage automatique acceptent toujours des données de même taille. Le classificateur d’images que vous avez créé dans une leçon précédente redimensionne les images à une taille fixe avant de les traiter. Il en va de même pour les modèles de reconnaissance vocale : ils doivent traiter des segments audio de taille fixe. Ils doivent pouvoir combiner les résultats de plusieurs prédictions pour trouver la réponse, afin de faire la distinction entre « salut » et « salutation », ou entre « bain » et « baïonnette ».

Les modèles de reconnaissance vocale sont également assez avancés pour comprendre le contexte et corriger les mots qu’ils détectent à mesure qu’ils traitent davantage de sons. Par exemple, si vous dites « I went to the shops to get two bananas and an apple too », vous utilisez trois mots qui se prononcent de la même façon, mais s’écrivent différemment : to, two et too. Les modèles de reconnaissance vocale peuvent comprendre le contexte et choisir l’orthographe appropriée.

> 💁 Certains services de reconnaissance vocale permettent une personnalisation afin de mieux fonctionner dans des environnements bruyants, comme les usines, ou avec des termes propres à un secteur, comme les noms de produits chimiques. Ces personnalisations sont entraînées à partir d’échantillons audio et de leur transcription et reposent sur l’apprentissage par transfert, comme lorsque vous avez entraîné un classificateur d’images à l’aide de quelques images seulement dans une leçon précédente.

### Confidentialité

Lorsqu’on utilise la conversion de la parole en texte dans un appareil IoT grand public, la confidentialité est extrêmement importante. Ces appareils écoutent continuellement les sons ; en tant que consommateur, vous ne voulez donc pas que tout ce que vous dites soit envoyé dans le cloud et converti en texte. Cela utiliserait beaucoup de bande passante Internet et aurait également de graves conséquences pour la confidentialité, surtout lorsque certains fabricants d’appareils intelligents sélectionnent des enregistrements audio au hasard afin que [des personnes vérifient la concordance avec le texte généré, pour contribuer à améliorer leur modèle](https://www.theverge.com/2019/4/10/18305378/amazon-alexa-ai-voice-assistant-annotation-listen-private-recordings).

Vous voulez que votre appareil intelligent n’envoie du son dans le cloud pour traitement que lorsque vous l’utilisez, et non lorsqu’il capte des sons chez vous, qui pourraient inclure des réunions privées ou des échanges intimes. La plupart des appareils intelligents fonctionnent grâce à un *mot d’activation*, une expression clé comme « Alexa », « Dis Siri » ou « OK Google », qui réveille l’appareil et le fait écouter ce que vous dites jusqu’à ce qu’il détecte une pause dans votre discours, indiquant que vous avez fini de lui parler.

> La détection du mot d’activation est également appelée *détection de mots-clés* ou *reconnaissance de mots-clés*.

Ces mots d’activation sont détectés sur l’appareil, et non dans le cloud. Ces appareils intelligents disposent de petits modèles d’IA qui s’exécutent sur l’appareil et écoutent le mot d’activation. Lorsqu’il est détecté, ils commencent à diffuser l’audio vers le cloud pour qu’il soit reconnu. Ces modèles sont très spécialisés et n’écoutent que le mot d’activation.

> 💁 Certaines entreprises technologiques ajoutent des fonctionnalités de confidentialité à leurs appareils et effectuent une partie de la conversion de la parole en texte sur l’appareil. Apple a annoncé que, dans le cadre de ses mises à jour iOS et macOS de 2021, la conversion de la parole en texte serait prise en charge sur l’appareil, qui pourra traiter de nombreuses requêtes sans avoir besoin du cloud. Cela est rendu possible par la puissance des processeurs de leurs appareils, capables d’exécuter des modèles d’apprentissage automatique.

✅ Que pensez-vous des implications en matière de confidentialité et d’éthique du stockage de l’audio envoyé vers le cloud ? Cet audio devrait-il être stocké et, si oui, de quelle manière ? Pensez-vous que l’utilisation des enregistrements à des fins d’application de la loi constitue un compromis acceptable au regard de la perte de confidentialité ?

La détection du mot d’activation utilise généralement une technique appelée TinyML, qui consiste à convertir des modèles d’apprentissage automatique pour qu’ils puissent s’exécuter sur des microcontrôleurs. Ces modèles sont de petite taille et consomment très peu d’énergie.

Pour éviter la complexité liée à l’entraînement et à l’utilisation d’un modèle de détection de mot d’activation, le minuteur intelligent que vous allez créer dans cette leçon utilisera un bouton pour activer la reconnaissance vocale.

> 💁 Si vous souhaitez essayer de créer un modèle de détection de mot d’activation à exécuter sur le Wio Terminal ou le Raspberry Pi, consultez ce [tutoriel d’Edge Impulse sur la commande par la voix](https://docs.edgeimpulse.com/docs/responding-to-your-voice). Si vous souhaitez utiliser votre ordinateur pour cela, vous pouvez essayer le [guide de démarrage rapide sur les mots-clés personnalisés dans la documentation Microsoft](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn).

## Convertir la parole en texte

![Logo des services vocaux](../../../../../translated_images/fr/azure-speech-logo.a1f08c4befb0159f.webp)

Comme pour la classification d’images dans un projet précédent, il existe des services d’IA préconçus capables de prendre un fichier audio contenant de la parole et de le convertir en texte. L’un de ces services est Speech Service, qui fait partie de Cognitive Services, un ensemble de services d’IA préconçus que vous pouvez utiliser dans vos applications.

### Tâche - configurer une ressource d’IA vocale

1. Créez un groupe de ressources pour ce projet appelé `smart-timer`

1. Utilisez la commande suivante pour créer une ressource Speech gratuite :

    ```sh
    az cognitiveservices account create --name smart-timer \
                                        --resource-group smart-timer \
                                        --kind SpeechServices \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Remplacez `<location>` par l’emplacement que vous avez utilisé lors de la création du groupe de ressources.

1. Vous aurez besoin d’une clé API pour accéder à la ressource vocale depuis votre code. Exécutez la commande suivante pour obtenir la clé :

    ```sh
    az cognitiveservices account keys list --name smart-timer \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Copiez l’une des clés.

### Tâche - convertir la parole en texte

Suivez le guide correspondant pour convertir la parole en texte sur votre appareil IoT :

* [Arduino - Wio Terminal](wio-terminal-speech-to-text.md)
* [Ordinateur monocarte - Raspberry Pi](pi-speech-to-text.md)
* [Ordinateur monocarte - appareil virtuel](virtual-device-speech-to-text.md)

---

## 🚀 Défi

La reconnaissance vocale existe depuis longtemps et ne cesse de s’améliorer. Faites des recherches sur ses capacités actuelles et comparez leur évolution au fil du temps, notamment la précision des transcriptions automatiques par rapport à celles réalisées par des humains.

Selon vous, quel est l’avenir de la reconnaissance vocale ?

## Quiz de fin de cours

[Quiz de fin de cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/42)

## Révision et étude autonome

* Lisez l’article sur les différents types de microphones et leur fonctionnement sur [les différences entre les microphones dynamiques et à condensateur, sur Musician's HQ](https://musicianshq.com/whats-the-difference-between-dynamic-and-condenser-microphones/).
* Pour en savoir plus sur le service vocal Cognitive Services, consultez [la documentation du service vocal sur Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/?WT.mc_id=academic-17441-jabenn)
* Lisez l’article sur la détection de mots-clés sur [la documentation sur la reconnaissance de mots-clés sur Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn)

## Devoir

[](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->