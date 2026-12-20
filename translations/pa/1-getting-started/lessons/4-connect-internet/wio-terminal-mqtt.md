# ਇੰਟਰਨੈੱਟ ਰਾਹੀਂ ਆਪਣੀ ਨਾਈਟਲਾਈਟ ਨੂੰ ਕੰਟਰੋਲ ਕਰੋ - Wio Terminal

IoT ਡਿਵਾਈਸ ਨੂੰ ਸੰਚਾਰ ਕਰਨ ਲਈ ਕੋਡ ਕੀਤਾ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ *test.mosquitto.org* MQTT ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਲਾਈਟ ਸੈਂਸਰ ਦੀ ਰੀਡਿੰਗ ਵਾਲੇ ਟੈਲੀਮੈਟਰੀ ਮੁੱਲ ਭੇਜਣ ਅਤੇ LED ਨੂੰ ਕੰਟਰੋਲ ਕਰਨ ਲਈ ਕਮਾਂਡਾਂ ਪ੍ਰਾਪਤ ਕਰਨ ਵਾਸਤੇ।

ਇਸ ਪਾਠ ਦੇ ਇਸ ਭਾਗ ਵਿੱਚ, ਤੁਸੀਂ ਆਪਣੇ Wio Terminal ਨੂੰ MQTT ਬ੍ਰੋਕਰ ਨਾਲ ਜੋੜੋਗੇ।

## WiFi ਅਤੇ MQTT Arduino ਲਾਇਬ੍ਰੇਰੀਆਂ ਇੰਸਟਾਲ ਕਰੋ

MQTT ਬ੍ਰੋਕਰ ਨਾਲ ਸੰਚਾਰ ਕਰਨ ਲਈ, ਤੁਹਾਨੂੰ Wio Terminal ਵਿੱਚ WiFi ਚਿੱਪ ਦੀ ਵਰਤੋਂ ਕਰਨ ਅਤੇ MQTT ਨਾਲ ਸੰਚਾਰ ਕਰਨ ਵਾਸਤੇ ਕੁਝ Arduino ਲਾਇਬ੍ਰੇਰੀਆਂ ਇੰਸਟਾਲ ਕਰਨ ਦੀ ਲੋੜ ਹੈ। Arduino ਡਿਵਾਈਸਾਂ ਲਈ ਵਿਕਾਸ ਕਰਦੇ ਸਮੇਂ, ਤੁਸੀਂ ਓਪਨ-ਸੋਰਸ ਕੋਡ ਵਾਲੀਆਂ ਅਤੇ ਕਈ ਤਰ੍ਹਾਂ ਦੀਆਂ ਸਮਰੱਥਾਵਾਂ ਲਾਗੂ ਕਰਨ ਵਾਲੀਆਂ ਬਹੁਤ ਸਾਰੀਆਂ ਲਾਇਬ੍ਰੇਰੀਆਂ ਵਰਤ ਸਕਦੇ ਹੋ। Seeed, Wio Terminal ਲਈ ਲਾਇਬ੍ਰੇਰੀਆਂ ਪ੍ਰਕਾਸ਼ਿਤ ਕਰਦਾ ਹੈ, ਜੋ ਇਸਨੂੰ WiFi ਰਾਹੀਂ ਸੰਚਾਰ ਕਰਨ ਦਿੰਦੀਆਂ ਹਨ। ਹੋਰ ਡਿਵੈਲਪਰਾਂ ਨੇ MQTT ਬ੍ਰੋਕਰਾਂ ਨਾਲ ਸੰਚਾਰ ਕਰਨ ਲਈ ਲਾਇਬ੍ਰੇਰੀਆਂ ਪ੍ਰਕਾਸ਼ਿਤ ਕੀਤੀਆਂ ਹਨ, ਅਤੇ ਤੁਸੀਂ ਇਨ੍ਹਾਂ ਨੂੰ ਆਪਣੀ ਡਿਵਾਈਸ ਨਾਲ ਵਰਤੋਗੇ।

