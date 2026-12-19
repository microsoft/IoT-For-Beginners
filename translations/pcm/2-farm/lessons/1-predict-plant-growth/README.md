# Use IoT predict how plant go grow

![Sketchnote wey show wetin dis lesson dey about](../../../../../translated_images/pcm/lesson-5.42b234299279d263.webp)

> Sketchnote na by [Nitya Narasimhan](https://github.com/nitya). Click di image make e big pass.

## Quiz before lesson

[Quiz before lesson](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Introduction

Plants need some things to grow - water, carbon dioxide, nutrients, light, and heat. For dis lesson, you go learn how to calculate how fast plants dey grow and mature by measuring air temperature.

For dis lesson, we go cover:

* [Digital agriculture](#digital-agriculture)
* [Why temperature matter for farming?](#why-is-temperature-important-when-farming)
* [Measure temperature for di surroundings](#measure-ambient-temperature)
* [Growing degree days (GDD)](#growing-degree-days)
* [Calculate GDD with temperature sensor data](#calculate-gdd-using-temperature-sensor-data)

## Digital agriculture

Digital Agriculture dey change how we farm, as we dey use tools to collect, store and analyze data from farming. We dey currently inside one period wey World Economic Forum describe as di 'Fourth Industrial Revolution', and dem don call di rise of digital agriculture di 'Fourth Agricultural Revolution', or 'Agriculture 4.0'.

> 🎓 Di term Digital Agriculture dey also include di whole 'agriculture value chain', wey mean di full journey from farm reach table. E include tracking produce quality as dem dey ship and process food, warehouse and e-commerce systems, even apps to rent tractor!

Dis changes dey help farmers increase how much dem harvest, use less fertilizer and pesticide, and use water better. Even though na mostly richer countries dey use am, sensors and other devices dey gradually become cheaper, so people for developing countries fit access dem more easily.

Some methods wey digital agriculture make possible na:

* Temperature measurement - measuring temperature dey help farmers predict how plants go grow and mature.
* Automatic watering - measuring how wet soil be and switching on irrigation systems when di soil too dry, instead of watering by time. Watering by time fit make crops get too little water during hot, dry weather, or too much water when e dey rain. If dem water only when soil need am, farmers fit use water better.
* Pest control - farmers fit use cameras wey dey on automatic robots or drones to check for pests, then spray pesticide only where e necessary. Dis dey reduce how much pesticide dem use and how much pesticide dey run off enter local water supplies.

✅ Do small research. Which other methods people dey use to improve how much farms dey produce?

> 🎓 Dem dey use di term 'Precision Agriculture' to describe observing, measuring and responding to crops for each field, or even different parts of one field. Dis include measuring water, nutrient and pest levels and responding accurately, like watering only small part of a field.

## Why temperature matter for farming?

When people dey learn about plants, most students dey learn say water, light, carbon dioxide (CO<sub>2</sub>) and nutrients dey necessary. Plants also need warmth to grow - na why plants dey bloom for spring as temperature dey rise, why snowdrops or daffodils fit sprout early after short warm weather, and why hothouses and greenhouses dey help plants grow well.

> 🎓 Hothouses and greenhouses dey do similar work, but dem get one important difference. Dem dey heat hothouses artificially, so farmers fit control temperature better; greenhouses dey depend on sun for warmth, and usually na only windows or other openings dem fit use to let heat comot.

Plants get base or minimum temperature, optimal temperature, and maximum temperature, and dem all depend on average temperature each day.

* Base temperature - na di minimum average temperature for one day wey plant need to grow.
* Optimum temperature - na di best average temperature for one day to get di most growth.
* Maximum temperature - na di highest temperature wey plant fit withstand. If temperature pass dis one, di plant go stop growing to try save water and stay alive.

> 💁 Na average temperatures be dis, averaged from di temperature for daytime and nighttime. Plants also need different temperatures for day and night make dem fit photosynthesize better and save energy for night.

Each plant species get different base, optimal and maximum values. Na why some plants dey grow well for hot countries, while others dey do better for cold countries.

✅ Do small research. For any plants wey dey your garden, school, or local park, see if you fit find their base temperature.

![Graph wey show growth rate dey rise as temperature dey rise, then dey drop when temperature too high](../../../../../translated_images/pcm/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

Di graph above show example of growth rate against temperature. Before temperature reach di base temperature, plant no dey grow. Di growth rate dey increase till e reach di optimum temperature, then e dey fall after dat highest point. When temperature reach di maximum, growth go stop.

Di shape of dis graph dey change from one plant species to another. Some dey drop sharply when temperature pass di optimum, while some dey rise more slowly from di base reach di optimum.

> 💁 For farmer to get di best growth, dem need know di three temperature values and understand di shape of di graphs for di plants wey dem dey grow.

If farmer fit control temperature, for example for commercial hothouse, dem fit set am best for their plants. For example, commercial hothouse wey dey grow tomatoes go set temperature around 25°C during daytime and 20°C for night to make dem grow fastest.

> 🍅 If dem combine dis temperatures with artificial lights, fertilizers and controlled CO<sub>2</sub> levels, commercial growers fit grow and harvest all year round.

## Measure temperature for di surroundings

Temperature sensors fit work with IoT devices to measure temperature for di surroundings.

### Task - measure temperature

Follow di guide wey match your IoT device to monitor temperature:

* [Arduino - Wio Terminal](wio-terminal-temp.md)
* [Single-board computer - Raspberry Pi](pi-temp.md)
* [Single-board computer - Virtual device](virtual-device-temp.md)

## Growing degree days

Growing degree days (wey dem also dey call growing degree units) na one way to measure how plants dey grow, based on temperature. If we assume say plant get enough water, nutrients and CO<sub>2</sub>, temperature go determine how fast e grow.

Dem dey calculate growing degree days, or GDD, for each day as di average temperature in Celsius for dat day minus di plant base temperature, if di average pass di base temperature. Each plant need certain number of GDD to grow, flower or produce and mature a crop. Di more GDD for each day, di faster di plant go grow.

> 🇺🇸 For Americans, dem fit also calculate growing degree days with Fahrenheit. 5 GDD<sup>C</sup> (growing degree days in Celsius) na di same as 9 GDD<sup>F</sup> (growing degree days in Fahrenheit).

Di full formula for GDD get small complication, but dem dey often use one simplified equation as good estimate:

![GDD = T max plus T min divided by 2, then subtract T base](../../../../../translated_images/pcm/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** - na di number of growing degree days
* **T<sub>max</sub>** - na di highest temperature for dat day in degrees Celsius
* **T<sub>min</sub>** - na di lowest temperature for dat day in degrees Celsius
* **T<sub>base</sub>** - na di plant base temperature in degrees Celsius

> 💁 Some versions dey handle T<sub>max</sub> wey pass 30°C or T<sub>min</sub> wey fall below T<sub>base</sub>, but for now we no go worry about dem.

### Example - Corn/Maize 🌽

E depend on di variety, corn (or maize) need between 800 and 2,700 GDD to mature, and e get base temperature of 10°C.

For di first day wey temperature pass di base temperature, dem measure dis temperatures:

| Measurement | Temp °C |
| :---------- | :-----: |
| Maximum     | 16      |
| Minimum     | 12      |

Put dis numbers inside our calculation:

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

Dis one give dis calculation:

![GDD = 16 plus 12 divided by 2, then subtract 10, so di answer na 4](../../../../../translated_images/pcm/gdd-calculation-corn.64a58b7a7afcd0df.webp)

Di corn receive 4 GDD dat day. If we assume say di corn variety need 800 GDD days to mature, e go need another 796 GDD to mature.

✅ Do small research. For any plants wey dey your garden, school, or local park, see if you fit find di number of GDD wey dem need to mature or produce crops.

## Calculate GDD with temperature sensor data

Plants no dey grow according to fixed dates - for example, you no fit plant seed and know say e go produce fruit exactly 100 days later. Instead, as farmer, you fit get rough idea how long e go take plant to grow, then you go check every day to see when crops don ready.

Dis one dey cause plenty extra work for big farm, and farmer fit miss crops wey don ready earlier than dem expect. If farmer measure temperature, e fit calculate di GDD wey plant don receive, so dem go only need check am when e don near di expected maturity time.

If farmer collect temperature data with IoT device, dem fit get automatic notification when plants don near maturity. One common way to set dis up na to make IoT devices measure temperature, then publish dis telemetry data over di Internet with something like MQTT. Server code go then listen for dis data and save am somewhere, like inside database. Dis mean dem fit analyze di data later, for example, run nightly job to calculate di GDD for di day, add together di GDD for each crop so far, and send alert if plant don near maturity.

![Dem dey send telemetry data go server, then save am inside database](../../../../../translated_images/pcm/save-telemetry-database.ddc9c6bea0c5ba39.webp)

Server code fit also add extra information to di data. For example, IoT device fit publish identifier to show which device e be, and server code fit use am find di device location and di crops wey e dey monitor. E fit also add basic data like current time, because some IoT devices no get di hardware wey dem need to track correct time, or dem need extra code to read current time over di Internet.

✅ Why you tink say different fields fit get different temperatures?

### Task - publish temperature information

Follow di guide wey match your IoT device to publish temperature data over MQTT so dem fit analyze am later:

* [Arduino - Wio Terminal](wio-terminal-temp-publish.md)
* [Single-board computer - Raspberry Pi/Virtual IoT device](single-board-computer-temp-publish.md)

### Task - capture and store di temperature information

Once di IoT device don dey publish telemetry, dem fit write server code to subscribe to dis data and store am. Instead of saving am inside database, di server code go save am to one Comma Separated Values (CSV) file. CSV files dey store data as rows of text values, and comma dey separate each value, while each record dey start for new line. Dem dey convenient, easy for people to read, and plenty programs support dem as file format.

Di CSV file go get two columns - *date* and *temperature*. Di *date* column go get di current date and time wey server receive di message, while di *temperature* go come from di telemetry message.

1. Repeat di steps for lesson 4 to create server code wey go subscribe to telemetry. You no need add code to publish commands.

    Di steps na:

    * Set up and activate Python Virtual Environment

    * Install di paho-mqtt pip package

    * Write di code to listen for MQTT messages wey dem publish for telemetry topic

      > ⚠️ If you need am, you fit refer to [di instructions for lesson 4 about how to create Python app to receive telemetry](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Name di folder for dis project `temperature-sensor-server`.

1. Make sure say di `client_name` match dis project:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Add dis imports for di top of di file, below di imports wey already dey there:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Dis one import one library to read files, one library to work with CSV files, and one library wey go help with dates and times.

1. Add dis code before di `handle_telemetry` function:

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Dis code declare some constants for di name of di file wey dem go write to, and di names of di column headers for di CSV file. Traditionally, di first row for CSV file get column headers wey comma dey separate.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Add di code wey dey follow for di end of di `handle_telemetry` function:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Dis code go open di CSV file, then add one new row for di end. Di row get di current date and time wey dem format make person fit read am, followed by di temperature wey come from di IoT device. Dem store di data for [ISO 8601 format](https://wikipedia.org/wiki/ISO_8601) wit di timezone, but without microseconds.

1. Run dis code di same way as before, make sure say your IoT device dey send data. Dem go create one CSV file wey dem call `temperature.csv` for di same folder. If you view am, you go see date/times and temperature measurements:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Run dis code for some time to capture data. E go better make you run am for one whole day to gather enough data for GDD calculations.

    > 💁 If you dey use Virtual IoT Device, select di random checkbox and set one range so you no go dey get di same temperature every time dem return di temperature value.
    ![Select di random checkbox and set one range](../../../../../translated_images/pcm/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 If you wan run dis for one whole day, you need make sure say di computer wey your server code dey run on no go sleep, either by changing your power settings, or running something like [dis Python script wey dey keep di system active](https://github.com/jaqsparow/keep-system-active).
    
> 💁 You fit find dis code for di [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) folder.

### Task - calculate GDD wit di data wey dem store

After di server don capture temperature data, dem fit calculate di GDD for one plant.

Di steps to do dis by hand na:

1. Find di base temperature for di plant. For example, di base temperature for strawberries na 10°C.

1. From di `temperature.csv`, find di highest and lowest temperatures for di day

1. Use di GDD calculation wey dem give before to calculate GDD

For example, if di highest temperature for di day na 25°C, and di lowest na 12°C:

![GDD = 25 plus 12, divide by 2, then subtract 10 from di result to get 8.5](../../../../../translated_images/pcm/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

So di strawberries don receive **8.5** GDD. Strawberries need around 250 GDD to bear fruit, so e still get some time to go.

---

## 🚀 Challenge

Plants need more than heat to grow. Wetin else dem need?

For these things, find out whether sensors dey wey fit measure dem. How about actuators to control these levels? How you go put together one or more IoT devices to make plant growth better?

## Quiz after di lecture

[Quiz after di lecture](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Review and study by yourself

* Read more about digital agriculture for di [Wikipedia page about Digital Agriculture](https://wikipedia.org/wiki/Digital_agriculture). Read more about precision agriculture for di [Wikipedia page about Precision Agriculture](https://wikipedia.org/wiki/Precision_agriculture).
* Di full growing degree days calculation get more steps pass di simplified one wey dem give here. Read more about di more complicated equation and how to handle temperatures wey dey below di baseline for di [Wikipedia page about Growing Degree Day](https://wikipedia.org/wiki/Growing_degree-day).
* Food fit scarce for future even if we still dey use di same farming methods. Learn more about hi-tech farming techniques for dis [Hi-Tech Farms of Future video for YouTube](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Assignment

[Show GDD data with a Jupyter Notebook](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->