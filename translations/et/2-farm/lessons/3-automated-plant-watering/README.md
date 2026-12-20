# Automaatne taimede kastmine

![Selle õppetunni visandlik ülevaade](../../../../../translated_images/et/lesson-7.30b5f577d3cb8e03.webp)

> Visandi autor [Nitya Narasimhan](https://github.com/nitya). Suurema versiooni nägemiseks klõpsake pildil.

Seda õppetundi õpetati osana sarjast [IoT for Beginnersi projekti 2 „Digitaalne põllumajandus“](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) kanalis [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![IoT-põhine automaatne taimede kastmine](https://img.youtube.com/vi/g9FfZwv9R58/0.jpg)](https://youtu.be/g9FfZwv9R58)

## Õppetunni-eelne viktoriin

[Õppetunni-eelne viktoriin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/13)

## Sissejuhatus

Eelmises õppetunnis õppisite mulla niiskust jälgima. Selles õppetunnis saate teada, kuidas ehitada automaatse kastmissüsteemi põhikomponendid, mis reageerivad mulla niiskusele. Samuti saate teada ajastuse kohta – sellest, et sensorid võivad muutustele reageerimiseks vajada aega ja täiturid võivad vajada aega, et muuta omadusi, mida sensorid mõõdavad.

Selles õppetunnis käsitleme järgmist:

* [Suure võimsusega seadmete juhtimine väikese võimsusega IoT-seadmest](#control-high-power-devices-from-a-low-power-iot-device)
* [Relee juhtimine](#control-a-relay)
* [Taime juhtimine MQTT kaudu](#control-a-relay)
* [Sensorite ja täiturite ajastus](#sensor-and-actuator-timing)
* [Ajastuse lisamine taime juhtserverisse](#add-timing-to-your-plant-control-server)

## Suure võimsusega seadmete juhtimine väikese võimsusega IoT-seadmest

IoT-seadmed kasutavad madalat pinget. Sellest piisab sensorite ja väikese võimsusega täiturite (nt LED-ide) jaoks, kuid sellest ei piisa suuremate seadmete, näiteks kastmiseks kasutatava veepumba juhtimiseks. Isegi väikesed pumbad, mida võiksite toataimede kastmiseks kasutada, tarbivad IoT arenduskomplekti jaoks liiga palju voolu ja põletaksid plaadi läbi.

> 🎓 Voolutugevus, mida mõõdetakse amprites (A), näitab elektrilaengu hulka, mis liigub läbi vooluahela. Pinge annab tõuke, voolutugevus näitab, kui suur see tõuge on. Voolutugevuse kohta saate lähemalt lugeda Vikipeedia lehelt [elektrivoolu kohta](https://wikipedia.org/wiki/Electric_current).

Lahendus on ühendada pump välise toiteallikaga ja kasutada täiturit pumba sisselülitamiseks, samamoodi nagu lülitaksite sisse valgusti. Selleks kulub vaid imeväike kogus energiat (teie kehas oleva energia kujul) et sõrm lülitit liigutaks, ühendades valgusti 110 V võrguelektriga/240 V.

![Valgusti lüliti lülitab valgusti sisse](../../../../../translated_images/et/light-switch.760317ad6ab8bd6d.webp)

> 🎓 [Võrguelektri](https://wikipedia.org/wiki/Mains_electricity) all mõeldakse elektrit, mida tarnitakse paljudes maailma paikades kodudesse ja ettevõtetesse riikliku taristu kaudu.

✅ IoT-seadmed suudavad tavaliselt anda 3,3 V või 5 V ja vähem kui 1 A (1 A) voolutugevust. Võrdluseks: võrguelektri pinge on enamasti 230 V (Põhja-Ameerikas 120 V ja Jaapanis 100 V)ning see suudab toita seadmeid, mis tarbivad 30 A.

Selleks saab kasutada mitmesuguseid täitureid, sealhulgas mehaanilisi seadmeid, mille saab kinnitada olemasolevate lülitite külge ja mis lülitavad neid sisse, jäljendades sõrme liigutust. Kõige levinum neist on relee.

### Releed

Relee on elektromehaaniline lüliti, mis muudab elektrisignaali mehaaniliseks liikumiseks, mis lülitab lüliti sisse. Relee põhiosa on elektromagnet.

> 🎓 [Elektromagnetid](https://wikipedia.org/wiki/Electromagnet) on magnetid, mis tekivad elektrivoolu juhtimisel läbi traadipooli. Kui vool sisse lülitatakse, muutub pool magnetiliseks. Kui vool välja lülitatakse, kaotab pool oma magnetilisuse.

![Sisselülitatuna tekitab elektromagnet magnetvälja, mis lülitab väljundahela lüliti sisse](../../../../../translated_images/et/relay-on.4db16a0fd6b66926.webp)

Relees toidab juhtahel elektromagnetit. Kui elektromagnet on sisse lülitatud, tõmbab see hooba, mis liigutab lülitit, sulgeb kontaktipaari ja sulgeb väljundahela.

![Väljalülitatuna ei tekita elektromagnet magnetvälja ning väljundahela lüliti lülitatakse välja](../../../../../translated_images/et/relay-off.c34a178a2960fecd.webp)

Kui juhtahel on välja lülitatud, lülitub elektromagnet välja, vabastab hoova ja avab kontaktid, lülitades väljundahela välja. Releed on digitaalsed täiturid – kõrge signaal lülitab relee sisse ja madal signaal välja.

Väljundahelat saab kasutada täiendavate seadmete, näiteks kastmissüsteemi, toiteks. IoT-seade saab relee sisse lülitada, sulgedes väljundahela, mis annab kastmissüsteemile toite ja kastab taimi. Seejärel saab IoT-seade relee välja lülitada, katkestades kastmissüsteemi toite ja peatades vee pealevoolu.

![Relee lülitub sisse, pannes tööle pumba, mis saadab taime juurde vett](../../../../../images/strawberry-pump.gif)

Ülalolevas videos lülitatakse relee sisse. Releel süttib LED, mis näitab, et see on sisse lülitatud (mõnel releemoodulil on LED-id, mis näitavad, kas relee on sisse või välja lülitatud)ning pump saab toite, lülitub sisse ja pumpab taimele vett.

> 💁 Releesid saab kasutada ka kahe väljundahela vahel lülitamiseks, mitte ainult ühe ahela sisse- ja väljalülitamiseks. Hoova liikumisel liigub lüliti ühe väljundahela sulgemiselt teise sulgemisele; tavaliselt on neil ühine toiteühendus või maandusühendus.

✅ Uurige lähemalt: Releesid on mitut tüüpi ning need erinevad näiteks selle poolest, kas juhtimisahel lülitab toite rakendamisel relee sisse või välja, või selle poolest, kas neil on mitu väljundahelat. Uurige nende eri tüüpide kohta.

Hoova liikumisel kuulete tavaliselt selget klõpsatust, kui see elektromagnetiga kokku puutub.

> 💁 Relee võib ühendada nii, et ühenduse loomine katkestab tegelikult relee toite ja lülitab selle välja; seejärel saab relee uuesti toite ja lülitub sisse ning nii edasi. Seetõttu klõpsub relee väga kiiresti ja teeb sumisevat häält. Nii töötasid mõned esimesed elektriliste uksekellade summerid.

### Relee toide

Elektromagnet ei vaja aktiveerumiseks ja hoova tõmbamiseks palju energiat; seda saab juhtida IoT arenduskomplekti 3,3 V või 5 V väljundiga. Sõltuvalt releest suudab väljundahel edastada palju rohkem võimsust, sealhulgas võrgupinget või isegi tööstuslikuks kasutamiseks vajalikku suuremat võimsust. Nii saab IoT arenduskomplekt juhtida kastmissüsteemi, alates ühe taime väikesest pumbast kuni terve suure kaubandusliku farmi tööstussüsteemini.

![Grove'i relee, millel on märgistatud juhtahel, väljundahel ja relee](../../../../../translated_images/et/grove-relay-labelled.293e068f5c3c2a19.webp)

Ülaloleval pildil on Grove'i relee. Juhtahel ühendatakse IoT-seadmega ning relee lülitatakse sisse või välja 3,3 V või 5 V abil. Väljundahelal on kaks klemmi, millest kumbki võib olla toide või maandus. Väljundahel talub kuni 250 V pinget ja 10 A voolutugevust, millest piisab mitmesugustele võrgutoitel seadmetele. Saadaval on ka veel suurema võimsusega releesid.

![Relee kaudu ühendatud pump](../../../../../translated_images/et/pump-wired-to-relay.66c5cfc0d8918990.webp)

Ülaloleval pildil saab pump toite relee kaudu. Punane juhe ühendab USB-toiteallika +5 V klemmi relee väljundahela ühe klemmiga ja teine punane juhe ühendab väljundahela teise klemmi pumbaga. Must juhe ühendab pumba USB-toiteallika maandusega. Kui relee sisse lülitub, sulgeb see vooluahela, edastades pumbale 5 V, mis paneb pumba tööle.

## Relee juhtimine

Releed saate juhtida oma IoT arenduskomplektist.

### Ülesanne – relee juhtimine

Järgige sobivat juhendit, et juhtida releed oma IoT-seadme abil:

* [Arduino – Wio Terminal](wio-terminal-relay.md)
* [Ühe pardaarvutiga arvuti – Raspberry Pi](pi-relay.md)
* [Ühe pardaarvutiga arvuti – virtuaalseade](virtual-device-relay.md)

## Taime juhtimine MQTT kaudu

Siiani juhib releed otse IoT-seade, lähtudes ühest mulla niiskuse näidust. Kaubanduslikus kastmissüsteemis on juhtimisloogika tsentraliseeritud, et kastmisotsuseid saaks teha mitme sensori andmete põhjal ja kõiki seadistusi saaks muuta ühes kohas. Selle simuleerimiseks saate releed MQTT kaudu juhtida.

### Ülesanne – relee juhtimine MQTT kaudu

1. Lisage vajalikud MQTT teegid,/pip-paketid ja kood oma `soil-moisture-sensor` projekti, et luua ühendus MQTT-ga. Pange kliendi ID-ks `soilmoisturesensor_client` mille ette lisage oma ID.

    > ⚠️ Vajaduse korral vaadake [juhiseid MQTT-ga ühenduse loomiseks projekti 1 õppetunnis 4](../../../1-getting-started/lessons/4-connect-internet/README.md#connect-your-iot-device-to-mqtt).

1. Lisage seadme kood, mis saadab mulla niiskuse näitudega telemeetriat. Määrake telemeetriasõnumi atribuudiks `soil_moisture`.

    > ⚠️ Vajaduse korral vaadake [juhiseid telemeetria MQTT-sse saatmiseks projekti 1 õppetunnis 4](../../../1-getting-started/lessons/4-connect-internet/README.md#send-telemetry-from-your-iot-device).

1. Looge kohalik serverikood, mis tellib telemeetriat ja saadab relee juhtimise käsu, ning salvestage see kausta nimega `soil-moisture-sensor-server`. Määrake käsusõnumi atribuudiks `relay_on`ja kliendi ID-ks `soilmoisturesensor_server` mille ette lisage oma ID. Kasutage sama struktuuri nagu projekti 1 õppetunnis 4 kirjutatud serverikoodis, sest lisate sellele koodile hiljem selles õppetunnis juurde.

    > ⚠️ Vajaduse korral vaadake [juhiseid telemeetria MQTT-sse saatmiseks](../../../1-getting-started/lessons/4-connect-internet/README.md#write-the-server-code) ja [käskude MQTT kaudu saatmiseks](../../../1-getting-started/lessons/4-connect-internet/README.md#send-commands-to-the-mqtt-broker) projekti 1 õppetunnis 4.

1. Lisage seadme kood, mis juhib releed vastuvõetud käskude põhjal, kasutades sõnumi `relay_on` atribuuti. Saatke väärtus true, kui `relay_on` on `soil_moisture` suurem kui 450; muul juhul saatke false, nagu tegite varem IoT-seadme jaoks lisatud loogikas.

    > ⚠️ Vajaduse korral vaadake [juhiseid MQTT kaudu saabunud käskudele reageerimiseks projekti 1 õppetunnis 4](../../../1-getting-started/lessons/4-connect-internet/README.md#handle-commands-on-the-iot-device).

> 💁 Selle koodi leiate kaustast [code-mqtt](../../../../../2-farm/lessons/3-automated-plant-watering/code-mqtt) .

Veenduge, et kood töötab teie seadmes ja kohalikus serveris, ning katsetage seda, muutes mulla niiskustaset. Selleks muutke virtuaalsensori saadetavaid väärtusi või muutke mulla niiskustaset vett lisades või sensorit mullast eemaldades.

## Sensorite ja täiturite ajastus

Õppetunni 3 ajal ehitasite öölambi – LED-i, mis süttib kohe, kui valgussensor tuvastab vähese valguse. Valgussensor tuvastas valgustaseme muutuse kohe ja seade suutis kiiresti reageerida; seda piiras ainult viivitus `loop` funktsioonis või `while True:` tsüklis. IoT-arendajana ei saa te alati nii kiirele tagasisideahelale loota.

### Mulla niiskuse ajastus

Kui tegite eelmise õppetunni mulla niiskuse kohta füüsilise sensoriga, märkasite ilmselt, et pärast taime kastmist kulus mulla niiskuse näidu langemiseks mõni sekund. Põhjus ei ole sensori aeglus, vaid see, et vee läbi mulla imbumine võtab aega.

> 💁 Kui kastsite sensorile liiga lähedal, võisite näha näidu kiiret langust, millele järgnes tõus – selle põhjustab sensori läheduses oleva vee levimine ülejäänud mulda, vähendades sensori juures mulla niiskust.

![Mulla niiskuse näit 658 kastmise ajal ei muutu; see langeb 320-ni alles siis, kui vesi on läbi mulla imbunud](../../../../../translated_images/et/soil-moisture-travel.a0e31af222cf1438.webp)

Ülaloleval joonisel on mulla niiskuse näit 658. Taime kastetakse, kuid näit ei muutu kohe, sest vesi pole veel sensorini jõudnud. Kastmine võib isegi lõppeda enne, kui vesi sensorini jõuab ja väärtus langeb, näidates uut niiskustaset.

Kui kirjutaksite mulla niiskuse näidu põhjal relee kaudu kastmissüsteemi juhtimiseks koodi, peaksite seda viivitust arvesse võtma ja lisama IoT-seadmesse nutikama ajastuse.

✅ Mõelge korraks, kuidas saaksite seda teha.

### Sensorite ja täiturite ajastuse juhtimine

Kujutage ette, et teil paluti ehitada farmi jaoks kastmissüsteem. Mulla tüübi põhjal on kindlaks tehtud, et kasvatatavate taimede ideaalne mulla niiskustase vastab analoogpingele 400–450.

Võiksite seadme programmeerida samamoodi nagu öölambi: kui sensori näit on üle 450, lülitage relee sisse, et käivitada pump. Probleem on selles, et veel kulub aega, et jõuda pumbast läbi mulla sensorini. Sensor peatab vee juurdevoolu, kui tuvastab taseme 450, kuid näit jätkab langemist, sest pumbatud vesi imbub endiselt läbi mulla. Tulemuseks on veeraiskamine ja juurte kahjustamise oht.

✅ Pidage meeles – liigne vesi võib taimedele olla sama kahjulik kui veepuudus ning see raiskab väärtuslikku ressurssi.

Parem lahendus on mõista, et täituri sisselülitamise ja anduri loetava omaduse muutumise vahel on viivitus. See tähendab, et andur ei peaks mitte ainult enne väärtuse uuesti mõõtmist veidi ootama, vaid ka täitur tuleks mõneks ajaks välja lülitada, enne kui tehakse järgmine andurimõõtmine.

Kui kaua peaks relee korraga sees olema? Parem on olla ettevaatlik ja lülitada relee sisse vaid lühikeseks ajaks, seejärel oodata, kuni vesi imbub läbi pinnase, ning siis niiskustaset uuesti kontrollida. Vett saab alati juurde lisada, aga mullast seda eemaldada ei saa.

> 💁 Selline ajastuse juhtimine sõltub väga konkreetsest asjade interneti seadmest, mida ehitad, mõõdetavast omadusest ning kasutatavatest anduritest ja täituritest.

![Veepumba kaudu kastetav maasikataim, kus pump on ühendatud releega. Nii relee kui ka taime mulla niiskuse andur on ühendatud Raspberry Pi-ga](../../../../../translated_images/et/strawberry-with-pump.b410fc72ac6aabad.webp)

Näiteks on mul maasikataim, mille mulla niiskuse andur ja pump on juhitud relee abil. Olen täheldanud, et pärast vee lisamist kulub mulla niiskuse näidu stabiliseerumiseks umbes 20 sekundit. See tähendab, et pean relee välja lülitama ja ootama 20 sekundit, enne kui niiskustaset kontrollin. Eelistan, et vett oleks pigem liiga vähe kui liiga palju – saan pumba alati uuesti sisse lülitada, aga taimest vett välja võtta ei saa.

![1. samm: mõõda. 2. samm: lisa vett. 3. samm: oota, kuni vesi imbub läbi pinnase. 4. samm: mõõda uuesti](../../../../../translated_images/et/soil-moisture-delay.865f3fae206db01d.webp)

See tähendab, et kõige parem oleks kasutada kastmistsüklit, mis näeb välja umbes nii:

* Lülita pump 5 sekundiks sisse
* Oota 20 sekundit
* Kontrolli mulla niiskust
* Kui niiskustase on endiselt vajalikust suurem, korda eelnevaid samme

5 sekundit võib pumba jaoks olla liiga pikk aeg, eriti kui niiskustase ületab vajalikku vaid veidi. Sobiva ajastuse leidmiseks tasub seda katsetada ja seejärel andurilt saadud andmete põhjal kohandada, kasutades pidevat tagasisideahelat. Nii võib jõuda ka täpsema ajastuseni, näiteks lülitada pump sisse 1 sekundiks iga 100 ühiku kohta, mille võrra mulla niiskus vajalikku taset ületab, selle asemel et kasutada kindlat 5 sekundit.

✅ Uuri lähemalt: kas on veel muid ajastusega seotud asjaolusid? Kas taime võib kasta alati, kui mulla niiskus on liiga väike, või on taimede kastmiseks teatud kellaajad sobivamad ja teised ebasobivamad?

> 💁 Välistingimustes kasvavate taimede automaatse kastmissüsteemi juhtimisel saab arvestada ka ilmaprognoosidega. Kui oodata on vihma, võib kastmise kuni vihma lõppemiseni edasi lükata. Selleks ajaks võib muld olla piisavalt niiske ja kastmist polegi vaja – nii on see palju tõhusam kui vee raiskamine vahetult enne vihma kastmisele.

## Lisa taime juhtserverile ajastus

Serveri koodi saab muuta nii, et lisada kastmistsükli ajastuse juhtimine ja oodata mulla niiskustaseme muutumist. Relee ajastuse juhtimiseks peab server kasutama järgmist loogikat:

1. Saabub telemeetriasõnum
1. Kontrolli mulla niiskustaset
1. Kui see on sobiv, ära tee midagi. Kui näit on liiga kõrge (ehk mulla niiskus on liiga väike) siis:
    1. Saada käsk relee sisselülitamiseks
    1. Oota 5 sekundit
    1. Saada käsk relee väljalülitamiseks
    1. Oota 20 sekundit, kuni mulla niiskustase stabiliseerub

Kastmistsükkel ehk aeg telemeetriasõnumi saabumisest kuni mulla niiskustaseme andmete töötlemisvalmiduseni kestab umbes 25 sekundit. Saadame mulla niiskustaseme andmeid iga 10 sekundi järel, seega saabub sõnum ajal, mil server ootab niiskustaseme stabiliseerumist, ning see võib käivitada uue kastmistsükli.

Selle vältimiseks on kaks võimalust:

* Muuda asjade interneti seadme koodi nii, et see saadaks telemeetriat ainult kord minutis. Nii jõuab kastmistsükkel enne järgmise sõnumi saatmist lõppeda.
* Lõpeta kastmistsükli ajaks telemeetria tellimine

Esimene võimalus pole suurte farmide puhul alati hea lahendus. Põllumees võib soovida koguda mulla niiskustaseme andmeid ka kastmise ajal, et neid hiljem analüüsida – näiteks saada ülevaade veevoolust farmi eri piirkondades ja suunata kastmist täpsemalt. Teine võimalus on parem: kood lihtsalt eirab telemeetriat, kui seda kasutada ei saa, kuid telemeetria on endiselt saadaval teistele teenustele, mis võivad seda tellida.

> 💁 Asjade interneti andmeid ei saadeta ainult ühest seadmest ühele teenusele. Selle asemel saavad paljud seadmed saata andmeid vahendajale ning paljud teenused saavad neid vahendajalt kuulata. Näiteks võib üks teenus kuulata mulla niiskuse andmeid ja salvestada need andmebaasi, et neid hiljem analüüsida. Teine teenus võib sama telemeetriat kuulata ja kasutada seda niisutussüsteemi juhtimiseks.

### Ülesanne – lisa taime juhtserverile ajastus

Uuenda serveri koodi nii, et relee töötaks 5 sekundit ja seejärel oodataks 20 sekundit.

1. Ava `soil-moisture-sensor-server` kaust VS Code'is, kui see pole juba avatud. Veendu, et virtuaalkeskkond oleks aktiveeritud.

1. Ava `app.py` fail

1. Lisa järgmine kood `app.py` faili olemasolevate importlausete järele:

    ```python
    import threading
    ```

    See lause impordib `threading` Pythoni teekidest; threading võimaldab Pythonil ootamise ajal muud koodi käivitada.

1. Lisa järgmine kood enne `handle_telemetry` funktsiooni, mis töötleb serveri koodi vastu võetud telemeetriasõnumeid:

    ```python
    water_time = 5
    wait_time = 20
    ```

    See määrab, kui kaua releed sees hoida (`water_time`), ning kui kaua pärast seda oodata, enne kui mulla niiskust kontrollida (`wait_time`).

1. Lisa selle koodi järele järgmine:

    ```python
    def send_relay_command(client, state):
        command = { 'relay_on' : state }
        print("Sending message:", command)
        client.publish(server_command_topic, json.dumps(command))
    ```

    See kood määratleb funktsiooni nimega `send_relay_command` , mis saadab relee juhtimiseks MQTT kaudu käsu. Telemeetria luuakse sõnastikuna ja teisendatakse seejärel JSON-stringiks. Parameetrile `state` edastatav väärtus määrab, kas relee peaks olema sisse või välja lülitatud.

1. Pärast funktsiooni `send_relay_code` lisa järgmine kood:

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

    See määratleb funktsiooni relee juhtimiseks määratud ajastuse alusel. Kõigepealt lõpetab see telemeetria tellimise, et mulla niiskuse sõnumeid kastmise ajal ei töödeldaks. Seejärel saadab see käsu relee sisselülitamiseks. Seejärel ootab see `water_time` enne käsu saatmist relee väljalülitamiseks. Lõpuks ootab see mulla niiskustaseme stabiliseerumist `wait_time` sekundit. Seejärel tellib see telemeetria uuesti.

1. Muuda funktsioon `handle_telemetry` järgmiseks:

    ```python
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['soil_moisture'] > 450:
            threading.Thread(target=control_relay, args=(client,)).start()
    ```

    See kood kontrollib mulla niiskustaset. Kui see on suurem kui 450, vajab muld kastmist ja kood kutsub välja funktsiooni `control_relay` . See funktsioon käivitatakse eraldi lõimes ja töötab taustal.

1. Veendu, et asjade interneti seade töötab, ja käivita seejärel see kood. Muuda mulla niiskustaset ja jälgi, mis releega juhtub – see peaks 5 sekundiks sisse lülituma ja seejärel vähemalt 20 sekundiks välja jääma. Relee lülitub uuesti sisse ainult siis, kui mulla niiskustase pole piisav.

    ```output
    (.venv) ➜  soil-moisture-sensor-server ✗ python app.py
    Message received: {'soil_moisture': 457}
    Unsubscribing from telemetry
    Sending message: {'relay_on': True}
    Sending message: {'relay_on': False}
    Subscribing to telemetry
    Message received: {'soil_moisture': 302}
    ```

    Hea viis seda simuleeritud niisutussüsteemis katsetada on kasutada kuiva mulda ja valada vett käsitsi juurde, kuni relee on sisse lülitatud. Lõpeta vee valamine, kui relee välja lülitub.

> 💁 Selle koodi leiad kaustast [code-timing](../../../../../2-farm/lessons/3-automated-plant-watering/code-timing) .

> 💁 Kui soovid päris niisutussüsteemi ehitamiseks kasutada pumpa, võid kasutada [6 V veepumpa](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html) koos [USB-toiteallikaga, millel on klemmid](https://www.adafruit.com/product/3628). Veendu, et pumba toiteühendus kulgeks läbi relee.

---

## 🚀 Väljakutse

Kas oskad nimetada mõnda muud asjade interneti või elektriseadet, millel on sarnane probleem ja mille puhul kulub aega, enne kui täituri mõju andurini jõuab? Tõenäoliselt on sul mõni selline seade kodus või koolis.

* Milliseid omadusi need mõõdavad?
* Kui kaua läheb pärast täituri kasutamist aega, enne kui omadus muutub?
* Kas on lubatav, et omadus muutub vajalikust väärtusest kaugemale?
* Kuidas saab selle vajaduse korral vajalikule väärtusele tagasi viia?

## Loengujärgne viktoriin

[Loengujärgne viktoriin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/14)

## Kordamine ja iseseisev õppimine

* Loe lisaks releede kohta, sealhulgas nende ajaloolise kasutamise kohta telefonijaamades, lehelt [Wikipedia relee lehelt](https://wikipedia.org/wiki/Relay).

## Ülesanne

[Loo tõhusam kastmistsükkel](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->