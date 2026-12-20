# Wissel met de fysieke wereld met sensoren en actuatoren

![Een schetsmatig overzicht van deze les](../../../../../translated_images/nl/lesson-3.cc3b7b4cd646de59.webp)

> Schets door [Nitya Narasimhan](https://github.com/nitya). Klik op de afbeelding voor een grotere versie.

Deze les werd gegeven als onderdeel van de [Hello IoT-serie](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) van de [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). De les werd gegeven in 2 video's: een les van 1 uur en een spreekuur van 1 uur waarin we dieper ingingen op onderdelen van de les en vragen beantwoordden.

[![Les 3: Wissel met de fysieke wereld met sensoren en actuatoren](https://img.youtube.com/vi/Lqalu1v6aF4/0.jpg)](https://youtu.be/Lqalu1v6aF4)

[![Les 3: Wissel met de fysieke wereld met sensoren en actuatoren - spreekuur](https://img.youtube.com/vi/qR3ekcMlLWA/0.jpg)](https://youtu.be/qR3ekcMlLWA)

> 🎥 Klik op de afbeeldingen hierboven om de video's te bekijken

## Quiz voorafgaand aan de les

[Quiz voorafgaand aan de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/5)

## Inleiding

In deze les maak je kennis met twee belangrijke concepten voor je IoT-apparaat: sensoren en actuatoren. Je gaat er ook zelf mee aan de slag door een lichtsensor aan je IoT-project toe te voegen en vervolgens een ledlampje toe te voegen dat wordt aangestuurd door het lichtniveau, zodat je effectief een nachtlampje bouwt.

In deze les behandelen we:

* [Wat zijn sensoren?](#what-are-sensors)
* [Een sensor gebruiken](#use-a-sensor)
* [Soorten sensoren](#sensor-types)
* [Wat zijn actuatoren?](#what-are-actuators)
* [Een actuator gebruiken](#use-an-actuator)
* [Soorten actuatoren](#actuator-types)

## Wat zijn sensoren?

Sensoren zijn hardwareapparaten die de fysieke wereld waarnemen: ze meten een of meer eigenschappen van hun omgeving en sturen de informatie naar een IoT-apparaat. Er bestaat een enorme verscheidenheid aan sensoren, omdat er zo veel dingen kunnen worden gemeten: van natuurlijke eigenschappen zoals de luchttemperatuur tot fysieke interacties zoals beweging.

Enkele veelvoorkomende sensoren zijn:

* Temperatuursensoren - deze meten de luchttemperatuur of de temperatuur van de omgeving waarin ze zijn ondergedompeld. Voor hobbyisten en ontwikkelaars worden ze vaak gecombineerd met een lucht druksensor en vochtigheidssensor in één sensor.
* Knoppen - deze detecteren wanneer erop wordt gedrukt.
* Lichtsensoren - deze detecteren lichtniveaus en kunnen specifiek zijn voor bepaalde kleuren, uv-licht, infraroodlicht of algemeen zichtbaar licht.
* Camera's - deze leggen een visuele weergave van de wereld vast door een foto te maken of video te streamen.
* Versnellingsmeters - deze detecteren beweging in meerdere richtingen.
* Microfoons - deze detecteren geluid, van algemene geluidsniveaus tot geluid uit een bepaalde richting.

✅ Doe wat onderzoek. Welke sensoren heeft jouw telefoon?

Alle sensoren hebben één ding gemeen: ze zetten wat ze waarnemen om in een elektrisch signaal dat door een IoT-apparaat kan worden geïnterpreteerd. De manier waarop dit elektrische signaal wordt geïnterpreteerd, hangt af van de sensor en van het communicatieprotocol dat wordt gebruikt om met het IoT-apparaat te communiceren.

## Een sensor gebruiken

Volg de relevante handleiding hieronder om een sensor aan je IoT-apparaat toe te voegen:

* [Arduino - Wio Terminal](wio-terminal-sensor.md)
* [Computer met één printplaat - Raspberry Pi](pi-sensor.md)
* [Computer met één printplaat - virtueel apparaat](virtual-device-sensor.md)

## Soorten sensoren

Sensoren zijn analoog of digitaal.

### Analoge sensoren

Enkele van de eenvoudigste sensoren zijn analoge sensoren. Deze sensoren ontvangen een spanning van het IoT-apparaat. De onderdelen van de sensor passen deze spanning aan, waarna de terugkerende spanning wordt gemeten om de sensorwaarde te bepalen.

> 🎓 Spanning geeft aan hoe sterk elektriciteit van de ene plaats naar de andere wordt geduwd, bijvoorbeeld van de positieve pool van een batterij naar de negatieve pool. Een standaard AA-batterij heeft bijvoorbeeld een spanning van 1,5 V (V is het symbool voor volt) en kan elektriciteit met een kracht van 1,5 V van de positieve pool naar de negatieve pool duwen. Verschillende elektrische apparaten hebben verschillende spanningen nodig om te werken. Een ledlampje kan bijvoorbeeld branden bij een spanning tussen 2 en 3 V, maar een gloeilamp van 100 W heeft 240 V nodig. Meer informatie over spanning vind je op de [Wikipedia-pagina over spanning](https://wikipedia.org/wiki/Voltage).

Een voorbeeld hiervan is een potentiometer. Dit is een draaiknop die je tussen twee standen kunt draaien; de sensor meet de draaiing.

![Een potentiometer die op de middelste stand staat, ontvangt 5 volt en geeft 3,8 volt terug](../../../../../translated_images/nl/potentiometer.35a348b9ce22f6ec.webp)

Het IoT-apparaat stuurt een elektrisch signaal met een bepaalde spanning naar de potentiometer, bijvoorbeeld (5 V). Wanneer je de potentiometer verstelt, verandert de spanning die er aan de andere kant uitkomt. Stel je een potentiometer voor met een schaal van 0 tot [11](https://wikipedia.org/wiki/Up_to_eleven), zoals een volumeknop op een versterker. Wanneer de potentiometer helemaal uit staat (0) is de uitgang 0 V (0 volt) komt eruit. Wanneer deze helemaal aan staat (11), komt er 5 V (5 volt) uit.

> 🎓 Dit is een vereenvoudigde uitleg. Meer informatie over potentiometers en variabele weerstanden vind je op de [Wikipedia-pagina over potentiometers](https://wikipedia.org/wiki/Potentiometer).

De spanning die uit de sensor komt, wordt vervolgens door het IoT-apparaat uitgelezen en het apparaat kan daarop reageren. Afhankelijk van de sensor kan deze spanning een willekeurige waarde hebben of overeenkomen met een standaard eenheid. Een analoge temperatuursensor die is gebaseerd op een [thermistor](https://wikipedia.org/wiki/Thermistor) verandert bijvoorbeeld van weerstand afhankelijk van de temperatuur. Met berekeningen in code kan de uitgangsspanning vervolgens worden omgezet naar een temperatuur in kelvin en overeenkomstig naar °C of °F.

✅ Wat denk je dat er gebeurt als de sensor een hogere spanning teruggeeft dan de spanning die erheen is gestuurd (bijvoorbeeld afkomstig van een externe voeding)? ⛔️ Test dit NIET uit.

#### Analoog-naar-digitaalconversie

IoT-apparaten zijn digitaal: ze kunnen niet met analoge waarden werken en werken alleen met nullen en enen. Daarom moeten analoge sensorwaarden worden omgezet in een digitaal signaal voordat ze kunnen worden verwerkt. Veel IoT-apparaten hebben analoog-naar-digitaalomzetters (ADC's) om analoge invoer om te zetten in digitale weergaven van de waarden. Sensoren kunnen ook via een uitbreidingsbord met ADC's werken. In het Seeed Grove-ecosysteem met een Raspberry Pi worden analoge sensoren bijvoorbeeld aangesloten op specifieke poorten van een 'hat' die op de Pi wordt geplaatst en verbonden is met de GPIO-pinnen van de Pi. Deze hat heeft een ADC om de spanning om te zetten in een digitaal signaal dat via de GPIO-pinnen van de Pi kan worden verzonden.

Stel je voor dat je een analoge lichtsensor hebt aangesloten op een IoT-apparaat dat 3,3 V gebruikt en een waarde van 1 V teruggeeft. Die 1 V betekent niets in de digitale wereld en moet dus worden omgezet. De spanning wordt met behulp van een schaal omgezet in een analoge waarde; de schaal is afhankelijk van het apparaat en de sensor. De Seeed Grove-lichtsensor geeft bijvoorbeeld waarden van 0 tot 1.023. Voor deze sensor, die op 3,3 V werkt, komt een uitgangsspanning van 1 V overeen met een waarde van 300. Een IoT-apparaat kan 300 niet als analoge waarde verwerken, dus wordt de waarde omgezet naar `0000000100101100`, de binaire weergave van 300, door de Grove-hat. Het IoT-apparaat verwerkt dit vervolgens.

✅ Als je niet weet wat binair is, doe dan wat onderzoek om te leren hoe getallen worden weergegeven met nullen en enen. De [inleiding tot binair rekenen van BBC Bitesize](https://www.bbc.co.uk/bitesize/guides/zwsbwmn/revision/1) is een goede plek om te beginnen.

Vanuit programmeerperspectief wordt dit meestal allemaal afgehandeld door bibliotheken die bij de sensoren worden geleverd, dus hoef je deze omzetting niet zelf uit te voeren. Voor de Grove-lichtsensor gebruik je de Python-bibliotheek en roep je de `light` eigenschap aan, of gebruik je de Arduino-bibliotheek en roep je `analogRead` aan om de waarde 300 te krijgen.

### Digitale sensoren

Digitale sensoren detecteren, net als analoge sensoren, de wereld om hen heen met behulp van veranderingen in elektrische spanning. Het verschil is dat ze een digitaal signaal afgeven, door slechts twee toestanden te meten of door een ingebouwde ADC te gebruiken. Digitale sensoren komen steeds vaker voor, zodat er geen ADC op een uitbreidingsbord of in het IoT-apparaat zelf nodig is.

De eenvoudigste digitale sensor is een knop of schakelaar. Dit is een sensor met twee toestanden: aan of uit.

![Er wordt 5 volt naar een knop gestuurd. Als deze niet is ingedrukt, geeft hij 0 volt terug; als hij is ingedrukt, geeft hij 5 volt terug](../../../../../translated_images/nl/button.eadb560b77ac45e5.webp)

Pinnen op IoT-apparaten, zoals GPIO-pinnen, kunnen dit signaal rechtstreeks meten als een 0 of 1. Als de verzonden spanning gelijk is aan de terugkerende spanning, is de uitgelezen waarde 1; anders is de uitgelezen waarde 0. Het signaal hoeft niet te worden omgezet: het kan alleen 1 of 0 zijn.

> 💁 Spanningen zijn nooit exact, vooral omdat onderdelen in een sensor enige weerstand hebben. Daarom is er meestal een tolerantie. De GPIO-pinnen op een Raspberry Pi werken bijvoorbeeld op 3,3 V en lezen een terugkerend signaal boven 1,8 V als 1 en onder 1,8 V als 0.

* Er gaat 3,3 V naar de knop. De knop staat uit, dus er komt 0 V uit, wat een waarde van 0 oplevert
* Er gaat 3,3 V naar de knop. De knop staat aan, dus er komt 3,3 V uit, wat een waarde van 1 oplevert

Geavanceerdere digitale sensoren lezen analoge waarden uit en zetten deze vervolgens met ingebouwde ADC's om in digitale signalen. Een digitale temperatuursensor gebruikt bijvoorbeeld nog steeds een thermokoppel, net als een analoge sensor, en meet nog steeds de verandering in spanning die wordt veroorzaakt door de weerstand van het thermokoppel bij de huidige temperatuur. In plaats van een analoge waarde terug te geven en het apparaat of uitbreidingsbord deze naar een digitaal signaal te laten omzetten, zet een in de sensor ingebouwde ADC de waarde om en stuurt deze als een reeks nullen en enen naar het IoT-apparaat. Deze nullen en enen worden op dezelfde manier verzonden als het digitale signaal van een knop: 1 staat voor de volledige spanning en 0 voor 0 V.

![Een digitale temperatuursensor zet een analoge meting om in binaire gegevens, met 0 als 0 volt en 1 als 5 volt, voordat deze naar een IoT-apparaat worden verzonden](../../../../../translated_images/nl/temperature-as-digital.85004491b977bae1.webp)

Door digitale gegevens te verzenden, kunnen sensoren complexer worden en meer gedetailleerde gegevens versturen, zelfs versleutelde gegevens voor beveiligde sensoren. Een camera is een voorbeeld. Dit is een sensor die een beeld vastlegt en dit als digitale gegevens met de afbeelding naar het IoT-apparaat stuurt, meestal in een gecomprimeerd formaat zoals JPEG. De camera kan zelfs video streamen door beelden vast te leggen en hetzij elk volledig beeld afzonderlijk, hetzij een gecomprimeerde videostream te versturen.

## Wat zijn actuatoren?

Actuatoren zijn het tegenovergestelde van sensoren: ze zetten een elektrisch signaal van je IoT-apparaat om in een interactie met de fysieke wereld, zoals het uitzenden van licht of geluid of het bewegen van een motor.

Enkele veelvoorkomende actuatoren zijn:

* Ledlampjes - deze geven licht wanneer ze worden ingeschakeld
* Luidsprekers - deze produceren geluid op basis van het signaal dat ze ontvangen, van een eenvoudige zoemer tot een luidspreker die muziek kan afspelen
* Stappenmotoren - deze zetten een signaal om in een bepaalde hoeveelheid rotatie, bijvoorbeeld door een draaiknop 90° te draaien
* Relais - dit zijn schakelaars die met een elektrisch signaal aan- of uitgezet kunnen worden. Hiermee kan een lage spanning van een IoT-apparaat een hogere spanning inschakelen.
* Schermen - dit zijn complexere actuatoren die informatie weergeven op een display met meerdere segmenten. Schermen variëren van eenvoudige ledschermen tot videomonitoren met een hoge resolutie.

✅ Doe wat onderzoek. Welke actuatoren heeft jouw telefoon?

## Een actuator gebruiken

Volg de relevante handleiding hieronder om een actuator aan je IoT-apparaat toe te voegen die door de sensor wordt aangestuurd, zodat je een IoT-nachtlampje bouwt. Het apparaat verzamelt lichtniveaus van de lichtsensor en gebruikt een ledlampje als actuator om licht uit te stralen wanneer het gemeten lichtniveau te laag is.

![Een stroomschema van de opdracht waarin lichtniveaus worden gemeten en gecontroleerd en de led wordt aangestuurd](../../../../../translated_images/nl/assignment-1-flow.7552a51acb1a5ec8.webp)

* [Arduino - Wio Terminal](wio-terminal-actuator.md)
* [Computer met één printplaat - Raspberry Pi](pi-actuator.md)
* [Computer met één printplaat - virtueel apparaat](virtual-device-actuator.md)

## Soorten actuatoren

Net als sensoren zijn actuatoren analoog of digitaal.

### Analoge actuatoren

Analoge actuatoren ontvangen een analoog signaal en zetten dit om in een interactie van een bepaald type. De interactie verandert afhankelijk van de aangeleverde spanning.

Een voorbeeld is een dimbare lamp, zoals je die misschien thuis hebt. De hoeveelheid spanning die aan de lamp wordt geleverd, bepaalt hoe fel deze brandt.

![Een lamp die bij een lage spanning gedimd is en bij een hogere spanning feller brandt](../../../../../translated_images/nl/dimmable-light.9ceffeb195dec1a8.webp)

Net als bij sensoren werkt het daadwerkelijke IoT-apparaat met digitale signalen, niet met analoge. Dit betekent dat het IoT-apparaat een digitaal-naar-analoogomzetter nodig heeft om een analoog signaal te versturen (DAC), rechtstreeks op het IoT-apparaat of op een connectorbord. Hiermee worden de nullen en enen van het IoT-apparaat omgezet in een analoge spanning die de actuator kan gebruiken.

✅ Wat denk je dat er gebeurt als het IoT-apparaat een hogere spanning verstuurt dan de actuator aankan?
⛔️ Probeer dit NIET uit.

#### Pulsbreedtemodulatie

Een andere manier om digitale signalen van een IoT-apparaat om te zetten in een analoog signaal is pulsbreedtemodulatie. Hierbij worden veel korte digitale pulsen verstuurd die zich gedragen alsof ze een analoog signaal zijn.

Je kunt bijvoorbeeld PWM gebruiken om de snelheid van een motor te regelen.

Stel je voor dat je een motor met een voeding van 5 V aanstuurt. Je stuurt een korte puls naar je motor, waarbij de spanning gedurende (5 V) twee honderdsten van een seconde hoog wordt (0,02 s). In die tijd kan je motor een tiende van een omwenteling draaien, oftewel 36°. Daarna wordt het signaal twee honderdsten van een seconde onderbroken (0,02 s), en wordt er een laag signaal verstuurd (0 V). Elke aan-uitcyclus duurt 0,04 s. Daarna wordt de cyclus herhaald.

![Pulsbreedtemodulatie: een motor draait met 150 RPM](../../../../../translated_images/nl/pwm-motor-150rpm.83347ac04ca38482.webp)

Dit betekent dat je in één seconde 25 pulsen van 5 V en 0,02 s hebt die de motor laten draaien, elk gevolgd door een pauze van 0,02 s met 0 V, waarin de motor niet draait. Met elke puls draait de motor een tiende van een omwenteling. Dat betekent dat de motor 2,5 omwentelingen per seconde maakt. Je hebt een digitaal signaal gebruikt om de motor met 2,5 omwentelingen per seconde te laten draaien, oftewel 150 [omwentelingen per minuut](https://wikipedia.org/wiki/Revolutions_per_minute) (een niet-standaardmaat voor hoeksnelheid).

```output
25 pulses per second x 0.1 rotations per pulse = 2.5 rotations per second
2.5 rotations per second x 60 seconds in a minute = 150rpm
```

> 🎓 Wanneer een PWM-signaal de helft van de tijd aan en de helft van de tijd uit is, wordt dit een [inschakelduur van 50%](https://wikipedia.org/wiki/Duty_cycle)genoemd. De inschakelduur wordt gemeten als het percentage van de tijd dat het signaal aan is, vergeleken met de tijd dat het uit is.

![Pulsbreedtemodulatie: een motor draait met 75 RPM](../../../../../translated_images/nl/pwm-motor-75rpm.a5e4c939934b6e14.webp)

Je kunt de motorsnelheid veranderen door de lengte van de pulsen aan te passen. Bij dezelfde motor kun je bijvoorbeeld de cyclustijd op 0,04 s houden, de aan-puls halveren tot 0,01 s en de uit-puls verlengen tot 0,03 s. Je hebt dan hetzelfde aantal pulsen per seconde (25), maar elke aan-puls is half zo lang. Met een puls die half zo lang is, draait de motor slechts een twintigste van een omwenteling. Bij 25 pulsen per seconde maakt de motor 1,25 omwentelingen per seconde, oftewel 75 rpm. Door de pulsbreedte van een digitaal signaal aan te passen, heb je de snelheid van een analoge motor gehalveerd.

```output
25 pulses per second x 0.05 rotations per pulse = 1.25 rotations per second
1.25 rotations per second x 60 seconds in a minute = 75rpm
```

✅ Hoe zorg je ervoor dat de motor soepel blijft draaien, vooral bij lage snelheden? Zou je een klein aantal lange pulsen met lange pauzes gebruiken, of veel heel korte pulsen met heel korte pauzes?

> 💁 Sommige sensoren gebruiken ook PWM om analoge signalen om te zetten in digitale signalen.

> 🎓 Lees meer over pulsbreedtemodulatie op de [Wikipedia-pagina over pulsbreedtemodulatie](https://wikipedia.org/wiki/Pulse-width_modulation).

### Digitale actuatoren

Digitale actuatoren hebben, net als digitale sensoren, twee toestanden die worden aangestuurd door een hoge of lage spanning, of hebben een ingebouwde DAC waarmee ze een digitaal signaal kunnen omzetten in een analoog signaal.

Een LED is een eenvoudige digitale actuator. Wanneer een apparaat een digitaal signaal van 1 verstuurt, wordt er een hoge spanning toegepast waardoor de LED gaat branden. Wanneer een digitaal signaal van 0 wordt verstuurd, daalt de spanning naar 0 V en gaat de LED uit.

![Een LED is uit bij 0 volt en aan bij 5 V](../../../../../translated_images/nl/led.ec6d94f66676a174.webp)

✅ Welke andere eenvoudige actuatoren met twee toestanden kun je bedenken? Een voorbeeld is een solenoïde: een elektromagneet die kan worden geactiveerd om bijvoorbeeld een deurgrendel te vergrendelen/of te ontgrendelen.

Voor geavanceerdere digitale actuatoren, zoals schermen, moeten de digitale gegevens in bepaalde indelingen worden verstuurd. Ze worden meestal geleverd met bibliotheken die het eenvoudiger maken de juiste gegevens te versturen om ze aan te sturen.

---

## 🚀 Uitdaging

De uitdaging in de vorige twee lessen was om zoveel mogelijk IoT-apparaten op te noemen die je thuis, op school of op je werk hebt, en te bepalen of ze zijn opgebouwd rond microcontrollers, singleboardcomputers of zelfs een combinatie van beide.

Met welke sensoren en actuatoren is elk apparaat op je lijst verbonden? Wat is het doel van elke sensor en actuator die op deze apparaten is aangesloten?

## Quiz na de les

[Quiz na de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/6)

## Herhaling en zelfstudie

* Lees meer over elektriciteit en schakelingen op [ThingLearn](http://thinglearn.jenlooper.com/curriculum/).
* Lees meer over de verschillende soorten temperatuursensoren in de [gids voor temperatuursensoren van Seeed Studios](https://www.seeedstudio.com/blog/2019/10/14/temperature-sensors-for-arduino-projects/)
* Lees meer over leds op de [Wikipedia-pagina over leds](https://wikipedia.org/wiki/Light-emitting_diode)

## Opdracht

[Doe onderzoek naar sensoren en actuatoren](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->