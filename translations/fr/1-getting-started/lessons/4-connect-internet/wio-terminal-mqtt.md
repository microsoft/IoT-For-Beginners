# Contrôlez votre veilleuse sur Internet - Wio Terminal

L'appareil IoT doit être programmé pour communiquer avec *test.mosquitto.org* via MQTT afin d'envoyer des valeurs de télémétrie contenant les relevés du capteur de lumière et de recevoir des commandes pour contrôler la LED.

Dans cette partie de la leçon, vous allez connecter votre Wio Terminal à un broker MQTT.

## Installer les bibliothèques Arduino Wi-Fi et MQTT

Pour communiquer avec le broker MQTT, vous devez installer des bibliothèques Arduino afin d'utiliser la puce Wi-Fi du Wio Terminal et de communiquer avec MQTT. Lors du développement pour des appareils Arduino, vous pouvez utiliser un large éventail de bibliothèques contenant du code open source et offrant de nombreuses fonctionnalités. Seeed publie des bibliothèques pour le Wio Terminal qui lui permettent de communiquer par Wi-Fi. D'autres développeurs ont publié des bibliothèques permettant de communiquer avec des brokers MQTT, et vous allez les utiliser avec votre appareil.

Ces bibliothèques sont fournies sous forme de code source qui peut être automatiquement importé dans PlatformIO et compilé pour votre appareil. Ainsi, les bibliothèques Arduino fonctionnent sur tout appareil prenant en charge le framework Arduino, à condition que l'appareil dispose du matériel spécifique requis par la bibliothèque. Certaines bibliothèques, comme celles de Seeed pour le Wi-Fi, sont spécifiques à certains matériels.

Les bibliothèques peuvent être installées globalement et compilées au besoin, ou dans un projet spécifique. Pour cet exercice, les bibliothèques seront installées dans le projet.

✅ Vous pouvez en apprendre davantage sur la gestion des bibliothèques, ainsi que sur la façon de trouver et d'installer des bibliothèques dans la [documentation des bibliothèques PlatformIO](https://docs.platformio.org/en/latest/librarymanager/index.html).

### Tâche - installer les bibliothèques Arduino Wi-Fi et MQTT

Installez les bibliothèques Arduino.

1. Ouvrez le projet de veilleuse dans VS Code.

1. Ajoutez ce qui suit à la fin du `platformio.ini` fichier :

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    Cela importe les bibliothèques Wi-Fi de Seeed. La `@ <number>` syntaxe fait référence à un numéro de version spécifique de la bibliothèque.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. Ajoutez ce qui suit au `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    Cela importe [PubSubClient](https://github.com/knolleary/pubsubclient), un client MQTT Arduino

## Connexion au Wi-Fi

Le Wio Terminal peut maintenant être connecté au Wi-Fi.

### Tâche - se connecter au Wi-Fi

Connectez le Wio Terminal au Wi-Fi.

1. Créez un nouveau fichier dans le `src` dossier appelé `config.h`. Vous pouvez le faire en sélectionnant le `src` dossier ou le `main.cpp` fichier qu'il contient, puis en sélectionnant le bouton **Nouveau fichier** dans l'explorateur. Ce bouton apparaît uniquement lorsque le curseur se trouve sur l'explorateur.

    ![Le bouton Nouveau fichier](../../../../../translated_images/fr/vscode-new-file-button.182702340fe6723c.webp)

1. Ajoutez le code suivant à ce fichier pour définir les constantes de vos identifiants Wi-Fi :

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    Remplacez `<SSID>` par le SSID de votre réseau Wi-Fi. Remplacez `<PASSWORD>` par le mot de passe de votre réseau Wi-Fi.

1. Ouvrez le `main.cpp` fichier

1. Ajoutez les `#include` directives suivantes au début du fichier :

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    Cela inclut les fichiers d'en-tête des bibliothèques ajoutées précédemment, ainsi que le fichier d'en-tête de configuration. Ces fichiers d'en-tête sont nécessaires pour indiquer à PlatformIO d'inclure le code des bibliothèques. Si vous n'incluez pas explicitement ces fichiers d'en-tête, une partie du code ne sera pas compilée et vous obtiendrez des erreurs de compilation.

