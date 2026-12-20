# Make sensor start fruit quality detection

![Sketchnote wey show overview of dis lesson](../../../../../translated_images/pcm/lesson-18.92c32ed1d354caa5.webp)

> Sketchnote na by [Nitya Narasimhan](https://github.com/nitya). Click di image make e big pass.

## Quiz before lecture

[Quiz before lecture](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/35)

## Introduction

IoT application no be just one device wey dey collect data send am go cloud. Most times, na plenty devices dey work together to collect data from di physical world with sensors, make decisions based on di data, and interact back wit di physical world through actuators or visualizations.

For dis lesson, you go learn more about how to design complex IoT applications, join plenty sensors and cloud services together to analyze and store data, and show response through an actuator. You go learn how to design prototype system to control fruit quality, including how to use proximity sensors to start di IoT application, and wetin di architecture of dis prototype go look like.

For dis lesson we go cover:

* [Design complex IoT applications](#architect-complex-iot-applications)
* [Design system to control fruit quality](#design-a-fruit-quality-control-system)
* [Start fruit quality checking from sensor](#trigger-fruit-quality-checking-from-a-sensor)
* [Data wey fruit quality detector dey use](#data-used-for-a-fruit-quality-detector)
* [Use developer devices to simulate plenty IoT devices](#using-developer-devices-to-simulate-multiple-iot-devices)
* [Move go production](#moving-to-production)

> 🗑 Dis na di last lesson for dis project, so after you don finish dis lesson and di assignment, no forget to clean up your cloud services. You go need di services to finish di assignment, so make sure say you finish am first.
>
> Check [di guide to clean up your project](../../../clean-up.md) if you need instructions on how to do am.

## Design complex IoT applications

IoT applications get plenty components. Dis include different kinds of things and different kinds of internet services.

We fit describe IoT applications as *things* (devices) wey dey send data wey dey create *better understanding*. Dis *better understanding* dey create *actions* to improve business or process. One example na engine (di thing) wey dey send temperature data. Dem dey use dis data check whether di engine dey work as dem expect (di better understanding). Dem dey use di better understanding to arrange di engine maintenance schedule ahead of time (di action).

* Different things dey collect different kinds of data.
* IoT services dey give better understanding from di data, sometimes adding data from other sources join am.
* Dis better understanding dey lead to actions, including controlling actuators for devices or showing data.

### Example IoT architecture

![Example IoT architecture](../../../../../translated_images/pcm/iot-reference-architecture.2278b98b55c6d4e8.webp)

Di diagram wey dey above show one example IoT architecture.

> 🎓 One *example architecture* na architecture example wey you fit use as reference when you dey design new systems. For dis case, if you dey build new IoT system, you fit follow di example architecture and replace di devices and services with your own where e make sense.

* **Things** na devices wey dey collect data from sensors, maybe dem dey work with edge services to understand di data, like image classifiers wey dey understand image data. Di devices dey send di data go IoT service.
* **Insights** fit come from serverless applications, or from analytics wey dem run on stored data.
* **Actions** fit be commands wey dem send go devices, or showing data wey go help people make decisions.

![Example IoT architecture](../../../../../translated_images/pcm/iot-reference-architecture-azure.0b8d2161af924cb1.webp)

Di diagram wey dey above show some of di components and services we don cover for dese lessons, and how dem dey connect for one example IoT architecture.

* **Things** - you don write device code to collect data from sensors and analyze images with Custom Vision wey dey run both for cloud and edge device. Dem send dis data go IoT Hub.
* **Insights** - you don use Azure Functions to respond to messages wey dem send go IoT Hub, and store data for Azure Storage make dem analyze am later.
* **Actions** - you don control actuators based on decisions wey dem make for cloud and commands wey dem send go devices, and you don show data with Azure Maps.


✅ Think about other IoT devices wey you don use, like smart home appliances. Which things, insights and actions dey involved for di device and im software?

You fit scale up or down dis pattern as you need, by adding more devices and services.

### Data and security

As you dey define di architecture of your system, you need to always think about data and security.

* Wetin data your device dey send and receive?
* How you suppose secure and protect di data?
* How you suppose control who fit access di device and cloud service?

✅ Think about data security for any IoT devices wey you get. How much of di data na personal and suppose remain private, both as dem dey send am and when dem store am? Which data dem no suppose store?

## Design system to control fruit quality

Make we now use dis idea of things, insights and actions for our fruit quality detector to design bigger application from beginning to end.

Imagine say dem give you work to build fruit quality detector wey dem go use for processing plant. Fruit dey move for conveyor belt, where workers dey spend time check am by hand and remove any unripe fruit as e arrive. To reduce cost, di plant owner want automated system.

✅ One trend wey dey happen as IoT dey grow (and technology in general) na say machines dey replace manual jobs. Do some research: How many jobs dem estimate say IoT go make people lose? How many new jobs people go create by building IoT devices?

You need build system wey go detect fruit as e reach di conveyor belt, take photo of am, and check am with AI model wey dey run for edge. Dem go send di results go cloud to store am, and if di fruit never ripe, dem go send notification so dem fit remove am.

|   |   |
| - | - |
| **Things** | Detector wey dey find fruit as e reach di conveyor belt<br>Camera wey go take photo and classify di fruit<br>Edge device wey dey run di classifier<br>Device wey go notify people about unripe fruit |
| **Insights** | Decide to check whether di fruit don ripe<br>Store di results of di ripeness classification<br>Find out whether dem need alert people about unripe fruit |
| **Actions** | Send command to device to take photo of di fruit and check am with image classifier<br>Send command to device to alert people say di fruit never ripe |

### Make prototype of your application

![Example IoT architecture for checking fruit quality](../../../../../translated_images/pcm/iot-reference-architecture-fruit-quality.cc705f121c3b6fa7.webp)

Di diagram wey dey above show example architecture for dis prototype application.

* IoT device wey get proximity sensor dey detect when fruit arrive. E send message go cloud to report say e don detect fruit.
* Serverless application for cloud dey send command go another device to take photo and classify di image.
* IoT device wey get camera dey take picture and send am go image classifier wey dey run for edge. Dem go then send di results go cloud.
* Serverless application for cloud dey store dis information make dem analyze am later to find out wetin percentage of di fruit never ripe. If di fruit never ripe, e send command go another IoT device to alert factory workers with LED.

> 💁 Dem fit build dis whole IoT application as one device, with all di logic to start image classification and control di LED built inside. E fit use IoT Hub only to track how many unripe fruits dem detect and configure di device. For dis lesson, dem don expand am to show di ideas behind large-scale IoT applications.

For di prototype, you go build all dis on one device. If you dey use microcontroller, you go use separate edge device to run di image classifier. You don already learn most of di things wey you go need to build dis.

## Start fruit quality checking from sensor

Di IoT device need some kind of trigger to show when fruit ready for classification. One way to trigger am na to measure when di fruit don reach di correct place for conveyor belt, by measuring di distance to a sensor.

![Proximity sensors dey send laser beams go objects like bananas and measure how long e take before di beam bounce back](../../../../../translated_images/pcm/proximity-sensor.f5cd752c77fb62fe.webp)

You fit use proximity sensors to measure distance between di sensor and object. Dem dey usually send beam of electromagnetic radiation, like laser beam or infra-red light, then detect di radiation as e bounce off object. You fit use di time between when di laser beam go out and when di signal bounce back to calculate di distance to di sensor.

> 💁 You don probably use proximity sensors without knowing. Most smartphones go turn off di screen when you hold dem near your ear, so your earlobe no go end di call by mistake. E dey work with proximity sensor, wey dey detect object close to di screen during call and disable touch until di phone don move far enough.

### Task - start fruit quality detection with distance sensor

Follow di correct guide to use proximity sensor to detect object with your IoT device:

* [Arduino - Wio Terminal](wio-terminal-proximity.md)
* [Single-board computer - Raspberry Pi](pi-proximity.md)
* [Single-board computer - Virtual device](virtual-device-proximity.md)

## Data wey fruit quality detector dey use

Di prototype fruit detector get plenty components wey dey communicate with each other.

![Di components wey dey communicate with each other](../../../../../translated_images/pcm/fruit-quality-detector-message-flow.adf2a65da8fd8741.webp)

* Proximity sensor wey dey measure distance to fruit and send am go IoT Hub
* Command wey dey come from IoT Hub go camera device to control di camera
* Results of image classification wey dem dey send go IoT Hub
* Command wey dey come from IoT Hub go di device with LED to control LED and alert people when di fruit never ripe

E good to define di structure of dese messages before you start building di application.

> 💁 Almost every developer wey get plenty experience don spend hours, days, or even weeks during their career trying to find bugs wey differences between di data wey dem send and di data wey dem expect cause.

For example - if you dey send temperature information, how you go define di JSON? You fit get field wey dem call `temperature`, or you fit use di common abbreviation `temp`.

```json
{
    "temperature": 20.7
}
```

compare am with:

```json
{
    "temp": 20.7
}
```

You still need think about units - temperature dey use °C or °F? If you dey measure temperature with consumer device and dem change di display units, you need make sure say di units wey dem send go cloud remain di same.

✅ Do some research: How unit problems cause $125 million Mars Climate Orbiter to crash?

Think about di data wey dem dey send for fruit quality detector. How you go define each message? Where you go analyze di data and make decisions about which data to send?

For example - start image classification with proximity sensor. Di IoT device dey measure distance, but where dem dey make di decision? Na di device dey decide say di fruit don near enough and send message to tell IoT Hub to start classification? Or e dey send distance measurements and allow IoT Hub to decide?

Di answer to questions like dis na - e depend. Every use case dey different, na why as IoT developer you need understand di system wey you dey build, how people dey use am, and di data wey dem dey detect.

* If dem make di decision for IoT Hub, you need send plenty distance measurements.
* If you send too many messages, e go increase di cost of IoT Hub and di bandwidth wey your IoT devices need (especially for factory wey get millions of devices). E fit also make your device slow.
* If you make di decision on di device, you go need give people way to configure di device and fine-tune di machine.

## Use developer devices to simulate plenty IoT devices

To build your prototype, you go need your IoT dev kit to act like plenty devices, send telemetry and respond to commands.

### Simulate plenty IoT devices on Raspberry Pi or virtual IoT hardware

When you dey use single-board computer like Raspberry Pi, you fit run plenty applications at di same time. Dis mean say you fit simulate plenty IoT devices by creating plenty applications, one for each 'IoT device'. For example, you fit make each device one separate Python file and run dem for different terminal sessions.

> 💁 Remember say some hardware no go work if plenty applications dey access am at di same time.

### Simulate plenty devices on microcontroller

E more complicated to simulate plenty devices with microcontrollers. Unlike single-board computers, you no fit run plenty applications at di same time. You must put all di logic for all di separate IoT devices inside one application.

Some suggestions to make dis process easier na:

* Create one or more classes for each IoT device — for example, classes wey dem call `DistanceSensor`, `ClassifierCamera`, `LEDController`. Each one fit get im own `setup` and `loop` methods wey di main `setup` and `loop` functions go call.
* Handle commands for one place, then direct dem go di correct device class as e dey need.
* For di main `loop` function, you go need think about di timing for each different device. For example, if you get one device class wey need to process every 10 seconds, and another one wey need to process every 1 second, then for your main `loop` function use 1-second delay. Every `loop` call go trigger di correct code for di device wey need to process every second, and use counter to count each loop, process di other device when di counter reach 10 (then reset di counter afterwards).

## Move go production

Di prototype go form di foundation for di final production system. Some of di differences when you move go production fit be:

* Ruggedized components — use hardware wey dem design to withstand noise, heat, vibration and stress for factory.
* Use internal communications — some components go communicate directly, so dem no need pass through di cloud, and dem go only send data go di cloud to store am. How dem go do am depend on di factory setup, either with direct communications or by running part of di IoT service for di edge with gateway device.
* Configuration options — every factory and use case dey different, so dem go need make di hardware configurable. For example, di proximity sensor fit need detect different fruit from different distances. Instead of hard coding di distance wey go trigger di classification, you go want make person fit configure am through di cloud, for example, by using device twin
* Automated fruit removal — instead of LED to alert say fruit never ripe, automated devices go remove am.

✅ Do small research: For which other ways production devices go different from developer kits?

---

## 🚀 Challenge

For dis lesson, you don learn some concepts wey you need know about how to design an IoT system. Think about di projects wey you do before. How dem go fit into di reference architecture wey dey show above?

Choose one of di projects wey you don do so far, then think about how to design more complicated solution wey bring together multiple capabilities beyond wetin di projects cover. Draw di architecture and think about all di devices and services wey you go need.

For example — vehicle tracking device wey combine GPS with sensors to monitor things like temperature inside refrigerated truck, when di engine dey on and off, and di driver identity. Which devices dey involved, which services dey involved, wetin be di data wey dem dey transmit, and wetin be di security and privacy things to consider?

## Quiz after lecture

[Quiz after lecture](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/36)

## Review and study by yourself

* Read more about IoT architecture for di [Azure IoT reference architecture documentation for Microsoft docs](https://docs.microsoft.com/azure/architecture/reference-architectures/iot?WT.mc_id=academic-17441-jabenn)
* Read more about device twins for di [understand and use device twins for IoT Hub documentation for Microsoft docs](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-device-twins?WT.mc_id=academic-17441-jabenn)
* Read about OPC-UA, machine-to-machine communication protocol wey dem dey use for industrial automation, for di [OPC-UA page for Wikipedia](https://wikipedia.org/wiki/OPC_Unified_Architecture)

## Assignment

[Build fruit quality detector](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->