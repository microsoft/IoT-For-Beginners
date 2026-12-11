# Prijunkite įrenginį prie interneto

![Šios pamokos apžvalga, pateikta eskizų forma](../../../../../translated_images/lt/lesson-4.7344e074ea68fa54.webp)

> Eskizą sukūrė [Nitya Narasimhan](https://github.com/nitya). Spustelėkite vaizdą, kad pamatytumėte didesnę jo versiją.

Ši pamoka buvo vedama kaip [„Hello IoT“ serijos dalis](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) per [„Microsoft Reactor“](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Pamoka buvo padalyta į 2 vaizdo įrašus: 1 valandos pamoką ir 1 valandos konsultaciją, kurioje išsamiau aptariamos kai kurios pamokos dalys ir atsakoma į klausimus.

[![4 pamoka: įrenginio prijungimas prie interneto](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![4 pamoka: įrenginio prijungimas prie interneto – konsultacija](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Spustelėkite pirmiau pateiktus vaizdus, kad peržiūrėtumėte vaizdo įrašus

## Viktorina prieš paskaitą

[Viktorina prieš paskaitą](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Įvadas

Raidė **I** IoT santrumpoje reiškia **Internet** – debesijos ryšį ir paslaugas, kurios suteikia daugybę IoT įrenginių funkcijų: nuo prie įrenginio prijungtų jutiklių rodmenų rinkimo iki pranešimų, kuriais valdomos pavaros, siuntimo. IoT įrenginiai paprastai jungiasi prie vienos debesijos IoT paslaugos naudodami standartinį ryšio protokolą, o ši paslauga susiejama su likusia IoT programos dalimi – nuo DI paslaugų, padedančių priimti išmanius sprendimus pagal jūsų duomenis, iki žiniatinklio programų, skirtų valdyti ar teikti ataskaitas.

> 🎓 Iš jutiklių surinkti ir į debesiją siunčiami duomenys vadinami telemetrija.

IoT įrenginiai gali gauti pranešimus iš debesijos. Dažnai pranešimuose būna komandų – tai yra nurodymų atlikti veiksmą įrenginio viduje (pavyzdžiui, paleisti iš naujo arba atnaujinti programinę aparatinę įrangą), arba naudojant pavarą (pavyzdžiui, įjungti šviesą).

Šioje pamokoje pristatomi kai kurie ryšio protokolai, kuriuos IoT įrenginiai gali naudoti prisijungdami prie debesijos, ir duomenų, kuriuos jie gali siųsti arba gauti, tipai. Taip pat praktiškai išbandysite abu dalykus: galėsite valdyti naktinę lemputę internetu ir perkelti šviesos diodo valdymo logiką į vietoje veikiantį „serverio“ kodą.

Šioje pamokoje aptarsime:

* [Ryšio protokolai](#communication-protocols)
* [Pranešimų eilės telemetrijos perdavimo protokolas (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetrija](#telemetry)
* [Komandos](#commands)

## Ryšio protokolai

Yra keletas populiarių ryšio protokolų, kuriuos IoT įrenginiai naudoja bendrauti internetu. Populiariausi paremti publikavimo/prenumeravimo pranešimų siuntimu per tam tikros rūšies tarpinį serverį. IoT įrenginiai prisijungia prie tarpinio serverio, publikuoja telemetriją ir prenumeruoja komandas. Debesijos paslaugos taip pat prisijungia prie tarpinio serverio, prenumeruoja visus telemetrijos pranešimus ir siunčia komandas konkretiems įrenginiams arba įrenginių grupėms.

![IoT įrenginiai prisijungia prie tarpinio serverio, publikuoja telemetriją ir prenumeruoja komandas. Debesijos paslaugos prisijungia prie tarpinio serverio, prenumeruoja visą telemetriją ir siunčia komandas konkretiems įrenginiams.](../../../../../translated_images/lt/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT yra populiariausias IoT įrenginių ryšio protokolas, jis aptariamas šioje pamokoje. Kiti protokolai – AMQP ir HTTP/HTTPS.

## Pranešimų eilės telemetrijos perdavimo protokolas (MQTT)

[MQTT](http://mqtt.org) yra lengvas, atviras standartinis pranešimų siuntimo protokolas, kuriuo galima siųsti pranešimus tarp įrenginių. Jis buvo sukurtas 1999 m. naftotiekiams stebėti, o po 15 metų IBM paskelbė jį atviru standartu.

MQTT naudoja vieną tarpinį serverį ir kelis klientus. Visi klientai prisijungia prie tarpinio serverio, o šis nukreipia pranešimus reikiamiems klientams. Pranešimai nukreipiami pagal pavadintas temas, o ne siunčiami tiesiogiai konkrečiam klientui. Klientas gali publikuoti pranešimą temoje, o visi tą temą prenumeruojantys klientai jį gaus.

![IoT įrenginys, publikuojantis telemetriją /telemetrijos temoje, ir debesijos paslauga, prenumeruojanti šią temą](../../../../../translated_images/lt/mqtt.cbf7f21d9adc3e17.webp)

✅ Pasidomėkite. Jei turite daug IoT įrenginių, kaip užtikrinti, kad jūsų MQTT tarpinis serveris galėtų apdoroti visus pranešimus?

### Prijunkite savo IoT įrenginį prie MQTT

Pirmasis žingsnis, kad naktinę lemputę galėtumėte valdyti internetu, yra prijungti ją prie MQTT tarpinio serverio.

#### Užduotis

Prijunkite įrenginį prie MQTT tarpinio serverio.

Šioje pamokos dalyje prijungsite savo IoT naktinę lemputę prie interneto, kad ją būtų galima valdyti nuotoliniu būdu. Vėliau šioje pamokoje jūsų IoT įrenginys per MQTT nusiųs šviesos lygio telemetrijos pranešimą į viešą MQTT tarpinį serverį. Jį gaus jūsų parašytas serverio kodas. Šis kodas patikrins šviesos lygį ir nusiųs įrenginiui komandą įjungti arba išjungti šviesos diodą.

Tokios sistemos panaudojimo realiame pasaulyje pavyzdys galėtų būti duomenų rinkimas iš kelių šviesos jutiklių prieš įjungiant šviesas vietoje, kur jų daug, pavyzdžiui, stadione. Taip būtų išvengta šviesų įjungimo, jei debesis ar paukštis uždengtų tik vieną jutiklį, o kiti jutikliai rodytų, kad šviesos pakanka.

✅ Kokiose kitose situacijose prieš siunčiant komandas reikėtų įvertinti kelių jutiklių duomenis?

Užuot atlikę šiai užduočiai reikalingą sudėtingą MQTT tarpinio serverio sąranką, galite naudoti viešą bandomąjį serverį, kuriame veikia [„Eclipse Mosquitto“](https://www.mosquitto.org)– atvirojo kodo MQTT tarpinis serveris. Šis bandomasis tarpinis serveris viešai pasiekiamas adresu [test.mosquitto.org](https://test.mosquitto.org)ir jam nereikia susikurti paskyros, todėl tai puikus įrankis MQTT klientams ir serveriams išbandyti.

> 💁 Šis bandomasis tarpinis serveris yra viešas ir nesaugus. Kiekvienas gali klausytis, ką publikuojate, todėl jame nereikėtų siųsti duomenų, kuriuos būtina laikyti privačiais

![Užduoties eigos schema: nuskaitomi ir tikrinami šviesos lygiai, o tada valdomas šviesos diodas](../../../../../translated_images/lt/assignment-1-internet-flow.3256feab5f052fd2.webp)

Atlikite atitinkamame toliau pateiktame žingsnyje nurodytus veiksmus, kad prijungtumėte įrenginį prie MQTT tarpinio serverio:

* [„Arduino“ – „Wio Terminal“](wio-terminal-mqtt.md)
* [Vienplokštis kompiuteris – „Raspberry Pi“/Virtualus IoT įrenginys](single-board-computer-mqtt.md)

### Išsamiau apie MQTT

Temos gali būti hierarchinės, o klientai gali prenumeruoti skirtingus hierarchijos lygius naudodami pakaitos simbolius. Pavyzdžiui, galite siųsti temperatūros telemetrijos pranešimus į `/telemetry/temperature` temą, o drėgmės pranešimus – į `/telemetry/humidity` temą, tada debesijos programoje prenumeruoti `/telemetry/*` temą ir gauti tiek temperatūros, tiek drėgmės telemetrijos pranešimus.

Pranešimus galima siųsti nustačius paslaugos kokybę (QoS), kuri nusako, kokia garantija taikoma pranešimo gavimui.

* Daugiausia vieną kartą – pranešimas išsiunčiamas tik kartą, o klientas ir tarpinis serveris nesiima papildomų veiksmų, kad patvirtintų pristatymą (siųsk ir pamiršk).
* Bent vieną kartą – siuntėjas kelis kartus pakartoja pranešimo siuntimą, kol gauna patvirtinimą (pristatymas su patvirtinimu).
* Tiksliai vieną kartą – siuntėjas ir gavėjas atlieka dviejų etapų rankos paspaudimą, kad būtų užtikrinta, jog gauta tik viena pranešimo kopija (garantuotas pristatymas).

✅ Kokiose situacijose gali reikėti garantuoto pristatymo pranešimo, o ne pranešimo, siunčiamo principu „siųsk ir pamiršk“?

Nors pavadinime yra žodžiai „Message Queueing“ (MQTT santrumpos reikšmė), pranešimų eilių jis iš tikrųjų nepalaiko. Tai reiškia, kad klientui atsijungus ir vėl prisijungus, jis negaus atsijungimo metu siųstų pranešimų, išskyrus tuos, kuriuos jau buvo pradėjęs apdoroti pagal QoS procedūrą. Pranešimams galima nustatyti išsaugojimo vėliavėlę. Jei ji nustatyta, MQTT tarpinis serveris išsaugos paskutinį šia vėliavėle pažymėtą temoje išsiųstą pranešimą ir nusiųs jį vėliau temą prenumeruojantiems klientams. Taip klientai visada gaus naujausią pranešimą.

MQTT taip pat palaiko ryšio palaikymo funkciją, kuri per ilgesnes pertraukas tarp pranešimų patikrina, ar ryšys vis dar veikia.

> 🦟 [„Eclipse Foundation“ projektas „Mosquitto“](https://mosquitto.org) siūlo nemokamą MQTT tarpinį serverį, kurį galite paleisti patys ir išbandyti MQTT, taip pat viešą MQTT tarpinį serverį, kurį galite naudoti savo kodui tikrinti. Jis pasiekiamas adresu [test.mosquitto.org](https://test.mosquitto.org).

MQTT ryšiai gali būti vieši ir atviri arba šifruoti ir apsaugoti naudotojų vardais bei slaptažodžiais arba sertifikatais.

> 💁 MQTT ryšį palaiko TCP/IP – tas pats bazinis tinklo protokolas kaip HTTP, tačiau naudojamas kitas prievadas. MQTT taip pat galite naudoti per žiniatinklio lizdus, kad galėtumėte bendrauti su naršyklėje veikiančiomis žiniatinklio programomis arba tais atvejais, kai užkardos ar kitos tinklo taisyklės blokuoja įprastus MQTT ryšius.

## Telemetrija

Žodis „telemetrija“ kilęs iš graikiškų šaknų, reiškiančių matavimą nuotoliniu būdu. Telemetrija – tai duomenų rinkimas iš jutiklių ir siuntimas į debesiją.

> 💁 Vienas pirmųjų telemetrijos įrenginių buvo išrastas Prancūzijoje 1874 m. Jis laidais realiuoju laiku siuntė orų duomenis ir sniego dangos storį iš Monblano į Paryžių. Tuo metu belaidžių technologijų dar nebuvo.

Prisiminkime išmaniojo termostato pavyzdį iš 1 pamokos.

![Prie interneto prijungtas termostatas su keliais kambarių jutikliais](../../../../../translated_images/lt/telemetry.21e5d8b97649d2eb.webp)

Termostatas turi temperatūros jutiklius telemetrijos duomenims rinkti. Greičiausiai jame būtų įtaisytas vienas temperatūros jutiklis, be to, jis galėtų belaidžiu protokolu, pavyzdžiui, [„Bluetooth Low Energy“](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Jo siunčiamų telemetrijos duomenų pavyzdys:

| Pavadinimas | Reikšmė | Aprašas |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18 °C | Termostate įtaisyto temperatūros jutiklio išmatuota temperatūra |
| `livingroom_temperature` | 19 °C | Nuotolinio temperatūros jutiklio išmatuota temperatūra; jutikliui suteiktas pavadinimas `livingroom` nurodo, kuriame kambaryje jis yra |
| `bedroom_temperature` | 21 °C | Nuotolinio temperatūros jutiklio išmatuota temperatūra; jutikliui suteiktas pavadinimas `bedroom` nurodo, kuriame kambaryje jis yra |

Tada debesijos paslauga gali pasinaudoti šiais telemetrijos duomenimis ir nuspręsti, kokias komandas siųsti šildymui valdyti.

### Siųskite telemetriją iš savo IoT įrenginio

Kitas žingsnis, kad naktinę lemputę galėtumėte valdyti internetu, yra siųsti šviesos lygio telemetrijos duomenis į MQTT tarpinį serverį telemetrijos temoje.

#### Užduotis – siųsti telemetriją iš savo IoT įrenginio

Siųskite šviesos lygio telemetriją į MQTT tarpinį serverį.

Duomenys siunčiami JSON formatu – tai „JavaScript Object Notation“ trumpinys; šis standartas skirtas duomenims tekstu koduoti/rakto ir reikšmės poromis.

✅ Jei dar nesate susidūrę su JSON, daugiau apie jį sužinosite [JSON.org dokumentacijoje](https://www.json.org/).

Atlikite atitinkamame toliau pateiktame žingsnyje nurodytus veiksmus, kad siųstumėte telemetriją iš savo įrenginio į MQTT tarpinį serverį:

* [„Arduino“ – „Wio Terminal“](wio-terminal-telemetry.md)
* [Vienplokštis kompiuteris – „Raspberry Pi“/Virtualus IoT įrenginys](single-board-computer-telemetry.md)

### Gaukite telemetriją iš MQTT tarpinio serverio

Siųsti telemetriją be ją priimančio įrenginio nėra prasmės. Šviesos lygio telemetriją turi priimti kas nors, kas apdoros duomenis. Toks „serverio“ kodas paprastai būtų įdiegtas debesijos paslaugoje kaip didesnės IoT programos dalis, tačiau čia šį kodą paleisite savo kompiuteryje (arba „Pi“ įrenginyje, jei programuojate tiesiog jame). Serverio kodą sudaro „Python“ programa, kuri per MQTT klausosi pranešimų su šviesos lygio duomenimis. Vėliau šioje pamokoje pasirūpinsite, kad ji atsakytų komandiniu pranešimu ir nurodytų įjungti arba išjungti šviesos diodą.

✅ Pasidomėkite: kas nutinka MQTT pranešimams, jei nėra jų klausytojo?

#### Įdiekite „Python“ ir „VS Code“

Jei „Python“ ir „VS Code“ dar neįdiegti jūsų kompiuteryje, turėsite įdiegti abu, kad galėtumėte programuoti serverį. Jei naudojate virtualų IoT įrenginį arba dirbate su „Raspberry Pi“, šį veiksmą galite praleisti, nes šios programos jau turėtų būti įdiegtos ir sukonfigūruotos.

##### Užduotis – įdiegti „Python“ ir „VS Code“

Įdiekite „Python“ ir „VS Code“.

1. Įdiekite „Python“. Instrukcijas rasite [„Python“ atsisiuntimų puslapyje](https://www.python.org/downloads/) apie tai, kaip įdiegti naujausią „Python“ versiją.

1. Įdiekite „Visual Studio Code“ („VS Code“). Tai redaktorius, kurį naudosite „Python“ kodui virtualiam įrenginiui rašyti. Instrukcijas rasite [„VS Code“ dokumentacijoje](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) apie tai, kaip įdiegti „VS Code“.

    > 💁 Šiose pamokose galite naudoti bet kurią jums patinkančią „Python“ IDE ar redaktorių, tačiau instrukcijos bus pateikiamos atsižvelgiant į „VS Code“.

1. Įdiekite „VS Code“ plėtinį „Pylance“. Šis „VS Code“ plėtinys suteikia „Python“ kalbos palaikymą. Instrukcijas rasite [„Pylance“ plėtinio dokumentacijoje](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) apie tai, kaip įdiegti šį plėtinį „VS Code“.

#### Sukonfigūruokite „Python“ virtualiąją aplinką

Viena iš galingų „Python“ funkcijų – galimybė įdiegti [pip paketus](https://pypi.org) – tai kitų žmonių parašyti ir internete paskelbti kodo paketai. „pip“ paketą kompiuteryje galite įdiegti viena komanda, o tada naudoti jį savo kode. Naudosite „pip“, kad įdiegtumėte paketą, skirtą ryšiui per MQTT palaikyti.

Pagal numatytuosius nustatymus įdiegtas paketas pasiekiamas visame kompiuteryje, todėl gali kilti problemų dėl paketų versijų, pavyzdžiui, kai viena programa priklauso nuo vienos paketo versijos, o įdiegus naują versiją kitai programai ji nustoja veikti. Norėdami išspręsti šią problemą, galite naudoti [Python virtualiąją aplinką](https://docs.python.org/3/library/venv.html), kuri iš esmės yra atskirame aplanke esanti Python kopija; įdiegti pip paketai bus įdiegiami tik į tą aplanką.

##### Užduotis – sukonfigūruoti Python virtualiąją aplinką

Sukonfigūruokite Python virtualiąją aplinką ir įdiekite MQTT pip paketus.

1. Terminale arba komandų eilutėje pasirinktoje vietoje paleiskite šią komandą, kad sukurtumėte naują aplanką ir pereitumėte į jį:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Tada paleiskite šią komandą, kad sukurtumėte virtualiąją aplinką aplanke `.venv` aplanke

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Turite aiškiai iškviesti `python3` kad sukurtumėte virtualiąją aplinką, nes gali būti, kad kartu su Python 3 yra įdiegtas ir Python 2 (naujausią versiją). Jei esate įdiegę Python 2, iškvietus `python` bus naudojamas Python 2, o ne Python 3

1. Aktyvinkite virtualiąją aplinką:

    * Windows sistemoje:
        * Jei naudojate komandų eilutę arba komandų eilutę per Windows Terminal, paleiskite:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Jei naudojate PowerShell, paleiskite:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * macOS arba Linux sistemoje paleiskite:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Šias komandas reikia paleisti iš tos pačios vietos, kurioje paleidote virtualiosios aplinkos kūrimo komandą. Niekada nereikės pereiti į aplanką `.venv` ; visada paleiskite aktyvinimo komandą ir visas paketų diegimo ar kodo vykdymo komandas iš aplanko, kuriame buvote kurdami virtualiąją aplinką.

1. Kai virtualioji aplinka bus aktyvinta, numatytoji komanda `python` paleis Python versiją, naudotą virtualiajai aplinkai sukurti. Norėdami sužinoti versiją, paleiskite šią komandą:

    ```sh
    python --version
    ```

    Išvestis bus panaši į šią:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Naudokite šiuo metu palaikomą Python versiją. Paho-MQTT 2 reikia Python 3.7 arba naujesnės versijos. Jei jūsų Python versija per sena, įdiekite palaikomą versiją ir iš naujo sukurkite šią virtualiąją aplinką.

1. Paleiskite šias komandas, kad įdiegtumėte pip paketą, skirtą [Paho-MQTT](https://pypi.org/project/paho-mqtt/), populiariai MQTT bibliotekai.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Šis pip paketas bus įdiegtas tik virtualiojoje aplinkoje ir nebus pasiekiamas už jos ribų.

#### Parašykite serverio kodą

Dabar galima parašyti serverio kodą Python kalba.

##### Užduotis – parašyti serverio kodą

Parašykite serverio kodą.

1. Terminale arba komandų eilutėje, būdami virtualiojoje aplinkoje, paleiskite šią komandą, kad sukurtumėte Python failą, pavadintą `app.py`:

    * Windows sistemoje paleiskite:

        ```cmd
        type nul > app.py
        ```

    * macOS arba Linux sistemoje paleiskite:

        ```cmd
        touch app.py
        ```

1. Atidarykite esamą aplanką VS Code:

    ```sh
    code .
    ```

1. Paleidus VS Code, bus aktyvinta Python virtualioji aplinka. Apie tai bus pranešama apatinėje būsenos juostoje:

    ![VS Code rodoma pasirinkta virtualioji aplinka](../../../../../translated_images/lt/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Jei VS Code terminalas jau veikia paleidžiant VS Code, virtualioji aplinka jame nebus aktyvinta. Paprasčiausia uždaryti terminalą naudojant mygtuką **Uždaryti aktyvų terminalo egzempliorių** :

    ![VS Code mygtukas „Uždaryti aktyvų terminalo egzempliorių“](../../../../../translated_images/lt/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Paleiskite naują VS Code terminalą pasirinkdami *Terminalas –> Naujas terminalas arba paspausdami `` CTRL+` ``. Naujame terminale bus įkelta virtualioji aplinka, o aktyvinimo komanda bus matoma terminale. Virtualiosios aplinkos pavadinimas (`.venv`) taip pat bus rodomas komandų eilutėje:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Atidarykite failą `app.py` VS Code naršyklėje ir įtraukite šį kodą:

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

    Pakeiskite `<ID>` 6-oje eilutėje unikaliu ID, kurį naudojote kurdami savo įrenginio kodą.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. VS Code terminale paleiskite šią komandą, kad paleistumėte Python programą:

    ```sh
    python app.py
    ```

    Programa pradės klausytis pranešimų iš IoT įrenginio.

1. Įsitikinkite, kad jūsų įrenginys veikia ir siunčia telemetrijos pranešimus. Keiskite fizinio arba virtualiojo įrenginio aptinkamą šviesos lygį. Gaunami pranešimai bus rodomi terminale.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Kad failas nightlight-server virtualiojoje aplinkoje gautų siunčiamus pranešimus, turi veikti failas app.py nightlight virtualiojoje aplinkoje.

> 💁 Šį kodą rasite aplanke [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Kaip dažnai reikėtų siųsti telemetrijos duomenis?

Svarstant apie telemetriją svarbu nuspręsti, kaip dažnai matuoti ir siųsti duomenis. Atsakymas – tai priklauso nuo aplinkybių. Dažnai matuodami galite greičiau reaguoti į matavimų pokyčius, tačiau sunaudojate daugiau energijos, daugiau pralaidumo, sugeneruojate daugiau duomenų ir apdorojimui reikia daugiau debesijos išteklių. Matuoti reikia pakankamai dažnai, bet ne per dažnai.

Termostatui matuoti kas kelias minutes tikriausiai visiškai pakanka, nes temperatūra keičiasi ne taip dažnai. Jei matuosite tik kartą per dieną, gali tekti šildyti namus pagal naktinę temperatūrą saulėtos dienos viduryje. O jei matuosite kas sekundę, turėsite tūkstančius nereikalingų pasikartojančių temperatūros matavimų, kurie naudos naudotojų interneto spartą ir pralaidumą (– tai problema žmonėms, turintiems riboto pralaidumo planus), sunaudos daugiau energijos, o tai gali būti problema baterijomis maitinamiems įrenginiams, pavyzdžiui, nuotoliniams jutikliams, ir padidins tiekėjo debesijos skaičiavimo išteklių, naudojamų duomenims apdoroti bei saugoti, kainą.

Jei stebite gamyklos įrenginio duomenis, o jam sugedus gali būti padaryta katastrofiška žala ir prarasta milijonų dolerių pajamų, gali prireikti matuoti kelis kartus per sekundę. Geriau eikvoti pralaidumą, nei praleisti telemetrijos duomenis, rodančius, kad įrenginį reikia sustabdyti ir sutaisyti, kol jis nesugedo.

> 💁 Šiuo atveju galite apsvarstyti galimybę pirmiausia apdoroti telemetriją periferiniame įrenginyje, kad sumažintumėte priklausomybę nuo interneto.

### Ryšio praradimas

Interneto ryšys gali būti nepatikimas, o sutrikimų pasitaiko dažnai. Ką tokiomis aplinkybėmis turėtų daryti IoT įrenginys – prarasti duomenis ar saugoti juos, kol ryšys bus atkurtas? Ir vėlgi, atsakymas priklauso nuo aplinkybių.

Termostato duomenis tikriausiai galima išmesti, kai tik gaunamas naujas temperatūros matavimas. Šildymo sistemai nesvarbu, kad prieš 20 minučių buvo 20,5 °C, jei dabar temperatūra yra 19 °C; šildymą įjungti ar išjungti lemia dabartinė temperatūra.

Įrenginių duomenis galbūt norėsite išsaugoti, ypač jei jie naudojami tendencijoms nustatyti. Yra mašininio mokymosi modelių, kurie gali aptikti duomenų srautų anomalijas, analizuodami nustatyto laikotarpio duomenis (pavyzdžiui, paskutinės valandos) ir pastebėdami anomalijas. Tai dažnai naudojama prognozuojamajai priežiūrai – ieškoma požymių, kad netrukus kažkas gali sugesti, kad būtų galima tai sutaisyti arba pakeisti dar prieš gedimą. Galbūt norėsite, kad būtų siunčiama kiekviena įrenginio telemetrijos reikšmė, kad ją būtų galima apdoroti ir aptikti anomalijas. Taigi, IoT įrenginiui vėl prisijungus, jis išsiųs visus per interneto ryšio sutrikimą sukauptus telemetrijos duomenis.

IoT įrenginių projektuotojai taip pat turėtų apsvarstyti, ar IoT įrenginį galima naudoti nutrūkus interneto ryšiui arba praradus signalą dėl vietovės. Išmanusis termostatas turėtų gebėti priimti tam tikrus ribotus sprendimus dėl šildymo valdymo, jei dėl ryšio sutrikimo negali siųsti telemetrijos duomenų į debesiją.

[![Šis „Ferrari“ buvo sugadintas, nes kažkas bandė jį atnaujinti požeminiame garaže, kur nėra mobiliojo ryšio](../../../../../translated_images/lt/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Kad MQTT galėtų veikti nutrūkus ryšiui, įrenginio ir serverio kodas turės pasirūpinti pranešimų pristatymu, jei to reikia, pavyzdžiui, reikalauti, kad į kiekvieną išsiųstą pranešimą būtų atsakyta papildomais pranešimais atsakymų temoje, o negavus atsakymo pranešimai būtų rankiniu būdu įtraukiami į eilę ir išsiunčiami vėliau.

## Komandos

Komandos – tai debesijos įrenginiui siunčiami pranešimai, nurodantys jam ką nors atlikti. Dažniausiai tai reiškia, kad per vykdiklį pateikiama kokia nors išvestis, tačiau tai gali būti ir pačiam įrenginiui skirta instrukcija, pavyzdžiui, paleisti iš naujo arba surinkti papildomų telemetrijos duomenų ir pateikti juos kaip atsakymą į komandą.

![Prie interneto prijungtas termostatas gauna komandą įjungti šildymą](../../../../../translated_images/lt/commands.d6c06bbbb3a02cce.webp)

Termostatas gali gauti iš debesijos komandą įjungti šildymą. Remdamasi visų jutiklių telemetrijos duomenimis, debesijos tarnyba gali nuspręsti, kad šildymas turi būti įjungtas, ir tada ji siunčia atitinkamą komandą.

### Siųskite komandas į MQTT tarpininką

Kitas mūsų internetu valdomo naktinio žibinto kūrimo žingsnis – serverio kodu išsiųsti IoT įrenginiui komandą, kuri pagal jo aptinkamą šviesos lygį valdytų šviesą.

1. Atidarykite serverio kodą VS Code

1. Po deklaracijos pridėkite šią eilutę `client_telemetry_topic` kad nurodytumėte temą, į kurią bus siunčiamos komandos:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Funkcijos pabaigoje pridėkite šį kodą `handle_telemetry` :

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Taip į komandų temą siunčiamas JSON pranešimas, kurio reikšmė `led_on` nustatoma kaip true arba false, atsižvelgiant į tai, ar šviesos lygis mažesnis nei 300. Jei šviesos lygis mažesnis nei 300, siunčiama true ir įrenginiui nurodoma įjungti LED.

1. Paleiskite kodą kaip anksčiau

1. Keiskite fizinio arba virtualiojo įrenginio aptinkamą šviesos lygį. Gaunami pranešimai ir siunčiamos komandos bus rodomi terminale:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Telemetrija ir komandos siunčiamos po vieną į bendrą temą. Tai reiškia, kad kelių įrenginių telemetrija bus rodoma toje pačioje telemetrijos temoje, o keliems įrenginiams skirtos komandos – toje pačioje komandų temoje. Jei norėtumėte siųsti komandą konkrečiam įrenginiui, galėtumėte naudoti kelias temas, pavadintas pagal unikalų įrenginio ID, pavyzdžiui, `/commands/device1`, `/commands/device2`. Taip įrenginys galėtų klausytis tik jam skirtų pranešimų.

> 💁 Šį kodą rasite aplanke [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Apdorokite IoT įrenginio komandas

Dabar, kai serveris siunčia komandas, galite įtraukti į IoT įrenginį kodą, kuris jas apdoros ir valdys LED.

Norėdami klausytis MQTT tarpininko komandų, atlikite atitinkamą toliau nurodytą veiksmą:

* [Arduino – Wio Terminal](wio-terminal-commands.md)
* [Vienos plokštės kompiuteris – Raspberry Pi/Virtualusis IoT įrenginys](single-board-computer-commands.md)

Parašę ir paleidę šį kodą, išbandykite, kaip keičiasi šviesos lygis. Stebėkite serverio ir įrenginio išvestį bei LED, keisdami šviesos lygį.

### Ryšio praradimas

Ką turėtų daryti debesijos tarnyba, jei jai reikia išsiųsti komandą neprisijungusiam IoT įrenginiui? Ir vėlgi, atsakymas priklauso nuo aplinkybių.

Jei naujausia komanda pakeičia ankstesnę, ankstesnių komandų tikriausiai galima nepaisyti. Jei debesijos tarnyba siunčia komandą įjungti šildymą, o vėliau – komandą jį išjungti, įjungimo komandos galima nepaisyti ir jos pakartotinai nesiųsti.

Jei komandos turi būti apdorojamos nuosekliai, pavyzdžiui, pirmiausia pakelti roboto ranką, o tada uždaryti griebtuvą, atkūrus ryšį jos turi būti siunčiamos iš eilės.

✅ Kaip įrenginio arba serverio kodas galėtų užtikrinti, kad prireikus komandos per MQTT visada būtų siunčiamos ir apdorojamos iš eilės?

---

## 🚀 Iššūkis

Per paskutines tris pamokas teko išvardyti kuo daugiau jūsų namuose, mokykloje ar darbovietėje esančių IoT įrenginių, nuspręsti, ar jie sukurti naudojant mikrovaldiklius, vienos plokštės kompiuterius, ar jų derinį, ir pagalvoti, kokius jutiklius bei vykdiklius jie naudoja.

Pagalvokite, kokius pranešimus šie įrenginiai galėtų siųsti arba gauti. Kokią telemetriją jie siunčia? Kokius pranešimus ar komandas gali gauti? Ar manote, kad jie yra saugūs?

## Testas po paskaitos

[Testas po paskaitos](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Apžvalga ir savarankiškas mokymasis

Daugiau apie MQTT skaitykite [„MQTT“ Vikipedijos puslapyje](https://wikipedia.org/wiki/MQTT).

Pabandykite patys paleisti MQTT brokerį naudodami [Mosquitto](https://www.mosquitto.org) ir prisijunkite prie jo iš savo IoT įrenginio bei serverio kodo.

> 💁 Patarimas – pagal numatytuosius nustatymus „Mosquitto“ neleidžia anonimiškai prisijungti (t. y. prisijungti nenurodžius naudotojo vardo ir slaptažodžio), taip pat neleidžia prisijungti iš už kompiuterio, kuriame jis veikia, ribų.
> Tai galite išspręsti naudodami [`mosquitto.conf` konfigūracijos failą](https://www.mosquitto.org/man/mosquitto-conf-5.html) su šia konfigūracija:
>
> ```sh
> listener 1883 0.0.0.0
> allow_anonymous true
> ```

## Užduotis

[Palyginkite MQTT su kitais ryšio protokolais ir aptarkite jų skirtumus](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->