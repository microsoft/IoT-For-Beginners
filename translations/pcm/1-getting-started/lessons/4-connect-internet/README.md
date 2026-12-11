# Connect your device to Internet

![Sketchnote wey show wetin dis lesson cover](../../../../../translated_images/pcm/lesson-4.7344e074ea68fa54.webp)

> Sketchnote na work by [Nitya Narasimhan](https://github.com/nitya). Click di image make e big pass.

Dem teach dis lesson as part of di [Hello IoT series](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) wey come from [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Dem teach di lesson as 2 videos - one-hour lesson, and one-hour office hour wey go deep into some parts of di lesson and answer questions.

[![Lesson 4: Connect your Device to Internet](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Lesson 4: Connect your Device to Internet - Office hours](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Click di images wey dey above to watch di videos

## Quiz before di lecture

[Quiz before di lecture](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Introduction

Di **I** for IoT mean **Internet** - di cloud connection and services wey make plenty features of IoT devices possible, from collecting measurements from sensors wey connect to di device, to sending messages to control di actuators. IoT devices usually connect to one cloud IoT service with standard communication protocol, and dat service connect to di rest of your IoT application, from AI services wey dey make smart decisions about your data, to web apps for control or reporting.

> 🎓 Data wey sensors collect and send go cloud na telemetry.

IoT devices fit receive messages from di cloud. Many times, di messages get commands inside - dat is, instructions to do one action either inside di device (like reboot or update firmware), or by using an actuator (like switching on light).

Dis lesson introduce some communication protocols wey IoT devices fit use to connect to cloud, and di kinds of data wey dem fit send or receive. You go also try dem both yourself, adding Internet control to your nightlight, and moving di LED control logic go 'server' code wey dey run for your computer.

For dis lesson we go cover:

* [Communication protocols](#communication-protocols)
* [Message Queueing Telemetry Transport (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetry](#telemetry)
* [Commands](#commands)

## Communication protocols

Plenti popular communication protocols dey wey IoT devices dey use to communicate with Internet. Di most popular ones dey based on publish/subscribe messaging wey dey pass through one kind broker. Di IoT devices connect to di broker, publish telemetry and subscribe to commands. Di cloud services too connect to di broker, subscribe to all telemetry messages and publish commands either to particular devices or groups of devices.

![IoT devices connect to broker, publish telemetry and subscribe to commands. Cloud services connect to di broker, subscribe to all telemetry and send commands to particular devices.](../../../../../translated_images/pcm/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT na di most popular communication protocol for IoT devices, and dis lesson go cover am. Other protocols include AMQP and HTTP/HTTPS.

## Message Queueing Telemetry Transport (MQTT)

[MQTT](http://mqtt.org) na lightweight, open standard messaging protocol wey fit send messages between devices. Dem design am for 1999 to monitor oil pipelines, before IBM release am as open standard 15 years later.

MQTT get one broker and plenty clients. All clients connect to di broker, and di broker route messages go di clients wey need am. Dem dey route messages with named topics, instead of sending dem straight to one client. Client fit publish to one topic, and any clients wey subscribe to dat topic go receive di message.

![IoT device wey dey publish telemetry for di /telemetry topic, and di cloud service wey subscribe to dat topic](../../../../../translated_images/pcm/mqtt.cbf7f21d9adc3e17.webp)

✅ Do small research. If you get plenty IoT devices, how you fit make sure say your MQTT broker fit handle all di messages?

### Connect your IoT device to MQTT

Di first part of adding Internet control to your nightlight na to connect am to MQTT broker.

#### Task

Connect your device to MQTT broker.

For dis part of di lesson, you go connect your IoT nightlight to Internet so you fit control am remotely. Later for dis lesson, your IoT device go send telemetry message through MQTT go one public MQTT broker with di light level, where some server code wey you go write go collect am. Dis code go check di light level and send command message back to di device, telling am to switch di LED on or off.

For real life, dem fit use dis kind setup to collect data from plenty light sensors before deciding to switch on lights for one place wey get plenty lights, like stadium. Dis fit stop di lights from coming on if na only one sensor cloud or bird cover, but di other sensors detect say light dey enough.

✅ Wetin other situations go need data from plenty sensors to check before sending commands?

Instead of dealing with di wahala of setting up MQTT broker as part of dis assignment, you fit use public test server wey dey run [Eclipse Mosquitto](https://www.mosquitto.org), an open-source MQTT broker. Anybody fit access dis test broker for [test.mosquitto.org](https://test.mosquitto.org), and you no need create account, so e good well-well for testing MQTT clients and servers.

> 💁 Dis test broker dey public and e no secure. Anybody fit dey listen to wetin you publish, so no use am for any data wey you need keep private

![Flow chart of di assignment wey show how dem read and check light levels, and control di LED](../../../../../translated_images/pcm/assignment-1-internet-flow.3256feab5f052fd2.webp)

Follow di step wey match below to connect your device to MQTT broker:

* [Arduino - Wio Terminal](wio-terminal-mqtt.md)
* [Single-board computer - Raspberry Pi/Virtual IoT device](single-board-computer-mqtt.md)

### Learn more about MQTT

Topics fit get levels arranged like hierarchy, and clients fit subscribe to different levels of di hierarchy with wildcards. For example, you fit send temperature telemetry messages to di `/telemetry/temperature` topic and humidity messages to di `/telemetry/humidity` topic, then subscribe to di `/telemetry/*` topic for your cloud app to receive both temperature and humidity telemetry messages.

Dem fit send messages with quality of service (QoS), wey dey decide how sure you fit be say di message go reach.

* At most once - dem send di message only once, and neither di client nor broker do anything extra to confirm say e reach (fire and forget).
* At least once - di sender go try send di message again plenty times until e receive confirmation (confirmed delivery).
* Exactly once - di sender and receiver do two-step handshake to make sure say dem receive only one copy of di message (guaranteed delivery).

✅ Which kind situations fit need guaranteed delivery message instead of fire and forget message?

Although dem call am Message Queueing (letters for MQTT), e no really support message queues. Dis mean say if client disconnect, then connect again, e no go receive messages wey dem send while e disconnect, except messages wey e don already start to process with di QoS process. Dem fit set retained flag on messages. If dem set am, di MQTT broker go store di last message wey dem send for one topic with dis flag, and send am to any clients wey subscribe to di topic later. Dis way, di clients go always get di latest message.

MQTT also get keep alive function wey dey check whether di connection still dey work during long time wey no message dey pass.

> 🦟 [Mosquitto from Eclipse Foundation](https://mosquitto.org) get free MQTT broker wey you fit run by yourself to experiment with MQTT, plus public MQTT broker wey you fit use test your code, wey dey hosted for [test.mosquitto.org](https://test.mosquitto.org).

MQTT connections fit dey public and open, or dem fit encrypt and secure dem with usernames and passwords, or certificates.

> 💁 MQTT dey communicate through TCP/IP, di same underlying network protocol wey HTTP dey use, but for different port. You fit also use MQTT through websockets to communicate with web apps wey dey run for browser, or when firewalls or other network rules dey block normal MQTT connections.

## Telemetry

Di word telemetry come from Greek roots wey mean to measure something from far. Telemetry na when dem collect data from sensors and send am go cloud.

> 💁 One of di first telemetry devices dem invent for France for 1874, and e dey send weather information and snow depth from Mont Blanc go Paris as e happen. E use physical wires because wireless technology no dey available that time.

Make we look again at di smart thermostat example from Lesson 1.

![Thermostat wey connect to Internet and use plenty room sensors](../../../../../translated_images/pcm/telemetry.21e5d8b97649d2eb.webp)

Di thermostat get temperature sensors to collect telemetry. Most likely, e go get one temperature sensor inside am, and e fit connect to plenty external temperature sensors through wireless protocol like [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

One example of telemetry data wey e fit send na:

| Name | Value | Description |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18°C | Temperature wey di thermostat's sensor wey dey inside am measure |
| `livingroom_temperature` | 19°C | Temperature wey remote temperature sensor measure. Dem give di sensor name `livingroom` to show which room e dey |
| `bedroom_temperature` | 21°C | Temperature wey remote temperature sensor measure. Dem give di sensor name `bedroom` to show which room e dey |

Di cloud service fit use dis telemetry data to decide which commands to send to control di heating.

### Send telemetry from your IoT device

Di next part of adding Internet control to your nightlight na to send di light level telemetry go MQTT broker through telemetry topic.

#### Task - send telemetry from your IoT device

Send light level telemetry go MQTT broker.

Dem dey send data encoded as JSON - short for JavaScript Object Notation, standard way to encode data as text with key/value pairs.

✅ If you never come across JSON before, you fit learn more about am for di [JSON.org documentation](https://www.json.org/).

Follow di step wey match below to send telemetry from your device go MQTT broker:

* [Arduino - Wio Terminal](wio-terminal-telemetry.md)
* [Single-board computer - Raspberry Pi/Virtual IoT device](single-board-computer-telemetry.md)

### Receive telemetry from MQTT broker

E no get any point to send telemetry if nobody dey di other end to listen for am. Something need to listen to di light level telemetry to process di data. Dis 'server' code na di kind code wey you go deploy to cloud service as part of bigger IoT application, but for here you go run di code locally for your computer (or for your Pi if na there you dey write your code directly). Di server code na Python app wey dey listen to telemetry messages with light levels through MQTT. Later for dis lesson, you go make am reply with command message wey get instructions to switch di LED on or off.

✅ Do small research: Wetin dey happen to MQTT messages if nobody dey listen?

#### Install Python and VS Code

If you never install Python and VS Code for your computer, you go need install both to write di server code. If you dey use virtual IoT device or you dey work on your Raspberry Pi, you fit skip dis step because dem suppose don install and set am up already.

##### Task - install Python and VS Code

Install Python and VS Code.

1. Install Python. Check di [Python downloads page](https://www.python.org/downloads/) for instructions on how to install di latest version of Python.

1. Install Visual Studio Code (VS Code). Na dis editor you go use write your virtual device code for Python. Check di [VS Code documentation](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) for instructions on how to install VS Code.

    > 💁 You fit use any Python IDE or editor for dis lessons if you get tool wey you prefer, but di lessons go give instructions based on using VS Code.

1. Install di VS Code Pylance extension. Dis na extension for VS Code wey dey provide support for Python language. Check di [Pylance extension documentation](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) for instructions on how to install dis extension for VS Code.

#### Set up Python virtual environment

One of di strong features of Python na di ability to install [pip packages](https://pypi.org) - na packages of code wey other people write and publish for Internet. You fit install pip package for your computer with one command, then use am for your code. You go use pip install package wey go help you communicate through MQTT.

By default, wen you install package, e dey available everywhere for your computer, and dis fit cause wahala wit package versions — like when one app depend on one version of package wey go stop to work after you install new version for another app. To avoid dis problem, you fit use one [Python virtual environment](https://docs.python.org/3/library/venv.html), wey be like copy of Python for one special folder. Wen you install pip packages, dem go install only inside dat folder.

##### Task - set up Python virtual environment

Set up Python virtual environment and install the MQTT pip packages.

1. For your terminal or command line, run dis command for any location wey you choose to create new directory and enter am:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Now run dis one to create virtual environment inside the `.venv` folder

    ```sh
    python3 -m venv .venv
    ```

    > 💁 You need to call `python3` directly to create the virtual environment, just in case say you get Python 2 installed together wit Python 3 (the latest version). If you get Python2 installed, calling `python` go use Python 2 instead of Python 3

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

    > 💁 Run dese commands from the same place wey you run the command to create the virtual environment. You no go ever need enter inside the `.venv` folder; always run the activate command and any commands to install packages or run code from the folder wey you dey when you create the virtual environment.

1. Once you don activate the virtual environment, the default `python` command go run the Python version wey you use create the virtual environment. Run dis one to check the version:

    ```sh
    python --version
    ```

    The output go look similar to dis:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Use Python version wey still get support. Paho-MQTT 2 need Python 3.7 or newer. If your Python old pass, install version wey get support and create this virtual environment again.

1. Run dese commands to install pip package for [Paho-MQTT](https://pypi.org/project/paho-mqtt/), one popular MQTT library.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Dis pip package go install only inside the virtual environment, and e no go dey available outside am.

#### Write the server code

You fit write the server code for Python now.

##### Task - write the server code

Write the server code.

1. For your terminal or command line, run dis command inside the virtual environment to create Python file wey dem call `app.py`:

    * For Windows run:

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

1. Wen VS Code start, e go activate the Python virtual environment. You go see am for the bottom status bar:

    ![VS Code wey dey show the selected virtual environment](../../../../../translated_images/pcm/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. If VS Code Terminal don dey run wen VS Code start, the virtual environment no go don activate inside am. The easiest thing na to close the terminal wit the **Kill the active terminal instance** button:

    ![VS Code Kill the active terminal instance button](../../../../../translated_images/pcm/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Start new VS Code Terminal by selecting *Terminal -> New Terminal, or press `` CTRL+` ``. The new terminal go load the virtual environment, and the command to activate am go show for the terminal. The name of the virtual environment (`.venv`) go still show for the prompt:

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

    Change `<ID>` for line 6 to the unique ID wey you use wen you create your device code.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. From VS Code terminal, run dis one to start your Python app:

    ```sh
    python app.py
    ```

    The app go start to listen for messages from the IoT device.

1. Make sure say your device dey run and dey send telemetry messages. Change the light levels wey your physical or virtual device dey detect. The messages wey dey come in go print for the terminal.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    The app.py file wey dey inside nightlight virtual environment must dey run so the app.py file wey dey inside nightlight-server virtual environment go fit receive the messages wey dem dey send.

> 💁 You fit find dis code inside the [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) folder.

### How often telemetry suppose dey sent?

One important thing to think about with telemetry na how often to measure and send the data. The answer be — e depend. If you measure often, you fit respond faster to changes for the measurements, but you go use more power, more bandwidth, create more data, and need more cloud resources to process am. You need measure often enough, but no too often.

For thermostat, measuring every few minutes fit pass enough, because temperature no dey change often. If you measure only once a day, you fit end up heating your house for night temperature during the middle of sunny day. But if you measure every second, you go get thousands of temperature measurements wey repeat for nothing, and dem go use the users' Internet speed and bandwidth (wey fit cause problem for people wey get limited bandwidth plans), use more power — wey fit be problem for battery-powered devices like remote sensors — and increase the cost of the provider's cloud computing resources to process and store dem.

If you dey monitor data around machine for factory, and the machine fit cause serious damage and millions of dollars in lost revenue if e fail, e fit be necessary to measure several times every second. E better to waste bandwidth than miss telemetry wey show say dem need stop and fix machine before e spoil.

> 💁 For dis kind situation, you fit consider using edge device to process the telemetry first, so you no go depend too much on the Internet.

### Connection loss

Internet connections no always reliable, and outage dey happen often. Wetin IoT device suppose do for dis kind situation — e suppose lose the data, or store am until connection come back? Again, the answer be say e depend.

For thermostat, dem fit probably throw away the data as soon as dem take new temperature measurement. The heating system no care say the temperature be 20.5°C twenty minutes ago if e don reach 19°C now. Na the temperature now go decide whether the heating suppose dey on or off.

For machinery, you fit want keep the data, especially if dem dey use am to look for trends. Some machine learning models fit detect unusual things for data streams by checking data from one set period (like the last hour) and finding data wey no follow the normal pattern. Dem dey use dis often for predictive maintenance, to look for signs say something fit spoil soon, so you fit repair or replace am before e happen. You fit want make every piece of telemetry from machine dey sent so dem fit process am to detect unusual things. So once the IoT device fit connect again, e go send all the telemetry wey e create during the Internet outage.

People wey design IoT devices suppose also think about whether person fit use the device during Internet outage or loss of signal because of where e dey. Smart thermostat suppose fit make some limited decisions to control heating if e no fit send telemetry to the cloud because of outage.

[![Dis Ferrari stop to work because person try upgrade am underground, where cell reception no dey](../../../../../translated_images/pcm/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

For MQTT to handle connection loss, the device and server code go need make sure say messages dey delivered if e necessary. For example, dem fit require make every message wey dem send get another message in reply for reply topic. If no reply come, dem fit queue the messages by hand to send again later.

## Commands

Commands na messages wey cloud dey send to device to tell am make e do something. Most times, dis one mean say e go give some kind output through an actuator, but e fit also be instruction for the device itself, like to restart or collect extra telemetry and send am back as reply to the command.

![Internet-connected thermostat wey receive command to turn on the heating](../../../../../translated_images/pcm/commands.d6c06bbbb3a02cce.webp)

Thermostat fit receive command from the cloud to turn on the heating. Based on telemetry data from all the sensors, if the cloud service decide say the heating suppose dey on, e go send the command wey dey needed.

### Send commands to the MQTT broker

The next step for our Internet-controlled nightlight na make the server code send command back to the IoT device to control the light based on the light levels wey e detect.

1. Open the server code for VS Code

1. Add dis line after the declaration of the `client_telemetry_topic` to define the topic wey go carry commands:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Add dis code for the end of the `handle_telemetry` function:

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Dis one dey send JSON message to the command topic with the value of `led_on` set to true or false, depending on whether the light level dey below 300 or not. If the light level dey below 300, e go send true to tell the device make e turn on the LED.

1. Run the code like before

1. Change the light levels wey your physical or virtual device dey detect. The messages wey dey come in and commands wey dem dey send go show for the terminal:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Dem dey send the telemetry and commands on one topic each. Dis mean say telemetry from plenty devices go show for the same telemetry topic, and commands to plenty devices go show for the same commands topic. If you want send command to one particular device, you fit use different topics with unique device ID for the name, like `/commands/device1`, `/commands/device2`. That way, one device fit listen for messages wey concern only am.

> 💁 You fit find dis code inside the [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) folder.

### Handle commands for the IoT device

Now wey the server don dey send commands, you fit add code to the IoT device to handle dem and control the LED.

Follow the correct step below to listen for commands from the MQTT broker:

* [Arduino - Wio Terminal](wio-terminal-commands.md)
* [Single-board computer - Raspberry Pi/Virtual IoT device](single-board-computer-commands.md)

Once you don write and run dis code, try changing the light levels. Watch the output from the server and device, and watch the LED as you dey change the light levels.

### Connection loss

Wetin cloud service suppose do if e need send command to IoT device wey no dey online? Again, the answer be say e depend.

If the latest command replace an earlier one, dem fit probably ignore the earlier commands. If cloud service send command to turn on the heating, then send another command to turn am off, dem fit ignore the on command and no send am again.

If dem need process the commands in order, like move robot arm up, then close the grabber, dem need send dem in order once connection come back.

✅ If e necessary, how device or server code fit make sure say dem always send and handle commands in order over MQTT?

---

## 🚀 Challenge

For the last three lessons, the challenge na to list as many IoT devices as you fit find for your home, school, or workplace, decide whether dem use microcontrollers or single-board computers, or even mix of both, and think about the sensors and actuators wey dem dey use.

For dese devices, think about the kind messages wey dem fit send or receive. Wetin telemetry dem dey send? Wetin messages or commands dem fit receive? You think say dem secure?

## Quiz after lecture

[Quiz after lecture](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Review & Self Study

Read more about MQTT for the [MQTT Wikipedia page](https://wikipedia.org/wiki/MQTT).

Try run an MQTT broker by yourself using [Mosquitto](https://www.mosquitto.org) and connect to am from your IoT device and server code.

> 💁 Tip - by default, Mosquitto no dey allow anonymous connections (wey mean say na to connect without username and password), and e no dey allow connections from outside the computer wey e dey run on.
> You fit fix this with one [`mosquitto.conf` config file](https://www.mosquitto.org/man/mosquitto-conf-5.html) wey get this:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Assignment

[Compare MQTT with other communication protocols, see how dem resemble and differ](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->