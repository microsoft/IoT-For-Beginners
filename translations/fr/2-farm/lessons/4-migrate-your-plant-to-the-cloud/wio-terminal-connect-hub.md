# Connecter votre appareil IoT au cloud - Wio Terminal

Dans cette partie de la leçon, vous allez connecter votre Wio Terminal à votre IoT Hub afin d’envoyer des données de télémétrie et de recevoir des commandes.

## Connecter votre appareil à IoT Hub

L’étape suivante consiste à connecter votre appareil à IoT Hub.

### Tâche - connexion à IoT Hub

1. Ouvrez le `soil-moisture-sensor` projet dans VS Code

1. Ouvrez le `platformio.ini` fichier. Supprimez la `knolleary/PubSubClient` dépendance à la bibliothèque. Elle servait à se connecter au broker MQTT public et n’est pas nécessaire pour se connecter à IoT Hub.

1. Ajoutez les dépendances de bibliothèque suivantes :

    ```ini
    seeed-studio/Seeed Arduino RTC @ 2.0.0
    arduino-libraries/AzureIoTHub @ 1.6.0
    azure/AzureIoTUtility @ 1.6.1
    azure/AzureIoTProtocol_MQTT @ 1.6.0
    azure/AzureIoTProtocol_HTTP @ 1.6.0
    azure/AzureIoTSocket_WiFi @ 1.0.2
    ```

    La `Seeed Arduino RTC` bibliothèque fournit le code permettant d’interagir avec une horloge temps réel sur le Wio Terminal, utilisée pour suivre l’heure. Les autres bibliothèques permettent à votre appareil IoT de se connecter à IoT Hub.

1. Ajoutez ce qui suit à la fin du `platformio.ini` fichier :

    ```ini
    build_flags =
        -DDONT_USE_UPLOADTOBLOB
    ```

    Cela définit un indicateur de compilation nécessaire lors de la compilation du code Arduino IoT Hub.

1. Ouvrez le `config.h` fichier d’en-tête. Supprimez tous les paramètres MQTT et ajoutez la constante suivante pour la chaîne de connexion de l’appareil :

    ```cpp
    // IoT Hub settings
    const char *CONNECTION_STRING = "<connection string>";
    ```

    Remplacez `<connection string>` par la chaîne de connexion de votre appareil que vous avez copiée précédemment.

1. La connexion à IoT Hub utilise un jeton basé sur l’heure. L’appareil IoT doit donc connaître l’heure actuelle. Contrairement aux systèmes d’exploitation comme Windows, macOS ou Linux, les microcontrôleurs ne synchronisent pas automatiquement l’heure actuelle sur Internet. Vous devrez donc ajouter du code pour obtenir l’heure actuelle depuis un [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) serveur. Une fois l’heure récupérée, elle peut être stockée dans une horloge temps réel du Wio Terminal, ce qui permet de demander l’heure correcte ultérieurement, à condition que l’appareil ne soit pas privé d’alimentation. Ajoutez un nouveau fichier nommé `ntp.h` avec le code suivant :

    ```cpp
    #pragma once
    
    #include "DateTime.h"
    #include <time.h>
    #include "samd/NTPClientAz.h"
    #include <sys/time.h>

    static void initTime()
    {
        WiFiUDP _udp;
        time_t epochTime = (time_t)-1;
        NTPClientAz ntpClient;

        ntpClient.begin();

        while (true)
        {
            epochTime = ntpClient.getEpochTime("0.pool.ntp.org");

            if (epochTime == (time_t)-1)
            {
                Serial.println("Fetching NTP epoch time failed! Waiting 2 seconds to retry.");
                delay(2000);
            }
            else
            {
                Serial.print("Fetched NTP epoch time is: ");

                char buff[32];
                sprintf(buff, "%.f", difftime(epochTime, (time_t)0));
                Serial.println(buff);
                break;
            }
        }

        ntpClient.end();

        struct timeval tv;
        tv.tv_sec = epochTime;
        tv.tv_usec = 0;

        settimeofday(&tv, NULL);
    }
    ```

    Les détails de ce code dépassent le cadre de cette leçon. Il définit une fonction appelée `initTime` qui obtient l’heure actuelle auprès d’un serveur NTP et l’utilise pour régler l’horloge du Wio Terminal.

1. Ouvrez le `main.cpp` fichier et supprimez tout le code MQTT, y compris le `PubSubClient.h` fichier d’en-tête, la déclaration de la variable `PubSubClient` et les `reconnectMQTTClient` et `createMQTTClient` méthodes, ainsi que tout appel à ces variables et méthodes. Ce fichier ne doit contenir que le code nécessaire pour se connecter au Wi-Fi, obtenir le taux d’humidité du sol et créer un document JSON contenant cette valeur.