ਇਹ ਲਾਇਬ੍ਰੇਰੀਆਂ ਸਰੋਤ ਕੋਡ ਵਜੋਂ ਦਿੱਤੀਆਂ ਜਾਂਦੀਆਂ ਹਨ, ਜਿਸਨੂੰ PlatformIO ਵਿੱਚ ਆਪਣੇ ਆਪ ਆਯਾਤ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ ਅਤੇ ਤੁਹਾਡੀ ਡਿਵਾਈਸ ਲਈ ਕੰਪਾਇਲ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ। ਇਸ ਤਰ੍ਹਾਂ Arduino ਲਾਇਬ੍ਰੇਰੀਆਂ Arduino ਫਰੇਮਵਰਕ ਦਾ ਸਮਰਥਨ ਕਰਨ ਵਾਲੀ ਕਿਸੇ ਵੀ ਡਿਵਾਈਸ ਉੱਤੇ ਕੰਮ ਕਰਨਗੀਆਂ, ਬਸ਼ਰਤੇ ਉਸ ਡਿਵਾਈਸ ਵਿੱਚ ਉਸ ਲਾਇਬ੍ਰੇਰੀ ਲਈ ਲੋੜੀਂਦਾ ਖਾਸ ਹਾਰਡਵੇਅਰ ਮੌਜੂਦ ਹੋਵੇ। ਕੁਝ ਲਾਇਬ੍ਰੇਰੀਆਂ, ਜਿਵੇਂ Seeed WiFi ਲਾਇਬ੍ਰੇਰੀਆਂ, ਖਾਸ ਹਾਰਡਵੇਅਰ ਲਈ ਹੀ ਹੁੰਦੀਆਂ ਹਨ।

ਲਾਇਬ੍ਰੇਰੀਆਂ ਨੂੰ ਗਲੋਬਲ ਤੌਰ 'ਤੇ ਇੰਸਟਾਲ ਕਰਕੇ ਲੋੜ ਪੈਣ 'ਤੇ ਕੰਪਾਇਲ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ, ਜਾਂ ਕਿਸੇ ਖਾਸ ਪ੍ਰੋਜੈਕਟ ਵਿੱਚ ਇੰਸਟਾਲ ਕੀਤਾ ਜਾ ਸਕਦਾ ਹੈ। ਇਸ ਅਸਾਈਨਮੈਂਟ ਲਈ, ਲਾਇਬ੍ਰੇਰੀਆਂ ਪ੍ਰੋਜੈਕਟ ਵਿੱਚ ਇੰਸਟਾਲ ਕੀਤੀਆਂ ਜਾਣਗੀਆਂ।

