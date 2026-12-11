# Anslut din enhet till internet

![En översikt över lektionen i form av en sketchnote](../../../../../translated_images/sv/lesson-4.7344e074ea68fa54.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klicka på bilden för att se en större version.

Den här lektionen hölls som en del av [Hello IoT-serien](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) från [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Lektionen hölls som två videor – en entimmeslektion och en entimmes frågestund där vi gick djupare in på delar av lektionen och svarade på frågor.

[![Lektion 4: Anslut din enhet till internet](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![Lektion 4: Anslut din enhet till internet – frågestund](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Klicka på bilderna ovan för att titta på videorna

## Kunskapstest före lektionen

[Kunskapstest före lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Introduktion

I **I** i IoT står för **Internet** – molnanslutningen och molntjänsterna som möjliggör många av IoT-enheternas funktioner, från att samla in mätvärden från sensorer som är anslutna till enheten till att skicka meddelanden för att styra aktuatorerna. IoT-enheter ansluter vanligtvis till en enda molnbaserad IoT-tjänst med ett standardiserat kommunikationsprotokoll. Den tjänsten är i sin tur ansluten till resten av IoT-programmet, från AI-tjänster som fattar smarta beslut baserat på dina data till webbappar för styrning och rapportering.

> 🎓 Data som samlas in från sensorer och skickas till molnet kallas telemetri.

IoT-enheter kan ta emot meddelanden från molnet. Meddelandena innehåller ofta kommandon, det vill säga instruktioner om att utföra en åtgärd, antingen internt (till exempel starta om eller uppdatera den inbyggda programvaran)eller med hjälp av en aktuator (till exempel tända en lampa).

I den här lektionen presenteras några av de kommunikationsprotokoll som IoT-enheter kan använda för att ansluta till molnet och vilka typer av data de kan skicka eller ta emot. Du får också prova båda delarna praktiskt och lägga till internetstyrning av din nattlampa genom att flytta LED-styrlogiken till serverkod som körs lokalt.

I den här lektionen går vi igenom:

* [Kommunikationsprotokoll](#communication-protocols)
* [Message Queueing Telemetry Transport (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetri](#telemetry)
* [Kommandon](#commands)

## Kommunikationsprotokoll

Det finns flera populära kommunikationsprotokoll som IoT-enheter använder för att kommunicera via internet. De populäraste bygger på meddelanden av typen publicera/prenumerera via någon typ av meddelandeförmedlare. IoT-enheterna ansluter till förmedlaren, publicerar telemetri och prenumererar på kommandon. Molntjänsterna ansluter också till förmedlaren, prenumererar på alla telemetrimeddelanden och publicerar kommandon antingen till specifika enheter eller till grupper av enheter.

![IoT-enheter ansluter till en förmedlare, publicerar telemetri och prenumererar på kommandon. Molntjänster ansluter till förmedlaren, prenumererar på all telemetri och skickar kommandon till specifika enheter.](../../../../../translated_images/sv/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT är det populäraste kommunikationsprotokollet för IoT-enheter och behandlas i den här lektionen. Andra protokoll är bland annat AMQP och HTTP/HTTPS.

## Message Queueing Telemetry Transport (MQTT)

[MQTT](http://mqtt.org) är ett lättviktigt meddelandeprotokoll med öppen standard som kan skicka meddelanden mellan enheter. Det utformades 1999 för övervakning av oljeledningar och släpptes som en öppen standard av IBM 15 år senare.

MQTT har en enda förmedlare och flera klienter. Alla klienter ansluter till förmedlaren, som dirigerar meddelanden till de relevanta klienterna. Meddelanden dirigeras med namngivna ämnen i stället för att skickas direkt till en enskild klient. En klient kan publicera till ett ämne, och alla klienter som prenumererar på ämnet tar emot meddelandet.

![IoT-enhet som publicerar telemetri till /telemetriämnet, och molntjänsten som prenumererar på ämnet](../../../../../translated_images/sv/mqtt.cbf7f21d9adc3e17.webp)

✅ Gör lite efterforskningar. Om du har många IoT-enheter, hur kan du se till att din MQTT-förmedlare klarar av alla meddelandena?

### Anslut din IoT-enhet till MQTT

Det första steget för att lägga till internetstyrning av din nattlampa är att ansluta den till en MQTT-förmedlare.

#### Uppgift

Anslut din enhet till en MQTT-förmedlare.

I den här delen av lektionen ansluter du din IoT-nattlampa till internet så att den kan fjärrstyras. Senare i lektionen skickar din IoT-enhet ett telemetrimeddelande med ljusnivån via MQTT till en offentlig MQTT-förmedlare. Meddelandet hämtas sedan av serverkod som du skriver. Koden kontrollerar ljusnivån och skickar tillbaka ett kommandomedelande till enheten med instruktioner om att tända eller släcka lysdioden.

Ett verkligt användningsområde för en sådan lösning skulle kunna vara att samla in data från flera ljussensorer innan man bestämmer sig för att tända lampor på en plats med många lampor, till exempel en stadion. Det skulle kunna förhindra att lamporna tänds om moln eller en fågel bara skymmer en sensor, medan de andra sensorerna registrerar tillräckligt med ljus.

✅ I vilka andra situationer skulle man behöva utvärdera data från flera sensorer innan man skickar kommandon?

I stället för att hantera det komplicerade i att sätta upp en MQTT-förmedlare som en del av den här uppgiften kan du använda en offentlig testserver som kör [Eclipse Mosquitto](https://www.mosquitto.org), en MQTT-förmedlare med öppen källkod. Testförmedlaren är offentligt tillgänglig på [test.mosquitto.org](https://test.mosquitto.org), och det krävs inget konto, vilket gör den till ett utmärkt verktyg för att testa MQTT-klienter och -servrar.

> 💁 Den här testförmedlaren är offentlig och osäker. Vem som helst kan lyssna på det du publicerar, så använd den inte för data som måste hållas privat

![Ett flödesschema över uppgiften som visar hur ljusnivåer läses av och kontrolleras samt hur lysdioden styrs](../../../../../translated_images/sv/assignment-1-internet-flow.3256feab5f052fd2.webp)

Följ stegen nedan som gäller för att ansluta din enhet till MQTT-förmedlaren:

* [Arduino – Wio Terminal](wio-terminal-mqtt.md)
* [Enkortsdator – Raspberry Pi/Virtuell IoT-enhet](single-board-computer-mqtt.md)

### En djupare titt på MQTT

Ämnen kan ha en hierarki, och klienter kan prenumerera på olika nivåer i hierarkin med hjälp av jokertecken. Du kan till exempel skicka temperaturtelemetrimeddelanden till `/telemetry/temperature` ämnet och fuktighetsmeddelanden till `/telemetry/humidity` ämnet och sedan prenumerera på `/telemetry/*` ämnet i molnappen för att ta emot både temperatur- och fuktighetstelemetrimeddelanden.

Meddelanden kan skickas med en tjänstekvalitet (QoS), som avgör vilken garanti som gäller för att meddelandet tas emot.

* Högst en gång – meddelandet skickas bara en gång, och klienten och förmedlaren vidtar inga ytterligare åtgärder för att bekräfta leveransen (skicka och glöm).
* Minst en gång – avsändaren skickar meddelandet på nytt flera gånger tills en bekräftelse tas emot (bekräftad leverans).
* Exakt en gång – avsändaren och mottagaren genomför en tvåstegshandskakning för att säkerställa att bara en kopia av meddelandet tas emot (garanterad leverans).

✅ I vilka situationer kan ett meddelande med garanterad leverans behövas i stället för ett meddelande av typen skicka och glöm?

Trots att namnet är Message Queueing (initialerna i MQTT), stöder det faktiskt inte meddelandeköer. Det betyder att om en klient kopplar från och sedan ansluter igen får den inte meddelanden som skickades medan den var frånkopplad, förutom sådana meddelanden som den redan hade börjat behandla med QoS-processen. Meddelanden kan markeras som sparade. Om flaggan är inställd lagrar MQTT-förmedlaren det senaste meddelandet som skickats till ett ämne med den här flaggan och skickar det till alla klienter som senare prenumererar på ämnet. På så sätt får klienterna alltid det senaste meddelandet.

MQTT har också en funktion för att hålla anslutningen vid liv, som kontrollerar om anslutningen fortfarande är aktiv under långa uppehåll mellan meddelanden.

> 🦟 [Mosquitto från Eclipse Foundation](https://mosquitto.org) har en kostnadsfri MQTT-förmedlare som du kan köra själv för att experimentera med MQTT, samt en offentlig MQTT-förmedlare som du kan använda för att testa koden. Den finns på [test.mosquitto.org](https://test.mosquitto.org).

MQTT-anslutningar kan vara offentliga och öppna eller krypterade och skyddade med användarnamn och lösenord eller certifikat.

> 💁 MQTT kommunicerar via TCP/IP, samma underliggande nätverksprotokoll som HTTP, men via en annan port. Du kan också använda MQTT via webbsocklar för att kommunicera med webbappar som körs i en webbläsare, eller i situationer där brandväggar eller andra nätverksregler blockerar vanliga MQTT-anslutningar.

## Telemetri

Ordet telemetri härstammar från grekiska rötter som betyder att mäta på avstånd. Telemetri är insamling av data från sensorer och överföring av data till molnet.

> 💁 En av de tidigaste telemetrienheterna uppfanns i Frankrike 1874 och skickade väderdata och snödjup i realtid från Mont Blanc till Paris. Den använde fysiska ledningar eftersom trådlös teknik inte fanns då.

Låt oss återvända till exemplet med den smarta termostaten från lektion 1.

![En internetansluten termostat med flera rumssensorer](../../../../../translated_images/sv/telemetry.21e5d8b97649d2eb.webp)

Termostaten har temperatursensorer för att samla in telemetri. Troligen har den en inbyggd temperatursensor och kan ansluta till flera externa temperatursensorer via ett trådlöst protokoll, till exempel [Bluetooth Low Energy](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Ett exempel på telemetridata som den skulle kunna skicka är:

| Namn | Värde | Beskrivning |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18 °C | Temperaturen som mäts av termostatens inbyggda temperatursensor |
| `livingroom_temperature` | 19 °C | Temperaturen som mäts av en fjärransluten temperatursensor som har fått namnet `livingroom` för att identifiera rummet den finns i |
| `bedroom_temperature` | 21 °C | Temperaturen som mäts av en fjärransluten temperatursensor som har fått namnet `bedroom` för att identifiera rummet den finns i |

Molntjänsten kan sedan använda telemetridata för att fatta beslut om vilka kommandon som ska skickas för att styra uppvärmningen.

### Skicka telemetri från din IoT-enhet

Nästa steg för att lägga till internetstyrning av din nattlampa är att skicka telemetri om ljusnivån till MQTT-förmedlaren via ett telemetriämne.

#### Uppgift – skicka telemetri från din IoT-enhet

Skicka telemetri om ljusnivån till MQTT-förmedlaren.

Data skickas kodade som JSON – en förkortning för JavaScript Object Notation, en standard för att koda data i text med hjälp av nyckel/-värdepar.

✅ Om du inte har stött på JSON tidigare kan du läsa mer om det i dokumentationen på [JSON.org](https://www.json.org/).

Följ stegen nedan som gäller för att skicka telemetri från din enhet till MQTT-förmedlaren:

* [Arduino – Wio Terminal](wio-terminal-telemetry.md)
* [Enkortsdator – Raspberry Pi/Virtuell IoT-enhet](single-board-computer-telemetry.md)

### Ta emot telemetri från MQTT-förmedlaren

Det är ingen idé att skicka telemetri om det inte finns någon mottagare som lyssnar efter den. Något måste lyssna efter telemetrin med ljusnivån för att kunna bearbeta data. Den här serverkoden är den typ av kod som du skulle distribuera till en molntjänst som en del av ett större IoT-program, men här kör du koden lokalt på datorn (eller på din Pi om du programmerar direkt där). Serverkoden består av en Python-app som lyssnar efter telemetrimeddelanden med ljusnivåer via MQTT. Senare i lektionen får du den att svara med ett kommandomedelande med instruktioner om att tända eller släcka lysdioden.

✅ Gör lite efterforskningar: Vad händer med MQTT-meddelanden om ingen lyssnar?

#### Installera Python och VS Code

Om Python och VS Code inte är installerade lokalt behöver du installera båda för att skriva serverkoden. Om du använder en virtuell IoT-enhet eller arbetar på din Raspberry Pi kan du hoppa över det här steget eftersom de redan bör vara installerade och konfigurerade.

##### Uppgift – installera Python och VS Code

Installera Python och VS Code.

1. Installera Python. Se [nedladdningssidan för Python](https://www.python.org/downloads/) för anvisningar om hur du installerar den senaste versionen av Python.

1. Installera Visual Studio Code (VS Code). Det är redigeringsprogrammet som du använder för att skriva Python-koden till din virtuella enhet. Se [dokumentationen för VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) för anvisningar om hur du installerar VS Code.

    > 💁 Du kan använda vilken Python-IDE eller textredigerare du vill i de här lektionerna om du föredrar ett annat verktyg, men instruktionerna utgår från att du använder VS Code.

1. Installera tillägget Pylance för VS Code. Det här är ett tillägg till VS Code som ger stöd för Python. Se [dokumentationen för Pylance-tillägget](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) för anvisningar om hur du installerar tillägget i VS Code.

#### Konfigurera en virtuell Python-miljö

En av Pythons kraftfulla funktioner är möjligheten att installera [pip-paket](https://pypi.org) – kodpaket som har skrivits av andra och publicerats på internet. Du kan installera ett pip-paket på datorn med ett enda kommando och sedan använda paketet i koden. Du använder pip för att installera ett paket för kommunikation via MQTT.

Som standard är ett paket tillgängligt överallt på datorn när du installerar det, vilket kan leda till problem med paketversioner – till exempel om ett program är beroende av en viss version av ett paket som slutar fungera när du installerar en ny version för ett annat program. För att komma runt det här problemet kan du använda en [virtuell Python-miljö](https://docs.python.org/3/library/venv.html), i princip en kopia av Python i en särskild mapp. När du installerar pip-paket installeras de bara i den mappen.

##### Uppgift – konfigurera en virtuell Python-miljö

Konfigurera en virtuell Python-miljö och installera MQTT-paketen med pip.

1. Kör följande i terminalen eller kommandoraden på valfri plats för att skapa en ny katalog och gå till den:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Kör sedan följande för att skapa en virtuell miljö i mappen `.venv` mapp

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Du måste uttryckligen anropa `python3` för att skapa den virtuella miljön, ifall du har Python 2 installerat utöver Python 3 (den senaste versionen). Om du har Python2 installerat kommer anropet till `python` att använda Python 2 i stället för Python 3

1. Aktivera den virtuella miljön:

    * I Windows:
        * Om du använder Kommandotolken eller Kommandotolken i Windows Terminal kör du:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Om du använder PowerShell kör du:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * I macOS eller Linux kör du:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Kör de här kommandona från samma plats som du körde kommandot för att skapa den virtuella miljön. Du behöver aldrig gå in i mappen `.venv` mapp. Kör alltid aktiveringskommandot och eventuella kommandon för att installera paket eller köra kod från den mapp där du skapade den virtuella miljön.

1. När den virtuella miljön har aktiverats kommer standardkommandot `python` att köra den Python-version som användes för att skapa den virtuella miljön. Kör följande för att ta reda på vilken version det är:

    ```sh
    python --version
    ```

    Utdata kommer att likna följande:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Använd en Python-version som fortfarande stöds. Paho-MQTT 2 kräver Python 3.7 eller senare. Om din Python-version är för gammal installerar du en version som stöds och återskapar den virtuella miljön.

1. Kör följande kommandon för att installera pip-paketet för [Paho-MQTT](https://pypi.org/project/paho-mqtt/), ett populärt MQTT-bibliotek.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Det här pip-paketet installeras bara i den virtuella miljön och kommer inte att vara tillgängligt utanför den.

#### Skriv serverkoden

Nu kan serverkoden skrivas i Python.

##### Uppgift – skriv serverkoden

Skriv serverkoden.

1. Kör följande i den virtuella miljön från terminalen eller kommandoraden för att skapa en Python-fil med namnet `app.py`:

    * Kör följande i Windows:

        ```cmd
        type nul > app.py
        ```

    * Kör följande i macOS eller Linux:

        ```cmd
        touch app.py
        ```

1. Öppna den aktuella mappen i VS Code:

    ```sh
    code .
    ```

1. När VS Code startar aktiveras den virtuella Python-miljön. Det visas i statusfältet längst ned:

    ![VS Code med den valda virtuella miljön](../../../../../translated_images/sv/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Om VS Code-terminalen redan körs när VS Code startar kommer den virtuella miljön inte att vara aktiverad i den. Det enklaste är att stänga terminalen med knappen **Avsluta den aktiva terminalinstansen** knappen:

    ![Knappen Avsluta den aktiva terminalinstansen i VS Code](../../../../../translated_images/sv/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Starta en ny VS Code-terminal genom att välja *Terminal –> Ny terminal eller trycka på `` CTRL+` ``. Den nya terminalen läser in den virtuella miljön, och aktiveringsanropet visas i terminalen. Den virtuella miljöns namn (`.venv`) visas också i kommandoprompten:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Öppna filen `app.py` i VS Code-utforskaren och lägg till följande kod:

    ```python
    import json
    import time
    
    import paho.mqtt.client as mqtt
    
    id = '<ID>'
    
    client_telemetry_topic = id + '/telemetry'
    client_name = id + 'nightlight_server'
    
    mqtt_client = mqtt.Client(mqtt.CallbackAPIVersion.VERSION2, client_id=client_name)
    mqtt_client.connect('test.mosquitto.org')
    
    mqtt_client.loop_start()
    
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
    mqtt_client.subscribe(client_telemetry_topic)
    mqtt_client.on_message = handle_telemetry
    
    while True:
        time.sleep(2)
    ```

    Ersätt `<ID>` på rad 6 med det unika ID som du använde när du skapade enhetskoden.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. Kör följande i VS Code-terminalen för att köra Python-appen:

    ```sh
    python app.py
    ```

    Appen börjar lyssna efter meddelanden från IoT-enheten.

1. Kontrollera att enheten körs och skickar telemetrimeddelanden. Justera ljusnivåerna som den fysiska eller virtuella enheten känner av. Meddelanden som tas emot skrivs ut i terminalen.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Filen app.py i den virtuella miljön nightlight måste köras för att filen app.py i den virtuella miljön nightlight-server ska kunna ta emot meddelandena som skickas.

> 💁 Du hittar den här koden i mappen [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Hur ofta ska telemetri skickas?

En viktig fråga när det gäller telemetri är hur ofta data ska mätas och skickas. Svaret är: det beror på. Om du mäter ofta kan du reagera snabbare på förändringar i mätvärdena, men du använder mer ström och bandbredd, genererar mer data och behöver mer molnresurser för att bearbeta den. Du behöver mäta tillräckligt ofta, men inte för ofta.

För en termostat räcker det förmodligen mer än väl att mäta med några minuters mellanrum, eftersom temperaturen inte ändras särskilt ofta. Om du bara mäter en gång om dagen kan det sluta med att du värmer upp huset för nattens temperatur mitt på en solig dag. Om du däremot mäter varje sekund får du tusentals onödigt upprepade temperaturmätningar som tar upp användarnas internethastighet och bandbredd (– ett problem för personer med abonnemang med begränsad bandbredd), använder mer ström, vilket kan vara ett problem för batteridrivna enheter som fjärrsensorer, och ökar kostnaden för leverantörens molnresurser som bearbetar och lagrar data.

Om du övervakar data från en maskin i en fabrik vars fel skulle kunna orsaka katastrofala skador och miljontals dollar i uteblivna intäkter, kan det vara nödvändigt att mäta flera gånger per sekund. Det är bättre att slösa bandbredd än att missa telemetri som visar att en maskin måste stannas och repareras innan den går sönder.

> 💁 I den här situationen kan du överväga att använda en kantenhet för att först bearbeta telemetrin och minska beroendet av internet.

### Förlust av anslutning

Internetanslutningar kan vara opålitliga, och avbrott är vanliga. Vad ska en IoT-enhet göra under sådana omständigheter – förlora data eller lagra dem tills anslutningen återställs? Återigen är svaret: det beror på.

För en termostat kan data förmodligen kastas bort så snart en ny temperaturmätning har gjorts. Värmesystemet bryr sig inte om att det var 20,5 °C för 20 minuter sedan om temperaturen nu är 19 °C. Det är den aktuella temperaturen som avgör om värmen ska vara på eller av.

För maskiner kan du vilja behålla data, särskilt om den används för att upptäcka trender. Det finns maskininlärningsmodeller som kan identifiera avvikelser i dataströmmar genom att granska data från en bestämd tidsperiod (som den senaste timmen) och upptäcka avvikande data. Detta används ofta för förebyggande underhåll, för att leta efter tecken på att något snart kan gå sönder så att du kan reparera eller byta ut det innan det händer. Du kanske vill skicka varje bit telemetri från en maskin för att kunna upptäcka avvikelser. När IoT-enheten åter kan ansluta skickar den då all telemetri som genererades under internetavbrottet.

Konstruktörer av IoT-enheter bör också överväga om enheten kan användas under ett internetavbrott eller vid signalförlust på grund av dess placering. En smart termostat bör kunna fatta vissa begränsade beslut om värmeregleringen om den inte kan skicka telemetri till molnet på grund av ett avbrott.

[![Den här Ferrarin blev obrukbar eftersom någon försökte uppgradera den under jord, där det inte finns någon mobiltäckning](../../../../../translated_images/sv/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

För att MQTT ska hantera en förlust av anslutning måste enheten och serverkoden ansvara för att meddelanden levereras om det behövs. Det kan till exempel göras genom att kräva att alla skickade meddelanden besvaras med ytterligare meddelanden på ett svarämne. Om svar uteblir läggs meddelandena manuellt i kö för att skickas igen senare.

## Kommandon

Kommandon är meddelanden som molnet skickar till en enhet för att instruera den att göra något. Oftast handlar det om att ge någon form av utsignal via ett ställdon, men det kan också vara en instruktion till själva enheten, till exempel att starta om eller samla in extra telemetri och skicka tillbaka den som svar på kommandot.

![En internetansluten termostat tar emot ett kommando om att slå på värmen](../../../../../translated_images/sv/commands.d6c06bbbb3a02cce.webp)

En termostat kan få ett kommando från molnet om att slå på värmen. Molntjänsten fattar beslutet utifrån telemetridata från alla sensorer och skickar sedan det aktuella kommandot.

### Skicka kommandon till MQTT-mäklaren

Nästa steg för vår internetstyrda nattlampa är att serverkoden skickar ett kommando tillbaka till IoT-enheten för att styra lampan utifrån de ljusnivåer som den känner av.

1. Öppna serverkoden i VS Code

1. Lägg till följande rad efter deklarationen av `client_telemetry_topic` för att ange vilket ämne kommandon ska skickas till:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Lägg till följande kod i slutet av funktionen `handle_telemetry` :

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Detta skickar ett JSON-meddelande till kommandoämnet med värdet `led_on` satt till true eller false beroende på om ljuset är under 300 eller inte. Om ljuset är under 300 skickas true för att instruera enheten att tända lysdioden.

1. Kör koden som tidigare

1. Justera ljusnivåerna som den fysiska eller virtuella enheten känner av. Meddelanden som tas emot och kommandon som skickas skrivs ut i terminalen:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Telemetri och kommandon skickas på varsitt ämne. Det innebär att telemetri från flera enheter visas på samma telemetriämne och att kommandon till flera enheter visas på samma kommandoämne. Om du vill skicka ett kommando till en viss enhet kan du använda flera ämnen med namn som innehåller ett unikt enhets-ID, till exempel `/commands/device1`, `/commands/device2`. Då kan en enhet lyssna efter meddelanden som bara är avsedda för den enheten.

> 💁 Du hittar den här koden i mappen [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Hantera kommandon på IoT-enheten

Nu när kommandon skickas från servern kan du lägga till kod på IoT-enheten för att hantera dem och styra lysdioden.

Följ det relevanta steget nedan för att lyssna efter kommandon från MQTT-mäklaren:

* [Arduino – Wio Terminal](wio-terminal-commands.md)
* [Enkortsdator – Raspberry Pi/Virtuell IoT-enhet](single-board-computer-commands.md)

När koden är skriven och körs kan du prova att ändra ljusnivåerna. Titta på utdata från servern och enheten, och följ lysdioden medan du ändrar ljusnivåerna.

### Förlust av anslutning

Vad ska en molntjänst göra om den behöver skicka ett kommando till en IoT-enhet som är offline? Återigen är svaret: det beror på.

Om det senaste kommandot ersätter ett tidigare kan de äldre kommandona förmodligen ignoreras. Om en molntjänst skickar ett kommando om att slå på värmen och sedan skickar ett kommando om att stänga av den, kan kommandot om att slå på värmen ignoreras och inte skickas igen.

Om kommandona måste bearbetas i tur och ordning, till exempel att en robotarm ska flyttas upp och sedan en gripare stängas, måste de skickas i rätt ordning när anslutningen har återställts.

✅ Hur kan enheten eller serverkoden säkerställa att kommandon alltid skickas och hanteras i rätt ordning via MQTT när det behövs?

---

## 🚀 Utmaning

I utmaningen under de tre föregående lektionerna skulle du lista så många IoT-enheter som möjligt i hemmet, skolan eller på arbetsplatsen och avgöra om de bygger på mikrokontroller eller enkortsdatorer, eller kanske en blandning av båda, samt fundera över vilka sensorer och ställdon de använder.

Fundera över vilka meddelanden de här enheterna kan skicka eller ta emot. Vilken telemetri skickar de? Vilka meddelanden eller kommandon kan de ta emot? Tror du att de är säkra?

## Kunskapstest efter lektionen

[Kunskapstest efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Repetition och självstudier

Läs mer om MQTT på [MQTT-sidan på Wikipedia](https://wikipedia.org/wiki/MQTT).

Prova att köra en MQTT-broker själv med hjälp av [Mosquitto](https://www.mosquitto.org) och anslut till den från din IoT-enhet och serverkod.

> 💁 Tips – som standard tillåter Mosquitto inte anonyma anslutningar (det vill säga anslutningar utan användarnamn och lösenord), och tillåter inte anslutningar utifrån datorn som den körs på.
> Du kan åtgärda detta med en [`mosquitto.conf` konfigurationsfil](https://www.mosquitto.org/man/mosquitto-conf-5.html) med följande innehåll:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Uppgift

[Jämför MQTT med andra kommunikationsprotokoll och redogör för likheter och skillnader](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->