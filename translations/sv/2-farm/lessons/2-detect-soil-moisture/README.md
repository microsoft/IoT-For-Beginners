# Mät markfuktighet

![En översikt över den här lektionen i form av en skissanteckning](../../../../../translated_images/sv/lesson-6.3e493b60eee85adc.webp)

> Skissanteckning av [Nitya Narasimhan](https://github.com/nitya). Klicka på bilden för en större version.

Den här lektionen hölls som en del av [IoT for Beginners Project 2 - Digital Agriculture-serien](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) från [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Jordfuktighetssensorer och digitalt jordbruk](https://img.youtube.com/vi/ZzpTu3x4c6M/0.jpg)](https://youtu.be/ZzpTu3x4c6M)

## Quiz före lektionen

[Quiz före lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/11)

## Introduktion

I den förra lektionen tittade vi på hur man mäter en omgivningsegenskap och använder den för att förutsäga växttillväxt. Temperaturen kan regleras, men det är dyrt att göra det eftersom det kräver kontrollerade miljöer. Den enklaste omgivningsegenskapen att reglera för växter är vatten – något som styrs varje dag, från storskaliga bevattningssystem till små barn med vattenkannor som vattnar sina trädgårdar.

![Ett barn som vattnar en trädgård](../../../../../translated_images/sv/child-watering-garden.9a5d3f1bfe6d0d8d.webp)

I den här lektionen får du lära dig om att mäta markfuktighet, och i nästa lektion får du lära dig att styra ett automatiserat bevattningssystem. Den här lektionen introducerar en tredje sensor. Du har redan använt en ljussensor och en temperatursensor, så i den här lektionen får du också lära dig mer om hur sensorer och ställdon kommunicerar med IoT-enheter, för att bättre förstå hur en jordfuktighetssensor kan skicka data till en IoT-enhet.

I den här lektionen går vi igenom:

* [Markfuktighet](#soil-moisture)
* [Hur sensorer kommunicerar med IoT-enheter](#how-sensors-communicate-with-iot-devices)
* [Mät fuktnivån i jorden](#measure-the-moisture-levels-in-soil)
* [Sensorkalibrering](#sensor-calibration)

## Markfuktighet

Växter behöver vatten för att växa. De tar upp vatten genom hela växten, men det mesta tas upp av rotsystemet. Växten använder vatten till tre saker:

* [Fotosyntes](https://wikipedia.org/wiki/Photosynthesis) - växter skapar en kemisk reaktion med vatten, koldioxid och ljus för att producera kolhydrater och syre.
* [Transpiration](https://wikipedia.org/wiki/Transpiration) - växter använder vatten för att koldioxid ska diffundera från luften in i växten genom porer i bladen. Den här processen transporterar också näringsämnen genom växten och kyler ner den, på liknande sätt som människor svettas.
* Struktur - växter behöver också vatten för att behålla sin struktur - de består till 90 % av vatten (jämfört med människor, som bara består till 60 % av vatten), och vattnet håller cellerna styva. Om en växt inte får tillräckligt med vatten vissnar den och dör till slut.

![Vatten tas upp genom växtrötterna och transporteras sedan genom växten, där det används för fotosyntes och växtstruktur](../../../../../translated_images/sv/transpiration.b735aa34e4372e65.webp)

✅ Ta reda på: hur mycket vatten går förlorat genom transpiration?

Rotsystemet får vatten från fukten i jorden där växten växer. Om det finns för lite vatten i jorden kan växten inte ta upp tillräckligt för att växa, och om det finns för mycket vatten kan rötterna inte ta upp tillräckligt med syre för att fungera. Det leder till att rötterna dör och att växten inte kan få tillräckligt med näringsämnen för att överleva.

För att en jordbrukare ska få bästa möjliga växttillväxt får jorden inte vara för våt eller för torr. IoT-enheter kan hjälpa till genom att mäta markfuktigheten, så att jordbrukaren bara vattnar när det behövs.

### Sätt att mäta markfuktighet

Det finns en rad olika typer av sensorer som du kan använda för att mäta markfuktighet:

* Resistiv - en resistiv sensor har två elektroder som sticks ner i jorden. En elektrisk ström skickas till den ena elektroden och tas emot av den andra. Sensorn mäter sedan jordens resistans – hur mycket strömmen minskar vid den andra elektroden. Vatten leder elektricitet bra, så ju högre vattenhalt jorden har, desto lägre blir resistansen.

    ![En resistiv jordfuktighetssensor](../../../../../translated_images/sv/resistive-soil-moisture-sensor.728a138a3d109e06.webp)

    > 💁 Du kan bygga en resistiv jordfuktighetssensor med två metallbitar, till exempel spikar, som sitter ett par centimeter från varandra. Mät sedan resistansen mellan dem med en multimeter.

* Kapacitiv - en kapacitiv fuktsensor mäter mängden elektrisk laddning som kan lagras mellan en positiv och en negativ elektrisk platta, eller [kapacitansen](https://wikipedia.org/wiki/Capacitance). Jordens kapacitans förändras när fuktnivån förändras, och detta kan omvandlas till en spänning som en IoT-enhet kan mäta. Ju våtare jorden är, desto lägre blir spänningen.

    ![En kapacitiv jordfuktighetssensor](../../../../../translated_images/sv/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

Det här är båda analoga sensorer som ger ifrån sig en spänning för att ange markfuktigheten. Så hur når den här spänningen din kod? Innan vi går vidare med de här sensorerna ska vi titta på hur sensorer och ställdon kommunicerar med IoT-enheter.

## Hur sensorer kommunicerar med IoT-enheter

Hittills i de här lektionerna har du fått lära dig om flera sensorer och ställdon, och de har kommunicerat med din IoT-utvecklingssats om du har gjort de fysiska laborationerna med hårdvara. Men hur fungerar den här kommunikationen? Hur blir en resistansmätning från en jordfuktighetssensor till ett tal som du kan använda i kod?

För att kommunicera med de flesta sensorer och ställdon behöver du viss hårdvara och ett kommunikationsprotokoll – det vill säga ett väldefinierat sätt att skicka och ta emot data. Ta till exempel en kapacitiv jordfuktighetssensor:

* Hur ansluts den här sensorn till IoT-enheten?
* Om den mäter en spänning, som är en analog signal, behöver den en ADC för att skapa en digital representation av värdet. Värdet skickas som en växlande spänning för att skicka 0:or och 1:or – men hur länge skickas varje bit?
* Om sensorn returnerar ett digitalt värde består det av en ström av 0:or och 1:or. Hur länge skickas då varje bit?
* Om spänningen är hög i 0,1 s, motsvarar det en enda 1-bit eller 2 på varandra följande 1-bitar, eller 10?
* Var börjar talet? Är `00001101` 25, eller är de första 5 bitarna slutet på det föregående värdet?

Hårdvaran tillhandahåller den fysiska anslutning som data skickas över, och de olika kommunikationsprotokollen ser till att data skickas eller tas emot på rätt sätt så att den kan tolkas.

### Allmänna in-/utgångsstift (GPIO)

GPIO är en uppsättning stift som du kan använda för att ansluta hårdvara till din IoT-enhet. De finns ofta på IoT-utvecklingssatser, till exempel Raspberry Pi eller Wio Terminal. Du kan använda de olika kommunikationsprotokollen som tas upp i det här avsnittet via GPIO-stiften. Vissa GPIO-stift tillhandahåller en spänning, vanligtvis 3.3V eller 5V, vissa stift är jordade och andra kan ställas in programmatiskt för att antingen skicka (utgång) eller ta emot (ingång) en spänning.

> 💁 En elektrisk krets måste ansluta en spänning till jord via de komponenter du använder. Du kan tänka på spänning som batteriets pluspol (+) och jord som minuspolen (-).

Du kan använda GPIO-stift direkt med vissa digitala sensorer och ställdon när du bara behöver bry dig om värdena på eller av – på kallas hög och av kallas låg. Några exempel:

* Knapp. Du kan ansluta en knapp mellan ett 5V-stift och ett stift som är inställt som ingång. När du trycker på knappen sluts en krets mellan 5V-stiftet och ingångsstiftet via knappen. I koden kan du läsa av spänningen vid ingångsstiftet. Om den är hög (5V) är knappen intryckt, och om den är låg (0v) är knappen inte intryckt. Kom ihåg att själva spänningen inte läses av. I stället får du en digital signal på 1 eller 0 beroende på om spänningen ligger över en tröskelnivå eller inte.

    ![En knapp får 5 volt. När den inte är intryckt ger den 0 volt, eller 0, och när den är intryckt ger den 5 volt, eller 1](../../../../../translated_images/sv/button-with-digital.3749edea8eb885af.webp)

* LED. Du kan ansluta en LED mellan ett utgångsstift och ett jordstift (med ett motstånd, annars bränner du sönder LED-lampan). I koden kan du ställa in utgångsstiftet på hög nivå, så skickas 3.3V och en krets bildas från 3.3V-stiftet, genom LED-lampan och till jordstiftet. Då tänds LED-lampan.

    ![En LED får en signal på 0 (3.3V), vilket tänder LED-lampan. Om den får 0 (0v) lyser LED-lampan inte.](../../../../../translated_images/sv/led-digital-control.13b9be14077ea49f.webp)

För mer avancerade sensorer kan du använda GPIO-stift för att skicka och ta emot digitala data direkt med digitala sensorer och ställdon, eller via styrkort med ADC:er och DAC:er för att kommunicera med analoga sensorer och ställdon.

> 💁 Om du använder en Raspberry Pi för de här laborationerna har Grove Base Hat hårdvara som omvandlar analoga sensorsignaler till digitala signaler, så att de kan skickas via GPIO.

✅ Om du har en IoT-enhet med GPIO-stift kan du leta reda på stiften och hitta ett diagram som visar vilka stift som är för spänning, jord eller programmerbara.

### Analoga stift

Vissa enheter, till exempel Arduino-enheter, har analoga stift. De fungerar som GPIO-stift, men i stället för att bara stödja en digital signal har de en ADC som omvandlar spänningsintervall till numeriska värden. Vanligtvis har ADC:n en upplösning på 10 bitar, vilket innebär att den omvandlar spänningar till ett värde mellan 0 och 1 023.

På ett kort med 3.3V skulle till exempel värdet som returneras vara 1 023 om sensorn returnerar 3.3V. Om den returnerade spänningen var 1.65v skulle värdet som returneras vara 511.

![En jordfuktighetssensor får 3.3V och returnerar 1.65v, eller ett avläsningsvärde på 511](../../../../../translated_images/sv/analog-sensor-voltage.3b6f315392247399.webp)

> 💁 I nattlampan – lektion 3 – returnerade ljussensorn ett värde mellan 0 och 1 023. Om du använder en Wio Terminal var sensorn ansluten till ett analogt stift. Om du använder en Raspberry Pi var sensorn ansluten till ett analogt stift på basplattan, som har en integrerad ADC för kommunikation via GPIO-stiften. Den virtuella enheten var inställd på att skicka ett värde mellan 0 och 1 023 för att simulera ett analogt stift.

Jordfuktighetssensorer bygger på spänningar och använder därför analoga stift och ger värden mellan 0 och 1 023.

### Interintegrerad krets (I<sup>2</sup>C)

I<sup>2</sup>C, uttalas *I-kvadrat-C*, är ett protokoll med flera styrenheter och flera periferienheter. Alla anslutna enheter kan fungera som styrenhet eller periferienhet och kommunicera via I<sup>2</sup>C-bussen (namnet på ett kommunikationssystem som överför data). Data skickas som adresserade paket, där varje paket innehåller adressen till den anslutna enhet som det är avsett för.

> 💁 Den här modellen brukade kallas master/slav, men den terminologin håller på att fasas ut på grund av kopplingen till slaveri. [Open Source Hardware Association har infört styrenhet/periferienhet](https://www.oshwa.org/a-resolution-to-redefine-spi-signal-names/), men du kan fortfarande stöta på den gamla terminologin.

Enheter har en adress som används när de ansluter till I<sup>2</sup>C-bussen, och den är vanligtvis hårdkodad i enheten. Varje typ av Grove-sensor från Seeed har till exempel samma adress. Därför har alla ljussensorer samma adress och alla knappar samma adress, som skiljer sig från ljussensorernas adress. Vissa enheter kan byta adress genom att ändra byglar eller löda ihop stift.

I<sup>2</sup>C-bussen består av två huvudledningar och två strömledningar:

| Ledning | Namn | Beskrivning |
| ---- | --------- | ----------- |
| SDA | Seriella data | Den här ledningen används för att skicka data mellan enheter. |
| SCL | Seriell klocka | Den här ledningen skickar en klocksignal med en hastighet som ställs in av styrenheten. |
| VCC | Gemensam spänningsmatning | Strömförsörjningen till enheterna. Den ansluts till SDA- och SCL-ledningarna för att förse dem med ström via ett pull-up-motstånd som stänger av signalen när ingen enhet är styrenhet. |
| GND | Jord | Den här ledningen tillhandahåller en gemensam jord för den elektriska kretsen. |

![I2C-buss med 3 enheter anslutna till SDA- och SCL-ledningarna och med en gemensam jordledning](../../../../../translated_images/sv/i2c.83da845dde02256b.webp)

För att skicka data skickar en enhet ett startvillkor för att visa att den är redo att skicka data. Därefter blir den styrenhet. Styrenheten skickar sedan adressen till den enhet den vill kommunicera med, tillsammans med information om den vill läsa eller skriva data. När data har överförts skickar styrenheten ett stoppvillkor för att ange att den är klar. Därefter kan en annan enhet bli styrenhet och skicka eller ta emot data.

I<sup>2</sup>C har hastighetsbegränsningar och tre olika lägen med fasta hastigheter. Det snabbaste är höghastighetsläget, med en maximal hastighet på 3.4Mbps (megabit per sekund), även om mycket få enheter stöder den hastigheten. Raspberry Pi är till exempel begränsad till snabbläget på 400Kbps (kilobit per sekund). Standardläget körs med 100Kbps.

> 💁 Om du använder en Raspberry Pi med ett Grove Base-hat som din IoT-hårdvara kan du se ett antal I<sup>2</sup>C-uttag på kortet som du kan använda för att kommunicera med I<sup>2</sup>C-sensorer. Analoga Grove-sensorer använder också I<sup>2</sup>C med en ADC för att skicka analoga värden som digitala data, så ljussensorn du använde simulerade en analog pinne, med värdet skickat över I<sup>2</sup>C eftersom Raspberry Pi bara stöder digitala pinnar.

### Universell asynkron mottagare-sändare (UART)

UART innefattar fysisk krets som gör att två enheter kan kommunicera. Varje enhet har 2 kommunikationspinnar – sändning (Tx) och mottagning (Rx), där den första enhetens Tx-pinne är ansluten till den andra enhetens Rx-pinne och den andra enhetens Tx-pinne är ansluten till den första enhetens Rx-pinne. Detta gör att data kan skickas i båda riktningarna.

* Enhet 1 sänder data från sin Tx-pinne, som tas emot av enhet 2 på dess Rx-pinne
* Enhet 1 tar emot data på sin Rx-pinne som sänds av enhet 2 från dess Tx-pinne

![UART med Tx-pinnen på ett chip ansluten till Rx-pinnen på ett annat, och vice versa](../../../../../translated_images/sv/uart.d0dbd3fb9e3728c6.webp)

> 🎓 Data skickas en bit i taget, och detta kallas *seriell* kommunikation. De flesta operativsystem och mikrokontroller har *serieportar*, det vill säga anslutningar som kan skicka och ta emot seriell data som är tillgängliga för din kod.

UART-enheter har en [baudhastighet](https://wikipedia.org/wiki/Symbol_rate) (även kallad symbolhastighet), vilket är hastigheten som data skickas och tas emot med, i bitar per sekund. En vanlig baudhastighet är 9 600, vilket innebär att 9 600 databitar (0:or och 1:or) skickas varje sekund.

UART använder start- och stoppbitar – det vill säga att en startbit skickas för att ange att en byte (8 bitar) data snart ska skickas, och därefter en stoppbit när de 8 bitarna har skickats.

UART-hastigheten beror på hårdvaran, men även de snabbaste implementationerna överstiger inte 6,5 Mbps (megabit per sekund, eller miljontals bitar, 0 eller 1, som skickas per sekund).

Du kan använda UART via GPIO-pinnar – du kan ställa in en pinne som Tx och en annan som Rx och sedan ansluta dessa till en annan enhet.

> 💁 Om du använder en Raspberry Pi med ett Grove Base-hat som din IoT-hårdvara kan du se ett UART-uttag på kortet som du kan använda för att kommunicera med sensorer som använder UART-protokollet.

### Seriellt perifert gränssnitt (SPI)

SPI är utformat för kommunikation över korta avstånd, till exempel när en mikrokontroller ska kommunicera med en lagringsenhet som ett flashminne. Det bygger på en modell med en styrenhet/periferenhet där en enda styrenhet (vanligtvis IoT-enhetens processor) kommunicerar med flera periferienheter. Styrenheten styr allt genom att välja en periferienhet och skicka eller begära data.

> 💁 Precis som med I<sup>2</sup>C är begreppen styrenhet och periferienhet nyligen införda ändringar, så du kan fortfarande stöta på de äldre begreppen.

SPI-styrenheter använder 3 ledningar, plus 1 extra ledning per periferienhet. Periferienheter använder 4 ledningar. Dessa ledningar är:

| Ledning | Namn | Beskrivning |
| ---- | --------- | ----------- |
| COPI | Styrenhetens utgång, periferienhetens ingång | Den här ledningen används för att skicka data från styrenheten till periferienheten. |
| CIPO | Styrenhetens ingång, periferienhetens utgång | Den här ledningen används för att skicka data från periferienheten till styrenheten. |
| SCLK | Seriell klocka | Den här ledningen skickar en klocksignal med en hastighet som ställs in av styrenheten. |
| CS   | Chipselect | Styrenheten har flera ledningar, en per periferienhet, och varje ledning ansluts till CS-ledningen på motsvarande periferienhet. |

![SPI med en styrenhet och två periferienheter](../../../../../translated_images/sv/spi.297431d6f98b386b.webp)

CS-ledningen används för att aktivera en periferienhet i taget, med kommunikation över COPI- och CIPO-ledningarna. När styrenheten behöver byta periferienhet inaktiverar den CS-ledningen som är ansluten till den för tillfället aktiva periferienheten och aktiverar sedan ledningen som är ansluten till den periferienhet den vill kommunicera med härnäst.

SPI är *full duplex*, vilket innebär att styrenheten kan skicka och ta emot data från samma periferienhet samtidigt med hjälp av COPI- och CIPO-ledningarna. SPI använder en klocksignal på SCLK-ledningen för att hålla enheterna synkroniserade, så till skillnad från när data skickas direkt över UART behövs inga start- och stoppbitar.

Det finns inga angivna hastighetsgränser för SPI, och implementationer kan ofta överföra flera megabyte data per sekund.

IoT-utvecklingskort stöder ofta SPI via några av GPIO-pinnarna. På en Raspberry Pi kan du till exempel använda GPIO-pinnarna 19, 21, 23, 24 och 26 för SPI.

### Trådlöst

Vissa sensorer kan kommunicera via standardiserade trådlösa protokoll, som Bluetooth (främst Bluetooth Low Energy, eller BLE), LoRaWAN (ett nätverksprotokoll med låg strömförbrukning för **Lo**ng **Ra**nge) eller WiFi. Dessa möjliggör fjärrsensorer som inte är fysiskt anslutna till en IoT-enhet.

Ett sådant exempel är kommersiella jordfuktighetssensorer. De mäter jordfuktigheten på en åker och skickar sedan data via LoRaWan till en hubbenhet, som bearbetar data eller skickar dem vidare via internet. Det innebär att sensorn kan befinna sig långt från IoT-enheten som hanterar data, vilket minskar strömförbrukningen och behovet av stora WiFi-nätverk eller långa kablar.

BLE är populärt för avancerade sensorer, till exempel aktivitetsmätare som bärs på handleden. Dessa kombinerar flera sensorer och skickar sensordata till en IoT-enhet i form av din telefon via BLE.

✅ Har du några Bluetooth-sensorer på dig, hemma eller i skolan? Det kan till exempel vara temperatursensorer, närvarosensorer, enhetsspårare och träningsenheter.

Ett populärt sätt för kommersiella enheter att ansluta är Zigbee. Zigbee använder WiFi för att skapa mesh-nätverk mellan enheter, där varje enhet ansluter till så många närliggande enheter som möjligt och skapar ett stort antal anslutningar, ungefär som ett spindelnät. När en enhet vill skicka ett meddelande till internet kan den skicka det till de närmaste enheterna, som sedan vidarebefordrar det till andra närliggande enheter och så vidare tills det når en samordnare och kan skickas till internet.

> 🐝 Namnet Zigbee syftar på honungsbinas vaggeldans när de återvänder till bikupan.

## Mät fuktnivån i jorden

Du kan mäta fuktnivån i jorden med en jordfuktighetssensor, en IoT-enhet och en krukväxt eller en närliggande jordplätt.

### Uppgift – mät jordfuktighet

Följ den relevanta guiden för att mäta jordfuktighet med din IoT-enhet:

* [Arduino - Wio Terminal](wio-terminal-soil-moisture.md)
* [Enkortsdator - Raspberry Pi](pi-soil-moisture.md)
* [Enkortsdator - virtuell enhet](virtual-device-soil-moisture.md)

## Sensorkalibrering

Sensorer bygger på mätning av elektriska egenskaper, till exempel resistans eller kapacitans.

> 🎓 Resistans, som mäts i ohm (Ω), är hur mycket motstånd det finns mot den elektriska ström som passerar genom något. Du kan läsa mer på [Wikipedias sida om elektrisk resistans](https://wikipedia.org/wiki/Electrical_resistance_and_conductance).

> 🎓 Kapacitans, som mäts i farad (F), är en komponents eller krets förmåga att samla in och lagra elektrisk energi. Du kan läsa mer om kapacitans på [Wikipedias sida om kapacitans](https://wikipedia.org/wiki/Capacitance).

Dessa mätvärden är inte alltid användbara – föreställ dig en temperatursensor som gav dig ett mätvärde på 22,5 kΩ! I stället måste det uppmätta värdet omvandlas till en användbar enhet genom kalibrering, det vill säga genom att koppla de uppmätta värdena till den uppmätta storheten så att nya mätningar kan omvandlas till rätt enhet.

Vissa sensorer är förkalibrerade. Temperatursensorn du använde i den förra lektionen var till exempel redan kalibrerad så att den kan ge en temperaturmätning i °C. På fabriken utsätts den första sensorn som tillverkas för ett antal kända temperaturer, och resistansen mäts. Detta används sedan för att ta fram en beräkning som kan omvandla det uppmätta värdet i Ω (resistansenheten) till °C.

> 💁 Formeln för att beräkna resistans utifrån temperatur kallas [Steinhart–Hart-ekvationen](https://wikipedia.org/wiki/Steinhart–Hart_equation).

### Kalibrering av jordfuktighetssensor

Jordfuktighet mäts med gravimetrisk eller volymetrisk vattenhalt.

* Gravimetrisk vattenhalt är vikten av vatten i en uppmätt viktenhet jord, uttryckt som antal kilogram vatten per kilogram torr jord
* Volymetrisk vattenhalt är volymen vatten i en uppmätt volymenhet jord, uttryckt som antal kubikmeter vatten per kubikmeter torr jord

> 🇺🇸 För amerikaner kan dessa, på grund av enheternas konsekvens, mätas i pund i stället för kilogram eller kubikfot i stället för kubikmeter.

Jordfuktighetssensorer mäter elektrisk resistans eller kapacitans – dessa varierar inte bara med jordfuktigheten utan också med jordtypen, eftersom komponenterna i jorden kan förändra dess elektriska egenskaper. Helst bör sensorer kalibreras – det vill säga att avläsningar från sensorn tas och jämförs med mätningar som gjorts med en mer vetenskaplig metod. Ett laboratorium kan till exempel beräkna den gravimetriska jordfuktigheten med hjälp av prover från ett visst fält, tagna några gånger om året. Dessa värden kan sedan användas för att kalibrera sensorn genom att koppla sensoravläsningen till den gravimetriska jordfuktigheten.

![En graf över spänning i förhållande till jordfuktighet](../../../../../translated_images/sv/soil-moisture-to-voltage.df86d80cda158700.webp)

Grafen ovan visar hur en sensor kalibreras. Spänningen registreras för ett jordprov som sedan mäts i ett laboratorium genom att jämföra den fuktiga vikten med den torra vikten (genom att mäta vikten när provet är fuktigt och sedan torka det i en ugn och mäta det torrt). När några avläsningar har gjorts kan de plottas i en graf och en linje anpassas till punkterna. Den här linjen kan sedan användas för att omvandla jordfuktighetssensorernas avläsningar från en IoT-enhet till faktiska jordfuktighetsmätningar.

💁 För resistiva jordfuktighetssensorer ökar spänningen när jordfuktigheten ökar. För kapacitiva jordfuktighetssensorer minskar spänningen när jordfuktigheten ökar, så graferna för dessa skulle luta nedåt, inte uppåt.

![Ett jordfuktighetsvärde interpolerat från grafen](../../../../../translated_images/sv/soil-moisture-to-voltage-with-reading.681cb3e1f8b68caf.webp)

Grafen ovan visar en spänningsavläsning från en jordfuktighetssensor. Genom att följa den till linjen i grafen kan den faktiska jordfuktigheten beräknas.

Med den här metoden behöver jordbrukaren bara få några laboratoriemätningar för ett fält, och kan sedan använda IoT-enheter för att mäta jordfuktigheten – vilket avsevärt snabbar upp mätningarna.

---

## 🚀 Utmaning

Resistiva och kapacitiva jordfuktighetssensorer har flera skillnader. Vilka är skillnaderna, och vilken typ (om någon) är bäst för en jordbrukare att använda? Ändras svaret mellan utvecklingsländer och utvecklade länder?

## Kunskapsquiz efter lektionen

[Kunskapsquiz efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/12)

## Repetition och självstudier

Läs mer om hårdvaran och protokollen som används av sensorer och ställdon:

* [Wikipediasida om GPIO](https://wikipedia.org/wiki/General-purpose_input/output)
* [Wikipediasida om UART](https://wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter)
* [Wikipediasida om SPI](https://wikipedia.org/wiki/Serial_Peripheral_Interface)
* [Wikipediasida om I<sup>2</sup>C](https://wikipedia.org/wiki/I²C)
* [Wikipediasida om Zigbee](https://wikipedia.org/wiki/Zigbee)

## Uppgift

[Kalibrera din sensor](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->