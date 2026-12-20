# Mesurer l’humidité du sol - Raspberry Pi

Dans cette partie de la leçon, vous allez ajouter un capteur capacitif d’humidité du sol à votre Raspberry Pi et en lire les valeurs.

## Matériel

Le Raspberry Pi a besoin d’un capteur capacitif d’humidité du sol.

Le capteur que vous allez utiliser est un [capteur capacitif d’humidité du sol](https://www.seeedstudio.com/Grove-Capacitive-Moisture-Sensor-Corrosion-Resistant.html), qui mesure l’humidité du sol en détectant sa capacité, une propriété qui varie avec l’humidité du sol. Lorsque l’humidité du sol augmente, la tension diminue.

Il s’agit d’un capteur analogique : il utilise donc une broche analogique et le convertisseur analogique-numérique 10 bits du Grove Base Hat sur le Pi pour convertir la tension en un signal numérique compris entre 1 et 1 023. Celui-ci est ensuite transmis via I<sup>2</sup>C via les broches GPIO du Pi.

### Connecter le capteur d’humidité du sol

Le capteur d’humidité du sol Grove peut être connecté au Raspberry Pi.

#### Tâche - connecter le capteur d’humidité du sol

Connectez le capteur d’humidité du sol.

![Un capteur d’humidité du sol Grove](../../../../../translated_images/fr/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

1. Insérez une extrémité d’un câble Grove dans la prise du capteur d’humidité du sol. Il ne peut être inséré que dans un seul sens.

1. Lorsque le Raspberry Pi est éteint, connectez l’autre extrémité du câble Grove à la prise analogique marquée **A0** sur le Grove Base Hat fixé au Pi. Cette prise est la deuxième en partant de la droite, sur la rangée de prises située à côté des broches GPIO.

![Le capteur d’humidité du sol Grove connecté à la prise A0](../../../../../translated_images/fr/pi-soil-moisture-sensor.fdd7eb2393792cf6.webp)

1. Insérez le capteur d’humidité du sol dans la terre. Il comporte une « ligne de position maximale » blanche qui traverse le capteur. Insérez le capteur jusqu’à cette ligne, sans la dépasser.

![Le capteur d’humidité du sol Grove dans la terre](../../../../../translated_images/fr/soil-moisture-sensor-in-soil.bfad91002bda5e96.webp)

## Programmer le capteur d’humidité du sol

Le Raspberry Pi peut maintenant être programmé pour utiliser le capteur d’humidité du sol qui y est connecté.

### Tâche - programmer le capteur d’humidité du sol

Programmez l’appareil.

1. Allumez le Pi et attendez son démarrage

1. Lancez VS Code directement sur le Pi ou connectez-vous à distance avec l’extension Remote SSH.

    > ⚠️ Vous pouvez consulter [les instructions de configuration et de lancement de VS Code dans nightlight - leçon 1, si nécessaire](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Dans le terminal, créez un nouveau dossier dans le `pi` répertoire personnel de l’utilisateur, nommé `soil-moisture-sensor`. Créez un fichier dans ce dossier nommé `app.py`.

1. Ouvrez ce dossier dans VS Code

1. Ajoutez le code suivant au fichier `app.py` pour importer certaines bibliothèques nécessaires :

    ```python
    import time
    from grove.adc import ADC
    ```

    L’ `import time` instruction importe le `time` module qui sera utilisé plus tard dans ce devoir.

    The `from grove.adc import ADC` statement imports the `ADC` from the Grove Python libraries. This library has code to interact with the analog to digital converter on the Pi base hat and read voltages from analog sensors.

1. Ajoutez le code suivant en dessous pour créer une instance de la `ADC` classe :

    ```python
    adc = ADC()
    ```

1. Ajoutez une boucle infinie qui lit les données de ce convertisseur analogique-numérique sur la broche A0 et affiche le résultat dans la console. Cette boucle peut ensuite attendre 10 secondes entre chaque lecture.

    ```python
    while True:
        soil_moisture = adc.read(0)
        print("Soil moisture:", soil_moisture)

        time.sleep(10)
    ```

1. Exécutez l’application Python. Les mesures d’humidité du sol s’afficheront dans la console. Ajoutez de l’eau à la terre ou retirez le capteur, puis observez le changement de valeur.

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Soil moisture: 615
    Soil moisture: 612
    Soil moisture: 498
    Soil moisture: 493
    Soil moisture: 490
    Soil Moisture: 388
    ```

    Dans l’exemple de sortie ci-dessus, vous pouvez voir la tension diminuer à mesure que l’on ajoute de l’eau.

> 💁 Vous trouverez ce code dans le dossier [code/pi](../../../../../2-farm/lessons/2-detect-soil-moisture/code/pi) .

😀 Votre programme de capteur d’humidité du sol a fonctionné!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->