# Utlös detektering av fruktkvalitet från en sensor

![En översikt över lektionen i sketchnote-format](../../../../../translated_images/sv/lesson-18.92c32ed1d354caa5.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klicka på bilden för en större version.

## Förberedande quiz

[Förberedande quiz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/35)

## Introduktion

En IoT-applikation är inte bara en enda enhet som samlar in data och skickar den till molnet. Oftast består den i stället av flera enheter som samarbetar för att samla in data från den fysiska världen med hjälp av sensorer, fatta beslut utifrån dessa data och påverka den fysiska världen igen med hjälp av ställdon eller visualiseringar.

I den här lektionen får du lära dig mer om hur man utformar komplexa IoT-applikationer som innehåller flera sensorer och flera molntjänster för att analysera och lagra data samt visa en respons via ett ställdon. Du får lära dig att utforma en prototyp av ett system för kvalitetskontroll av frukt, bland annat hur närhetssensorer kan utlösa IoT-applikationen och hur prototypens arkitektur kan se ut.

I den här lektionen går vi igenom:

* [Utforma komplexa IoT-applikationer](#architect-complex-iot-applications)
* [Utforma ett system för kvalitetskontroll av frukt](#design-a-fruit-quality-control-system)
* [Utlösa kontroll av fruktkvalitet från en sensor](#trigger-fruit-quality-checking-from-a-sensor)
* [Data som används för en detektor för fruktkvalitet](#data-used-for-a-fruit-quality-detector)
* [Använda utvecklarenheter för att simulera flera IoT-enheter](#using-developer-devices-to-simulate-multiple-iot-devices)
* [Övergång till produktion](#moving-to-production)

> 🗑 Det här är den sista lektionen i projektet. Glöm därför inte att rensa bort dina molntjänster när du har slutfört lektionen och uppgiften. Du behöver tjänsterna för att slutföra uppgiften, så se till att göra det först.
>
> Se [guiden för att rensa upp projektet](../../../clean-up.md) om du behöver instruktioner för hur du gör det.

## Utforma komplexa IoT-applikationer

IoT-applikationer består av många komponenter. Det handlar om en mängd olika saker och en mängd olika internettjänster.

IoT-applikationer kan beskrivas som *saker* (enheter) som skickar data och genererar *insikter*. Dessa *insikter* leder till *åtgärder* som förbättrar en verksamhet eller process. Ett exempel är en motor (saken) som skickar temperaturdata. Dessa data används för att bedöma om motorn fungerar som förväntat (insikten). Insikten används för att proaktivt prioritera motorns underhållsschema (åtgärden).

* Olika saker samlar in olika slags data.
* IoT-tjänster ger insikter utifrån dessa data och kompletterar dem ibland med data från ytterligare källor.
* Dessa insikter leder till åtgärder, bland annat styrning av ställdon i enheter eller visualisering av data.

### Referensarkitektur för IoT

![En referensarkitektur för IoT](../../../../../translated_images/sv/iot-reference-architecture.2278b98b55c6d4e8.webp)

Diagrammet ovan visar en referensarkitektur för IoT.

> 🎓 En *referensarkitektur* är en exempelarkitektur som du kan använda som referens när du utformar nya system. Om du bygger ett nytt IoT-system kan du följa referensarkitekturen och byta ut enheter och tjänster mot egna där det passar.

* **Enheter** är enheter som samlar in data från sensorer och kanske samverkar med edge-tjänster för att tolka dessa data, till exempel bildklassificerare som tolkar bilddata. Data från enheterna skickas till en IoT-tjänst.
* **Insikter** kommer från serverlösa applikationer eller från analyser av lagrade data.
* **Åtgärder** kan bestå av kommandon som skickas till enheter eller visualisering av data som hjälper människor att fatta beslut.

![En referensarkitektur för IoT](../../../../../translated_images/sv/iot-reference-architecture-azure.0b8d2161af924cb1.webp)

Diagrammet ovan visar några av de komponenter och tjänster som vi har gått igenom i lektionerna hittills och hur de hänger ihop i en referensarkitektur för IoT.

* **Enheter** – du har skrivit enhetskod för att samla in data från sensorer och analysera bilder med Custom Vision, både i molnet och på en edge-enhet. Dessa data skickades till IoT Hub.
* **Insikter** – du har använt Azure Functions för att reagera på meddelanden som skickats till en IoT Hub och lagrat data för senare analys i Azure Storage.
* **Åtgärder** – du har styrt ställdon utifrån beslut som fattats i molnet och kommandon som skickats till enheterna, och du har visualiserat data med Azure Maps.


✅ Tänk på andra IoT-enheter som du har använt, till exempel smarta hushållsapparater. Vilka enheter, insikter och åtgärder ingår i den enheten och dess programvara?

Det här mönstret kan skalas upp eller ned efter behov genom att lägga till fler enheter och tjänster.

### Data och säkerhet

När du definierar systemets arkitektur behöver du hela tiden tänka på data och säkerhet.

* Vilka data skickar och tar enheten emot?
* Hur ska dessa data skyddas?
* Hur ska åtkomsten till enheten och molntjänsten styras?

✅ Fundera över datasäkerheten för de IoT-enheter du äger. Hur stor del av dessa data är personliga och bör hållas privata, både under överföring och vid lagring? Vilka data bör inte lagras?

## Utforma ett system för kvalitetskontroll av frukt

Låt oss nu använda idén om enheter, insikter och åtgärder för att utforma en större heltäckande applikation för vår detektor för fruktkvalitet.

Föreställ dig att du har fått i uppgift att bygga en detektor för fruktkvalitet som ska användas i en bearbetningsanläggning. Frukten färdas på ett transportband där anställda för närvarande lägger tid på att kontrollera frukten för hand och ta bort omogen frukt när den kommer fram. För att minska kostnaderna vill anläggningens ägare ha ett automatiserat system.

✅ En av trenderna i takt med att IoT växer (och tekniken i allmänhet utvecklas) är att manuella arbeten ersätts av maskiner. Ta reda på mer: Hur många jobb uppskattas försvinna på grund av IoT? Hur många nya jobb kommer att skapas genom att bygga IoT-enheter?

Du behöver bygga ett system där frukten upptäcks när den kommer fram på transportbandet, fotograferas och kontrolleras med en AI-modell som körs på edge-enheten. Resultaten skickas sedan till molnet för lagring. Om frukten är omogen skickas en avisering så att den kan tas bort.

|   |   |
| - | - |
| **Enheter** | Detektor för frukt som kommer fram på transportbandet<br>Kamera som fotograferar och klassificerar frukten<br>Edge-enhet som kör klassificeraren<br>Enhet som meddelar när frukt är omogen |
| **Insikter** | Avgöra om fruktens mognad ska kontrolleras<br>Lagra resultaten från mognadsklassificeringen<br>Avgöra om det finns anledning att varna för omogen frukt |
| **Åtgärder** | Skicka ett kommando till en enhet om att fotografera frukten och kontrollera den med en bildklassificerare<br>Skicka ett kommando till en enhet om att varna för att frukten är omogen |

### Prototypa applikationen

![En referensarkitektur för IoT för kontroll av fruktkvalitet](../../../../../translated_images/sv/iot-reference-architecture-fruit-quality.cc705f121c3b6fa7.webp)

Diagrammet ovan visar en referensarkitektur för den här prototypapplikationen.

* En IoT-enhet med en närhetssensor upptäcker att frukt kommer fram. Den skickar ett meddelande till molnet om att frukt har upptäckts.
* En serverlös applikation i molnet skickar ett kommando till en annan enhet om att ta ett fotografi och klassificera bilden.
* En IoT-enhet med en kamera tar en bild och skickar den till en bildklassificerare som körs på edge-enheten. Resultaten skickas sedan till molnet.
* En serverlös applikation i molnet lagrar informationen för senare analys, så att man kan se hur stor andel av frukten som är omogen. Om frukten är omogen skickas ett kommando till en annan IoT-enhet om att varna fabriksarbetarna med en LED-lampa.

> 💁 Hela den här IoT-applikationen skulle kunna implementeras på en enda enhet, med all logik för att starta bildklassificeringen och styra LED-lampan inbyggd. Den skulle kunna använda IoT Hub enbart för att hålla reda på antalet upptäckta omogna frukter och konfigurera enheten. I den här lektionen har den byggts ut för att demonstrera koncept för storskaliga IoT-applikationer.

I prototypen implementerar du allt detta på en enda enhet. Om du använder en mikrokontroller använder du en separat edge-enhet för att köra bildklassificeraren. Du har redan lärt dig det mesta du behöver för att kunna bygga detta.

## Utlösa kontroll av fruktkvalitet från en sensor

IoT-enheten behöver någon form av utlösare för att ange när frukten är redo att klassificeras. En utlösare kan vara att mäta när frukten befinner sig på rätt plats på transportbandet genom att mäta avståndet till en sensor.

![Närhetssensorer skickar laserstrålar mot föremål, till exempel bananer, och mäter hur lång tid det tar innan strålen reflekteras tillbaka](../../../../../translated_images/sv/proximity-sensor.f5cd752c77fb62fe.webp)

Närhetssensorer kan användas för att mäta avståndet från sensorn till ett föremål. De sänder vanligtvis ut en stråle av elektromagnetisk strålning, till exempel en laserstråle eller infrarött ljus, och känner sedan av strålningen som reflekteras från ett föremål. Tiden mellan att laserstrålen skickas ut och att signalen reflekteras tillbaka kan användas för att beräkna avståndet till sensorn.

> 💁 Du har förmodligen använt närhetssensorer utan att ens veta om det. De flesta smarttelefoner släcker skärmen när du håller dem mot örat, så att du inte råkar avsluta ett samtal med örsnibben. Det fungerar med hjälp av en närhetssensor som känner av ett föremål nära skärmen under ett samtal och inaktiverar pekfunktionen tills telefonen befinner sig på ett visst avstånd.

### Uppgift – utlös detektering av fruktkvalitet med en avståndssensor

Följ den relevanta guiden för att använda en närhetssensor till att upptäcka ett föremål med din IoT-enhet:

* [Arduino – Wio Terminal](wio-terminal-proximity.md)
* [Enkortsdator – Raspberry Pi](pi-proximity.md)
* [Enkortsdator – virtuell enhet](virtual-device-proximity.md)

## Data som används för en detektor för fruktkvalitet

Prototypen för fruktdetektorn består av flera komponenter som kommunicerar med varandra.

![Komponenterna kommunicerar med varandra](../../../../../translated_images/sv/fruit-quality-detector-message-flow.adf2a65da8fd8741.webp)

* En närhetssensor mäter avståndet till en frukt och skickar informationen till IoT Hub
* Kommandot för att styra kameran skickas från IoT Hub till kameraenheten
* Resultaten från bildklassificeringen skickas till IoT Hub
* Kommandot för att styra en LED-lampa som varnar när frukten är omogen skickas från IoT Hub till enheten med LED-lampan

Det är bra att definiera strukturen för dessa meddelanden i förväg, innan du bygger ut applikationen.

> 💁 Nästan alla erfarna utvecklare har någon gång under sin karriär ägnat timmar, dagar eller till och med veckor åt att spåra fel som orsakats av skillnader mellan data som skickats och vad som förväntades.

Om du till exempel skickar temperaturinformation, hur skulle du definiera JSON-formatet? Du kan ha ett fält som heter `temperature`, eller använda den vanliga förkortningen `temp`.

```json
{
    "temperature": 20.7
}
```

jämfört med:

```json
{
    "temp": 20.7
}
```

Du måste också ta hänsyn till enheter – anges temperaturen i °C eller °F? Om du mäter temperaturen med en konsumentenhet och enheten byter visningsenhet måste du se till att enheterna som skickas till molnet förblir konsekventa.

✅ Ta reda på mer: Hur ledde problem med enheter till att $125-miljoner-dollarsonden Mars Climate Orbiter kraschade?

Fundera på vilka data som skickas för detektorn för fruktkvalitet. Hur skulle du definiera varje meddelande? Var skulle du analysera data och fatta beslut om vilka data som ska skickas?

Till exempel när bildklassificeringen utlöses med närhetssensorn. IoT-enheten mäter avståndet, men var fattas beslutet? Bestämmer enheten att frukten är tillräckligt nära och skickar ett meddelande till IoT Hub om att utlösa klassificeringen? Eller skickar den avståndsmätningar och låter IoT Hub fatta beslutet?

Svaret på frågor som dessa är: det beror på. Varje användningsfall är annorlunda. Därför behöver du som IoT-utvecklare förstå systemet du bygger, hur det används och vilka data som upptäcks.

* Om beslutet fattas av IoT Hub måste du skicka flera avståndsmätningar.
* Om du skickar för många meddelanden ökar kostnaden för IoT Hub och den bandbredd som dina IoT-enheter behöver (särskilt i en fabrik med miljontals enheter). Det kan också göra enheten långsammare.
* Om du fattar beslutet på enheten måste du kunna konfigurera den för att finjustera maskinen.

## Använda utvecklarenheter för att simulera flera IoT-enheter

För att bygga prototypen behöver du låta ditt IoT-utvecklingskit fungera som flera enheter, som skickar telemetri och reagerar på kommandon.

### Simulera flera IoT-enheter på en Raspberry Pi eller virtuell IoT-maskinvara

När du använder en enkortsdator som Raspberry Pi kan du köra flera applikationer samtidigt. Det innebär att du kan simulera flera IoT-enheter genom att skapa flera applikationer, en för varje ”IoT-enhet”. Du kan till exempel implementera varje enhet som en separat Python-fil och köra dem i olika terminalsessioner.

> 💁 Tänk på att viss maskinvara inte fungerar om den används samtidigt av flera applikationer.

### Simulera flera enheter på en mikrokontroller

Det är mer komplicerat att simulera flera enheter med mikrokontroller. Till skillnad från enkortsdatorer kan du inte köra flera applikationer samtidigt. Du måste ta med all logik för alla separata IoT-enheter i en enda applikation.

Här är några förslag som gör processen enklare:

* Skapa en eller flera klasser per IoT-enhet – till exempel klasser med namnen `DistanceSensor`, `ClassifierCamera`, `LEDController`. Var och en kan ha sina egna `setup` och `loop` metoder som anropas av huvudprogrammets `setup` och `loop` funktioner.
* Hantera kommandon på ett och samma ställe och dirigera dem till relevant enhetsklass efter behov.
* I huvudprogrammets `loop` funktion behöver du ta hänsyn till tidsintervallet för varje enhet. Om du till exempel har en enhetsklass som behöver köras var tionde sekund och en annan som behöver köras varje sekund använder du en fördröjning på en sekund i huvudprogrammets `loop` funktion. Varje `loop` anrop aktiverar relevant kod för enheten som behöver köras varje sekund. Använd en räknare för att räkna varje loopvarv och bearbeta den andra enheten när räknaren når 10 (och återställ sedan räknaren).

## Övergång till produktion

Prototypen ligger till grund för ett slutligt produktionssystem. Några av skillnaderna när du går över till produktion är:

* Robusta komponenter – använd hårdvara som är utformad för att tåla buller, värme, vibrationer och påfrestningar i en fabrik.
* Använd intern kommunikation – vissa komponenter kommunicerar direkt, utan att gå via molnet, och skickar endast data till molnet för lagring. Hur detta görs beror på fabrikens utformning: kommunikationen kan ske direkt eller genom att en del av IoT-tjänsten körs vid nätverkskanten med hjälp av en gateway-enhet.
* Konfigurationsalternativ – varje fabrik och användningsfall är unikt, så hårdvaran behöver kunna konfigureras. Närhetssensorn kan till exempel behöva känna av olika frukter på olika avstånd. I stället för att hårdkoda avståndet som utlöser klassificeringen vill du kunna konfigurera det via molnet, till exempel med en enhetstvilling.
* Automatisk borttagning av frukt – i stället för en lysdiod som signalerar att frukten är omogen tar automatiska enheter bort den.

✅ Gör lite efterforskningar: På vilka andra sätt skiljer sig produktionsenheter från utvecklingssatser?

---

## 🚀 Utmaning

I den här lektionen har du lärt dig några av de begrepp du behöver känna till för att utforma en IoT-lösning. Tänk tillbaka på de tidigare projekten. Hur passar de in i referensarkitekturen ovan?

Välj ett av projekten hittills och fundera på hur en mer komplicerad lösning skulle kunna utformas genom att kombinera flera funktioner utöver dem som ingick i projekten. Rita upp arkitekturen och fundera på vilka enheter och tjänster du skulle behöva.

Till exempel en enhet för fordonsövervakning som kombinerar GPS med sensorer för att övervaka sådant som temperaturen i en kylbil, när motorn startas och stängs av samt förarens identitet. Vilka enheter och tjänster ingår, vilka data överförs och vilka säkerhets- och integritetsaspekter behöver beaktas?

## Quiz efter lektionen

[Quiz efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/36)

## Repetition och självstudier

* Läs mer om IoT-arkitektur i [dokumentationen om Azures referensarkitektur för IoT på Microsoft Learn](https://docs.microsoft.com/azure/architecture/reference-architectures/iot?WT.mc_id=academic-17441-jabenn)
* Läs mer om enhetstvillingar i [dokumentationen om hur du förstår och använder enhetstvillingar i IoT Hub på Microsoft Learn](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-device-twins?WT.mc_id=academic-17441-jabenn)
* Läs om OPC-UA, ett kommunikationsprotokoll mellan maskiner som används inom industriell automatisering, på [OPC-UA-sidan på Wikipedia](https://wikipedia.org/wiki/OPC_Unified_Architecture)

## Uppgift

[Bygg en detektor för fruktkvalitet](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->