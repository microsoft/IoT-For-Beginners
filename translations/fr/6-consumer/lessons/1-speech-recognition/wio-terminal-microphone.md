# Configurer le microphone et les haut-parleurs - Wio Terminal

Dans cette partie de la leçon, vous allez ajouter un haut-parleur à votre Wio Terminal. Le Wio Terminal est déjà équipé d’un microphone, qui peut être utilisé pour capter la parole.

## Matériel

Le Wio Terminal est déjà équipé d’un micro, qui peut être utilisé pour capter l’audio destiné à la reconnaissance vocale.

![Le micro du Wio Terminal](../../../../../translated_images/fr/wio-mic.3f8c843dbe8ad917.webp)

Pour ajouter un haut-parleur, vous pouvez utiliser le [ReSpeaker 2-Mics Pi Hat](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html). Il s’agit d’une carte externe qui comporte 2 microphones MEMS, ainsi qu’un connecteur pour haut-parleur et une prise casque.

![Le ReSpeaker 2-Mics Pi Hat](../../../../../translated_images/fr/respeaker.f5d19d1c6b14ab16.webp)

Vous devrez ajouter un casque, un haut-parleur avec une prise jack 3,5 mm ou un haut-parleur avec un connecteur JST, comme le [Haut-parleur mono fermé - 2 W, 6 ohms](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

Pour connecter le ReSpeaker 2-Mics Pi Hat, vous aurez besoin de 40 câbles de raccordement broche à broche (également appelés mâle-mâle) de pontage.

> 💁 Si vous êtes à l’aise avec la soudure, vous pouvez utiliser la [Carte adaptateur Raspberry Pi Hat 40 broches pour Wio Terminal](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) pour connecter le ReSpeaker.

Vous aurez également besoin d’une carte SD pour télécharger et lire des fichiers audio. Le Wio Terminal prend uniquement en charge les cartes SD d’une capacité maximale de 16 Go, qui doivent être formatées en FAT32 ou exFAT.

### Tâche - connecter le ReSpeaker Pi Hat

1. Wio Terminal éteint, connectez le ReSpeaker 2-Mics Pi Hat au Wio Terminal à l’aide des câbles jumper et des connecteurs GPIO situés à l’arrière du Wio Terminal :

    Les broches doivent être connectées de cette façon :

    ![Un schéma des broches](../../../../../translated_images/fr/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. Placez le ReSpeaker et le Wio Terminal avec les connecteurs GPIO orientés vers le haut et situés à gauche.

1. Commencez par la prise en haut à gauche du connecteur GPIO du ReSpeaker. Reliez la prise en haut à gauche du ReSpeaker à celle du Wio Terminal à l’aide d’un câble jumper broche à broche.

1. Répétez l’opération jusqu’en bas des connecteurs GPIO du côté gauche. Vérifiez que les broches sont bien enfoncées.

    ![Un ReSpeaker dont les broches de gauche sont reliées aux broches de gauche du Wio Terminal](../../../../../translated_images/fr/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![Un ReSpeaker dont les broches de gauche sont reliées aux broches de gauche du Wio Terminal](../../../../../translated_images/fr/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 Si vos câbles jumper sont reliés en rubans, gardez-les ensemble : cela facilite la vérification que tous les câbles sont connectés dans le bon ordre.

1. Répétez l’opération avec les connecteurs GPIO de droite du ReSpeaker et du Wio Terminal. Ces câbles doivent passer autour des câbles déjà en place.

    ![Un ReSpeaker dont les broches de droite sont reliées aux broches de droite du Wio Terminal](../../../../../translated_images/fr/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![Un ReSpeaker dont les broches de droite sont reliées aux broches de droite du Wio Terminal](../../../../../translated_images/fr/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 Si vos câbles jumper sont reliés en rubans, séparez-les en deux rubans. Faites-en passer un de chaque côté des câbles déjà en place.

    > 💁 Vous pouvez utiliser du ruban adhésif pour maintenir les broches en bloc et éviter qu’elles ne se débranchent pendant que vous les connectez toutes.
    >
    > ![Les broches maintenues avec du ruban adhésif](../../../../../translated_images/fr/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. Vous devez ajouter un haut-parleur.

    * Si vous utilisez un haut-parleur avec un câble JST, connectez-le au port JST du ReSpeaker.

      ![Un haut-parleur connecté au ReSpeaker avec un câble JST](../../../../../translated_images/fr/respeaker-jst-speaker.a441d177809df945.webp)

    * Si vous utilisez un haut-parleur avec une prise jack 3,5 mm ou un casque, branchez-le dans la prise jack 3,5 mm.

      ![Un haut-parleur connecté au ReSpeaker via la prise jack 3,5 mm](../../../../../translated_images/fr/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### Tâche - préparer la carte SD

1. Connectez la carte SD à votre ordinateur, à l’aide d’un lecteur externe si votre ordinateur n’a pas de lecteur de carte SD.

1. Formatez la carte SD à l’aide de l’outil approprié sur votre ordinateur, en veillant à utiliser le système de fichiers FAT32 ou exFAT.

1. Insérez la carte SD dans le logement pour carte SD situé sur le côté gauche du Wio Terminal, juste sous le bouton d’alimentation. Enfoncez-la complètement jusqu’à ce qu’elle s’enclenche. Vous aurez peut-être besoin d’un outil fin ou d’une autre carte SD pour la pousser jusqu’au bout.

    ![Insertion de la carte SD dans le logement situé sous l’interrupteur d’alimentation](../../../../../translated_images/fr/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 Pour éjecter la carte SD, enfoncez-la légèrement et elle sera éjectée. Vous aurez besoin d’un outil fin, comme un tournevis plat ou une autre carte SD.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->