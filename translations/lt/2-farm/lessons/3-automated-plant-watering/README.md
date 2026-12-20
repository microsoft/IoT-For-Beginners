# Automatinis augalų laistymas

![Šios pamokos vizualinių užrašų apžvalga](../../../../../translated_images/lt/lesson-7.30b5f577d3cb8e03.webp)

> Vizualinius užrašus sukūrė [Nitya Narasimhan](https://github.com/nitya). Spustelėkite vaizdą, kad pamatytumėte didesnę versiją.

Ši pamoka buvo vedama kaip dalis [„IoT pradedantiesiems“ projekto 2 „Skaitmeninis žemės ūkis“ serijos](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) „ [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Automatinis augalų laistymas naudojant IoT](https://img.youtube.com/vi/g9FfZwv9R58/0.jpg)](https://youtu.be/g9FfZwv9R58)

## Pasirengimo pamokai viktorina

[Pasirengimo pamokai viktorina](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/13)

## Įvadas

Praeitoje pamokoje išmokote stebėti dirvožemio drėgmę. Šioje pamokoje sužinosite, kaip sukurti pagrindinius automatinės laistymo sistemos komponentus, kurie reaguoja į dirvožemio drėgmę. Taip pat aptarsite laiko aspektus – kaip jutikliai gali užtrukti, kol sureaguos į pokyčius, o vykdikliams gali prireikti laiko pakeisti jutiklių matuojamas savybes.

Šioje pamokoje aptarsime:

* [Valdyti didelės galios įrenginius mažos galios IoT įrenginiu](#control-high-power-devices-from-a-low-power-iot-device)
* [Valdyti relę](#control-a-relay)
* [Valdyti augalą per MQTT](#control-a-relay)
* [Jutiklių ir vykdiklių veikimo laikas](#sensor-and-actuator-timing)
* [Pridėti laiko valdymą prie augalų valdymo serverio](#add-timing-to-your-plant-control-server)

## Valdyti didelės galios įrenginius mažos galios IoT įrenginiu

IoT įrenginiai naudoja žemą įtampą. Jos pakanka jutikliams ir mažos galios vykdikliams, pavyzdžiui, LED, tačiau jos nepakanka didesnei įrangai, tokiai kaip drėkinimui naudojamas vandens siurblys, valdyti. Net maži kambarinėms gėlėms skirti siurbliai naudoja per daug srovės IoT kūrimo rinkiniui ir sudegintų plokštę.

> 🎓 Srovė, matuojama amperais (A), yra elektros kiekis, tekantis grandine. Įtampa suteikia stūmą, o srovė nusako, kiek elektros stumiama. Daugiau apie srovę galite paskaityti [Vikipedijos elektros srovės puslapyje](https://wikipedia.org/wiki/Electric_current).

Sprendimas – prijungti siurblį prie išorinio maitinimo šaltinio ir naudoti vykdiklį siurbliui įjungti, panašiai kaip įjungtumėte šviesą. Tam reikia labai mažai energijos (jūsų kūne esančios energijos pavidalu) kad pirštu perjungtumėte jungiklį, ir taip šviesa prijungiama prie 110 V elektros tinklo/240 V.

![Šviesos jungiklis įjungia šviestuvą](../../../../../translated_images/lt/light-switch.760317ad6ab8bd6d.webp)

> 🎓 [Elektros tinklo elektra](https://wikipedia.org/wiki/Mains_electricity) reiškia elektros energiją, tiekiamą namams ir įmonėms per nacionalinę infrastruktūrą daugelyje pasaulio vietų.

✅ IoT įrenginiai paprastai gali tiekti 3,3 V arba 5 V, kai srovė nesiekia 1 A (1 A) srovės. Palyginkite tai su elektros tinklo įtampa, kuri dažniausiai yra 230 V (120 V Šiaurės Amerikoje ir 100 V Japonijoje), ir gali tiekti energiją įrenginiams, kurių srovė siekia 30 A.

Tai gali atlikti įvairūs vykdikliai, įskaitant mechaninius įtaisus, kuriuos galima pritvirtinti prie esamų jungiklių ir kurie juos įjungia taip, tarsi tai darytų pirštas. Populiariausias iš jų – relė.

### Relės

Relė yra elektromechaninis jungiklis, kuris elektros signalą paverčia mechaniniu judesiu, įjungiančiu jungiklį. Relės pagrindas yra elektromagnetas.

> 🎓 [Elektromagnetai](https://wikipedia.org/wiki/Electromagnet) yra magnetai, sukuriami leidžiant elektros srovę per vielos ritę. Įjungus srovę, ritė įsimagnetina. Išjungus srovę, ritė praranda magnetines savybes.

![Įjungtas elektromagnetas sukuria magnetinį lauką ir įjungia išvesties grandinės jungiklį](../../../../../translated_images/lt/relay-on.4db16a0fd6b66926.webp)

Relėje valdymo grandinė maitina elektromagnetą. Kai elektromagnetas įjungtas, jis pritraukia svirtelę, kuri perjungia jungiklį, uždaro kontaktų porą ir uždaro išvesties grandinę.

![Išjungtas elektromagnetas nesukuria magnetinio lauko, todėl išjungiamas išvesties grandinės jungiklis](../../../../../translated_images/lt/relay-off.c34a178a2960fecd.webp)

Kai valdymo grandinė išjungiama, elektromagnetas išsijungia, atleidžia svirtelę ir atveria kontaktus, taip išjungdamas išvesties grandinę. Relės yra skaitmeniniai vykdikliai: aukštas signalas relę įjungia, o žemas – išjungia.

Išvesties grandinė gali būti naudojama papildomai įrangai, pavyzdžiui, drėkinimo sistemai, maitinti. IoT įrenginys gali įjungti relę ir uždaryti išvesties grandinę, kuri maitina drėkinimo sistemą, todėl augalai palaistomi. Tada IoT įrenginys gali išjungti relę, nutraukti drėkinimo sistemos maitinimą ir sustabdyti vandens tiekimą.

![Relė įsijungia, įjungia siurblį ir tiekia vandenį augalui](../../../../../images/strawberry-pump.gif)

Aukščiau esančiame vaizdo įraše relė įjungiama. Relės LED indikatorius užsidega ir parodo, kad ji įjungta (kai kuriose relių plokštėse yra LED indikatoriai, rodantys, ar relė įjungta, ar išjungta), o siurbliui tiekiama energija, todėl jis įsijungia ir pumpuoja vandenį į augalą.

> 💁 Relės taip pat gali būti naudojamos perjungti tarp dviejų išvesties grandinių, užuot vieną grandinę įjungus ir išjungus. Svirtelei judant, jungiklis perjungiamas iš vienos uždaromos išvesties grandinės į kitą, paprastai naudojančią bendrą maitinimo arba įžeminimo jungtį.

✅ Pasidomėkite: yra kelių tipų relės, kurios skiriasi, pavyzdžiui, tuo, ar prijungus maitinimą valdymo grandinė relę įjungia, ar išjungia, taip pat išvesties grandinių skaičiumi. Išsiaiškinkite, kokie yra šie tipai.

Svirtelei judant, paprastai girdimas aiškus spragtelėjimas, kai ji prisiliečia prie elektromagneto.

> 💁 Relę galima sujungti taip, kad užmezgus jungtį būtų nutrauktas relės maitinimas ir ji išsijungtų; tada maitinimas vėl įjungia relę, ir taip toliau. Dėl to relė spragsi nepaprastai greitai ir skleidžia zvimbimą. Taip veikė kai kurie pirmieji elektrinių durų skambučių garsiniai signalai.

### Relės maitinimas

Elektromagnetui įjungti ir svirtelei pritraukti nereikia daug energijos; jį galima valdyti naudojant 3,3 V arba 5 V išvestį iš IoT kūrimo rinkinio. Išvesties grandinė gali perduoti gerokai daugiau galios, priklausomai nuo relės, įskaitant tinklo įtampą ar net didesnę galią pramonėje. Taip IoT kūrimo rinkinys gali valdyti drėkinimo sistemą – nuo mažo vieno augalo siurblio iki milžiniškos sistemos visam komerciniam ūkiui.

![Grove relė su pažymėtomis valdymo grandine, išvesties grandine ir rele](../../../../../translated_images/lt/grove-relay-labelled.293e068f5c3c2a19.webp)

Aukščiau esančiame paveikslėlyje parodyta Grove relė. Valdymo grandinė jungiama prie IoT įrenginio ir įjungia arba išjungia relę naudodama 3,3 V arba 5 V. Išvesties grandinėje yra du gnybtai; bet kuris iš jų gali būti maitinimo arba įžeminimo gnybtas. Išvesties grandinė gali atlaikyti iki 250 V ir 10 A – to pakanka įvairiems iš elektros tinklo maitinamiems įrenginiams. Galima įsigyti relių, galinčių atlaikyti dar didesnę galią.

![Siurblys, prijungtas per relę](../../../../../translated_images/lt/pump-wired-to-relay.66c5cfc0d8918990.webp)

Aukščiau esančiame paveikslėlyje siurblys maitinamas per relę. Raudonas laidas jungia USB maitinimo šaltinio +5 V gnybtą su vienu relės išvesties grandinės gnybtu, o kitas raudonas laidas jungia kitą išvesties grandinės gnybtą su siurbliu. Juodas laidas jungia siurblį su USB maitinimo šaltinio įžeminimu. Kai relė įsijungia, ji uždaro grandinę ir tiekia siurbliui 5 V įtampą, todėl siurblys pradeda veikti.

## Valdyti relę

Relę galite valdyti iš savo IoT kūrimo rinkinio.

### Užduotis – valdyti relę

Atlikite atitinkamą vadovą ir išmokite valdyti relę naudodami IoT įrenginį:

* [Arduino – Wio Terminal](wio-terminal-relay.md)
* [Vienplokštis kompiuteris – Raspberry Pi](pi-relay.md)
* [Vienplokštis kompiuteris – virtualus įrenginys](virtual-device-relay.md)

## Valdyti augalą per MQTT

Iki šiol relę tiesiogiai valdė IoT įrenginys, remdamasis vienu dirvožemio drėgmės matavimu. Komercinėje drėkinimo sistemoje valdymo logika būtų centralizuota, kad galėtų priimti laistymo sprendimus pagal kelių jutiklių duomenis ir visus nustatymus keisti vienoje vietoje. Norėdami tai imituoti, galite valdyti relę per MQTT.

### Užduotis – valdyti relę per MQTT

1. Įtraukite reikiamas MQTT bibliotekas/pip paketus ir kodą į savo `soil-moisture-sensor` projektą, kad prisijungtumėte prie MQTT. Kliento ID nurodykite kaip `soilmoisturesensor_client` , prieš jį įrašydami savo ID.

    > ⚠️ Jei reikia, galite peržiūrėti [instrukcijas, kaip prisijungti prie MQTT 1 projekto 4 pamokoje](../../../1-getting-started/lessons/4-connect-internet/README.md#connect-your-iot-device-to-mqtt).

1. Įtraukite reikiamą įrenginio kodą, kad būtų siunčiama telemetrija su dirvožemio drėgmės reikšmėmis. Telemetrijos pranešimo ypatybę pavadinkite `soil_moisture`.

    > ⚠️ Jei reikia, galite peržiūrėti [instrukcijas, kaip siųsti telemetriją į MQTT 1 projekto 4 pamokoje](../../../1-getting-started/lessons/4-connect-internet/README.md#send-telemetry-from-your-iot-device).

1. Sukurkite vietinio serverio kodą, kuris užsiprenumeruotų telemetriją ir siųstų komandą relei valdyti, aplanke, pavadintame `soil-moisture-sensor-server`. Komandos pranešimo ypatybę pavadinkite `relay_on`, o kliento ID nustatykite kaip `soilmoisturesensor_server` , prieš jį įrašydami savo ID. Išlaikykite tokią pačią struktūrą kaip serverio kode, kurį parašėte 1 projekto 4 pamokoje, nes vėliau šioje pamokoje šį kodą papildysite.

    > ⚠️ Jei reikia, galite peržiūrėti [instrukcijas, kaip siųsti telemetriją į MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#write-the-server-code) ir [siųsti komandas per MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#send-commands-to-the-mqtt-broker) 1 projekto 4 pamokoje.

1. Įtraukite reikiamą įrenginio kodą, kad pagal gautas komandas būtų valdoma relė, naudojant pranešimo `relay_on` ypatybę. Priskirkite reikšmę true `relay_on` jei `soil_moisture` reikšmė didesnė nei 450; kitu atveju siųskite false, kaip ir anksčiau į IoT įrenginį įtrauktoje logikoje.

    > ⚠️ Jei reikia, galite peržiūrėti [instrukcijas, kaip reaguoti į MQTT komandas 1 projekto 4 pamokoje](../../../1-getting-started/lessons/4-connect-internet/README.md#handle-commands-on-the-iot-device).

> 💁 Šį kodą rasite [code-mqtt](../../../../../2-farm/lessons/3-automated-plant-watering/code-mqtt) aplanke.

Įsitikinkite, kad kodas veikia jūsų įrenginyje ir vietiniame serveryje, tada išbandykite jį keisdami dirvožemio drėgmės lygį – pakeiskite virtualiojo jutiklio siunčiamas reikšmes arba pakeiskite dirvožemio drėgmės lygį įpildami vandens ar išimdami jutiklį iš dirvožemio.

## Jutiklių ir vykdiklių veikimo laikas

3 pamokoje sukūrėte naktinę lemputę – LED, kuris įsijungia vos šviesos jutikliui aptikus mažą apšvietimo lygį. Šviesos jutiklis šviesos lygio pokytį aptiko akimirksniu, o įrenginys galėjo greitai reaguoti; reakciją ribojo tik delsos trukmė `loop` funkcijoje arba `while True:` cikle. Kaip IoT kūrėjas, ne visada galite pasikliauti tokiu greitu grįžtamojo ryšio ciklu.

### Dirvožemio drėgmės pokyčių laikas

Jei ankstesnėje pamokoje dirvožemio drėgmę matavote fiziniu jutikliu, tikriausiai pastebėjote, kad palaistius augalą prireikė kelių sekundžių, kol dirvožemio drėgmės rodmuo sumažėjo. Taip nutiko ne dėl lėto jutiklio veikimo, o todėl, kad vandeniui reikia laiko susigerti į dirvožemį.

> 💁 Jei laistėte visai šalia jutiklio, galėjote pamatyti, kad rodmuo greitai sumažėja, o paskui vėl padidėja. Taip nutinka todėl, kad šalia jutiklio esantis vanduo pasklinda po likusį dirvožemį ir sumažina drėgmę prie jutiklio.

![Dirvožemio drėgmės rodmuo 658 laistant nesikeičia; iki 320 jis sumažėja tik palaistius, kai vanduo susigeria į dirvožemį](../../../../../translated_images/lt/soil-moisture-travel.a0e31af222cf1438.webp)

Aukščiau esančioje diagramoje dirvožemio drėgmės rodmuo yra 658. Augalas palaistomas, tačiau rodmuo iškart nepasikeičia, nes vanduo dar nepasiekė jutiklio. Laistymas gali net baigtis dar prieš vandeniui pasiekiant jutiklį ir rodmeniui sumažėjant, kad parodytų naują drėgmės lygį.

Jei rašytumėte kodą, kuris pagal dirvožemio drėgmės lygį valdo drėkinimo sistemą per relę, turėtumėte atsižvelgti į šį delsą ir savo IoT įrenginyje įdiegti išmanesnį laiko valdymą.

✅ Skirkite akimirką ir pagalvokite, kaip tai galėtumėte padaryti.

### Jutiklių ir vykdiklių laiko valdymas

Įsivaizduokite, kad jums pavesta sukurti ūkio drėkinimo sistemą. Nustatyta, kad pagal dirvožemio tipą idealus auginamų augalų dirvožemio drėgmės lygis atitinka 400–450 analoginės įtampos rodmenį.

Galėtumėte užprogramuoti įrenginį taip pat kaip naktinę lemputę: kaskart, kai jutiklis rodo daugiau nei 450, įjungti relę, o kartu ir siurblį. Problema ta, kad vandeniui reikia laiko nukeliauti iš siurblio per dirvožemį iki jutiklio. Jutiklis sustabdys vandens tiekimą, kai aptiks 450 lygį, tačiau drėgmės rodmuo toliau mažės, nes pumpuojamas vanduo vis dar skverbsis į dirvožemį. Dėl to eikvojamas vanduo ir kyla šaknų pažeidimo pavojus.

✅ Atminkite – per didelis vandens kiekis augalams gali būti toks pat žalingas kaip ir per mažas, be to, taip eikvojamas brangus išteklius.

Geresnis sprendimas – suprasti, kad tarp pavaros įtaiso įjungimo ir jutiklio matuojamos reikšmės pasikeitimo yra delsa. Tai reiškia, kad jutiklis turi ne tik palaukti prieš vėl matuodamas reikšmę, bet ir pavara turi būti kuriam laikui išjungta prieš atliekant kitą jutiklio matavimą.

Kiekvieną kartą įjungus relę, kiek laiko ji turėtų būti įjungta? Geriau elgtis atsargiai: trumpam įjungti relę, palaukti, kol vanduo susigers, ir tada vėl patikrinti drėgmės lygį. Juk visada galite vėl įjungti relę ir įpilti daugiau vandens, tačiau vandens iš dirvožemio pašalinti negalite.

> 💁 Tokio laiko valdymo ypatumai labai priklauso nuo jūsų kuriamo daiktų interneto įrenginio, matuojamo parametro ir naudojamų jutiklių bei pavarų.

![Braškių augalas, prijungtas prie vandens siurbliu, o siurblys – prie relės. Relė ir augale esantis dirvožemio drėgmės jutiklis prijungti prie Raspberry Pi](../../../../../translated_images/lt/strawberry-with-pump.b410fc72ac6aabad.webp)

Pavyzdžiui, turiu braškių augalą su dirvožemio drėgmės jutikliu ir siurbliu, valdomu rele. Pastebėjau, kad įpylus vandens prireikia maždaug 20 sekundžių, kol dirvožemio drėgmės rodmuo stabilizuojasi. Tai reiškia, kad prieš tikrindamas drėgmės lygį turiu išjungti relę ir palaukti 20 sekundžių. Verčiau vandens būtų per mažai, o ne per daug – siurblį visada galiu vėl įjungti, bet vandens iš augalo pašalinti negaliu.

![1 žingsnis – atlikti matavimą. 2 žingsnis – įpilti vandens. 3 žingsnis – palaukti, kol vanduo susigers į dirvožemį. 4 žingsnis – atlikti matavimą dar kartą](../../../../../translated_images/lt/soil-moisture-delay.865f3fae206db01d.webp)

Taigi geriausias procesas būtų maždaug toks laistymo ciklas:

* Įjungti siurblį 5 sekundėms
* Palaukti 20 sekundžių
* Patikrinti dirvožemio drėgmę
* Jei lygis vis dar viršija reikiamą, pakartoti pirmiau nurodytus veiksmus

5 sekundės siurbliui gali būti per ilgai, ypač jei drėgmės lygis tik šiek tiek viršija reikiamą. Geriausias būdas nustatyti tinkamą trukmę – išbandyti ir tada ją pakoreguoti, kai turėsite jutiklio duomenų, nuolat gaudami grįžtamąjį ryšį. Taip galima nustatyti ir tikslesnę trukmę, pavyzdžiui, įjungti siurblį 1 sekundei už kiekvienus 100 vienetų, kuriais dirvožemio drėgmė viršija reikiamą lygį, o ne visada 5 sekundėms.

✅ Pasidomėkite: ar reikia atsižvelgti į kitus laiko veiksnius? Ar augalą galima laistyti bet kada, kai dirvožemio drėgmė per maža, ar yra konkretus paros metas, tinkamas arba netinkamas augalams laistyti?

> 💁 Valdant automatines laistymo sistemas, skirtas auginti lauke, galima atsižvelgti ir į orų prognozes. Jei numatomas lietus, laistymą galima atidėti, kol lietus baigsis. Tuomet dirvožemis gali būti pakankamai drėgnas ir jo laistyti nebereikės – taip daug efektyviau, nei švaistyti vandenį laistant prieš pat lietų.

## Pridėkite laiko valdymą prie augalų valdymo serverio

Serverio kodą galima pakeisti taip, kad būtų galima valdyti laistymo ciklo laiką ir laukti, kol pasikeis dirvožemio drėgmės lygis. Serverio logika, skirta relės veikimo laikui valdyti, yra tokia:

1. Gautas telemetrijos pranešimas
1. Patikrinti dirvožemio drėgmės lygį
1. Jei jis tinkamas, nieko nedaryti. Jei rodmuo per didelis (tai reiškia, kad dirvožemio drėgmė per maža) tada:
    1. Išsiųsti komandą, kad relė įsijungtų
    1. Palaukti 5 sekundes
    1. Išsiųsti komandą, kad relė išsijungtų
    1. Palaukti 20 sekundžių, kol dirvožemio drėgmės lygis stabilizuosis

Laistymo ciklas – nuo telemetrijos pranešimo gavimo iki pasirengimo vėl apdoroti dirvožemio drėgmės lygį – trunka apie 25 sekundes. Dirvožemio drėgmės lygio duomenis siunčiame kas 10 sekundžių, todėl pranešimas gali būti gautas tuo metu, kai serveris laukia, kol drėgmės lygis stabilizuosis. Dėl to gali prasidėti kitas laistymo ciklas.

Yra du būdai, kaip to išvengti:

* Pakeisti daiktų interneto įrenginio kodą, kad telemetrija būtų siunčiama tik kas minutę. Taip laistymo ciklas bus užbaigtas dar prieš išsiunčiant kitą pranešimą
* Laistymo ciklo metu atsisakyti telemetrijos prenumeratos

Pirmasis variantas ne visada tinka dideliems ūkiams. Ūkininkas gali norėti užfiksuoti dirvožemio drėgmės lygį laistymo metu, kad vėliau galėtų jį išanalizuoti, pavyzdžiui, sužinoti, kaip vanduo pasiskirsto skirtingose ūkio vietose, ir taip tiksliau planuoti laistymą. Antrasis variantas geresnis – kodas tiesiog ignoruoja telemetriją, kai negali jos panaudoti, tačiau ji vis tiek pasiekiama kitoms paslaugoms, kurios gali būti ją užsiprenumeravusios.

> 💁 Daiktų interneto duomenys siunčiami ne tik iš vieno įrenginio vienai paslaugai. Daugelis įrenginių gali siųsti duomenis tarpininkui, o daugelis paslaugų gali klausytis tarpininko perduodamų duomenų. Pavyzdžiui, viena paslauga gali klausytis dirvožemio drėgmės duomenų ir saugoti juos duomenų bazėje, kad vėliau būtų galima juos analizuoti. Kita paslauga taip pat gali klausytis tų pačių telemetrijos duomenų ir valdyti drėkinimo sistemą.

### Užduotis – pridėti laiko valdymą prie augalų valdymo serverio

Atnaujinkite serverio kodą, kad relė veiktų 5 sekundes, o tada būtų daroma 20 sekundžių pauzė.

1. Atidarykite `soil-moisture-sensor-server` aplanką programoje VS Code, jei jis dar neatidarytas. Įsitikinkite, kad virtualioji aplinka aktyvinta.

1. Atidarykite `app.py` failą

1. Pridėkite šį kodą į `app.py` failą, po esamų importų:

    ```python
    import threading
    ```

    Šis sakinys importuoja `threading` iš Python bibliotekų; threading leidžia Python vykdyti kitą kodą laukimo metu.

1. Pridėkite šį kodą prieš `handle_telemetry` funkciją, kuri apdoroja serverio kodo gautus telemetrijos pranešimus:

    ```python
    water_time = 5
    wait_time = 20
    ```

    Čia nustatoma, kiek laiko turi veikti relė (`water_time`), ir kiek laiko po to reikia laukti prieš tikrinant dirvožemio drėgmę (`wait_time`).

1. Po šio kodo pridėkite:

    ```python
    def send_relay_command(client, state):
        command = { 'relay_on' : state }
        print("Sending message:", command)
        client.publish(server_command_topic, json.dumps(command))
    ```

    Šiame kode apibrėžiama funkcija, pavadinta `send_relay_command` , kuri per MQTT siunčia komandą relei valdyti. Telemetrija sukuriama kaip žodynas, o tada paverčiama JSON eilute. Į `state` perduodama reikšmė nurodo, ar relė turi būti įjungta, ar išjungta.

1. Po funkcijos `send_relay_code` pridėkite šį kodą:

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

    Čia apibrėžiama funkcija relei valdyti pagal nustatytą laiką. Pirmiausia atsisakoma telemetrijos prenumeratos, kad laistymo metu nebūtų apdorojami dirvožemio drėgmės pranešimai. Tada siunčiama komanda įjungti relę. Tuomet laukiama `water_time` prieš siunčiant komandą relę išjungti. Galiausiai laukiama, kol dirvožemio drėgmės lygis stabilizuosis – `wait_time` sekundes. Tada vėl užsiprenumeruojama telemetrija.

1. Pakeiskite funkciją `handle_telemetry` į šią:

    ```python
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['soil_moisture'] > 450:
            threading.Thread(target=control_relay, args=(client,)).start()
    ```

    Šis kodas patikrina dirvožemio drėgmės lygį. Jei jis didesnis nei 450, dirvožemį reikia laistyti, todėl iškviečiama funkcija `control_relay` . Ši funkcija vykdoma atskiroje gijoje, fone.

1. Įsitikinkite, kad daiktų interneto įrenginys veikia, tada paleiskite šį kodą. Pakeiskite dirvožemio drėgmės lygį ir stebėkite, kas nutinka relei – ji turėtų įsijungti 5 sekundėms, tada likti išjungta bent 20 sekundžių ir vėl įsijungti tik tada, jei dirvožemio drėgmės nepakanka.

    ```output
    (.venv) ➜  soil-moisture-sensor-server ✗ python app.py
    Message received: {'soil_moisture': 457}
    Unsubscribing from telemetry
    Sending message: {'relay_on': True}
    Sending message: {'relay_on': False}
    Subscribing to telemetry
    Message received: {'soil_moisture': 302}
    ```

    Geras būdas tai išbandyti imituojamoje drėkinimo sistemoje – naudoti sausą dirvožemį ir rankiniu būdu pilti vandenį, kol relė įjungta, o relei išsijungus nustoti pilti.

> 💁 Šį kodą rasite aplanke [code-timing](../../../../../2-farm/lessons/3-automated-plant-watering/code-timing) .

> 💁 Jei norite naudoti siurblį tikrai drėkinimo sistemai kurti, galite naudoti [6 V vandens siurblį](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html) su [USB gnybtų maitinimo šaltiniu](https://www.adafruit.com/product/3628). Įsitikinkite, kad elektros tiekimas į siurblį arba iš jo prijungtas per relę.

---

## 🚀 Iššūkis

Ar galite sugalvoti kitų daiktų interneto ar kitų elektros prietaisų, kuriems būdinga panaši problema – praeina šiek tiek laiko, kol pavaros įtaiso poveikis pasiekia jutiklį? Tikriausiai tokių turite namuose arba mokykloje.

* Kokius parametrus jie matuoja?
* Kiek laiko praeina, kol parametras pasikeičia panaudojus pavaros įtaisą?
* Ar nieko tokio, jei parametras pasikeičia daugiau, nei reikia?
* Kaip prireikus jį vėl sugrąžinti iki reikiamos reikšmės?

## Testas po paskaitos

[Testas po paskaitos](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/14)

## Apžvalga ir savarankiškas mokymasis

* Daugiau apie reles, įskaitant jų istorinį naudojimą telefono stotyse, skaitykite [„Wikipedia“ relės puslapyje](https://wikipedia.org/wiki/Relay).

## Užduotis

[Sukurkite efektyvesnį laistymo ciklą](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->