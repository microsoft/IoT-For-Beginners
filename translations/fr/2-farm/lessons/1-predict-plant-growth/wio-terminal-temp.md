# Mesurer la température - Wio Terminal

Dans cette partie de la leçon, vous allez ajouter un capteur de température à votre Wio Terminal et lire les valeurs de température qu'il mesure.

## Matériel

Le Wio Terminal a besoin d'un capteur de température.

Le capteur que vous allez utiliser est un [capteur d'humidité et de température DHT11](https://www.seeedstudio.com/Grove-Temperature-Humidity-Sensor-DHT11.html), qui réunit 2 capteurs dans un seul boîtier. Ce type de capteur est assez répandu : plusieurs modèles disponibles dans le commerce combinent température, humidité et parfois pression atmosphérique. Le composant du capteur de température est une thermistance à coefficient de température négatif (CTN) , une thermistance dont la résistance diminue lorsque la température augmente.

Il s'agit d'un capteur numérique doté d'un convertisseur analogique-numérique intégré qui produit un signal numérique contenant les données de température et d'humidité que le microcontrôleur peut lire.

### Connecter le capteur de température

Le capteur de température Grove peut être connecté au port numérique du Wio Terminal.

#### Tâche - connecter le capteur de température

Connectez le capteur de température.

![Un capteur de température Grove](../../../../../translated_images/fr/grove-dht11.07f8eafceee17004.webp)

1. Insérez une extrémité d'un câble Grove dans la prise du capteur d'humidité et de température. Il ne peut être inséré que dans un seul sens.

1. Débranchez le Wio Terminal de votre ordinateur ou de toute autre alimentation, puis connectez l'autre extrémité du câble Grove à la prise Grove située à droite du Wio Terminal lorsque vous regardez l'écran. C'est la prise la plus éloignée du bouton d'alimentation.

![Le capteur de température Grove connecté à la prise de droite](../../../../../translated_images/fr/wio-temperature-sensor.2934928f38c7f79a.webp)

## Programmer le capteur de température

Le Wio Terminal peut maintenant être programmé pour utiliser le capteur de température connecté.

### Tâche : programmer le capteur de température

Programmez l'appareil.

1. Créez un nouveau projet Wio Terminal avec PlatformIO. Nommez ce projet `temperature-sensor`. Ajoutez du code dans la `setup` fonction pour configurer le port série.

    > ⚠️ Vous pouvez consulter [les instructions de création d'un projet PlatformIO dans le projet 1, leçon 1, si nécessaire](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#create-a-platformio-project).

1. Ajoutez une dépendance de bibliothèque pour la bibliothèque du capteur d'humidité et de température Grove de Seeed au fichier `platformio.ini` du projet :

    ```ini
    lib_deps =
        seeed-studio/Grove Temperature And Humidity Sensor @ 1.0.1
    ```

    > ⚠️ Vous pouvez consulter [les instructions d'ajout de bibliothèques à un projet PlatformIO dans le projet 1, leçon 4, si nécessaire](../../../1-getting-started/lessons/4-connect-internet/wio-terminal-mqtt.md#install-the-wifi-and-mqtt-arduino-libraries).

1. Ajoutez les directives suivantes `#include` en haut du fichier, sous les directives déjà présentes `#include <Arduino.h>`:

    ```cpp
    #include <DHT.h>
    #include <SPI.h>
    ```

    Cela importe les fichiers nécessaires pour interagir avec le capteur. Le fichier d'en-tête `DHT.h` contient le code du capteur lui-même, et l'ajout du fichier d'en-tête `SPI.h` garantit que le code nécessaire pour communiquer avec le capteur est lié à l'application lors de sa compilation.

1. Avant la`setup` fonction, déclarez le capteur DHT :

    ```cpp
    DHT dht(D0, DHT11);
    ```

    Cela déclare une instance de la classe `DHT` qui gère le capteur **D**igital **H**umidity and **T**emperature. Celui-ci est connecté au port `D0`, la prise Grove située à droite du Wio Terminal. Le deuxième paramètre indique au code que le capteur utilisé est le *DHT11* capteur - la bibliothèque utilisée prend en charge d'autres variantes de ce capteur.

1. Dans la fonction `setup` , ajoutez du code pour configurer la connexion série :

    ```cpp
    void setup()
    {
        Serial.begin(9600);
    
        while (!Serial)
            ; // Wait for Serial to be ready
    
        delay(1000);
    }
    ```

1. À la fin de la fonction `setup` , après la dernière instruction `delay`, ajoutez un appel pour démarrer le capteur DHT :

    ```cpp
    dht.begin();
    ```

1. Dans la fonction `loop` , ajoutez du code pour interroger le capteur et afficher la température sur le port série :

    ```cpp
    void loop()
    {
        float temp_hum_val[2] = {0};
        dht.readTempAndHumidity(temp_hum_val);
        Serial.print("Temperature: ");
        Serial.print(temp_hum_val[1]);
        Serial.println ("°C");
    
        delay(10000);
    }
    ```

    Ce code déclare un tableau vide de 2 nombres à virgule flottante et le transmet à l'appel de `readTempAndHumidity` sur l'instance `DHT` . Cet appel remplit le tableau avec 2 valeurs : l'humidité est placée dans l'élément d'indice 0 du tableau ((n'oubliez pas qu'en C++, les tableaux sont indexés à partir de 0 : l'élément d'indice 0 est donc le « premier » élément du tableau)), et la température est placée dans l'élément d'indice 1.

    The temperature is read from the 1st item in the array, and printed to the serial port.

    > 🇺🇸 The temperature is read in Celsius. For Americans, to convert this to Fahrenheit, divide the Celsius value read by 5, then multiply by 9, then add 32. For example, a temperature reading of 20°C becomes ((20/5)*9) + 32 = 68°F.

1. Compilez le code et téléversez-le sur le Wio Terminal.

    > ⚠️ Vous pouvez consulter [les instructions de création d'un projet PlatformIO dans le projet 1, leçon 1, si nécessaire](../../../1-getting-started/lessons/1-introduction-to-iot/wio-terminal.md#write-the-hello-world-app).

1. Une fois le code téléversé, vous pouvez surveiller la température à l'aide du moniteur série :

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 25.00°C
    Temperature: 24.00°C
    ```

> 💁 Vous trouverez ce code dans le dossier [code-temperature/wio-terminal](../../../../../2-farm/lessons/1-predict-plant-growth/code-temperature/wio-terminal) .

😀 Votre programme de capteur de température fonctionne !!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->