# Configurer le microphone et les haut-parleurs - Raspberry Pi

Dans cette partie de la leçon, vous allez ajouter un microphone et des haut-parleurs à votre Raspberry Pi.

## Matériel

Le Raspberry Pi a besoin d’un microphone.

Le Pi n’a pas de microphone intégré. Vous devrez ajouter un microphone externe. Il existe plusieurs façons de procéder :

* Microphone USB
* Casque USB
* Haut-parleur USB tout-en-un
* Adaptateur audio USB et microphone avec prise jack 3,5 mm
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)

> 💁 Les microphones Bluetooth ne sont pas tous pris en charge sur le Raspberry Pi. Si vous avez un microphone ou un casque Bluetooth, vous risquez donc de rencontrer des problèmes lors de l’association ou de la capture audio.

Les Raspberry Pi sont équipés d’une prise casque de 3,5 mm. Vous pouvez l’utiliser pour connecter un casque, un casque-micro ou un haut-parleur. Vous pouvez également ajouter des haut-parleurs à l’aide de :

* Audio HDMI via un écran ou un téléviseur
* Haut-parleurs USB
* Casque USB
* Haut-parleur USB tout-en-un
* [ReSpeaker 2-Mics Pi HAT](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html) avec un haut-parleur connecté, soit à la prise jack de 3,5 mm, soit au port JST

## Connecter et configurer le microphone et les haut-parleurs

Le microphone et les haut-parleurs doivent être connectés et configurés.

### Tâche - connecter et configurer le microphone

1. Connectez le microphone à l’aide de la méthode appropriée. Par exemple, connectez-le à l’un des ports USB.

1. Si vous utilisez le ReSpeaker 2-Mics Pi HAT, vous pouvez retirer le Grove base hat, puis installer le ReSpeaker hat à sa place.

    ![Un Raspberry Pi avec un ReSpeaker hat](../../../../../translated_images/fr/pi-respeaker-hat.f00fabe7dd039a93.webp)

    Vous aurez besoin d’un bouton Grove plus tard dans cette leçon, mais un bouton est intégré à ce hat : le Grove base hat n’est donc pas nécessaire.

    Une fois le hat installé, vous devrez installer des pilotes. Consultez les [instructions de démarrage de Seeed](https://wiki.seeedstudio.com/ReSpeaker_2_Mics_Pi_HAT_Raspberry/#getting-started) pour obtenir les instructions d’installation des pilotes.

    > ⚠️ Les instructions utilisent `git` pour cloner un dépôt. Si `git` n’est pas installé sur votre Pi, vous pouvez l’installer en exécutant la commande suivante :
    >
    > ```sh
    > sudo apt install git --yes
    > ```

1. Exécutez la commande suivante dans votre terminal, sur le Pi ou via VS Code avec une session SSH à distance, pour afficher les informations sur le microphone connecté :

    ```sh
    arecord -l
    ```

    Une liste des microphones connectés s’affichera. Elle ressemblera à ceci :

    ```output
    pi@raspberrypi:~ $ arecord -l
    **** List of CAPTURE Hardware Devices ****
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Si vous n’avez qu’un seul microphone, vous ne devriez voir qu’une seule entrée. La configuration des microphones peut être délicate sous Linux ; il est donc plus facile de n’utiliser qu’un seul microphone et de débrancher tous les autres.

    Note down the card number, as you will need this later. In the output above the card number is 1.

### Tâche - connecter et configurer le haut-parleur

1. Connectez les haut-parleurs à l’aide de la méthode appropriée.

1. Exécutez la commande suivante dans votre terminal, sur le Pi ou via VS Code avec une session SSH à distance, pour afficher les informations sur les haut-parleurs connectés :

    ```sh
    aplay -l
    ```

    Une liste des haut-parleurs connectés s’affichera. Elle ressemblera à ceci :

    ```output
    pi@raspberrypi:~ $ aplay -l
    **** List of PLAYBACK Hardware Devices ****
    card 0: Headphones [bcm2835 Headphones], device 0: bcm2835 Headphones [bcm2835 Headphones]
      Subdevices: 8/8
      Subdevice #0: subdevice #0
      Subdevice #1: subdevice #1
      Subdevice #2: subdevice #2
      Subdevice #3: subdevice #3
      Subdevice #4: subdevice #4
      Subdevice #5: subdevice #5
      Subdevice #6: subdevice #6
      Subdevice #7: subdevice #7
    card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]
      Subdevices: 1/1
      Subdevice #0: subdevice #0
    ```

    Vous verrez toujours `card 0: Headphones` car il s’agit de la prise casque intégrée. Si vous avez ajouté des haut-parleurs supplémentaires, comme un haut-parleur USB, ils apparaîtront également dans la liste.

1. Si vous utilisez un haut-parleur supplémentaire, et non un haut-parleur ou un casque connecté à la prise casque intégrée, vous devez le définir par défaut. Pour ce faire, exécutez la commande suivante :

    ```sh
    sudo nano /usr/share/alsa/alsa.conf
    ```

    Cela ouvrira un fichier de configuration dans `nano`, un éditeur de texte dans le terminal. Faites défiler vers le bas à l’aide des touches fléchées de votre clavier jusqu’à trouver la ligne suivante :

    ```output
    defaults.pcm.card 0
    ```

    Remplacez la valeur `0` par le numéro de la carte que vous souhaitez utiliser, parmi celles répertoriées dans le résultat de la commande `aplay -l`. Par exemple, le résultat ci-dessus contient une deuxième carte son appelée `card 1: M0 [eMeet M0], device 0: USB Audio [USB Audio]`, correspondant à la carte 1. Pour l’utiliser, je modifierais la ligne ainsi :

    ```output
    defaults.pcm.card 1
    ```

    Définissez cette valeur sur le numéro de carte approprié. Vous pouvez accéder au numéro à l’aide des touches fléchées de votre clavier, puis le supprimer et saisir le nouveau numéro comme d’habitude lors de la modification de fichiers texte.

1. Enregistrez les modifications et fermez le fichier en appuyant sur `Ctrl+x`. Appuyez sur `y` pour enregistrer le fichier, puis sur `return` pour sélectionner le nom du fichier.

### Tâche - tester le microphone et le haut-parleur

1. Exécutez la commande suivante pour enregistrer 5 secondes de son via le microphone :

    ```sh
    arecord --format=S16_LE --duration=5 --rate=16000 --file-type=wav out.wav
    ```

    Pendant l’exécution de cette commande, faites du bruit dans le microphone, par exemple en parlant, en chantant, en faisant du beatbox, en jouant d’un instrument ou en faisant ce qui vous plaît.

1. Au bout de 5 secondes, l’enregistrement s’arrêtera. Exécutez la commande suivante pour écouter l’enregistrement :

    ```sh
    aplay --format=S16_LE --rate=16000 out.wav
    ```

    Vous entendrez l’audio être diffusé par les haut-parleurs. Réglez le volume de sortie de votre haut-parleur si nécessaire.

1. Si vous devez régler le volume du port de microphone intégré ou le gain du microphone, vous pouvez utiliser l’utilitaire `alsamixer` . Vous trouverez plus d’informations sur cet utilitaire dans la [page de manuel Linux alsamixer](https://linux.die.net/man/1/alsamixer)

1. Si des erreurs se produisent lors de la lecture audio, vérifiez la carte que vous avez définie comme `defaults.pcm.card` dans le fichier `alsa.conf` . »}

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->