# Geautomatiseerde plantenbewatering

![Een schetsmatig overzicht van deze les](../../../../../translated_images/nl/lesson-7.30b5f577d3cb8e03.webp)

> Schets door [Nitya Narasimhan](https://github.com/nitya). Klik op de afbeelding voor een grotere versie.

Deze les werd gegeven als onderdeel van de [IoT for Beginners Project 2 - Digital Agriculture-serie](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) van de [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Geautomatiseerde plantenbewatering met IoT](https://img.youtube.com/vi/g9FfZwv9R58/0.jpg)](https://youtu.be/g9FfZwv9R58)

## Quiz voorafgaand aan de les

[Quiz voorafgaand aan de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/13)

## Inleiding

In de vorige les heb je geleerd hoe je het bodemvocht kunt controleren. In deze les leer je hoe je de kernonderdelen bouwt van een geautomatiseerd bewateringssysteem dat reageert op het bodemvocht. Je leert ook over timing: hoe sensoren soms tijd nodig hebben om op veranderingen te reageren en hoe actuatoren tijd nodig kunnen hebben om de eigenschappen te veranderen die door sensoren worden gemeten.

In deze les behandelen we:

* [Apparaten met een hoog vermogen aansturen met een IoT-apparaat met laag vermogen](#control-high-power-devices-from-a-low-power-iot-device)
* [Een relais aansturen](#control-a-relay)
* [Je plant aansturen via MQTT](#control-a-relay)
* [Timing van sensoren en actuatoren](#sensor-and-actuator-timing)
* [Timing toevoegen aan je plantenbesturingsserver](#add-timing-to-your-plant-control-server)

## Apparaten met een hoog vermogen aansturen met een IoT-apparaat met laag vermogen

IoT-apparaten gebruiken een lage spanning. Dat is genoeg voor sensoren en actuatoren met laag vermogen, zoals leds, maar te laag om grotere hardware aan te sturen, zoals een waterpomp voor irrigatie. Zelfs kleine pompen die je voor kamerplanten kunt gebruiken, verbruiken te veel stroom voor een IoT-devkit en zouden het bord doorbranden.

> 🎓 Stroom, gemeten in ampère (A), is de hoeveelheid elektriciteit die door een circuit stroomt. Spanning zorgt voor de duwkracht; stroom geeft aan hoeveel er wordt geduwd. Je kunt meer lezen over stroom op de [Wikipedia-pagina over elektrische stroom](https://wikipedia.org/wiki/Electric_current).

De oplossing hiervoor is om een pomp aan te sluiten op een externe voeding en een actuator te gebruiken om de pomp in te schakelen, net zoals je een lamp zou inschakelen. Je hebt maar een heel klein beetje energie nodig (in de vorm van energie in je lichaam) om met je vinger een schakelaar om te zetten, waarna de lamp wordt aangesloten op de netspanning van 110v/240v.

![Een lichtschakelaar schakelt een lamp in](../../../../../translated_images/nl/light-switch.760317ad6ab8bd6d.webp)

> 🎓 [Netspanning](https://wikipedia.org/wiki/Mains_electricity) is elektriciteit die in veel delen van de wereld via de nationale infrastructuur aan huizen en bedrijven wordt geleverd.

✅ IoT-apparaten kunnen doorgaans 3,3 V of 5 V leveren, bij minder dan 1 ampère (1A) stroom. Vergelijk dit met netspanning, die meestal 230 V bedraagt (120 V in Noord-Amerika en 100 V in Japan), en apparaten kan voeden die 30 A verbruiken.

Er zijn verschillende actuatoren die dit kunnen doen, waaronder mechanische apparaten die je aan bestaande schakelaars kunt bevestigen en die een vinger nabootsen die de schakelaar omzet. Het populairste type is een relais.

### Relais

Een relais is een elektromechanische schakelaar die een elektrisch signaal omzet in een mechanische beweging waarmee een schakelaar wordt ingeschakeld. De kern van een relais is een elektromagneet.

> 🎓 [Elektromagneten](https://wikipedia.org/wiki/Electromagnet) zijn magneten die ontstaan wanneer elektriciteit door een draadspoel loopt. Wanneer de elektriciteit wordt ingeschakeld, wordt de spoel gemagnetiseerd. Wanneer de elektriciteit wordt uitgeschakeld, verliest de spoel zijn magnetisme.

![Wanneer de elektromagneet is ingeschakeld, wekt hij een magnetisch veld op dat de schakelaar van het uitgangscircuit inschakelt](../../../../../translated_images/nl/relay-on.4db16a0fd6b66926.webp)

In een relais voedt een stuurcircuit de elektromagneet. Wanneer de elektromagneet is ingeschakeld, trekt deze aan een hefboom die een schakelaar beweegt, een paar contacten sluit en zo een uitgangscircuit voltooit.

![Wanneer de elektromagneet is uitgeschakeld, wekt hij geen magnetisch veld op en wordt de schakelaar van het uitgangscircuit uitgeschakeld](../../../../../translated_images/nl/relay-off.c34a178a2960fecd.webp)

Wanneer het stuurcircuit is uitgeschakeld, wordt ook de elektromagneet uitgeschakeld. De hefboom komt daardoor los en de contacten gaan open, waardoor het uitgangscircuit wordt uitgeschakeld. Relais zijn digitale actuatoren: een hoog signaal schakelt het relais in en een laag signaal schakelt het uit.

Het uitgangscircuit kan worden gebruikt om extra hardware, zoals een irrigatiesysteem, van stroom te voorzien. Het IoT-apparaat kan het relais inschakelen, waardoor het uitgangscircuit dat het irrigatiesysteem van stroom voorziet wordt gesloten en de planten water krijgen. Daarna kan het IoT-apparaat het relais uitschakelen, waardoor de stroomtoevoer naar het irrigatiesysteem wordt onderbroken en het water stopt.

![Een relais schakelt in en zet een pomp aan die water naar een plant stuurt](../../../../../images/strawberry-pump.gif)

In de video hierboven wordt een relais ingeschakeld. Een led op het relais gaat branden om aan te geven dat het is ingeschakeld (sommige relaisborden hebben leds die aangeven of het relais is in- of uitgeschakeld), en er wordt stroom naar de pomp gestuurd, waardoor deze aangaat en water naar een plant pompt.

> 💁 Relais kunnen ook worden gebruikt om tussen twee uitgangscircuits te schakelen, in plaats van één circuit in en uit te schakelen. Wanneer de hefboom beweegt, verplaatst deze een schakelaar van het ene uitgangscircuit naar een ander. De circuits delen meestal een gemeenschappelijke stroomaansluiting of een gemeenschappelijke aardverbinding.

✅ Doe wat onderzoek: er bestaan meerdere soorten relais. Ze verschillen bijvoorbeeld in de vraag of het relais door het stuurcircuit wordt in- of uitgeschakeld wanneer er stroom op wordt gezet, en of ze meerdere uitgangscircuits hebben. Zoek meer informatie over deze verschillende soorten.

Wanneer de hefboom beweegt, hoor je meestal hoe deze met een duidelijk klikgeluid contact maakt met de elektromagneet.

> 💁 Een relais kan zo worden aangesloten dat het maken van de verbinding de stroomtoevoer naar het relais juist onderbreekt. Het relais wordt dan uitgeschakeld, waardoor de stroomtoevoer naar het relais weer wordt hersteld, enzovoort. Hierdoor klikt het relais razendsnel en maakt het een zoemend geluid. Zo werkten sommige van de eerste zoemers in elektrische deurbellen.

### Relaisvoeding

De elektromagneet heeft maar weinig stroom nodig om te worden geactiveerd en de hefboom aan te trekken. Je kunt hem aansturen met de uitgang van 3,3 V of 5 V van een IoT-devkit. Het uitgangscircuit kan, afhankelijk van het relais, veel meer vermogen voeren, waaronder netspanning of zelfs hogere vermogensniveaus voor industrieel gebruik. Zo kan een IoT-devkit een irrigatiesysteem aansturen, van een kleine pomp voor één plant tot een enorm industrieel systeem voor een hele commerciële boerderij.

![Een Grove-relais met labels voor het stuurcircuit, uitgangscircuit en relais](../../../../../translated_images/nl/grove-relay-labelled.293e068f5c3c2a19.webp)

De afbeelding hierboven toont een Grove-relais. Het stuurcircuit wordt aangesloten op een IoT-apparaat en schakelt het relais in of uit met 3,3 V of 5 V. Het uitgangscircuit heeft twee aansluitingen; elk daarvan kan de stroom- of aardverbinding zijn. Het uitgangscircuit is geschikt voor maximaal 250 V bij 10 A, genoeg voor verschillende apparaten die op netspanning werken. Er zijn relais verkrijgbaar die nog hogere vermogens aankunnen.

![Een pomp aangesloten via een relais](../../../../../translated_images/nl/pump-wired-to-relay.66c5cfc0d8918990.webp)

In de afbeelding hierboven wordt een pomp via een relais van stroom voorzien. Een rode draad verbindt de +5V-aansluiting van een USB-voeding met een aansluiting van het uitgangscircuit van het relais. Een andere rode draad verbindt de andere aansluiting van het uitgangscircuit met de pomp. Een zwarte draad verbindt de pomp met de aarde van de USB-voeding. Wanneer het relais inschakelt, wordt het circuit gesloten en gaat er 5 V naar de pomp, waardoor deze wordt ingeschakeld.

## Een relais aansturen

Je kunt een relais aansturen vanaf je IoT-devkit.

### Opdracht - een relais aansturen

Volg de relevante handleiding om een relais aan te sturen met je IoT-apparaat:

* [Arduino - Wio Terminal](wio-terminal-relay.md)
* [Singleboardcomputer - Raspberry Pi](pi-relay.md)
* [Singleboardcomputer - virtueel apparaat](virtual-device-relay.md)

## Je plant aansturen via MQTT

Tot nu toe wordt je relais rechtstreeks door het IoT-apparaat aangestuurd op basis van één meting van het bodemvocht. In een commercieel irrigatiesysteem is de besturingslogica gecentraliseerd. Zo kan het systeem op basis van gegevens van meerdere sensoren beslissen wanneer er water moet worden gegeven en kan alle configuratie op één plek worden gewijzigd. Om dit na te bootsen, kun je het relais via MQTT aansturen.

### Opdracht - het relais aansturen via MQTT

1. Voeg de relevante MQTT-bibliotheken toe/pip-pakketten en code aan je `soil-moisture-sensor` project om verbinding te maken met MQTT. Geef de client-ID de naam `soilmoisturesensor_client` met jouw ID als voorvoegsel.

    > ⚠️ Je kunt de [instructies voor verbinding maken met MQTT in project 1, les 4 raadplegen als dat nodig is](../../../1-getting-started/lessons/4-connect-internet/README.md#connect-your-iot-device-to-mqtt).

1. Voeg de relevante apparaatcode toe om telemetrie met de instellingen voor het bodemvocht te verzenden. Geef voor het telemetriebericht de eigenschap de naam `soil_moisture`.

    > ⚠️ Je kunt de [instructies voor het verzenden van telemetrie naar MQTT in project 1, les 4 raadplegen als dat nodig is](../../../1-getting-started/lessons/4-connect-internet/README.md#send-telemetry-from-your-iot-device).

1. Maak lokale servercode die zich abonneert op telemetrie en een opdracht verstuurt om het relais aan te sturen, in een map met de naam `soil-moisture-sensor-server`. Geef de eigenschap in het opdrachtbericht de naam `relay_on`, en stel de client-ID in op `soilmoisturesensor_server` met jouw ID als voorvoegsel. Gebruik dezelfde structuur als voor de servercode die je in project 1, les 4 hebt geschreven, want later in deze les voeg je code toe aan deze code.

    > ⚠️ Je kunt de [instructies voor het verzenden van telemetrie naar MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#write-the-server-code) en [het verzenden van opdrachten via MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#send-commands-to-the-mqtt-broker) in project 1, les 4 raadplegen als dat nodig is.

1. Voeg de relevante apparaatcode toe om het relais aan te sturen op basis van ontvangen opdrachten, met behulp van de `relay_on` eigenschap uit het bericht. Verzend true voor `relay_on` als de `soil_moisture` groter is dan 450; verzend anders false, net als bij de logica die je eerder voor het IoT-apparaat hebt toegevoegd.

    > ⚠️ Je kunt de [instructies voor het reageren op opdrachten van MQTT in project 1, les 4 raadplegen als dat nodig is](../../../1-getting-started/lessons/4-connect-internet/README.md#handle-commands-on-the-iot-device).

> 💁 Je vindt deze code in de map [code-mqtt](../../../../../2-farm/lessons/3-automated-plant-watering/code-mqtt) .

Zorg dat de code op je apparaat en lokale server wordt uitgevoerd en test deze door het bodemvocht te veranderen. Je kunt de waarden van de virtuele sensor aanpassen of het vochtgehalte van de grond veranderen door water toe te voegen of de sensor uit de grond te halen.

## Timing van sensoren en actuatoren

In les 3 heb je een nachtlampje gebouwd: een led die aangaat zodra een lichtsensor weinig licht detecteert. De lichtsensor registreerde veranderingen in het lichtniveau onmiddellijk en het apparaat kon snel reageren. De enige beperking was de lengte van de vertraging in de `loop` functie of de `while True:` lus. Als IoT-ontwikkelaar kun je niet altijd vertrouwen op zo'n snelle feedbacklus.

### Timing van bodemvocht

Als je de vorige les over bodemvocht hebt gevolgd met een fysieke sensor, heb je waarschijnlijk gemerkt dat het een paar seconden duurde voordat de meting van het bodemvocht daalde nadat je je plant water had gegeven. Dat komt niet doordat de sensor traag is, maar doordat het tijd kost voordat het water door de grond is gezakt.

> 💁 Als je te dicht bij de sensor water hebt gegeven, heb je misschien gezien dat de meting snel daalde en daarna weer steeg. Dit komt doordat het water bij de sensor zich door de rest van de grond verspreidt, waardoor het bodemvocht bij de sensor afneemt.

![Een bodemvochtmeting van 658 verandert niet tijdens het water geven; na het water geven daalt deze pas naar 320 wanneer het water door de grond is gezakt](../../../../../translated_images/nl/soil-moisture-travel.a0e31af222cf1438.webp)

In het diagram hierboven geeft een meting van het bodemvocht 658 aan. De plant krijgt water, maar deze meting verandert niet onmiddellijk, omdat het water de sensor nog niet heeft bereikt. Het water geven kan zelfs al klaar zijn voordat het water de sensor bereikt en de waarde daalt om het nieuwe vochtgehalte weer te geven.

Als je code zou schrijven om een irrigatiesysteem via een relais aan te sturen op basis van het bodemvocht, moet je rekening houden met deze vertraging en slimmere timing in je IoT-apparaat inbouwen.

✅ Neem even de tijd om na te denken over hoe je dit zou kunnen doen.

### Timing van sensoren en actuatoren aansturen

Stel dat je de opdracht hebt gekregen een irrigatiesysteem voor een boerderij te bouwen. Op basis van het bodemtype is vastgesteld dat het ideale bodemvochtgehalte voor de geteelde planten overeenkomt met een analoge spanningswaarde van 400-450.

Je zou het apparaat op dezelfde manier kunnen programmeren als het nachtlampje: zolang de sensor een waarde boven 450 meet, schakel je een relais in om een pomp aan te zetten. Het probleem is dat het even duurt voordat het water vanaf de pomp door de grond bij de sensor is aangekomen. De sensor stopt de watertoevoer zodra hij een waarde van 450 detecteert, maar de waarde blijft dalen terwijl het opgepompte water door de grond zakt. Het resultaat is waterverspilling en het risico op wortelschade.

✅ Onthoud: te veel water kan voor planten net zo schadelijk zijn als te weinig water, en het verspilt een kostbare hulpbron.

De betere oplossing is te begrijpen dat er een vertraging zit tussen het inschakelen van de actuator en het veranderen van de eigenschap die de sensor meet. Dit betekent dat de sensor niet alleen even moet wachten voordat hij de waarde opnieuw meet, maar ook dat de actuator een tijdje uit moet staan voordat de volgende sensormeting plaatsvindt.

Hoe lang moet het relais elke keer aanstaan? Je kunt beter voorzichtig zijn en het relais maar kort inschakelen, dan wachten tot het water is ingetrokken en vervolgens het vochtgehalte opnieuw controleren. Je kunt het immers altijd opnieuw inschakelen om meer water toe te voegen; water uit de grond halen kan niet.

> 💁 Dit soort timingregeling is heel specifiek voor het IoT-apparaat dat je bouwt, de eigenschap die je meet en de gebruikte sensoren en actuatoren.

![Een aardbeienplant die via een pomp op de watertoevoer is aangesloten, waarbij de pomp is aangesloten op een relais. Zowel het relais als een bodemvochtsensor in de plant zijn aangesloten op een Raspberry Pi](../../../../../translated_images/nl/strawberry-with-pump.b410fc72ac6aabad.webp)

Ik heb bijvoorbeeld een aardbeienplant met een bodemvochtsensor en een pomp die door een relais wordt aangestuurd. Ik heb gemerkt dat het ongeveer 20 seconden duurt voordat de meting van het bodemvocht stabiel is nadat ik water heb toegevoegd. Dat betekent dat ik het relais moet uitschakelen en 20 seconden moet wachten voordat ik het vochtgehalte controleer. Ik heb liever te weinig water dan te veel: ik kan de pomp altijd opnieuw inschakelen, maar ik kan geen water uit de plant halen.

![Stap 1: meet de waarde. Stap 2: voeg water toe. Stap 3: wacht tot het water door de grond is getrokken. Stap 4: meet de waarde opnieuw](../../../../../translated_images/nl/soil-moisture-delay.865f3fae206db01d.webp)

Dit betekent dat de beste aanpak een bewateringscyclus zou zijn die er ongeveer als volgt uitziet:

* Schakel de pomp 5 seconden in
* Wacht 20 seconden
* Controleer het bodemvocht
* Herhaal de bovenstaande stappen als het niveau nog steeds hoger is dan nodig

5 seconden kan te lang zijn voor de pomp, vooral als het vochtgehalte maar iets boven het vereiste niveau ligt. Je kunt het beste ontdekken welke timing je moet gebruiken door het uit te proberen en die vervolgens aan te passen op basis van sensorgegevens, met een constante feedbacklus. Dit kan zelfs leiden tot een nauwkeurigere timing, bijvoorbeeld door de pomp 1 s in te schakelen voor elke 100 eenheden boven het vereiste bodemvocht, in plaats van een vaste 5 seconden.

✅ Doe wat onderzoek: zijn er nog andere aandachtspunten voor de timing? Kan de plant worden bewaterd zodra het bodemvocht te laag is, of zijn er bepaalde momenten van de dag die wel of juist niet geschikt zijn om planten water te geven?

> 💁 Ook weersvoorspellingen kunnen worden meegenomen bij het aansturen van automatische bewateringssystemen voor buitenteelt. Als er regen wordt verwacht, kan het bewateren worden uitgesteld tot na de regen. De grond kan dan vochtig genoeg zijn, zodat bewatering niet nodig is. Dat is veel efficiënter dan water verspillen door vlak voor de regen te sproeien.

## Voeg timing toe aan je server voor de aansturing van de plant

De servercode kan worden aangepast om de timing van de bewateringscyclus te regelen en te wachten tot het bodemvocht verandert. De serverlogica voor het regelen van de timing van het relais is:

1. Telemetriebericht ontvangen
1. Controleer het bodemvocht
1. Als het in orde is, doe dan niets. Als de gemeten waarde te hoog is (wat betekent dat het bodemvocht te laag is) doe dan het volgende:
    1. Stuur een opdracht om het relais in te schakelen
    1. Wacht 5 seconden
    1. Stuur een opdracht om het relais uit te schakelen
    1. Wacht 20 seconden tot het bodemvocht stabiel is

De bewateringscyclus, vanaf het ontvangen van het telemetriebericht tot het moment waarop de bodemvochtwaarden weer kunnen worden verwerkt, duurt ongeveer 25 seconden. We versturen elke 10 seconden bodemvochtwaarden, dus er is een overlap waarbij een bericht wordt ontvangen terwijl de server wacht tot het bodemvocht stabiel is. Hierdoor kan een nieuwe bewateringscyclus starten.

Er zijn twee manieren om dit te voorkomen:

* Pas de code op het IoT-apparaat aan zodat het slechts elke minuut telemetrie verstuurt. Zo is de bewateringscyclus afgerond voordat het volgende bericht wordt verstuurd
* Zeg de telemetrie tijdens de bewateringscyclus af

De eerste optie is niet altijd een goede oplossing voor grote boerderijen. De boer wil misschien de bodemvochtwaarden vastleggen terwijl de grond wordt bewaterd, zodat die later kunnen worden geanalyseerd. Zo kan bijvoorbeeld de waterstroom op verschillende plekken op de boerderij in kaart worden gebracht om gerichter te kunnen bewateren. De tweede optie is beter: de code negeert gewoon telemetrie wanneer die er niets mee kan, maar de telemetrie blijft beschikbaar voor andere services die erop zijn geabonneerd.

> 💁 IoT-gegevens worden niet alleen door één apparaat naar één service verstuurd. Meerdere apparaten kunnen gegevens naar een broker sturen en meerdere services kunnen de gegevens van die broker ontvangen. Zo kan de ene service luisteren naar gegevens over bodemvocht en deze opslaan in een database voor latere analyse. Een andere service kan dezelfde telemetrie ontvangen om een irrigatiesysteem aan te sturen.

### Opdracht - voeg timing toe aan je server voor de aansturing van de plant

Pas je servercode aan zodat het relais 5 seconden werkt en wacht daarna 20 seconden.

1. Open de `soil-moisture-sensor-server` map in VS Code als die nog niet geopend is. Zorg dat de virtuele omgeving is geactiveerd.

1. Open het `app.py` bestand

1. Voeg de volgende code toe aan het `app.py` bestand, onder de bestaande imports:

    ```python
    import threading
    ```

    Deze instructie importeert `threading` uit de Python-bibliotheken; met threading kan Python andere code uitvoeren terwijl het wacht.

1. Voeg de volgende code toe vóór de `handle_telemetry` functie die telemetrieberichten afhandelt die door de servercode zijn ontvangen:

    ```python
    water_time = 5
    wait_time = 20
    ```

    Hiermee wordt ingesteld hoe lang het relais moet werken (`water_time`), en hoe lang daarna moet worden gewacht om het bodemvocht te controleren (`wait_time`).

1. Voeg onder deze code het volgende toe:

    ```python
    def send_relay_command(client, state):
        command = { 'relay_on' : state }
        print("Sending message:", command)
        client.publish(server_command_topic, json.dumps(command))
    ```

    Deze code definieert een functie met de naam `send_relay_command` die via MQTT een opdracht verstuurt om het relais aan te sturen. De telemetrie wordt aangemaakt als een dictionary en vervolgens omgezet in een JSON-tekenreeks. De waarde die wordt doorgegeven aan `state` bepaalt of het relais aan of uit moet staan.

1. Voeg na de functie `send_relay_code` de volgende code toe:

    ```python
    def control_relay(client):
        print("Unsubscribing from telemetry")
        mqtt_client.unsubscribe(client_telemetry_topic)
    
        send_relay_command(client, True)
        time.sleep(water_time)
        send_relay_command(client, False)
    
        time.sleep(wait_time)
    
        print("Subscribing to telemetry")
        mqtt_client.subscribe(client_telemetry_topic)
    ```

    Hiermee wordt een functie gedefinieerd om het relais aan te sturen volgens de vereiste timing. Eerst wordt de telemetrieafmelding uitgevoerd, zodat bodemvochtberichten niet worden verwerkt terwijl de bewatering plaatsvindt. Vervolgens wordt een opdracht verstuurd om het relais in te schakelen. Daarna wordt gewacht op de `water_time` voordat een opdracht wordt verstuurd om het relais uit te schakelen. Tot slot wordt gewacht tot het bodemvocht stabiel is gedurende `wait_time` seconden. Daarna wordt de telemetrie opnieuw geabonneerd.

1. Wijzig de functie `handle_telemetry` als volgt:

    ```python
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['soil_moisture'] > 450:
            threading.Thread(target=control_relay, args=(client,)).start()
    ```

    Deze code controleert het bodemvocht. Als dit hoger is dan 450, moet de grond worden bewaterd en wordt de functie `control_relay` aangeroepen. Deze functie wordt uitgevoerd in een aparte thread, op de achtergrond.

1. Zorg dat je IoT-apparaat actief is en voer deze code uit. Verander het bodemvocht en kijk wat er met het relais gebeurt: het moet 5 seconden inschakelen en daarna minstens 20 seconden uit blijven. Het mag alleen weer inschakelen als het bodemvocht onvoldoende is.

    ```output
    (.venv) ➜  soil-moisture-sensor-server ✗ python app.py
    Message received: {'soil_moisture': 457}
    Unsubscribing from telemetry
    Sending message: {'relay_on': True}
    Sending message: {'relay_on': False}
    Subscribing to telemetry
    Message received: {'soil_moisture': 302}
    ```

    Een goede manier om dit te testen in een gesimuleerd irrigatiesysteem is droge grond te gebruiken en vervolgens handmatig water te gieten terwijl het relais is ingeschakeld. Stop met gieten zodra het relais uitschakelt.

> 💁 Je vindt deze code in de map [code-timing](../../../../../2-farm/lessons/3-automated-plant-watering/code-timing) .

> 💁 Als je een pomp wilt gebruiken om een echt irrigatiesysteem te bouwen, kun je een [6V-waterpomp](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html) met een [USB-voedingsadapter met aansluitklemmen](https://www.adafruit.com/product/3628)gebruiken. Zorg ervoor dat de voeding van of naar de pomp via het relais loopt.

---

## 🚀 Uitdaging

Kun je nog andere IoT-apparaten of elektrische apparaten bedenken met een soortgelijk probleem, waarbij het even duurt voordat het effect van de actuator de sensor bereikt? Je hebt er waarschijnlijk wel een paar in huis of op school.

* Welke eigenschappen meten ze?
* Hoe lang duurt het voordat de eigenschap verandert nadat een actuator is gebruikt?
* Is het erg als de eigenschap voorbij de vereiste waarde verandert?
* Hoe kan de eigenschap zo nodig weer naar de vereiste waarde worden teruggebracht?

## Quiz na de les

[Quiz na de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/14)

## Herhaling en zelfstudie

* Lees meer over relais, waaronder het historische gebruik ervan in telefooncentrales, op de [Wikipedia-pagina over relais](https://wikipedia.org/wiki/Relay).

## Opdracht

[Bouw een efficiëntere bewateringscyclus](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->