1. Ajoutez le code suivant au-dessus de la `setup` fonction :

    ```cpp
    void connectWiFi()
    {
        while (WiFi.status() != WL_CONNECTED)
        {
            Serial.println("Connecting to WiFi..");
            WiFi.begin(SSID, PASSWORD);
            delay(500);
        }
    
        Serial.println("Connected!");
    }
    ```

    Ce code boucle tant que l'appareil n'est pas connecté au Wi-Fi et tente de se connecter à l'aide du SSID et du mot de passe du fichier d'en-tête de configuration.

1. Ajoutez un appel à cette fonction à la fin de la `setup` fonction, après la configuration des broches.

    ```cpp
    connectWiFi();
    ```

1. Téléversez ce code sur votre appareil pour vérifier que la connexion Wi-Fi fonctionne. Vous devriez voir ceci dans le moniteur série.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## Se connecter à MQTT

Une fois le Wio Terminal connecté au Wi-Fi, il peut se connecter au broker MQTT.

### Tâche - se connecter à MQTT

Connectez-vous au broker MQTT.

1. Ajoutez le code suivant à la fin du `config.h` fichier pour définir les détails de connexion au broker MQTT :

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    Remplacez `<ID>` par un identifiant unique qui servira de nom au client de cet appareil, puis de nom aux sujets auxquels cet appareil publie des messages et auxquels il s'abonne. Le broker *test.mosquitto.org* est public et utilisé par de nombreuses personnes, notamment par d'autres élèves qui réalisent cet exercice. L'utilisation de noms uniques pour le client MQTT et les sujets garantit que votre code n'entrera pas en conflit avec celui des autres. Vous aurez également besoin de cet identifiant lorsque vous créerez le code du serveur plus loin dans cet exercice.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. Ouvrez le `main.cpp` fichier et ajoutez le code suivant sous la `connectWiFi` fonction et au-dessus de la `setup` fonction :

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    Ce code crée un client Wi-Fi à l'aide des bibliothèques Wi-Fi du Wio Terminal, puis l'utilise pour créer un client MQTT.

1. Sous ce code, ajoutez ce qui suit :

    ```cpp
    void reconnectMQTTClient()
    {
        while (!client.connected())
        {
            Serial.print("Attempting MQTT connection...");
    
            if (client.connect(CLIENT_NAME.c_str()))
            {
                Serial.println("connected");
            }
            else
            {
                Serial.print("Retying in 5 seconds - failed, rc=");
                Serial.println(client.state());
                
                delay(5000);
            }
        }
    }
    ```

    Cette fonction teste la connexion au broker MQTT et se reconnecte si elle est interrompue. Elle boucle tant que la connexion n'est pas établie et tente de se connecter à l'aide du nom de client unique défini dans le fichier d'en-tête de configuration.

    If the connection fails, it retries after 5 seconds.

1. Ajoutez le code suivant sous la `reconnectMQTTClient` fonction :

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    Ce code définit le broker MQTT pour le client et configure le rappel appelé lorsqu'un message est reçu. Il tente ensuite de se connecter au broker.

1. Appelez la `createMQTTClient` fonction dans la `setup` fonction après la connexion au Wi-Fi.

1. Remplacez entièrement la `loop` fonction par ce qui suit :

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    Ce code commence par se reconnecter au broker MQTT. Ces connexions peuvent facilement être interrompues ; il est donc conseillé de vérifier régulièrement la connexion et de se reconnecter si nécessaire. Il appelle ensuite la `loop` méthode du client MQTT pour traiter les messages reçus sur le sujet auquel il est abonné. Cette application est monothread : les messages ne peuvent donc pas être reçus sur un thread d'arrière-plan. Il faut par conséquent réserver du temps sur le thread principal pour traiter les messages en attente sur la connexion réseau.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. Téléversez le code sur votre Wio Terminal et utilisez le moniteur série pour voir l'appareil se connecter au Wi-Fi et à MQTT.

    ```output
    > Executing task: platformio device monitor <
    
    source /Users/jimbennett/GitHub/IoT-For-Beginners/1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal/nightlight/.venv/bin/activate
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1201  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    Attempting MQTT connection...connected
    ```

> 💁 Vous trouverez ce code dans le [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) dossier.

😀 Votre appareil est maintenant connecté à un broker MQTT.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->