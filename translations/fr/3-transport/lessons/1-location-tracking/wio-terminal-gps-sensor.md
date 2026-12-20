# Lire les données GPS - Wio Terminal

Dans cette partie de la leçon, vous allez ajouter un capteur GPS à votre Wio Terminal et en lire les valeurs.

## Matériel

Le Wio Terminal a besoin d’un capteur GPS.

Le capteur que vous allez utiliser est un [Grove GPS Air530 sensor](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Ce capteur peut se connecter à plusieurs systèmes GPS afin d’obtenir rapidement une position précise. Il se compose de deux éléments : l’électronique du capteur et une antenne externe reliée par un fin câble, qui capte les ondes radio des satellites.

Il s’agit d’un capteur UART, qui envoie donc les données GPS via UART.

### Connecter le capteur GPS

Le capteur GPS Grove peut être connecté au Wio Terminal.

#### Tâche - connecter le capteur GPS

Connectez le capteur GPS.

![Un capteur GPS Grove](../../../../../translated_images/fr/grove-gps-sensor.247943bf69b03f0d.webp)

1. Insérez une extrémité d’un câble Grove dans la prise du capteur GPS. Le câble ne peut être inséré que dans un seul sens.

1. Alors que le Wio Terminal est déconnecté de votre ordinateur ou de toute autre source d’alimentation, branchez l’autre extrémité du câble Grove à la prise Grove située à gauche du Wio Terminal lorsque vous regardez l’écran. C’est la prise la plus proche du bouton d’alimentation.

    ![Le capteur GPS Grove connecté à la prise de gauche](../../../../../translated_images/fr/wio-gps-sensor.19fd52b81ce58095.webp)

1. Placez le capteur GPS de sorte que l’antenne qui y est fixée ait une vue dégagée sur le ciel, idéalement près d’une fenêtre ouverte ou à l’extérieur. Le signal est plus clair lorsque rien ne fait obstacle à l’antenne.

1. Vous pouvez maintenant connecter le Wio Terminal à votre ordinateur.

1. Le capteur GPS comporte deux DEL : une DEL bleue qui clignote lorsque des données sont transmises et une DEL verte qui clignote chaque seconde lors de la réception des données des satellites. Assurez-vous que la DEL bleue clignote lorsque vous mettez le Wio Terminal sous tension. Au bout de quelques minutes, la DEL verte clignotera. Si ce n’est pas le cas, vous devrez peut-être repositionner l’antenne.

## Programmer le capteur GPS

Le Wio Terminal peut maintenant être programmé pour utiliser le capteur GPS connecté.

### Tâche - programmer le capteur GPS

Programmez l’appareil.

1. Créez un tout nouveau projet Wio Terminal avec PlatformIO. Nommez ce projet `gps-sensor`. Ajoutez du code dans la `setup` fonction pour configurer le port série.

1. Ajoutez la directive include suivante en haut du `main.cpp` fichier. Elle inclut un fichier d’en-tête contenant des fonctions permettant de configurer le port Grove de gauche pour UART.

    ```cpp
    #include <wiring_private.h>
    ```

1. En dessous, ajoutez la ligne de code suivante pour déclarer une connexion de port série au port UART :

    ```cpp
    static Uart Serial3(&sercom3, PIN_WIRE_SCL, PIN_WIRE_SDA, SERCOM_RX_PAD_1, UART_TX_PAD_0);
    ```

1. Vous devez ajouter du code pour rediriger certains gestionnaires de signaux internes vers ce port série. Ajoutez le code suivant sous la `Serial3` déclaration :

    ```cpp
    void SERCOM3_0_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_1_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_2_Handler()
    {
        Serial3.IrqHandler();
    }
    
    void SERCOM3_3_Handler()
    {
        Serial3.IrqHandler();
    }
    ```

1. Dans la `setup` fonction, là où le `Serial` port est configuré, configurez le port série UART avec le code suivant :

    ```cpp
    Serial3.begin(9600);

    while (!Serial3)
        ; // Wait for Serial3 to be ready

    delay(1000);
    ```

1. Sous ce code, dans la `setup` fonction, ajoutez le code suivant pour connecter la broche Grove au port série :

    ```cpp
    pinPeripheral(PIN_WIRE_SCL, PIO_SERCOM_ALT);
    ```

1. Ajoutez la fonction suivante avant la `loop` fonction pour envoyer les données GPS au moniteur série :

    ```cpp
    void printGPSData()
    {
        Serial.println(Serial3.readStringUntil('\n'));
    }
    ```

1. Dans la `loop` fonction, ajoutez le code suivant pour lire les données du port série UART et afficher la sortie dans le moniteur série :

    ```cpp
    while (Serial3.available() > 0)
    {
        printGPSData();
    }
    
    delay(1000);
    ```

    Ce code lit les données du port série UART. La `readStringUntil` fonction lit jusqu’à un caractère terminateur, en l’occurrence un saut de ligne. Cela permet de lire une phrase NMEA complète (Les phrases NMEA se terminent par un caractère de saut de ligne). Tant qu’il est possible de lire des données depuis le port série UART, celles-ci sont lues puis envoyées au moniteur série via la `printGPSData` fonction. Lorsqu’il n’y a plus de données à lire, la `loop` marque une pause d’une seconde (1 000 ms).

1. Compilez et téléversez le code sur le Wio Terminal.

1. Une fois le code téléversé, vous pouvez surveiller les données GPS à l’aide du moniteur série.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

> 💁 Vous trouverez ce code dans le dossier [code-gps/wio-terminal](../../../../../3-transport/lessons/1-location-tracking/code-gps/wio-terminal) .

😀 Le programme de votre capteur GPS a fonctionné!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->