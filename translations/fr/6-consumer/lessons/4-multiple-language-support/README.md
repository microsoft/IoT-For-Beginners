# Prise en charge de plusieurs langues

![Aperçu de cette leçon sous forme de sketchnote](../../../../../translated_images/fr/lesson-24.4246968ed058510a.webp)

> Sketchnote par [Nitya Narasimhan](https://github.com/nitya). Cliquez sur l’image pour l’agrandir.

Cette vidéo présente les services vocaux Azure, notamment la conversion de la parole en texte et du texte en parole abordée dans les leçons précédentes, ainsi que la traduction de la parole, un sujet traité dans cette leçon :

[![Reconnaître la parole avec quelques lignes de Python, présenté à Microsoft Build 2020](https://img.youtube.com/vi/h6xbpMPSGEA/0.jpg)](https://www.youtube.com/watch?v=h6xbpMPSGEA)

> 🎥 Cliquez sur l’image ci-dessus pour regarder la vidéo

## Quiz avant le cours

[Quiz avant le cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/47)

## Introduction

Dans les trois dernières leçons, vous avez appris à convertir la parole en texte, à comprendre le langage et à convertir le texte en parole, le tout grâce à l’IA. L’IA peut aussi aider dans un autre domaine de la communication humaine : la traduction, c’est-à-dire la conversion d’une langue vers une autre, par exemple de l’anglais vers le français.

Dans cette leçon, vous apprendrez à utiliser l’IA pour traduire du texte, afin que votre minuteur intelligent puisse interagir avec des utilisateurs dans plusieurs langues.

Dans cette leçon, nous aborderons :

* [Traduire du texte](#translate-text)
* [Services de traduction](#translation-services)
* [Créer une ressource Translator](#create-a-translator-resource)
* [Prendre en charge plusieurs langues dans les applications grâce aux traductions](#support-multiple-languages-in-applications-with-translations)
* [Traduire du texte à l’aide d’un service d’IA](#translate-text-using-an-ai-service)

> 🗑 Il s’agit de la dernière leçon de ce projet. Après avoir terminé cette leçon et le devoir, n’oubliez donc pas de supprimer vos services cloud. Vous aurez besoin de ces services pour réaliser le devoir : veillez à le terminer d’abord.
>
> Consultez [le guide de nettoyage de votre projet](../../../clean-up.md) si nécessaire pour savoir comment procéder.

## Traduire du texte

La traduction de texte est un problème informatique étudié depuis plus de 70 ans. Ce n’est que maintenant, grâce aux progrès de l’IA et de la puissance de calcul, que nous sommes sur le point de le résoudre à un niveau presque équivalent à celui des traducteurs humains.

> 💁 Ses origines remontent même encore plus loin, jusqu’à [Al-Kindi](https://wikipedia.org/wiki/Al-Kindi), un cryptographe arabe du IXe siècle qui a mis au point des techniques de traduction linguistique

### Traduction automatique

La traduction de texte a commencé sous la forme d’une technologie appelée traduction automatique (MT), qui permet de traduire entre différentes paires de langues. La MT fonctionne en remplaçant les mots d’une langue par ceux d’une autre, et en ajoutant des techniques permettant de choisir la bonne façon de traduire des expressions ou des parties de phrases lorsqu’une traduction littérale ne convient pas.

> 🎓 Lorsque les traducteurs permettent de traduire d’une langue vers une autre, on parle de *paires de langues*. Les différents outils prennent en charge différentes paires de langues, et cette prise en charge peut être incomplète. Par exemple, un traducteur peut prendre en charge l’anglais vers l’espagnol et l’espagnol vers l’italien, mais pas l’anglais vers l’italien.

Par exemple, on peut traduire « Hello world » de l’anglais vers le français en remplaçant les mots : « Bonjour » pour « Hello » et « le monde » pour « world », ce qui donne la traduction correcte « Bonjour le monde ».

Les substitutions ne fonctionnent pas lorsque les langues expriment une même idée de façons différentes. Par exemple, la phrase anglaise « My name is Jim » se traduit en français par « Je m'appelle Jim », littéralement « Je m’appelle Jim ». « Je » correspond à « I » en anglais, « moi » signifie « me », mais se contracte avec le verbe qui commence par une voyelle pour donner « m’ », « appelle » signifie « to call » et « Jim » n’est pas traduit, car c’est un nom et non un mot que l’on peut traduire. L’ordre des mots pose également problème : une substitution simple de « Je m'appelle Jim » donnerait « I myself call Jim », avec un ordre des mots différent de celui de l’anglais.

> 💁 Certains mots ne sont jamais traduits : je m’appelle Jim, quelle que soit la langue utilisée pour me présenter. Lorsqu’on traduit vers des langues qui utilisent des alphabets différents, ou des lettres différentes pour représenter les mêmes sons, les mots peuvent être *translittérés*, c’est-à-dire que l’on choisit des lettres ou des caractères dont le son correspond à celui du mot d’origine.

Les expressions idiomatiques posent également problème en traduction. Il s’agit d’expressions dont le sens connu diffère de l’interprétation littérale des mots. Par exemple, en anglais, l’expression « I've got ants in my pants » ne signifie pas littéralement qu’il y a des fourmis dans ses vêtements, mais qu’on est agité. Si vous la traduisiez en allemand, vous risqueriez de dérouter votre interlocuteur, car la version allemande signifie « J’ai des bourdons dans le derrière ».

> 💁 Les différences régionales ajoutent encore des difficultés. Dans l’expression « ants in your pants », en anglais américain, « pants » désigne un pantalon, tandis qu’en anglais britannique, « pants » désigne des sous-vêtements.

✅ Si vous parlez plusieurs langues, pensez à des expressions qui ne se traduisent pas directement

Les systèmes de traduction automatique s’appuient sur de grandes bases de règles décrivant la manière de traduire certaines expressions et locutions idiomatiques, ainsi que sur des méthodes statistiques pour choisir les traductions les plus appropriées parmi les différentes possibilités. Ces méthodes statistiques utilisent d’immenses bases d’ouvrages traduits par des humains dans plusieurs langues afin de sélectionner la traduction la plus probable. Cette technique s’appelle la *traduction automatique statistique*. Certains de ces systèmes utilisent des représentations intermédiaires de la langue : une langue est traduite vers la langue intermédiaire, puis de celle-ci vers une autre langue. Ainsi, l’ajout d’une langue nécessite des traductions vers et depuis la langue intermédiaire, et non vers et depuis toutes les autres langues.

### Traduction neuronale

La traduction neuronale exploite la puissance de l’IA pour traduire, généralement des phrases entières au moyen d’un seul modèle. Ces modèles sont entraînés sur d’immenses ensembles de données traduites par des humains, comme des pages Web, des livres et des documents des Nations unies.

Les modèles de traduction neuronale sont généralement plus petits que les modèles de traduction automatique, car ils n’ont pas besoin d’immenses bases de données d’expressions et de locutions idiomatiques. Les services d’IA modernes qui fournissent des traductions combinent souvent plusieurs techniques, notamment la traduction automatique statistique et la traduction neuronale.

Il n’existe pas de traduction parfaitement équivalente pour une paire de langues. Les différents modèles de traduction produiront des résultats légèrement différents selon les données utilisées pour leur entraînement. Les traductions ne sont pas toujours symétriques : si vous traduisez une phrase d’une langue vers une autre, puis la retraduisez dans la langue d’origine, vous pourriez obtenir une phrase légèrement différente.

✅ Essayez différents traducteurs en ligne, comme [Bing Translate](https://www.bing.com/translator), [Google Translate](https://translate.google.com), ou l’application Traduire d’Apple. Comparez les traductions de quelques phrases. Essayez également de traduire une phrase dans une langue, puis de la retraduire dans une autre.

## Services de traduction

Plusieurs services d’IA peuvent être utilisés dans vos applications pour traduire la parole et le texte.

### Service Speech de Cognitive Services

![Logo du service Speech](../../../../../translated_images/fr/azure-speech-logo.a1f08c4befb0159f.webp)

Le service Speech que vous utilisez depuis les dernières leçons permet de traduire la parole reconnue. Lorsque vous reconnaissez la parole, vous pouvez demander non seulement le texte prononcé dans la même langue, mais aussi sa traduction dans d’autres langues.

> 💁 Cette fonctionnalité est disponible uniquement avec le SDK Speech ; l’API REST ne comprend pas de fonctions de traduction.

### Service Translator de Cognitive Services

![Logo du service Translator](../../../../../translated_images/fr/azure-translator-logo.c6ed3a4a433edfd2.webp)

Le service Translator est un service de traduction dédié qui peut traduire du texte d’une langue vers une ou plusieurs langues cibles. En plus de la traduction, il prend en charge de nombreuses fonctionnalités supplémentaires, notamment le masquage des grossièretés. Il vous permet également de définir une traduction particulière pour un mot ou une phrase, de gérer les termes que vous ne souhaitez pas traduire ou d’imposer une traduction précise et connue.

Par exemple, en traduisant dans une autre langue, comme le français, la phrase « I have a Raspberry Pi », qui fait référence à l’ordinateur monocarte, vous voudriez conserver le nom « Raspberry Pi » tel quel et ne pas le traduire. On obtiendrait ainsi « J’ai un Raspberry Pi » plutôt que « J’ai une pi aux framboises ».

## Créer une ressource Translator

Pour cette leçon, vous aurez besoin d’une ressource Translator. Vous utiliserez l’API REST pour traduire du texte.

### Tâche : créer une ressource Translator

1. Dans votre terminal ou votre invite de commandes, exécutez la commande suivante pour créer une ressource Translator dans votre `smart-timer` groupe de ressources.

    ```sh
    az cognitiveservices account create --name smart-timer-translator \
                                        --resource-group smart-timer \
                                        --kind TextTranslation \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Remplacez `<location>` par l’emplacement utilisé lors de la création du groupe de ressources.

1. Récupérez la clé du service Translator :

    ```sh
    az cognitiveservices account keys list --name smart-timer-translator \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Copiez l’une des clés.

## Prendre en charge plusieurs langues dans les applications grâce aux traductions

Dans l’idéal, votre application entière devrait comprendre autant de langues que possible : de la reconnaissance vocale à la compréhension du langage, en passant par la réponse vocale. Cela demande beaucoup de travail ; les services de traduction peuvent donc accélérer la mise en service de votre application.

![Architecture d’un minuteur intelligent traduisant du japonais vers l’anglais, effectuant le traitement en anglais, puis retraduisant vers le japonais](../../../../../translated_images/fr/translated-smart-timer.08ac20057fdc5c37.webp)

Imaginez que vous construisiez un minuteur intelligent qui fonctionne entièrement en anglais : il comprend l’anglais parlé et le convertit en texte, effectue la compréhension du langage en anglais, rédige des réponses en anglais et répond par la parole en anglais. Pour ajouter la prise en charge du japonais, vous pourriez commencer par traduire la parole japonaise en texte anglais, conserver le cœur de l’application tel quel, puis traduire le texte de réponse en japonais avant de le prononcer. Vous pourriez ainsi ajouter rapidement la prise en charge du japonais, puis étendre l’application pour qu’elle fonctionne entièrement en japonais.

> 💁 L’inconvénient de la traduction automatique est que les langues et les cultures expriment les mêmes idées de différentes façons ; la traduction risque donc de ne pas correspondre à l’expression attendue.

La traduction automatique ouvre également de nouvelles possibilités pour les applications et les appareils capables de traduire le contenu créé par les utilisateurs au fur et à mesure de sa création. La science-fiction met souvent en scène des « traducteurs universels », des appareils capables de traduire des langues extraterrestres en (généralement) anglais américain. Si l’on fait abstraction des extraterrestres, ces appareils relèvent moins de la science-fiction que de la réalité. Des applications et des appareils permettent déjà de traduire en temps réel la parole et le texte écrit, grâce à une combinaison de services de reconnaissance vocale et de traduction.

Un exemple est l’application mobile [Microsoft Translator](https://www.microsoft.com/translator/apps/?WT.mc_id=academic-17441-jabenn) , présentée dans cette vidéo :

[![La fonctionnalité de traduction en direct de Microsoft Translator en action](https://img.youtube.com/vi/16yAGeP2FuM/0.jpg)](https://www.youtube.com/watch?v=16yAGeP2FuM)

> 🎥 Cliquez sur l’image ci-dessus pour regarder la vidéo

Imaginez pouvoir utiliser un tel appareil, en particulier lorsque vous voyagez ou échangez avec des personnes dont vous ne connaissez pas la langue. Des appareils de traduction automatique dans les aéroports ou les hôpitaux amélioreraient considérablement l’accessibilité.

✅ Faites quelques recherches : existe-t-il des appareils IoT de traduction disponibles dans le commerce ? Qu’en est-il des fonctions de traduction intégrées aux appareils intelligents ?

> 👽 Même s’il n’existe pas de véritables traducteurs universels permettant de parler aux extraterrestres, [Microsoft Translator prend en charge le klingon](https://www.microsoft.com/translator/blog/2013/05/14/announcing-klingon-for-bing-translator/?WT.mc_id=academic-17441-jabenn). Qapla’!

## Traduire du texte à l’aide d’un service d’IA

Vous pouvez utiliser un service d’IA pour ajouter cette fonctionnalité de traduction à votre minuteur intelligent.

### Tâche : traduire du texte à l’aide d’un service d’IA

Suivez le guide correspondant pour traduire du texte sur votre appareil IoT :

* [Arduino - Wio Terminal](wio-terminal-translate-speech.md)
* [Ordinateur monocarte - Raspberry Pi](pi-translate-speech.md)
* [Ordinateur monocarte - appareil virtuel](virtual-device-translate-speech.md)

---

## 🚀 Défi

Comment la traduction automatique peut-elle profiter à d’autres applications IoT, au-delà des appareils intelligents ? Imaginez différentes façons dont la traduction peut être utile, pas seulement pour la parole, mais aussi pour le texte.

## Quiz après le cours

[Quiz après le cours](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/48)

## Révision et étude personnelle

* Pour en savoir plus sur la traduction automatique, consultez la [page Wikipédia consacrée à la traduction automatique](https://wikipedia.org/wiki/Machine_translation)
* Pour en savoir plus sur la traduction automatique neuronale, consultez la [page Wikipédia consacrée à la traduction automatique neuronale](https://wikipedia.org/wiki/Neural_machine_translation)
* Consultez la liste des langues prises en charge par les services vocaux Microsoft dans la [documentation sur la prise en charge des langues et des voix du service Speech sur Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn)

## Devoir

[Créer un traducteur universel](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->