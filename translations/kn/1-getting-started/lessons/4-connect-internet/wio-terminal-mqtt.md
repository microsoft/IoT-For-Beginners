# ನಿಮ್ಮ ನೈಟ್‌ಲೈಟ್ ಅನ್ನು ಇಂಟರ್ನೆಟ್ ಮೂಲಕ ನಿಯಂತ್ರಿಸಿ - Wio Terminal

IoT ಸಾಧನವನ್ನು ಇದರೊಂದಿಗೆ ಸಂವಹನ ನಡೆಸುವಂತೆ ಕೋಡ್ ಮಾಡಬೇಕು *test.mosquitto.org* ಬೆಳಕಿನ ಸೆನ್ಸರ್‌ನ ಓದುವಿಕೆಯೊಂದಿಗೆ ಟೆಲಿಮೆಟ್ರಿ ಮೌಲ್ಯಗಳನ್ನು ಕಳುಹಿಸಲು ಮತ್ತು LED ಅನ್ನು ನಿಯಂತ್ರಿಸುವ ಆಜ್ಞೆಗಳನ್ನು ಸ್ವೀಕರಿಸಲು MQTT ಬಳಸಿ.

ಈ ಪಾಠದ ಭಾಗದಲ್ಲಿ, ನಿಮ್ಮ Wio Terminal ಅನ್ನು MQTT ಬ್ರೋಕರ್‌ಗೆ ಸಂಪರ್ಕಿಸುತ್ತೀರಿ.

## WiFi ಮತ್ತು MQTT Arduino ಲೈಬ್ರರಿಗಳನ್ನು ಸ್ಥಾಪಿಸಿ

MQTT ಬ್ರೋಕರ್‌ನೊಂದಿಗೆ ಸಂವಹನ ನಡೆಸಲು, Wio Terminal ನಲ್ಲಿರುವ WiFi ಚಿಪ್ ಬಳಸಲು ಮತ್ತು MQTT ಮೂಲಕ ಸಂವಹನ ನಡೆಸಲು ಕೆಲವು Arduino ಲೈಬ್ರರಿಗಳನ್ನು ಸ್ಥಾಪಿಸಬೇಕು. Arduino ಸಾಧನಗಳಿಗಾಗಿ ಅಭಿವೃದ್ಧಿಪಡಿಸುವಾಗ, ಮುಕ್ತ-ಮೂಲ ಕೋಡ್ ಹೊಂದಿರುವ ಮತ್ತು ವ್ಯಾಪಕ ಸಾಮರ್ಥ್ಯಗಳನ್ನು ಒದಗಿಸುವ ಅನೇಕ ಲೈಬ್ರರಿಗಳನ್ನು ಬಳಸಬಹುದು. WiFi ಮೂಲಕ ಸಂವಹನ ನಡೆಸಲು Wio Terminal ಗಾಗಿ Seeed ಲೈಬ್ರರಿಗಳನ್ನು ಪ್ರಕಟಿಸುತ್ತದೆ. MQTT ಬ್ರೋಕರ್‌ಗಳೊಂದಿಗೆ ಸಂವಹನ ನಡೆಸಲು ಇತರ ಡೆವಲಪರ್‌ಗಳು ಲೈಬ್ರರಿಗಳನ್ನು ಪ್ರಕಟಿಸಿದ್ದಾರೆ; ನಿಮ್ಮ ಸಾಧನದೊಂದಿಗೆ ಇವುಗಳನ್ನು ಬಳಸುತ್ತೀರಿ.

