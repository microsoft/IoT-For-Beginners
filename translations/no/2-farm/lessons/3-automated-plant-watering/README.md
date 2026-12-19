# Automatisk vanning av planter

![En sketchnote-oversikt over denne leksjonen](../../../../../translated_images/no/lesson-7.30b5f577d3cb8e03.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klikk på bildet for å se en større versjon.

Denne leksjonen ble undervist som en del av [IoT for Beginners-prosjekt 2 – serien om digitalt landbruk](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) fra [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Automatisk vanning av planter drevet av IoT](https://img.youtube.com/vi/g9FfZwv9R58/0.jpg)](https://youtu.be/g9FfZwv9R58)

## Quiz før leksjonen

[Quiz før leksjonen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/13)

## Introduksjon

I forrige leksjon lærte du hvordan du overvåker jordfuktighet. I denne leksjonen lærer du hvordan du bygger de viktigste komponentene i et automatisk vanningssystem som reagerer på jordfuktighet. Du lærer også om timing – hvordan det kan ta tid før sensorer reagerer på endringer, og hvordan det kan ta tid før aktuatorer endrer egenskapene som måles av sensorer.

I denne leksjonen skal vi gå gjennom:

* [Styring av enheter med høy effekt fra en IoT-enhet med lav effekt](#control-high-power-devices-from-a-low-power-iot-device)
* [Styring av et relé](#control-a-relay)
* [Styring av planten din via MQTT](#control-a-relay)
* [Timing for sensorer og aktuatorer](#sensor-and-actuator-timing)
* [Legge til timing i serveren som styrer planten din](#add-timing-to-your-plant-control-server)

## Styring av enheter med høy effekt fra en IoT-enhet med lav effekt

IoT-enheter bruker lav spenning. Dette er nok for sensorer og aktuatorer med lav effekt, som LED-er, men ikke til å styre større maskinvare, for eksempel en vannpumpe til vanning. Selv små pumper som kan brukes til potteplanter, trekker for mye strøm for et IoT-utviklersett og vil ødelegge kortet.

> 🎓 Strøm, målt i ampere (A), er mengden elektrisitet som går gjennom en krets. Spenningen gir støtet, mens strømmen angir hvor mye som blir skjøvet gjennom. Du kan lese mer om strøm på [Wikipedia-siden om elektrisk strøm](https://wikipedia.org/wiki/Electric_current).

Løsningen er å koble en pumpe til en ekstern strømforsyning og bruke en aktuator til å slå på pumpen, på samme måte som du slår på en lampe. Det krever bare en liten mengde energi (i form av energi i kroppen din) for at fingeren din skal slå på en bryter, og dette kobler lampen til strømnettet med en spenning på 110v/240v.

![En lysbryter slår på strømmen til en lampe](../../../../../translated_images/no/light-switch.760317ad6ab8bd6d.webp)

> 🎓 [Strøm fra strømnettet](https://wikipedia.org/wiki/Mains_electricity) viser til strømmen som leveres til hjem og bedrifter gjennom nasjonal infrastruktur i mange deler av verden.

✅ IoT-enheter kan vanligvis levere 3.3V eller 5V, med en strømstyrke på under (1A) . Sammenlign dette med strøm fra strømnettet, som vanligvis har en spenning på 230V (120V i Nord-Amerika og 100V i Japan), og kan levere strøm til enheter som trekker 30A.

Det finnes en rekke aktuatorer som kan gjøre dette, blant annet mekaniske enheter som kan festes til eksisterende brytere og etterligne en finger som slår dem på. Den mest populære er et relé.

### Reléer

Et relé er en elektromekanisk bryter som omdanner et elektrisk signal til en mekanisk bevegelse som slår på en bryter. Kjernen i et relé er en elektromagnet.

> 🎓 [Elektromagneter](https://wikipedia.org/wiki/Electromagnet) er magneter som dannes når elektrisitet går gjennom en trådspole. Når strømmen slås på, blir spolen magnetisert. Når strømmen slås av, mister spolen magnetismen.

![Når elektromagneten er på, skaper den et magnetfelt som slår på bryteren for utgangskretsen](../../../../../translated_images/no/relay-on.4db16a0fd6b66926.webp)

I et relé driver en styrekrets elektromagneten. Når elektromagneten er på, trekker den i en spak som beveger en bryter, lukker et kontaktpar og fullfører en utgangskrets.

![Når elektromagneten er av, skaper den ikke et magnetfelt, og bryteren for utgangskretsen slås av](../../../../../translated_images/no/relay-off.c34a178a2960fecd.webp)

Når styrekretsen er av, slås elektromagneten av, spaken frigjøres og kontaktene åpnes, slik at utgangskretsen slås av. Reléer er digitale aktuatorer – et høyt signal til reléet slår det på, og et lavt signal slår det av.

Utgangskretsen kan brukes til å drive ekstra maskinvare, for eksempel et vanningssystem. IoT-enheten kan slå på reléet og dermed fullføre utgangskretsen som driver vanningssystemet, slik at plantene blir vannet. IoT-enheten kan deretter slå av reléet, bryte strømmen til vanningssystemet og stenge av vannet.

![Et relé slår seg på, og slår dermed på en pumpe som sender vann til en plante](../../../../../images/strawberry-pump.gif)

I videoen ovenfor slås et relé på. En LED på reléet lyser for å vise at det er på (noen relékort har LED-er som viser om reléet er på eller av), og strøm sendes til pumpen, slik at den starter og pumper vann til en plante.

> 💁 Reléer kan også brukes til å bytte mellom to utgangskretser i stedet for å slå én av og på. Når spaken beveger seg, flytter den en bryter fra å fullføre én utgangskrets til å fullføre en annen utgangskrets. Disse deler vanligvis en felles strømtilkobling eller jordtilkobling.

✅ Gjør litt research: Det finnes flere typer reléer, med forskjeller som om styrekretsen slår reléet på eller av når strøm tilføres, og om reléet har flere utgangskretser. Finn ut mer om disse ulike typene.

Når spaken beveger seg, kan du vanligvis høre at den kommer i kontakt med elektromagneten med et tydelig klikk.

> 💁 Et relé kan kobles slik at tilkoblingen faktisk bryter strømmen til reléet og slår det av. Da sendes det strøm til reléet igjen, slik at det slås på, og så videre. Dette betyr at reléet klikker svært raskt og lager en summelyd. Slik fungerte noen av de første summerne som ble brukt i elektriske dørklokker.

### Strøm til reléer

Elektromagneten trenger ikke mye strøm for å aktiveres og trekke i spaken. Den kan styres med utgangen på 3.3V eller 5V fra et IoT-utviklersett. Utgangskretsen kan håndtere mye mer strøm, avhengig av reléet, inkludert nettspenning eller enda høyere effektnivåer for industriell bruk. På denne måten kan et IoT-utviklersett styre et vanningssystem – fra en liten pumpe for én enkelt plante til et enormt industrielt system for en hel kommersiell gård.

![Et Grove-relé med styrekretsen, utgangskretsen og reléet merket](../../../../../translated_images/no/grove-relay-labelled.293e068f5c3c2a19.webp)

Bildet ovenfor viser et Grove-relé. Styrekretsen kobles til en IoT-enhet og slår reléet på eller av ved hjelp av 3.3V eller 5V. Utgangskretsen har to terminaler, og hver av dem kan være strøm eller jord. Utgangskretsen kan håndtere opptil 250V ved 10A, nok for en rekke enheter som drives av strømnettet. Du kan få reléer som håndterer enda høyere effektnivåer.

![En pumpe koblet gjennom et relé](../../../../../translated_images/no/pump-wired-to-relay.66c5cfc0d8918990.webp)

På bildet ovenfor tilføres strøm til en pumpe via et relé. En rød ledning kobler +5V-terminalen på en USB-strømforsyning til én terminal på reléets utgangskrets, og en annen rød ledning kobler den andre terminalen på utgangskretsen til pumpen. En svart ledning kobler pumpen til jord på USB-strømforsyningen. Når reléet slås på, fullføres kretsen, og 5V sendes til pumpen, slik at den starter.

## Styring av et relé

Du kan styre et relé fra IoT-utviklersettet ditt.

### Oppgave – styr et relé

Følg den relevante veiledningen for å styre et relé med IoT-enheten din:

* [Arduino – Wio Terminal](wio-terminal-relay.md)
* [Enkortsdatamaskin – Raspberry Pi](pi-relay.md)
* [Enkortsdatamaskin – virtuell enhet](virtual-device-relay.md)

## Styr planten din via MQTT

Så langt styres reléet direkte av IoT-enheten, basert på én enkelt måling av jordfuktighet. I et kommersielt vanningssystem vil styringslogikken være sentralisert. Det gjør det mulig å ta beslutninger om vanning ved hjelp av data fra flere sensorer og å endre all konfigurasjon på ett sted. Du kan simulere dette ved å styre reléet via MQTT.

### Oppgave – styr reléet via MQTT

1. Legg til de relevante MQTT-bibliotekene/pip-pakkene og koden i `soil-moisture-sensor` prosjektet for å koble til MQTT. Gi klient-ID-en navnet `soilmoisturesensor_client` med ID-en din som prefiks.

    > ⚠️ Du kan se på [instruksjonene for tilkobling til MQTT i prosjekt 1, leksjon 4, hvis du trenger det](../../../1-getting-started/lessons/4-connect-internet/README.md#connect-your-iot-device-to-mqtt).

1. Legg til den relevante enhetskoden for å sende telemetri med innstillingene for jordfuktighet. Gi egenskapen i telemetrimeldingen navnet `soil_moisture`.

    > ⚠️ Du kan se på [instruksjonene for å sende telemetri til MQTT i prosjekt 1, leksjon 4, hvis du trenger det](../../../1-getting-started/lessons/4-connect-internet/README.md#send-telemetry-from-your-iot-device).

1. Opprett lokal serverkode for å abonnere på telemetri og sende en kommando som styrer reléet, i en mappe som heter `soil-moisture-sensor-server`. Gi egenskapen i kommandomeldingen navnet `relay_on`, og angi klient-ID-en som `soilmoisturesensor_server` med ID-en din som prefiks. Bruk samme struktur som i serverkoden du skrev for prosjekt 1, leksjon 4, siden du skal bygge videre på denne koden senere i leksjonen.

    > ⚠️ Du kan se på [instruksjonene for å sende telemetri til MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#write-the-server-code) og [sende kommandoer via MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#send-commands-to-the-mqtt-broker) i prosjekt 1, leksjon 4, hvis du trenger det.

1. Legg til den relevante enhetskoden for å styre reléet basert på mottatte kommandoer, ved hjelp av `relay_on` egenskapen fra meldingen. Send true for `relay_on` hvis `soil_moisture` er større enn 450. Send ellers false, på samme måte som i logikken du tidligere la til for IoT-enheten.

    > ⚠️ Du kan se på [instruksjonene for å svare på kommandoer fra MQTT i prosjekt 1, leksjon 4, hvis du trenger det](../../../1-getting-started/lessons/4-connect-internet/README.md#handle-commands-on-the-iot-device).

> 💁 Du finner denne koden i mappen [code-mqtt](../../../../../2-farm/lessons/3-automated-plant-watering/code-mqtt) .

Kontroller at koden kjører på enheten og den lokale serveren, og test den ved å endre jordfuktighetsnivåene. Du kan enten endre verdiene som sendes av den virtuelle sensoren, eller endre jordfuktigheten ved å tilføre vann eller ta sensoren opp av jorden.

## Timing for sensorer og aktuatorer

I leksjon 3 bygde du en nattlampe – en LED som slås på så snart en lyssensor registrerer lite lys. Lyssensoren registrerte endringer i lysnivået umiddelbart, og enheten kunne reagere raskt. Det eneste som begrenset reaksjonstiden, var lengden på forsinkelsen i `loop` funksjonen eller `while True:` løkken. Som IoT-utvikler kan du ikke alltid regne med en så rask tilbakemeldingssløyfe.

### Timing for jordfuktighet

Hvis du gjennomførte forrige leksjon om jordfuktighet med en fysisk sensor, la du kanskje merke til at det tok noen sekunder før målingen av jordfuktigheten sank etter at du hadde vannet planten. Det skyldes ikke at sensoren er treg, men at det tar tid før vannet trekker gjennom jorden.

> 💁 Hvis du vannet for nær sensoren, kan det hende du så at målingen sank raskt og deretter steg igjen. Dette skyldes at vannet nær sensoren sprer seg gjennom resten av jorden og reduserer jordfuktigheten ved sensoren.

![En måling av jordfuktighet på 658 endres ikke under vanning. Først etter at vannet har trukket gjennom jorden, synker den til 320](../../../../../translated_images/no/soil-moisture-travel.a0e31af222cf1438.webp)

Diagrammet ovenfor viser en måling av jordfuktighet på 658. Planten blir vannet, men målingen endres ikke umiddelbart, fordi vannet ennå ikke har nådd sensoren. Vanningen kan til og med være ferdig før vannet når sensoren og verdien synker for å gjenspeile det nye fuktighetsnivået.

Hvis du skulle skrive kode for å styre et vanningssystem med et relé basert på jordfuktighetsnivåer, måtte du ta hensyn til denne forsinkelsen og bygge inn smartere timing i IoT-enheten din.

✅ Ta deg tid til å tenke over hvordan du kan gjøre dette.

### Styring av timing for sensorer og aktuatorer

Tenk deg at du har fått i oppgave å bygge et vanningssystem for en gård. Basert på jordtypen har man funnet ut at det ideelle jordfuktighetsnivået for plantene som dyrkes, tilsvarer en analog spenningsmåling på 400–450.

Du kan programmere enheten på samme måte som nattlampen: Når sensoren hele tiden måler over 450, slår du på et relé for å starte en pumpe. Problemet er at det tar tid før vannet kommer fra pumpen, gjennom jorden og frem til sensoren. Sensoren stanser vanningen når den registrerer et nivå på 450, men nivået vil fortsette å synke mens vannet fra pumpen trekker gjennom jorden. Resultatet er bortkastet vann og risiko for skader på røttene.

✅ Husk – for mye vann kan være like skadelig for planter som for lite vann, og det sløser med en verdifull ressurs.

Den beste løsningen er å forstå at det går en viss tid fra aktuatoren slås på til egenskapen sensoren måler, endrer seg. Det betyr at sensoren ikke bare bør vente en stund før den måler verdien på nytt, men også at aktuatoren må være slått av en stund før neste sensormåling utføres.

Hvor lenge bør reléet være på hver gang? Det er best å være på den sikre siden og bare slå på reléet en kort stund. Vent deretter på at vannet trekker gjennom jorden, og kontroller så fuktighetsnivået på nytt. Du kan tross alt alltid slå det på igjen for å tilføre mer vann, men du kan ikke fjerne vann fra jorden.

> 💁 Denne typen tidsstyring er svært spesifikk for IoT-enheten du bygger, egenskapen du måler, og sensorene og aktuatorene du bruker.

![En jordbærplante som er koblet til vann via en pumpe, der pumpen er koblet til et relé. Både reléet og en jordfuktighetssensor i planten er koblet til en Raspberry Pi](../../../../../translated_images/no/strawberry-with-pump.b410fc72ac6aabad.webp)

Jeg har for eksempel en jordbærplante med en jordfuktighetssensor og en pumpe som styres av et relé. Jeg har observert at det tar omtrent 20 sekunder før jordfuktighetsmålingen stabiliserer seg etter at jeg tilfører vann. Det betyr at jeg må slå av reléet og vente i 20 sekunder før jeg kontrollerer fuktighetsnivået. Jeg vil heller ha for lite vann enn for mye – jeg kan alltid slå på pumpen igjen, men jeg kan ikke ta vann ut av planten.

![Trinn 1: Ta en måling. Trinn 2: Tilfør vann. Trinn 3: Vent på at vannet trekker gjennom jorden. Trinn 4: Ta en ny måling](../../../../../translated_images/no/soil-moisture-delay.865f3fae206db01d.webp)

Det betyr at den beste prosessen ville være en vanningssyklus som ser omtrent slik ut:

* Slå på pumpen i 5 sekunder
* Vent i 20 sekunder
* Kontroller jordfuktigheten
* Hvis nivået fortsatt er høyere enn ønsket, gjentar du trinnene ovenfor

5 sekunder kan være for lenge for pumpen, særlig hvis fuktighetsnivået bare er litt høyere enn ønsket. Den beste måten å finne ut hvilken tidsinnstilling du bør bruke, er å prøve den og deretter justere den når du har sensordata, med en kontinuerlig tilbakemeldingssløyfe. Dette kan til og med føre til mer detaljert tidsstyring, for eksempel å slå på pumpen i 1 s for hver 100 over ønsket jordfuktighet, i stedet for å bruke en fast tidsperiode på 5 sekunder.

✅ Gjør litt research: Finnes det andre hensyn knyttet til tidsstyring? Kan planten vannes når som helst jordfuktigheten er for lav, eller finnes det bestemte tidspunkter på dagen som egner seg bedre eller dårligere for vanning?

> 💁 Værvarsler kan også tas med i betraktningen når automatiserte vanningssystemer for utendørs dyrking styres. Hvis det er meldt regn, kan vanningen utsettes til etter at regnet har gitt seg. Da kan jorden være fuktig nok til at den ikke trenger vanning. Dette er mye mer effektivt enn å sløse med vann ved å vanne rett før det regner.

## Legg til tidsstyring på serveren som styrer planten

Serverkoden kan endres slik at tidsstyring legges til i vanningssyklusen, og slik at det ventes på at jordfuktighetsnivået endrer seg. Serverlogikken for styring av relétidspunkt er:

1. Telemetrimelding mottatt
1. Kontroller jordfuktighetsnivået
1. Hvis det er greit, gjør ingenting. Hvis målingen er for høy (det vil si at jordfuktigheten er for lav) gjør du følgende:
    1. Send en kommando for å slå på reléet
    1. Vent i 5 sekunder
    1. Send en kommando for å slå av reléet
    1. Vent i 20 sekunder på at jordfuktighetsnivået stabiliserer seg

Vanningssyklusen, det vil si tiden fra telemetrimeldingen mottas til systemet er klart til å behandle jordfuktighetsnivåer igjen, tar omtrent 25 sekunder. Vi sender jordfuktighetsnivåer hvert 10. sekund, så det oppstår en overlapping der en melding mottas mens serveren venter på at jordfuktighetsnivået skal stabilisere seg. Dette kan starte enda en vanningssyklus.

Det finnes to måter å løse dette på:

* Endre IoT-enhetskoden slik at den bare sender telemetri hvert minutt. Da er vanningssyklusen ferdig før neste melding sendes.
* Avslutt abonnementet på telemetrien under vanningssyklusen

Det første alternativet er ikke alltid en god løsning for store gårder. Bonden vil kanskje registrere jordfuktighetsnivåene mens jorden vannes, slik at de kan analyseres senere. Det kan for eksempel være nyttig å følge med på vannstrømmen i ulike deler av gården for å kunne målrette vanningen bedre. Det andre alternativet er bedre – koden ignorerer bare telemetri når den ikke kan bruke den, mens telemetrien fortsatt er tilgjengelig for andre tjenester som abonnerer på den.

> 💁 IoT-data sendes ikke bare fra én enhet til én tjeneste. I stedet kan mange enheter sende data til en megler, og mange tjenester kan lytte til dataene fra megleren. Én tjeneste kan for eksempel lytte til jordfuktighetsdata og lagre dem i en database for senere analyse. En annen tjeneste kan også lytte til den samme telemetrien for å styre et vanningssystem.

### Oppgave – legg til tidsstyring på serveren som styrer planten

Oppdater serverkoden slik at reléet kjører i 5 sekunder, og vent deretter i 20 sekunder.

1. Åpne `soil-moisture-sensor-server` mappen i VS Code hvis den ikke allerede er åpen. Kontroller at det virtuelle miljøet er aktivert.

1. Åpne `app.py` filen

1. Legg til følgende kode i `app.py` filen, under de eksisterende importene:

    ```python
    import threading
    ```

    Denne setningen importerer `threading` fra Python-biblioteker. threading gjør det mulig for Python å kjøre annen kode mens programmet venter.

1. Legg til følgende kode før `handle_telemetry` funksjonen som håndterer telemetrimeldinger serverkoden mottar:

    ```python
    water_time = 5
    wait_time = 20
    ```

    Dette angir hvor lenge reléet skal være på (`water_time`)og hvor lenge det skal ventes etterpå før jordfuktigheten kontrolleres (`wait_time`).

1. Legg til følgende under denne koden:

    ```python
    def send_relay_command(client, state):
        command = { 'relay_on' : state }
        print("Sending message:", command)
        client.publish(server_command_topic, json.dumps(command))
    ```

    Denne koden definerer en funksjon kalt `send_relay_command` som sender en kommando via MQTT for å styre reléet. Telemetrien opprettes som en ordbok og konverteres deretter til en JSON-streng. Verdien som sendes til `state` avgjør om reléet skal være på eller av.

1. Etter `send_relay_code` funksjonen legger du til følgende kode:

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

    Dette definerer en funksjon for å styre reléet ut fra den nødvendige tidsstyringen. Først avslutter den abonnementet på telemetrien, slik at jordfuktighetsmeldinger ikke behandles mens vanningen pågår. Deretter sender den en kommando for å slå på reléet. Så venter den i `water_time` før den sender en kommando for å slå av reléet. Til slutt venter den på at jordfuktighetsnivået skal stabilisere seg i `wait_time` sekunder. Deretter abonnerer den på telemetrien igjen.

1. Endre `handle_telemetry` funksjonen til følgende:

    ```python
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['soil_moisture'] > 450:
            threading.Thread(target=control_relay, args=(client,)).start()
    ```

    Denne koden kontrollerer jordfuktighetsnivået. Hvis det er høyere enn 450, trenger jorden vanning, så koden kaller `control_relay` funksjonen. Denne funksjonen kjøres i en separat tråd i bakgrunnen.

1. Kontroller at IoT-enheten kjører, og kjør deretter denne koden. Endre jordfuktighetsnivåene og se hva som skjer med reléet – det skal slås på i 5 sekunder og deretter forbli av i minst 20 sekunder. Det skal bare slås på hvis jordfuktighetsnivået ikke er tilstrekkelig.

    ```output
    (.venv) ➜  soil-moisture-sensor-server ✗ python app.py
    Message received: {'soil_moisture': 457}
    Unsubscribing from telemetry
    Sending message: {'relay_on': True}
    Sending message: {'relay_on': False}
    Subscribing to telemetry
    Message received: {'soil_moisture': 302}
    ```

    En god måte å teste dette på i et simulert vanningssystem er å bruke tørr jord og deretter helle på vann manuelt mens reléet er på. Slutt å helle når reléet slås av.

> 💁 Du finner denne koden i [code-timing](../../../../../2-farm/lessons/3-automated-plant-watering/code-timing) mappen.

> 💁 Hvis du vil bruke en pumpe til å bygge et ekte vanningssystem, kan du bruke en [6 V vannpumpe](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html) med en [USB-strømforsyning med terminal](https://www.adafruit.com/product/3628). Sørg for at strømtilkoblingen til eller fra pumpen går via reléet.

---

## 🚀 Utfordring

Kan du komme på andre IoT-enheter eller elektriske apparater som har et lignende problem, der det tar litt tid før resultatet av at en aktuator brukes, når sensoren? Du har sannsynligvis et par slike hjemme eller på skolen.

* Hvilke egenskaper måler de?
* Hvor lang tid tar det før egenskapen endrer seg etter at en aktuator er brukt?
* Er det greit at egenskapen endrer seg forbi ønsket verdi?
* Hvordan kan den bringes tilbake til ønsket verdi hvis det trengs?

## Quiz etter forelesningen

[Quiz etter forelesningen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/14)

## Repetisjon og selvstudium

* Les mer om reléer, blant annet om den historiske bruken deres i telefonsentraler, på [Wikipediaside om reléer](https://wikipedia.org/wiki/Relay).

## Oppgave

[Bygg en mer effektiv vanningssyklus](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->