# Régler un minuteur et fournir un retour vocal

![Vue d’ensemble de cette leçon sous forme de sketchnote](../../../../../translated_images/fr/lesson-23.f38483e1d4df4828.webp)

> Sketchnote par [Nitya Narasimhan](https://github.com/nitya). Cliquez sur l’image pour l’agrandir.

## Quiz avant la leçon

[Quiz avant la leçon](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/45)

## Introduction

Les assistants intelligents ne sont pas des appareils de communication à sens unique. Vous leur parlez et ils vous répondent :

« Alexa, règle un minuteur de 3 minutes »

« D’accord, votre minuteur est réglé sur 3 minutes »

Dans les deux dernières leçons, vous avez appris à convertir la parole en texte, puis à extraire de ce texte une demande de réglage de minuteur. Dans cette leçon, vous allez apprendre à régler le minuteur sur l’appareil IoT, à répondre à l’utilisateur par une confirmation vocale et à l’avertir lorsque le minuteur est terminé.

Dans cette leçon, nous allons aborder :

* [Synthèse vocale](#text-to-speech)
* [Régler le minuteur](#set-the-timer)
* [Convertir du texte en parole](#convert-text-to-speech)

## Synthèse vocale

La synthèse vocale, comme son nom l’indique, consiste à convertir du texte en audio contenant ce texte sous forme de paroles. Le principe de base consiste à décomposer les mots du texte en leurs sons constitutifs, (appelés phonèmes), puis à assembler l’audio correspondant à ces sons, soit à partir d’enregistrements audio préenregistrés, soit à partir d’audio généré par des modèles d’IA.

![Les trois étapes des systèmes de synthèse vocale classiques](../../../../../translated_images/fr/tts-overview.193843cf3f5ee09f.webp)

Les systèmes de synthèse vocale comportent généralement 3 étapes :

* Analyse du texte
* Analyse linguistique
* Génération de la forme d’onde

### Analyse du texte

L’analyse du texte consiste à prendre le texte fourni et à le convertir en mots qui pourront servir à générer la parole. Par exemple, pour convertir « Hello world », aucune analyse du texte n’est nécessaire : les deux mots peuvent être convertis en parole. En revanche, « 1234 » devra peut-être être converti soit en « mille deux cent trente-quatre », soit en « un, deux, trois, quatre », selon le contexte. Dans « J’ai 1234 pommes », il faudra dire « mille deux cent trente-quatre », mais dans « L’enfant a compté 1234 », il faudra dire « un, deux, trois, quatre ».

Les mots obtenus varient non seulement selon la langue, mais aussi selon la variante régionale de cette langue. Par exemple, en anglais américain, 120 se dit « One hundred twenty », tandis qu’en anglais britannique, on dit « One hundred and twenty », en ajoutant « and » après les centaines.

✅ Parmi les autres exemples nécessitant une analyse du texte, on trouve « in », abréviation de inch, et « st », abréviation de saint ou de street. Pouvez-vous penser à d’autres exemples de mots ambigus hors contexte dans votre langue ?

Une fois les mots déterminés, ils sont envoyés à l’étape d’analyse linguistique.

### Analyse linguistique

L’analyse linguistique décompose les mots en phonèmes. Les phonèmes dépendent non seulement des lettres utilisées, mais aussi des autres lettres du mot. Par exemple, en anglais, le son « a » dans « car » et dans « care » est différent. L’anglais compte 44 phonèmes différents pour les 26 lettres de l’alphabet ; certains sont communs à plusieurs lettres, comme le même phonème au début de « circle » et de « serpent ».

✅ Faites quelques recherches : quels sont les phonèmes de votre langue ?

Une fois les mots convertis en phonèmes, il faut ajouter des données pour gérer l’intonation et ajuster le ton ou la durée en fonction du contexte. Par exemple, en anglais, une hausse de la hauteur de la voix peut transformer une phrase en question : une intonation montante sur le dernier mot indique une question.

Par exemple, la phrase « You have an apple » est une affirmation qui signifie que vous avez une pomme. Si la voix monte à la fin, sur le mot « apple », la phrase devient la question « You have an apple? », qui demande si vous avez une pomme. L’analyse linguistique doit se servir du point d’interrogation final pour déterminer qu’il faut faire monter la voix.

Une fois les phonèmes générés, ils peuvent être transmis à l’étape de génération de la forme d’onde afin de produire le signal audio.

### Génération de la forme d’onde

Les premiers systèmes électroniques de synthèse vocale utilisaient un seul enregistrement audio pour chaque phonème, ce qui produisait des voix très monotones et robotiques. L’analyse linguistique produisait les phonèmes, qui étaient ensuite extraits d’une base de données de sons et assemblés pour créer l’audio.

✅ Faites quelques recherches : trouvez des enregistrements audio de premiers systèmes de synthèse vocale. Comparez-les à la synthèse vocale moderne, comme celle utilisée par les assistants intelligents.

Les systèmes modernes de génération de formes d’onde utilisent des modèles d’apprentissage automatique créés à l’aide de l’apprentissage profond, (de très grands réseaux neuronaux qui fonctionnent de manière similaire aux neurones du cerveau) afin de produire des voix plus naturelles, impossibles à distinguer de voix humaines.

> 💁 Certains de ces modèles d’apprentissage automatique peuvent être réentraînés par apprentissage par transfert pour imiter la voix de vraies personnes. Cela signifie qu’utiliser la voix comme système de sécurité, une pratique à laquelle les banques ont de plus en plus recours, n’est plus une bonne idée : toute personne disposant d’un enregistrement de quelques minutes de votre voix peut vous imiter.

Ces grands modèles d’apprentissage automatique sont entraînés pour combiner les trois étapes en synthétiseurs vocaux de bout en bout.

## Régler le minuteur

Pour régler le minuteur, votre appareil IoT doit appeler le point de terminaison REST que vous avez créé à l’aide de code sans serveur, puis utiliser le nombre de secondes obtenu pour régler un minuteur.

### Tâche : appeler la fonction sans serveur pour obtenir la durée du minuteur

Suivez le guide correspondant pour appeler le point de terminaison REST depuis votre appareil IoT et régler un minuteur pour la durée requise :

* [Arduino - Wio Terminal](wio-terminal-set-timer.md)
* [Ordinateur monocarte - Raspberry Pi/Appareil IoT virtuel](single-board-computer-set-timer.md)

## Convertir du texte en parole

Le même service vocal que vous avez utilisé pour convertir la parole en texte peut servir à reconvertir du texte en parole, qui pourra être diffusée par un haut-parleur de votre appareil IoT. Le texte à convertir est envoyé au service vocal avec le type d’audio souhaité, (comme la fréquence d’échantillonnage,)qui renvoie des données binaires contenant l’audio.

Lorsque vous envoyez cette requête, vous utilisez *le langage de balisage de synthèse vocale* (SSML), un langage de balisage basé sur XML destiné aux applications de synthèse vocale. Il définit non seulement le texte à convertir, mais aussi sa langue et la voix à utiliser ; il peut même servir à définir la vitesse, le volume et la hauteur de la voix pour tout ou partie des mots du texte.

Par exemple, ce SSML définit une requête visant à convertir en parole le texte « Your 3 minute 5 second time has been set » avec une voix en anglais britannique appelée `en-GB-MiaNeural`

```xml
<speak version='1.0' xml:lang='en-GB'>
    <voice xml:lang='en-GB' name='en-GB-MiaNeural'>
        Your 3 minute 5 second time has been set
    </voice>
</speak>
```

> 💁 La plupart des systèmes de synthèse vocale proposent plusieurs voix dans différentes langues, avec des accents adaptés, comme une voix en anglais britannique avec un accent anglais ou une voix en anglais néo-zélandais avec un accent néo-zélandais.

### Tâche : convertir du texte en parole

Suivez le guide correspondant pour convertir du texte en parole à l’aide de votre appareil IoT :

* [Arduino - Wio Terminal](wio-terminal-text-to-speech.md)
* [Ordinateur monocarte - Raspberry Pi](pi-text-to-speech.md)
* [Ordinateur monocarte - appareil virtuel](virtual-device-text-to-speech.md)

---

## 🚀 Défi

SSML permet de modifier la façon dont les mots sont prononcés, par exemple en mettant certains mots en relief, en ajoutant des pauses ou en modifiant la hauteur de la voix. Essayez certaines de ces possibilités : envoyez différents SSML depuis votre appareil IoT et comparez le résultat. Pour en savoir plus sur SSML, notamment sur la manière de modifier la prononciation des mots, consultez la [spécification du langage de balisage de synthèse vocale (SSML) version 1.1 du World Wide Web Consortium](https://www.w3.org/TR/speech-synthesis11/).

## Quiz après la leçon

[Quiz après la leçon](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/46)

## Révision et étude autonome

* Pour en savoir plus sur la synthèse vocale, consultez la [page Wikipédia consacrée à la synthèse vocale](https://wikipedia.org/wiki/Speech_synthesis)
* Pour en savoir plus sur la façon dont les criminels utilisent la synthèse vocale pour voler, consultez l’article de la BBC sur les [« fausses voix qui aident les cybercriminels à voler de l’argent »](https://www.bbc.com/news/technology-48908736)
* Découvrez les risques que les voix synthétiques font peser sur les comédiens de doublage dans l’article [« cette plainte sur TikTok met en lumière les ravages de l’IA pour les comédiens de doublage », publié sur Vice](https://www.vice.com/en/article/z3xqwj/this-tiktok-lawsuit-is-highlighting-how-ai-is-screwing-over-voice-actors)

## Devoir

[Annuler le minuteur](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->