ಈ ಲೈಬ್ರರಿಗಳನ್ನು ಮೂಲ ಕೋಡ್ ರೂಪದಲ್ಲಿ ಒದಗಿಸಲಾಗಿದೆ. ಅವುಗಳನ್ನು PlatformIO ಗೆ ಸ್ವಯಂಚಾಲಿತವಾಗಿ ಆಮದು ಮಾಡಿಕೊಂಡು ನಿಮ್ಮ ಸಾಧನಕ್ಕಾಗಿ ಕಂಪೈಲ್ ಮಾಡಬಹುದು. ಈ ರೀತಿಯಾಗಿ, Arduino ಫ್ರೇಮ್‌ವರ್ಕ್ ಅನ್ನು ಬೆಂಬಲಿಸುವ ಯಾವುದೇ ಸಾಧನದಲ್ಲಿ Arduino ಲೈಬ್ರರಿಗಳು ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತವೆ; ಆ ಲೈಬ್ರರಿಗೆ ಅಗತ್ಯವಾದ ನಿರ್ದಿಷ್ಟ ಹಾರ್ಡ್‌ವೇರ್ ಸಾಧನದಲ್ಲಿರಬೇಕು. Seeed WiFi ಲೈಬ್ರರಿಗಳಂತಹ ಕೆಲವು ಲೈಬ್ರರಿಗಳು ನಿರ್ದಿಷ್ಟ ಹಾರ್ಡ್‌ವೇರ್‌ಗೆ ಮಾತ್ರ ಹೊಂದಿಕೆಯಾಗುತ್ತವೆ.

ಲೈಬ್ರರಿಗಳನ್ನು ಜಾಗತಿಕವಾಗಿ ಸ್ಥಾಪಿಸಿ, ಅಗತ್ಯವಿದ್ದಾಗ ಕಂಪೈಲ್ ಮಾಡಬಹುದು ಅಥವಾ ನಿರ್ದಿಷ್ಟ ಪ್ರಾಜೆಕ್ಟ್‌ಗೆ ಸ್ಥಾಪಿಸಬಹುದು. ಈ ಕಾರ್ಯಕ್ಕಾಗಿ, ಲೈಬ್ರರಿಗಳನ್ನು ಪ್ರಾಜೆಕ್ಟ್‌ಗೆ ಸ್ಥಾಪಿಸಲಾಗುತ್ತದೆ.

