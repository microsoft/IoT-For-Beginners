# Control your nightlight through Internet - Wio Terminal

Dem need code the IoT device make e fit communicate with *test.mosquitto.org* using MQTT to send telemetry values wey get the light sensor reading, and receive commands to control the LED.

For this part of the lesson, you go connect your Wio Terminal to an MQTT broker.

## Install the WiFi and MQTT Arduino libraries

To communicate with the MQTT broker, you need install some Arduino libraries wey go help you use the WiFi chip for Wio Terminal and communicate with MQTT. When you dey develop for Arduino devices, you fit use plenty libraries wey get open-source code and provide plenty different capabilities. Seeed dey publish libraries for Wio Terminal wey allow am communicate through WiFi. Other developers don publish libraries to communicate with MQTT brokers, and you go use dem with your device.

Dem dey provide these libraries as source code wey fit import automatically into PlatformIO and compile for your device. This way, Arduino libraries go work for any device wey support the Arduino framework, as long as the device get any special hardware wey the library need. Some libraries, like the Seeed WiFi libraries, na for certain hardware only.

You fit install libraries for everywhere and compile dem when you need am, or install dem for one particular project. For this assignment, you go install the libraries inside the project.

✅ You fit learn more about how to manage libraries and find and install dem for the [PlatformIO library documentation](https://docs.platformio.org/en/latest/librarymanager/index.html).

### Task - install the WiFi and MQTT Arduino libraries

Install the Arduino libraries.

1. Open the nightlight project for VS Code.

1. Add the following to the end of the `platformio.ini` file:

    ```ini
    lib_deps =
        seeed-studio/Seeed Arduino rpcWiFi @ 1.0.5
        seeed-studio/Seeed Arduino FS @ 2.1.1
        seeed-studio/Seeed Arduino SFUD @ 2.0.2
        seeed-studio/Seeed Arduino rpcUnified @ 2.1.3
        seeed-studio/Seeed_Arduino_mbedtls @ 3.0.1
    ```

    This one imports the Seeed WiFi libraries. The `@ <number>` syntax dey refer to one particular version number of the library.

    > 💁 You can remove the `@ <number>` to always use the latest version of the libraries, but there are no guarantees the later versions will work with the code below. The code here has been tested with this version of the libraries.

    This is all you need to do to add the libraries. Next time PlatformIO builds the project it will download the source code for these libraries and compile it into your project.

1. Add the following to the `lib_deps`:

    ```ini
    knolleary/PubSubClient @ 2.8
    ```

    This one imports [PubSubClient](https://github.com/knolleary/pubsubclient), an Arduino MQTT client

## Connect to WiFi

The Wio Terminal fit connect to WiFi now.

### Task - connect to WiFi

Connect the Wio Terminal to WiFi.

1. Create one new file for the `src` folder wey dem call `config.h`. You fit do am by selecting the `src` folder, or the `main.cpp` file wey dey inside, and selecting the **New file** button from the explorer. This button go show only when your cursor dey over the explorer.

    ![The new file button](../../../../../translated_images/pcm/vscode-new-file-button.182702340fe6723c.webp)

1. Add the following code to this file to define constants for your WiFi credentials:

    ```cpp
    #pragma once

    #include <string>
    
    using namespace std;
    
    // WiFi credentials
    const char *SSID = "<SSID>";
    const char *PASSWORD = "<PASSWORD>";
    ```

    Replace `<SSID>` with the SSID of your WiFi. Replace `<PASSWORD>` with your WiFi password.

1. Open the `main.cpp` file

1. Add the following `#include` directives to the top of the file:

    ```cpp
    #include <PubSubClient.h>
    #include <rpcWiFi.h>
    #include <SPI.h>
    
    #include "config.h"
    ```

    This one includes header files for the libraries wey you add before, plus the config header file. These header files dey needed to tell PlatformIO to bring in the code from the libraries. If you no include these header files clearly, e fit no compile some code and you go get compiler errors.

1. Add the following code above the `setup` function:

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

    This code dey loop as long as the device never connect to WiFi, and e dey try to connect using the SSID and password from the config header file.

1. Add one call to this function for the bottom of the `setup` function, after dem don configure the pins.

    ```cpp
    connectWiFi();
    ```

1. Upload this code to your device to check say the WiFi connection dey work. You suppose see this for the serial monitor.

    ```output
    > Executing task: platformio device monitor <
    
    --- Available filters and text transformations: colorize, debug, default, direct, hexlify, log2file, nocontrol, printable, send_on_enter, time
    --- More details at http://bit.ly/pio-monitor-filters
    --- Miniterm on /dev/cu.usbmodem1101  9600,8,N,1 ---
    --- Quit: Ctrl+C | Menu: Ctrl+T | Help: Ctrl+T followed by Ctrl+H ---
    Connecting to WiFi..
    Connected!
    ```

## Connect to MQTT

Once the Wio Terminal don connect to WiFi, e fit connect to the MQTT broker.

### Task - connect to MQTT

Connect to the MQTT broker.

1. Add the following code for the bottom of the `config.h` file to define the connection details for the MQTT broker:

    ```cpp
    // MQTT settings
    const string ID = "<ID>";
    
    const string BROKER = "test.mosquitto.org";
    const string CLIENT_NAME = ID + "nightlight_client";
    ```

    Replace `<ID>` with one unique ID wey dem go use as the name of this device client, and later for the topics wey this device dey publish and subscribe to. The *test.mosquitto.org* broker na public one, and plenty people dey use am, including other students wey dey do this assignment. If your MQTT client name and topic names unique, your code no go clash with anybody else own. You go also need this ID when you dey create the server code later for this assignment.

    > 💁 You can use a website like [GUIDGen](https://www.guidgen.com) to generate a unique ID.

    The `BROKER` is the URL of the MQTT broker.

    The `CLIENT_NAME` is a unique name for this MQTT client on the broker.

1. Open the `main.cpp` file, and add the following code below the `connectWiFi` function and above the `setup` function:

    ```cpp
    WiFiClient wioClient;
    PubSubClient client(wioClient);
    ```

    This code dey create one WiFi client using the Wio Terminal WiFI libraries, then e use am to create one MQTT client.

1. Below this code, add the following:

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

    This function dey test the connection to the MQTT broker and reconnect if e no connect. E dey loop all the time say e no connect and e dey try connect using the unique client name wey dem define for the config header file.

    If the connection fails, it retries after 5 seconds.

1. Add the following code below the `reconnectMQTTClient` function:

    ```cpp
    void createMQTTClient()
    {
        client.setServer(BROKER.c_str(), 1883);
        reconnectMQTTClient();
    }
    ```

    This code dey set the MQTT broker for the client, and also set up the callback for when e receive message. Then e dey try connect to the broker.

1. Call the `createMQTTClient` function inside the `setup` function after WiFi don connect.

1. Replace the whole `loop` function with the following:

    ```cpp
    void loop()
    {
        reconnectMQTTClient();
        client.loop();
    
        delay(2000);
    }
    ```

    This code first reconnects to the MQTT broker. These connections fit break easily, so e good make you dey check am often and reconnect if e need am. Then e dey call the `loop` method for the MQTT client to process any messages wey dey come through the topic wey e subscribe to. This app dey run on one thread only, so e no fit receive messages for a background thread. Because of this, you need set aside time for the main thread to process any messages wey dey wait for the network connection.

    Finally, a delay of 2 seconds ensures the light levels are not sent too often and reduces the power consumption of the device.

1. Upload the code to your Wio Terminal, then use Serial Monitor to see the device dey connect to WiFi and MQTT.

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

> 💁 You fit find this code for the [code-mqtt/wio-terminal](../../../../../1-getting-started/lessons/4-connect-internet/code-mqtt/wio-terminal) folder.

😀 You don successfully connect your device to an MQTT broker.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->