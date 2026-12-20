# Décoder les données GPS - Matériel IoT virtuel et Raspberry Pi

Dans cette partie de la leçon, vous allez décoder les messages NMEA lus par le Raspberry Pi ou l’appareil IoT virtuel à partir du capteur GPS, puis extraire la latitude et la longitude.

## Décoder les données GPS

Une fois les données NMEA brutes lues depuis le port série, elles peuvent être décodées à l’aide d’une bibliothèque NMEA open source.

### Tâche - décoder les données GPS

Programmez l’appareil pour décoder les données GPS.

1. Ouvrez le `gps-sensor` projet de l’application s’il n’est pas déjà ouvert

1. Installez le `pynmea2` package Pip. Ce package contient du code permettant de décoder les messages NMEA.

    ```sh
    pip3 install pynmea2
    ```

1. Ajoutez le code suivant aux imports du fichier `app.py` afin d’importer le `pynmea2` module :

    ```python
    import pynmea2
    ```

1. Remplacez le contenu de la fonction `print_gps_data` par le code suivant :

    ```python
    msg = pynmea2.parse(line)
    if msg.sentence_type == 'GGA':
        lat = pynmea2.dm_to_sd(msg.lat)
        lon = pynmea2.dm_to_sd(msg.lon)

        if msg.lat_dir == 'S':
            lat = lat * -1

        if msg.lon_dir == 'W':
            lon = lon * -1

        print(f'{lat},{lon} - from {msg.num_sats} satellites')
    ```

    Ce code utilisera la bibliothèque `pynmea2` pour analyser la ligne lue depuis le port série UART.

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. Exécutez le code. Si vous utilisez un appareil IoT virtuel, assurez-vous que l’application CounterFit est en cours d’exécution et que les données GPS sont envoyées.

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Vous trouverez ce code dans le dossier [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) ou dans le dossier [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) .

😀 Le programme de votre capteur GPS avec décodage des données a fonctionné!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->