✅ ಲೈಬ್ರರಿ ನಿರ್ವಹಣೆ ಹಾಗೂ ಲೈಬ್ರರಿಗಳನ್ನು ಹುಡುಕಿ ಸ್ಥಾಪಿಸುವ ವಿಧಾನ ಕುರಿತು ಇನ್ನಷ್ಟು ತಿಳಿಯಲು [PlatformIO ಲೈಬ್ರರಿ ದಸ್ತಾವೇಜನ್ನು](https://docs.platformio.org/en/latest/librarymanager/index.html).

### ಕಾರ್ಯ - WiFi ಮತ್ತು MQTT Arduino ಲೈಬ್ರರಿಗಳನ್ನು ಸ್ಥಾಪಿಸಿ

Arduino ಲೈಬ್ರರಿಗಳನ್ನು ಸ್ಥಾಪಿಸಿ.

1. VS Code ನಲ್ಲಿ nightlight ಪ್ರಾಜೆಕ್ಟ್ ತೆರೆಯಿರಿ.

1. ಇದರ ಕೊನೆಯಲ್ಲಿ ಈ ಕೆಳಗಿನುದನ್ನು ಸೇರಿಸಿ `platformio.ini` ಫೈಲ್‌ಗೆ:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    ಇದು Seeed WiFi ಲೈಬ್ರರಿಗಳನ್ನು ಆಮದು ಮಾಡಿಕೊಳ್ಳುತ್ತದೆ. ಇದರ `@ <number>` ಸಿಂಟ್ಯಾಕ್ಸ್ ಲೈಬ್ರರಿಯ ನಿರ್ದಿಷ್ಟ ಆವೃತ್ತಿ ಸಂಖ್ಯೆಯನ್ನು ಸೂಚಿಸುತ್ತದೆ.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. ಈ ಕೆಳಗಿನುದನ್ನು ಸೇರಿಸಿ `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    ಇದು ಆಮದು ಮಾಡಿಕೊಳ್ಳುವುದು [PubSubClient](https://github.com/knolleary/pubsubclient), Arduino MQTT ಕ್ಲೈಂಟ್

## WiFi ಗೆ ಸಂಪರ್ಕಿಸಿ

ಈಗ Wio Terminal ಅನ್ನು WiFi ಗೆ ಸಂಪರ್ಕಿಸಬಹುದು.

### ಕಾರ್ಯ - WiFi ಗೆ ಸಂಪರ್ಕಿಸಿ

Wio Terminal ಅನ್ನು WiFi ಗೆ ಸಂಪರ್ಕಿಸಿ.

1. ಇದರಲ್ಲಿ ಹೊಸ ಫೈಲ್ ರಚಿಸಿ `src` ಫೋಲ್ಡರ್‌ನಲ್ಲಿ ಇದಕ್ಕೆ ಈ ಹೆಸರಿಡಿ `config.h`. ಇದನ್ನು ಆಯ್ಕೆ ಮಾಡುವ ಮೂಲಕ ಮಾಡಬಹುದು `src` ಫೋಲ್ಡರ್, ಅಥವಾ ಅದರಲ್ಲಿರುವ `main.cpp` ಫೈಲ್ ಅನ್ನು ಆಯ್ಕೆ ಮಾಡಿ, ನಂತರ ಎಕ್ಸ್‌ಪ್ಲೋರರ್‌ನಲ್ಲಿರುವ **ಹೊಸ ಫೈಲ್** ಬಟನ್ ಒತ್ತಿ. ನಿಮ್ಮ ಕರ್ಸರ್ ಎಕ್ಸ್‌ಪ್ಲೋರರ್ ಮೇಲೆ ಇದ್ದಾಗ ಮಾತ್ರ ಈ ಬಟನ್ ಕಾಣಿಸುತ್ತದೆ.

    ![ಹೊಸ ಫೈಲ್ ಬಟನ್](../../../../../translated_images/kn/vscode-new-file-button.182702340fe6723c.webp)

1. ನಿಮ್ಮ WiFi ರುಜುವಾತುಗಳಿಗಾಗಿ ಸ್ಥಿರಾಂಕಗಳನ್ನು ವ್ಯಾಖ್ಯಾನಿಸಲು ಈ ಫೈಲ್‌ಗೆ ಈ ಕೆಳಗಿನ ಕೋಡ್ ಸೇರಿಸಿ:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    ಇದನ್ನು ಬದಲಾಯಿಸಿ `<SSID>` ನಿಮ್ಮ WiFi ಯ SSID ಯಿಂದ. ಇದನ್ನು ಬದಲಾಯಿಸಿ `<PASSWORD>` ನಿಮ್ಮ WiFi ಪಾಸ್‌ವರ್ಡ್‌ನಿಂದ.

1. ತೆರೆಯಿರಿ `main.cpp` ಫೈಲ್

1. ಈ ಕೆಳಗಿನ `#include` ಡೈರೆಕ್ಟಿವ್‌ಗಳನ್ನು ಫೈಲ್‌ನ ಮೇಲ್ಭಾಗಕ್ಕೆ ಸೇರಿಸಿ:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    ಇದು ನೀವು ಹಿಂದೆ ಸೇರಿಸಿದ ಲೈಬ್ರರಿಗಳ ಹೆಡರ್ ಫೈಲ್‌ಗಳು ಹಾಗೂ ಕಾನ್ಫಿಗ್ ಹೆಡರ್ ಫೈಲ್ ಅನ್ನು ಒಳಗೊಂಡಿದೆ. ಲೈಬ್ರರಿಗಳ ಕೋಡ್ ಅನ್ನು ಸೇರಿಸುವಂತೆ PlatformIO ಗೆ ತಿಳಿಸಲು ಈ ಹೆಡರ್ ಫೈಲ್‌ಗಳು ಅಗತ್ಯ. ಈ ಹೆಡರ್ ಫೈಲ್‌ಗಳನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಸೇರಿಸದಿದ್ದರೆ, ಕೆಲವು ಕೋಡ್ ಕಂಪೈಲ್ ಆಗುವುದಿಲ್ಲ ಮತ್ತು ಕಂಪೈಲರ್ ದೋಷಗಳು ಕಾಣಿಸುತ್ತವೆ.

1. ಈ ಕೆಳಗಿನ ಕೋಡ್ ಅನ್ನು ಇದರ ಮೇಲ್ಭಾಗದಲ್ಲಿ ಸೇರಿಸಿ `setup` ಫಂಕ್ಷನ್:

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

    ಸಾಧನವು WiFi ಗೆ ಸಂಪರ್ಕಗೊಳ್ಳುವವರೆಗೆ ಈ ಕೋಡ್ ಲೂಪ್ ಆಗುತ್ತದೆ ಮತ್ತು ಕಾನ್ಫಿಗ್ ಹೆಡರ್ ಫೈಲ್‌ನ SSID ಹಾಗೂ ಪಾಸ್‌ವರ್ಡ್ ಬಳಸಿ ಸಂಪರ್ಕಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತದೆ.

1. ಈ ಫಂಕ್ಷನ್‌ಗೆ ಕರೆ ಸೇರಿಸಿ `setup` ಫಂಕ್ಷನ್‌ನ ಕೊನೆಯಲ್ಲಿ, ಪಿನ್‌ಗಳನ್ನು ಕಾನ್ಫಿಗರ್ ಮಾಡಿದ ನಂತರ.

    ```cpp
    connectWiFi();
    ```

1. WiFi ಸಂಪರ್ಕ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತಿದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಲು ಈ ಕೋಡ್ ಅನ್ನು ನಿಮ್ಮ ಸಾಧನಕ್ಕೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ. ಸೀರಿಯಲ್ ಮಾನಿಟರ್‌ನಲ್ಲಿ ಇದು ಕಾಣಿಸಬೇಕು.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## MQTT ಗೆ ಸಂಪರ್ಕಿಸಿ

Wio Terminal WiFi ಗೆ ಸಂಪರ್ಕಗೊಂಡ ನಂತರ, ಅದು MQTT ಬ್ರೋಕರ್‌ಗೆ ಸಂಪರ್ಕಗೊಳ್ಳಬಹುದು.

### ಕಾರ್ಯ - MQTT ಗೆ ಸಂಪರ್ಕಿಸಿ

MQTT ಬ್ರೋಕರ್‌ಗೆ ಸಂಪರ್ಕಿಸಿ.

1. ಈ ಕೆಳಗಿನ ಕೋಡ್ ಅನ್ನು ಇದರ ಕೊನೆಯಲ್ಲಿ ಸೇರಿಸಿ `config.h` MQTT ಬ್ರೋಕರ್‌ನ ಸಂಪರ್ಕ ವಿವರಗಳನ್ನು ವ್ಯಾಖ್ಯಾನಿಸಲು ಫೈಲ್:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    ಇದನ್ನು ಬದಲಾಯಿಸಿ `<ID>` ಈ ಸಾಧನದ ಕ್ಲೈಂಟ್ ಹೆಸರಾಗಿ ಮತ್ತು ಈ ಸಾಧನ ಪ್ರಕಟಿಸುವ ಹಾಗೂ ಚಂದಾದಾರರಾಗುವ ವಿಷಯಗಳಿಗಾಗಿ ಬಳಸುವ ವಿಶಿಷ್ಟ ID ಯಿಂದ. ಈ *test.mosquitto.org* ಬ್ರೋಕರ್ ಸಾರ್ವಜನಿಕವಾಗಿದ್ದು, ಈ ಕಾರ್ಯದಲ್ಲಿ ತೊಡಗಿರುವ ಇತರ ವಿದ್ಯಾರ್ಥಿಗಳೂ ಸೇರಿದಂತೆ ಅನೇಕರು ಇದನ್ನು ಬಳಸುತ್ತಾರೆ. ವಿಶಿಷ್ಟ MQTT ಕ್ಲೈಂಟ್ ಹೆಸರು ಮತ್ತು ವಿಷಯದ ಹೆಸರುಗಳನ್ನು ಬಳಸುವುದರಿಂದ ನಿಮ್ಮ ಕೋಡ್ ಬೇರೆಯವರ ಕೋಡ್‌ನೊಂದಿಗೆ ಸಂಘರ್ಷಿಸುವುದಿಲ್ಲ. ಈ ಕಾರ್ಯದ ನಂತರ ಸರ್ವರ್ ಕೋಡ್ ರಚಿಸುವಾಗಲೂ ನಿಮಗೆ ಈ ID ಅಗತ್ಯವಿರುತ್ತದೆ.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. ತೆರೆಯಿರಿ `main.cpp` ಫೈಲ್, ಮತ್ತು ಈ ಕೆಳಗಿನ ಕೋಡ್ ಅನ್ನು ಇದರ ಕೆಳಗೆ ಸೇರಿಸಿ `connectWiFi` ಫಂಕ್ಷನ್‌ನ ಮತ್ತು ಇದರ ಮೇಲ್ಭಾಗದಲ್ಲಿ `setup` ಫಂಕ್ಷನ್:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    ಈ ಕೋಡ್ Wio Terminal WiFi ಲೈಬ್ರರಿಗಳನ್ನು ಬಳಸಿಕೊಂಡು WiFi ಕ್ಲೈಂಟ್ ರಚಿಸುತ್ತದೆ ಮತ್ತು ಅದನ್ನು ಬಳಸಿ MQTT ಕ್ಲೈಂಟ್ ಸೃಷ್ಟಿಸುತ್ತದೆ.

1. ಈ ಕೋಡ್‌ನ ಕೆಳಗೆ, ಈ ಕೆಳಗಿನುದನ್ನು ಸೇರಿಸಿ:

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

    ಈ ಫಂಕ್ಷನ್ MQTT ಬ್ರೋಕರ್‌ನ ಸಂಪರ್ಕವನ್ನು ಪರೀಕ್ಷಿಸಿ, ಸಂಪರ್ಕವಿಲ್ಲದಿದ್ದರೆ ಮರುಸಂಪರ್ಕಿಸುತ್ತದೆ. ಸಂಪರ್ಕವಿಲ್ಲದಿರುವವರೆಗೂ ಇದು ನಿರಂತರವಾಗಿ ಲೂಪ್ ಆಗುತ್ತದೆ ಮತ್ತು ಕಾನ್ಫಿಗ್ ಹೆಡರ್ ಫೈಲ್‌ನಲ್ಲಿ ವ್ಯಾಖ್ಯಾನಿಸಿರುವ ವಿಶಿಷ್ಟ ಕ್ಲೈಂಟ್ ಹೆಸರನ್ನು ಬಳಸಿ ಸಂಪರ್ಕಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತದೆ.

    If the connection fails, it retries after 5 seconds.

1. ಈ ಕೆಳಗಿನ ಕೋಡ್ ಅನ್ನು ಇದರ ಕೆಳಗೆ ಸೇರಿಸಿ `reconnectMQTTClient` ಫಂಕ್ಷನ್:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    ಈ ಕೋಡ್ ಕ್ಲೈಂಟ್‌ಗಾಗಿ MQTT ಬ್ರೋಕರ್ ಅನ್ನು ಹೊಂದಿಸುತ್ತದೆ ಮತ್ತು ಸಂದೇಶ ಬಂದಾಗ ಕರೆಯಲಾಗುವ callback ಅನ್ನು ಸಹ ಸಿದ್ಧಪಡಿಸುತ್ತದೆ. ನಂತರ ಅದು ಬ್ರೋಕರ್‌ಗೆ ಸಂಪರ್ಕಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತದೆ.

1. ಕರೆ ಮಾಡಿ `createMQTTClient` ಫಂಕ್ಷನ್ ಅನ್ನು `setup` WiFi ಸಂಪರ್ಕಗೊಂಡ ನಂತರದ ಫಂಕ್ಷನ್‌ನಲ್ಲಿ.

1. ಪೂರ್ತಿ ಬದಲಾಯಿಸಿ `loop` ಫಂಕ್ಷನ್ ಅನ್ನು ಈ ಕೆಳಗಿನ ಕೋಡ್‌ನಿಂದ:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    ಈ ಕೋಡ್ ಮೊದಲು MQTT ಬ್ರೋಕರ್‌ಗೆ ಮರುಸಂಪರ್ಕಿಸುತ್ತದೆ. ಈ ಸಂಪರ್ಕಗಳು ಸುಲಭವಾಗಿ ಕಡಿತಗೊಳ್ಳಬಹುದು, ಆದ್ದರಿಂದ ನಿಯಮಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ ಅಗತ್ಯವಿದ್ದರೆ ಮರುಸಂಪರ್ಕಿಸುವುದು ಉತ್ತಮ. ನಂತರ, ಚಂದಾದಾರರಾಗಿರುವ ವಿಷಯಕ್ಕೆ ಬರುತ್ತಿರುವ ಸಂದೇಶಗಳನ್ನು ನಿರ್ವಹಿಸಲು MQTT ಕ್ಲೈಂಟ್‌ನ `loop` ವಿಧಾನವನ್ನು ಕರೆಯುತ್ತದೆ. ಈ ಆ್ಯಪ್ ಒಂದೇ ಥ್ರೆಡ್‌ನಲ್ಲಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ, ಆದ್ದರಿಂದ ಹಿನ್ನೆಲೆ ಥ್ರೆಡ್‌ನಲ್ಲಿ ಸಂದೇಶಗಳನ್ನು ಸ್ವೀಕರಿಸಲಾಗುವುದಿಲ್ಲ. ಹೀಗಾಗಿ, ನೆಟ್‌ವರ್ಕ್ ಸಂಪರ್ಕದಲ್ಲಿ ಕಾಯುತ್ತಿರುವ ಸಂದೇಶಗಳನ್ನು ನಿರ್ವಹಿಸಲು ಮುಖ್ಯ ಥ್ರೆಡ್‌ನಲ್ಲಿ ಸಮಯ ಮೀಸಲಿಡಬೇಕು.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. ಕೋಡ್ ಅನ್ನು ನಿಮ್ಮ Wio Terminal ಗೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಮತ್ತು ಸಾಧನವು WiFi ಹಾಗೂ MQTT ಗೆ ಸಂಪರ್ಕಗೊಳ್ಳುವುದನ್ನು ನೋಡಲು Serial Monitor ಬಳಸಿ.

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

> 💁 ಈ ಕೋಡ್ ಅನ್ನು ಇಲ್ಲಿ ಕಾಣಬಹುದು [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) ಫೋಲ್ಡರ್‌ನಲ್ಲಿ.

😀 ನಿಮ್ಮ ಸಾಧನವನ್ನು MQTT ಬ್ರೋಕರ್‌ಗೆ ಯಶಸ್ವಿಯಾಗಿ ಸಂಪರ್ಕಿಸಿದ್ದೀರಿ.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ಅಸ್ವೀಕಾರ**:
ಈ ದಸ್ತಾವೇಜು AI ಅನುವಾದ ಸೇವೆ [Co-op Translator](https://github.com/Azure/co-op-translator) ಬಳಸಿ ಅನುವಾದಿಸಲಾಗಿದೆ. ನಾವು ನಿಖರತೆಯನ್ನು ಸಾಧಿಸಲು ಪ್ರಯತ್ನಿಸುತ್ತಿದ್ದರೂ, ದಯವಿಟ್ಟು ಗಮನಿಸಿ, ಸ್ವಯಂಚಾಲಿತ ಅನುವಾದಗಳಲ್ಲಿ ದೋಷಗಳು ಅಥವಾ ಅಸಡ್ಡೆಗಳು ಇರಬಹುದು. ಮೂಲ ಭಾಷೆಯಲ್ಲಿರುವ ಮೂಲ ದಸ್ತಾವೇಜು ಪ್ರಾಮಾಣಿಕ ಮೂಲವೆಂದು ಪರಿಗಣಿಸಬೇಕು. ಪ್ರಮುಖ ಮಾಹಿತಿಗಾಗಿ, ವೃತ್ತಿಪರ ಮಾನವ ಅನುವಾದವನ್ನು ಶಿಫಾರಸು ಮಾಡಲಾಗುತ್ತದೆ. ಈ ಅನುವಾದವನ್ನು ಬಳಸುವ ಮೂಲಕ ಉಂಟಾಗುವ ಯಾವುದೇ ತಪ್ಪು ಅರ್ಥಗಳ ಅಥವಾ ತಪ್ಪು ವ್ಯಾಖ್ಯಾನಗಳ ಬಗ್ಗೆ ನಾವು ಹೊಣೆಗಾರರಲ್ಲ.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->