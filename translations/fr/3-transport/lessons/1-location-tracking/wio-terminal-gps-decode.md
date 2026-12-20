# Décoder les données GPS - Wio Terminal

Dans cette partie de la leçon, vous allez décoder les messages NMEA lus par le Wio Terminal depuis le capteur GPS et en extraire la latitude et la longitude.

## Décoder les données GPS

Une fois les données NMEA brutes lues depuis le port série, elles peuvent être décodées à l’aide d’une bibliothèque NMEA open source.

### Tâche - décoder les données GPS

Programmez l’appareil pour décoder les données GPS.

1. Ouvrez le `gps-sensor` projet de l’application s’il n’est pas déjà ouvert

1. Ajoutez une dépendance à la bibliothèque [TinyGPSPlus](https://github.com/mikalhart/TinyGPSPlus) dans le fichier `platformio.ini` du projet. Cette bibliothèque contient du code permettant de décoder les données NMEA.

    ```ini
    lib_deps =
        mikalhart/TinyGPSPlus @ 1.0.2
    ```

1. Dans `main.cpp`, ajoutez une directive d’inclusion pour la bibliothèque TinyGPSPlus :

    ```cpp
    #include <TinyGPS++.h>
    ```

1. Sous la déclaration de `Serial3`, déclarez un objet TinyGPSPlus pour traiter les phrases NMEA :

    ```cpp
    TinyGPSPlus gps;
    ```

1. Remplacez le contenu de la `printGPSData` fonction par le code suivant :

    ```cpp
    if (gps.encode(Serial3.read()))
    {
        if (gps.location.isValid())
        {
            Serial.print(gps.location.lat(), 6);
            Serial.print(F(","));
            Serial.print(gps.location.lng(), 6);
            Serial.print(" - from ");
            Serial.print(gps.satellites.value());
            Serial.println(" satellites");
        }
    }
    ```

    Ce code lit le caractère suivant depuis le port série UART et le transmet au `gps` décodeur NMEA. Après chaque caractère, il vérifie si le décodeur a lu une phrase valide, puis si celle-ci contient une position valide. Si la position est valide, il l’envoie au moniteur série, avec le nombre de satellites ayant contribué à ce relevé.

1. Compilez le code et téléversez-le sur le Wio Terminal.

1. Une fois le code téléversé, vous pouvez suivre les données de position GPS à l’aide du moniteur série.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 Vous trouverez ce code dans le dossier [code-gps-decode/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/wio-terminal) .

😀 Votre programme de capteur GPS avec décodage des données fonctionne parfaitement!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->