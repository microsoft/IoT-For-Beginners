# Detect soil moisture

![Sketchnote wey show overview of dis lesson](../../../../../translated_images/pcm/lesson-6.3e493b60eee85adc.webp)

> Sketchnote na by [Nitya Narasimhan](https://github.com/nitya). Click di image to see am bigger.

Dem teach dis lesson as part of di [IoT for Beginners Project 2 - Digital Agriculture series](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) wey come from [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Soil moisture sensors and digital agriculture](https://img.youtube.com/vi/ZzpTu3x4c6M/0.jpg)](https://youtu.be/ZzpTu3x4c6M)

## Quiz before lesson

[Quiz before lesson](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/11)

## Introduction

For di last lesson, we look how to measure something for di environment and use am to predict how plant go grow. We fit control temperature, but e dey cost plenty money, because e need environment wey dem dey control. Di easiest thing for plant environment to control na water — dem dey control am everyday, from big irrigation systems reach small pikin wey dey use watering can water dem garden.

![Pikin wey dey water garden](../../../../../translated_images/pcm/child-watering-garden.9a5d3f1bfe6d0d8d.webp)

For dis lesson, you go learn how to measure soil moisture, and for di next lesson you go learn how to control automatic watering system. Dis lesson introduce third sensor. You don already use light sensor and temperature sensor, so for dis lesson you go also learn more about how sensors and actuators dey communicate with IoT devices, make you understand better how soil moisture sensor fit send data to IoT device.

For dis lesson we go cover:

* [Soil moisture](#soil-moisture)
* [How sensors dey communicate with IoT devices](#how-sensors-communicate-with-iot-devices)
* [Measure how much moisture dey inside soil](#measure-the-moisture-levels-in-soil)
* [Sensor calibration](#sensor-calibration)

## Soil moisture

Plants need water to grow. Dem dey absorb water through di whole plant, but most of am dey enter through di root system. Plant dey use water for three things:

* [Photosynthesis](https://wikipedia.org/wiki/Photosynthesis) - plants dey use water, carbon dioxide and light cause chemical reaction wey dey produce carbohydrates and oxygen.
* [Transpiration](https://wikipedia.org/wiki/Transpiration) - plants dey use water to move carbon dioxide from di air enter di plant through small holes for di leaves. Dis process also carry nutrients around di plant, and e dey cool di plant, just as humans dey sweat.
* Structure - plants need water too to hold dia structure - dem na 90% water (but humans na only 60% water), and dis water dey keep di cells firm. If plant no get enough water, e go wilt and later die.

![Water dey enter through plant roots, then e dey move around di plant, where dem dey use am for photosynthesis and plant structure](../../../../../translated_images/pcm/transpiration.b735aa34e4372e65.webp)

✅ Do small research: how much water dey lost through transpiration?

Root system dey get water from moisture for di soil wey di plant dey grow. If water for di soil too small, plant no fit absorb enough to grow. If water too plenty, roots no fit absorb enough oxygen wey dem need to work. Dis one dey make roots die, and di plant no fit get enough nutrients to survive.

For farmer to make plant grow well well, soil no suppose too wet or too dry. IoT devices fit help with dis by measuring soil moisture, so farmer go water only when e need am.

### Ways to measure soil moisture

Different kinds of sensors dey wey you fit use to measure soil moisture:

* Resistive - resistive sensor get 2 probes wey enter di soil. Dem dey send electric current to one probe, and di other one dey receive am. Di sensor go then measure how much resistance di soil get - e dey measure how much di current drop for di second probe. Water dey conduct electricity well, so di more water dey inside soil, di lower di resistance go be.

    ![Resistive soil moisture sensor](../../../../../translated_images/pcm/resistive-soil-moisture-sensor.728a138a3d109e06.webp)

    > 💁 You fit build resistive soil moisture sensor with two pieces of metal, like nails, wey dem separate by small distance of a few centimeters, then use multimeter measure di resistance between dem.

* Capacitive - capacitive moisture sensor dey measure how much electric charge fit store between positive and negative electrical plates, or [capacitance](https://wikipedia.org/wiki/Capacitance). Soil capacitance dey change as moisture level dey change, and dem fit turn dis change to voltage wey IoT device fit measure. Di wetter di soil be, di lower di voltage wey go come out.

    ![Capacitive soil moisture sensor](../../../../../translated_images/pcm/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

Both of dem na analog sensors, and dem dey return voltage to show soil moisture. So how dis voltage dey reach your code? Before we continue with these sensors, make we look how sensors and actuators dey communicate with IoT devices.

## How sensors dey communicate with IoT devices

For these lessons so far, you don learn about plenty sensors and actuators. If you don do di physical hardware labs, dem don dey communicate with your IoT dev kit. But how dis communication dey work? How resistance measurement from soil moisture sensor dey turn to number wey you fit use for code?

To communicate with most sensors and actuators, you need some hardware and communication protocol - wey mean clear rules for how dem go send and receive data. Make we use capacitive soil moisture sensor as example:

* How dem connect dis sensor to di IoT device?
* If e dey measure voltage wey be analog signal, e go need ADC to create digital version of di value, and dem dey send dis value as voltage wey dey alternate to send 0s and 1s - but how long dem dey send each bit?
* If di sensor dey return digital value, dat one go be stream of 0s and 1s. Again, how long dem dey send each bit?
* If voltage dey high for 0.1s, na one 1 bit, or 2 1 bits one after another, or 10?
* For which point di number dey start? Na `00001101` 25, or di first 5 bits na di end of di value before?

Di hardware dey provide physical connection wey dem dey use send data. Di different communication protocols make sure say dem send or receive di data the correct way, so person fit understand am.

### General Purpose Input Output (GPIO) pins

GPIO na set of pins wey you fit use connect hardware to your IoT device, and dem dey often available for IoT developer kits like Raspberry Pi or Wio Terminal. You fit use di different communication protocols wey dis section cover through GPIO pins. Some GPIO pins dey provide voltage, usually 3.3V or 5V; some pins na ground, and you fit set other ones with code to either send voltage (output), or receive voltage (input).

> 💁 Electrical circuit need to connect voltage to ground through any circuit wey you dey use. You fit think of voltage as di positive (+ve) terminal of battery, and ground as di negative (-ve) terminal.

You fit use GPIO pins directly with some digital sensors and actuators when na on or off values you care about - dem dey call on high, and off low. Some examples na:

* Button. You fit connect button between 5V pin and pin wey dem set to input. When you press di button, e go complete circuit between 5V pin, through di button, reach di input pin. From code, you fit read di voltage for input pin, and if e high (5V) button don press; if e low (0v) button no press. Remember say dem no dey read di actual voltage itself; instead, you go get digital signal of 1 or 0, depending on whether voltage pass one threshold or not.

    ![Button dey receive 5 volts. When nobody press am, e dey return 0 volts, or 0; when person press am, e dey return 5 volts, or 1](../../../../../translated_images/pcm/button-with-digital.3749edea8eb885af.webp)

* LED. You fit connect LED between output pin and ground pin (use resistor, or you go burn di LED). From code, you fit set output pin to high, and e go send 3.3V, make circuit pass from 3.3V pin, through di LED, reach ground pin. Dis go make di LED light.

    ![LED dey receive signal of 0 (3.3V), wey dey make di LED light. If e receive 0 (0v), di LED no go light.](../../../../../translated_images/pcm/led-digital-control.13b9be14077ea49f.webp)

For more advanced sensors, you fit use GPIO pins send and receive digital data directly with digital sensors and actuators, or through controller boards wey get ADCs and DACs to communicate with analog sensors and actuators.

> 💁 If you dey use Raspberry Pi for these labs, Grove Base Hat get hardware wey dey change analog sensor signals to digital, so dem fit send am through GPIO.

✅ If your IoT device get GPIO pins, find these pins and look for diagram wey show which pins na voltage, ground or programmable.

### Analog pins

Some devices, like Arduino devices, get analog pins. Dem be like GPIO pins, but instead of only supporting digital signal, dem get ADC wey dey change voltage range to number values. Usually ADC get 10-bit resolution, wey mean say e dey change voltage to value from 0-1,023.

For example, for 3.3V board, if sensor return 3.3V, di value wey e return go be 1,023. If di voltage wey e return na 1.65v, di value wey e return go be 511.

![Soil moisture sensor wey receive 3.3V and return 1.65v, or reading of 511](../../../../../translated_images/pcm/analog-sensor-voltage.3b6f315392247399.webp)

> 💁 Remember for nightlight - lesson 3, di light sensor return value from 0-1,023. If you dey use Wio Terminal, dem connect di sensor to analog pin. If you dey use Raspberry Pi, dem connect di sensor to analog pin for base hat wey get ADC inside to communicate through GPIO pins. Dem set di virtual device to send value from 0-1,023 to act like analog pin.

Soil moisture sensors dey use voltage, so dem go use analog pins and give values from 0-1,023.

### Inter Integrated Circuit  (I<sup>2</sup>C)

I<sup>2</sup>C, dem dey pronounce am *I-squared-C*, na multi-controller, multi-peripheral protocol, wey any connected device fit act as controller or peripheral as e dey communicate through di I<sup>2</sup>C bus (di name for communication system wey dey transfer data). Dem dey send data as packets wey get address, and each packet get di address of di connected device wey dem mean to send am to.

> 💁 Dem bin dey call dis model master/slave, but dem dey stop to use these terms because dem connect am with slavery. Di [Open Source Hardware Association don adopt controller/peripheral](https://www.oshwa.org/a-resolution-to-redefine-spi-signal-names/), but you fit still see references to di old terms.

Devices get address wey dem dey use when dem connect to di I<sup>2</sup>C bus, and usually dem don set am permanently for di device. For example, each type of Grove sensor from Seeed get di same address, so all light sensors get di same address, and all buttons get another same address wey different from di light sensor address. Some devices get way to change di address by changing jumper settings or soldering pins together.

I<sup>2</sup>C get bus wey use 2 main wires, plus 2 power wires:

| Wire | Name | Description |
| ---- | --------- | ----------- |
| SDA | Serial Data | Dem dey use dis wire send data between devices. |
| SCL | Serial Clock | Dis wire dey send clock signal at speed wey controller set. |
| VCC | Voltage common collector | Dis na power supply for di devices. Dem connect am to SDA and SCL wires to supply dia power through pull-up resistor wey dey switch off signal when no device be controller. |
| GND | Ground | Dis dey provide ground wey di electrical circuit share. |

![I2C bus wey get 3 devices connected to SDA and SCL wires, and dem dey share one ground wire](../../../../../translated_images/pcm/i2c.83da845dde02256b.webp)

To send data, one device go send start condition to show say e ready to send data. E go then become di controller. Di controller go send di address of di device wey e wan communicate with, and tell am whether e wan read or write data. After dem don transmit di data, di controller go send stop condition to show say e don finish. After dat, another device fit become di controller and send or receive data.

I<sup>2</sup>C get speed limits, with 3 different modes wey dey run at fixed speeds. Di fastest na High Speed mode, wey get maximum speed of 3.4Mbps (megabits per second), but very few devices support dat speed. For example, Raspberry Pi get limit of fast mode at 400Kbps (kilobits per second). Standard mode dey run at 100Kbps.

> 💁 If you dey use Raspberry Pi wit Grove Base hat as your IoT hardware, you go fit see plenty I<sup>2</sup>C sockets for di board wey you fit use take communicate wit I<sup>2</sup>C sensors. Analog Grove sensors dey use I<sup>2</sup>C wit ADC too to send analog values as digital data, so di light sensor wey you use pretend say e be analog pin, and e send di value through I<sup>2</sup>C, because Raspberry Pi dey support digital pins only.

### Universal asynchronous receiver-transmitter (UART)

UART get physical circuit wey dey allow two devices communicate. Each device get 2 communication pins—transmit (Tx) and receive (Rx). Connect di Tx pin for di first device to di Rx pin for di second one, then connect di Tx pin for di second device to di Rx pin for di first one. Dis one dey allow make data dey move for both directions.

* Device 1 dey send data from im Tx pin, and device 2 dey receive am for im Rx pin
* Device 1 dey receive data for im Rx pin wey device 2 send from im Tx pin

![UART wey di Tx pin for one chip connect to di Rx pin for another one, and di other way round](../../../../../translated_images/pcm/uart.d0dbd3fb9e3728c6.webp)

> 🎓 Dem dey send di data one bit at a time, and dem dey call dis *serial* communication. Plenty operating systems and microcontrollers get *serial ports*, wey be connections wey fit send and receive serial data wey your code fit use.

UART devices get [baud rate](https://wikipedia.org/wiki/Symbol_rate) (wey dem dey call Symbol rate too), wey be di speed wey dem go send and receive data, measured in bits per second. One common baud rate na 9,600, meaning say 9,600 bits (0s and 1s) of data dey send every second.

UART dey use start and stop bits—e dey send one start bit to show say e wan start send one byte (8 bits) of data, then e dey send one stop bit after di 8 bits.

UART speed depend on di hardware, but even di fastest ones no dey pass 6.5 Mbps (megabits per second, or millions of bits, 0 or 1, wey dem send every second).

You fit use UART through GPIO pins—you fit set one pin as Tx and another one as Rx, then connect dem to another device.

> 💁 If you dey use Raspberry Pi wit Grove Base hat as your IoT hardware, you go fit see UART socket for di board wey you fit use take communicate wit sensors wey dey use UART protocol.

### Serial Peripheral Interface (SPI)

Dem design SPI to communicate over short distances, like when microcontroller dey communicate wit storage device such as flash memory. E dey use controller/peripheral model wey get one controller (wey usually be di IoT device processor) wey dey communicate wit plenty peripherals. Di controller dey control everything by choosing one peripheral and sending or requesting data.

> 💁 Like I<sup>2</sup>C, dem don recently change di terms controller and peripheral, so you fit still see di older terms dem dey use.

SPI controllers dey use 3 wires, plus 1 extra wire for each peripheral. Peripherals dey use 4 wires. Di wires na:

| Wire | Name | Description |
| ---- | --------- | ----------- |
| COPI | Controller Output, Peripheral Input | Dem dey use dis wire to send data from di controller go di peripheral. |
| CIPO | Controller Input, peripheral Output | Dem dey use dis wire to send data from di peripheral go di controller. |
| SCLK | Serial Clock | Dis wire dey send clock signal for speed wey di controller set. |
| CS   | Chip Select | Di controller get plenty wires, one for each peripheral, and dem dey connect each wire to di CS wire for di peripheral wey e match. |

![SPI wit one controller and two peripherals](../../../../../translated_images/pcm/spi.297431d6f98b386b.webp)

Dem dey use di CS wire to activate one peripheral at a time, while dem dey communicate through di COPI and CIPO wires. When di controller need change peripheral, e go deactivate di CS wire wey connect to di peripheral wey dey active, then activate di wire wey connect to di peripheral wey e wan communicate wit next.

SPI na *full-duplex*, wey mean say di controller fit send and receive data from di same peripheral at di same time through di COPI and CIPO wires. SPI dey use clock signal for di SCLK wire to make di devices stay in sync, so e no need start and stop bits like when dem dey send data directly through UART.

SPI no get fixed speed limit, and plenty versions fit send several megabytes of data every second.

IoT developer kits dey often support SPI through some GPIO pins. For example, for Raspberry Pi you fit use GPIO pins 19, 21, 23, 24 and 26 for SPI.

### Wireless

Some sensors fit communicate through standard wireless protocols, such as Bluetooth (wey mostly be Bluetooth Low Energy, or BLE), LoRaWAN (wey be **Lo**ng **Ra**nge low power networking protocol), or WiFi. Dem dey allow remote sensors wey no connect physically to IoT device.

One example na commercial soil moisture sensors. Dem dey measure how wet soil for farm field be, then dem send di data through LoRaWan go one hub device, wey go process di data or send am through Internet. Dis one dey allow make sensor dey far from di IoT device wey dey manage di data, so e go use less power and no need plenty WiFi networks or long cables.

BLE dey popular for advanced sensors like fitness trackers wey people dey wear for wrist. Dem dey combine plenty sensors and send di sensor data to IoT device, like your phone, through BLE.

✅ You get any Bluetooth sensors for your body, for your house, or for your school? Dem fit include temperature sensors, occupancy sensors, device trackers and fitness devices.

One popular way wey commercial devices dey connect na Zigbee. Zigbee dey use WiFi to form mesh networks between devices, where each device dey connect to as many nearby devices as e fit, to form plenty connections like spider web. When one device wan send message to Internet, e fit send am go di nearest devices. Dem go forward am to other nearby devices, and so on, until e reach coordinator wey fit send am go Internet.

> 🐝 Di name Zigbee dey refer to di waggle dance wey honey bees dey do after dem return to di beehive.

## Measure how wet soil be

You fit measure how wet soil be by using soil moisture sensor, IoT device, and house plant or nearby patch of soil.

### Task - measure how wet soil be

Follow di guide wey match to measure soil moisture wit your IoT device:

* [Arduino - Wio Terminal](wio-terminal-soil-moisture.md)
* [Single-board computer - Raspberry Pi](pi-soil-moisture.md)
* [Single-board computer - Virtual device](virtual-device-soil-moisture.md)

## Sensor calibration

Sensors dey measure electrical properties like resistance or capacitance.

> 🎓 Resistance, wey dem dey measure in ohms (Ω) na how much e dey resist electric current wey dey pass through something. When dem apply voltage to material, di amount of current wey pass through am depend on di material resistance. You fit read more for di [electrical resistance page for Wikipedia](https://wikipedia.org/wiki/Electrical_resistance_and_conductance).

> 🎓 Capacitance, wey dem dey measure in farads (F), na how component or circuit fit collect and store electrical energy. You fit read more about capacitance for di [capacitance page for Wikipedia](https://wikipedia.org/wiki/Capacitance).

Dis measurements no dey useful every time—imagine temperature sensor wey give you measurement of 22.5KΩ! Instead, dem need calibrate di measured value and convert am to useful unit. Dis mean say dem dey match di values wey dem measure wit di quantity wey dem dey measure, so dem fit convert new measurements to di correct unit.

Some sensors dey come already calibrated. For example, di temperature sensor wey you use for di last lesson don already calibrate am so e fit return temperature measurement in °C. For factory, dem go expose di first sensor wey dem make to different temperatures wey dem know, then dem go measure di resistance. Dem go use dis one build calculation wey fit convert di measured value in Ω (di unit for resistance) go °C.

> 💁 Dem dey call di formula to calculate resistance from temperature di [Steinhart–Hart equation](https://wikipedia.org/wiki/Steinhart–Hart_equation).

### Soil moisture sensor calibration

Dem dey measure how wet soil be by using gravimetric or volumetric water content.

* Gravimetric na di weight of water inside one unit weight of soil wey dem measure, as kilograms of water per kilogram of dry soil
* Volumetric na di volume of water inside one unit volume of soil wey dem measure, as cubic metres of water per cubic metre of dry soil

> 🇺🇸 For Americans, because di units dey consistent, dem fit measure dis in pounds instead of kilograms, or cubic feet instead of cubic metres.

Soil moisture sensors dey measure electrical resistance or capacitance. Dis one no depend on soil moisture only; e depend on soil type too, because di things inside di soil fit change im electrical characteristics. Ideally, dem suppose calibrate sensors—meaning dem go take readings from di sensor and compare dem wit measurements wey dem get through more scientific method. For example, lab fit calculate gravimetric soil moisture by using samples dem take from one particular field some times every year. Dem fit use dis numbers calibrate di sensor, so di sensor reading go match di gravimetric soil moisture.

![Graph of voltage against soil moisture content](../../../../../translated_images/pcm/soil-moisture-to-voltage.df86d80cda158700.webp)

Di graph wey dey above show how to calibrate sensor. Dem record di voltage for soil sample, then measure am for lab by comparing di weight when e wet to di weight when e dry (by weighing am when e wet, drying am inside oven, then weighing am when e dry). After dem don take some readings, dem fit plot dem for graph and draw line wey match di points. Dem fit use dis line convert soil moisture sensor readings wey IoT device take to actual soil moisture measurements.

💁 For resistive soil moisture sensors, voltage dey go up as soil moisture dey increase. For capacitive soil moisture sensors, voltage dey go down as soil moisture dey increase, so dia graphs go slope down, no be up.

![Soil moisture value wey dem estimate from di graph](../../../../../translated_images/pcm/soil-moisture-to-voltage-with-reading.681cb3e1f8b68caf.webp)

Di graph wey dey above show voltage reading from soil moisture sensor. If you follow am reach di line for graph, you fit calculate di actual soil moisture.

Dis method mean say farmer only need get few lab measurements for one field, then e fit use IoT devices measure soil moisture—wey go make di time to take measurements much faster.

---

## 🚀 Challenge

Resistive and capacitive soil moisture sensors get some differences. Wetin be di differences, and which type (if any) na di best one for farmer to use? E answer dey change between developing and developed countries?

## Quiz after di lesson

[Quiz after di lesson](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/12)

## Review and study by yourself

Read about di hardware and protocols wey sensors and actuators dey use:

* [GPIO Wikipedia page](https://wikipedia.org/wiki/General-purpose_input/output)
* [UART Wikipedia page](https://wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter)
* [SPI Wikipedia page](https://wikipedia.org/wiki/Serial_Peripheral_Interface)
* [I<sup>2</sup>C Wikipedia page](https://wikipedia.org/wiki/I²C)
* [Zigbee Wikipedia page](https://wikipedia.org/wiki/Zigbee)

## Assignment

[Calibrate your sensor](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->