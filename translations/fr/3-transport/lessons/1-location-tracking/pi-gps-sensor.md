# Lire les données GPS - Raspberry Pi

Dans cette partie de la leçon, vous ajouterez un capteur GPS à votre Raspberry Pi et en lirez les valeurs.

## Matériel

Le Raspberry Pi a besoin d’un capteur GPS.

Le capteur que vous allez utiliser est un [capteur Grove GPS Air530](https://www.seeedstudio.com/Grove-GPS-Air530-p-4584.html). Ce capteur peut se connecter à plusieurs systèmes GPS pour obtenir rapidement une localisation précise. Le capteur se compose de 2 parties : l’électronique principale du capteur et une antenne externe reliée par un fil fin, qui capte les ondes radio des satellites.

Il s’agit d’un capteur UART, qui envoie donc les données GPS via UART.

## Connecter le capteur GPS

Le capteur GPS Grove peut être connecté au Raspberry Pi.

### Tâche - connecter le capteur GPS

Connectez le capteur GPS.

![Un capteur GPS Grove](../../../../../translated_images/fr/grove-gps-sensor.247943bf69b03f0d.webp)

1. Insérez une extrémité d’un câble Grove dans la prise du capteur GPS. Il ne peut être inséré que dans un seul sens.

1. Lorsque le Raspberry Pi est éteint, connectez l’autre extrémité du câble Grove à la prise UART marquée **UART** sur le Grove Base Hat fixé au Pi. Cette prise se trouve sur la rangée du milieu, du côté le plus proche du logement de la carte SD, à l’opposé des ports USB et de la prise Ethernet.

    ![Le capteur GPS Grove connecté à la prise UART](../../../../../translated_images/fr/pi-gps-sensor.1f99ee2b2f652891.webp)

1. Placez le capteur GPS de façon à ce que son antenne ait une vue dégagée sur le ciel, idéalement près d’une fenêtre ouverte ou à l’extérieur. Le signal est plus clair si rien ne fait obstacle à l’antenne.

## Programmer le capteur GPS

Le Raspberry Pi peut maintenant être programmé pour utiliser le capteur GPS connecté.

### Tâche - programmer le capteur GPS

Programmez l’appareil.

1. Allumez le Pi et attendez qu’il démarre

1. Le capteur GPS possède 2 LED : une LED bleue qui clignote lorsque des données sont transmises et une LED verte qui clignote chaque seconde lors de la réception des données des satellites. Vérifiez que la LED bleue clignote lorsque vous allumez le Pi. Après quelques minutes, la LED verte clignotera ; si ce n’est pas le cas, vous devrez peut-être repositionner l’antenne.

1. Lancez VS Code directement sur le Pi ou connectez-vous à l’aide de l’extension Remote SSH.

    > ⚠️ Vous pouvez consulter [les instructions de configuration et de lancement de VS Code dans la leçon 1 si nécessaire](../../../1-getting-started/lessons/1-introduction-to-iot/pi.md).

1. Avec les versions récentes du Raspberry Pi qui prennent en charge le Bluetooth, il y a un conflit entre le port série utilisé par le Bluetooth et celui utilisé par le port UART Grove. Pour résoudre ce problème, procédez comme suit :

    1. Dans le terminal de VS Code, modifiez le fichier `/boot/config.txt` à l’aide de `nano`, un éditeur de texte intégré au terminal, en exécutant la commande suivante :

        ```sh
        sudo nano /boot/config.txt
        ```

        > Ce fichier ne peut pas être modifié dans VS Code, car vous devez le modifier avec `sudo` des privilèges, c’est-à-dire des autorisations élevées. VS Code ne s’exécute pas avec ces privilèges.

    1. Use your cursor keys to navigate to the end of the file. then copy the code below and paste it on the end of the file:

        ```ini
        dtoverlay=pi3-miniuart-bt
        dtoverlay=pi3-disable-bt
        enable_uart=1
        ```

        Vous pouvez coller le texte à l’aide des raccourcis clavier habituels de votre appareil (`Ctrl+v` sous Windows, Linux ou Raspberry Pi OS, `Cmd+v` sous macOS).

    1. Save this file and exit nano by pressing `Ctrl+x`. Press `y` when asked if you want to save the modified buffer, then press `enter` to confirm you want to overwrite `/boot/config.txt`.

        > If you make a mistake, you can exit without saving, then repeat these steps.

    1. Edit the `/boot/cmdline.txt` file in nano with the following command:

        ```sh
        sudo nano /boot/cmdline.txt
        ```

    1. Ce fichier contient plusieurs paires clé/valeur séparées par des espaces. Supprimez toutes les paires clé/valeur pour la clé `console`. Elles devraient ressembler à ceci :

        ```output
        console=serial0,115200 console=tty1 
        ```

        Vous pouvez accéder à ces entrées à l’aide des touches fléchées, puis les supprimer avec les touches habituelles `del` ou `backspace` .

        For example, if your original file looks like this:

        ```output
        console=serial0,115200 console=tty1 root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

        La nouvelle version sera :

        ```output
        root=PARTUUID=058e2867-02 rootfstype=ext4 elevator=deadline fsck.repair=yes rootwait
        ```

    1. Suivez les étapes ci-dessus pour enregistrer ce fichier et quitter nano

    1. Reboot your Pi, then reconnect in VS Code once the Pi has rebooted.

1. Dans le terminal, créez un nouveau dossier dans le répertoire personnel de l’utilisateur `pi` appelé `gps-sensor`. Créez dans ce dossier un fichier appelé `app.py`.

1. Ouvrez ce dossier dans VS Code

1. Le module GPS envoie des données UART via un port série. Installez le paquet `pyserial` Pip pour communiquer avec le port série depuis votre code Python :

    ```sh
    pip3 install pyserial
    ```

1. Ajoutez le code suivant à votre fichier `app.py` :

    ```python
    import time
    import serial
    
    serial = serial.Serial('/dev/ttyAMA0', 9600, timeout=1)
    serial.reset_input_buffer()
    serial.flush()
    
    def print_gps_data(line):
        print(line.rstrip())
    
    while True:
        line = serial.readline().decode('utf-8')
    
        while len(line) > 0:
            print_gps_data(line)
            line = serial.readline().decode('utf-8')
    
        time.sleep(1)
    ```

    Ce code importe le module `serial` du paquet `pyserial` Pip. Il se connecte ensuite au `/dev/ttyAMA0` port série - il s’agit de l’adresse du port série utilisé par le Grove Pi Base Hat pour son port UART. Il efface ensuite toutes les données déjà présentes sur cette connexion série.

    Next a function called `print_gps_data` is defined that prints out the line passed to it to the console.

    Next the code loops forever, reading as many lines of text as it can from the serial port in each loop. It calls the `print_gps_data` function for each line.

    After all the data has been read, the loop sleeps for 1 second, then tries again.

1. Exécutez ce code. Vous verrez les données brutes provenant du capteur GPS, semblables à celles-ci :

    ```output
    $GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67
    $GPGSA,A,1,,,,,,,,,,,,,,,*1E
    $BDGSA,A,1,,,,,,,,,,,,,,,*0F
    $GPGSV,1,1,00*79
    $BDGSV,1,1,00*68
    ```

    > Si l’une des erreurs suivantes apparaît lorsque vous arrêtez puis relancez votre code, ajoutez un bloc `try - except` à votre boucle while.

      ```output
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0x93 in position 0: invalid start byte
      UnicodeDecodeError: 'utf-8' codec can't decode byte 0xf1 in position 0: invalid continuation byte
      ```

    ```python
    while True:
        try:
            line = serial.readline().decode('utf-8')
              
            while len(line) > 0:
                print_gps_data()
                line = serial.readline().decode('utf-8')
      
        # There's a random chance the first byte being read is part way through a character.
        # Read another full line and continue.

        except UnicodeDecodeError:
            line = serial.readline().decode('utf-8')

    time.sleep(1)
    ```

> 💁 Vous trouverez ce code dans le dossier [code-gps/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps/pi) .

😀 Le programme de votre capteur GPS a fonctionné!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->