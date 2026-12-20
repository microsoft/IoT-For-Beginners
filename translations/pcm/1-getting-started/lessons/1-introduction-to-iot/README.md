# Introduction to IoT

![Overview of dis lesson for sketchnote](../../../../../translated_images/pcm/lesson-1.2606670fa61ee904.webp)

> Sketchnote na by [Nitya Narasimhan](https://github.com/nitya). Click di image make e big pass.

Dem teach dis lesson as part of di [Hello IoT series](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) wey come from [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Dem teach di lesson for 2 videos - one lesson wey last 1 hour, and one office hour wey last 1 hour to explain some parts of di lesson well-well and answer questions.

[![Lesson 1: Introduction to IoT](https://img.youtube.com/vi/bVFfcYh6UBw/0.jpg)](https://youtu.be/bVFfcYh6UBw)

[![Lesson 1: Introduction to IoT - Office hours](https://img.youtube.com/vi/YI772q5v3yI/0.jpg)](https://youtu.be/YI772q5v3yI)

> 🎥 Click di images wey dey on top make you watch di videos

## Quiz before di lesson

[Quiz before di lesson](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/1)

## Introduction

Dis lesson go cover some introductory topics about Internet of Things, and show you how to set up your hardware.

For dis lesson we go cover:

* [Wetin be 'Internet of Things'?](#what-is-the-internet-of-things)
* [IoT devices](#iot-devices)
* [Set up your device](#set-up-your-device)
* [Where dem dey use IoT](#applications-of-iot)
* [Examples of IoT devices wey fit dey around you](#examples-of-iot-devices-you-may-have-around-you)

## Wetin be 'Internet of Things'?

Na [Kevin Ashton](https://wikipedia.org/wiki/Kevin_Ashton) coin di term 'Internet of Things' for 1999, to talk about connecting Internet to di physical world through sensors. Since dat time, dem don dey use di term to describe any device wey dey interact with di physical world around am, either by collecting data from sensors, or by making things happen for di real world through actuators (devices wey dey do things like switch on a switch or light an LED), and dem dey usually connect to other devices or Internet.

> **Sensors** dey collect information from di world, like measuring speed, temperature or location.
>
> **Actuators** dey turn electrical signals into things wey happen for di real world, like triggering a switch, switching on lights, making sounds, or sending control signals to other hardware, for example, to switch on a power socket.

IoT as technology area no be only devices - e also include cloud-based services wey fit process sensor data, or send requests to actuators wey connect to IoT devices. E also include devices wey no get Internet connection or no need am; dem dey often call dem edge devices. Na devices wey fit process sensor data and respond to am by demself, usually with AI models wey dem train for cloud.

IoT na technology field wey dey grow fast. Dem estimate say by di end of 2020, dem don deploy 30 billion IoT devices and connect dem to Internet. As we look to di future, dem estimate say by 2025, IoT devices go dey collect almost 80 zettabytes of data, or 80 trillion gigabytes. Na plenty data be dat!

![Graph wey show active IoT devices over time, as e rise from under 5 billion for 2015 reach over 30 billion for 2025](../../../../../images/connected-iot-devices.svg)

✅ Do small research: How much of di data wey IoT devices generate people dey really use, and how much dem dey waste? Why dem dey ignore so much data?

Dis data na di key to IoT success. To become successful IoT developer, you need understand di data wey you need collect, how to collect am, how to make decisions based on am, and how to use those decisions to interact with di physical world if e necessary.

## IoT devices

Di **T** for IoT mean **Things** - na devices wey dey interact with di physical world around dem, either by collecting data from sensors or making things happen for di real world through actuators.

Devices for production or commercial use, like fitness trackers for consumers, or controllers for industrial machines, na usually custom-made. Dem dey use custom circuit boards, and sometimes even custom processors, wey dem design to meet di needs of one particular task, whether na to make am small enough to fit for wrist, or strong enough to work for factory wey get high temperature, plenty stress or vibration.

As developer wey dey learn about IoT or dey create device prototype, you go need start with developer kit. Dem design these general-purpose IoT devices for developers to use, and dem often get features wey production device no go get, like external pins to connect sensors or actuators, hardware to support debugging, or extra resources wey go add unnecessary cost when dem dey manufacture plenty of dem.

These developer kits dey usually fall into two groups - microcontrollers and single-board computers. We go introduce dem here, and explain dem in more detail for di next lesson.

> 💁 You fit also see your phone as general-purpose IoT device, wey get sensors and actuators inside. Different apps dey use di sensors and actuators in different ways with different cloud services. You fit even find some IoT tutorials wey use phone app as IoT device.

### Microcontrollers

Microcontroller (wey dem dey also call MCU, short form of microcontroller unit) na small computer wey get:

🧠 One or more central processing units (CPUs) - di 'brain' of di microcontroller wey dey run your program

💾 Memory (RAM and program memory) - na where dem dey store your program, data and variables

🔌 Programmable input/output (I/O) connections - wey you fit use to communicate with external peripherals (connected devices) like sensors and actuators

Microcontrollers na usually low-cost computing devices. Di average price for dem wey people dey use for custom hardware don drop reach around US$0.50, and some devices dey cost as low as US$0.03. Developer kits fit start from just US$4, and di cost dey rise as you add more features. Di [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html), na microcontroller developer kit from [Seeed studios](https://www.seeedstudio.com) wey get sensors, actuators, WiFi and screen, e cost around US$30.

![One Wio Terminal](../../../../../translated_images/pcm/wio-terminal.b8299ee16587db9a.webp)

> 💁 When you dey search Internet for microcontrollers, take care when you search for di term **MCU** because plenty results go show about Marvel Cinematic Universe, no be microcontrollers.

Dem design microcontrollers so people go program dem to do limited number of very specific tasks, instead of making dem general-purpose computers like PCs or Macs. Apart from very specific situations, you no fit connect monitor, keyboard and mouse to dem and use dem for general-purpose tasks.

Microcontroller developer kits dey usually come with extra sensors and actuators wey dey on di board. Most boards go get one or more LEDs wey you fit program, plus other devices like standard plugs for adding more sensors or actuators through different manufacturers' ecosystems, or built-in sensors (usually di ones wey people like pass, like temperature sensors). Some microcontrollers get wireless connection inside, like Bluetooth or WiFi, or get extra microcontrollers on di board to add dis connection.

> 💁 People dey usually program microcontrollers with C/C++.

### Single-board computers

Single-board computer na small computing device wey get all di parts of complete computer inside one small board. Dem get specs wey near those of desktop or laptop PC or Mac, dem dey run full operating system, but dem small, use less power, and cost much less.

![One Raspberry Pi 4](../../../../../translated_images/pcm/raspberry-pi-4.fd4590d308c3d456.webp)

Raspberry Pi na one of di single-board computers wey people like pass.

Like microcontroller, single-board computers get CPU, memory and input/output pins, but dem get extra features like graphics chip wey allow you connect monitors, audio outputs, and USB ports to connect keyboards, mice and other standard USB devices like webcams or external storage. Dem dey store programs for SD cards or hard drives together with operating system, instead of memory chip wey dey built into di board.

> 🎓 You fit think of single-board computer as smaller, cheaper version of di PC or Mac wey you dey use read dis, plus GPIO (general-purpose input/output) pins wey you fit use to interact with sensors and actuators.

Single-board computers na computers wey get all di features, so you fit program dem with any language. People dey usually program IoT devices with Python.

### Hardware wey you fit choose for di rest of di lessons

All di lessons after dis one get assignments wey use IoT device to interact with di physical world and communicate with cloud. Each lesson support 3 device choices - Arduino (wey dey use Seeed Studios Wio Terminal), or single-board computer, either real device (one Raspberry Pi 4) or virtual single-board computer wey dey run for your PC or Mac.

You fit read about di hardware wey you need to finish all di assignments for di [hardware guide](../../../hardware.md).

> 💁 You no need buy any IoT hardware to finish di assignments; you fit do everything with virtual single-board computer.

Na you go choose which hardware to use - e depend on wetin you get for house or for your school, and which programming language you know or plan to learn. Both hardware types go use di same sensor ecosystem, so if you start with one, you fit change go di other one without replacing most of di kit. Di virtual single-board computer go be like learning with Raspberry Pi, and you fit use most of di code for Pi if you later get device and sensors.

### Arduino developer kit

If you wan learn how to develop microcontrollers, you fit do di assignments with Arduino device. You go need basic understanding of C/C++ programming, because di lessons go only teach code wey relate to Arduino framework, di sensors and actuators wey dem dey use, and di libraries wey dey communicate with cloud.

Di assignments go use [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn) together with di [PlatformIO extension for microcontroller development](https://platformio.org). If you sabi use Arduino IDE, you fit use am too, but we no go provide instructions for am.

### Single-board computer developer kit

If you wan learn IoT development with single-board computers, you fit do di assignments with Raspberry Pi, or virtual device wey dey run for your PC or Mac.

You go need basic understanding of Python programming, because di lessons go only teach code wey relate to di sensors and actuators wey dem dey use, and di libraries wey dey communicate with cloud.

> 💁 If you wan learn how to code with Python, check these two video series:
>
> * [Python for beginners](https://channel9.msdn.com/Series/Intro-to-Python-Development?WT.mc_id=academic-17441-jabenn)
> * [More Python for beginners](https://channel9.msdn.com/Series/More-Python-for-Beginners?WT.mc_id=academic-7372-jabenn)

Di assignments go use [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn).

If you dey use Raspberry Pi, you fit run your Pi with full desktop version of Raspberry Pi OS and do all di coding directly on di Pi with [di Raspberry Pi OS version of VS Code](https://code.visualstudio.com/docs/setup/raspberry-pi?WT.mc_id=academic-17441-jabenn), or run your Pi as headless device and code from your PC or Mac with VS Code and di [Remote SSH extension](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) wey allow you connect to your Pi and edit, debug and run code as if you dey code directly on am.

If you choose virtual device, you go code directly for your computer. Instead of accessing sensors and actuators, you go use tool to simulate dis hardware. Di tool go provide sensor values wey you fit set, and show di actuators' results for screen.

## Set up your device

Before you fit start to program your IoT device, you go need do small setup. Follow di instructions wey match di device wey you go use below.

> 💁 If you never get device, check di [hardware guide](../../../hardware.md) to help you decide which device you go use, and wetin extra hardware you need buy. You no need buy hardware, because you fit run all di projects on virtual hardware.

These instructions include links to third-party websites from di people wey make di hardware or tools wey you go use. Na so we make sure say you dey always use di latest instructions for different tools and hardware.

Follow di guide wey match your device to set am up and finish 'Hello World' project. Na dis go be di first step to create IoT nightlight throughout di 4 lessons for dis getting started section.

* [Arduino - Wio Terminal](wio-terminal.md)
* [Single-board computer - Raspberry Pi](pi.md)
* [Single-board computer - Virtual device](virtual-device.md)

✅ You go use VS Code for both Arduino and Single-board computers. If you never use am before, read more about am for di [VS Code site](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

## Where dem dey use IoT

IoT cover plenty different ways people dey use am, across a few broad groups:

* Consumer IoT
* Commercial IoT
* Industrial IoT
* Infrastructure IoT

✅ Do small research: For each area wey dem describe down here, find one clear example wey no dey inside the text.

### Consumer IoT

Consumer IoT mean IoT devices wey consumers go buy and use for house. Some of these devices dey very useful, like smart speakers, smart heating systems and robotic vacuum cleaners. Some others, e no too clear how useful dem be, like taps wey voice control dey operate, wey mean say you no fit off dem because the voice control no fit hear you over the sound of water wey dey run.

Consumer IoT devices dey help people do more for their surroundings, especially the 1 billion people wey get disability. Robotic vacuum cleaners fit help people wey get movement problems keep their floors clean when dem no fit vacuum by demself. Voice-controlled ovens let people wey no dey see well or get limited control of their muscles heat oven with only their voice. Health monitors fit allow patients monitor long-term health conditions demself, with more regular and detailed updates about their condition. These devices don dey common reach the point say even small children dey use dem as part of their everyday life. For example, students wey dey do virtual schooling during the COVID pandemic dey set timers on smart home devices to track their schoolwork, or alarms to remind dem about class meetings wey dey come.

✅ Which consumer IoT devices you get on you or for your house?

### IoT for business

IoT for business cover how people dey use IoT for work. For office, dem fit get sensors wey detect whether people dey there and motion detectors to manage light and heating, so dem go only on light and heat when e dey needed, and reduce cost and carbon emissions. For factory, IoT devices fit monitor safety risks, like workers wey no wear hard hats or noise wey don reach dangerous level. For shop, IoT devices fit measure the temperature of cold storage, and alert the shop owner if fridge or freezer no dey within the temperature range wey dem need. Or dem fit monitor goods for shelves to tell workers which produce don sell and need refilling. The transport industry dey depend more and more on IoT to monitor where vehicles dey, track the distance dem travel on road for road user charges, track driver hours and whether dem take breaks as dem suppose, or notify staff when vehicle dey near depot so dem fit prepare to load or unload am.

✅ Which IoT devices for business dey your school or workplace?

### Industrial IoT (IIoT)

Industrial IoT, or IIoT, na when dem use IoT devices to control and manage machines on large scale. E cover plenty different uses, from factories to digital farming.

Factories dey use IoT devices for plenty different things. Dem fit monitor machines with plenty sensors to track things like temperature, vibration and how fast dem dey turn. Dem fit then monitor this data so dem fit stop the machine if e go outside certain limits—for example, if e too hot, dem go shut am down. Dem fit also gather and analyze this data over time to do predictive maintenance. For this one, AI models go check the data wey lead to breakdown, then use am to predict other breakdowns before dem happen.

Digital farming dey important if the planet go feed the population wey dey grow, especially the 2 billion people for 500 million households wey dey survive on [subsistence farming](https://wikipedia.org/wiki/Subsistence_agriculture). Digital farming fit start from a few sensors wey cost small small dollars reach big commercial setups. Farmer fit start by monitoring temperature and using [growing degree days](https://wikipedia.org/wiki/Growing_degree-day) to predict when crop go ready for harvest. Dem fit connect soil moisture monitoring to automatic watering systems to give their plants as much water as dem need, but no more than that, so their crops no go dry and dem no go waste water. Farmers don even take am further, dey use drones, satellite data and AI to monitor crop growth, disease and soil quality across huge areas of farmland.

✅ Which other IoT devices fit help farmers?

### Infrastructure IoT

Infrastructure IoT na monitoring and controlling the local and global infrastructure wey people dey use every day.

[Smart Cities](https://wikipedia.org/wiki/Smart_city) na urban areas wey dey use IoT devices to gather data about the city and use am to make the city work better. Local governments, universities and local businesses usually dey work together to run these cities, tracking and managing things from transport to parking and pollution. For example, for Copenhagen, Denmark, air pollution dey important to local residents, so dem dey measure am and use the data to show the cleanest routes for cycling and jogging.

[Smart power grids](https://wikipedia.org/wiki/Smart_grid) dey allow better analysis of power demand by gathering usage data from individual homes. This data fit guide decisions for the whole country, including where to build new power stations. E fit also help people personally by showing dem how much power dem dey use, when dem dey use am, and even ways to reduce cost, like charging electric cars for night.

✅ If you fit add IoT devices to measure anything for the place wey you dey live, wetin you go measure?

## Examples of IoT devices wey fit dey around you

You go surprise how many IoT devices dey around you. I dey write this from house, and I get these devices wey connect to the Internet and get smart features like app control, voice control, or the ability to send data give me through my phone:

* Plenty smart speakers
* Fridge, dishwasher, oven and microwave
* Electricity monitor for solar panels
* Smart plugs
* Video doorbell and security cameras
* Smart thermostat with plenty smart room sensors
* Garage door opener
* Home entertainment systems and TVs wey voice control dey operate
* Lights
* Fitness and health trackers

All these kain devices get sensors and/or actuators, and dem dey connect to the Internet. I fit check for my phone whether my garage door dey open, then tell my smart speaker make e close am. I fit even set timer so if e still dey open for night, e go close by itself. When my doorbell ring, I fit see who dey there from my phone, no matter where I dey for the world, and talk to the person through speaker and microphone wey dey inside the doorbell. I fit monitor my blood glucose, heart rate and sleep patterns, and look for patterns for the data to improve my health. I fit control my lights through the cloud, and sit for dark when my Internet connection go down.

---

## 🚀 Challenge

List as many IoT devices as you fit find for your house, school or workplace—e fit pass wetin you think!

## Quiz after lecture

[Quiz after lecture](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/2)

## Review and study by yourself

Read about the benefits and failures of consumer IoT projects. Check news websites for articles about when things don go wrong, like privacy problems, hardware problems or problems wey happen because connection no dey.

Some examples:

* Check the Twitter account **[Internet of Sh*t](https://twitter.com/internetofshit)** *(warning about bad language)* to see some good examples of consumer IoT failures.
* [c|net - My Apple Watch save my life: 5 people share their stories](https://www.cnet.com/news/apple-watch-lifesaving-health-features-read-5-peoples-stories/)
* [c|net - ADT technician admit say e spy on customer camera feeds for years](https://www.cnet.com/news/adt-home-security-technician-pleads-guilty-to-spying-on-customer-camera-feeds-for-years/) *(warning: spying on people without their consent)*

## Assignment

[Investigate one IoT project](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->