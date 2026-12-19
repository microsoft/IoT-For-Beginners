# Automatic plant watering

![Overview of dis lesson for sketchnote](../../../../../translated_images/pcm/lesson-7.30b5f577d3cb8e03.webp)

> Sketchnote na by [Nitya Narasimhan](https://github.com/nitya). Click di image make e big pass.

Dem teach dis lesson as part of di [IoT for Beginners Project 2 - Digital Agriculture series](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) wey come from [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Automatic plant watering wey IoT power](https://img.youtube.com/vi/g9FfZwv9R58/0.jpg)](https://youtu.be/g9FfZwv9R58)

## Quiz before lesson

[Quiz before lesson](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/13)

## Introduction

For di last lesson, you learn how to check soil moisture. For dis lesson, you go learn how to build di main parts of automatic watering system wey dey respond to soil moisture. You go still learn about timing—how sensors fit take small time before dem respond to changes, and how actuators fit take time to change di properties wey sensors dey measure.

For dis lesson, we go cover:

* [Control high-power devices from low-power IoT device](#control-high-power-devices-from-a-low-power-iot-device)
* [Control relay](#control-a-relay)
* [Control your plant through MQTT](#control-a-relay)
* [Sensor and actuator timing](#sensor-and-actuator-timing)
* [Add timing to your plant control server](#add-timing-to-your-plant-control-server)

## Control high-power devices from low-power IoT device

IoT devices dey use low voltage. Even though dis one dey enough for sensors and low-power actuators like LEDs, e too low to control bigger hardware, like water pump wey dem dey use for irrigation. Even small pumps wey you fit use for houseplants dey draw too much current for IoT dev kit and go burn di board.

> 🎓 Current, wey dem dey measure for Amps (A), na di amount of electricity wey dey flow through circuit. Voltage na di push, current na how much dem dey push. You fit read more about current for di [electric current page for Wikipedia](https://wikipedia.org/wiki/Electric_current).

Di solution na to connect pump to external power supply, then use actuator switch di pump on, like how you go switch on light. E need small power (wey come as energy from your body) make your finger flip switch, and dis one connect di light to mains electricity wey dey run at 110v/240v.

![Light switch dey turn power on for light](../../../../../translated_images/pcm/light-switch.760317ad6ab8bd6d.webp)

> 🎓 [Mains electricity](https://wikipedia.org/wiki/Mains_electricity) mean di electricity wey national infrastructure dey deliver to homes and businesses for many parts of di world.

✅ IoT devices fit usually provide 3.3V or 5V, with current wey no reach 1 amp (1A) current. Compare am with mains electricity, wey mostly dey at 230V (120V for North America and 100V for Japan), and fit provide power for devices wey dey draw 30A.

Different actuators fit do dis, including mechanical devices wey you fit attach to existing switches so dem go act like finger wey dey turn dem on. Relay na di most popular one.

### Relays

Relay na electromechanical switch wey dey change electrical signal to mechanical movement wey dey turn on switch. Electromagnet na di main part of relay.

> 🎓 [Electromagnets](https://wikipedia.org/wiki/Electromagnet) na magnets wey dey form when electricity pass through coil of wire. When dem turn on di electricity, di coil go become magnetized. When dem turn off di electricity, di coil go lose im magnetism.

![When electromagnet dey on, e dey create magnetic field wey dey turn on switch for di output circuit](../../../../../translated_images/pcm/relay-on.4db16a0fd6b66926.webp)

For relay, control circuit dey power di electromagnet. When di electromagnet dey on, e dey pull lever wey dey move switch, close two contacts and complete output circuit.

![When electromagnet dey off, e no dey create magnetic field, so e dey turn off switch for di output circuit](../../../../../translated_images/pcm/relay-off.c34a178a2960fecd.webp)

When control circuit dey off, di electromagnet dey turn off, release di lever and open di contacts, so e dey turn off di output circuit. Relays na digital actuators—a high signal go turn relay on, while low signal go turn am off.

Dem fit use di output circuit to power extra hardware, like irrigation system. Di IoT device fit turn on di relay, complete di output circuit wey dey power di irrigation system, and water go reach di plants. Di IoT device fit turn off di relay after dat, cut power to di irrigation system and turn off di water.

![Relay wey dey turn on pump wey dey send water to plant](../../../../../images/strawberry-pump.gif)

For di video above, dem turn on relay. LED for di relay dey light up to show say e dey on (some relay boards get LEDs to show whether di relay dey on or off), and power dey go to di pump, turn am on and pump water enter plant.

> 💁 Dem fit still use relays to switch between two output circuits instead of turning one on and off. As di lever dey move, e dey move switch from completing one output circuit to completing another one, and dem usually dey share one power connection or ground connection.

✅ Do small research: Different types of relays dey, and dem get differences, like whether di control circuit dey turn di relay on or off when dem apply power, or whether e get more than one output circuit. Find out about these different types.

When di lever dey move, you fit usually hear am touch di electromagnet with one clear click sound.

> 💁 Dem fit wire relay so say when e make connection, e go actually cut power to di relay and turn am off. Dis one go then send power to di relay make e turn on again, and so on. E mean say di relay go dey click very fast and make buzzing sound. Na so some of di first buzzers wey dem use for electric doorbells dey work.

### Relay power

Di electromagnet no need plenty power to activate and pull di lever; IoT dev kit fit control am with 3.3V or 5V output. Di output circuit fit carry much more power, depending on di relay, including mains voltage or even higher power levels for industrial use. Dis way, IoT Dev kit fit control irrigation system, from small pump for one plant to massive industrial system for whole commercial farm.

![Grove relay wey show and label di control circuit, output circuit and relay](../../../../../translated_images/pcm/grove-relay-labelled.293e068f5c3c2a19.webp)

Di image above show Grove relay. Di control circuit dey connect to IoT device and dey turn di relay on or off with 3.3V or 5V. Di output circuit get two terminals; either one fit be power or ground. Di output circuit fit handle up to 250V at 10A, wey dey enough for different devices wey use mains power. You fit get relays wey fit handle even higher power levels.

![Pump wey dem wire through relay](../../../../../translated_images/pcm/pump-wired-to-relay.66c5cfc0d8918990.webp)

For di image above, power dey reach pump through relay. One red wire dey connect di +5V terminal of USB power supply to one terminal of di relay output circuit, and another red wire dey connect di other terminal of di output circuit to di pump. One black wire dey connect di pump to ground on di USB power supply. When di relay turn on, e dey complete di circuit, send 5V to di pump and turn am on.

## Control relay

You fit control relay from your IoT Dev kit.

### Task - control relay

Follow di guide wey concern am to control relay with your IoT device:

* [Arduino - Wio Terminal](wio-terminal-relay.md)
* [Single-board computer - Raspberry Pi](pi-relay.md)
* [Single-board computer - Virtual device](virtual-device-relay.md)

## Control your plant through MQTT

So far, na di IoT device dey control your relay directly based on one soil moisture reading. For commercial irrigation system, dem go centralize di control logic. Dis go let am make watering decisions with data from different sensors, and make dem change any settings for one place. To simulate dis, you fit control di relay through MQTT.

### Task - control di relay through MQTT

1. Add di MQTT libraries wey concern am/pip packages and code to your `soil-moisture-sensor` project make e connect to MQTT. Name di client ID as `soilmoisturesensor_client` wey your ID dey before am.

    > ⚠️ If you need am, you fit check [di instructions for connecting to MQTT for project 1, lesson 4](../../../1-getting-started/lessons/4-connect-internet/README.md#connect-your-iot-device-to-mqtt).

1. Add di device code wey concern am to send telemetry with di soil moisture settings. For di telemetry message, name di property `soil_moisture`.

    > ⚠️ If you need am, you fit check [di instructions for sending telemetry to MQTT for project 1, lesson 4](../../../1-getting-started/lessons/4-connect-internet/README.md#send-telemetry-from-your-iot-device).

1. Create some local server code inside folder wey dem call `soil-moisture-sensor-server`. Name di property for di command message `relay_on`, and set di client ID as `soilmoisturesensor_server` wey your ID dey before am. Keep di same structure as di server code wey you write for project 1, lesson 4, because you go add more things to dis code later for dis lesson.

    > ⚠️ If you need am, you fit check [di instructions for sending telemetry to MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#write-the-server-code) and [sending commands through MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#send-commands-to-the-mqtt-broker) for project 1, lesson 4.

1. Add di device code wey concern am to control di relay from commands wey e receive, using di `relay_on` property from di message. Send true for `relay_on` if di `soil_moisture` pass 450; if no, send false, just as di logic wey you add for di IoT device earlier.

    > ⚠️ If you need am, you fit check [di instructions for responding to commands from MQTT for project 1, lesson 4](../../../1-getting-started/lessons/4-connect-internet/README.md#handle-commands-on-the-iot-device).

> 💁 You fit find dis code inside di [code-mqtt](../../../../../2-farm/lessons/3-automated-plant-watering/code-mqtt) folder.

Make sure say di code dey run for your device and local server. Test am by changing soil moisture levels: either change di values wey virtual sensor dey send, or change di soil moisture by adding water or removing di sensor from di soil.

## Sensor and actuator timing

For lesson 3, you build nightlight—LED wey dey turn on as soon as light sensor detect say light level don low. Di light sensor detect changes for light levels instantly, and di device fit respond quickly; di only limit na how long di delay inside di `loop` function or `while True:` loop go take. As IoT developer, you no fit always depend on feedback loop wey dey respond so fast.

### Timing for soil moisture

If you use physical sensor for di last lesson about soil moisture, you for notice say e take some seconds before di soil moisture reading drop after you water your plant. No be because di sensor dey slow, but because water need time to soak through di soil.

> 💁 If you water too close to di sensor, you fit see di reading drop quickly, then rise again. Na because water wey dey near di sensor dey spread through di rest of di soil, so soil moisture near di sensor dey reduce.

![Soil moisture reading of 658 no change while dem dey water; e only drop to 320 after watering, when water don soak through di soil](../../../../../translated_images/pcm/soil-moisture-travel.a0e31af222cf1438.webp)

For di diagram above, soil moisture reading show 658. Dem water di plant, but di reading no change straight away because di water never reach di sensor. Dem fit even finish watering before di water reach di sensor and di value drop to show di new moisture level.

If you dey write code to control irrigation system through relay based on soil moisture levels, you go need consider dis delay and add smarter timing to your IoT device.

✅ Take small time think about how you fit do dis.

### Control sensor and actuator timing

Imagine say dem give you task to build irrigation system for farm. Based on di soil type, dem don find say di best soil moisture level for di plants wey dem grow match analog voltage reading of 400-450.

You fit program di device just like nightlight: anytime di sensor read above 450, turn on relay to switch on pump. Di problem be say water dey take some time to move from di pump, through di soil, reach di sensor. Di sensor go stop di water when e detect level of 450, but di water level go continue to drop as di water wey pump don send dey soak through di soil. Di result na wasted water and risk of damage to roots.

✅ Remember—too much water fit harm plants as much as too little water, and e dey waste one precious resource.

Di solution wey better na to understand say time dey pass between when actuator switch on and when di property wey sensor dey read change. Dis mean say no be only sensor suppose wait small before e measure di value again; actuator sef need switch off small before di next sensor measurement happen.

How long relay suppose stay on each time? E better make you dey careful, switch relay on for short time, then wait make water soak enter soil, then check moisture level again. After all, you fit always switch am on again make e add more water, but you no fit comot water from soil.

> 💁 Dis kind timing control depend well-well on di IoT device wey you dey build, di property wey you dey measure, and di sensors and actuators wey you use.

![Strawberry plant wey pump dey connect to water, and relay dey control di pump. Di relay and soil moisture sensor wey dey inside di plant both connect to Raspberry Pi](../../../../../translated_images/pcm/strawberry-with-pump.b410fc72ac6aabad.webp)

For example, I get strawberry plant wey get soil moisture sensor and pump wey relay dey control. I don notice say when I add water, e dey take about 20 seconds before di soil moisture reading settle. Dis mean say I need switch off di relay and wait 20 seconds before I check di moisture level. I prefer make water no reach than make e too much—I fit always switch di pump on again, but I no fit comot water from di plant.

![Step 1, take measurement. Step 2, add water. Step 3, wait make water soak enter soil. Step 4, take measurement again](../../../../../translated_images/pcm/soil-moisture-delay.865f3fae206db01d.webp)

Dis mean say di best process go be watering cycle wey fit look like dis:

* Switch di pump on for 5 seconds
* Wait 20 seconds
* Check di soil moisture
* If di level still pass wetin I need, repeat di steps wey dey up

5 seconds fit too long for di pump, especially if di moisture level just small pass di level wey dem need. Di best way to know di timing wey you suppose use na to try am, then adjust am when you get sensor data, while you dey get feedback all di time. Dis fit even make di timing more exact, like to switch di pump on for 1s for every 100 wey soil moisture pass di level wey dem need, instead of fixed 5 seconds.

✅ Do some research: Any other timing matter wey you need consider? Dem fit water di plant any time soil moisture too low, or some time for di day dey good or bad to water plant?

> 💁 You fit also consider weather prediction when you dey control automatic watering systems for outdoor farming. If dem dey expect rain, you fit pause watering until rain don finish. By dat time, soil fit don wet reach make e no need watering; dis dey more efficient pass wasting water by watering just before rain.

## Add timing to your plant control server

Dem fit change di server code make e control when di watering cycle go happen, and wait make soil moisture level change. Na dis be server logic to control di relay timing:

1. Telemetry message don arrive
1. Check di soil moisture level
1. If e dey okay, no do anything. If di reading too high (wey mean say di soil moisture too low) den:
    1. Send command make relay switch on
    1. Wait for 5 seconds
    1. Send command make relay switch off
    1. Wait for 20 seconds make soil moisture level settle

Di watering cycle—from when telemetry message arrive reach when e ready to process soil moisture level again—dey take about 25 seconds. We dey send soil moisture level every 10 seconds, so one message fit arrive while server dey wait make soil moisture level settle, and dis fit start another watering cycle.

Two ways dey wey you fit use solve dis:

* Change di IoT device code make e dey send telemetry only every minute. Dis go make sure say watering cycle don finish before e send di next message
* Unsubscribe from telemetry while watering cycle dey happen

Di first option no always be good solution for big farms. Farmer fit want collect soil moisture level while dem dey water di soil for later analysis, for example to know how water dey flow for different parts of di farm, so dem fit target watering better. Di second option better—the code just dey ignore telemetry when e no fit use am, but di telemetry still dey available for other services wey fit subscribe to am.

> 💁 Na no be one device alone dey send IoT data to one service alone. Instead, plenty devices fit send data go broker, and plenty services fit listen to data from di broker. For example, one service fit listen to soil moisture data and save am for database make dem analyze am later. Another service fit also listen to di same telemetry to control irrigation system.

### Task - add timing to your plant control server

Update your server code make e run di relay for 5 seconds, then wait for 20 seconds.

1. Open di `soil-moisture-sensor-server` folder for VS Code if e never open. Make sure say virtual environment don activate.

1. Open di `app.py` file

1. Add dis code to di `app.py` file, under di imports wey dey there already:

    ```python
    import threading
    ```

    Dis statement dey import `threading` from Python libraries; threading dey allow Python run other code while e dey wait.

1. Add dis code before di `handle_telemetry` function wey dey handle telemetry messages wey server code receive:

    ```python
    water_time = 5
    wait_time = 20
    ```

    Dis one dey set how long relay go run for (`water_time`), and how long e go wait after dat before e check soil moisture (`wait_time`).

1. Add dis code below am:

    ```python
    def send_relay_command(client, state):
        command = { 'relay_on' : state }
        print("Sending message:", command)
        client.publish(server_command_topic, json.dumps(command))
    ```

    Dis code dey define function wey dem call `send_relay_command` wey dey send command through MQTT to control di relay. Dem dey create telemetry as dictionary, then change am to JSON string. Di value wey dem pass enter `state` dey determine whether relay suppose dey on or off.

1. After di `send_relay_code` function, add dis code:

    ```python
    def control_relay(client):
        print("Unsubscribing from telemetry")
        mqtt_client.unsubscribe(client_telemetry_topic)
    
        send_relay_command(client, True)
        time.sleep(water_time)
        send_relay_command(client, False)
    
        time.sleep(wait_time)
    
        print("Subscribing to telemetry")
        mqtt_client.subscribe(client_telemetry_topic)
    ```

    Dis one dey define function to control di relay based on di timing wey dem need. E start by unsubscribing from telemetry so dem no go process soil moisture messages while watering dey happen. Next, e send command make relay switch on. E then wait for di `water_time` before e send command make relay switch off. Last, e wait make soil moisture level settle for `wait_time` seconds. Then e subscribe to telemetry again.

1. Change di `handle_telemetry` function make e be like dis:

    ```python
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['soil_moisture'] > 450:
            threading.Thread(target=control_relay, args=(client,)).start()
    ```

    Dis code dey check soil moisture level. If e pass 450, di soil need watering, so e call di `control_relay` function. Dis function dey run for another thread, for background.

1. Make sure say your IoT device dey run, then run dis code. Change soil moisture level and watch wetin happen to di relay—it suppose switch on for 5 seconds, then stay off for at least 20 seconds. E go only switch on if soil moisture level no reach wetin dem need.

    ```output
    (.venv) ➜  soil-moisture-sensor-server ✗ python app.py
    Message received: {'soil_moisture': 457}
    Unsubscribing from telemetry
    Sending message: {'relay_on': True}
    Sending message: {'relay_on': False}
    Subscribing to telemetry
    Message received: {'soil_moisture': 302}
    ```

    One good way to test dis for simulated irrigation system na to use dry soil, then pour water by hand while relay dey on. Stop to pour when di relay switch off.

> 💁 You fit find dis code inside di [code-timing](../../../../../2-farm/lessons/3-automated-plant-watering/code-timing) folder.

> 💁 If you wan use pump build real irrigation system, you fit use [6V water pump](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html) with [USB terminal power supply](https://www.adafruit.com/product/3628). Make sure say di pump power connection go through di relay.

---

## 🚀 Challenge

You fit think of any other IoT or electrical devices wey get similar problem, where e dey take time before result from actuator reach sensor? You likely get some for your house or school.

* Wetin dem dey measure?
* How long e dey take before di property change after dem use actuator?
* E dey okay make di property change pass di level wey dem need?
* How dem fit bring am back to di level wey dem need if e necessary?

## Quiz after lecture

[Quiz after lecture](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/14)

## Review and study by yourself

* Read more about relays, including how dem use dem before for telephone exchanges, for di [relay Wikipedia page](https://wikipedia.org/wiki/Relay).

## Assignment

[Build watering cycle wey dey use water better](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->