1. Ajoutez les `#include` directives suivantes en haut du `main.cpp` fichier pour inclure les fichiers d’en-tête des bibliothèques IoT Hub et définir l’heure :

    ```cpp
    #include <AzureIoTHub.h>
    #include <AzureIoTProtocol_MQTT.h>
    #include <iothubtransportmqtt.h>
    #include "ntp.h"
    ```

1. Ajoutez l’appel suivant à la fin de la fonction `setup` pour régler l’heure actuelle :

    ```cpp
    initTime();
    ```

1. Ajoutez la déclaration de variable suivante en haut du fichier, juste après les directives include :

    ```cpp
    IOTHUB_DEVICE_CLIENT_LL_HANDLE _device_ll_handle;
    ```

    Cela déclare un `IOTHUB_DEVICE_CLIENT_LL_HANDLE`, un handle vers une connexion à IoT Hub.

1. Ajoutez le code suivant en dessous :

    ```cpp
    static void connectionStatusCallback(IOTHUB_CLIENT_CONNECTION_STATUS result, IOTHUB_CLIENT_CONNECTION_STATUS_REASON reason, void *user_context)
    {
        if (result == IOTHUB_CLIENT_CONNECTION_AUTHENTICATED)
        {
            Serial.println("The device client is connected to iothub");
        }
        else
        {
            Serial.println("The device client has been disconnected");
        }
    }
    ```

    Cela déclare une fonction de rappel qui sera appelée lorsque l’état de la connexion à IoT Hub change, par exemple lors de la connexion ou de la déconnexion. L’état est envoyé au port série.

1. Ajoutez en dessous une fonction pour se connecter à IoT Hub :

    ```cpp
    void connectIoTHub()
    {
        IoTHub_Init();
    
        _device_ll_handle = IoTHubDeviceClient_LL_CreateFromConnectionString(CONNECTION_STRING, MQTT_Protocol);
        
        if (_device_ll_handle == NULL)
        {
            Serial.println("Failure creating Iothub device. Hint: Check your connection string.");
            return;
        }
    
        IoTHubDeviceClient_LL_SetConnectionStatusCallback(_device_ll_handle, connectionStatusCallback, NULL);
    }
    ```

    Ce code initialise la bibliothèque IoT Hub, puis crée une connexion à l’aide de la chaîne de connexion du fichier d’en-tête `config.h` . Cette connexion repose sur MQTT. Si la connexion échoue, l’erreur est envoyée au port série ; si vous la voyez dans la sortie, vérifiez la chaîne de connexion. Enfin, la fonction de rappel de l’état de la connexion est configurée.

1. Appelez cette fonction dans la `setup` fonction, après l’appel à `initTime`:

    ```cpp
    connectIoTHub();
    ```

1. Comme avec le client MQTT, ce code s’exécute sur un seul thread et a donc besoin de temps pour traiter les messages envoyés par le hub et ceux qui lui sont envoyés. Ajoutez ce qui suit au début de la `loop` fonction pour cela :

    ```cpp
    IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
    ```

