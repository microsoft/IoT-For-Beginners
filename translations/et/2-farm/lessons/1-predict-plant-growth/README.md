# Ennusta taimede kasvu IoT abil

![Selle õppetunni sketšmärkmete ülevaade](../../../../../translated_images/et/lesson-5.42b234299279d263.webp)

> Sketšmärkmed: [Nitya Narasimhan](https://github.com/nitya). Suurema versiooni nägemiseks klõpsake pilti.

## Loengueelne viktoriin

[Loengueelne viktoriin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Sissejuhatus

Taimed vajavad kasvamiseks teatud asju – vett, süsinikdioksiidi, toitaineid, valgust ja soojust. Selles õppetunnis õpite õhutemperatuuri mõõtmise abil arvutama taimede kasvu- ja küpsemiskiirust.

Selles õppetunnis käsitleme järgmist:

* [Digitaalne põllumajandus](#digital-agriculture)
* [Miks on temperatuur põllumajanduses oluline?](#why-is-temperature-important-when-farming)
* [Ümbritseva õhu temperatuuri mõõtmine](#measure-ambient-temperature)
* [Kasvukraadpäevad (GDD)](#growing-degree-days)
* [GDD arvutamine temperatuurianduri andmete põhjal](#calculate-gdd-using-temperature-sensor-data)

## Digitaalne põllumajandus

Digitaalne põllumajandus muudab põllumajandust, kasutades andmete kogumiseks, salvestamiseks ja analüüsimiseks tööriistu. Praegu elame ajastul, mida Maailma Majandusfoorum nimetab neljandaks tööstusrevolutsiooniks, ning digitaalse põllumajanduse esiletõusu on nimetatud neljandaks põllumajandusrevolutsiooniks ehk põllumajanduseks 4.0.

> 🎓 Digitaalse põllumajanduse mõiste hõlmab ka kogu „põllumajanduse väärtusahelat” ehk kogu teekonda talust toidulauale. See hõlmab toodangu kvaliteedi jälgimist toidu transportimise ja töötlemise ajal, lao- ja e-kaubandussüsteeme ning isegi traktorite rentimise rakendusi!

Need muutused võimaldavad põllumajandustootjatel suurendada saagikust, kasutada vähem väetisi ja pestitsiide ning vett tõhusamalt. Kuigi neid kasutatakse peamiselt jõukamates riikides, muutuvad andurid ja muud seadmed tasapisi odavamaks ning seetõttu kättesaadavamaks ka arenguriikides.

Mõned digitaalse põllumajanduse abil võimalikuks saanud võtted on järgmised:

* Temperatuuri mõõtmine – temperatuuri mõõtmine võimaldab põllumajandustootjatel ennustada taimede kasvu ja küpsemist.
* Automaatne kastmine – mulla niiskuse mõõtmine ja kastmissüsteemide sisselülitamine siis, kui muld on liiga kuiv, mitte kastmine kindla ajakava järgi. Ajakava järgi kastmine võib kuiva ja kuuma perioodi ajal jätta põllukultuurid veeta või vihma korral neid üle kasta. Kastes ainult siis, kui muld seda vajab, saavad põllumajandustootjad veekasutust optimeerida.
* Kahjuritõrje – põllumajandustootjad saavad kasutada automatiseeritud robotitele või droonidele paigaldatud kaameraid kahjurite leidmiseks ning seejärel kasutada pestitsiide ainult seal, kus vaja. Nii väheneb nii kasutatavate pestitsiidide kogus kui ka nende äravool kohalikesse veekogudesse.

✅ Uurige teemat. Milliseid muid võtteid kasutatakse põllumajanduse saagikuse parandamiseks?

> 🎓 Mõistet „täppispõllumajandus” kasutatakse põllukultuuride vaatlemise, mõõtmise ja nendele reageerimise kohta põllu või isegi selle üksikute osade kaupa. See hõlmab vee-, toitainete- ja kahjuritaseme mõõtmist ning olukorrale täpset reageerimist, näiteks ainult väikese põlluala kastmist.

## Miks on temperatuur põllumajanduses oluline?

Taimede kohta õppides õpetatakse enamikule õpilastest vee, valguse ja süsinikdioksiidi (CO<sub>2</sub>) ning toitainete vajalikkust. Taimed vajavad kasvamiseks ka soojust – seetõttu puhkevad taimed kevadel temperatuuri tõustes õitsele, lumikellukesed ja nartsissid võivad lühikese sooja perioodi tõttu varakult tärgata ning kasvuhooned ja taimelavad sobivad taimede kasvatamiseks nii hästi.

> 🎓 Taimelavad ja kasvuhooned täidavad sarnast ülesannet, kuid neil on üks oluline erinevus. Taimelavasid köetakse kunstlikult, mis võimaldab põllumajandustootjatel temperatuuri täpsemalt reguleerida; kasvuhooned saavad soojust päikeselt ning tavaliselt saab temperatuuri reguleerida ainult akende või muude avade abil, mille kaudu soojust välja lasta.

Taimedel on baastemperatuur ehk miinimumtemperatuur, optimaalne temperatuur ja maksimumtemperatuur, mis kõik põhinevad ööpäeva keskmistel temperatuuridel.

* Baastemperatuur – madalaim ööpäeva keskmine temperatuur, mille juures taim kasvab.
* Optimaalne temperatuur – sobivaim ööpäeva keskmine temperatuur, mille juures taim kõige rohkem kasvab.
* Maksimumtemperatuur – kõrgeim temperatuur, mida taim talub. Sellest kõrgemal temperatuuril peatab taim kasvu, et püüda vett säästa ja ellu jääda.

> 💁 Need on keskmised temperatuurid, mis on arvutatud päevase ja öise temperatuuri põhjal. Taimed vajavad ka päeval ja öösel erinevaid temperatuure, et fotosünteesida tõhusamalt ja säästa öösel energiat.

Igal taimeliigil on erinevad baas-, optimaal- ja maksimumtemperatuuri väärtused. Seetõttu kasvavad mõned taimed hästi kuumades ja teised külmemates riikides.

✅ Uurige teemat. Vaadake, kas leiate oma aias, koolis või kohalikus pargis kasvavate taimede baastemperatuuri.

![Graafik, mis näitab kasvukiiruse tõusu temperatuuri tõustes ja seejärel langust, kui temperatuur muutub liiga kõrgeks](../../../../../translated_images/et/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

Ülaloleval graafikul on näide kasvukiiruse ja temperatuuri graafikust. Baastemperatuurist madalamal kasv puudub. Kasvukiirus suureneb kuni optimaalse temperatuurini ja langeb seejärel pärast haripunkti saavutamist. Maksimumtemperatuuril kasv peatub.

Graafiku kuju on taimeliigiti erinev. Mõnel liigil langeb kasvukiirus pärast optimaalset temperatuuri järsemalt, teistel tõuseb see baas- ja optimaalse temperatuuri vahel aeglasemalt.

> 💁 Parima kasvu saavutamiseks peab põllumajandustootja teadma kolme temperatuuriväärtust ja mõistma kasvatatavate taimede graafikute kuju.

Kui põllumajandustootja saab temperatuuri reguleerida, näiteks kaubanduslikus taimelavas, saab ta tingimusi oma taimede jaoks optimeerida. Näiteks kasvatatakse tomatite kaubanduslikus taimelavas kiirema kasvu saavutamiseks päeval umbes 25 °C ja öösel 20 °C juures.

> 🍅 Nende temperatuuride kombineerimine tehisvalgustuse, väetiste ja reguleeritud CO<sub>2</sub> tasemega võimaldab kaubanduslikel kasvatajatel taimi aasta ringi kasvatada ja koristada.

## Ümbritseva õhu temperatuuri mõõtmine

Ümbritseva õhu temperatuuri mõõtmiseks saab kasutada IoT-seadmetega temperatuuriandureid.

### Ülesanne – temperatuuri mõõtmine

Temperatuuri jälgimiseks oma IoT-seadme abil järgige asjakohast juhendit:

* [Arduino – Wio Terminal](wio-terminal-temp.md)
* [Üheplaadiarvuti – Raspberry Pi](pi-temp.md)
* [Üheplaadiarvuti – virtuaalne seade](virtual-device-temp.md)

## Kasvukraadpäevad

Kasvukraadpäevad (tuntud ka kui kasvukraadiühikud) on temperatuuri põhjal taimede kasvu mõõtmise viis. Eeldades, et taimel on piisavalt vett, toitaineid ja CO<sub>2</sub>, määrab temperatuur kasvukiiruse.

Kasvukraadpäevad ehk GDD arvutatakse iga päeva kohta: selleks lahutatakse päeva keskmisest Celsiuse temperatuurist taimede baastemperatuur. Iga taim vajab kasvamiseks, õitsemiseks või saagi andmiseks ja valmimiseks teatud arvu GDD-sid. Mida rohkem GDD-sid päevas koguneb, seda kiiremini taim kasvab.

> 🇺🇸 Ameeriklased saavad kasvukraadpäevi arvutada ka Fahrenheiti järgi. 5 GDD<sup>C</sup> (kasvukraadpäeva Celsiuse järgi) vastab 9 GDD-le<sup>F</sup> (kasvukraadpäevale Fahrenheiti järgi).

GDD täielik valem on veidi keeruline, kuid sageli kasutatakse hea lähendina lihtsustatud võrrandit:

![GDD = T max + T min jagatud 2-ga, millest lahutatakse T base](../../../../../translated_images/et/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** – see on kasvukraadpäevade arv
* **T<sub>max</sub>** – see on ööpäeva maksimaalne temperatuur Celsiuse kraadides
* **T<sub>min</sub>** – see on ööpäeva minimaalne temperatuur Celsiuse kraadides
* **T<sub>base</sub>** – see on taimede baastemperatuur Celsiuse kraadides

> 💁 On olemas valemi variante, mis arvestavad olukordi, kus T<sub>max</sub> on üle 30 °C või T<sub>min</sub> on madalam kui T<sub>base</sub>, kuid praegu jätame need arvestamata.

### Näide – mais/Mais 🌽

Olenevalt sordist vajab mais (ehk mais) valmimiseks 800–2700 GDD-d ja selle baastemperatuur on 10 °C.

Esimesel päeval, mil temperatuur ületas baastemperatuuri, mõõdeti järgmised temperatuurid:

| Mõõtmine | Temp °C |
| :---------- | :-----: |
| Maksimaalne     | 16      |
| Minimaalne     | 12      |

Asendame need arvud arvutuses:

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

Arvutuse tulemus on järgmine:

![GDD = 16 + 12 jagatud 2-ga, millest lahutatakse 10; vastus on 4](../../../../../translated_images/et/gdd-calculation-corn.64a58b7a7afcd0df.webp)

Sel päeval kogunes maisil 4 GDD-d. Eeldades, et maisisort vajab valmimiseks 800 GDD-d, vajab see küpseks saamiseks veel 796 GDD-d.

✅ Uurige teemat. Vaadake, kas leiate oma aias, koolis või kohalikus pargis kasvavate taimede puhul, mitu GDD-d on nende küpsemiseks või saagi andmiseks vaja.

## GDD arvutamine temperatuurianduri andmete põhjal

Taimed ei kasva kindlate kuupäevade järgi – näiteks ei saa seemet külvates teada, et taim kannab vilja täpselt 100 päeva pärast. Põllumajandustootja saab selle asemel hinnata, kui kaua taime kasvamine aega võtab, ning seejärel iga päev kontrollida, millal saak on valmis.

Suures talus mõjutab see tööjõukulu märkimisväärselt ning on oht, et põllumajandustootja ei märka ootamatult varakult valmivat saaki. Temperatuure mõõtes saab ta arvutada taime kogutud GDD-d ja kontrollida taimi alles siis, kui eeldatav valmimisaeg läheneb.

IoT-seadme abil temperatuuriandmeid kogudes saab põllumajandustootja lasta endale automaatselt teatada, kui taimed on valmimisele lähedal. Tüüpilise lahenduse korral mõõdavad IoT-seadmed temperatuuri ja avaldavad seejärel telemeetriaandmed Interneti kaudu, kasutades näiteks MQTT-d. Serveri kood kuulab neid andmeid ja salvestab need kuhugi, näiteks andmebaasi. Seejärel saab andmeid analüüsida, näiteks käivitada öösel toimingu, mis arvutab päeva GDD-d, liidab kokku iga põllukultuuri seni kogunenud GDD-d ja annab märku, kui taim on valmimisele lähedal.

![Telemeetriaandmed saadetakse serverisse ja salvestatakse seejärel andmebaasi](../../../../../translated_images/et/save-telemetry-database.ddc9c6bea0c5ba39.webp)

Serveri kood saab andmeid täiendada ka lisateabega. Näiteks võib IoT-seade avaldada tunnuse, mis näitab, millise seadmega on tegu, ning serveri kood saab selle abil otsida seadme asukoha ja teada saada, milliseid põllukultuure see jälgib. Samuti saab lisada põhiandmeid, näiteks praeguse kellaaja, sest mõnel IoT-seadmel puudub täpse kellaaja jälgimiseks vajalik riistvara või on Internetist praeguse kellaaja lugemiseks vaja lisakoodi.

✅ Miks võivad teie arvates eri põldude temperatuurid erineda?

### Ülesanne – temperatuuriteabe avaldamine

Temperatuuriandmete MQTT kaudu avaldamiseks oma IoT-seadme abil, et neid saaks hiljem analüüsida, järgige asjakohast juhendit:

* [Arduino – Wio Terminal](wio-terminal-temp-publish.md)
* [Üheplaadiarvuti – Raspberry Pi/Virtuaalne IoT-seade](single-board-computer-temp-publish.md)

### Ülesanne – temperatuuriteabe salvestamine

Kui IoT-seade on telemeetria avaldamisega alustanud, saab kirjutada serveri koodi, mis tellib need andmed ja salvestab need. Andmebaasi salvestamise asemel salvestab serveri kood need komadega eraldatud väärtuste (CSV) faili. CSV-failid salvestavad andmed tekstina ridadeks, kus väärtused on eraldatud komadega ja iga kirje asub uuel real. See on mugav, inimesele loetav ja laialdaselt toetatud viis andmete failina salvestamiseks.

CSV-failis on kaks veergu – *kuupäev* ja *temperatuur*. Veeru *kuupäev* väärtuseks määratakse kuupäev ja kellaaeg, mil server sõnumi vastu võttis; veeru *temperatuur* väärtus pärineb telemeetriasõnumist.

1. Korrake 4. õppetunni samme, et luua telemeetriat telliv serveri kood. Käskude avaldamiseks vajalikku koodi pole vaja lisada.

    Selleks tuleb teha järgmist:

    * Seadistage ja aktiveerige Pythoni virtuaalkeskkond

    * Installige pakett paho-mqtt pip abil

    * Kirjutage kood, mis kuulab telemeetria teemas avaldatud MQTT-sõnumeid

      > ⚠️ Vajaduse korral vaadake [4. õppetunni juhiseid telemeetria vastuvõtmiseks mõeldud Pythoni rakenduse loomiseks](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Andke projekti kaustale nimi `temperature-sensor-server`.

1. Veenduge, et `client_name` kajastaks seda projekti:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Lisage faili algusesse, olemasolevate importlausete alla, järgmised impordid:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    See impordib failide lugemise teegi, CSV-failidega töötamise teegi ning kuupäevade ja kellaaegadega seotud abiteegi.

1. Lisage enne `handle_telemetry` funktsiooni järgmine kood:

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    See kood määrab mõned konstandid kirjutatava faili nime ja CSV-faili veerupäiste jaoks. CSV-faili esimene rida sisaldab tavaliselt komadega eraldatud veerupäiseid.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Lisa järgmine kood funktsiooni `handle_telemetry` lõppu:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    See kood avab CSV-faili ja lisab seejärel lõppu uue rea. Rida sisaldab praegust kuupäeva ja kellaaega inimloetavas vormingus ning sellele järgneb IoT-seadmelt saadud temperatuur. Andmed salvestatakse [ISO 8601 vormingus](https://wikipedia.org/wiki/ISO_8601) koos ajavööndiga, kuid ilma mikrosekunditeta.

1. Käivita see kood samamoodi nagu varem ja veendu, et sinu IoT-seade saadab andmeid. Fail nimega `temperature.csv` luuakse samasse kausta. Kui selle avad, näed kuupäevi/ja kellaaegu ning temperatuurimõõtmisi:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Käivita seda koodi mõnda aega, et andmeid koguda. Ideaalis peaksid seda käivitama terve päeva, et koguda GDD arvutamiseks piisavalt andmeid.

    > 💁 Kui kasutad virtuaalset IoT-seadet, märgi ruut „random” ja määra vahemik, et tagastatav temperatuuriväärtus ei oleks iga kord sama.
    ![Märgi ruut „random” ja määra vahemik](../../../../../translated_images/et/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Kui soovid seda käivitada terve päeva, pead veenduma, et arvuti, milles serverikood töötab, ei läheks unerežiimi. Selleks muuda toitesätteid või käivita näiteks [see Pythoni skript, mis hoiab süsteemi aktiivsena](https://github.com/jaqsparow/keep-system-active).
    
> Selle koodi leiad kaustast [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) kaustast.

### Ülesanne – arvuta GDD salvestatud andmete põhjal

Kui server on temperatuurinäidud salvestanud, saab taime GDD arvutada.

Käsitsi arvutamiseks toimi järgmiselt:

1. Leia taime baastemperatuur. Näiteks maasikate baastemperatuur on 10 °C.

1. Leia `temperature.csv`, et saada teada päeva kõrgeim ja madalaim temperatuur

1. Arvuta GDD, kasutades eespool esitatud GDD arvutamise valemit

Näiteks kui päeva kõrgeim temperatuur on 25 °C ja madalaim 12 °C:

![GDD = 25 + 12 jagatud 2-ga, seejärel lahuta tulemusest 10, nii et vastuseks saad 8,5](../../../../../translated_images/et/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Seega on maasikad saanud **8.5** GDD-d. Maasikad vajavad vilja kandmiseks umbes 250 GDD-d, nii et selleni on veel aega.

---

## 🚀 Väljakutse

Taimed vajavad kasvamiseks enamat kui soojust. Mida veel on vaja?

Uuri, kas nende mõõtmiseks on olemas andurid. Aga täiturid, millega neid väärtusi juhtida? Kuidas paneksid kokku ühe või mitu IoT-seadet, et taimede kasvu optimeerida?

## Loengujärgne test

[Loengujärgne test](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Kordamine ja iseseisev õppimine

* Loe digitaalse põllumajanduse kohta lähemalt lehelt [Digitaalne põllumajandus Wikipedia lehel](https://wikipedia.org/wiki/Digital_agriculture). Loe lisaks täppispõllumajanduse kohta lehelt [Täppispõllumajandus Wikipedia lehel](https://wikipedia.org/wiki/Precision_agriculture).
* Täielik kasvukraadpäevade arvutamine on siin esitatud lihtsustatud arvutusest keerulisem. Keerulisema valemi ja baastasemest madalamate temperatuuride käsitlemise kohta saad lugeda lehelt [Kasvukraadpäevad Wikipedia lehel](https://wikipedia.org/wiki/Growing_degree-day).
* Tulevikus võib toitu nappida, isegi kui kasutame põllumajanduses endiselt samu meetodeid. Loe kõrgtehnoloogiliste põllumajandusvõtete kohta sellest [YouTube'i videost „Tuleviku kõrgtehnoloogilised farmid”](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Kodutöö

[Visualiseeri GDD-andmeid Jupyter Notebookis](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->