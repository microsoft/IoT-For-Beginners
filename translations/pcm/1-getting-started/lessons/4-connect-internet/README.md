# Connect your device to Internet

![A sketchnote wey give overview of this lesson](../../../../../translated_images/pcm/lesson-4.7344e074ea68fa54.webp)

> Sketchnote na by [Nitya Narasimhan](https://github.com/nitya). Click di image to see am bigger.

Dem teach dis lesson as part of di [Hello IoT series](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) wey come from di [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Dem teach di lesson as 2 videos - one lesson wey last 1 hour, and one 1-hour office hour wey go deeper into some parts of di lesson and answer questions.

[![Lesson 4: Connect your Device to di Internet](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Lesson 4: Connect your Device to di Internet - Office hours](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Click di images wey dey above to watch di videos

## Quiz before di lecture

[Quiz before di lecture](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Introduction

Di **I** for IoT mean **Internet** - na di cloud connection and services wey make plenty features of IoT devices possible, from gathering measurements from sensors wey connect to di device, to sending messages to control di actuators. IoT devices usually connect to one cloud IoT service using one standard communication protocol, and dat service dey connect to di rest of your IoT application, from AI services wey help make smart decisions about your data, to web apps wey you fit use for control or reporting.

> 🎓 Data wey sensors gather and send go cloud dem dey call telemetry.

IoT devices fit receive messages from di cloud. Plenty times, di messages get commands inside - meaning instructions to do one action either inside di device (like reboot or update firmware), or by using an actuator (like switch on light).

Dis lesson go introduce some communication protocols wey IoT devices fit use to connect to di cloud, and di kinds of data wey dem fit send or receive. You go also try both of dem yourself, add Internet control to your nightlight, and move di LED control logic go 'server' code wey dey run locally.

For dis lesson, we go cover:

* [Communication protocols](#communication-protocols)
* [Message Queueing Telemetry Transport (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetry](#telemetry)
* [Commands](#commands)

## Communication protocols

Plenty popular communication protocols dey wey IoT devices dey use to communicate with Internet. Di most popular ones dey based on publish/subscribe messaging through some kind broker. Di IoT devices connect to di broker, publish telemetry and subscribe to commands. Di cloud services too connect to di broker, subscribe to all di telemetry messages and publish commands either to particular devices or groups of devices.

![IoT devices dey connect to one broker, publish telemetry and subscribe to commands. Cloud services dey connect to di broker, subscribe to all telemetry and send commands to particular devices.](../../../../../translated_images/pcm/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT na di most popular communication protocol for IoT devices, and dis lesson go cover am. Other protocols include AMQP and HTTP/HTTPS.

## Message Queueing Telemetry Transport (MQTT)

[MQTT](http://mqtt.org) na lightweight, open standard messaging protocol wey fit send messages between devices. Dem design am for 1999 to monitor oil pipelines, before IBM release am as open standard 15 years later.

MQTT get one broker and plenty clients. All clients connect to di broker, and di broker route messages go di clients wey dem concern. Dem dey route messages using topics wey get names, instead of sending dem straight to one client. Client fit publish to one topic, and any clients wey subscribe to dat topic go receive di message.

![IoT device wey dey publish telemetry for di /telemetry topic, and di cloud service wey dey subscribe to dat topic](../../../../../translated_images/pcm/mqtt.cbf7f21d9adc3e17.webp)

✅ Do small research. If you get plenty IoT devices, how you fit make sure say your MQTT broker fit handle all di messages?

### Connect your IoT device to MQTT

Di first part of adding Internet control to your nightlight na to connect am to one MQTT broker.

#### Task

Connect your device to one MQTT broker.

For dis part of di lesson, you go connect your IoT nightlight to di internet so you fit control am remotely. Later for dis lesson, your IoT device go send one telemetry message through MQTT to one public MQTT broker with di light level inside. Some server code wey you go write go receive am. Dis code go check di light level and send one command message back to di device, telling am to switch di LED on or off.

For real life, person fit use dis kind setup to gather data from plenty light sensors before deciding to switch on lights, for one place wey get plenty lights, like stadium. Dis one fit stop di lights from coming on if na only one sensor cloud or bird cover, but di other sensors detect enough light.

✅ Wetin be some other situations wey go need data from plenty sensors to be checked before sending commands?

Instead of handling di wahala of setting up an MQTT broker as part of dis assignment, you fit use one public test server wey dey run [Eclipse Mosquitto](https://www.mosquitto.org), wey be open-source MQTT broker. You fit access dis test broker publicly for [test.mosquitto.org](https://test.mosquitto.org), and you no need create account, so e dey useful well well for testing MQTT clients and servers.

> 💁 Dis test broker dey public and e no secure. Anybody fit dey listen to wetin you publish, so no use am with any data wey you need keep private

![Flow chart of di assignment wey show how dem dey read and check light levels, and control di LED](../../../../../translated_images/pcm/assignment-1-internet-flow.3256feab5f052fd2.webp)

Follow di step wey match below to connect your device to di MQTT broker:

* [Arduino - Wio Terminal](wio-terminal-mqtt.md)
* [Single-board computer - Raspberry Pi/Virtual IoT device](single-board-computer-mqtt.md)

### Learn MQTT deeper

Topics fit get levels wey follow one another, and clients fit subscribe to different levels for di order by using wildcards. For example, you fit send temperature telemetry messages to di `/telemetry/temperature` topic and humidity messages to di `/telemetry/humidity` topic, then subscribe to di `/telemetry/*` topic for your cloud app to receive both temperature and humidity telemetry messages.

You fit send messages with one quality of service (QoS), wey dey decide di level of guarantee say person go receive di message.

* At most once - dem send di message only one time, and di client and broker no do anything extra to confirm say e reach (fire and forget).
* At least once - di sender go try send di message again plenty times until e receive confirmation (acknowledged delivery).
* Exactly once - di sender and receiver go do two-level handshake to make sure say dem receive only one copy of di message (assured delivery).

✅ Which situations fit need assured delivery message instead of fire and forget message?

Even though di name na Message Queueing (di letters wey MQTT come from), e no really support message queues. Dis mean say if client disconnect, then connect again, e no go receive messages wey dem send while e disconnect, except messages wey e don already start to process using di QoS process. Dem fit set retained flag on messages. If dem set am, di MQTT broker go store di last message wey dem send for one topic with dis flag, and send am to any clients wey subscribe to di topic later. Dis way, di clients go always get di latest message.

MQTT get keep alive function too, wey dey check if di connection still dey active when long time pass between messages.

> 🦟 [Mosquitto from di Eclipse Foundation](https://mosquitto.org) get one free MQTT broker wey you fit run by yourself to try MQTT, plus one public MQTT broker wey you fit use test your code, wey dey hosted for [test.mosquitto.org](https://test.mosquitto.org).

MQTT connections fit dey public and open, or dem fit dey encrypted and secured with usernames and passwords, or certificates.

> 💁 MQTT dey communicate through TCP/IP, di same basic network protocol wey HTTP dey use, but for different port. You fit use MQTT over websockets too to communicate with web apps wey dey run inside browser, or for situations wey firewall or other network rules dey block normal MQTT connections.

## Telemetry

Di word telemetry come from Greek word roots wey mean to measure from far. Telemetry na di act of gathering data from sensors and sending am go cloud.

> 💁 Dem invent one of di earliest telemetry devices for France for 1874, and e dey send real-time weather and snow depth from Mont Blanc go Paris. E use physical wires because wireless technology no dey available that time.

Make we look back at di example of smart thermostat from Lesson 1.

![Thermostat wey connect to Internet and use plenty room sensors](../../../../../translated_images/pcm/telemetry.21e5d8b97649d2eb.webp)

Di thermostat get temperature sensors to gather telemetry. E most likely go get one temperature sensor inside, and e fit connect to plenty external temperature sensors through wireless protocol like [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

One example of di telemetry data wey e go send fit be:

| Name | Value | Description |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18°C | Di temperature wey di thermostat's built-in temperature sensor measure |
| `livingroom_temperature` | 19°C | Di temperature wey one remote temperature sensor measure, wey dem give name `livingroom` to show di room wey e dey inside |
| `bedroom_temperature` | 21°C | Di temperature wey one remote temperature sensor measure, wey dem give name `bedroom` to show di room wey e dey inside |

Di cloud service fit then use dis telemetry data to decide which commands to send to control di heating.

### Send telemetry from your IoT device

Di next part of adding Internet control to your nightlight na to send di light level telemetry go di MQTT broker on one telemetry topic.

#### Task - send telemetry from your IoT device

Send light level telemetry go di MQTT broker.

Dem dey encode data as JSON - short name for JavaScript Object Notation, one standard way to encode data as text using key/value pairs.

✅ If you never see JSON before, you fit learn more about am from di [JSON.org documentation](https://www.json.org/).

Follow di step wey match below to send telemetry from your device go di MQTT broker:

* [Arduino - Wio Terminal](wio-terminal-telemetry.md)
* [Single-board computer - Raspberry Pi/Virtual IoT device](single-board-computer-telemetry.md)

### Receive telemetry from di MQTT broker

E no make sense to send telemetry if nobody dey di other end to listen for am. Something need to listen to di light level telemetry and process di data. Dis 'server' code na di kind code wey you go deploy to one cloud service as part of bigger IoT application, but for here you go run am locally for your computer (or for your Pi if na there you dey write your code). Di server code na one Python app wey dey listen to telemetry messages about light levels through MQTT. Later for dis lesson, you go make am reply with one command message wey get instructions to switch di LED on or off.

✅ Do small research: Wetin dey happen to MQTT messages if nobody dey listen?

#### Install Python and VS Code

If you never install Python and VS Code for your computer, you go need install both of dem to write di server code. If you dey use virtual IoT device or you dey work on your Raspberry Pi, you fit skip dis step because you suppose don install and set dem up already.

##### Task - install Python and VS Code

Install Python and VS Code.

1. Install Python. Check di [Python downloads page](https://www.python.org/downloads/) to see instructions on how to install di latest version of Python.

1. Install Visual Studio Code (VS Code). Na dis editor you go use write your virtual device code with Python. Check di [VS Code documentation](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) to see instructions on how to install VS Code.

    > 💁 You fit use any Python IDE or editor for dese lessons if you get tool wey you prefer, but di lessons go give instructions based on using VS Code.

1. Install di VS Code Pylance extension. Dis na one extension for VS Code wey dey provide Python language support. Check di [Pylance extension documentation](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) to see instructions on how to install dis extension for VS Code.

#### Set up Python virtual environment

One powerful feature of Python na say you fit install [pip packages](https://pypi.org) - dese na code packages wey other people write and publish for Internet. You fit install one pip package for your computer with one command, then use am for your code. You go use pip install one package wey go help communicate through MQTT.

By default, wen you install package, e dey available everywhere for your computer, and dis fit cause wahala with package versions — like when one app depend on one version of package wey go stop to work after you install new version for another app. To work around dis wahala, you fit use one [Python virtual environment](https://docs.python.org/3/library/venv.html), wey be like copy of Python for one special folder, and when you install pip packages, dem go install only for dat folder.

##### Task - set up Python virtual environment

Set up Python virtual environment and install the MQTT pip packages.

1. For your terminal or command line, run dis for any place wey you choose to create and enter new directory:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Now run dis to create virtual environment inside the `.venv` folder

    ```sh
    python3 -m venv .venv
    ```

    > 💁 You need to call `python3` directly to create the virtual environment, just in case you get Python 2 installed together with Python 3 (the latest version). If you get Python2 installed, calling `python` go use Python 2 instead of Python 3

1. Activate the virtual environment:

    * For Windows:
        * If you dey use Command Prompt, or Command Prompt through Windows Terminal, run:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * If you dey use PowerShell, run:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * For macOS or Linux, run:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Run dis commands from the same place wey you run the command to create the virtual environment. You no go ever need to enter the `.venv` folder; always run the activate command and any commands to install packages or run code from the folder wey you dey when you create the virtual environment.

1. Once you don activate the virtual environment, the default `python` command go run the Python version wey you use create the virtual environment. Run dis to see the version:

    ```sh
    python --version
    ```

    The output go look like dis:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Use Python version wey dem still support. Paho-MQTT 2 need Python 3.7 or newer. If your Python don too old, install version wey dem support and create dis virtual environment again.

1. Run dis commands to install the pip package for [Paho-MQTT](https://pypi.org/project/paho-mqtt/), one popular MQTT library.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Dem go install dis pip package only inside the virtual environment, and e no go dey available outside am.

#### Write the server code

You fit now write the server code with Python.

##### Task - write the server code

Write the server code.

1. For your terminal or command line, run dis inside the virtual environment to create Python file wey dem call `app.py`:

    * For Windows, run:

        ```cmd
        type nul > app.py
        ```

    * For macOS or Linux, run:

        ```cmd
        touch app.py
        ```

1. Open the current folder for VS Code:

    ```sh
    code .
    ```

1. When VS Code start, e go activate the Python virtual environment. You go see am for the status bar wey dey down:

    ![VS Code wey dey show the selected virtual environment](../../../../../translated_images/pcm/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. If VS Code Terminal don dey run wen VS Code start, e no go get the virtual environment activated. The easiest way na to close the terminal with the **Kill the active terminal instance** button:

    ![VS Code Kill the active terminal instance button](../../../../../translated_images/pcm/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Start new VS Code Terminal by selecting *Terminal -> New Terminal, or press `` CTRL+` ``. The new terminal go load the virtual environment, and e go show the command to activate am for the terminal. The name of the virtual environment (`.venv`) go still show for the prompt:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Open the `app.py` file from the VS Code explorer and add dis code:

    ```python
    import json
    import time
    
    import paho.mqtt.client as mqtt
    
    id = '<ID>'
    
    client_telemetry_topic = id + '/telemetry'
    client_name = id + 'nightlight_server'
    
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()
    
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
    mqtt_client.subscribe(client_telemetry_topic)
    mqtt_client.on_message = handle_telemetry
    
    while True:
        time.sleep(2)
    ```

    Replace `<ID>` for line 6 with the unique ID wey you use wen you create your device code.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. For VS Code terminal, run dis to run your Python app:

    ```sh
    python app.py
    ```

    The app go start to listen for messages from the IoT device.

1. Make sure say your device dey run and dey send telemetry messages. Change the light levels wey your physical or virtual device dey detect. Dem go print the messages wey dey come in for the terminal.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    The app.py file for the nightlight virtual environment need to dey run so the app.py file for the nightlight-server virtual environment fit receive the messages wey dem dey send.

> 💁 You fit find dis code for the [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) folder.

### How often you suppose send telemetry?

One important thing to think about with telemetry na how often to measure and send the data. The answer na — e depend. If you measure often, you fit respond faster to changes for the measurements, but you go use more power and bandwidth, create more data, and need more cloud resources to process am. You need to measure often enough, but no too often.

For thermostat, measuring every few minutes probably dey enough, because temperature no dey change often. If you measure only once every day, you fit end up heating your house for nighttime temperature during the middle of sunny day. But if you measure every second, you go get thousands of temperature measurements wey repeat for no reason, and dem go use the users' Internet speed and bandwidth (wey fit cause wahala for people wey get limited bandwidth plans), use more power — wey fit cause wahala for battery-powered devices like remote sensors — and increase the cost of the provider's cloud computing resources wey dey process and store the data.

If you dey monitor data around machine for factory, and if e fail e fit cause terrible damage and millions of dollars in lost income, e fit be necessary to measure several times every second. E better to waste bandwidth than miss telemetry wey show say dem need to stop and fix machine before e break.

> 💁 For dis kind situation, you fit consider using edge device to process the telemetry first, so e no go depend too much on the Internet.

### Connection loss

Internet connections fit no dey reliable, and outages dey happen often. Wetin IoT device suppose do for dis kind situation — make e lose the data, or make e store am until connection come back? Again, the answer na e depend.

For thermostat, dem fit probably throw away the data once dem don take new temperature measurement. The heating system no really care say the temperature na 20.5°C twenty minutes ago if e don reach 19°C now; na the temperature now dey decide whether the heating suppose dey on or off.

For machines, you fit want to keep the data, especially if dem dey use am to find patterns. Some machine learning models fit detect unusual things for data streams by checking data from a set period (like the last hour) and finding unusual data. Dem dey often use dis for predictive maintenance, to look for signs say something fit break soon so you fit repair or replace am before e happen. You fit want to send every bit of telemetry from machine so dem fit check for unusual things. So once the IoT device fit connect again, e go send all the telemetry wey e create during the Internet outage.

People wey dey design IoT devices suppose also think about whether dem fit use the device during Internet outage or loss of signal because of where e dey. Smart thermostat suppose fit make some simple decisions to control the heating if e no fit send telemetry to the cloud because of outage.

[![Dis Ferrari stop to work because person try upgrade am underground, where cell signal no dey](../../../../../translated_images/pcm/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

For MQTT to handle connection loss, the device and server code need to make sure say dem deliver messages if na wetin dem need. For example, dem fit make every message wey dem send get response through extra messages for reply topic. If response no come, dem fit put the message for queue by hand so dem fit send am again later.

## Commands

Commands na messages wey cloud dey send to device to tell am to do something. Most times, dis one involve giving some kind of output through actuator, but e fit also be instruction for the device itself, like to restart or gather extra telemetry and send am back as response to the command.

![Internet-connected thermostat wey receive command to turn on the heating](../../../../../translated_images/pcm/commands.d6c06bbbb3a02cce.webp)

Thermostat fit receive command from the cloud to turn on the heating. If cloud service decide from the telemetry data from all the sensors say the heating suppose dey on, e go send the command wey dey needed.

### Send commands to the MQTT broker

The next step for our Internet-controlled nightlight na make the server code send command back to the IoT device to control the light based on the light levels wey e detect.

1. Open the server code for VS Code

1. Add dis line after the declaration of the `client_telemetry_topic` to set which topic to send commands to:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Add dis code for the end of the `handle_telemetry` function:

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Dis one dey send JSON message to the command topic with the value of `led_on` set to true or false, depending on whether the light level dey below 300 or no. If the light level dey below 300, e go send true to tell the device make e turn on the LED.

1. Run the code like before

1. Change the light levels wey your physical or virtual device dey detect. The messages wey dey come in and the commands wey dem dey send go show for the terminal:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Dem dey send the telemetry and commands through one topic each. Dis mean say telemetry from many devices go show for the same telemetry topic, and commands to many devices go show for the same commands topic. If you wan send command to one particular device, you fit use different topics with unique device ID for each one, like `/commands/device1`, `/commands/device2`. That way, device fit listen for messages wey concern am alone.

> 💁 You fit find dis code for the [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) folder.

### Handle commands for the IoT device

Now wey the server dey send commands, you fit add code to the IoT device to handle dem and control the LED.

Follow the correct step down here to listen for commands from the MQTT broker:

* [Arduino - Wio Terminal](wio-terminal-commands.md)
* [Single-board computer - Raspberry Pi/Virtual IoT device](single-board-computer-commands.md)

Once you don write and run dis code, try changing the light levels. Watch the output from the server and device, and watch the LED as you change the light levels.

### Connection loss

Wetin cloud service suppose do if e need to send command to IoT device wey dey offline? Again, the answer na e depend.

If the latest command replace an earlier one, dem fit probably ignore the earlier commands. If cloud service send command to turn on the heating, then send another command to turn am off, dem fit ignore the command to turn am on and no send am again.

If dem need to process the commands in order, like move robot arm up, then close the gripper, dem need to send dem in order once connection come back.

✅ How device or server code fit make sure say dem always send and handle commands in order through MQTT, if dem need am?

---

## 🚀 Challenge

For the last three lessons, the challenge na to list as many IoT devices as you fit find for your home, school, or workplace, and decide whether dem use microcontrollers or single-board computers, or even mix both. Also think about the sensors and actuators wey dem dey use.

For dis devices, think about the kind messages wey dem fit send or receive. Wetin telemetry dem dey send? Which messages or commands dem fit receive? You think say dem secure?

## Quiz after lecture

[Quiz after lecture](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Review and self-study

Read more about MQTT for the [MQTT Wikipedia page](https://wikipedia.org/wiki/MQTT).

Try run MQTT broker by yourself using [Mosquitto](https://www.mosquitto.org) and connect am from your IoT device and server code.

> 💁 Tip - by default, Mosquitto no dey allow anonymous connections ((wey mean say you dey connect without username and password), and e no dey allow connections from outside the computer wey e dey run on.
> You fit fix dis with one [`mosquitto.conf` config file](https://www.mosquitto.org/man/mosquitto-conf-5.html) wey get dis:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Assignment

[Compare MQTT wit oda communication protocols, show how dem similar and different](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->