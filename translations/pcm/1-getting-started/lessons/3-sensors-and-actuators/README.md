# Make sensors and actuators interact wit di physical world

![A sketchnote wey give overview of dis lesson](../../../../../translated_images/pcm/lesson-3.cc3b7b4cd646de59.webp)

> Sketchnote na by [Nitya Narasimhan](https://github.com/nitya). Click di image make e big pass.

Dem teach dis lesson as part of di [Hello IoT series](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) wey come from [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Dem teach di lesson for 2 videos — one 1-hour lesson, and one 1-hour office hour wey go deep inside some parts of di lesson and answer questions.

[![Lesson 3: Make Sensors and Actuators Interact wit di Physical World](https://img.youtube.com/vi/Lqalu1v6aF4/0.jpg)](https://youtu.be/Lqalu1v6aF4)

[![Lesson 3: Make Sensors and Actuators Interact wit di Physical World - Office hours](https://img.youtube.com/vi/qR3ekcMlLWA/0.jpg)](https://youtu.be/qR3ekcMlLWA)

> 🎥 Click di images wey dey up to watch di videos

## Quiz before di lecture

[Quiz before di lecture](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/5)

## Introduction

Dis lesson go introduce two important concepts for your IoT device — sensors and actuators. You go also use both of dem yourself, add light sensor to your IoT project, then add LED wey light level dey control, so you go build nightlight.

For dis lesson, we go cover:

* [Wetin be sensors?](#what-are-sensors)
* [Use sensor](#use-a-sensor)
* [Types of sensor](#sensor-types)
* [Wetin be actuators?](#what-are-actuators)
* [Use actuator](#use-an-actuator)
* [Types of actuator](#actuator-types)

## Wetin be sensors?

Sensors na hardware devices wey dey sense di physical world — dat is, dem dey measure one or more things around dem and send di information to IoT device. Sensors cover plenty different devices because plenty things fit dey measured, from natural things like air temperature to physical interaction like movement.

Some common sensors na:

* Temperature sensors — dem dey sense air temperature or di temperature of wetin dem dey inside. For hobbyists and developers, dem often dey combined wit air pressure and humidity for one sensor.
* Buttons — dem dey sense when person press dem.
* Light sensors — dem dey detect how much light dey, and dem fit detect particular colours, UV light, IR light, or general visible light.
* Cameras — dem dey sense wetin di world look like by taking photo or streaming video.
* Accelerometers — dem dey sense movement for different directions.
* Microphones — dem dey sense sound, whether na general sound level or sound wey come from particular direction.

✅ Do small research. Wetin be di sensors wey your phone get?

All sensors get one thing wey be common — dem dey turn anything wey dem sense into electrical signal wey IoT device fit understand. How dem go understand dis electrical signal depend on di sensor, and di communication protocol wey dem use to communicate wit di IoT device.

## Use sensor

Follow di guide wey match below to add sensor to your IoT device:

* [Arduino - Wio Terminal](wio-terminal-sensor.md)
* [Single-board computer - Raspberry Pi](pi-sensor.md)
* [Single-board computer - Virtual device](virtual-device-sensor.md)

## Types of sensor

Sensors dey either analog or digital.

### Analog sensors

Some of di simplest sensors na analog sensors. IoT device dey send voltage enter dis sensors, di sensor parts dey adjust di voltage, and dem dey measure di voltage wey come out from di sensor to get di sensor value.

> 🎓 Voltage na measurement of how much force dey push electricity from one place go another, like from positive terminal of battery go negative terminal. For example, normal AA battery na 1.5V (V na di sign for volts) and e fit push electricity wit force of 1.5V from im positive terminal go im negative terminal. Different electrical hardware need different voltage to work. For example, LED fit light wit between 2-3V, but 100W filament lightbulb go need 240V. You fit read more about voltage for di [Voltage page for Wikipedia](https://wikipedia.org/wiki/Voltage).

One example na potentiometer. Na dial wey you fit turn between two positions, and di sensor dey measure how e turn.

![Potentiometer wey dem set for middle position: e receive 5 volts and return 3.8 volts](../../../../../translated_images/pcm/potentiometer.35a348b9ce22f6ec.webp)

Di IoT device go send electrical signal enter di potentiometer wit voltage, like 5 volts (5V). As dem dey adjust di potentiometer, e dey change di voltage wey come out from di other side. Imagine say di potentiometer get dial wey dem label from 0 reach [11](https://wikipedia.org/wiki/Up_to_eleven), like volume knob for amplifier. When di potentiometer dey completely off (0) den 0V (0 volts) go come out. When e dey completely on (11), 5V (5 volts) go come out.

> 🎓 Dis explanation no cover everything, and you fit read more about potentiometers and variable resistors for di [potentiometer Wikipedia page](https://wikipedia.org/wiki/Potentiometer).

Di IoT device go then read di voltage wey come out from di sensor, and e fit respond to am. Depending on di sensor, dis voltage fit be any kind value or e fit match standard unit. For example, analog temperature sensor wey use [thermistor](https://wikipedia.org/wiki/Thermistor) dey change im resistance depending on temperature. Code fit then calculate di output voltage and change am to temperature for Kelvin, and from dere to °C or °F.

✅ Wetin you tink go happen if di sensor return voltage wey pass di one wey dem send (for example, if e come from external power supply)? ⛔️ NO test am.

#### Analog to digital conversion

IoT devices na digital — dem no fit work wit analog values; na only 0s and 1s dem dey work wit. Dis mean say dem need change analog sensor values to digital signal before dem fit process am. Plenty IoT devices get analog-to-digital converters (ADCs) to change analog input to digital versions of di values. Sensors fit also work wit ADCs through connector board. For example, for Seeed Grove ecosystem wit Raspberry Pi, analog sensors dey connect to special ports for one 'hat' wey dey sit on top di Pi and connect to di Pi GPIO pins. Di hat get ADC wey dey change voltage to digital signal wey fit comot through di Pi GPIO pins.

Imagine say you get analog light sensor wey connect to IoT device wey dey use 3.3V, and e dey return value of 1V. Dis 1V no mean anything for digital world, so dem need change am. Dem go use scale wey depend on di device and sensor to change voltage to analog value. One example na Seeed Grove light sensor wey dey give values from 0 to 1,023. For dis sensor wey dey run on 3.3V, 1V output go be value of 300. IoT device no fit handle 300 as analog value, so dem go change di value to `0000000100101100`, di binary version of 300 by di Grove hat. Di IoT device go then process am.

✅ If you no sabi binary, do small research to learn how dem dey show numbers wit 0s and 1s. Di [BBC Bitesize introduction to binary lesson](https://www.bbc.co.uk/bitesize/guides/zwsbwmn/revision/1) na good place to start.

From coding side, libraries wey come wit sensors dey usually handle all dis, so you no need worry about dis conversion yourself. For Grove light sensor, you go use di Python library and call di `light` property, or use di Arduino library and call `analogRead` to get value of 300.

### Digital sensors

Digital sensors dey detect di world around dem through changes for electrical voltage, just like analog sensors. Di difference be say dem dey output digital signal, either by measuring only two states or by using ADC wey dey inside dem. Digital sensors dey become more common so people no go need ADC for connector board or inside di IoT device itself.

Button or switch na di simplest digital sensor. E get two states: on or off.

![Dem send 5 volts enter button. If nobody press am, e go return 0 volts; if person press am, e go return 5 volts](../../../../../translated_images/pcm/button.eadb560b77ac45e5.webp)

Pins for IoT devices, like GPIO pins, fit measure dis signal directly as 0 or 1. If di voltage wey dem send na di same as di one wey come back, di value wey dem read na 1; otherwise, di value na 0. Dem no need change di signal because e fit only be 1 or 0.

> 💁 Voltage no dey ever exact, especially because di parts inside sensor get some resistance, so normally dem allow small difference. For example, Raspberry Pi GPIO pins dey work on 3.3V, and dem dey read any return signal above 1.8V as 1, and below 1.8V as 0.

* 3.3V enter di button. Di button dey off, so 0V come out, giving value of 0
* 3.3V enter di button. Di button dey on, so 3.3V come out, giving value of 1

More advanced digital sensors dey read analog values, then dem dey use ADCs wey dey inside dem to change am to digital signals. For example, digital temperature sensor still dey use thermocouple the same way analog sensor dey use am, and e still dey measure how di voltage change because of di thermocouple resistance for di current temperature. Instead of returning analog value and depending on di device or connector board to change am to digital signal, ADC wey dey inside di sensor go change di value and send am as series of 0s and 1s to IoT device. Dem dey send these 0s and 1s the same way dem dey send digital signal for button: 1 mean full voltage and 0 mean 0v.

![Digital temperature sensor wey dey change analog reading to binary data, where 0 mean 0 volts and 1 mean 5 volts, before e send am to IoT device](../../../../../translated_images/pcm/temperature-as-digital.85004491b977bae1.webp)

Sending digital data dey allow sensors to become more complex and send more detailed data, even encrypted data for sensors wey need security. One example na camera. Dis sensor dey capture image and send am as digital data wey contain di image, usually for compressed format like JPEG, for IoT device to read. E fit even stream video by capturing images and sending either each complete image frame or compressed video stream.

## Wetin be actuators?

Actuators dey do di opposite of sensors — dem dey change electrical signal from your IoT device to interaction wit di physical world, like producing light or sound, or moving motor.

Some common actuators na:

* LED — e dey produce light when person turn am on
* Speaker — e dey produce sound based on di signal wey dem send am, from simple buzzer to audio speaker wey fit play music
* Stepper motor — e dey change signal to set amount of rotation, like turning dial by 90°
* Relay — dem na switches wey electrical signal fit turn on or off. Dem dey allow small voltage from IoT device to turn on bigger voltage.
* Screens — dem na more complex actuators wey dey show information for display wey get many parts. Screens fit be simple LED displays or high-resolution video monitors.

✅ Do small research. Wetin be di actuators wey your phone get?

## Use actuator

Follow di guide wey match below to add actuator to your IoT device, make sensor control am, and build IoT nightlight. E go collect light levels from light sensor, then use LED as actuator to produce light when di light level wey e detect too low.

![Flow chart of di assignment wey show how dem dey read and check light levels, and how LED go turn on](../../../../../translated_images/pcm/assignment-1-flow.7552a51acb1a5ec8.webp)

* [Arduino - Wio Terminal](wio-terminal-actuator.md)
* [Single-board computer - Raspberry Pi](pi-actuator.md)
* [Single-board computer - Virtual device](virtual-device-actuator.md)

## Types of actuator

Like sensors, actuators dey either analog or digital.

### Analog actuators

Analog actuators dey take analog signal and change am to some kind interaction. Di interaction dey change based on di voltage wey dem supply.

One example na light wey person fit dim, like di ones wey you fit get for your house. Di amount of voltage wey dem supply to di light dey determine how bright e go be.

![Light wey dim when voltage low and shine brighter when voltage high](../../../../../translated_images/pcm/dimmable-light.9ceffeb195dec1a8.webp)

Just like sensors, the real IoT device dey work with digital signals, no be analog. This mean say to send analog signal, the IoT device need digital-to-analog converter (DAC), either directly for the IoT device or for connector board. E go change the 0s and 1s from the IoT device to analog voltage wey the actuator fit use.

✅ Wetin you think say go happen if the IoT device send voltage wey pass wetin the actuator fit handle?
⛔️ NO test am.

#### Pulse-Width Modulation

Another way to change digital signals from IoT device to analog signal na pulse-width modulation. E involve sending plenty short digital pulses wey dey act as if dem be analog signal.

For example, you fit use PWM to control motor speed.

Imagine say you dey control motor wey get 5V supply. You send short pulse to the motor, change the voltage make e high (5V) for two hundredths of a second (0.02s). During that time, your motor fit turn one tenth of one full turn, or 36°. The signal go pause for two hundredths of a second (0.02s), as e send low signal (0V). Each cycle of on then off dey last 0.04s. The cycle go repeat again.

![How pulse-width modulation dey make motor turn at 150 RPM](../../../../../translated_images/pcm/pwm-motor-150rpm.83347ac04ca38482.webp)

This mean say for one second, you get 25 pulses of 5V wey each last 0.02s and make the motor turn, and each pulse get 0.02s pause of 0V wey no make the motor turn. Each pulse make the motor turn one tenth of one full turn, so the motor go complete 2.5 turns per second. You don use digital signal make the motor turn 2.5 times per second, or 150 [turns per minute](https://wikipedia.org/wiki/Revolutions_per_minute) (na non-standard way to measure how fast something dey turn).

```output
25 pulses per second x 0.1 rotations per pulse = 2.5 rotations per second
2.5 rotations per second x 60 seconds in a minute = 150rpm
```

> 🎓 When PWM signal dey on for half of the time, and off for the other half, dem dey call am [50% duty cycle](https://wikipedia.org/wiki/Duty_cycle). Dem dey measure duty cycles as the percentage of time wey the signal dey on, compared with when e dey off.

![How pulse-width modulation dey make motor turn at 75 RPM](../../../../../translated_images/pcm/pwm-motor-75rpm.a5e4c939934b6e14.webp)

You fit change motor speed by changing how long the pulses be. For example, with the same motor, you fit keep the cycle time as 0.04s, make the on pulse half as long at 0.01s, and make the off pulse longer at 0.03s. You still get the same number of pulses per second (25), but each on pulse no reach half the length. Pulse wey be half the length go make the motor turn one twentieth of one full turn, and at 25 pulses per second e go complete 1.25 turns per second or 75rpm. By changing the pulse speed of digital signal, you don cut the speed of analog motor by half.

```output
25 pulses per second x 0.05 rotations per pulse = 1.25 rotations per second
1.25 rotations per second x 60 seconds in a minute = 75rpm
```

✅ How you go make the motor turn smoothly, especially when e dey move slowly? You go use small number of long pulses with long pauses, or plenty very short pulses with very short pauses?

> 💁 Some sensors too dey use PWM to change analog signals to digital signals.

> 🎓 You fit read more about pulse-width modulation for the [pulse-width modulation page for Wikipedia](https://wikipedia.org/wiki/Pulse-width_modulation).

### Digital actuators

Digital actuators, like digital sensors, either get two states wey high or low voltage dey control, or dem get DAC inside wey fit change digital signal to analog one.

One simple digital actuator na LED. When device send digital signal of 1, e go send high voltage wey go light the LED. When e send digital signal of 0, the voltage go drop to 0V and the LED go off.

![LED dey off for 0 volts and on for 5V](../../../../../translated_images/pcm/led.ec6d94f66676a174.webp)

✅ Wetin other simple actuators wey get two states you fit think of? One example na solenoid, wey be electromagnet wey person fit turn on to do things like move door bolt wey dey lock/or unlock door.

More advanced digital actuators, like screens, need make dem send digital data in certain formats. Dem usually come with libraries wey make am easier to send the correct data to control dem.

---

## 🚀 Challenge

For the challenge for the last two lessons, you list as many IoT devices as you fit find for your house, school or workplace, and decide whether dem dey built around microcontrollers, single-board computers, or even mix of both.

For every device wey you list, wetin be the sensors and actuators wey dem connect to? Wetin be the purpose of each sensor and actuator wey dem connect to these devices?

## Quiz after lecture

[Quiz after lecture](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/6)

## Review and Self Study

* Read about electricity and circuits for [ThingLearn](http://thinglearn.jenlooper.com/curriculum/).
* Read about different types of temperature sensors for the [Seeed Studios Temperature Sensors guide](https://www.seeedstudio.com/blog/2019/10/14/temperature-sensors-for-arduino-projects/)
* Read about LEDs for the [Wikipedia LED page](https://wikipedia.org/wiki/Light-emitting_diode)

## Assignment

[Research sensors and actuators](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->