# Prijunkite įrenginį prie interneto

![Scheminė šios pamokos apžvalga](../../../../../translated_images/lt/lesson-4.7344e074ea68fa54.webp)

> Scheminę apžvalgą sukūrė [Nitya Narasimhan](https://github.com/nitya). Spustelėkite paveikslėlį, kad pamatytumėte didesnę versiją.

Ši pamoka buvo vedama kaip dalis [„Hello IoT“ serijos](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) iš [„Microsoft Reactor“](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Pamoka buvo pateikta dviejuose vaizdo įrašuose: 1 valandos pamoka ir 1 valandos konsultacija, kurioje išsamiau aptartos kai kurios pamokos dalys ir atsakyta į klausimus.

[![4 pamoka. Prijunkite įrenginį prie interneto](https://img.youtube.com/vi/O4dd172mZhs/0.jpg)](https://youtu.be/O4dd172mZhs)

[![4 pamoka. Prijunkite įrenginį prie interneto – konsultacija](https://img.youtube.com/vi/j-cVCzRDE2Q/0.jpg)](https://youtu.be/j-cVCzRDE2Q)

> 🎥 Spustelėkite aukščiau esančius paveikslėlius, kad peržiūrėtumėte vaizdo įrašus

## Testas prieš pamoką

[Testas prieš pamoką](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/7)

## Įvadas

IoT pavadinimo **I** reiškia **Internet** – debesijos ryšys ir paslaugos, įgalinančios daugelį IoT įrenginių funkcijų: nuo prie įrenginio prijungtų jutiklių duomenų rinkimo iki pranešimų siuntimo pavaroms valdyti. IoT įrenginiai paprastai jungiasi prie vienos debesijos IoT paslaugos naudodami standartinį ryšio protokolą, o ta paslauga susiejama su likusia IoT programos dalimi – nuo DI paslaugų, padedančių priimti išmanius sprendimus remiantis jūsų duomenimis, iki žiniatinklio programų, skirtų valdymui ar ataskaitoms.

> 🎓 Iš jutiklių surinkti ir į debesiją siunčiami duomenys vadinami telemetrija.

IoT įrenginiai gali gauti pranešimus iš debesijos. Dažnai pranešimuose būna komandų – tai nurodymai atlikti veiksmą įrenginyje (pavyzdžiui, paleisti iš naujo arba atnaujinti programinę aparatinę įrangą), arba naudojant pavarą (pavyzdžiui, įjungti šviesą).

Šioje pamokoje pristatomi keli ryšio protokolai, kuriais IoT įrenginiai gali prisijungti prie debesijos, ir duomenų, kuriuos jie gali siųsti ar gauti, tipai. Taip pat praktiškai išbandysite abu dalykus: pridėsite prie naktinės lemputės valdymą internetu, o šviesos diodo valdymo logiką perkelsite į vietoje veikiantį „serverio“ kodą.

Šioje pamokoje aptarsime:

* [Ryšio protokolai](#communication-protocols)
* [Pranešimų eilės telemetrijos transportas (MQTT)](#message-queueing-telemetry-transport-mqtt)
* [Telemetrija](#telemetry)
* [Komandos](#commands)

## Ryšio protokolai

IoT įrenginiai ryšiui su internetu naudoja įvairius populiarius ryšio protokolus. Populiariausi iš jų paremti pranešimų publikavimo/ir prenumeravimo modeliu, kuriame naudojamas tam tikros rūšies tarpininkas. IoT įrenginiai prisijungia prie tarpininko, publikuoja telemetriją ir prenumeruoja komandas. Debesijos paslaugos taip pat prisijungia prie tarpininko, prenumeruoja visus telemetrijos pranešimus ir publikuoja komandas konkretiems įrenginiams arba jų grupėms.

![IoT įrenginiai prisijungia prie tarpininko, publikuoja telemetriją ir prenumeruoja komandas. Debesijos paslaugos prisijungia prie tarpininko, prenumeruoja visą telemetriją ir siunčia komandas konkretiems įrenginiams.](../../../../../translated_images/lt/pub-sub.7c7ed43fe9fd15d4.webp)

MQTT yra populiariausias IoT įrenginių ryšio protokolas, jis aptariamas šioje pamokoje. Kiti protokolai: AMQP ir HTTP/HTTPS.

## Pranešimų eilės telemetrijos transportas (MQTT)

[MQTT](http://mqtt.org) yra lengvas, atviras standartinis pranešimų protokolas, kuriuo galima siųsti pranešimus tarp įrenginių. Jis buvo sukurtas 1999 m. naftotiekiams stebėti, o po 15 metų IBM paskelbė jį atviru standartu.

MQTT naudoja vieną tarpininką ir kelis klientus. Visi klientai prisijungia prie tarpininko, o šis nukreipia pranešimus atitinkamiems klientams. Pranešimai nukreipiami pagal pavadintas temas, o ne siunčiami tiesiogiai konkrečiam klientui. Klientas gali publikuoti pranešimą tema, o visi tą temą prenumeruojantys klientai jį gaus.

![IoT įrenginys publikuoja telemetriją /telemetrijos tema, o debesijos paslauga ją prenumeruoja](../../../../../translated_images/lt/mqtt.cbf7f21d9adc3e17.webp)

✅ Pasidomėkite: kaip užtikrinti, kad MQTT tarpininkas galėtų apdoroti visus pranešimus, jei turite daug IoT įrenginių?

### Prijunkite IoT įrenginį prie MQTT

Pirmasis žingsnis, norint prie naktinės lemputės pridėti valdymą internetu, yra prijungti ją prie MQTT tarpininko.

#### Užduotis

Prijunkite įrenginį prie MQTT tarpininko.

Šioje pamokos dalyje prijungsite IoT naktinę lemputę prie interneto, kad ją būtų galima valdyti nuotoliniu būdu. Vėliau pamokoje jūsų IoT įrenginys MQTT ryšiu siųs šviesos lygio telemetrijos pranešimą į viešą MQTT tarpininką, o jūsų parašytas serverio kodas jį gaus. Šis kodas patikrins šviesos lygį ir išsiųs įrenginiui komandos pranešimą, nurodantį įjungti arba išjungti šviesos diodą.

Tokio sprendimo pavyzdys realiame pasaulyje galėtų būti duomenų rinkimas iš kelių šviesos jutiklių prieš įjungiant šviesas vietoje, kur jų daug, pavyzdžiui, stadione. Taip būtų galima išvengti šviesų įjungimo, jei debesis ar paukštis uždengtų tik vieną jutiklį, o kiti jutikliai vis dar fiksuotų pakankamą šviesos kiekį.

✅ Kokiose kitose situacijose, prieš siunčiant komandas, reikėtų įvertinti kelių jutiklių duomenis?

Užuot atlikdami šią užduotį ir rūpinęsi MQTT tarpininko nustatymo sudėtingumu, galite naudoti viešą bandomąjį serverį, kuriame veikia [„Eclipse Mosquitto“](https://www.mosquitto.org), atvirojo kodo MQTT tarpininkas. Šis bandomasis tarpininkas viešai pasiekiamas adresu [test.mosquitto.org](https://test.mosquitto.org), o paskyros kurti nereikia, todėl tai puikus įrankis MQTT klientams ir serveriams išbandyti.

> 💁 Šis bandomasis tarpininkas yra viešas ir neapsaugotas. Kiti gali klausytis, ką publikuojate, todėl nenaudokite jo duomenims, kuriuos reikia laikyti privačiais.

![Užduoties schema: nuskaitomi ir tikrinami šviesos lygiai, o tada valdomas šviesos diodas](../../../../../translated_images/lt/assignment-1-internet-flow.3256feab5f052fd2.webp)

Norėdami prijungti įrenginį prie MQTT tarpininko, atlikite atitinkamą toliau pateiktą veiksmų seką:

* [„Arduino“ – „Wio Terminal“](wio-terminal-mqtt.md)
* [Vienplatis kompiuteris – „Raspberry Pi“/Virtualus IoT įrenginys](single-board-computer-mqtt.md)

### Išsamiau apie MQTT

Temos gali būti hierarchinės, o klientai gali prenumeruoti skirtingus hierarchijos lygius naudodami pakaitos simbolius. Pavyzdžiui, galite siųsti temperatūros telemetrijos pranešimus į `/telemetry/temperature` temą, o drėgmės pranešimus – į `/telemetry/humidity` temą, tada debesijos programoje prenumeruoti `/telemetry/*` temą ir gauti tiek temperatūros, tiek drėgmės telemetrijos pranešimus.

Pranešimai gali būti siunčiami nurodant paslaugos kokybę (QoS), kuri apibrėžia, kokia garantija taikoma pranešimo gavimui.

* Daugiausia vieną kartą – pranešimas siunčiamas tik vieną kartą, o klientas ir tarpininkas nesiima papildomų veiksmų pristatymui patvirtinti (siųsti ir pamiršti).
* Bent vieną kartą – siuntėjas kelis kartus pakartoja pranešimo siuntimą, kol gauna patvirtinimą (pristatymas patvirtinamas).
* Tiksliai vieną kartą – siuntėjas ir gavėjas atlieka dviejų etapų pasikeitimą pranešimais, kad būtų užtikrinta, jog gauta tik viena pranešimo kopija (garantuotas pristatymas).

✅ Kokiose situacijose gali prireikti garantuoto pristatymo pranešimo, o ne pranešimo, kuris siunčiamas ir pamirštamas?

Nors pavadinime yra žodžiai „pranešimų eilės“ (MQTT raidės), pranešimų eilių protokolas iš tikrųjų nepalaiko. Tai reiškia, kad klientui atsijungus ir vėl prisijungus, jis negaus atsijungimo metu siųstų pranešimų, išskyrus tuos, kuriuos jau buvo pradėjęs apdoroti naudodamas QoS procesą. Pranešimams galima nustatyti išsaugojimo vėliavėlę. Jei ji nustatyta, MQTT tarpininkas išsaugos paskutinį šia vėliavėle pažymėtą tema siųstą pranešimą ir nusiųs jį visiems klientams, kurie vėliau prenumeruos tą temą. Taip klientai visada gaus naujausią pranešimą.

MQTT taip pat palaiko ryšio palaikymo funkciją, kuri tikrina, ar ryšys nenutrūko per ilgas pertraukas tarp pranešimų.

> 🦟 [„Eclipse Foundation“ „Mosquitto“](https://mosquitto.org) siūlo nemokamą MQTT tarpininką, kurį galite paleisti patys ir eksperimentuoti su MQTT, taip pat viešą MQTT tarpininką kodui išbandyti, pasiekiamą adresu [test.mosquitto.org](https://test.mosquitto.org).

MQTT ryšiai gali būti vieši ir atviri arba šifruoti ir apsaugoti naudotojų vardais, slaptažodžiais ar sertifikatais.

> 💁 MQTT ryšys perduodamas per TCP/IP – tą patį pagrindinį tinklo protokolą, kaip ir HTTP, tačiau kitu prievadu. MQTT taip pat galima naudoti per žiniatinklio lizdus, kad būtų galima komunikuoti su naršyklėje veikiančiomis žiniatinklio programomis arba tais atvejais, kai užkardos ar kitos tinklo taisyklės blokuoja įprastus MQTT ryšius.

## Telemetrija

Žodis „telemetrija“ kilęs iš graikų kalbos šaknų, reiškiančių matavimą nuotoliniu būdu. Telemetrija – tai duomenų rinkimas iš jutiklių ir siuntimas į debesiją.

> 💁 Vienas iš pirmųjų telemetrijos įrenginių buvo išrastas Prancūzijoje 1874 m. Jis realiuoju laiku siuntė oro sąlygų ir sniego gylio duomenis iš Monblano į Paryžių. Buvo naudojami fiziniai laidai, nes tuo metu belaidžių technologijų dar nebuvo.

Grįžkime prie 1 pamokoje pateikto išmaniojo termostato pavyzdžio.

![Prie interneto prijungtas termostatas su keliais kambarių jutikliais](../../../../../translated_images/lt/telemetry.21e5d8b97649d2eb.webp)

Termostate yra temperatūros jutikliai telemetrijos duomenims rinkti. Greičiausiai jame būtų įmontuotas vienas temperatūros jutiklis, be to, jis galėtų prisijungti prie kelių išorinių temperatūros jutiklių naudodamas belaidį protokolą, pavyzdžiui, [„Bluetooth Low Energy“](https://wikipedia.org/wiki/Bluetooth_Low_Energy) (BLE).

Galimas jo siunčiamų telemetrijos duomenų pavyzdys:

| Pavadinimas | Reikšmė | Aprašas |
| ---- | ----- | ----------- |
| `thermostat_temperature` | 18 °C | Termostato įmontuoto temperatūros jutiklio išmatuota temperatūra |
| `livingroom_temperature` | 19 °C | Nuotolinio temperatūros jutiklio išmatuota temperatūra; jutikliui suteiktas pavadinimas `livingroom` pagal kambario, kuriame jis yra, pavadinimą |
| `bedroom_temperature` | 21 °C | Nuotolinio temperatūros jutiklio išmatuota temperatūra; jutikliui suteiktas pavadinimas `bedroom` pagal kambario, kuriame jis yra, pavadinimą |

Tada debesijos paslauga gali naudoti šiuos telemetrijos duomenis ir nuspręsti, kokias komandas siųsti šildymui valdyti.

### Siųskite telemetriją iš IoT įrenginio

Kitas žingsnis, norint prie naktinės lemputės pridėti valdymą internetu, yra šviesos lygio telemetrijos siuntimas MQTT tarpininkui telemetrijos tema.

#### Užduotis – siųskite telemetriją iš IoT įrenginio

Siųskite šviesos lygio telemetriją MQTT tarpininkui.

Duomenys siunčiami JSON formatu. JSON yra „JavaScript Object Notation“ santrumpa – tai standartas, skirtas duomenims koduoti tekstu naudojant rakto/reikšmės poras.

✅ Jei dar nesate susidūrę su JSON, daugiau apie jį sužinosite [JSON.org dokumentacijoje](https://www.json.org/).

Norėdami siųsti telemetriją iš įrenginio MQTT tarpininkui, atlikite atitinkamą toliau pateiktą veiksmų seką:

* [„Arduino“ – „Wio Terminal“](wio-terminal-telemetry.md)
* [Vienplatis kompiuteris – „Raspberry Pi“/Virtualus IoT įrenginys](single-board-computer-telemetry.md)

### Gaukite telemetriją iš MQTT tarpininko

Nėra prasmės siųsti telemetriją, jei kitoje pusėje nėra kam jos klausytis. Šviesos lygio telemetrijos turi klausytis kažkas, kas apdorotų duomenis. Tokio tipo „serverio“ kodą galėtumėte įdiegti debesijos paslaugoje kaip didesnės IoT programos dalį, tačiau šiuo atveju kodą paleisite vietoje, savo kompiuteryje (arba „Pi“ įrenginyje, jei kodą rašote tiesiog jame). Serverio kodą sudaro Python programa, kuri klausosi MQTT siunčiamų šviesos lygio telemetrijos pranešimų. Vėliau šioje pamokoje priversite ją atsakyti komandos pranešimu, nurodančiu įjungti arba išjungti šviesos diodą.

✅ Pasidomėkite: kas nutinka MQTT pranešimams, jei nėra jų klausančio kliento?

#### Įdiekite Python ir VS Code

Jei Python ir VS Code dar neįdiegti jūsų kompiuteryje, turėsite įdiegti juos abu, kad galėtumėte programuoti serverį. Jei naudojate virtualų IoT įrenginį arba dirbate su „Raspberry Pi“, šį veiksmą galite praleisti, nes šios programos ten jau turėtų būti įdiegtos ir sukonfigūruotos.

##### Užduotis – įdiekite Python ir VS Code

Įdiekite Python ir VS Code.

1. Įdiekite Python. Žr. [Python atsisiuntimų puslapį](https://www.python.org/downloads/) ir sužinokite, kaip įdiegti naujausią Python versiją.

1. Įdiekite „Visual Studio Code“ (VS Code). Tai redaktorius, kurį naudosite virtualaus įrenginio kodui Python kalba rašyti. Žr. [VS Code dokumentaciją](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn) ir sužinokite, kaip įdiegti VS Code.

    > 💁 Jei turite mėgstamą įrankį, šiose pamokose galite naudoti bet kurią Python IDE ar redaktorių, tačiau instrukcijos bus pateikiamos remiantis VS Code naudojimu.

1. Įdiekite VS Code plėtinį „Pylance“. Šis VS Code plėtinys suteikia Python kalbos palaikymą. Žr. [„Pylance“ plėtinio dokumentaciją](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-python.vscode-pylance) ir sužinokite, kaip įdiegti šį VS Code plėtinį.

#### Sukonfigūruokite Python virtualiąją aplinką

Viena iš galingų Python funkcijų – galimybė įdiegti [pip paketus](https://pypi.org) – kitų žmonių parašytus ir internete paskelbtus kodo paketus. Viena komanda galite įdiegti pip paketą kompiuteryje ir naudoti jį savo kode. Naudosite pip paketui, skirtam MQTT ryšiui palaikyti, įdiegti.

Pagal numatytuosius nustatymus įdiegus paketą, jis pasiekiamas visame kompiuteryje, todėl gali kilti problemų dėl paketų versijų – pavyzdžiui, viena programa gali priklausyti nuo vienos paketo versijos, kuri nustoja veikti įdiegus naują versiją kitai programai. Norėdami išvengti šios problemos, galite naudoti [„Python“ virtualiąją aplinką](https://docs.python.org/3/library/venv.html), t. y. „Python“ kopiją atskirame aplanke. Įdiegus pip paketus, jie bus įdiegti tik tame aplanke.

##### Užduotis – sukonfigūruoti „Python“ virtualiąją aplinką

Sukonfigūruokite „Python“ virtualiąją aplinką ir įdiekite MQTT pip paketus.

1. Terminale arba komandų eilutėje pasirinktoje vietoje paleiskite šią komandą, kad sukurtumėte naują aplanką ir pereitumėte į jį:

    ```sh
    mkdir nightlight-server
    cd nightlight-server
    ```

1. Dabar paleiskite šią komandą, kad aplanke sukurtumėte virtualiąją aplinką `.venv` aplanke

    ```sh
    python3 -m venv .venv
    ```

    > 💁 Norėdami sukurti virtualiąją aplinką, turite aiškiai iškviesti `python3` tam atvejui, jei greta „Python 3“ būtų įdiegta ir „Python 2“ (naujausią versiją). Jei įdiegta „Python 2“, iškvietus `python` bus naudojama „Python 2“, o ne „Python 3“

1. Suaktyvinkite virtualiąją aplinką:

    * „Windows“ sistemoje:
        * Jei naudojate komandų eilutę arba komandų eilutę „Windows Terminal“ lange, paleiskite:

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * Jei naudojate „PowerShell“, paleiskite:

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * „macOS“ arba „Linux“ sistemoje paleiskite:

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 Šias komandas reikia vykdyti iš tos pačios vietos, kurioje paleidote virtualiajai aplinkai sukurti skirtą komandą. Niekada nereikės pereiti į `.venv` aplanką – visada paleiskite suaktyvinimo komandą ir visas paketų diegimo arba kodo vykdymo komandas iš aplanko, kuriame sukūrėte virtualiąją aplinką.

1. Suaktyvinus virtualiąją aplinką, numatytoji komanda `python` paleis „Python“ versiją, kuri buvo naudojama virtualiajai aplinkai sukurti. Paleiskite šią komandą, kad sužinotumėte versiją:

    ```sh
    python --version
    ```

    Rezultatas bus panašus į šį:

    ```output
    (.venv) ➜  nightlight-server python --version
    Python 3.9.1
    ```

    > 💁 Naudokite šiuo metu palaikomą „Python“ versiją. „Paho-MQTT 2“ reikia „Python 3.7“ arba naujesnės versijos. Jei jūsų „Python“ versija per sena, įdiekite palaikomą versiją ir iš naujo sukurkite šią virtualiąją aplinką.

1. Paleiskite šias komandas, kad įdiegtumėte pip paketą [„Paho-MQTT“](https://pypi.org/project/paho-mqtt/), populiarią MQTT biblioteką.

    ```sh
    pip install "paho-mqtt>=2.1,<3"
    ```

    Šis pip paketas bus įdiegtas tik virtualiojoje aplinkoje ir už jos ribų nebus pasiekiamas.

#### Parašykite serverio kodą

Dabar serverio kodą galima parašyti „Python“ kalba.

##### Užduotis – parašyti serverio kodą

Parašykite serverio kodą.

1. Terminale arba komandų eilutėje, būdami virtualiojoje aplinkoje, paleiskite šią komandą ir sukurkite „Python“ failą, pavadintą `app.py`:

    * „Windows“ sistemoje paleiskite:

        ```cmd
        type nul > app.py
        ```

    * „macOS“ arba „Linux“ sistemoje paleiskite:

        ```cmd
        touch app.py
        ```

1. Atidarykite dabartinį aplanką naudodami „VS Code“:

    ```sh
    code .
    ```

1. Paleidus „VS Code“, bus suaktyvinta „Python“ virtualioji aplinka. Apie tai bus pranešta apatinėje būsenos juostoje:

    ![„VS Code“ su pasirinkta virtualiąja aplinka](../../../../../translated_images/lt/vscode-virtual-env.8ba42e04c3d533cf.webp)

1. Jei paleidžiant „VS Code“ jo terminalas jau veikia, virtualioji aplinka jame nebus suaktyvinta. Paprasčiausia terminalą uždaryti naudojant mygtuką **Uždaryti aktyvų terminalo egzempliorių** :

    ![„VS Code“ mygtukas „Uždaryti aktyvų terminalo egzempliorių“](../../../../../translated_images/lt/vscode-kill-terminal.1cc4de7c6f25ee08.webp)

1. Paleiskite naują „VS Code“ terminalą pasirinkę *Terminalas –> Naujas terminalas arba paspaudę `` CTRL+` ``. Naujame terminale bus įkelta virtualioji aplinka, o jos suaktyvinimo komanda bus rodoma terminale. Virtualiosios aplinkos pavadinimas (`.venv`) taip pat bus rodomas komandų eilutėje:

    ```output
    ➜  nightlight-server source .venv/bin/activate
    (.venv) ➜  nightlight 
    ```

1. Atidarykite failą `app.py` „VS Code“ naršyklėje ir pridėkite šį kodą:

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

    Pakeiskite `<ID>` 6 eilutėje unikaliu ID, kurį naudojote kurdami įrenginio kodą.

    ⚠️ This **must** be the same ID that you used on your device, or the server code won't subscribe or publish to the right topic.

    This code creates an MQTT client with a unique name using Paho's version 2 callback API, and connects to the *test.mosquitto.org* broker. The `client_id` keyword keeps the client name separate from the callback API version. It then starts a processing loop that runs on a background thread listening for messages on any subscribed topics.

    The client then subscribes to messages on the telemetry topic, and defines a function that is called when a message is received. When a telemetry message is received, the `handle_telemetry` function is called, printing the message received to the console.

    Finally an infinite loop keeps the application running. The MQTT client is listening to messages on a background thread and runs all the time the main application is running.

1. „VS Code“ terminale paleiskite šią komandą, kad paleistumėte „Python“ programą:

    ```sh
    python app.py
    ```

    Programa pradės klausytis pranešimų iš IoT įrenginio.

1. Įsitikinkite, kad įrenginys veikia ir siunčia telemetrijos pranešimus. Pakeiskite fizinio arba virtualiojo įrenginio aptinkamą apšvietimo lygį. Gaunami pranešimai bus išvedami į terminalą.

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Message received: {'light': 400}
    ```

    Kad failas app.py iš nightlight-server virtualiosios aplinkos gautų siunčiamus pranešimus, turi veikti failas app.py iš nightlight virtualiosios aplinkos.

> 💁 Šį kodą rasite aplanke [code-server/server](../../../../../1-getting-started/lessons/4-connect-internet/code-server/server) .

### Kaip dažnai reikėtų siųsti telemetrijos duomenis?

Svarbu apsvarstyti, kaip dažnai matuoti ir siųsti telemetrijos duomenis. Atsakymas – tai priklauso nuo aplinkybių. Dažnai matuodami galėsite greičiau reaguoti į pokyčius, tačiau sunaudosite daugiau energijos ir pralaidumo, sugeneruosite daugiau duomenų, o jiems apdoroti reikės daugiau debesijos išteklių. Matuoti reikia pakankamai dažnai, bet ne per dažnai.

Termostato temperatūrą tikriausiai visiškai pakanka matuoti kas kelias minutes, nes ji nesikeičia taip dažnai. Jei matuosite tik kartą per dieną, galite pradėti šildyti namus pagal nakties temperatūrą vidury saulėtos dienos. Kita vertus, matuojant kas sekundę bus sugeneruota tūkstančiai bereikalingų pasikartojančių temperatūros matavimų, kurie naudos naudotojų interneto ryšio greitį ir pralaidumą (– tai gali kelti problemų žmonėms, turintiems riboto pralaidumo planus), be to, bus naudojama daugiau energijos, o tai gali būti problema baterijomis maitinamiems įrenginiams, pvz., nuotoliniams jutikliams, ir padidės debesijos paslaugų teikėjo skaičiavimo išteklių, naudojamų duomenims apdoroti bei saugoti, kaina.

Jei stebite gamyklos įrenginio, kurio gedimas galėtų sukelti katastrofišką žalą ir milijonų dolerių nuostolius, duomenis, gali prireikti matuoti kelis kartus per sekundę. Geriau eikvoti pralaidumą, nei praleisti telemetrijos duomenis, rodančius, kad įrenginį reikia sustabdyti ir sutaisyti, kol jis nesugedo.

> 💁 Tokiu atveju galite apsvarstyti galimybę naudoti briauninį įrenginį telemetrijos duomenims iš pradžių apdoroti ir taip sumažinti priklausomybę nuo interneto.

### Ryšio nutrūkimas

Interneto ryšys gali būti nepatikimas, o sutrikimų pasitaiko dažnai. Ką tokiomis aplinkybėmis turėtų daryti IoT įrenginys – prarasti duomenis ar saugoti juos, kol ryšys bus atkurtas? Vėlgi, atsakymas priklauso nuo aplinkybių.

Termostato duomenis tikriausiai galima prarasti, kai tik atliekamas naujas temperatūros matavimas. Šildymo sistemai nesvarbu, kad prieš 20 minučių buvo 20,5 °C, jei dabar yra 19 °C – įjungti ar išjungti šildymą lemia dabartinė temperatūra.

Įrenginių duomenis galbūt norėsite išsaugoti, ypač jei jie naudojami tendencijoms nustatyti. Yra mašininio mokymosi modelių, kurie, nagrinėdami apibrėžto laikotarpio duomenis, gali aptikti duomenų srautų anomalijas (– pavyzdžiui, per pastarąją valandą surinktus duomenis) ir nustatyti neįprastus duomenis. Tai dažnai naudojama nuspėjamajai priežiūrai, ieškant požymių, kad kažkas netrukus gali sugesti, kad būtų galima sutaisyti arba pakeisti įrenginį dar prieš gedimą. Galbūt norėsite siųsti apdoroti visus įrenginio telemetrijos duomenis ir aptikti anomalijas, todėl vėl prisijungęs IoT įrenginys išsiųs visus per interneto ryšio sutrikimą sukauptus telemetrijos duomenis.

IoT įrenginių kūrėjai taip pat turėtų apsvarstyti, ar IoT įrenginį galima naudoti nutrūkus interneto ryšiui arba dėl vietovės praradus signalą. Išmanusis termostatas turėtų gebėti priimti kai kuriuos ribotus sprendimus šildymui valdyti, jei dėl ryšio sutrikimo negali siųsti telemetrijos duomenų į debesiją.

[![Šis „Ferrari“ tapo nebeveikiantis, nes kažkas bandė jį atnaujinti po žeme, kur nėra mobiliojo ryšio](../../../../../translated_images/lt/bricked-car.dc38f8efadc6c59d.webp)](https://twitter.com/internetofshit/status/1315736960082808832)

Kad MQTT galėtų susidoroti su ryšio nutrūkimu, įrenginio ir serverio kodas turi užtikrinti pranešimų pristatymą, jei to reikia, pavyzdžiui, reikalaujant, kad į kiekvieną išsiųstą pranešimą būtų atsakyta papildomu pranešimu atsakymų temoje. Jei atsakymo nėra, pranešimai rankiniu būdu įtraukiami į eilę ir pakartotinai siunčiami vėliau.

## Komandos

Komandos – tai debesijos į įrenginį siunčiami pranešimai, nurodantys jam atlikti tam tikrą veiksmą. Dažniausiai tai reiškia, kad per vykdiklį pateikiama tam tikra išvestis, tačiau tai gali būti ir nurodymas pačiam įrenginiui, pavyzdžiui, paleisti iš naujo arba surinkti papildomų telemetrijos duomenų ir grąžinti juos kaip atsakymą į komandą.

![Prie interneto prijungtas termostatas gauna komandą įjungti šildymą](../../../../../translated_images/lt/commands.d6c06bbbb3a02cce.webp)

Termostatas gali gauti komandą iš debesijos įjungti šildymą. Debesijos paslaugai nusprendus, kad, remiantis visų jutiklių telemetrijos duomenimis, šildymas turėtų būti įjungtas, ji siunčia atitinkamą komandą.

### Siųskite komandas MQTT tarpininkui

Kitas mūsų internetu valdomo naktinio šviestuvo kūrimo žingsnis – serverio kodu siųsti komandą IoT įrenginiui, kad jis valdytų šviesą pagal aptinkamą apšvietimo lygį.

1. Atidarykite serverio kodą naudodami „VS Code“

1. Po deklaracijos pridėkite šią eilutę `client_telemetry_topic` ir nurodykite temą, į kurią bus siunčiamos komandos:

    ```python
    server_command_topic = id + '/commands'
    ```

1. Funkcijos pabaigoje pridėkite šį kodą `handle_telemetry` :

    ```python
    command = { 'led_on' : payload['light'] < 300 }
    print("Sending message:", command)
    
    client.publish(server_command_topic, json.dumps(command))
    ```

    Taip į komandų temą siunčiamas JSON pranešimas, kurio reikšmė `led_on` nustatoma į true arba false, atsižvelgiant į tai, ar apšvietimo lygis yra mažesnis nei 300. Jei apšvietimo lygis mažesnis nei 300, siunčiama true, nurodant įrenginiui įjungti LED.

1. Paleiskite kodą kaip anksčiau

1. Pakeiskite fizinio arba virtualiojo įrenginio aptinkamą apšvietimo lygį. Gaunami pranešimai ir siunčiamos komandos bus rodomi terminale:

    ```output
    (.venv) ➜  nightlight-server python app.py
    Message received: {'light': 0}
    Sending message: {'led_on': True}
    Message received: {'light': 400}
    Sending message: {'led_on': False}
    ```

> 💁 Telemetrija ir komandos siunčiamos po vieną kiekvienos rūšies temą. Tai reiškia, kad kelių įrenginių telemetrijos duomenys bus rodomi toje pačioje telemetrijos temoje, o keliems įrenginiams skirtos komandos – toje pačioje komandų temoje. Jei norėtumėte siųsti komandą konkrečiam įrenginiui, galėtumėte naudoti kelias temas, pavadintas pagal unikalų įrenginio ID, pavyzdžiui, `/commands/device1`, `/commands/device2`. Taip įrenginys galės klausytis tik jam skirtų pranešimų.

> 💁 Šį kodą rasite aplanke [code-commands/server](../../../../../1-getting-started/lessons/4-connect-internet/code-commands/server) .

### Apdorokite komandas IoT įrenginyje

Dabar, kai serveris jau siunčia komandas, galite į IoT įrenginį įtraukti kodą, kuris jas apdoros ir valdys LED.

Atlikite atitinkamą toliau pateiktą veiksmą, kad klausytumėtės komandų iš MQTT tarpininko:

* [„Arduino“ – „Wio Terminal“](wio-terminal-commands.md)
* [Vienos plokštės kompiuteris – „Raspberry Pi“/Virtualusis IoT įrenginys](single-board-computer-commands.md)

Parašę ir paleidę šį kodą, išbandykite keisdami apšvietimo lygį. Stebėkite serverio ir įrenginio išvestį bei LED, kai keičiate apšvietimo lygį.

### Ryšio nutrūkimas

Ką turėtų daryti debesijos paslauga, jei jai reikia išsiųsti komandą neprisijungusiam IoT įrenginiui? Vėlgi, atsakymas priklauso nuo aplinkybių.

Jei naujausia komanda pakeičia ankstesnę, ankstesnių tikriausiai galima nepaisyti. Jei debesijos paslauga siunčia komandą įjungti šildymą, o tada – komandą jį išjungti, komandos įjungti šildymą galima nepaisyti ir jos nebesiųsti.

Jei komandas reikia apdoroti iš eilės, pavyzdžiui, pakelti roboto ranką, o tada uždaryti griebtuvą, atkūrus ryšį jas reikia siųsti nustatyta tvarka.

✅ Kaip įrenginio arba serverio kodas galėtų užtikrinti, kad prireikus komandos per MQTT visada būtų siunčiamos ir apdorojamos nustatyta tvarka?

---

## 🚀 Iššūkis

Per paskutines tris pamokas reikėjo išvardyti kuo daugiau IoT įrenginių, esančių jūsų namuose, mokykloje ar darbovietėje, nuspręsti, ar jie sukurti naudojant mikrovaldiklius, vienos plokštės kompiuterius, ar abiejų derinį, ir pagalvoti, kokius jutiklius bei vykdiklius jie naudoja.

Pagalvokite, kokius pranešimus šie įrenginiai galėtų siųsti arba gauti. Kokius telemetrijos duomenis jie siunčia? Kokius pranešimus ar komandas jie galėtų gauti? Kaip manote, ar jie yra saugūs?

## Testas po paskaitos

[Testas po paskaitos](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/8)

## Apžvalga ir savarankiškas mokymasis

Daugiau apie MQTT skaitykite [„Wikipedia“ MQTT puslapyje](https://wikipedia.org/wiki/MQTT).

Pabandykite patys paleisti MQTT brokerį naudodami [Mosquitto](https://www.mosquitto.org) ir prisijunkite prie jo iš savo IoT įrenginio ir serverio kodo.

> 💁 Patarimas – pagal numatytuosius nustatymus Mosquitto neleidžia anoniminių prisijungimų (tai yra, jungtis be naudotojo vardo ir slaptažodžio), taip pat neleidžia jungtis iš kompiuterio, kuriame jis veikia, išorės.
> Tai galite ištaisyti naudodami [`mosquitto.conf` konfigūracijos failą](https://www.mosquitto.org/man/mosquitto-conf-5.html) su šiuo turiniu:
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