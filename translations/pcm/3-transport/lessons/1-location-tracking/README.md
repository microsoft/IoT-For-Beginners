# Tracking location

![Sketchnote wey show overview of dis lesson](../../../../../translated_images/pcm/lesson-11.9fddbac4b664c6d5.webp)

> Na [Nitya Narasimhan](https://github.com/nitya). Klik di image to see am bigger.

## Quiz before lesson

[Quiz before lesson](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/21)

## Introduction

Di main process to carry food from farmer go consumer na to load boxes of farm produce for trucks, ships, airplanes, or other commercial transport vehicles, then deliver di food somewhere — either straight to customer, or to central hub or warehouse for processing. Di whole process from farm reach consumer dey part of process wey dem dey call *supply chain*. Di video below from W. P. Carey School of Business for Arizona State University dey explain di idea of supply chain and how dem dey manage am, with more details.

[![Wetin be Supply Chain Management? Video from W. P. Carey School of Business for Arizona State University](https://img.youtube.com/vi/Mi1QBxVjZAw/0.jpg)](https://www.youtube.com/watch?v=Mi1QBxVjZAw)

> 🎥 Klik di image wey dey above to watch video

To add IoT devices fit make your supply chain work much better, so you fit manage where items dey, plan transport and how dem handle goods better, and respond to problems faster.

When you dey manage plenty vehicles like trucks, e dey helpful to know where each vehicle dey at any time. Dem fit put GPS sensors for vehicles wey dey send dia location go IoT systems, so owners fit know exactly where dem dey, see di route wey dem don take, and know when dem go reach dia destination. Most vehicles dey operate for places wey WiFi no cover, so dem dey use cellular networks to send dis kind data. Sometimes dem dey build di GPS sensor inside more complex IoT devices like electronic log books. These devices dey track how long truck don dey on di road to make sure say drivers dey follow local laws about working hours.

For dis lesson, you go learn how to track vehicle location with Global Positioning System (GPS) sensor.

For dis lesson, we go cover:

* [Vehicles wey dey connected](#connected-vehicles)
* [Geospatial coordinates](#geospatial-coordinates)
* [Global Positioning Systems (GPS)](#global-positioning-systems-gps)
* [Read GPS sensor data](#read-gps-sensor-data)
* [NMEA GPS data](#nmea-gps-data)
* [Decode GPS sensor data](#decode-gps-sensor-data)

## Vehicles wey dey connected

IoT dey change how dem dey transport goods by creating fleets of *vehicles wey dey connected*. These vehicles dey connected to central IT systems wey dey report information about dia location and other sensor data. Fleet of vehicles wey dey connected get plenty benefits:

* Tracking location — you fit know exactly where vehicle dey anytime, so you fit:

  * Get alert when vehicle dey near to reach destination, so you fit prepare team to unload am
  * Find stolen vehicles
  * Join location and route data with traffic problems to allow you change vehicle route while e dey on journey
  * Follow tax rules. Some countries dey charge vehicles based on how many miles dem drive for public roads (like [New Zealand's RUC](https://www.nzta.govt.nz/vehicles/licensing-rego/road-user-charges/)), so if you know when vehicle dey on public roads versus private roads, e go easier to calculate tax wey you owe.
  * Know where to send maintenance team if vehicle break down

* Driver telemetry — being able to make sure say drivers dey follow speed limits, dey turn corners at correct speeds, dey brake early and well, and dey drive safely. Vehicles wey dey connected fit get cameras too to record incidents. Dem fit connect dis to insurance, so good drivers go pay lower rates.

* Driver hours compliance — make sure say drivers drive only for di hours wey law allow, based on when dem start and stop di engine.

Dem fit join these benefits together — for example, join driver hours compliance with location tracking to change drivers’ route if dem no fit reach dia destination within di driving hours wey law allow. Dem fit also join dis with other vehicle-specific telemetry, like temperature data from trucks wey dey control temperature, so dem fit change vehicle route if di current route go make e impossible to keep goods at di right temperature.

> 🎓 Logistics na di process of carrying goods from one place go another, like from farm go supermarket through one or more warehouses. Farmer dey pack boxes of tomatoes wey dem load onto truck and carry go central warehouse, then dem put am for another truck wey fit carry different kinds of farm produce wey dem go deliver to supermarket.

GPS na di main part of vehicle tracking — sensors wey fit know exactly where dem dey anywhere for Earth. For dis lesson, you go learn how to use GPS sensor, starting with how to describe location for Earth.

## Geospatial coordinates

Dem dey use geospatial coordinates to describe points for surface of Earth, like how coordinates fit help draw one pixel for computer screen or position stitches for cross stitch. For one point, you get pair of coordinates. For example, Microsoft Campus for Redmond, Washington, USA dey for 47.6423109, -122.1390293.

### Latitude and longitude

Earth be sphere — circle wey get three dimensions. Because of dis, dem dey describe points by dividing am into 360 degrees, same as how circles dey work for geometry. Latitude dey measure how many degrees north to south, while longitude dey measure how many degrees east to west.

> 💁 Nobody really know di original reason why dem dey divide circles into 360 degrees. Di [degree (angle) page for Wikipedia](https://wikipedia.org/wiki/Degree_(angle)) talk about some possible reasons.

![Lines of latitude from 90° for North Pole, 45° halfway between North Pole and equator, 0° for equator, -45° halfway between equator and South Pole, and -90° for South Pole](../../../../../translated_images/pcm/latitude-lines.11d8d91dfb2014a5.webp)

Dem dey measure latitude with lines wey circle Earth and run parallel to equator, dividing Northern and Southern Hemispheres into 90° each. Equator dey for 0°, North Pole na 90°, wey dem also dey call 90° North, and South Pole dey for -90°, or 90° South.

Dem dey measure longitude by counting degrees east and west. Dem dey call di 0° starting point for longitude di *Prime Meridian*, and dem define am for 1884 as line wey run from North Pole go South Pole through di [British Royal Observatory for Greenwich, England](https://wikipedia.org/wiki/Royal_Observatory,_Greenwich).

![Lines of longitude wey run from -180° west of Prime Meridian, go 0° for Prime Meridian, reach 180° east of Prime Meridian](../../../../../translated_images/pcm/longitude-meridians.ab4ef1c91c064586.webp)

> 🎓 Meridian na imaginary straight line wey dey run from North Pole go South Pole and form half circle.

To measure longitude for one point, you go count how many degrees around equator from Prime Meridian reach one meridian wey pass through dat point. Longitude dey start from -180°, or 180° West, pass through 0° for Prime Meridian, reach 180°, or 180° East. 180° and -180° mean di same point, wey dem dey call antimeridian or 180th meridian. Dis meridian dey di opposite side of Earth from Prime Meridian.

> 💁 No mix up antimeridian with International Date Line. Dem dey roughly for di same place, but International Date Line no be straight line and e dey change direction to fit around geo-political boundaries.

✅ Do small research: Try find latitude and longitude of where you dey now.

### Degrees, minutes and seconds versus decimal degrees

Traditionally, dem dey measure latitude and longitude degrees with sexagesimal numbering, or base-60, wey be number system Ancient Babylonians use when dem first measure and record time and distance. You probably dey use sexagesimal every day without even knowing — you dey divide hours into 60 minutes and minutes into 60 seconds.

Dem dey measure longitude and latitude in degrees, minutes and seconds, and one minute na 1/60 of one degree, and one second na 1/60 minutes.

For example, for equator:

* 1° of latitude na **111.3 kilometers**
* One minute of latitude na 111.3/60 = **1.855 kilometers**
* One second of latitude na 1.855/60 = **0.031 kilometers**

Dem dey use one single quote mark for minute and double quote mark for second. For example, dem go write 2 degrees, 17 minutes, and 43 seconds as 2°17'43". Dem dey write parts of seconds as decimals; for example, half a second na 0°0'0.5".

Computers no dey work with base-60, so when most computer systems dey use GPS data, dem dey show these coordinates as decimal degrees. For example, 2°17'43" na 2.295277. Dem usually no dey include degree symbol.

Dem dey always write coordinates for one point as `latitude, longitude`, so di earlier example of Microsoft Campus at 47.6423109,-122.117198 get:

* Latitude of 47.6423109 (47.6423109 degrees north of equator)
* Longitude of -122.1390293 (122.1390293 degrees west of Prime Meridian).

![Microsoft Campus at 47.6423109,-122.117198](../../../../../translated_images/pcm/microsoft-gps-location-world.a321d481b010f6ad.webp)

## Global Positioning Systems (GPS)

GPS systems dey use plenty satellites wey dey orbit Earth to find your position. You don probably use GPS systems without knowing — to find where you dey on map app for your phone like Apple Maps or Google Maps, to see where your ride dey for ride-hailing app like Uber or Lyft, or when you dey use satellite navigation (sat-nav) for your car.

> 🎓 Di satellites for satellite navigation na GPS satellites!

GPS systems dey work because plenty satellites dey send signal with each satellite’s current position and accurate timestamp. Dem dey send these signals through radio waves, and antenna inside GPS sensor dey detect dem. GPS sensor go detect these signals, then use di current time to measure how long signal take to reach di sensor from satellite. Because radio waves dey move at constant speed, GPS sensor fit use di timestamp wey dem send to calculate how far di sensor dey from satellite. When e combine data and positions from at least 3 satellites, GPS sensor fit know exactly where e dey for Earth.

> 💁 GPS sensors need antennas to detect radio waves. Antennas wey dem build into trucks and cars with GPS inside dey position to get good signal, usually for windshield or roof. If you dey use separate GPS system, like smartphone or IoT device, make sure say antenna wey dem build into di GPS system or phone get clear view of sky, for example by mounting am for your windshield.

![When you know di distance from sensor reach plenty satellites, you fit calculate di location](../../../../../translated_images/pcm/gps-satellites.04acf1148fe25fbf.webp)

GPS satellites dey circle Earth, dem no dey stay for one fixed point above sensor, so location data include height above sea level as well as latitude and longitude.

Before, US military put limits on GPS accuracy, so e no fit pass around 5 meters. Dem remove dis limit for 2000, so accuracy fit reach 30 centimeters. E no always possible to get dis level of accuracy because signals fit get interference.

✅ If you get smartphone, open map app and see how accurate your location dey. E fit take small time before your phone detect plenty satellites and get more accurate location.

> 💁 Di satellites get atomic clocks wey dey very accurate, but dem dey run behind by 38 microseconds (0.0000038 seconds) per day compared with atomic clocks for Earth. Dis happen because time dey slow down as speed increase, just as Einstein’s special and general relativity theories predict — satellites dey travel faster than Earth dey rotate. Dem don use dis difference to prove predictions of special and general relativity, and GPS system design get adjustment for am. Time really dey run slower for GPS satellite.

Plenty countries and political unions don develop and launch GPS systems, including US, Russia, Japan, India, EU, and China. Modern GPS sensor fit connect to most of these systems to get faster and more accurate location readings.

> 🎓 Dem dey call groups of satellites wey each system launch constellations.

## Read GPS sensor data

Most GPS sensors dey send GPS data through UART.

> ⚠️ Dem don cover UART for [project 2, lesson 2](../../../2-farm/lessons/2-detect-soil-moisture/README.md#universal-asynchronous-receiver-transmitter-uart). Go back to dat lesson if you need am.

You fit use GPS sensor for your IoT device to get GPS data.

### Task — connect GPS sensor and read GPS data

Follow di correct guide to read GPS data with your IoT device:

* [Arduino - Wio Terminal](wio-terminal-gps-sensor.md)
* [Single-board computer - Raspberry Pi](pi-gps-sensor.md)
* [Single-board computer - Virtual device](virtual-device-gps-sensor.md)

## NMEA GPS data

Wen yu run ya code, yu for don see wetin fit look like nonsense for di output. Dis na actually standard GPS data, and every part get im own meaning.

GPS sensors dey send data wit NMEA messages, wey dey use di NMEA 0183 standard. NMEA na short form for di [National Marine Electronics Association](https://www.nmea.org), na US trade organization wey dey set standard for communication between marine electronics.

> 💁 Dis standard na proprietary, and dem dey sell am for at least US$2,000, but enough information about am dey for public domain, so dem don reverse-engineer most of di standard, and people fit use am for open-source and oda non-commercial code.

Dis messages na text-based. Each message get one *sentence* wey dey start wit one `$` character, followed by 2 characters wey show where di message come from (for example, GP for di US GPS system, GN for GLONASS, di Russian GPS system), and 3 characters wey show di kind of message. Di rest of di message na fields wey commas separate, and e end wit new line character.

Some kinds of messages wey fit come na:

| Type | Description |
| ---- | ----------- |
| GGA | GPS Fix Data, wey include latitude, longitude, and altitude of di GPS sensor, plus how many satellites dey for view to calculate dis fix. |
| ZDA | Di current date and time, including di local time zone |
| GSV | Details of di satellites wey dey for view - na di satellites wey di GPS sensor fit detect signal from |

> 💁 GPS data get timestamps, so if your IoT device need time, e fit get am from GPS sensor instead of depending on NTP server or internal real-time clock.

Di GGA message get di current location using di `(dd)dmm.mmmm` format, plus one character wey show direction. Di `d` for di format na degrees, and di `m` na minutes, wey get seconds as decimal minutes. For example, 2°17'43" go be 217.716666667 - 2 degrees, 17.716666667 minutes.

Di direction character fit be `N` or `S` for latitude, to show north or south, and `E` or `W` for longitude, to show east or west. For example, latitude of 2°17'43" go get direction character of `N`, while -2°17'43" go get direction character of `S`.

For example - di NMEA sentence `$GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67`

* Di latitude part na `4738.538654,N`, wey dey change am to 47.6423109 for decimal degrees. `4738.538654` na 47.6423109, and di direction na `N` (north), so na positive latitude.

* Di longitude part na `12208.341758,W`, wey dey change am to -122.1390293 for decimal degrees. `12208.341758` na 122.1390293°, and di direction na `W` (west), so na negative longitude.

## Decode GPS sensor data

Instead of using di raw NMEA data, e better make yu decode am into format wey dey more useful. Plenty open-source libraries dey wey yu fit use to help extract useful data from di raw NMEA messages.

### Task - decode GPS sensor data

Follow di guide wey concern am to decode GPS sensor data wit your IoT device:

* [Arduino - Wio Terminal](wio-terminal-gps-decode.md)
* [Single-board computer - Raspberry Pi/Virtual IoT device](single-board-computer-gps-decode.md)

---

## 🚀 Challenge

Write your own NMEA decoder! Instead of depending on third-party libraries to decode NMEA sentences, yu fit write your own decoder to extract latitude and longitude from NMEA sentences?

## Post-lecture quiz

[Post-lecture quiz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/22)

## Review & Self Study

* Read more about Geospatial Coordinates for di [Geographic coordinate system page on Wikipedia](https://wikipedia.org/wiki/Geographic_coordinate_system).
* Read about Prime Meridians for other celestial bodies apart from Earth for di [Prime Meridian page on Wikipedia](https://wikipedia.org/wiki/Prime_meridian#Prime_meridian_on_other_planetary_bodies)
* Research di different GPS systems wey different world governments and political unions dey use, like EU, Japan, Russia, India, and US.

## Assignment

[Investigate oda GPS data](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->