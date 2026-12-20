# Lire les données GPS - Matériel IoT virtuel

Dans cette partie de la leçon, vous allez ajouter un capteur GPS à votre appareil IoT virtuel et en lire les valeurs.

## Matériel virtuel

L’appareil IoT virtuel utilisera un capteur GPS simulé accessible via UART par un port série.

Un capteur GPS physique est équipé d’une antenne qui capte les ondes radio des satellites GPS et convertit les signaux GPS en données GPS. La version virtuelle simule cela en vous permettant de définir une latitude et une longitude, d’envoyer des phrases NMEA brutes ou de téléverser un fichier GPX contenant plusieurs positions qui peuvent être renvoyées séquentiellement.

> 🎓 Les phrases NMEA seront abordées plus tard dans cette leçon

### Ajouter le capteur à CounterFit

Pour utiliser un capteur GPS virtuel, vous devez en ajouter un à l’application CounterFit

#### Tâche - ajouter le capteur à CounterFit

Ajoutez le capteur GPS à l’application CounterFit.

1. Créez une nouvelle application Python sur votre ordinateur dans un dossier appelé `gps-sensor` contenant un seul fichier appelé `app.py` et un environnement virtuel Python, puis ajoutez les paquets pip CounterFit.

    > ⚠️ Vous pouvez consulter [si nécessaire, les instructions de création et de configuration d’un projet Python CounterFit dans la leçon 1](../../../1-getting-started/lessons/1-introduction-to-iot/virtual-device.md).

1. Installez un paquet Pip supplémentaire pour installer un shim CounterFit capable de communiquer avec les capteurs basés sur UART via une connexion série. Veillez à l’installer depuis un terminal où l’environnement virtuel est activé.

    ```sh
    pip install counterfit-shims-serial
    ```

1. Vérifiez que l’application web CounterFit est en cours d’exécution

1. Créez un capteur GPS :

    1. Dans la zone *Créer un capteur* du volet *Capteurs* déroulez la zone *Type de capteur* et sélectionnez *UART GPS*.

    1. Laissez le *Port* réglé sur */dev/ttyAMA0*

    1. Sélectionnez le bouton **Ajouter** pour créer le capteur GPS sur le port `/dev/ttyAMA0`

    ![Paramètres du capteur GPS](../../../../../translated_images/fr/counterfit-create-gps-sensor.6385dc9357d85ad1.webp)

    Le capteur GPS sera créé et apparaîtra dans la liste des capteurs.

    ![Le capteur GPS créé](../../../../../translated_images/fr/counterfit-gps-sensor.3fbb15af0a536756.webp)

## Programmer le capteur GPS

L’appareil IoT virtuel peut maintenant être programmé pour utiliser le capteur GPS virtuel.

### Tâche - programmer le capteur GPS

Programmez l’application du capteur GPS.

1. Assurez-vous que l’application `gps-sensor` est ouverte dans VS Code

1. Ouvrez le fichier `app.py` fichier

1. Ajoutez le code suivant en haut de `app.py` pour connecter l’application à CounterFit :

    ```python
    from counterfit_connection import CounterFitConnection
    CounterFitConnection.init('127.0.0.1', 5000)
    ```

1. Ajoutez le code suivant en dessous pour importer les bibliothèques nécessaires, notamment celle du port série CounterFit :

    ```python
    import time
    import counterfit_shims_serial
    
    serial = counterfit_shims_serial.Serial('/dev/ttyAMA0')
    ```

    Ce code importe le module `serial` du paquet `counterfit_shims_serial` Pip. Il se connecte ensuite au port série `/dev/ttyAMA0` - il s’agit de l’adresse du port série utilisé par le capteur GPS virtuel pour son port UART.

1. Ajoutez le code suivant en dessous pour lire les données du port série et afficher les valeurs dans la console :

    ```python
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    Une fonction appelée `print_gps_data` est définie ; elle affiche dans la console la ligne qui lui est transmise.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Exécutez ce code en veillant à utiliser un terminal différent de celui dans lequel l’application CounterFit est exécutée, afin que l’application CounterFit continue de fonctionner.

1. Dans l’application CounterFit, modifiez la valeur du capteur GPS. Vous pouvez le faire de l’une des façons suivantes :

    * Définissez la **Source** sur `Lat/Lon`, puis indiquez explicitement une latitude, une longitude et le nombre de satellites utilisés pour obtenir la position GPS. Cette valeur ne sera envoyée qu’une seule fois ; cochez donc la case **Répéter** pour que les données soient répétées toutes les secondes.

      ![Le capteur GPS avec latitude et longitude sélectionnées](../../../../../translated_images/fr/counterfit-gps-sensor-latlon.008c867d75464fbe.webp)

    * Définissez la **Source** sur `NMEA` et ajoutez des phrases NMEA dans la zone de texte. Toutes ces valeurs seront envoyées, avec un délai d’une seconde avant chaque nouvelle phrase GGA de (position) pouvant être lue.

      ![Le capteur GPS avec des phrases NMEA définies](../../../../../translated_images/fr/counterfit-gps-sensor-nmea.c62eea442171e17e.webp)

      Vous pouvez utiliser un outil comme [nmeagen.org](https://www.nmeagen.org) pour générer ces phrases en traçant un parcours sur une carte. Ces valeurs ne seront envoyées qu’une seule fois ; cochez donc la case **Répéter** pour que les données soient répétées une seconde après leur envoi complet.

    * Définissez la **Source** sur Fichier GPX et téléversez un fichier GPX contenant des positions de parcours. Vous pouvez télécharger des fichiers GPX depuis de nombreux sites populaires de cartographie et de randonnée, comme [AllTrails](https://www.alltrails.com/). Ces fichiers contiennent plusieurs positions GPS formant un parcours, et le capteur GPS renverra chaque nouvelle position à intervalles d’une seconde.

      ![Le capteur GPS avec un fichier GPX défini](../../../../../translated_images/fr/counterfit-gps-sensor-gpxfile.8310b063ce8a425c.webp)

      Ces valeurs ne seront envoyées qu’une seule fois ; cochez donc la case **Répéter** pour que les données soient répétées une seconde après leur envoi complet.

    Une fois les paramètres GPS configurés, sélectionnez le bouton **Définir** pour appliquer ces valeurs au capteur.

1. Vous verrez la sortie brute du capteur GPS, semblable à ce qui suit :

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    ```

> 💁 Vous trouverez ce code dans le dossier [code-gps/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps/virtual-device) .

😀 Le programme de votre capteur GPS a fonctionné!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->