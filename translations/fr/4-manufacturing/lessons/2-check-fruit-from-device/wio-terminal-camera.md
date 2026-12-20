# Capturer une image - Wio Terminal

Dans cette partie de la leçon, vous allez ajouter une caméra à votre Wio Terminal et en capturer des images.

## Matériel

Le Wio Terminal a besoin d'une caméra.

La caméra que vous allez utiliser est une [ArduCam Mini 2MP Plus](https://www.arducam.com/product/arducam-2mp-spi-camera-b0067-arduino/). C'est une caméra de 2 mégapixels basée sur le capteur d'image OV2640. Elle communique via une interface SPI pour capturer des images et utilise le bus I<sup>2</sup>C pour configurer le capteur.

## Connecter la caméra

L'ArduCam n'a pas de prise Grove ; elle se connecte à la fois aux bus SPI et I<sup>2</sup>C via les broches GPIO du Wio Terminal.

### Tâche - connecter la caméra

Connectez la caméra.

![Un capteur ArduCam](../../../../../translated_images/fr/arducam.20e4e4cbb2682965.webp)

1. Les broches situées à la base de l'ArduCam doivent être connectées aux broches GPIO du Wio Terminal. Pour repérer plus facilement les bonnes broches, collez l'autocollant des broches GPIO fourni avec le Wio Terminal autour des broches :

    ![Le Wio Terminal avec l'autocollant des broches GPIO](../../../../../translated_images/fr/wio-terminal-pin-sticker.b90b1535937b84bd.webp)

1. À l'aide de fils de connexion, effectuez les connexions suivantes :

    | Broche ArduCAM | Broche Wio Terminal | Description                             |
    | ----------- | ---------------- | --------------------------------------- |
    | CS          | 24 (SPI_CS)      | Sélection de puce SPI                         |
    | MOSI        | 19 (SPI_MOSI)    | Sortie du contrôleur SPI, entrée du périphérique |
    | MISO        | 21 (SPI_MISO)    | Entrée du contrôleur SPI, sortie du périphérique |
    | SCK         | 23 (SPI_SCLK)    | Horloge série SPI                        |
    | GND         | 6 (GND)          | Masse - 0 V                             |
    | VCC         | 4 (5V)           | Alimentation 5 V                         |
    | SDA         | 3 (I2C1_SDA)     | I<sup>2</sup>C - données série              |
    | SCL         | 5 (I2C1_SCL)     | I<sup>2</sup>C - horloge série             |

    ![Le Wio Terminal connecté à l'ArduCam avec des fils de connexion](../../../../../translated_images/fr/arducam-wio-terminal-connections.a4d5a4049bdb5ab8.webp)

    Les connexions GND et VCC fournissent une alimentation de 5 V à l'ArduCam. Elle fonctionne en 5 V, contrairement aux capteurs Grove qui fonctionnent en 3 V. Cette alimentation provient directement de la connexion USB-C qui alimente l'appareil.

    > 💁 Pour la connexion SPI, les étiquettes des broches sur l'ArduCam et les noms des broches du Wio Terminal utilisés dans le code suivent encore l'ancienne convention de nommage. Les instructions de cette leçon utiliseront la nouvelle convention, sauf lorsque les noms de broches sont utilisés dans le code.

1. Vous pouvez maintenant connecter le Wio Terminal à votre ordinateur.

## Programmer l'appareil pour le connecter à la caméra

Le Wio Terminal peut maintenant être programmé pour utiliser la caméra ArduCAM connectée.

### Tâche - programmer l'appareil pour le connecter à la caméra

1. Créez un tout nouveau projet Wio Terminal avec PlatformIO. Appelez ce projet `fruit-quality-detector`. Ajoutez du code dans la `setup` fonction pour configurer le port série.

1. Ajoutez du code pour vous connecter au Wi-Fi, avec vos identifiants Wi-Fi dans un fichier appelé `config.h`. N'oubliez pas d'ajouter les bibliothèques requises au fichier `platformio.ini` .

1. La bibliothèque ArduCam n'est pas disponible sous forme de bibliothèque Arduino installable depuis le fichier `platformio.ini` . Elle devra plutôt être installée à partir des sources disponibles sur leur page GitHub. Vous pouvez les obtenir de l'une des façons suivantes :

    * Cloner le dépôt depuis [https://github.com/ArduCAM/Arduino.git](https://github.com/ArduCAM/Arduino.git)
    * Accéder au dépôt sur GitHub à l'adresse [github.com/ArduCAM/Arduino](https://github.com/ArduCAM/Arduino) et télécharger le code sous forme d'archive ZIP depuis le bouton **Code** et

1. Vous n'avez besoin que du dossier `ArduCAM` de ce code. Copiez le dossier entier dans le dossier `lib` de votre projet.

    > ⚠️ Le dossier entier doit être copié, afin que le code se trouve dans `lib/ArduCam`. Ne copiez pas seulement le contenu du dossier `ArduCam` dans le dossier `lib` ; copiez le dossier entier.

1. Le code de la bibliothèque ArduCam fonctionne avec plusieurs types de caméras. Le type de caméra à utiliser est configuré à l'aide d'indicateurs du compilateur ; cela permet de réduire autant que possible la taille de la bibliothèque compilée en supprimant le code des caméras que vous n'utilisez pas. Pour configurer la bibliothèque pour la caméra OV2640, ajoutez ce qui suit à la fin du fichier `platformio.ini` :

    ```ini
    build_flags =
        -DARDUCAM_SHIELD_V2
        -DOV2640_CAM
    ```

    Cela définit 2 indicateurs du compilateur :

      * `ARDUCAM_SHIELD_V2` to tell the library the camera is on an Arduino board, known as a shield.
      * `OV2640_CAM` to tell the library to only include code for the OV2640 camera

1. Ajoutez un fichier d'en-tête dans le dossier `src` appelé `camera.h`. Il contiendra le code permettant de communiquer avec la caméra. Ajoutez le code suivant à ce fichier :

    ```cpp
    #pragma once
    
    #include <ArduCAM.h>
    #include <Wire.h>
    
    class Camera
    {
    public:
        Camera(int format, int image_size) : _arducam(OV2640, PIN_SPI_SS)
        {
            _format = format;
            _image_size = image_size;
        }
    
        bool init()
        {
            // Reset the CPLD
            _arducam.write_reg(0x07, 0x80);
            delay(100);
    
            _arducam.write_reg(0x07, 0x00);
            delay(100);
    
            // Check if the ArduCAM SPI bus is OK
            _arducam.write_reg(ARDUCHIP_TEST1, 0x55);
            if (_arducam.read_reg(ARDUCHIP_TEST1) != 0x55)
            {
                return false;
            }
                
            // Change MCU mode
            _arducam.set_mode(MCU2LCD_MODE);
    
            uint8_t vid, pid;
    
            // Check if the camera module type is OV2640
            _arducam.wrSensorReg8_8(0xff, 0x01);
            _arducam.rdSensorReg8_8(OV2640_CHIPID_HIGH, &vid);
            _arducam.rdSensorReg8_8(OV2640_CHIPID_LOW, &pid);
            if ((vid != 0x26) && ((pid != 0x41) || (pid != 0x42)))
            {
                return false;
            }
            
            _arducam.set_format(_format);
            _arducam.InitCAM();
            _arducam.OV2640_set_JPEG_size(_image_size);
            _arducam.OV2640_set_Light_Mode(Auto);
            _arducam.OV2640_set_Special_effects(Normal);
            delay(1000);
    
            return true;
        }
    
        void startCapture()
        {
            _arducam.flush_fifo();
            _arducam.clear_fifo_flag();
            _arducam.start_capture();
        }
    
        bool captureReady()
        {
            return _arducam.get_bit(ARDUCHIP_TRIG, CAP_DONE_MASK);
        }
    
        bool readImageToBuffer(byte **buffer, uint32_t &buffer_length)
        {
            if (!captureReady()) return false;
    
            // Get the image file length
            uint32_t length = _arducam.read_fifo_length();
            buffer_length = length;
    
            if (length >= MAX_FIFO_SIZE)
            {
                return false;
            }
            if (length == 0)
            {
                return false;
            }
    
            // create the buffer
            byte *buf = new byte[length];
    
            uint8_t temp = 0, temp_last = 0;
            int i = 0;
            uint32_t buffer_pos = 0;
            bool is_header = false;
    
            _arducam.CS_LOW();
            _arducam.set_fifo_burst();
            
            while (length--)
            {
                temp_last = temp;
                temp = SPI.transfer(0x00);
                //Read JPEG data from FIFO
                if ((temp == 0xD9) && (temp_last == 0xFF)) //If find the end ,break while,
                {
                    buf[buffer_pos] = temp;
    
                    buffer_pos++;
                    i++;
                    
                    _arducam.CS_HIGH();
                }
                if (is_header == true)
                {
                    //Write image data to buffer if not full
                    if (i < 256)
                    {
                        buf[buffer_pos] = temp;
                        buffer_pos++;
                        i++;
                    }
                    else
                    {
                        _arducam.CS_HIGH();
    
                        i = 0;
                        buf[buffer_pos] = temp;
    
                        buffer_pos++;
                        i++;
    
                        _arducam.CS_LOW();
                        _arducam.set_fifo_burst();
                    }
                }
                else if ((temp == 0xD8) & (temp_last == 0xFF))
                {
                    is_header = true;
    
                    buf[buffer_pos] = temp_last;
                    buffer_pos++;
                    i++;
    
                    buf[buffer_pos] = temp;
                    buffer_pos++;
                    i++;
                }
            }
            
            _arducam.clear_fifo_flag();
    
            _arducam.set_format(_format);
            _arducam.InitCAM();
            _arducam.OV2640_set_JPEG_size(_image_size);
    
            // return the buffer
            *buffer = buf;
        }
    
    private:
        ArduCAM _arducam;
        int _format;
        int _image_size;
    };
    ```

    Il s'agit de code de bas niveau qui configure la caméra à l'aide des bibliothèques ArduCam et extrait les images lorsque nécessaire via le bus SPI. Ce code est très spécifique à l'ArduCam ; vous n'avez donc pas besoin de vous préoccuper de son fonctionnement pour le moment.

1. Dans `main.cpp`, ajoutez le code suivant sous les autres instructions `include` pour inclure ce nouveau fichier et créer une instance de la classe caméra :

    ```cpp
    #include "camera.h"

    Camera camera = Camera(JPEG, OV2640_640x480);
    ```

    Cela crée un `Camera` qui enregistre les images au format JPEG avec une résolution de 640 par 480. Bien que des résolutions supérieures soient prises en charge (jusqu'à 3280x2464), le classificateur d'images fonctionne avec des images bien plus petites (227x227) ; il n'est donc pas nécessaire de capturer et d'envoyer des images plus grandes.

1. Ajoutez le code suivant ci-dessous pour définir une fonction de configuration de la caméra :

    ```cpp
    void setupCamera()
    {
        pinMode(PIN_SPI_SS, OUTPUT);
        digitalWrite(PIN_SPI_SS, HIGH);
    
        Wire.begin();
        SPI.begin();
    
        if (!camera.init())
        {
            Serial.println("Error setting up the camera!");
        }
    }
    ```

    Cette `setupCamera` fonction commence par configurer la broche de sélection de puce SPI (`PIN_SPI_SS`) à l'état haut, ce qui fait du Wio Terminal le contrôleur SPI. Elle démarre ensuite les bus I<sup>2</sup>C et SPI. Enfin, elle initialise la classe caméra, qui configure les paramètres du capteur de la caméra et vérifie que tout est correctement connecté.

1. Appelez cette fonction à la fin de la fonction `setup` :

    ```cpp
    setupCamera();
    ```

1. Compilez et téléversez ce code, puis vérifiez la sortie du moniteur série. Si vous voyez `Error setting up the camera!` , vérifiez le câblage pour vous assurer que tous les câbles relient les bonnes broches de l'ArduCam aux bonnes broches GPIO du Wio Terminal et que tous les fils de connexion sont correctement enfoncés.

## Capturer une image

Le Wio Terminal peut maintenant être programmé pour capturer une image lorsqu'on appuie sur un bouton.

### Tâche - capturer une image

1. Les microcontrôleurs exécutent votre code en continu. Il n'est donc pas facile de déclencher une action comme la prise d'une photo sans réagir à un capteur. Le Wio Terminal possède des boutons ; la caméra peut donc être configurée pour être déclenchée par l'un d'eux. Ajoutez le code suivant à la fin de la fonction `setup` pour configurer le bouton C ((l'un des trois boutons situés sur le dessus, celui qui est le plus proche de l'interrupteur d'alimentation)).

    ![Le bouton C situé sur le dessus, le plus proche de l'interrupteur d'alimentation](../../../../../translated_images/fr/wio-terminal-c-button.73df3cb1c1445ea0.webp)

    ```cpp
    pinMode(WIO_KEY_C, INPUT_PULLUP);
    ```

    Le mode `INPUT_PULLUP` inverse essentiellement une entrée. Par exemple, normalement, un bouton envoie un signal bas lorsqu'il n'est pas enfoncé et un signal haut lorsqu'il est enfoncé. Lorsque le mode est défini sur `INPUT_PULLUP`, il envoie un signal haut lorsqu'il n'est pas enfoncé et un signal bas lorsqu'il est enfoncé.

1. Ajoutez une fonction vide pour réagir à l'appui sur le bouton avant la fonction `loop` :

    ```cpp
    void buttonPressed()
    {
        
    }
    ```

1. Appelez cette fonction dans la méthode `loop` lorsque le bouton est enfoncé :

    ```cpp
    void loop()
    {
        if (digitalRead(WIO_KEY_C) == LOW)
        {
            buttonPressed();
            delay(2000);
        }
    
        delay(200);
    }
    ```

    Cette touche vérifie si le bouton est enfoncé. Si c'est le cas, la fonction `buttonPressed` est appelée et la boucle attend 2 secondes. Cela laisse le temps de relâcher le bouton afin qu'un appui prolongé ne soit pas détecté deux fois.

    > 💁 The button on the Wio Terminal is set to `INPUT_PULLUP`, so send a high signal when not pressed, and a low signal when pressed.

1. Ajoutez le code suivant à la fonction `buttonPressed` :

    ```cpp
    camera.startCapture();
 
    while (!camera.captureReady())
        delay(100);

    Serial.println("Image captured");

    byte *buffer;
    uint32_t length;

    if (camera.readImageToBuffer(&buffer, length))
    {
        Serial.print("Image read to buffer with length ");
        Serial.println(length);

        delete(buffer);
    }
    ```

    Ce code lance la capture de l'image en appelant `startCapture`. Le matériel de la caméra ne renvoie pas les données lorsque vous les demandez ; vous envoyez plutôt une instruction pour démarrer la capture. La caméra travaille alors en arrière-plan pour capturer l'image, la convertir en JPEG et la stocker dans un tampon local, directement sur la caméra. L'appel `captureReady` vérifie ensuite si la capture de l'image est terminée.

    Once the capture has finished, the image data is copied from the buffer on the camera into a local buffer (array of bytes) with the `readImageToBuffer` call. The length of the buffer is then sent to the serial monitor.

1. Compilez et téléversez ce code, puis vérifiez la sortie du moniteur série. Chaque fois que vous appuyez sur le bouton C, une image est capturée et la taille de l'image envoyée s'affiche dans le moniteur série.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 9224
    Image captured
    Image read to buffer with length 11272
    ```

    La taille varie d'une image à l'autre. Elles sont compressées au format JPEG ; la taille d'un fichier JPEG pour une résolution donnée dépend du contenu de l'image.

> 💁 Vous trouverez ce code dans le dossier [code-camera/wio-terminal](../../../../../4-manufacturing/lessons/2-check-fruit-from-device/code-camera/wio-terminal) .

😀 Vous avez réussi à capturer des images avec votre Wio Terminal.

## Facultatif - vérifier les images de la caméra à l'aide d'une carte SD

Le moyen le plus simple de voir les images capturées par la caméra consiste à les enregistrer sur une carte SD dans le Wio Terminal, puis à les afficher sur votre ordinateur. Effectuez cette étape si vous disposez d'une carte microSD de rechange et d'un lecteur de carte microSD intégré à votre ordinateur, ou d'un adaptateur.

Le Wio Terminal prend uniquement en charge les cartes microSD d'une capacité maximale de 16 Go. Si votre carte SD est plus grande, elle ne fonctionnera pas.

### Tâche - vérifier les images de la caméra à l'aide d'une carte SD

1. Formatez une carte microSD en FAT32 ou exFAT à l'aide des applications appropriées sur votre ordinateur (Utilitaire de disque sur macOS, Explorateur de fichiers sur Windows ou outils en ligne de commande sous Linux)

1. Insérez la carte microSD dans le logement situé juste sous l'interrupteur d'alimentation. Enfoncez-la complètement jusqu'à ce qu'elle s'enclenche et reste en place ; vous devrez peut-être la pousser avec un ongle ou un outil fin.

1. Ajoutez les instructions d'inclusion suivantes en haut du fichier `main.cpp` :

    ```cpp
    #include "SD/Seeed_SD.h"
    #include <Seeed_FS.h>
    ```

1. Ajoutez la fonction suivante avant la fonction `setup` :

    ```cpp
    void setupSDCard()
    {
        while (!SD.begin(SDCARD_SS_PIN, SDCARD_SPI))
        {
            Serial.println("SD Card Error");
        }
    }
    ```

    Cela configure la carte SD à l'aide du bus SPI.

1. Appelez cette fonction depuis la fonction `setup` :

    ```cpp
    setupSDCard();
    ```

1. Ajoutez le code suivant au-dessus de la fonction `buttonPressed` :

    ```cpp
    int fileNum = 1;

    void saveToSDCard(byte *buffer, uint32_t length)
    {
        char buff[16];
        sprintf(buff, "%d.jpg", fileNum);
        fileNum++;
    
        File outFile = SD.open(buff, FILE_WRITE );
        outFile.write(buffer, length);
        outFile.close();

        Serial.print("Image written to file ");
        Serial.println(buff);
    }
    ```

    Cela définit une variable globale pour le compteur de fichiers. Elle sert à créer les noms des fichiers image, afin de pouvoir capturer plusieurs images avec des noms de fichiers incrémentés - `1.jpg`, `2.jpg` et ainsi de suite.

    It then defines the `saveToSDCard` that takes a buffer of byte data, and the length of the buffer. A file name is created using the file count, and the file count is incremented ready for the next file. The binary data from the buffer is then written to the file.

1. Appelez la fonction `saveToSDCard` depuis la fonction `buttonPressed` . L'appel doit être placé **avant** la suppression du tampon :

    ```cpp
    Serial.print("Image read to buffer with length ");
    Serial.println(length);

    saveToSDCard(buffer, length);
    
    delete(buffer);
    ```

1. Compilez et téléversez ce code, puis vérifiez la sortie du moniteur série. Chaque fois que vous appuyez sur le bouton C, une image est capturée et enregistrée sur la carte SD.

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 16392
    Image written to file 1.jpg
    Image captured
    Image read to buffer with length 14344
    Image written to file 2.jpg
    ```

1. Éteignez l'appareil, puis éjectez la carte microSD en l'enfonçant légèrement et en la relâchant ; elle ressortira. Vous devrez peut-être utiliser un outil fin. Insérez la carte microSD dans votre ordinateur pour afficher les images.

    ![Une photo d'une banane capturée avec l'ArduCam](../../../../../translated_images/fr/banana-arducam.be1b32d4267a8194.webp)

    > 💁 Il faudra peut-être capturer quelques images pour que la balance des blancs de la caméra s'ajuste. Vous le remarquerez à la couleur des images capturées : les premières auront peut-être une teinte incorrecte. Vous pouvez toujours contourner ce problème en modifiant le code pour capturer quelques images qui seront ignorées dans la fonction `setup` .

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->