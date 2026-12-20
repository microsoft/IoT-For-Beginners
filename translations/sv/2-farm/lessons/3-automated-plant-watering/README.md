# Automatisk bevattning av växter

![En översikt av lektionen i form av skissanteckningar](../../../../../translated_images/sv/lesson-7.30b5f577d3cb8e03.webp)

> Skissanteckningar av [Nitya Narasimhan](https://github.com/nitya). Klicka på bilden för en större version.

Den här lektionen hölls som en del av serien [IoT for Beginners Project 2 – Digital Agriculture](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) från [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Automatisk bevattning av växter med IoT](https://img.youtube.com/vi/g9FfZwv9R58/0.jpg)](https://youtu.be/g9FfZwv9R58)

## Förberedande quiz

[Förberedande quiz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/13)

## Introduktion

I förra lektionen lärde du dig att övervaka markfuktigheten. I den här lektionen får du lära dig att bygga de grundläggande komponenterna i ett automatiskt bevattningssystem som reagerar på markfuktigheten. Du får också lära dig om tidsförlopp – hur sensorer kan behöva tid för att reagera på förändringar och hur ställdon kan behöva tid för att ändra de egenskaper som sensorerna mäter.

I den här lektionen går vi igenom:

* [Styra enheter med hög effekt från en IoT-enhet med låg effekt](#control-high-power-devices-from-a-low-power-iot-device)
* [Styra ett relä](#control-a-relay)
* [Styra din växt via MQTT](#control-a-relay)
* [Tidsförlopp för sensorer och ställdon](#sensor-and-actuator-timing)
* [Lägga till tidsförlopp i servern för växtstyrning](#add-timing-to-your-plant-control-server)

## Styra enheter med hög effekt från en IoT-enhet med låg effekt

IoT-enheter använder låg spänning. Det räcker för sensorer och ställdon med låg effekt, som LED-lampor, men är för lite för att styra större utrustning, till exempel en vattenpump för bevattning. Även små pumpar som du kan använda till krukväxter drar för mycket ström för ett IoT-utvecklingskort och skulle bränna sönder kortet.

> 🎓 Ström, som mäts i ampere (A), är mängden elektricitet som rör sig genom en krets. Spänningen ger knuffen, medan strömmen anger hur mycket som knuffas fram. Du kan läsa mer om ström på sidan om [elektrisk ström på Wikipedia](https://wikipedia.org/wiki/Electric_current).

Lösningen är att ansluta pumpen till en extern strömkälla och använda ett ställdon för att slå på pumpen, på samma sätt som du skulle tända en lampa. Det krävs väldigt lite energi (i form av energi i kroppen) för att du ska kunna trycka på en strömbrytare med fingret, och då ansluts lampan till elnätet med en spänning på 110 V/240 V.

![En strömbrytare slår på strömmen till en lampa](../../../../../translated_images/sv/light-switch.760317ad6ab8bd6d.webp)

> 🎓 [Elnät](https://wikipedia.org/wiki/Mains_electricity) syftar på den el som levereras till hem och företag via nationell infrastruktur i många delar av världen.

✅ IoT-enheter kan vanligtvis leverera 3,3 V eller 5 V vid mindre än 1 A (1 A) ström. Jämför detta med elnätet, där spänningen oftast är 230 V (120 V i Nordamerika och 100 V i Japan), och som kan leverera ström till enheter som drar 30 A.

Det finns flera ställdon som kan användas för detta, bland annat mekaniska enheter som kan fästas på befintliga strömbrytare och som efterliknar ett finger som slår på dem. Det vanligaste är ett relä.

### Reläer

Ett relä är en elektromekanisk strömbrytare som omvandlar en elektrisk signal till en mekanisk rörelse som slår på en strömbrytare. Kärnan i ett relä är en elektromagnet.

> 🎓 [Elektromagneter](https://wikipedia.org/wiki/Electromagnet) är magneter som skapas när elektricitet leds genom en trådspole. När strömmen slås på blir spolen magnetisk. När strömmen stängs av förlorar spolen sin magnetism.

![När elektromagneten är på skapar den ett magnetfält som slår på strömbrytaren i utgångskretsen](../../../../../translated_images/sv/relay-on.4db16a0fd6b66926.webp)

I ett relä driver en styrkrets elektromagneten. När elektromagneten är på drar den i en hävarm som flyttar en strömbrytare, sluter ett par kontakter och slutför en utgångskrets.

![När elektromagneten är av skapar den inget magnetfält, vilket slår av strömbrytaren i utgångskretsen](../../../../../translated_images/sv/relay-off.c34a178a2960fecd.webp)

När styrkretsen är av stängs elektromagneten av, hävarmen släpps och kontakterna öppnas, vilket stänger av utgångskretsen. Reläer är digitala ställdon – en hög signal till reläet slår på det, och en låg signal slår av det.

Utgångskretsen kan användas för att driva ytterligare utrustning, till exempel ett bevattningssystem. IoT-enheten kan slå på reläet och därmed sluta utgångskretsen som driver bevattningssystemet, så att växterna vattnas. IoT-enheten kan sedan stänga av reläet och bryta strömmen till bevattningssystemet, så att vattnet stängs av.

![Ett relä slår på en pump som skickar vatten till en växt](../../../../../images/strawberry-pump.gif)

I videon ovan slås ett relä på. En LED-lampa på reläet tänds för att visa att det är på (vissa relämoduler har LED-lampor som visar om reläet är på eller av), och ström skickas till pumpen, som slås på och pumpar vatten till en växt.

> 💁 Reläer kan också användas för att växla mellan två utgångskretsar i stället för att slå på och av en enda. När hävarmen rör sig flyttar den en strömbrytare från att sluta en utgångskrets till att sluta en annan utgångskrets. De delar vanligtvis en gemensam strömanslutning eller jordanslutning.

✅ Läs på: Det finns flera typer av reläer, som skiljer sig åt bland annat genom om styrkretsen slår på eller av reläet när ström tillförs, och genom om de har flera utgångskretsar. Ta reda på mer om de olika typerna.

När hävarmen rör sig kan du vanligtvis höra den komma i kontakt med elektromagneten med ett tydligt klickljud.

> 💁 Ett relä kan kopplas så att anslutningen faktiskt bryter strömmen till reläet och stänger av det. Då skickas ström till reläet igen så att det slås på, och så vidare. Det innebär att reläet klickar otroligt snabbt och ger ifrån sig ett surrande ljud. Så fungerade vissa av de första summerna i elektriska dörrklockor.

### Reläets effekt

Elektromagneten behöver inte mycket ström för att aktiveras och dra i hävarmen. Den kan styras med utgången på 3,3 V eller 5 V från ett IoT-utvecklingskort. Utgångskretsen kan hantera betydligt högre effekt, beroende på reläet, inklusive nätspänning eller ännu högre effektnivåer för industriell användning. På så sätt kan ett IoT-utvecklingskort styra ett bevattningssystem, från en liten pump för en enda växt till ett enormt industriellt system för en hel kommersiell gård.

![Ett Grove-relä med styrkretsen, utgångskretsen och reläet markerade](../../../../../translated_images/sv/grove-relay-labelled.293e068f5c3c2a19.webp)

Bilden ovan visar ett Grove-relä. Styrkretsen ansluts till en IoT-enhet och slår på eller av reläet med 3,3 V eller 5 V. Utgångskretsen har två anslutningar, som båda kan användas för ström eller jord. Utgångskretsen klarar upp till 250 V vid 10 A, vilket räcker för en rad nätanslutna enheter. Det finns reläer som klarar ännu högre effektnivåer.

![En pump ansluten via ett relä](../../../../../translated_images/sv/pump-wired-to-relay.66c5cfc0d8918990.webp)

På bilden ovan får en pump ström via ett relä. En röd kabel ansluter USB-strömförsörjningens +5 V-anslutning till en av reläets utgångskretsanslutningar, och en annan röd kabel ansluter utgångskretsens andra anslutning till pumpen. En svart kabel ansluter pumpen till jord på USB-strömförsörjningen. När reläet slås på sluts kretsen och 5 V skickas till pumpen, som då startar.

## Styra ett relä

Du kan styra ett relä från ditt IoT-utvecklingskort.

### Uppgift – styra ett relä

Följ den relevanta guiden för att styra ett relä med din IoT-enhet:

* [Arduino – Wio Terminal](wio-terminal-relay.md)
* [Enkortsdator – Raspberry Pi](pi-relay.md)
* [Enkortsdator – virtuell enhet](virtual-device-relay.md)

## Styra din växt via MQTT

Hittills har reläet styrts direkt av IoT-enheten utifrån en enda avläsning av markfuktigheten. I ett kommersiellt bevattningssystem centraliseras styrlogiken, så att beslut om bevattning kan fattas med hjälp av data från flera sensorer och all konfiguration kan ändras på ett och samma ställe. Du kan simulera detta genom att styra reläet via MQTT.

### Uppgift – styra reläet via MQTT

1. Lägg till relevanta MQTT-bibliotek/pip-paket och kod i ditt `soil-moisture-sensor` projekt för att ansluta till MQTT. Ange klient-ID:t som `soilmoisturesensor_client` med ditt ID som prefix.

    > ⚠️ Du kan hänvisa till [anvisningarna för att ansluta till MQTT i projekt 1, lektion 4 om du behöver hjälp](../../../1-getting-started/lessons/4-connect-internet/README.md#connect-your-iot-device-to-mqtt).

1. Lägg till relevant enhetskod för att skicka telemetri med inställningarna för markfuktighet. Ge egenskapen i telemetrimeddelandet namnet `soil_moisture`.

    > ⚠️ Du kan hänvisa till [anvisningarna för att skicka telemetri till MQTT i projekt 1, lektion 4 om du behöver hjälp](../../../1-getting-started/lessons/4-connect-internet/README.md#send-telemetry-from-your-iot-device).

1. Skapa lokal serverkod som prenumererar på telemetri och skickar ett kommando för att styra reläet i en mapp som heter `soil-moisture-sensor-server`. Ge egenskapen i kommandot meddelandet namnet `relay_on`, och ange klient-ID:t som `soilmoisturesensor_server` med ditt ID som prefix. Behåll samma struktur som i serverkoden du skrev för projekt 1, lektion 4, eftersom du kommer att bygga vidare på den här koden senare i lektionen.

    > ⚠️ Du kan hänvisa till [anvisningarna för att skicka telemetri till MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#write-the-server-code) och [skicka kommandon via MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#send-commands-to-the-mqtt-broker) i projekt 1, lektion 4 om du behöver hjälp.

1. Lägg till relevant enhetskod för att styra reläet utifrån mottagna kommandon, med hjälp av `relay_on` egenskapen från meddelandet. Skicka true för `relay_on` om `soil_moisture` är större än 450, annars skickar du false, på samma sätt som i logiken du lade till för IoT-enheten tidigare.

    > ⚠️ Du kan hänvisa till [anvisningarna för att reagera på kommandon från MQTT i projekt 1, lektion 4 om du behöver hjälp](../../../1-getting-started/lessons/4-connect-internet/README.md#handle-commands-on-the-iot-device).

> 💁 Du hittar den här koden i mappen [code-mqtt](../../../../../2-farm/lessons/3-automated-plant-watering/code-mqtt) .

Se till att koden körs på enheten och den lokala servern, och testa den genom att ändra markfuktigheten. Du kan antingen ändra värdena som den virtuella sensorn skickar eller ändra markfuktigheten genom att tillsätta vatten eller ta upp sensorn ur jorden.

## Tidsförlopp för sensorer och ställdon

I lektion 3 byggde du en nattlampa – en LED-lampa som tänds så snart en ljussensor upptäcker svagt ljus. Ljussensorn upptäckte omedelbart förändringar i ljusnivån, och enheten kunde reagera snabbt. Det enda som begränsade den var fördröjningens längd i `loop` funktionen eller `while True:` loopen. Som IoT-utvecklare kan du inte alltid räkna med en så snabb återkopplingsslinga.

### Tidsförlopp för markfuktighet

Om du använde en fysisk sensor i förra lektionen om markfuktighet märkte du säkert att det tog några sekunder innan avläsningen av markfuktigheten sjönk efter att du vattnat växten. Det beror inte på att sensorn är långsam, utan på att det tar tid för vattnet att tränga genom jorden.

> 💁 Om du vattnade för nära sensorn kanske du såg att värdet sjönk snabbt och sedan steg igen. Det beror på att vattnet nära sensorn sprider sig genom resten av jorden, vilket minskar markfuktigheten vid sensorn.

![En mätning av markfuktigheten på 658 förändras inte under vattningen. Den sjunker till 320 först efteråt, när vattnet har trängt genom jorden](../../../../../translated_images/sv/soil-moisture-travel.a0e31af222cf1438.webp)

I diagrammet ovan visar avläsningen av markfuktigheten 658. Växten vattnas, men avläsningen ändras inte omedelbart eftersom vattnet ännu inte har nått sensorn. Vattningen kan till och med vara avslutad innan vattnet når sensorn och värdet sjunker för att visa den nya fuktnivån.

Om du skrev kod för att styra ett bevattningssystem via ett relä utifrån markfuktigheten skulle du behöva ta hänsyn till den här fördröjningen och lägga in smartare tidsstyrning i IoT-enheten.

✅ Ta en stund och fundera på hur du skulle kunna göra detta.

### Styra tidsförlopp för sensorer och ställdon

Föreställ dig att du har fått i uppdrag att bygga ett bevattningssystem för en gård. Baserat på jordtypen har man fastställt att den idealiska markfuktigheten för växterna motsvarar en analog spänningsavläsning på 400–450.

Du skulle kunna programmera enheten på samma sätt som nattlampan: varje gång sensorn läser av ett värde över 450 slår den på ett relä som startar en pump. Problemet är att det tar tid för vattnet att ta sig från pumpen genom jorden till sensorn. Sensorn slutar släppa fram vatten när den upptäcker värdet 450, men fuktnivån fortsätter att sjunka medan det pumpade vattnet sugs upp av jorden. Resultatet blir slöseri med vatten och risk för rotskador.

✅ Kom ihåg – för mycket vatten kan vara lika skadligt för växter som för lite vatten, och det slösar på en värdefull resurs.

Den bättre lösningen är att förstå att det uppstår en fördröjning mellan att ställdonet slås på och att den egenskap som sensorn läser av förändras. Det innebär att sensorn inte bara bör vänta en stund innan den mäter värdet igen, utan även att ställdonet behöver vara avstängt en stund innan nästa sensormätning görs.

Hur länge ska reläet vara på varje gång? Det är bättre att vara försiktig och bara slå på reläet en kort stund, sedan vänta på att vattnet ska tränga igenom jorden och därefter kontrollera fuktnivåerna igen. Du kan trots allt alltid slå på det igen för att tillföra mer vatten, men du kan inte ta bort vatten från jorden.

> 💁 Den här typen av tidsstyrning är väldigt specifik för den IoT-enhet du bygger, den egenskap du mäter och de sensorer och ställdon som används.

![En jordgubbsplanta som är ansluten till vatten via en pump, där pumpen är ansluten till ett relä. Både reläet och en jordfuktighetssensor i plantan är anslutna till en Raspberry Pi](../../../../../translated_images/sv/strawberry-with-pump.b410fc72ac6aabad.webp)

Jag har till exempel en jordgubbsplanta med en jordfuktighetssensor och en pump som styrs av ett relä. Jag har observerat att det tar ungefär 20 sekunder för jordfuktighetsavläsningen att stabiliseras efter att jag tillför vatten. Det innebär att jag måste stänga av reläet och vänta 20 sekunder innan jag kontrollerar fuktnivåerna. Jag har hellre för lite vatten än för mycket – jag kan alltid slå på pumpen igen, men jag kan inte ta bort vatten från plantan.

![Steg 1, gör en mätning. Steg 2, tillför vatten. Steg 3, vänta på att vattnet tränger igenom jorden. Steg 4, gör en ny mätning](../../../../../translated_images/sv/soil-moisture-delay.865f3fae206db01d.webp)

Det innebär att den bästa processen vore en bevattningscykel ungefär som den här:

* Slå på pumpen i 5 sekunder
* Vänta 20 sekunder
* Kontrollera jordfuktigheten
* Upprepa stegen ovan om nivån fortfarande är högre än den nivå jag behöver

5 sekunder kan vara för länge för pumpen, särskilt om fuktnivåerna bara är något högre än den önskade nivån. Det bästa sättet att ta reda på vilken tidsinställning du ska använda är att prova och sedan justera den när du har sensordata, med en kontinuerlig återkopplingsslinga. Det kan till och med leda till mer detaljerad tidsstyrning, till exempel att slå på pumpen i 1 sekund för varje 100 över den önskade jordfuktnivån i stället för en fast tid på 5 sekunder.

✅ Ta reda på mer: Finns det andra tidsaspekter att ta hänsyn till? Kan plantan vattnas när som helst när jordfuktigheten är för låg, eller finns det särskilda tider på dagen som är bättre eller sämre för att vattna plantor?

> 💁 Väderprognoser kan också tas med i beräkningen när automatiska bevattningssystem för odling utomhus styrs. Om det väntas regn kan bevattningen pausas tills regnet har upphört. Då kan jorden vara tillräckligt fuktig för att inte behöva vattnas, vilket är mycket effektivare än att slösa vatten genom att vattna precis före regnet.

## Lägg till tidsstyrning i din server för växtstyrning

Serverkoden kan ändras så att bevattningscykelns tidsstyrning hanteras och så att den väntar på att jordfuktighetsnivåerna ska förändras. Serverlogiken för att styra reläets tidsinställning är:

1. Telemetrimeddelande tas emot
1. Kontrollera jordfuktighetsnivån
1. Gör ingenting om den är okej. Om avläsningen är för hög (det vill säga om jordfuktigheten är för låg) gör du följande:
    1. Skicka ett kommando för att slå på reläet
    1. Vänta i 5 sekunder
    1. Skicka ett kommando för att stänga av reläet
    1. Vänta i 20 sekunder på att jordfuktighetsnivåerna ska stabiliseras

Bevattningscykeln – processen från att telemetrimeddelandet tas emot tills systemet är redo att behandla jordfuktighetsnivåerna igen – tar ungefär 25 sekunder. Vi skickar jordfuktighetsnivåer var tionde sekund, så det uppstår en överlappning där ett meddelande tas emot medan servern väntar på att jordfuktighetsnivåerna ska stabiliseras. Det kan starta ytterligare en bevattningscykel.

Det finns två sätt att lösa detta:

* Ändra IoT-enhetens kod så att den bara skickar telemetri varje minut. Då hinner bevattningscykeln slutföras innan nästa meddelande skickas.
* Avsluta prenumerationen på telemetrin under bevattningscykeln

Det första alternativet är inte alltid en bra lösning för stora gårdar. En lantbrukare kanske vill samla in jordfuktighetsnivåerna medan jorden vattnas för att analysera dem senare, till exempel för att hålla koll på vattenflödet i olika delar av gården och kunna rikta bevattningen bättre. Det andra alternativet är bättre – koden ignorerar helt enkelt telemetri när den inte kan använda den, men telemetrin finns fortfarande tillgänglig för andra tjänster som kan prenumerera på den.

> 💁 IoT-data skickas inte bara från en enhet till en enda tjänst. I stället kan många enheter skicka data till en meddelandeförmedlare, och många tjänster kan lyssna på data från meddelandeförmedlaren. En tjänst kan till exempel lyssna på jordfuktighetsdata och lagra dem i en databas för senare analys. En annan tjänst kan också lyssna på samma telemetri för att styra ett bevattningssystem.

### Uppgift – lägg till tidsstyrning i din server för växtstyrning

Uppdatera serverkoden så att reläet körs i 5 sekunder och sedan väntar i 20 sekunder.

1. Öppna `soil-moisture-sensor-server` mappen i VS Code om den inte redan är öppen. Se till att den virtuella miljön är aktiverad.

1. Öppna `app.py` filen

1. Lägg till följande kod i `app.py` filen, under de befintliga importerna:

    ```python
    import threading
    ```

    Den här satsen importerar `threading` från Python-biblioteken. threading gör att Python kan köra annan kod medan den väntar.

1. Lägg till följande kod före `handle_telemetry` funktionen som hanterar telemetrimeddelanden som tas emot av serverkoden:

    ```python
    water_time = 5
    wait_time = 20
    ```

    Det här anger hur länge reläet ska vara på (`water_time`), och hur länge du sedan ska vänta innan du kontrollerar jordfuktigheten (`wait_time`).

1. Lägg till följande kod under den här koden:

    ```python
    def send_relay_command(client, state):
        command = { 'relay_on' : state }
        print("Sending message:", command)
        client.publish(server_command_topic, json.dumps(command))
    ```

    Den här koden definierar en funktion som heter `send_relay_command` som skickar ett kommando via MQTT för att styra reläet. Telemetrin skapas som en ordlista och konverteras sedan till en JSON-sträng. Värdet som skickas till `state` avgör om reläet ska vara på eller av.

1. Efter funktionen `send_relay_code` lägger du till följande kod:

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

    Det här definierar en funktion som styr reläet utifrån den angivna tidsinställningen. Först avslutar den prenumerationen på telemetrin så att jordfuktighetsmeddelanden inte behandlas medan bevattningen pågår. Sedan skickar den ett kommando för att slå på reläet. Därefter väntar den på `water_time` innan den skickar ett kommando för att stänga av reläet. Till sist väntar den på att jordfuktighetsnivåerna ska stabiliseras i `wait_time` sekunder. Därefter börjar den prenumerera på telemetrin igen.

1. Ändra funktionen `handle_telemetry` till följande:

    ```python
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['soil_moisture'] > 450:
            threading.Thread(target=control_relay, args=(client,)).start()
    ```

    Den här koden kontrollerar jordfuktighetsnivån. Om den är högre än 450 behöver jorden vattnas, så koden anropar `control_relay` funktionen. Funktionen körs i en separat tråd i bakgrunden.

1. Se till att IoT-enheten är igång och kör sedan den här koden. Ändra jordfuktighetsnivåerna och observera vad som händer med reläet – det ska slås på i 5 sekunder och sedan förbli avstängt i minst 20 sekunder. Det ska bara slås på igen om jordfuktighetsnivåerna inte är tillräckliga.

    ```output
    (.venv) ➜  soil-moisture-sensor-server ✗ python app.py
    Message received: {'soil_moisture': 457}
    Unsubscribing from telemetry
    Sending message: {'relay_on': True}
    Sending message: {'relay_on': False}
    Subscribing to telemetry
    Message received: {'soil_moisture': 302}
    ```

    Ett bra sätt att testa detta i ett simulerat bevattningssystem är att använda torr jord och sedan hälla på vatten manuellt medan reläet är på. Sluta hälla när reläet stängs av.

> 💁 Du hittar den här koden i mappen [code-timing](../../../../../2-farm/lessons/3-automated-plant-watering/code-timing) .

> 💁 Om du vill använda en pump för att bygga ett verkligt bevattningssystem kan du använda en [6 V vattenpump](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html) med en [USB-terminalströmförsörjning](https://www.adafruit.com/product/3628). Se till att strömmen till eller från pumpen går via reläet.

---

## 🚀 Utmaning

Kan du komma på några andra IoT-enheter eller andra elektriska apparater som har ett liknande problem, där det tar ett tag innan ställdonets effekt når sensorn? Du har förmodligen ett par sådana hemma eller i skolan.

* Vilka egenskaper mäter de?
* Hur lång tid tar det innan egenskapen förändras efter att ett ställdon har använts?
* Är det okej att egenskapen förändras förbi det önskade värdet?
* Hur kan den återställas till det önskade värdet om det behövs?

## Kunskapskontroll efter lektionen

[Kunskapskontroll efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/14)

## Repetition och självstudier

* Läs mer om reläer, bland annat om deras historiska användning i telefonväxlar, på [Wikipediasida om reläer](https://wikipedia.org/wiki/Relay).

## Uppgift

[Bygg en effektivare bevattningscykel](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->