✅ ਤੁਸੀਂ ਲਾਇਬ੍ਰੇਰੀ ਪ੍ਰਬੰਧਨ ਅਤੇ ਲਾਇਬ੍ਰੇਰੀਆਂ ਲੱਭਣ ਤੇ ਇੰਸਟਾਲ ਕਰਨ ਬਾਰੇ ਹੋਰ ਜਾਣਕਾਰੀ [PlatformIO ਲਾਇਬ੍ਰੇਰੀ ਦਸਤਾਵੇਜ਼ਾਂ ਵਿੱਚ](https://docs.platformio.org/en/latest/librarymanager/index.html).

### ਕੰਮ - WiFi ਅਤੇ MQTT Arduino ਲਾਇਬ੍ਰੇਰੀਆਂ ਇੰਸਟਾਲ ਕਰੋ

Arduino ਲਾਇਬ੍ਰੇਰੀਆਂ ਇੰਸਟਾਲ ਕਰੋ।

1. VS Code ਵਿੱਚ nightlight ਪ੍ਰੋਜੈਕਟ ਖੋਲ੍ਹੋ।

1. ਦੇ ਅੰਤ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤਾ ਜੋੜੋ `platformio.ini` ਫ਼ਾਈਲ:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    ਇਹ Seeed WiFi ਲਾਇਬ੍ਰੇਰੀਆਂ ਨੂੰ ਆਯਾਤ ਕਰਦਾ ਹੈ। `@ <number>` ਸਿੰਟੈਕਸ ਲਾਇਬ੍ਰੇਰੀ ਦੇ ਇੱਕ ਖਾਸ ਵਰਜਨ ਨੰਬਰ ਨੂੰ ਦਰਸਾਉਂਦਾ ਹੈ।

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. ਹੇਠਾਂ ਦਿੱਤਾ ਇਸ ਵਿੱਚ ਜੋੜੋ `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    ਇਹ ਆਯਾਤ ਕਰਦਾ ਹੈ [PubSubClient](https://github.com/knolleary/pubsubclient), ਇੱਕ Arduino MQTT ਕਲਾਇੰਟ

## WiFi ਨਾਲ ਜੁੜੋ

ਹੁਣ Wio Terminal ਨੂੰ WiFi ਨਾਲ ਜੋੜਿਆ ਜਾ ਸਕਦਾ ਹੈ।

### ਕੰਮ - WiFi ਨਾਲ ਜੁੜੋ

Wio Terminal ਨੂੰ WiFi ਨਾਲ ਜੋੜੋ।

1. ਇਸ ਵਿੱਚ ਇੱਕ ਨਵੀਂ ਫ਼ਾਈਲ ਬਣਾਓ `src` ਫੋਲਡਰ, ਜਿਸਦਾ ਨਾਮ ਰੱਖੋ `config.h`. ਤੁਸੀਂ ਇਹ ਚੁਣ ਕੇ ਕਰ ਸਕਦੇ ਹੋ `src` ਫੋਲਡਰ ਜਾਂ ਇਸ ਦੇ ਅੰਦਰਲੀ `main.cpp` ਫ਼ਾਈਲ, ਅਤੇ ਫਿਰ **ਨਵੀਂ ਫ਼ਾਈਲ** ਬਟਨ ਨੂੰ ਐਕਸਪਲੋਰਰ ਵਿੱਚੋਂ ਚੁਣ ਕੇ। ਇਹ ਬਟਨ ਸਿਰਫ਼ ਉਦੋਂ ਦਿਖਾਈ ਦਿੰਦਾ ਹੈ ਜਦੋਂ ਤੁਹਾਡਾ ਕਰਸਰ ਐਕਸਪਲੋਰਰ ਉੱਤੇ ਹੋਵੇ।

    ![ਨਵੀਂ ਫ਼ਾਈਲ ਦਾ ਬਟਨ](../../../../../translated_images/pa/vscode-new-file-button.182702340fe6723c.webp)

1. ਆਪਣੇ WiFi ਪ੍ਰਮਾਣ-ਪੱਤਰਾਂ ਲਈ ਕਾਂਸਟੈਂਟ ਪਰਿਭਾਸ਼ਿਤ ਕਰਨ ਵਾਸਤੇ ਇਸ ਫ਼ਾਈਲ ਵਿੱਚ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਜੋੜੋ:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    ਬਦਲੋ `<SSID>` ਨੂੰ ਆਪਣੇ WiFi ਦੇ SSID ਨਾਲ। ਬਦਲੋ `<PASSWORD>` ਨੂੰ ਆਪਣੇ WiFi ਦੇ ਪਾਸਵਰਡ ਨਾਲ।

1. ਖੋਲ੍ਹੋ `main.cpp` ਫ਼ਾਈਲ

1. ਹੇਠਾਂ ਦਿੱਤੀਆਂ `#include` ਡਾਇਰੈਕਟਿਵਾਂ ਨੂੰ ਫ਼ਾਈਲ ਦੇ ਸਿਖਰ 'ਤੇ ਜੋੜੋ:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    ਇਸ ਵਿੱਚ ਤੁਹਾਡੇ ਵੱਲੋਂ ਪਹਿਲਾਂ ਜੋੜੀਆਂ ਲਾਇਬ੍ਰੇਰੀਆਂ ਦੀਆਂ ਹੈਡਰ ਫ਼ਾਈਲਾਂ ਦੇ ਨਾਲ-ਨਾਲ ਕੌਂਫਿਗ ਹੈਡਰ ਫ਼ਾਈਲ ਵੀ ਸ਼ਾਮਲ ਹੈ। PlatformIO ਨੂੰ ਲਾਇਬ੍ਰੇਰੀਆਂ ਦਾ ਕੋਡ ਸ਼ਾਮਲ ਕਰਨ ਲਈ ਕਹਿਣ ਵਾਸਤੇ ਇਹ ਹੈਡਰ ਫ਼ਾਈਲਾਂ ਲੋੜੀਂਦੀਆਂ ਹਨ। ਇਨ੍ਹਾਂ ਹੈਡਰ ਫ਼ਾਈਲਾਂ ਨੂੰ ਸਪਸ਼ਟ ਤੌਰ 'ਤੇ ਸ਼ਾਮਲ ਕੀਤੇ ਬਿਨਾਂ, ਕੁਝ ਕੋਡ ਕੰਪਾਇਲ ਨਹੀਂ ਹੋਵੇਗਾ ਅਤੇ ਤੁਹਾਨੂੰ ਕੰਪਾਈਲਰ ਦੀਆਂ ਗ਼ਲਤੀਆਂ ਮਿਲਣਗੀਆਂ।

1. ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਇਸ ਤੋਂ ਉੱਪਰ ਜੋੜੋ `setup` ਫੰਕਸ਼ਨ:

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

    ਇਹ ਕੋਡ ਉਦੋਂ ਤੱਕ ਚੱਕਰ ਵਿੱਚ ਚੱਲਦਾ ਹੈ ਜਦੋਂ ਤੱਕ ਡਿਵਾਈਸ WiFi ਨਾਲ ਨਹੀਂ ਜੁੜ ਜਾਂਦੀ, ਅਤੇ ਕੌਂਫਿਗ ਹੈਡਰ ਫ਼ਾਈਲ ਵਿੱਚੋਂ SSID ਅਤੇ ਪਾਸਵਰਡ ਵਰਤ ਕੇ ਜੁੜਨ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰਦਾ ਹੈ।

1. ਇਸ ਫੰਕਸ਼ਨ ਨੂੰ ਇਸ ਦੇ ਅੰਤ ਵਿੱਚ ਕਾਲ ਕਰੋ `setup` ਫੰਕਸ਼ਨ, ਪਿੰਨਾਂ ਨੂੰ ਕੌਂਫਿਗਰ ਕਰਨ ਤੋਂ ਬਾਅਦ।

    ```cpp
    connectWiFi();
    ```

1. WiFi ਕਨੈਕਸ਼ਨ ਕੰਮ ਕਰ ਰਿਹਾ ਹੈ ਜਾਂ ਨਹੀਂ, ਇਹ ਜਾਂਚਣ ਲਈ ਇਹ ਕੋਡ ਆਪਣੀ ਡਿਵਾਈਸ 'ਤੇ ਅੱਪਲੋਡ ਕਰੋ। ਤੁਹਾਨੂੰ ਸੀਰੀਅਲ ਮਾਨੀਟਰ ਵਿੱਚ ਇਹ ਦਿਖਾਈ ਦੇਣਾ ਚਾਹੀਦਾ ਹੈ।

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## MQTT ਨਾਲ ਜੁੜੋ

Wio Terminal ਦੇ WiFi ਨਾਲ ਜੁੜ ਜਾਣ ਤੋਂ ਬਾਅਦ, ਇਹ MQTT ਬ੍ਰੋਕਰ ਨਾਲ ਜੁੜ ਸਕਦਾ ਹੈ।

### ਕੰਮ - MQTT ਨਾਲ ਜੁੜੋ

MQTT ਬ੍ਰੋਕਰ ਨਾਲ ਜੁੜੋ।

1. ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਇਸ ਦੇ ਅੰਤ ਵਿੱਚ ਜੋੜੋ `config.h` MQTT ਬ੍ਰੋਕਰ ਲਈ ਕਨੈਕਸ਼ਨ ਵੇਰਵੇ ਪਰਿਭਾਸ਼ਿਤ ਕਰਨ ਵਾਸਤੇ ਫ਼ਾਈਲ:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    ਬਦਲੋ `<ID>` ਨੂੰ ਇੱਕ ਵਿਲੱਖਣ ID ਨਾਲ, ਜੋ ਇਸ ਡਿਵਾਈਸ ਕਲਾਇੰਟ ਦੇ ਨਾਮ ਵਜੋਂ ਅਤੇ ਬਾਅਦ ਵਿੱਚ ਇਸ ਡਿਵਾਈਸ ਵੱਲੋਂ ਪ੍ਰਕਾਸ਼ਿਤ ਤੇ ਸਬਸਕ੍ਰਾਈਬ ਕੀਤੇ ਜਾਣ ਵਾਲੇ ਟੌਪਿਕਾਂ ਲਈ ਵਰਤੀ ਜਾਵੇਗੀ। *test.mosquitto.org* ਬ੍ਰੋਕਰ ਜਨਤਕ ਹੈ ਅਤੇ ਇਸ ਅਸਾਈਨਮੈਂਟ ਉੱਤੇ ਕੰਮ ਕਰ ਰਹੇ ਹੋਰ ਵਿਦਿਆਰਥੀਆਂ ਸਮੇਤ ਬਹੁਤ ਸਾਰੇ ਲੋਕ ਇਸਦੀ ਵਰਤੋਂ ਕਰਦੇ ਹਨ। ਵਿਲੱਖਣ MQTT ਕਲਾਇੰਟ ਨਾਮ ਅਤੇ ਟੌਪਿਕ ਨਾਮ ਰੱਖਣ ਨਾਲ ਇਹ ਯਕੀਨੀ ਹੁੰਦਾ ਹੈ ਕਿ ਤੁਹਾਡਾ ਕੋਡ ਕਿਸੇ ਹੋਰ ਦੇ ਕੋਡ ਨਾਲ ਟਕਰਾਏਗਾ ਨਹੀਂ। ਇਸ ਅਸਾਈਨਮੈਂਟ ਵਿੱਚ ਬਾਅਦ ਵਿੱਚ ਸਰਵਰ ਕੋਡ ਬਣਾਉਂਦੇ ਸਮੇਂ ਵੀ ਤੁਹਾਨੂੰ ਇਸ ID ਦੀ ਲੋੜ ਪਵੇਗੀ।

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. ਖੋਲ੍ਹੋ `main.cpp` ਫ਼ਾਈਲ, ਅਤੇ ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਇਸ ਤੋਂ ਹੇਠਾਂ ਜੋੜੋ `connectWiFi` ਫੰਕਸ਼ਨ ਅਤੇ ਇਸ ਤੋਂ ਉੱਪਰ `setup` ਫੰਕਸ਼ਨ:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    ਇਹ ਕੋਡ Wio Terminal ਦੀਆਂ WiFi ਲਾਇਬ੍ਰੇਰੀਆਂ ਦੀ ਵਰਤੋਂ ਕਰਕੇ WiFi ਕਲਾਇੰਟ ਬਣਾਉਂਦਾ ਹੈ ਅਤੇ ਇਸਦੀ ਵਰਤੋਂ MQTT ਕਲਾਇੰਟ ਬਣਾਉਣ ਲਈ ਕਰਦਾ ਹੈ।

1. ਇਸ ਕੋਡ ਦੇ ਹੇਠਾਂ, ਹੇਠਾਂ ਦਿੱਤਾ ਜੋੜੋ:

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

    ਇਹ ਫੰਕਸ਼ਨ MQTT ਬ੍ਰੋਕਰ ਨਾਲ ਕਨੈਕਸ਼ਨ ਦੀ ਜਾਂਚ ਕਰਦਾ ਹੈ ਅਤੇ ਜੇ ਕਨੈਕਸ਼ਨ ਨਾ ਹੋਵੇ ਤਾਂ ਮੁੜ ਜੁੜਦਾ ਹੈ। ਕਨੈਕਟ ਨਾ ਹੋਣ ਤੱਕ ਇਹ ਲਗਾਤਾਰ ਚੱਕਰ ਵਿੱਚ ਚੱਲਦਾ ਹੈ ਅਤੇ ਕੌਂਫਿਗ ਹੈਡਰ ਫ਼ਾਈਲ ਵਿੱਚ ਪਰਿਭਾਸ਼ਿਤ ਵਿਲੱਖਣ ਕਲਾਇੰਟ ਨਾਮ ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਜੁੜਨ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰਦਾ ਹੈ।

    If the connection fails, it retries after 5 seconds.

1. ਹੇਠਾਂ ਦਿੱਤਾ ਕੋਡ ਇਸ ਦੇ ਹੇਠਾਂ ਜੋੜੋ `reconnectMQTTClient` ਫੰਕਸ਼ਨ:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    ਇਹ ਕੋਡ ਕਲਾਇੰਟ ਲਈ MQTT ਬ੍ਰੋਕਰ ਸੈੱਟ ਕਰਦਾ ਹੈ ਅਤੇ ਸੁਨੇਹਾ ਪ੍ਰਾਪਤ ਹੋਣ 'ਤੇ ਚਲਣ ਵਾਲਾ ਕਾਲਬੈਕ ਵੀ ਸੈੱਟ ਕਰਦਾ ਹੈ। ਫਿਰ ਇਹ ਬ੍ਰੋਕਰ ਨਾਲ ਜੁੜਨ ਦੀ ਕੋਸ਼ਿਸ਼ ਕਰਦਾ ਹੈ।

1. ਕਾਲ ਕਰੋ `createMQTTClient` ਫੰਕਸ਼ਨ ਨੂੰ `setup` ਫੰਕਸ਼ਨ ਵਿੱਚ, WiFi ਨਾਲ ਜੁੜ ਜਾਣ ਤੋਂ ਬਾਅਦ।

1. ਪੂਰਾ `loop` ਫੰਕਸ਼ਨ ਹੇਠਾਂ ਦਿੱਤੇ ਨਾਲ ਬਦਲੋ:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    ਇਹ ਕੋਡ MQTT ਬ੍ਰੋਕਰ ਨਾਲ ਮੁੜ ਜੁੜਨ ਨਾਲ ਸ਼ੁਰੂ ਹੁੰਦਾ ਹੈ। ਇਹ ਕਨੈਕਸ਼ਨ ਆਸਾਨੀ ਨਾਲ ਟੁੱਟ ਸਕਦੇ ਹਨ, ਇਸ ਲਈ ਨਿਯਮਿਤ ਤੌਰ 'ਤੇ ਜਾਂਚ ਕਰਨਾ ਅਤੇ ਲੋੜ ਪੈਣ 'ਤੇ ਮੁੜ ਜੁੜਨਾ ਚੰਗਾ ਰਹਿੰਦਾ ਹੈ। ਫਿਰ ਇਹ MQTT ਕਲਾਇੰਟ ਦੇ `loop` ਢੰਗ ਨੂੰ ਕਾਲ ਕਰਦਾ ਹੈ ਤਾਂ ਜੋ ਸਬਸਕ੍ਰਾਈਬ ਕੀਤੇ ਟੌਪਿਕ 'ਤੇ ਆਉਣ ਵਾਲੇ ਸੁਨੇਹਿਆਂ ਦੀ ਪ੍ਰਕਿਰਿਆ ਕੀਤੀ ਜਾ ਸਕੇ। ਇਹ ਐਪ ਇੱਕੋ-ਥ੍ਰੈਡ 'ਤੇ ਚੱਲਦੀ ਹੈ, ਇਸ ਲਈ ਪਿਛੋਕੜ ਵਾਲੇ ਥ੍ਰੈਡ ਵਿੱਚ ਸੁਨੇਹੇ ਪ੍ਰਾਪਤ ਨਹੀਂ ਕੀਤੇ ਜਾ ਸਕਦੇ। ਇਸ ਕਰਕੇ ਨੈੱਟਵਰਕ ਕਨੈਕਸ਼ਨ 'ਤੇ ਉਡੀਕ ਰਹੇ ਸੁਨੇਹਿਆਂ ਦੀ ਪ੍ਰਕਿਰਿਆ ਲਈ ਮੁੱਖ ਥ੍ਰੈਡ ਦਾ ਸਮਾਂ ਦੇਣਾ ਲਾਜ਼ਮੀ ਹੈ।

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. ਕੋਡ ਨੂੰ ਆਪਣੇ Wio Terminal 'ਤੇ ਅੱਪਲੋਡ ਕਰੋ ਅਤੇ ਡਿਵਾਈਸ ਨੂੰ WiFi ਤੇ MQTT ਨਾਲ ਜੁੜਦਾ ਦੇਖਣ ਲਈ Serial Monitor ਵਰਤੋ।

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

> 💁 ਤੁਸੀਂ ਇਹ ਕੋਡ ਇੱਥੇ ਲੱਭ ਸਕਦੇ ਹੋ [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) ਫੋਲਡਰ ਵਿੱਚ।

😀 ਤੁਸੀਂ ਆਪਣੀ ਡਿਵਾਈਸ ਨੂੰ ਸਫਲਤਾਪੂਰਵਕ MQTT ਬ੍ਰੋਕਰ ਨਾਲ ਜੋੜ ਲਿਆ ਹੈ।

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ਅਸਵੀਕਾਰੋਪਣ**:
ਇਸ ਦਸਤਾਵੇਜ਼ ਦਾ ਅਨੁਵਾਦ ਏਆਈ ਅਨੁਵਾਦ ਸੇਵਾ [Co-op Translator](https://github.com/Azure/co-op-translator) ਦੀ ਵਰਤੋਂ ਕਰਕੇ ਕੀਤਾ ਗਿਆ ਹੈ। ਜਦੋਂ ਕਿ ਅਸੀਂ ਸਹੀਤਾਵਾਂ ਲਈ ਯਤਨਸ਼ੀਲ ਹਾਂ, ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਰੱਖੋ ਕਿ ਸਵੈਚਾਲਿਤ ਅਨੁਵਾਦਾਂ ਵਿੱਚ ਗਲਤੀਆਂ ਜਾਂ ਅਸਮੱਤਿਆਵਾਂ ਹੋ ਸਕਦੀਆਂ ਹਨ। ਮੂਲ ਦਸਤਾਵੇਜ਼ ਆਪਣੀ ਮੂਲ ਭਾਸ਼ਾ ਵਿੱਚ ਅਧਿਕਾਰਕ ਸਰੋਤ ਮੰਨਿਆ ਜਾਣਾ ਚਾਹੀਦਾ ਹੈ। ਜਰੂਰੀ ਜਾਣਕਾਰੀ ਲਈ, ਪੇਸ਼ੇਵਰ ਮਨੁੱਖੀ ਅਨੁਵਾਦ ਦੀ ਸਿਫ਼ਾਰਸ਼ ਕੀਤੀ ਜਾਂਦੀ ਹੈ। ਅਸੀਂ ਇਸ ਅਨੁਵਾਦ ਦੇ ਉਪਯੋਗ ਤੋਂ ਪੈਦਾ ਹੋਣ ਵਾਲੀਆਂ ਕਿਸੇ ਵੀ ਗਲਤਫਹਿਮੀਆਂ ਜਾਂ ਗਲਤ ਵਿਆਖਿਆਵਾਂ ਲਈ ਜਵਾਬਦੇਹ ਨਹੀਂ ਹਾਂ।
<!-- CO-OP TRANSLATOR DISCLAIMER END -->