1. Compilez et téléversez ce code. Vous verrez la connexion dans le moniteur série :

    ```output
    Connecting to WiFi..
    Connected!
    Fetched NTP epoch time is: 1619983687
    Sending telemetry {"soil_moisture":391}
    The device client is connected to iothub
    ```

    Dans la sortie, vous pouvez voir l’heure récupérée par NTP, puis la connexion du client de l’appareil. La connexion peut prendre quelques secondes ; vous pourriez donc voir l’humidité du sol dans la sortie pendant que l’appareil se connecte.

    > 💁 You can convert the UNIX time for the NTP to a more readable version using a web site like [unixtimestamp.com](https://www.unixtimestamp.com)

## Envoyer des données de télémétrie

Maintenant que votre appareil est connecté, vous pouvez envoyer des données de télémétrie à IoT Hub au lieu de les envoyer au broker MQTT.

### Tâche - envoi de données de télémétrie

1. Ajoutez la fonction suivante au-dessus de la `setup` fonction :

    ```cpp
    void sendTelemetry(const char *telemetry)
    {
        IOTHUB_MESSAGE_HANDLE message_handle = IoTHubMessage_CreateFromString(telemetry);
        IoTHubDeviceClient_LL_SendEventAsync(_device_ll_handle, message_handle, NULL, NULL);
        IoTHubMessage_Destroy(message_handle);
    }
    ```

    Ce code crée un message IoT Hub à partir d’une chaîne passée en paramètre, l’envoie au hub, puis libère l’objet message.

1. Appelez ce code dans la `loop` fonction, juste après la ligne qui envoie les données de télémétrie au port série :

    ```cpp
    sendTelemetry(telemetry.c_str());
    ```

## Gérer les commandes

Votre appareil doit gérer une commande provenant du code serveur pour contrôler le relais. Cette commande est envoyée sous forme de requête de méthode directe.

## Tâche - gérer une requête de méthode directe

1. Ajoutez le code suivant avant la `connectIoTHub` fonction :

    ```cpp
    int directMethodCallback(const char *method_name, const unsigned char *payload, size_t size, unsigned char **response, size_t *response_size, void *userContextCallback)
    {
        Serial.printf("Direct method received %s\r\n", method_name);
    
        if (strcmp(method_name, "relay_on") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, HIGH);
        }
        else if (strcmp(method_name, "relay_off") == 0)
        {
            digitalWrite(PIN_WIRE_SCL, LOW);
        }
    }
    ```

    Ce code définit une méthode de rappel que la bibliothèque IoT Hub peut appeler lorsqu’elle reçoit une requête de méthode directe. La méthode demandée est indiquée dans le `method_name` paramètre. Cette fonction affiche le nom de la méthode appelée sur le port série, puis active ou désactive le relais selon le nom de la méthode.

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `payload` parameter.

1. Ajoutez le code suivant à la fin de la `directMethodCallback` fonction :

    ```cpp
    char resultBuff[16];
    sprintf(resultBuff, "{\"Result\":\"\"}");
    *response_size = strlen(resultBuff);
    *response = (unsigned char *)malloc(*response_size);
    memcpy(*response, resultBuff, *response_size);

    return IOTHUB_CLIENT_OK;
    ```

    Les requêtes de méthode directe nécessitent une réponse, composée de deux parties : une réponse sous forme de texte et un code de retour. Ce code crée un résultat sous la forme du document JSON suivant :

    ```JSON
    {
        "Result": ""
    }
    ```

    Ce résultat est ensuite copié dans le `response` paramètre, et la taille de cette réponse est définie dans le `response_size` paramètre. Ce code renvoie ensuite `IOTHUB_CLIENT_OK` pour indiquer que la méthode a été correctement traitée.

1. Reliez la fonction de rappel en ajoutant ce qui suit à la fin de la `connectIoTHub` fonction :

    ```cpp
    IoTHubClient_LL_SetDeviceMethodCallback(_device_ll_handle, directMethodCallback, NULL);
    ```

1. La `loop` fonction appellera la `IoTHubDeviceClient_LL_DoWork` fonction pour traiter les événements envoyés par IoT Hub. Elle n’est appelée que toutes les 10 secondes en raison de la `delay`, ce qui signifie que les méthodes directes ne sont traitées que toutes les 10 secondes. Pour améliorer l’efficacité, le délai de 10 secondes peut être divisé en plusieurs délais plus courts, en appelant `IoTHubDeviceClient_LL_DoWork` à chaque fois. Pour cela, ajoutez le code suivant au-dessus de la `loop` fonction :

    ```cpp
    void work_delay(int delay_time)
    {
        int current = 0;
        do
        {
            IoTHubDeviceClient_LL_DoWork(_device_ll_handle);
            delay(100);
            current += 100;
        } while (current < delay_time);
    }
    ```

    Ce code boucle de façon répétée, en appelant `IoTHubDeviceClient_LL_DoWork` et en attendant 100 ms à chaque fois. Il répète l’opération autant de fois que nécessaire pour atteindre la durée indiquée dans le  `delay_time` paramètre. Ainsi, l’appareil attend au maximum 100 ms pour traiter les requêtes de méthode directe.

1. Dans la `loop` fonction, supprimez l’appel à `IoTHubDeviceClient_LL_DoWork`et remplacez l’appel à `delay(10000)` par le code suivant pour appeler cette nouvelle fonction :

    ```cpp
    work_delay(10000);
    ```

> 💁 Vous trouverez ce code dans le répertoire [code/wio-terminal](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/wio-terminal) (dossier).

😀 Le programme de votre capteur d’humidité du sol est connecté à votre IoT Hub!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Avertissement** :
Ce document a été traduit à l'aide du service de traduction automatique [Co-op Translator](https://github.com/Azure/co-op-translator). Bien que nous nous efforçions d'assurer l'exactitude, veuillez noter que les traductions automatisées peuvent contenir des erreurs ou des inexactitudes. Le document original dans sa langue native doit être considéré comme la source faisant autorité. Pour les informations critiques, il est recommandé de recourir à une traduction professionnelle réalisée par un humain. Nous ne saurions être tenus responsables des malentendus ou erreurs d'interprétation découlant de l'utilisation de cette traduction.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->