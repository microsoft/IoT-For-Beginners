# Make we sabi IoT well-well

![Sketchnote wey show wetin dis lesson teach](../../../../../translated_images/pcm/lesson-2.324b0580d620c25e.webp)

> Sketchnote na by [Nitya Narasimhan](https://github.com/nitya). Click di image make e big pass.

Dem teach dis lesson as part of di [Hello IoT series](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) wey come from [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Dem teach di lesson for 2 videos - one lesson wey last 1 hour, and one office hour wey last 1 hour to explain some parts of di lesson well-well and answer questions.

[![Lesson 2: Make we sabi IoT well-well](https://img.youtube.com/vi/t0SySWw3z9M/0.jpg)](https://youtu.be/t0SySWw3z9M)

[![Lesson 2: Make we sabi IoT well-well - Office hours](https://img.youtube.com/vi/tTZYf9EST1E/0.jpg)](https://youtu.be/tTZYf9EST1E)

> 🎥 Click di images wey dey up to watch di videos

## Quiz before di lesson

[Quiz before di lesson](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/3)

## Introduction

Dis lesson go explain some of di ideas wey we cover for di last lesson well-well.

For dis lesson, we go cover:

* [Parts of IoT application](#components-of-an-iot-application)
* [Make we sabi microcontrollers well-well](#deeper-dive-into-microcontrollers)
* [Make we sabi single-board computers well-well](#deeper-dive-into-single-board-computers)

## Parts of IoT application

Di two parts of IoT application na di *Internet* and di *thing*. Make we look these two parts small-small.

### Di Thing

![Raspberry Pi 4](../../../../../translated_images/pcm/raspberry-pi-4.fd4590d308c3d456.webp)

Di **Thing** part of IoT mean device wey fit interact with di physical world. Most times, these devices na small, cheap computers wey dey run slowly and use small power - for example, simple microcontrollers wey get RAM wey na kilobytes (instead of gigabytes wey PC get) wey dey run just some hundred megahertz (instead of gigahertz wey PC get), but sometimes dem dey use so small power wey dem fit run for weeks, months or even years with battery.

These devices dey interact with di physical world, either by using sensors to collect data from around dem or by controlling outputs or actuators to make physical changes. One common example na smart thermostat - device wey get temperature sensor, way to set di temperature wey you want, like dial or touchscreen, and connection to heating or cooling system wey fit turn on when di temperature wey e detect dey outside di range wey you want. Di temperature sensor go detect say di room too cold, then actuator go turn on di heater.

![Diagram wey show temperature and dial as inputs to IoT device, and how di device dey control heater as output](../../../../../translated_images/pcm/basic-thermostat.a923217fd1f37e5a.webp)

Plenty different things fit work as IoT devices, from special hardware wey dey sense one thing, to devices wey fit do many things, even your smartphone! Smartphone fit use sensors to detect di world around am, and actuators to interact with di world - for example, e fit use GPS sensor to know where you dey and speaker to give you directions go where you wan reach.

✅ Think of other systems around you wey dey read data from sensor and use am to make decisions. One example na thermostat for oven. You fit find more?

### Di Internet

Di **Internet** side of IoT application get applications wey IoT device fit connect to so e fit send and receive data, plus other applications wey fit process di data from di IoT device and help decide wetin request to send to di actuators for IoT devices.

One common setup na to get some kind cloud service wey IoT device dey connect to, and di cloud service dey handle things like security, receive messages from di IoT device, and send messages back to di device. Di cloud service go then connect to other applications wey fit process or store sensor data, or use sensor data together with data from other systems to make decisions.

Devices no always connect straight to Internet by demself through WiFi or wired connections. Some devices dey use mesh networking to communicate with each other through technologies like Bluetooth, and connect through hub device wey get Internet connection.

For di smart thermostat example, di thermostat go use house WiFi connect to cloud service wey dey run for di cloud. E go send temperature data to di cloud service, then di service go write am to some kind database so di homeowner fit check current and past temperatures with phone app. Another service for di cloud go know di temperature wey di homeowner want, and send messages back to di IoT device through di cloud service to tell di heating system make e turn on or off.

![Diagram wey show temperature and dial as inputs to IoT device, di IoT device dey communicate both ways with di cloud, and di cloud dey communicate both ways with phone, plus di IoT device dey control heater as output](../../../../../translated_images/pcm/mobile-controlled-thermostat.4a994010473d8d6a.webp)

One version wey smarter pass fit use AI for di cloud with data from other sensors wey connect to other IoT devices, like occupancy sensors wey dey detect which rooms people dey use, plus data like weather and even your calendar, to decide how to set temperature in smart way. For example, e fit turn off your heater if e see for your calendar say you dey vacation, or turn off heater room by room, depending on which rooms you dey use. E go learn from di data make e dey more accurate as time dey go.

![Diagram wey show plenty temperature sensors and dial as inputs to IoT device, di IoT device dey communicate both ways with di cloud, and di cloud dey communicate both ways with phone, calendar and weather service, plus di IoT device dey control heater as output](../../../../../translated_images/pcm/smarter-thermostat.a75855f15d2d9e63.webp)

✅ Wetin else fit help make Internet-connected thermostat smarter?

### IoT for Edge

Even though di I for IoT mean Internet, these devices no need connect to Internet. Sometimes, devices fit connect to 'edge' devices - gateway devices wey dey run for your local network, so you fit process data without making request through Internet. Dis fit dey faster when you get plenty data or slow Internet connection. E allow you work offline when Internet no dey available, like for ship or disaster area when dem dey respond to humanitarian crisis, and e help you keep data private. Some devices go get processing code wey dem create with cloud tools, then run am locally to collect and respond to data without using Internet connection to make decision.

One example na smart home device like Apple HomePod, Amazon Alexa, or Google Home. Dem go use AI models wey dem train for cloud to listen to your voice, but dem go run locally for di device. These devices go 'wake up' when person talk one particular word or phrase, and na only then dem go send your speech through Internet to process am. Di device go stop sending speech at di right time, like when e detect say you pause for your speech. Dem no go send anything wey you talk before you wake di device with di wake word, or after di device stop listening, through Internet to di device provider, so e go remain private.

✅ Think of other situations wey privacy dey important, so e go better make dem process data for edge instead of cloud. Hint - think about IoT devices wey get cameras or other imaging devices.

### IoT Security

Security matter well-well whenever Internet connection dey involved. One old joke talk say 'di S for IoT mean Security' - but IoT no get 'S', meaning say e no secure.

IoT devices dey connect to cloud service, so dem only dey as secure as di cloud service - if your cloud service allow any device connect, bad data fit enter or virus attack fit happen. Dis fit cause real problems for di world because IoT devices dey interact with and control other devices. For example, di [Stuxnet worm](https://wikipedia.org/wiki/Stuxnet) change di valves for centrifuges to damage dem. Hackers don also take advantage of [weak security to enter baby monitors](https://www.npr.org/sections/thetwo-way/2018/06/05/617196788/s-c-mom-says-baby-monitor-was-hacked-experts-say-many-devices-are-vulnerable) and other home surveillance devices.

> 💁 Sometimes IoT devices and edge devices dey run on network wey no connect to Internet at all, to keep data private and secure. Dem dey call dis [air-gapping](https://wikipedia.org/wiki/Air_gap_(networking)).

## Make we sabi microcontrollers well-well

For di last lesson, we introduce microcontrollers. Now make we learn more about dem.

### CPU

CPU na di 'brain' of microcontroller. Na di processor wey dey run your code, and e fit send data to and receive data from any devices wey connect to am. CPUs fit get one or more cores - we fit think of dem as one or more CPUs wey fit work together to run your code.

CPUs dey depend on clock wey dey tick millions or billions of times every second. Each tick, or cycle, dey synchronize wetin CPU fit do. For every tick, CPU fit carry out one instruction from program, like collect data from external device or do maths calculation. Dis regular cycle make sure say all actions finish before dem process di next instruction.

Di faster di clock cycle, di more instructions dem fit process every second, so di CPU go dey faster. Dem dey measure CPU speed with [Hertz (Hz)](https://wikipedia.org/wiki/Hertz), standard unit wey mean say 1 Hz na one cycle or clock tick every second.

> 🎓 Dem dey often show CPU speed for MHz or GHz. 1MHz na 1 million Hz, and 1GHz na 1 billion Hz.

> 💁 CPUs dey run programs with di [fetch-decode-execute cycle](https://wikipedia.org/wiki/Instruction_cycle). For every clock tick, CPU go fetch di next instruction from memory, decode am, then execute am, for example by using arithmetic logic unit (ALU) to add 2 numbers. Some instructions go need plenty ticks to run, so di next cycle go run for di next tick after di instruction finish.

![Di fetch decode execute cycles, wey show how fetch dey collect instruction from program wey dey stored for RAM, then CPU dey decode and execute am](../../../../../translated_images/pcm/fetch-decode-execute.2fd6f150f6280392.webp)

Microcontrollers get clock speeds wey much lower pass desktop or laptop computers, or even most smartphones. For example, Wio Terminal get CPU wey dey run at 120MHz or 120,000,000 cycles every second.

✅ Average PC or Mac get CPU wey get plenty cores wey dey run at plenty GigaHertz, meaning say clock dey tick billions of times every second. Research your computer clock speed and compare how many times e faster pass Wio Terminal.

Every clock cycle dey use power and produce heat. Di faster di ticks, di more power e go use and di more heat e go produce. PC get heat sinks and fans to remove heat; without dem, dem go overheat and shut down within seconds. Microcontrollers often no get any of dem because dem dey run cooler and therefore slower. PC dey use mains power or big batteries for some hours, but microcontrollers fit use small batteries run for days, months, or even years. Microcontrollers fit also get cores wey dey run at different speeds, and dem fit switch to slower, low-power cores when CPU no get much work, to reduce power use.

> 💁 Some PCs and Macs don dey use di same mix of fast, high-power cores and slower, low-power cores, and dem dey switch to save battery. For example, M1 chip for di latest Apple laptops fit switch between 4 performance cores and 4 efficiency cores to make battery last longer or make di computer faster, depending on di work wey e dey do.

✅ Do small research: Read about CPUs for di [Wikipedia CPU article](https://wikipedia.org/wiki/Central_processing_unit)

#### Task

Investigate di Wio Terminal.

If you dey use Wio Terminal for these lessons, try find di CPU. Find di *Hardware Overview* section for di [Wio Terminal product page](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) to see picture of di inside, and try find di CPU through di clear plastic window for di back.

### Memory

Microcontrollers usually get two kinds of memory - program memory and random-access memory (RAM).

Program memory no dey erase when power go off, meaning say anything wey dem write inside go remain even when device no get power. Na dis memory dey store your program code.

RAM na memory wey program dey use to run. E contain variables wey your program allocate and data wey e collect from peripherals. RAM no dey keep data when power go off; when power finish, wetin dey inside go loss, and dis go effectively reset your program.

> 🎓 Program memory dey store your code, and e dey remain even when power no dey.

> 🎓 Dem dey use RAM to run your program, and e dey reset when power no dey.

Just like CPU, memory wey dey inside microcontroller small well-well pass PC or Mac. One normal PC fit get 8 Gigabytes (GB) of RAM, or 8,000,000,000 bytes. Each byte get space to store one letter or number from 0–255. Microcontroller fit get only Kilobytes (KB) of RAM, and one kilobyte na 1,000 bytes. The Wio terminal wey we mention before get 192KB of RAM, or 192,000 bytes — e small pass average PC by more than 40,000 times!

The diagram wey dey below show how 192KB and 8GB size take different — the small dot for middle represent 192KB.

![Comparison between 192KB and 8GB — 8GB big pass am more than 40,000 times](../../../../../translated_images/pcm/ram-comparison.6beb73541b42ac6f.webp)

Program storage too small pass wetin PC get. One normal PC fit get 500GB hard drive to store programs, but microcontroller fit get only kilobytes or maybe small number of megabytes (MB) of storage (1MB na 1,000KB, or 1,000,000 bytes). The Wio terminal get 4MB of program storage.

✅ Do small research: How much RAM and storage dey the computer wey you dey use read this? How e compare with microcontroller?

### Input/Output

Microcontrollers need input and output (I/O) connections to read data from sensors and send control signals go actuators. Dem dey usually get some general-purpose input/output (GPIO) pins. You fit set these pins with software make dem be input (wey mean say dem dey receive signal), or output (wey mean say dem dey send signal).

🧠⬅️ Dem dey use input pins to read wetin sensors measure

🧠➡️ Output pins dey send instructions go actuators

✅ You go learn more about this for one lesson wey dey come later.

#### Task

Find out about the Wio Terminal.

If na Wio Terminal you dey use for these lessons, find the GPIO pins. Find the *Pinout diagram* section for the [Wio Terminal product page](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) to learn which pin na which. Wio Terminal come with sticker wey you fit put for the back, wey get pin numbers, so put am now if you never do am.

### Physical size

Microcontrollers dey usually small, and the smallest one, a [Freescale Kinetis KL03 MCU small reach to fit inside the dimple of golf ball](https://www.edn.com/tiny-arm-cortex-m0-based-mcu-shrinks-package/). CPU for PC alone fit measure 40mm x 40mm, and this no include heat sinks and fans wey dem need to make sure say CPU fit work pass some seconds without overheating. E big well-well pass complete microcontroller. Wio terminal developer kit, wey get microcontroller, case, screen, and different connections and components, no big pass bare Intel i9 CPU by much, and e much smaller pass CPU with heat sink and fan!

| Device                          | Size                  |
| ------------------------------- | --------------------- |
| Freescale Kinetis KL03          | 1.6mm x 2mm x 1mm     |
| Wio terminal                    | 72mm x 57mm x 12mm    |
| Intel i9 CPU, Heat sink and fan | 136mm x 145mm x 103mm |

### Frameworks and operating systems

Because dem no dey fast and memory dem get small, microcontrollers no dey run operating system (OS) the way people mean am for desktop. The operating system wey dey make your computer work (Windows, Linux or macOS) need plenty memory and processing power to run tasks wey microcontroller no need at all. Remember say dem dey usually program microcontrollers to do one or more particular tasks, unlike general-purpose computer like PC or Mac wey need to support user interface, play music or films, provide tools to write documents or code, play games, or browse Internet.

To program microcontroller wey no get OS, you need some tools to help you build your code the way microcontroller fit run am, using APIs wey fit communicate with any peripherals. Every microcontroller different, so manufacturers dey usually support standard frameworks wey allow you follow standard 'recipe' to build your code and make am run on any microcontroller wey support that framework.

You fit program microcontrollers with OS too — dem dey often call am real-time operating system (RTOS), because dem design am to handle sending data go and from peripherals in real time. These operating systems light well-well and dem get things like:

* Multi-threading, wey allow your code run more than one block of code at the same time, either for different cores or by taking turns for one core
* Networking to allow secure communication over Internet
* Graphical user interface (GUI) components to build user interfaces (UI) for devices wey get screens.

✅ Read about some different RTOSes: [Azure RTOS](https://azure.microsoft.com/services/rtos/?WT.mc_id=academic-17441-jabenn), [FreeRTOS](https://www.freertos.org), [Zephyr](https://www.zephyrproject.org)

#### Arduino

![The Arduino logo](../../../../../images/arduino-logo.svg)

[Arduino](https://www.arduino.cc) na probably the most popular microcontroller framework, especially among students, hobbyists and makers. Arduino na open-source electronics platform wey combine software and hardware. You fit buy Arduino-compatible boards from Arduino demself or other manufacturers, then write code with Arduino framework.

Dem dey write code for Arduino boards in C or C++. Using C/C++ allow your code compile to very small size and run fast, and na wetin device wey get limited resources like microcontroller need. Dem dey call the main part of Arduino application sketch, and e be C/C++ code wey get 2 functions — `setup` and `loop`. When board start, Arduino framework code go run the `setup` function one time, then e go run the `loop` function again and again, continuously until dem switch off the power.

You go write your setup code for the `setup` function, like connecting to WiFi and cloud services or setting pins for input and output. Your loop code go then get processing code, like reading from sensor and sending the value go cloud. Normally, you go put delay for each loop. For example, if na every 10 seconds you wan send sensor data, add delay of 10 seconds for end of the loop so microcontroller fit sleep and save power, then run the loop again after 10 seconds when e need am.

![Arduino sketch wey run setup first, then dey run loop again and again](../../../../../translated_images/pcm/arduino-sketch.79590cb837ff7a7c.webp)

✅ Dem dey know this program structure as *event loop* or *message loop*. Plenty applications dey use this behind the scenes, and na the standard for most desktop applications wey dey run on operating systems like Windows, macOS or Linux. The `loop` dey listen for messages from user interface components like buttons, or devices like keyboard, and e dey respond to dem. You fit read more for this [article about event loop](https://wikipedia.org/wiki/Event_loop).

Arduino dey provide standard libraries to work with microcontrollers and the I/O pins, with different ways of implementation behind the scenes so dem fit work on different microcontrollers. For example, the [`delay` function](https://www.arduino.cc/reference/en/language/functions/time/delay/) go pause the program for the time wey you give am, the [`digitalRead` function](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalread/) go read value of `HIGH` or `LOW` from the pin wey you give am, no matter which board run the code. These standard libraries mean say you fit compile Arduino code wey you write for one board again for any other Arduino board, and e go work if the pins match and both boards support the same features.

Plenty third-party Arduino libraries dey wey fit help you add extra features to your Arduino projects, like using sensors and actuators or connecting to cloud IoT services.

##### Task

Find out about the Wio Terminal.

If na Wio Terminal you dey use for these lessons, read the code wey you write for last lesson again. Find the `setup` and `loop` function. Check the serial output to see say dem dey call the loop function again and again. Try add code to the `setup` function to write to serial port, and see say dem dey call this code one time only whenever you reboot. Try reboot your device with the power switch for the side to show say dem dey call am every time the device reboot.

## Learn more about single-board computers

For last lesson, we introduce single-board computers. Make we now look dem more closely.

### Raspberry Pi

![The Raspberry Pi logo](../../../../../translated_images/pcm/raspberry-pi-logo.4efaa16605cee054.webp)

The [Raspberry Pi Foundation](https://www.raspberrypi.org) na charity from UK wey dem start for 2009 to promote computer science study, especially for schools. As part of this work, dem develop single-board computer wey dem call Raspberry Pi. Raspberry Pi dey available now in 3 types — full-size version, smaller Pi Zero, and compute module wey you fit build inside your final IoT device.

![A Raspberry Pi 4](../../../../../translated_images/pcm/raspberry-pi-4.fd4590d308c3d456.webp)

The newest version of the full-size Raspberry Pi na Raspberry Pi 4B. E get quad-core (4 core) CPU wey dey run at 1.5GHz, 2, 4, or 8GB of RAM, gigabit ethernet, WiFi, 2 HDMI ports wey support 4k screens, audio and composite video output port, USB ports (2 USB 2.0, 2 USB 3.0), 40 GPIO pins, camera connector for Raspberry Pi camera module, and SD card slot. All these dey on board wey measure 88mm x 58mm x 19.5mm, and 3A USB-C power supply dey power am. Dem dey sell am from US$35, and e cheap pass PC or Mac well-well.

> 💁 Pi400 dey too — na all-in-one computer wey get Pi4 inside keyboard.

![A Raspberry Pi Zero](../../../../../translated_images/pcm/raspberry-pi-zero.f7a4133e1e7d54bb.webp)

Pi Zero much smaller and e no use plenty power. E get single-core 1GHz CPU, 512MB of RAM, WiFi (for the Zero W model), one HDMI port, one micro-USB port, 40 GPIO pins, camera connector for Raspberry Pi camera module, and SD card slot. E measure 65mm x 30mm x 5mm, and e use very little power. Zero price na US$5, while the W version wey get WiFi na US$10.

> 🎓 CPUs wey dey inside these two na ARM processors, unlike Intel/AMD x86 or x64 processors wey dey inside most PCs and Macs. Dem be like CPUs wey dey inside some microcontrollers, and almost all mobile phones, Microsoft Surface X, and the new Apple Macs wey use Apple Silicon.

All Raspberry Pi types dey run one version of Debian Linux wey dem call Raspberry Pi OS. Lite version dey wey no get desktop, and e perfect for 'headless' projects wey you no need screen for. Full version dey too, wey get complete desktop environment, web browser, office applications, coding tools and games. Since the OS na one version of Debian Linux, you fit install any application or tool wey dey run on Debian and dem build am for ARM processor inside the Pi.

#### Task

Find out about Raspberry Pi.

If na Raspberry Pi you dey use for these lessons, read about the different hardware components wey dey on the board.

* You fit find details about the processors wey dem use for the [Raspberry Pi hardware documentation page](https://www.raspberrypi.org/documentation/hardware/raspberrypi/). Read about the processor wey dey inside the Pi you dey use.
* Find the GPIO pins. Read more about dem for [Raspberry Pi GPIO documentation](https://www.raspberrypi.org/documentation/hardware/raspberrypi/gpio/README.md). Use the [GPIO Pin Usage guide](https://www.raspberrypi.org/documentation/usage/gpio/README.md) to find out wetin each different pin for your Pi dey do.

### Programming single-board computers

Single-board computers na complete computers, and dem dey run complete OS. This mean say you get plenty programming languages, frameworks and tools wey you fit use write code for dem, unlike microcontrollers wey depend on framework support for the board, like Arduino. Most programming languages get libraries wey fit access GPIO pins to send and receive data from sensors and actuators.

✅ Which programming languages you sabi use? Dem dey supported for Linux?

The programming language wey people dey use pass to build IoT applications on Raspberry Pi na Python. Plenty hardware wey dem design for Pi dey, and almost all of dem get the code wey you need to use dem as Python libraries. Some of these ecosystems dey based on 'hats' — dem call dem so because dem dey sit on top of the Pi like hat and connect to the 40 GPIO pins with one big socket. These hats add extra abilities, like screens, sensors, remote-controlled cars, or adapters wey allow you plug in sensors with standard cables

### How people dey use single-board computers for professional IoT deployments

Dem dey use single-board computers for professional IoT deployments, no be only as kits for developers. Dem fit provide one powerful way to control hardware and run complex tasks like running machine learning models. For example, one dey [Raspberry Pi 4 compute module](https://www.raspberrypi.org/blog/raspberry-pi-compute-module-4/) wey get all the power of Raspberry Pi 4, but for compact and cheaper form wey no get most of the ports, and dem design am to install inside custom hardware.

---

## 🚀 Challenge

The challenge for the last lesson na to list as many IoT devices as you fit wey dey your house, school or workplace. For every device for this list, you think say dem build am around microcontrollers or single-board computers, or even mix the two?

## Quiz after lecture

[Quiz after lecture](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/4)

## Review and Study by Yourself

* Read the [Arduino getting started guide](https://www.arduino.cc/en/Guide/Introduction) to understand more about the Arduino platform.
* Read the [introduction to the Raspberry Pi 4](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/) to learn more about Raspberry Pis.
* Learn more about some of the concepts and acronyms for the [What the FAQ are CPUs, MPUs, MCUs, and GPUs article for the Electrical Engineering Journal](https://www.eejournal.com/article/what-the-faq-are-cpus-mpus-mcus-and-gpus/).

✅ Use these guides, together with the costs wey dey show when you follow the links for the [hardware guide](../../../hardware.md) to decide which hardware platform you wan use, or whether you rather use virtual device.

## Assignment

[Compare and contrast microcontrollers and single-board computers](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->