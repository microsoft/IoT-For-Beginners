# Automatisk plantevanding

![En sketchnoteoversigt over denne lektion](../../../../../translated_images/da/lesson-7.30b5f577d3cb8e03.webp)

> Sketchnote af [Nitya Narasimhan](https://github.com/nitya). Klik på billedet for at se en større version.

Denne lektion blev undervist som en del af [IoT for begyndere, projekt 2 – serien om digitalt landbrug](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) fra [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Automatisk plantevanding drevet af IoT](https://img.youtube.com/vi/g9FfZwv9R58/0.jpg)](https://youtu.be/g9FfZwv9R58)

## Quiz før lektionen

[Quiz før lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/13)

## Introduktion

I den sidste lektion lærte du, hvordan du overvåger jordens fugtighed. I denne lektion lærer du at bygge kernekomponenterne i et automatisk vandingssystem, der reagerer på jordens fugtighed. Du lærer også om timing – hvordan sensorer kan være et stykke tid om at reagere på ændringer, og hvordan aktuatorer kan være et stykke tid om at ændre de egenskaber, der måles af sensorer.

I denne lektion gennemgår vi:

* [Styring af enheder med højt strømforbrug fra en IoT-enhed med lavt strømforbrug](#control-high-power-devices-from-a-low-power-iot-device)
* [Styring af et relæ](#control-a-relay)
* [Styring af din plante via MQTT](#control-a-relay)
* [Timing for sensorer og aktuatorer](#sensor-and-actuator-timing)
* [Tilføj timing til din planteserver](#add-timing-to-your-plant-control-server)

## Styring af enheder med højt strømforbrug fra en IoT-enhed med lavt strømforbrug

IoT-enheder bruger lav spænding. Det er nok til sensorer og aktuatorer med lavt strømforbrug, som f.eks. LED'er, men for lidt til at styre større udstyr, såsom en vandpumpe til vanding. Selv små pumper, som du kan bruge til potteplanter, trækker for meget strøm til et IoT-udviklingssæt og vil brænde kortet af.

> 🎓 Strømstyrke, målt i ampere (A), er mængden af elektricitet, der bevæger sig gennem et kredsløb. Spænding giver skubbet, mens strømstyrken angiver, hvor meget der skubbes. Du kan læse mere om strømstyrke på siden om [elektrisk strøm på Wikipedia](https://wikipedia.org/wiki/Electric_current).

Løsningen er at tilslutte en pumpe til en ekstern strømforsyning og bruge en aktuator til at tænde pumpen, på samme måde som du tænder en lampe. Det kræver kun en ganske lille mængde energi (i form af energi i din krop) at vippe en kontakt med fingeren, og det forbinder lampen med lysnettet, som leverer 110 V/240 V.

![En lyskontakt tænder for strømmen til en lampe](../../../../../translated_images/da/light-switch.760317ad6ab8bd6d.webp)

> 🎓 [Lysnettet](https://wikipedia.org/wiki/Mains_electricity) er den elektricitet, der leveres til boliger og virksomheder via den nationale infrastruktur i mange dele af verden.

✅ IoT-enheder kan normalt levere 3,3 V eller 5 V ved mindre end 1 ampere (1 A) i strømstyrke. Sammenlign det med lysnettet, som oftest leverer 230 V (120 V i Nordamerika og 100 V i Japan), og som kan levere strøm til enheder, der trækker 30 A.

Der findes en række aktuatorer, som kan gøre dette, herunder mekaniske enheder, der kan monteres på eksisterende kontakter og efterligne en finger, der tænder dem. Den mest almindelige er et relæ.

### Relæer

Et relæ er en elektromekanisk kontakt, der omdanner et elektrisk signal til en mekanisk bevægelse, som tænder en kontakt. Kernen i et relæ er en elektromagnet.

> 🎓 [Elektromagneter](https://wikipedia.org/wiki/Electromagnet) er magneter, der dannes, når der sendes elektricitet gennem en trådspole. Når strømmen tændes, bliver spolen magnetisk. Når strømmen slukkes, mister spolen sin magnetisme.

![Når elektromagneten er tændt, skaber den et magnetfelt, der tænder kontakten til udgangskredsløbet](../../../../../translated_images/da/relay-on.4db16a0fd6b66926.webp)

I et relæ forsyner et styrekredsløb elektromagneten med strøm. Når elektromagneten er tændt, trækker den i et håndtag, der flytter en kontakt, lukker et par kontakter og fuldender et udgangskredsløb.

![Når elektromagneten er slukket, skaber den ikke et magnetfelt, og kontakten til udgangskredsløbet slukkes](../../../../../translated_images/da/relay-off.c34a178a2960fecd.webp)

Når styrekredsløbet er slukket, slukkes elektromagneten, så håndtaget frigøres, og kontakterne åbnes, hvilket afbryder udgangskredsløbet. Relæer er digitale aktuatorer – et højt signal tænder relæet, og et lavt signal slukker det.

Udgangskredsløbet kan bruges til at forsyne ekstra udstyr med strøm, f.eks. et vandingssystem. IoT-enheden kan tænde relæet og dermed fuldende udgangskredsløbet, der forsyner vandingssystemet med strøm, så planterne bliver vandet. IoT-enheden kan derefter slukke relæet, afbryde strømmen til vandingssystemet og dermed lukke for vandet.

![Et relæ tænder og aktiverer en pumpe, der sender vand til en plante](../../../../../images/strawberry-pump.gif)

I videoen ovenfor tændes et relæ. En LED på relæet lyser for at vise, at det er tændt (nogle relækort har LED'er, der viser, om relæet er tændt eller slukket), og strøm sendes til pumpen, så den tændes og pumper vand til en plante.

> 💁 Relæer kan også bruges til at skifte mellem to udgangskredsløb i stedet for blot at tænde og slukke ét. Når håndtaget bevæger sig, flytter det en kontakt fra at fuldende det ene udgangskredsløb til at fuldende et andet. De deler normalt en fælles strømtilslutning eller jordforbindelse.

✅ Undersøg det nærmere: Der findes flere typer relæer, som blandt andet adskiller sig ved, om styrekredsløbet tænder eller slukker relæet, når det tilføres strøm, og ved antallet af udgangskredsløb. Find ud af mere om disse forskellige typer.

Når håndtaget bevæger sig, kan du som regel høre det få kontakt med elektromagneten med et tydeligt klik.

> 💁 Et relæ kan tilsluttes, så forbindelsen faktisk afbryder strømmen til relæet og slukker det. Så sendes der strøm til relæet igen, så det tændes, og sådan fortsætter det. Det betyder, at relæet klikker utrolig hurtigt og laver en summende lyd. Sådan fungerede nogle af de første summere, der blev brugt i elektriske dørklokker.

### Strøm til relæer

Elektromagneten kræver ikke meget strøm for at blive aktiveret og trække i håndtaget. Den kan styres med en udgang på 3,3 V eller 5 V fra et IoT-udviklingssæt. Udgangskredsløbet kan håndtere meget mere strøm, afhængigt af relæet, herunder netspænding eller endnu højere effektniveauer til industriel brug. På den måde kan et IoT-udviklingssæt styre et vandingssystem, fra en lille pumpe til en enkelt plante til et enormt industrielt system til en hel kommerciel gård.

![Et Grove-relæ med styrekredsløbet, udgangskredsløbet og relæet markeret](../../../../../translated_images/da/grove-relay-labelled.293e068f5c3c2a19.webp)

Billedet ovenfor viser et Grove-relæ. Styrekredsløbet tilsluttes en IoT-enhed og tænder eller slukker relæet med 3,3 V eller 5 V. Udgangskredsløbet har to terminaler, hvoraf den ene kan bruges til strøm og den anden til jord. Udgangskredsløbet kan håndtere op til 250 V ved 10 A, hvilket er nok til en række enheder, der får strøm fra lysnettet. Du kan få relæer, der kan håndtere endnu højere effektniveauer.

![En pumpe tilsluttet via et relæ](../../../../../translated_images/da/pump-wired-to-relay.66c5cfc0d8918990.webp)

På billedet ovenfor får en pumpe strøm via et relæ. En rød ledning forbinder +5V-terminalen på en USB-strømforsyning med den ene terminal på relæets udgangskredsløb, og en anden rød ledning forbinder den anden terminal på udgangskredsløbet med pumpen. En sort ledning forbinder pumpen med jord på USB-strømforsyningen. Når relæet tændes, fuldendes kredsløbet, og der sendes 5 V til pumpen, så den starter.

## Styring af et relæ

Du kan styre et relæ fra dit IoT-udviklingssæt.

### Opgave – styr et relæ

Følg den relevante vejledning for at styre et relæ med din IoT-enhed:

* [Arduino – Wio Terminal](wio-terminal-relay.md)
* [Enkeltkortcomputer – Raspberry Pi](pi-relay.md)
* [Enkeltkortcomputer – virtuel enhed](virtual-device-relay.md)

## Styring af din plante via MQTT

Indtil videre er dit relæ blevet styret direkte af IoT-enheden på baggrund af en enkelt måling af jordens fugtighed. I et kommercielt vandingssystem vil styringslogikken være centraliseret, så den kan træffe beslutninger om vanding ud fra data fra flere sensorer, og så konfigurationen kan ændres ét sted. Du kan simulere dette ved at styre relæet via MQTT.

### Opgave – styr relæet via MQTT

1. Tilføj de relevante MQTT-biblioteker/pip-pakker og kode til dit `soil-moisture-sensor` projekt for at oprette forbindelse til MQTT. Angiv klient-ID'et som `soilmoisturesensor_client` med dit ID som præfiks.

    > ⚠️ Du kan finde [vejledningen til at oprette forbindelse til MQTT i projekt 1, lektion 4, hvis du har brug for den](../../../1-getting-started/lessons/4-connect-internet/README.md#connect-your-iot-device-to-mqtt).

1. Tilføj den relevante enhedskode til at sende telemetri med indstillingerne for jordens fugtighed. Angiv egenskaben for telemetribeskeden som `soil_moisture`.

    > ⚠️ Du kan finde [vejledningen til at sende telemetri til MQTT i projekt 1, lektion 4, hvis du har brug for den](../../../1-getting-started/lessons/4-connect-internet/README.md#send-telemetry-from-your-iot-device).

1. Opret serverkode lokalt, der abonnerer på telemetri og sender en kommando til at styre relæet, i en mappe kaldet `soil-moisture-sensor-server`. Angiv egenskaben i kommandobeskeden som `relay_on`, og angiv klient-ID'et som `soilmoisturesensor_server` med dit ID som præfiks. Behold samme struktur som i serverkoden, du skrev til projekt 1, lektion 4, da du skal bygge videre på denne kode senere i lektionen.

    > ⚠️ Du kan finde [vejledningen til at sende telemetri til MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#write-the-server-code) og [sende kommandoer via MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#send-commands-to-the-mqtt-broker) i projekt 1, lektion 4, hvis du har brug for dem.

1. Tilføj den relevante enhedskode til at styre relæet ud fra modtagne kommandoer ved hjælp af `relay_on` egenskaben fra beskeden. Send true, hvis `relay_on` er `soil_moisture` større end 450; ellers send false, ligesom i den logik, du tidligere tilføjede til IoT-enheden.

    > ⚠️ Du kan finde [vejledningen til at reagere på kommandoer fra MQTT i projekt 1, lektion 4, hvis du har brug for den](../../../1-getting-started/lessons/4-connect-internet/README.md#handle-commands-on-the-iot-device).

> 💁 Du kan finde denne kode i mappen [code-mqtt](../../../../../2-farm/lessons/3-automated-plant-watering/code-mqtt) .

Sørg for, at koden kører på din enhed og lokale server, og afprøv den ved at ændre jordens fugtighedsniveau. Du kan enten ændre de værdier, den virtuelle sensor sender, eller ændre jordens fugtighed ved at tilføre vand eller tage sensoren op af jorden.

## Timing for sensorer og aktuatorer

Tilbage i lektion 3 byggede du en natlampe – en LED, der tænder, så snart en lyssensor registrerer et lavt lysniveau. Lyssensoren registrerede øjeblikkeligt en ændring i lysniveauet, og enheden kunne reagere hurtigt, kun begrænset af længden på forsinkelsen i `loop` funktionen eller `while True:` løkken. Som IoT-udvikler kan du ikke altid regne med så hurtig en feedbacksløjfe.

### Timing for jordfugtighed

Hvis du gennemførte den sidste lektion om jordfugtighed med en fysisk sensor, har du sikkert bemærket, at der gik nogle sekunder, før målingen af jordfugtigheden faldt, efter at du havde vandet planten. Det skyldes ikke, at sensoren er langsom, men at det tager tid for vandet at trænge gennem jorden.

> 💁 Hvis du vandede for tæt på sensoren, har du måske set målingen falde hurtigt og derefter stige igen. Det skyldes, at vandet nær sensoren spreder sig gennem resten af jorden og reducerer jordfugtigheden ved sensoren.

![En måling af jordfugtigheden på 658 ændres ikke under vanding. Den falder først til 320, efter at vandet er trængt gennem jorden](../../../../../translated_images/da/soil-moisture-travel.a0e31af222cf1438.webp)

I diagrammet ovenfor viser en måling af jordfugtigheden 658. Planten vandes, men målingen ændres ikke med det samme, fordi vandet endnu ikke er nået frem til sensoren. Vandingen kan endda være færdig, før vandet når sensoren, og værdien falder for at afspejle det nye fugtighedsniveau.

Hvis du skrev kode til at styre et vandingssystem via et relæ på grundlag af jordens fugtighed, skulle du tage højde for denne forsinkelse og indbygge en smartere timing i din IoT-enhed.

✅ Tænk et øjeblik over, hvordan du kunne gøre dette.

### Styring af timing for sensorer og aktuatorer

Forestil dig, at du har fået til opgave at bygge et vandingssystem til en gård. Ud fra jordtypen har man fundet frem til, at det ideelle fugtighedsniveau for planterne svarer til en analog spændingsmåling på 400-450.

Du kunne programmere enheden på samme måde som natlampen – hver gang sensoren måler over 450, tændes et relæ, som starter en pumpe. Problemet er, at det tager tid for vandet at bevæge sig fra pumpen gennem jorden til sensoren. Sensoren stopper vandingen, når den registrerer et niveau på 450, men fugtighedsniveauet vil fortsat falde, mens det udpumpede vand bliver ved med at trænge gennem jorden. Resultatet er spild af vand og risiko for skader på rødderne.

✅ Husk – for meget vand kan være lige så skadeligt for planter som for lidt, og det spilder en værdifuld ressource.

Den bedre løsning er at forstå, at der går noget tid, fra aktuatoren tændes, til den egenskab, som sensoren aflæser, ændrer sig. Det betyder, at sensoren ikke kun skal vente lidt, før den måler værdien igen, men også at aktuatoren skal være slukket et stykke tid, før den næste sensormåling foretages.

Hvor længe skal relæet være tændt ad gangen? Det er bedst at være på den sikre side og kun tænde relæet i kort tid, derefter vente på, at vandet trænger ned, og så kontrollere fugtniveauet igen. Når alt kommer til alt, kan du altid tænde det igen for at tilføre mere vand, men du kan ikke fjerne vand fra jorden.

> 💁 Denne type tidsstyring afhænger meget af den IoT-enhed, du bygger, den egenskab, du måler, samt de sensorer og aktuatorer, der bruges.

![En jordbærplante forbundet til vand via en pumpe, hvor pumpen er tilsluttet et relæ. Relæet og en jordfugtighedssensor i planten er begge tilsluttet en Raspberry Pi](../../../../../translated_images/da/strawberry-with-pump.b410fc72ac6aabad.webp)

Jeg har for eksempel en jordbærplante med en jordfugtighedssensor og en pumpe, der styres af et relæ. Jeg har observeret, at det tager omkring 20 sekunder, før aflæsningen af jordfugtigheden stabiliserer sig, når jeg tilfører vand. Det betyder, at jeg skal slukke relæet og vente 20 sekunder, før jeg kontrollerer fugtniveauet. Jeg vil hellere tilføre for lidt vand end for meget – jeg kan altid tænde pumpen igen, men jeg kan ikke fjerne vand fra planten.

![Trin 1: Foretag en måling. Trin 2: Tilfør vand. Trin 3: Vent på, at vandet trænger ned i jorden. Trin 4: Foretag en ny måling](../../../../../translated_images/da/soil-moisture-delay.865f3fae206db01d.webp)

Det betyder, at den bedste fremgangsmåde ville være en vandingscyklus, der ser nogenlunde sådan ud:

* Tænd pumpen i 5 sekunder
* Vent 20 sekunder
* Kontrollér jordfugtigheden
* Gentag ovenstående trin, hvis niveauet stadig er højere end det ønskede

5 sekunder kan være for længe for pumpen, især hvis fugtniveauet kun er lidt højere end det ønskede niveau. Den bedste måde at finde ud af, hvilken tidsindstilling der skal bruges, er at prøve sig frem og derefter justere, når du har sensordata, med en løbende feedbacksløjfe. Det kan endda føre til mere finmasket tidsstyring, f.eks. ved at tænde pumpen i 1 sekund for hver 100 over den ønskede jordfugtighed i stedet for i et fast tidsrum på 5 sekunder.

✅ Undersøg det: Er der andre tidsmæssige hensyn? Kan planten vandes, når som helst jordfugtigheden er for lav, eller er der bestemte tidspunkter på dagen, der er gode eller dårlige til at vande planter?

> 💁 Vejrudsigter kan også tages i betragtning, når automatiske vandingssystemer til udendørs dyrkning styres. Hvis der forventes regn, kan vandingen sættes på pause, indtil regnen er ovre. På det tidspunkt kan jorden være fugtig nok til, at den ikke behøver vanding. Det er langt mere effektivt end at spilde vand ved at vande lige før regnen.

## Tilføj tidsstyring til din plantekontrolserver

Serverkoden kan ændres, så der tilføjes styring af vandingscyklussens tidsforløb og ventetid, mens jordfugtigheden ændrer sig. Serverlogikken til styring af relæets tidsforløb er:

1. Telemetribesked modtaget
1. Kontrollér jordfugtigheden
1. Hvis den er i orden, skal du ikke gøre noget. Hvis aflæsningen er for høj (det vil sige, at jordfugtigheden er for lav) skal du:
    1. Sende en kommando om at tænde relæet
    1. Vente i 5 sekunder
    1. Sende en kommando om at slukke relæet
    1. Vente 20 sekunder på, at jordfugtigheden stabiliserer sig

Vandingscyklussen – processen fra modtagelsen af telemetribeskeden, til serveren igen er klar til at behandle jordfugtighedsniveauer – tager omkring 25 sekunder. Vi sender jordfugtighedsniveauer hvert 10. sekund, så der opstår et overlap, hvor en besked modtages, mens serveren venter på, at jordfugtigheden stabiliserer sig. Det kan starte endnu en vandingscyklus.

Der er to muligheder for at håndtere dette:

* Ændr IoT-enhedens kode, så den kun sender telemetri hvert minut. På den måde er vandingscyklussen afsluttet, før den næste besked sendes
* Afmeld dig telemetrien under vandingscyklussen

Den første mulighed er ikke altid en god løsning på store gårde. Landmanden vil måske gerne registrere jordfugtighedsniveauerne, mens jorden vandes, så de kan analyseres senere, for eksempel for at få kendskab til vandets strømning forskellige steder på gården og dermed kunne målrette vandingen bedre. Den anden mulighed er bedre – koden ignorerer blot telemetri, når den ikke kan bruge den, men telemetrien er stadig tilgængelig for andre tjenester, der måske abonnerer på den.

> 💁 IoT-data sendes ikke kun fra én enhed til én tjeneste. I stedet kan mange enheder sende data til en broker, og mange tjenester kan lytte til dataene fra brokeren. En tjeneste kan for eksempel lytte til jordfugtighedsdata og gemme dem i en database til senere analyse. En anden tjeneste kan også lytte til de samme telemetridata for at styre et vandingssystem.

### Opgave – tilføj tidsstyring til din plantekontrolserver

Opdatér serverkoden, så relæet kører i 5 sekunder og derefter venter i 20 sekunder.

1. Åbn `soil-moisture-sensor-server` mappen i VS Code, hvis den ikke allerede er åben. Sørg for, at det virtuelle miljø er aktiveret.

1. Åbn `app.py` filen

1. Tilføj følgende kode til `app.py` filen under de eksisterende imports:

    ```python
    import threading
    ```

    Denne sætning importerer `threading` fra Python-bibliotekerne. threading gør det muligt for Python at udføre anden kode, mens det venter.

1. Tilføj følgende kode før `handle_telemetry` funktionen, der håndterer telemetribeskeder modtaget af serverkoden:

    ```python
    water_time = 5
    wait_time = 20
    ```

    Dette angiver, hvor længe relæet skal være tændt (`water_time`), og hvor længe der derefter skal ventes, før jordfugtigheden kontrolleres (`wait_time`).

1. Tilføj følgende under denne kode:

    ```python
    def send_relay_command(client, state):
        command = { 'relay_on' : state }
        print("Sending message:", command)
        client.publish(server_command_topic, json.dumps(command))
    ```

    Denne kode definerer en funktion kaldet `send_relay_command` der sender en kommando via MQTT for at styre relæet. Telemetrien oprettes som en ordbog og konverteres derefter til en JSON-streng. Værdien, der overføres til `state` bestemmer, om relæet skal være tændt eller slukket.

1. Tilføj følgende kode efter funktionen `send_relay_code` :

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

    Dette definerer en funktion, der styrer relæet ud fra den ønskede tidsstyring. Først afmelder den telemetrien, så jordfugtighedsbeskeder ikke behandles, mens vandingen foregår. Derefter sender den en kommando om at tænde relæet. Så venter den i `water_time` før den sender en kommando om at slukke relæet. Til sidst venter den på, at jordfugtigheden stabiliserer sig, i `wait_time` sekunder. Derefter abonnerer den på telemetrien igen.

1. Ændr funktionen `handle_telemetry` til følgende:

    ```python
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['soil_moisture'] > 450:
            threading.Thread(target=control_relay, args=(client,)).start()
    ```

    Denne kode kontrollerer jordfugtigheden. Hvis den er højere end 450, skal jorden vandes, så koden kalder funktionen `control_relay` . Denne funktion køres i en separat tråd i baggrunden.

1. Sørg for, at din IoT-enhed kører, og kør derefter denne kode. Ændr jordfugtigheden, og se, hvad der sker med relæet – det bør tænde i 5 sekunder og derefter forblive slukket i mindst 20 sekunder. Det bør kun tænde igen, hvis jordfugtigheden ikke er tilstrækkelig.

    ```output
    (.venv) ➜  soil-moisture-sensor-server ✗ python app.py
    Message received: {'soil_moisture': 457}
    Unsubscribing from telemetry
    Sending message: {'relay_on': True}
    Sending message: {'relay_on': False}
    Subscribing to telemetry
    Message received: {'soil_moisture': 302}
    ```

    En god måde at afprøve dette på i et simuleret vandingssystem er at bruge tør jord og derefter hælde vand på manuelt, mens relæet er tændt. Stop med at hælde, når relæet slukker.

> 💁 Du kan finde denne kode i mappen [code-timing](../../../../../2-farm/lessons/3-automated-plant-watering/code-timing) .

> 💁 Hvis du vil bruge en pumpe til at bygge et rigtigt vandingssystem, kan du bruge en [6 V-vandpumpe](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html) med en [USB-strømforsyning med terminal](https://www.adafruit.com/product/3628). Sørg for, at strømmen til eller fra pumpen går via relæet.

---

## 🚀 Udfordring

Kan du komme i tanke om andre IoT-enheder eller elektriske apparater, der har et lignende problem, hvor det tager et stykke tid, før aktuatorens virkning kan registreres af sensoren? Du har sikkert et par stykker derhjemme eller på skolen.

* Hvilke egenskaber måler de?
* Hvor lang tid tager det, før egenskaben ændrer sig, efter at en aktuator er blevet brugt?
* Er det i orden, at egenskaben ændrer sig ud over den ønskede værdi?
* Hvordan kan den om nødvendigt bringes tilbage til den ønskede værdi?

## Quiz efter lektionen

[Quiz efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/14)

## Gennemgang og selvstudium

* Læs mere om relæer, herunder deres historiske brug i telefoncentraler, på [Wikipedias side om relæer](https://wikipedia.org/wiki/Relay).

## Opgave

[Byg en mere effektiv vandingscyklus](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->