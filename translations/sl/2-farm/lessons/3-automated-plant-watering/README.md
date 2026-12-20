# Samodejno zalivanje rastlin

![Pregled te lekcije v obliki skicnih zapiskov](../../../../../translated_images/sl/lesson-7.30b5f577d3cb8e03.webp)

> Avtorica skicnih zapiskov: [Nitya Narasimhan](https://github.com/nitya). Kliknite sliko za večjo različico.

Ta lekcija je bila predstavljena v okviru serije [Projekt 2 – Digitalno kmetijstvo iz zbirke Projekt IoT za začetnike](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) na dogodku [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Samodejno zalivanje rastlin z uporabo interneta stvari](https://img.youtube.com/vi/g9FfZwv9R58/0.jpg)](https://youtu.be/g9FfZwv9R58)

## Kviz pred predavanjem

[Kviz pred predavanjem](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/13)

## Uvod

V prejšnji lekciji ste se naučili spremljati vlažnost tal. V tej lekciji se boste naučili izdelati ključne komponente sistema za samodejno zalivanje, ki se odziva na vlažnost tal. Spoznali boste tudi časovne zamike – senzorji se lahko počasi odzivajo na spremembe, aktuatorji pa potrebujejo nekaj časa, da spremenijo lastnosti, ki jih merijo senzorji.

V tej lekciji bomo obravnavali:

* [Upravljanje naprav z veliko porabo energije z napravo IoT z majhno porabo energije](#control-high-power-devices-from-a-low-power-iot-device)
* [Upravljanje releja](#control-a-relay)
* [Upravljanje rastline prek MQTT](#control-a-relay)
* [Časovni zamiki senzorjev in aktuatorjev](#sensor-and-actuator-timing)
* [Dodajanje časovnih zamikov strežniku za upravljanje rastlin](#add-timing-to-your-plant-control-server)

## Upravljanje naprav z veliko porabo energije z napravo IoT z majhno porabo energije

Naprave IoT uporabljajo nizko napetost. Ta zadošča za senzorje in aktuatorje z majhno porabo energije, kot so LED-diode, vendar je prenizka za upravljanje večjih naprav, na primer vodne črpalke za namakanje. Tudi majhne črpalke za sobne rastline porabijo preveč toka za razvojni komplet IoT in bi povzročile njegovo okvaro.

> 🎓 Električni tok, merjen v amperih (A), je količina elektrike, ki teče skozi električni tokokrog. Napetost zagotavlja potisk, tok pa pove, koliko elektrike se potiska. Več o električnem toku si lahko preberete na strani o [električnem toku na Wikipediji](https://wikipedia.org/wiki/Electric_current).

Rešitev je, da črpalko priključite na zunanji vir napajanja, za vklop črpalke pa uporabite aktuator, podobno kot pri prižiganju luči. Za preklop stikala s prstom je potrebna zelo majhna količina energije (v obliki energije v vašem telesu) , stikalo pa tako poveže luč z električnim omrežjem z napetostjo 110 V/240 V.

![Stikalo prižge luč](../../../../../translated_images/sl/light-switch.760317ad6ab8bd6d.webp)

> 🎓 [Električno omrežje](https://wikipedia.org/wiki/Mains_electricity) je elektrika, ki se po nacionalni infrastrukturi v številnih delih sveta dovaja v domove in podjetja.

✅ Naprave IoT običajno zagotavljajo 3,3 V ali 5 V pri toku, manjšem od 1 ampera (1 A) toka. Primerjajte to z električnim omrežjem, ki ima običajno napetost 230 V (120 V v Severni Ameriki in 100 V na Japonskem), in lahko napaja naprave, ki porabijo 30 A.

To omogoča več vrst aktuatorjev, tudi mehanske naprave, ki jih lahko pritrdite na obstoječa stikala in posnemajo prst, ki jih vklopi. Najpogostejši je rele.

### Releji

Rele je elektromehansko stikalo, ki električni signal pretvori v mehansko gibanje, s katerim se vklopi stikalo. Osrednji del releja je elektromagnet.

> 🎓 [Elektromagneti](https://wikipedia.org/wiki/Electromagnet) so magneti, ki nastanejo, ko skozi žično tuljavo teče električni tok. Ko tok steče, se tuljava namagneti. Ko tok preneha teči, tuljava izgubi magnetizem.

![Ko je vklopljen, elektromagnet ustvari magnetno polje in vklopi stikalo izhodnega tokokroga](../../../../../translated_images/sl/relay-on.4db16a0fd6b66926.webp)

V releju krmilni tokokrog napaja elektromagnet. Ko je elektromagnet vklopljen, pritegne vzvod, ki premakne stikalo, sklene par kontaktov in sklene izhodni tokokrog.

![Ko je izklopljen, elektromagnet ne ustvarja magnetnega polja, zato se stikalo izhodnega tokokroga izklopi](../../../../../translated_images/sl/relay-off.c34a178a2960fecd.webp)

Ko je krmilni tokokrog izklopljen, se izklopi tudi elektromagnet, ki sprosti vzvod in odpre kontakte ter tako izklopi izhodni tokokrog. Releji so digitalni aktuatorji – visok signal jih vklopi, nizek signal pa izklopi.

Izhodni tokokrog lahko napaja dodatno strojno opremo, na primer namakalni sistem. Naprava IoT lahko vklopi rele in sklene izhodni tokokrog, ki napaja namakalni sistem, s čimer zalije rastline. Nato lahko naprava IoT izklopi rele, prekine napajanje namakalnega sistema in ustavi pretok vode.

![Rele se vklopi in zažene črpalko, ki pošlje vodo do rastline](../../../../../images/strawberry-pump.gif)

V zgornjem videoposnetku se vklopi rele. LED-dioda na releju zasveti in pokaže, da je rele vklopljen (nekatere plošče z releji imajo LED-diode, ki kažejo, ali je rele vklopljen ali izklopljen), črpalka pa se napaja, vklopi in črpa vodo do rastline.

> 💁 Releje lahko uporabljamo tudi za preklapljanje med dvema izhodnima tokokrogoma, namesto da bi enega vklapljali in izklapljali. Ko se vzvod premakne, prestavi stikalo tako, da sklene drug izhodni tokokrog namesto prvega; tokokroga si običajno delita priključek za napajanje ali ozemljitev.

✅ Raziščite: Obstaja več vrst relejev, ki se med drugim razlikujejo po tem, ali krmilni tokokrog ob priklopu napajanja rele vklopi ali izklopi, in po številu izhodnih tokokrogov. Pozanimajte se o teh različnih vrstah.

Ko se vzvod premakne, običajno zaslišite dobro slišen klik, ko se dotakne elektromagneta.

> 💁 Rele je mogoče povezati tako, da vzpostavitev povezave dejansko prekine njegovo napajanje in ga izklopi. Rele nato znova vzpostavi napajanje releja, ki se tako spet vklopi, in tako naprej. Rele zato zelo hitro klika in povzroča brenčeč zvok. Tako so delovali nekateri prvi brenčači v električnih hišnih zvoncih.

### Napajanje releja

Elektromagnet za aktiviranje in poteg vzvoda ne potrebuje veliko energije, zato ga je mogoče upravljati z izhodom 3,3 V ali 5 V razvojnega kompleta IoT. Izhodni tokokrog lahko prenaša precej več energije, odvisno od releja, vključno z omrežno napetostjo ali celo višjimi ravnmi moči za industrijsko uporabo. Tako lahko razvojni komplet IoT upravlja namakalni sistem, od majhne črpalke za eno rastlino do ogromnega industrijskega sistema za celotno komercialno kmetijo.

![Rele Grove z označenimi krmilnim tokokrogom, izhodnim tokokrogom in relejem](../../../../../translated_images/sl/grove-relay-labelled.293e068f5c3c2a19.webp)

Zgornja slika prikazuje rele Grove. Krmilni tokokrog se poveže z napravo IoT in vklaplja ali izklaplja rele z napetostjo 3,3 V ali 5 V. Izhodni tokokrog ima dva priključka; kateri koli od njiju je lahko priključen na napajanje ali ozemljitev. Izhodni tokokrog prenese do 250 V pri 10 A, kar zadošča za različne naprave, ki se napajajo iz električnega omrežja. Na voljo so tudi releji, ki prenesejo še višje ravni moči.

![Črpalka, priključena prek releja](../../../../../translated_images/sl/pump-wired-to-relay.66c5cfc0d8918990.webp)

Na zgornji sliki se črpalka napaja prek releja. Rdeča žica povezuje priključek +5 V napajalnika USB z enim priključkom izhodnega tokokroga releja, druga rdeča žica pa povezuje drugi priključek izhodnega tokokroga s črpalko. Črna žica povezuje črpalko z ozemljitvijo napajalnika USB. Ko se rele vklopi, sklene tokokrog in črpalki dovede 5 V, zato se črpalka vklopi.

## Upravljanje releja

Rele lahko upravljate z razvojnim kompletom IoT.

### Naloga – upravljanje releja

Sledite ustreznim navodilom za upravljanje releja z napravo IoT:

* [Arduino – Wio Terminal](wio-terminal-relay.md)
* [Računalnik z eno ploščo – Raspberry Pi](pi-relay.md)
* [Računalnik z eno ploščo – navidezna naprava](virtual-device-relay.md)

## Upravljanje rastline prek MQTT

Doslej je rele upravljala neposredno naprava IoT na podlagi ene same meritve vlažnosti tal. V komercialnem namakalnem sistemu je krmilna logika centralizirana, zato lahko sprejema odločitve o zalivanju na podlagi podatkov več senzorjev, vse nastavitve pa je mogoče spremeniti na enem mestu. Za simulacijo tega lahko rele upravljate prek MQTT.

### Naloga – upravljanje releja prek MQTT

1. Dodajte ustrezne knjižnice MQTT/pakete pip in kodo v svoj `soil-moisture-sensor` projekt, da se povežete z MQTT. ID odjemalca poimenujte `soilmoisturesensor_client` in ga predpono dopolnite s svojim ID-jem.

    > ⚠️ Po potrebi si oglejte [navodila za povezavo z MQTT v projektu 1, lekciji 4](../../../1-getting-started/lessons/4-connect-internet/README.md#connect-your-iot-device-to-mqtt).

1. Dodajte ustrezno kodo naprave za pošiljanje telemetrije z nastavitvami vlažnosti tal. Lastnost v sporočilu telemetrije poimenujte `soil_moisture`.

    > ⚠️ Po potrebi si oglejte [navodila za pošiljanje telemetrije v MQTT v projektu 1, lekciji 4](../../../1-getting-started/lessons/4-connect-internet/README.md#send-telemetry-from-your-iot-device).

1. Ustvarite nekaj lokalne strežniške kode za naročanje na telemetrijo in pošiljanje ukaza za upravljanje releja v mapi z imenom `soil-moisture-sensor-server`. Lastnost v sporočilu ukaza poimenujte `relay_on`, ID odjemalca pa nastavite na `soilmoisturesensor_server` in ga predpono dopolnite s svojim ID-jem. Ohranite enako strukturo kot v strežniški kodi, ki ste jo napisali za projekt 1, lekcijo 4, saj boste to kodo pozneje v tej lekciji še dopolnjevali.

    > ⚠️ Po potrebi si oglejte [navodila za pošiljanje telemetrije v MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#write-the-server-code) in [pošiljanje ukazov prek MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#send-commands-to-the-mqtt-broker) v projektu 1, lekciji 4.

1. Dodajte ustrezno kodo naprave za upravljanje releja na podlagi prejetih ukazov z uporabo `relay_on` lastnosti iz sporočila. Pošljite true, če je `relay_on` večji od `soil_moisture` 450; sicer pošljite false, enako kot pri logiki, ki ste jo prej dodali za napravo IoT.

    > ⚠️ Po potrebi si oglejte [navodila za odzivanje na ukaze iz MQTT v projektu 1, lekciji 4](../../../1-getting-started/lessons/4-connect-internet/README.md#handle-commands-on-the-iot-device).

> 💁 To kodo najdete v mapi [code-mqtt](../../../../../2-farm/lessons/3-automated-plant-watering/code-mqtt) .

Preverite, ali se koda izvaja v napravi in lokalnem strežniku, nato pa jo preizkusite tako, da spremenite raven vlažnosti tal. Spremenite lahko vrednosti, ki jih pošilja navidezni senzor, ali pa spremenite vlažnost tal z dodajanjem vode oziroma odstranitvijo senzorja iz zemlje.

## Časovni zamiki senzorjev in aktuatorjev

V 3. lekciji ste izdelali nočno lučko – LED-diodo, ki se prižge takoj, ko svetlobni senzor zazna nizko raven svetlobe. Svetlobni senzor je spremembo ravni svetlobe zaznal takoj, naprava pa se je lahko hitro odzvala; omejevala jo je le dolžina zakasnitve v funkciji `loop` ali `while True:` zanki. Kot razvijalec naprav IoT se ne morete vedno zanesti na tako hiter odzivni cikel.

### Časovni zamiki pri merjenju vlažnosti tal

Če ste v prejšnji lekciji merili vlažnost tal s fizičnim senzorjem, ste verjetno opazili, da je trajalo nekaj sekund, preden je izmerjena vlažnost po zalivanju rastline začela padati. Razlog za to ni počasnost senzorja, temveč čas, ki ga voda potrebuje, da pronica skozi zemljo.

> 💁 Če ste zalivali preblizu senzorja, ste morda opazili, da je izmerjena vrednost hitro padla, nato pa spet narasla. To se zgodi, ker se voda v bližini senzorja razširi po preostali zemlji, zato se vlažnost tal pri senzorju zmanjša.

![Meritev vlažnosti tal 658 se med zalivanjem ne spremeni; na 320 pade šele, ko voda po zalivanju pronica skozi zemljo](../../../../../translated_images/sl/soil-moisture-travel.a0e31af222cf1438.webp)

Na zgornjem diagramu je prikazana meritev vlažnosti tal 658. Rastlino zalijemo, vendar se ta meritev ne spremeni takoj, saj voda še ni dosegla senzorja. Zalivanje se lahko konča, še preden voda doseže senzor in vrednost pade, da odraža novo raven vlažnosti.

Če bi pisali kodo za upravljanje namakalnega sistema prek releja na podlagi vlažnosti tal, bi morali upoštevati ta časovni zamik in v napravo IoT vgraditi pametnejše upravljanje časa.

✅ Vzemite si trenutek in premislite, kako bi to lahko naredili.

### Upravljanje časovnih zamikov senzorjev in aktuatorjev

Predstavljajte si, da morate izdelati namakalni sistem za kmetijo. Ugotovili ste, da je glede na vrsto tal idealna raven vlažnosti za gojene rastline enaka analogni napetostni meritvi 400–450.

Napravo bi lahko programirali enako kot nočno lučko – dokler senzor odčitava vrednost nad 450, naj vklopi rele, ki zažene črpalko. Težava je v tem, da voda potrebuje nekaj časa, da iz črpalke skozi zemljo doseže senzor. Ko senzor zazna vrednost 450, bo ustavil pretok vode, vendar bo vrednost še naprej padala, saj načrpana voda še naprej pronica skozi zemljo. Posledica je izguba vode in nevarnost poškodb korenin.

✅ Ne pozabite – preveč vode lahko rastlinam škoduje enako kot premalo vode, poleg tega pa zapravlja dragocen vir.

Boljša rešitev je razumeti, da med vklopom aktuatorja in spremembo lastnosti, ki jo odčita senzor, mine nekaj časa. To pomeni, da senzor ne sme samo počakati, preden znova izmeri vrednost, ampak mora biti aktuator nekaj časa izklopljen, preden opravimo naslednjo meritev senzorja.

Kako dolgo naj bo rele vsakič vklopljen? Bolje je biti previden in rele vklopiti le za kratek čas, nato počakati, da voda pronica skozi zemljo, in znova preveriti raven vlage. Navsezadnje ga lahko vedno znova vklopite in dodate več vode, vode iz zemlje pa ne morete odstraniti.

> 💁 Takšno časovno krmiljenje je zelo odvisno od naprave IoT, ki jo izdelujete, lastnosti, ki jo merite, ter uporabljenih senzorjev in aktuatorjev.

![Rastlina jagode je s črpalko povezana z vodo, črpalka pa z relejem. Rele in senzor vlage v zemlji pri rastlini sta povezana z napravo Raspberry Pi](../../../../../translated_images/sl/strawberry-with-pump.b410fc72ac6aabad.webp)

Za primer: imam rastlino jagode s senzorjem vlage v zemlji in črpalko, ki jo krmili rele. Opazil sem, da traja približno 20 sekund, da se odčitek vlage v zemlji po dodajanju vode ustali. To pomeni, da moram rele izklopiti in počakati 20 sekund, preden preverim raven vlage. Raje imam premalo vode kot preveč – črpalko lahko vedno znova vklopim, vode iz rastline pa ne morem odstraniti.

![1. korak: izmerite vrednost. 2. korak: dodajte vodo. 3. korak: počakajte, da voda pronica skozi zemljo. 4. korak: znova izmerite vrednost](../../../../../translated_images/sl/soil-moisture-delay.865f3fae206db01d.webp)

To pomeni, da bi bil najboljši postopek cikel zalivanja, ki bi potekal približno takole:

* Črpalko vklopite za 5 sekund
* Počakajte 20 sekund
* Preverite vlažnost zemlje
* Če je vrednost še vedno nad želeno, ponovite zgornje korake

Pet sekund je za črpalko morda predolgo, še posebej če je raven vlage le nekoliko nad želeno. Najboljši način, da ugotovite, kakšen čas uporabiti, je, da poskusite in nato prilagodite vrednost na podlagi podatkov senzorja z neprekinjeno povratno zanko. Tako lahko uporabite tudi natančnejše časovne intervale, na primer vklop črpalke za 1 s za vsakih 100 enot nad zahtevano vlažnostjo zemlje, namesto fiksnih 5 sekund.

✅ Pozanimajte se: Ali je treba upoštevati še druge časovne vidike? Ali lahko rastlino zalijemo kadar koli, ko je vlažnost zemlje prenizka, ali pa so za zalivanje rastlin določeni deli dneva primernejši oziroma manj primerni?

> 💁 Pri krmiljenju avtomatiziranih sistemov za zalivanje rastlin na prostem je mogoče upoštevati tudi vremensko napoved. Če se pričakuje dež, lahko zalivanje odložimo, dokler dež ne preneha. Takrat je zemlja morda dovolj vlažna in zalivanje ne bo potrebno, kar je veliko učinkoviteje, kot da z zalivanjem tik pred dežjem zapravljamo vodo.

## Dodajte časovno krmiljenje strežniku za upravljanje rastline

Kodo strežnika lahko spremenite tako, da doda časovno krmiljenje cikla zalivanja in počaka, da se raven vlage v zemlji spremeni. Logika strežnika za krmiljenje časovnega delovanja releja je naslednja:

1. Prejmite telemetrično sporočilo
1. Preverite raven vlage v zemlji
1. Če je ustrezna, ne naredite ničesar. Če je odčitek previsok (kar pomeni, da je vlažnost zemlje prenizka) potem:
    1. Pošljite ukaz za vklop releja
    1. Počakajte 5 sekund
    1. Pošljite ukaz za izklop releja
    1. Počakajte 20 sekund, da se raven vlage v zemlji ustali

Cikel zalivanja, torej postopek od prejema telemetričnega sporočila do trenutka, ko smo znova pripravljeni obdelati raven vlage v zemlji, traja približno 25 sekund. Raven vlage v zemlji pošiljamo vsakih 10 sekund, zato pride do prekrivanja: sporočilo prispe, medtem ko strežnik čaka, da se raven vlage ustali, kar lahko sproži nov cikel zalivanja.

To lahko rešimo na dva načina:

* Spremenite kodo naprave IoT tako, da telemetrijo pošilja le vsako minuto. Tako bo cikel zalivanja končan, preden bo poslano naslednje sporočilo
* Med ciklom zalivanja se odjavite od prejemanja telemetrije

Prva možnost ni vedno dobra rešitev za velike kmetije. Kmet bo morda želel zajemati ravni vlage v zemlji med zalivanjem za poznejšo analizo, na primer da bi spremljal pretok vode na različnih območjih kmetije in tako usmerjal natančnejše zalivanje. Druga možnost je boljša – koda preprosto prezre telemetrijo, kadar je ne more uporabiti, vendar je ta še vedno na voljo drugim storitvam, ki se lahko nanjo naročijo.

> 💁 Podatkov IoT ne pošilja le ena naprava eni sami storitvi. Nasprotno: podatke lahko posreduje veliko naprav posredniku, podatke posrednika pa lahko spremlja veliko storitev. Ena storitev lahko na primer spremlja podatke o vlagi v zemlji in jih shrani v zbirko podatkov za poznejšo analizo. Iste telemetrične podatke lahko spremlja tudi druga storitev za krmiljenje namakalnega sistema.

### Naloga – dodajte časovno krmiljenje strežniku za upravljanje rastline

Posodobite kodo strežnika tako, da bo rele deloval 5 sekund, nato pa počakal 20 sekund.

1. Odprite `soil-moisture-sensor-server` mapo v VS Code, če še ni odprta. Prepričajte se, da je navidezno okolje aktivirano.

1. Odprite `app.py` datoteko

1. Dodajte naslednjo kodo v `app.py` datoteko pod obstoječe uvoze:

    ```python
    import threading
    ```

    Ta stavek uvozi `threading` iz knjižnic Python; threading omogoča, da Python med čakanjem izvaja drugo kodo.

1. Naslednjo kodo dodajte pred funkcijo `handle_telemetry` ki obravnava telemetrična sporočila, prejeta v kodi strežnika:

    ```python
    water_time = 5
    wait_time = 20
    ```

    To določa, kako dolgo naj rele deluje (`water_time`), in koliko časa je treba nato počakati, preden preverimo vlažnost zemlje (`wait_time`).

1. Pod to kodo dodajte naslednje:

    ```python
    def send_relay_command(client, state):
        command = { 'relay_on' : state }
        print("Sending message:", command)
        client.publish(server_command_topic, json.dumps(command))
    ```

    Ta koda določa funkcijo z imenom `send_relay_command` ki prek MQTT pošlje ukaz za krmiljenje releja. Telemetrija je ustvarjena kot slovar, nato pa pretvorjena v niz JSON. Vrednost, posredovana funkciji `state` določa, ali naj bo rele vklopljen ali izklopljen.

1. Za funkcijo `send_relay_code` dodajte naslednjo kodo:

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

    Ta koda določa funkcijo za krmiljenje releja glede na zahtevani čas. Najprej se odjavi od telemetrije, da se sporočila o vlagi v zemlji med zalivanjem ne obdelujejo. Nato pošlje ukaz za vklop releja. Počaka `water_time` preden pošlje ukaz za izklop releja. Nazadnje počaka, da se raven vlage v zemlji ustali, in sicer `wait_time` sekund. Nato se znova naroči na telemetrijo.

1. Spremenite funkcijo `handle_telemetry` tako, da bo videti takole:

    ```python
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['soil_moisture'] > 450:
            threading.Thread(target=control_relay, args=(client,)).start()
    ```

    Ta koda preveri raven vlage v zemlji. Če je večja od 450, je treba zemljo zaliti, zato pokliče funkcijo `control_relay` . Ta funkcija se izvaja v ločeni niti v ozadju.

1. Prepričajte se, da naprava IoT deluje, nato zaženite to kodo. Spremenite raven vlage v zemlji in opazujte, kaj se zgodi z relejem – vklopiti bi se moral za 5 sekund, nato pa ostati izklopljen vsaj 20 sekund. Znova se vklopi le, če raven vlage v zemlji ni zadostna.

    ```output
    (.venv) ➜  soil-moisture-sensor-server ✗ python app.py
    Message received: {'soil_moisture': 457}
    Unsubscribing from telemetry
    Sending message: {'relay_on': True}
    Sending message: {'relay_on': False}
    Subscribing to telemetry
    Message received: {'soil_moisture': 302}
    ```

    Dober način za preizkus simuliranega namakalnega sistema je uporaba suhe zemlje, nato pa ročno dolivanje vode, ko je rele vklopljen. Nehajte dolivati, ko se rele izklopi.

> 💁 To kodo najdete v mapi [code-timing](../../../../../2-farm/lessons/3-automated-plant-watering/code-timing) .

> 💁 Če želite za izdelavo pravega namakalnega sistema uporabiti črpalko, lahko uporabite [vodno črpalko 6 V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html) z [napajalnikom z USB-priključkom](https://www.adafruit.com/product/3628). Poskrbite, da bo napajanje črpalke priključeno prek releja.

---

## 🚀 Izziv

Se lahko spomnite kakšne druge naprave IoT ali druge električne naprave s podobno težavo, pri kateri traja nekaj časa, da učinek aktuatorja doseže senzor? Verjetno jih imate nekaj doma ali v šoli.

* Katere lastnosti merijo?
* Koliko časa po uporabi aktuatorja traja, da se lastnost spremeni?
* Ali je v redu, če se lastnost spremeni prek zahtevane vrednosti?
* Kako jo lahko po potrebi vrnemo na zahtevano vrednost?

## Preverjanje znanja po predavanju

[Preverjanje znanja po predavanju](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/14)

## Ponovitev in samostojno učenje

* Več o relejih, vključno z njihovo zgodovinsko uporabo v telefonskih centralah, preberite na strani [Wikipedije o relejih](https://wikipedia.org/wiki/Relay).

## Naloga

[Izdelajte učinkovitejši cikel zalivanja](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->