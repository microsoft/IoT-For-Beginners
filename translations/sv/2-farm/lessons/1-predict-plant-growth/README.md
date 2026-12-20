# Förutsäg växttillväxt med IoT

![En sketchnote-översikt över den här lektionen](../../../../../translated_images/sv/lesson-5.42b234299279d263.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klicka på bilden för en större version.

## Förkunskapsquiz

[Förkunskapsquiz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Introduktion

Växter behöver vissa saker för att växa – vatten, koldioxid, näringsämnen, ljus och värme. I den här lektionen får du lära dig att beräkna växters tillväxt- och mognadshastighet genom att mäta lufttemperaturen.

I den här lektionen går vi igenom:

* [Digitalt jordbruk](#digital-agriculture)
* [Varför är temperaturen viktig inom jordbruket?](#why-is-temperature-important-when-farming)
* [Mät omgivningstemperaturen](#measure-ambient-temperature)
* [Växtgraddagar (GDD)](#growing-degree-days)
* [Beräkna GDD med hjälp av data från temperatursensorer](#calculate-gdd-using-temperature-sensor-data)

## Digitalt jordbruk

Det digitala jordbruket förändrar sättet vi brukar marken på, genom att använda verktyg för att samla in, lagra och analysera data från jordbruket. Vi befinner oss nu i en period som World Economic Forum beskriver som den ”fjärde industriella revolutionen”, och framväxten av digitalt jordbruk har kallats den ”fjärde jordbruksrevolutionen”, eller ”Jordbruk 4.0”.

> 🎓 Begreppet digitalt jordbruk omfattar även hela ”jordbrukets värdekedja”, det vill säga hela resan från gård till bord. Det innefattar spårning av produkternas kvalitet medan livsmedel transporteras och bearbetas, lager- och e-handelssystem och till och med appar för uthyrning av traktorer!

De här förändringarna gör det möjligt för jordbrukare att öka skördarna, använda mindre gödselmedel och bekämpningsmedel samt använda vatten mer effektivt. Även om tekniken främst används i rikare länder blir sensorer och andra enheter gradvis billigare, vilket gör dem mer tillgängliga i utvecklingsländer.

Några metoder som möjliggörs av digitalt jordbruk är:

* Temperaturmätning – genom att mäta temperaturen kan jordbrukare förutsäga växters tillväxt och mognad.
* Automatisk bevattning – mät markfuktigheten och slå på bevattningssystem när jorden är för torr, i stället för att vattna enligt ett schema. Schemalagd bevattning kan leda till att grödor får för lite vatten under en varm och torr period eller för mycket vatten när det regnar. Genom att bara vattna när jorden behöver det kan jordbrukare optimera vattenanvändningen.
* Skadedjursbekämpning – jordbrukare kan använda kameror på automatiserade robotar eller drönare för att kontrollera om det finns skadedjur och sedan använda bekämpningsmedel endast där det behövs. På så sätt minskar mängden bekämpningsmedel som används och avrinningen av bekämpningsmedel till lokala vattentäkter.

✅ Gör lite efterforskningar. Vilka andra metoder används för att öka skördarna?

> 🎓 Begreppet ”precisionsjordbruk” används för att beskriva observation, mätning och anpassning av grödor för varje enskilt fält eller till och med delar av ett fält. Det innefattar mätning av vatten-, näringsämnes- och skadedjursnivåer samt noggranna åtgärder, till exempel att bara vattna en liten del av ett fält.

## Varför är temperaturen viktig inom jordbruket?

När man lär sig om växter får de flesta elever lära sig att vatten, ljus, koldioxid (CO<sub>2</sub>) och näringsämnen är nödvändiga. Växter behöver också värme för att växa – därför blommar växter på våren när temperaturen stiger, därför kan snödroppar och påskliljor börja gro tidigt efter en kort varm period och därför är varmhus och växthus så bra på att få växter att växa.

> 🎓 Varmhus och växthus fyller ungefär samma funktion, men det finns en viktig skillnad. Varmhus värms upp artificiellt och gör det möjligt för jordbrukare att styra temperaturen mer exakt. Växthus får sin värme från solen och vanligtvis är den enda regleringen fönster eller andra öppningar som släpper ut värmen.

Växter har en bastemperatur eller lägsta temperatur, en optimal temperatur och en högsta temperatur. Alla baseras på dygnsmedeltemperaturen.

* Bastemperatur – den lägsta dygnsmedeltemperatur som krävs för att en växt ska växa.
* Optimal temperatur – den bästa dygnsmedeltemperaturen för att få största möjliga tillväxt.
* Högsta temperatur – den högsta temperatur en växt tål. Över den temperaturen avstannar växtens tillväxt i ett försök att spara vatten och överleva.

> 💁 Det här är medeltemperaturer, beräknade utifrån temperaturerna dag och natt. Växter behöver också olika temperaturer dag och natt för att kunna fotosyntetisera effektivare och spara energi på natten.

Varje växtart har olika värden för sin bas-, optimala och högsta temperatur. Därför trivs vissa växter i varma länder och andra i kallare länder.

✅ Gör lite efterforskningar. Försök ta reda på bastemperaturen för någon av växterna i din trädgård, på din skola eller i en lokal park.

![En graf som visar hur tillväxthastigheten ökar när temperaturen stiger och sedan sjunker när temperaturen blir för hög](../../../../../translated_images/sv/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

Grafen ovan visar ett exempel på ett diagram över tillväxthastighet i förhållande till temperatur. Fram till bastemperaturen sker ingen tillväxt. Tillväxthastigheten ökar fram till den optimala temperaturen och sjunker sedan efter att ha nått sin topp. Vid den högsta temperaturen upphör tillväxten.

Grafens form varierar mellan olika växtarter. Vissa får en brantare nedgång över den optimala temperaturen, medan andra ökar långsammare från bas- till optimaltemperaturen.

> 💁 För att få bästa möjliga tillväxt behöver en jordbrukare känna till de tre temperaturvärdena och förstå hur graferna för de växter som odlas ser ut.

Om en jordbrukare kan styra temperaturen, till exempel i ett kommersiellt varmhus, kan temperaturen optimeras för växterna. Ett kommersiellt varmhus där tomater odlas har till exempel temperaturen inställd på omkring 25 °C på dagen och 20 °C på natten för att få snabbast möjliga tillväxt.

> 🍅 Genom att kombinera de här temperaturerna med artificiell belysning, gödselmedel och kontrollerade CO<sub>2</sub> -nivåer kan kommersiella odlare odla och skörda året runt.

## Mät omgivningstemperaturen

Temperatursensorer kan användas tillsammans med IoT-enheter för att mäta omgivningstemperaturen.

### Uppgift – mät temperaturen

Följ den relevanta guiden för att övervaka temperaturen med hjälp av din IoT-enhet:

* [Arduino – Wio Terminal](wio-terminal-temp.md)
* [Enkortsdator – Raspberry Pi](pi-temp.md)
* [Enkortsdator – virtuell enhet](virtual-device-temp.md)

## Växtgraddagar

Växtgraddagar (även kallade växtgradenheter) är ett sätt att mäta växters tillväxt utifrån temperaturen. Om man antar att växten har tillräckligt med vatten, näringsämnen och CO<sub>2</sub>, är det temperaturen som avgör tillväxthastigheten.

Växtgraddagar, eller GDD, beräknas för varje dag som dygnets medeltemperatur i Celsius över växtens bastemperatur. Varje växt behöver ett visst antal GDD för att växa, blomma eller ge och mogna en skörd. Ju fler GDD varje dag, desto snabbare växer växten.

> 🇺🇸 För amerikaner kan växtgraddagar även beräknas med Fahrenheit. 5 GDD<sup>C</sup> (växtgraddagar i Celsius) motsvarar 9 GDD<sup>F</sup> (växtgraddagar i Fahrenheit).

Den fullständiga formeln för GDD är lite komplicerad, men det finns en förenklad ekvation som ofta används som en bra approximation:

![GDD = T max + T min delat med 2, minus T base](../../../../../translated_images/sv/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** – det här är antalet växtgraddagar
* **T<sub>max</sub>** – den högsta dygnstemperaturen i grader Celsius
* **T<sub>min</sub>** – den lägsta dygnstemperaturen i grader Celsius
* **T<sub>base</sub>** – växtens bastemperatur i grader Celsius

> 💁 Det finns varianter som hanterar T<sub>max</sub> över 30 °C eller T<sub>min</sub> under T<sub>base</sub>, men vi bortser från dem tills vidare.

### Exempel – majs/Majs 🌽

Beroende på sort behöver majs (eller maize) mellan 800 och 2 700 GDD för att mogna, med en bastemperatur på 10 °C.

Den första dagen då temperaturen översteg bastemperaturen uppmättes följande temperaturer:

| Mätning | Temp °C |
| :---------- | :-----: |
| Högsta     | 16      |
| Lägsta     | 12      |

När vi sätter in de här talen i beräkningen får vi:

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

Det ger följande beräkning:

![GDD = 16 + 12 delat med 2, minus 10, vilket ger svaret 4](../../../../../translated_images/sv/gdd-calculation-corn.64a58b7a7afcd0df.webp)

Majsen fick 4 GDD den dagen. Om vi antar att majssorten behöver 800 GDD för att mogna, behöver den ytterligare 796 GDD för att bli mogen.

✅ Gör lite efterforskningar. Försök ta reda på hur många GDD någon av växterna i din trädgård, på din skola eller i en lokal park behöver för att mogna eller ge skörd.

## Beräkna GDD med hjälp av data från temperatursensorer

Växter växer inte enligt fasta datum – du kan till exempel inte plantera ett frö och veta att växten kommer att bära frukt exakt 100 dagar senare. Som jordbrukare kan du i stället få en ungefärlig uppfattning om hur lång tid en växt tar på sig att växa och sedan kontrollera varje dag när grödorna är färdiga.

Det innebär mycket extra arbete på en stor gård, och jordbrukaren riskerar att missa grödor som oväntat blir färdiga tidigt. Genom att mäta temperaturen kan jordbrukaren beräkna hur många GDD en växt har fått, så att kontroller bara behöver göras när den förväntas vara nära mognad.

Genom att samla in temperaturdata med en IoT-enhet kan jordbrukaren automatiskt få ett meddelande när växterna närmar sig mognad. En typisk arkitektur för detta innebär att IoT-enheterna mäter temperaturen och sedan publicerar telemetridata via internet med något i stil med MQTT. Kod på en server lyssnar sedan efter dessa data och sparar dem någonstans, till exempel i en databas. Då kan data analyseras senare, exempelvis genom ett nattligt jobb som beräknar dagens GDD, summerar de hittillsvarande GDD-värdena för varje gröda och skickar en avisering om en växt närmar sig mognad.

![Telemetridata skickas till en server och sparas sedan i en databas](../../../../../translated_images/sv/save-telemetry-database.ddc9c6bea0c5ba39.webp)

Serverkoden kan också komplettera data med ytterligare information. IoT-enheten kan till exempel publicera en identifierare som visar vilken enhet det är, och serverkoden kan använda den för att slå upp enhetens plats och vilka grödor den övervakar. Koden kan även lägga till grundläggande data som aktuell tid, eftersom vissa IoT-enheter saknar den hårdvara som krävs för att hålla reda på tiden korrekt eller behöver extra kod för att läsa av aktuell tid via internet.

✅ Varför tror du att temperaturen kan skilja sig mellan olika fält?

### Uppgift – publicera temperaturinformation

Följ den relevanta guiden för att publicera temperaturdata via MQTT med din IoT-enhet, så att de kan analyseras senare:

* [Arduino – Wio Terminal](wio-terminal-temp-publish.md)
* [Enkortsdator – Raspberry Pi/Virtuell IoT-enhet](single-board-computer-temp-publish.md)

### Uppgift – samla in och lagra temperaturinformationen

När IoT-enheten publicerar telemetri kan serverkoden skrivas så att den prenumererar på dessa data och lagrar dem. I stället för att spara dem i en databas sparar serverkoden dem i en kommaseparerad värdefil (CSV) -fil. CSV-filer lagrar data som textrader med värden, där varje värde skiljs åt med ett kommatecken och varje post står på en ny rad. Det är ett praktiskt, lättläst och väl understött sätt att spara data i en fil.

CSV-filen kommer att ha två kolumner – *datum* och *temperatur*. Kolumnen *datum* anges som det aktuella datumet och klockslaget då servern tog emot meddelandet, medan *temperatur* hämtas från telemetrimeddelandet.

1. Upprepa stegen i lektion 4 för att skapa serverkod som prenumererar på telemetri. Du behöver inte lägga till kod för att publicera kommandon.

    Stegen är:

    * Konfigurera och aktivera en virtuell Python-miljö

    * Installera pip-paketet paho-mqtt

    * Skriv kod som lyssnar efter MQTT-meddelanden som publiceras på telemetriämnet

      > ⚠️ Du kan hänvisa till [anvisningarna i lektion 4 om hur du skapar en Python-app som tar emot telemetri, om det behövs](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Ge projektmappen namnet `temperature-sensor-server`.

1. Se till att `client_name` återspeglar det här projektet:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Lägg till följande importer högst upp i filen, under de befintliga importerna:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Detta importerar ett bibliotek för att läsa filer, ett bibliotek för att arbeta med CSV-filer och ett bibliotek som hjälper till med datum och tider.

1. Lägg till följande kod före `handle_telemetry` funktionen:

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Den här koden deklarerar några konstanter för namnet på filen som ska skrivas till och namnen på CSV-filens kolumnrubriker. Den första raden i en CSV-fil innehåller vanligtvis kolumnrubriker separerade med kommatecken.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Lägg till följande kod i slutet av `handle_telemetry` funktionen:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Den här koden öppnar CSV-filen och lägger sedan till en ny rad sist. Raden innehåller aktuellt datum och klockslag i ett lättläst format, följt av temperaturen som IoT-enheten skickat. Data lagras i [ISO 8601-format](https://wikipedia.org/wiki/ISO_8601) med tidszon, men utan mikrosekunder.

1. Kör den här koden på samma sätt som tidigare och se till att IoT-enheten skickar data. En CSV-fil med namnet `temperature.csv` skapas i samma mapp. Om du visar den ser du datum/och tider samt temperaturmätningar:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Kör den här koden ett tag för att samla in data. Helst bör du köra den en hel dag för att samla in tillräckligt med data för beräkningar av GDD.

    > 💁 Om du använder Virtual IoT Device markerar du kryssrutan för slumpmässiga värden och anger ett intervall för att undvika att få samma temperatur varje gång ett temperaturvärde returneras.
    ![Markera kryssrutan för slumpmässiga värden och ange ett intervall](../../../../../translated_images/sv/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Om du vill köra detta en hel dag måste du se till att datorn som serverkoden körs på inte går i viloläge. Ändra antingen ströminställningarna eller kör något i stil med [det här Python-skriptet som håller systemet aktivt](https://github.com/jaqsparow/keep-system-active).
    
> 💁 Du hittar den här koden i mappen [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) .

### Uppgift – beräkna GDD med hjälp av de lagrade uppgifterna

När servern har samlat in temperaturdata går det att beräkna en växts GDD.

Så här gör du beräkningen manuellt:

1. Ta reda på växtens bastemperatur. Till exempel är bastemperaturen för jordgubbar 10 °C.

1. I `temperature.csv`hittar du dagens högsta och lägsta temperaturer

1. Använd den tidigare angivna GDD-beräkningen för att beräkna GDD

Till exempel, om dagens högsta temperatur är 25 °C och den lägsta är 12 °C:

![GDD = 25 + 12 delat med 2, och sedan drar du av 10 från resultatet, vilket ger 8,5](../../../../../translated_images/sv/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Jordgubbarna har alltså fått **8.5** GDD. Jordgubbar behöver ungefär 250 GDD för att bära frukt, så det dröjer fortfarande ett tag.

---

## 🚀 Utmaning

Växter behöver mer än värme för att växa. Vad mer behövs?

Ta reda på om det finns sensorer som kan mäta detta. Finns det ställdon som kan styra dessa nivåer? Hur skulle du sätta ihop en eller flera IoT-enheter för att optimera växternas tillväxt?

## Quiz efter lektionen

[Quiz efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Repetition och självstudier

* Läs mer om digitalt jordbruk på [Wikipedia-sidan om digitalt jordbruk](https://wikipedia.org/wiki/Digital_agriculture). Läs också mer om precisionsjordbruk på [Wikipedia-sidan om precisionsjordbruk](https://wikipedia.org/wiki/Precision_agriculture).
* Den fullständiga beräkningen av växtsäsongens graddagar är mer komplicerad än den förenklade beräkning som beskrivs här. Läs mer om den mer komplicerade ekvationen och hur man hanterar temperaturer under baslinjen på [Wikipedia-sidan om Growing Degree Days](https://wikipedia.org/wiki/Growing_degree-day).
* Det kan bli ont om mat i framtiden även om vi fortsätter att använda samma jordbruksmetoder. Läs mer om högteknologiska jordbruksmetoder i den här [YouTube-videon Hi-Tech Farms of Future](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Uppgift

[Visualisera GDD-data med hjälp av en Jupyter Notebook](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->