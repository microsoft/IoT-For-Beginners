# Asukoha jälgimine

![Selle õppetunni visuaalne ülevaade](../../../../../translated_images/et/lesson-11.9fddbac4b664c6d5.webp)

> Visuaalse kokkuvõtte autor [Nitya Narasimhan](https://github.com/nitya). Suurema versiooni nägemiseks klõpsake pildil.

## Loengueelne viktoriin

[Loengueelne viktoriin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/21)

## Sissejuhatus

Toidu tootjalt tarbijani toimetamise põhiprotsess hõlmab saadusekastide laadimist veoautodele, laevadele, lennukitele või muudele kaubaveovahenditele ning toidu kohaletoimetamist kuhugi – kas otse kliendile või töötlemiseks kesksesse kogumispunkti või lattu. Kogu protsess talust tarbijani on osa protsessist, mida nimetatakse *tarneahelaks*. Allolevas videos räägitakse Arizona osariigi ülikooli W. P. Carey ärikoolis lähemalt tarneahela mõistest ja selle haldamisest.

[![Mis on tarneahela juhtimine? Video Arizona osariigi ülikooli W. P. Carey ärikoolist](https://img.youtube.com/vi/Mi1QBxVjZAw/0.jpg)](https://www.youtube.com/watch?v=Mi1QBxVjZAw)

> 🎥 Video vaatamiseks klõpsake ülaloleval pildil

IoT-seadmete lisamine võib teie tarneahelat märkimisväärselt parandada, võimaldades hallata esemete asukohta, kavandada paremini transporti ja kaupade käitlemist ning reageerida probleemidele kiiremini.

Sõidukipargi, näiteks veoautode haldamisel on kasulik teada, kus iga sõiduk konkreetsel ajahetkel asub. Sõidukitele saab paigaldada GPS-andurid, mis saadavad oma asukoha IoT-süsteemidele. Nii saavad omanikud määrata sõiduki asukoha, näha läbitud marsruuti ja teada, millal see sihtkohta jõuab. Enamik sõidukeid liigub väljaspool Wi-Fi leviala, seega kasutatakse seda tüüpi andmete saatmiseks mobiilsidevõrke. Mõnikord on GPS-andur integreeritud keerukamatesse IoT-seadmetesse, näiteks elektroonilistesse sõidupäevikutesse. Need seadmed jälgivad, kui kaua veoauto on teel olnud, et tagada juhtide kohalike tööajaeeskirjade järgimine.

Selles õppetunnis õpid sõiduki asukohta jälgima globaalse positsioneerimissüsteemi (GPS-) anduri abil.

Selles õppetunnis käsitleme järgmist:

* [Ühendatud sõidukid](#connected-vehicles)
* [Ruumilised koordinaadid](#geospatial-coordinates)
* [Globaalsed positsioneerimissüsteemid (GPS)](#global-positioning-systems-gps)
* [GPS-anduri andmete lugemine](#read-gps-sensor-data)
* [NMEA GPS-andmed](#nmea-gps-data)
* [GPS-anduri andmete dekodeerimine](#decode-gps-sensor-data)

## Ühendatud sõidukid

IoT muudab kaupade transportimise viisi, luues *ühendatud sõidukite*. parke. Need sõidukid on ühendatud kesksete IT-süsteemidega, kuhu edastatakse teavet nende asukoha ja muude andurite andmete kohta. Ühendatud sõidukite park pakub palju eeliseid:

* Asukoha jälgimine – saate sõiduki asukoha igal ajal täpselt kindlaks teha, mis võimaldab teil:

  * saada teateid, kui sõiduk on sihtkohta jõudmas, et valmistada meeskond mahalaadimiseks ette
  * leida varastatud sõidukeid
  * kombineerida asukoha- ja marsruudiandmeid liiklusprobleemidega, et suunata sõidukid teekonna ajal ümber
  * järgida maksunõudeid. Mõnes riigis võetakse sõidukitelt maksu avalikel teedel läbitud vahemaa eest, (näiteks [Uus-Meremaa RUC](https://www.nzta.govt.nz/vehicles/licensing-rego/road-user-charges/)), seega aitab teadmine, kas sõiduk liigub avalikul või erateel, tasumisele kuuluva maksu suurust lihtsamini arvutada.
  * teada, kuhu saata rikke korral hooldusmeeskond

* Juhi telemeetria – võimalus tagada, et juhid järgivad kiiruspiiranguid, läbivad kurve sobiva kiirusega, pidurdavad varakult ja tõhusalt ning sõidavad ohutult. Ühendatud sõidukitel võivad olla ka kaamerad juhtumite jäädvustamiseks. Seda teavet saab siduda kindlustusega, pakkudes headele juhtidele soodsamaid hindu.

* Juhtide tööajaeeskirjade järgimine – tagamine, et juhid sõidavad ainult seadusega lubatud aja, lähtudes mootori sisse- ja väljalülitamise aegadest.

Neid eeliseid saab kombineerida – näiteks ühendada juhtide tööajaeeskirjade järgimise asukoha jälgimisega, et suunata juhid ümber, kui nad ei jõua lubatud sõiduaja jooksul sihtkohta. Neid võimalusi saab kombineerida ka muude sõidukipõhiste telemeetriaandmetega, näiteks temperatuuritundlikes veoautodes mõõdetava temperatuuriga, et suunata sõidukid ümber juhul, kui nende praegusel marsruudil ei saaks kaupa nõutaval temperatuuril hoida.

> 🎓 Logistika on kaupade ühest kohast teise transportimise protsess, näiteks talust supermarketisse ühe või mitme lao kaudu. Põllumees pakib tomatid kastidesse, mis laaditakse veoautole ja toimetatakse kesklattu. Seal laaditakse need teisele veoautole, kus võib olla ka mitut liiki muud saadust, ning viiakse seejärel supermarketisse.

Sõidukite jälgimise põhikomponent on GPS – andurid, mis suudavad määrata oma asukoha kõikjal Maal. Selles õppetunnis õpid GPS-andurit kasutama, alustades sellest, kuidas Maal asukohta määratleda.

## Ruumilised koordinaadid

Ruumiliste koordinaatidega määratletakse punkte Maa pinnal, samamoodi nagu koordinaatidega saab joonistada arvutiekraanile piksli või paigutada ristpistes tikkpisteid. Üks punkt määratakse koordinaadipaariga. Näiteks Microsofti Redmondi ülikoolilinnak Washingtoni osariigis USA-s asub koordinaatidel 47.6423109, -122.1390293.

### Laius- ja pikkuskraad

Maa on kera – kolmemõõtmeline ring. Seetõttu määratletakse punkte, jagades selle 360 kraadiks, nagu ringide geomeetrias. Laiuskraad mõõdab kraadide arvu põhja-lõuna suunas, pikkuskraad aga kraadide arvu ida-lääne suunas.

> 💁 Keegi ei tea tegelikult, miks ringid algselt 360 kraadiks jaotati. [Kraadi (nurga) Wikipedia leht](https://wikipedia.org/wiki/Degree_(angle)) kirjeldab mõningaid võimalikke põhjuseid.

![Laiuskraadijooned: 90° põhjapoolusel, 45° põhjapooluse ja ekvaatori vahel, 0° ekvaatoril, -45° ekvaatori ja lõunapooluse vahel ning -90° lõunapoolusel](../../../../../translated_images/et/latitude-lines.11d8d91dfb2014a5.webp)

Laiuskraadi mõõdetakse joontega, mis ümbritsevad Maad ja kulgevad paralleelselt ekvaatoriga, jagades põhja- ja lõunapoolkera kumbki 90° ulatuses. Ekvaator asub 0° juures, põhjapoolus 90° juures ehk 90° põhjalaiusel ning lõunapoolus -90° juures ehk 90° lõunalaiusel.

Pikkuskraadi mõõdetakse ida ja lääne suunas kraadides. Pikkuskraadi 0° alguspunkti nimetatakse *algmeridiaaniks*, ning 1884. aastal määratleti see põhja- ja lõunapoolust läbiva joonena, mis kulgeb läbi [Suurbritannia kuningliku observatooriumi Greenwichis Inglismaal](https://wikipedia.org/wiki/Royal_Observatory,_Greenwich).

![Pikkuskraadijooned kulgevad algmeridiaanist läänes asuvast -180°-st läbi algmeridiaanil asuva 0° kuni algmeridiaanist idas asuva 180°-ni](../../../../../translated_images/et/longitude-meridians.ab4ef1c91c064586.webp)

> 🎓 Meridiaan on kujuteldav sirgjoon, mis kulgeb põhjapooluselt lõunapoolusele ja moodustab poolringi.

Punkti pikkuskraadi mõõtmiseks mõõdetakse ekvaatori ümber jäävate kraadide arv algmeridiaanist punktist läbi mineva meridiaanini. Pikkuskraad ulatub -180°-st ehk 180° läänepikkusest läbi algmeridiaanil asuva 0° kuni 180°-ni ehk 180° idapikkuseni. 180° ja -180° tähistavad sama punkti: vastasmeridiaani ehk 180. meridiaani. See meridiaan asub Maal algmeridiaani vastaspoolel.

> 💁 Vastasmeridiaani ei tohi segi ajada rahvusvahelise kuupäevarajaga, mis asub ligikaudu samas kohas, kuid ei ole sirgjooneline ning kulgeb geopoliitiliste piiridega arvestamiseks erinevalt.

✅ Uuri järele: proovi leida oma praeguse asukoha laius- ja pikkuskraad.

### Kraadid, minutid ja sekundid või kümnendkraadid

Traditsiooniliselt mõõdeti laius- ja pikkuskraade kuuekümnendsüsteemis ehk 60nd-süsteemis. Seda arvusüsteemi kasutasid muistsed babüloonlased, kes tegid esimesed aja- ja kaugusmõõtmised ning panid need kirja. Tõenäoliselt kasutad kuuekümnendsüsteemi iga päev, ilma et seda märkaksidki – jagad tunnid 60 minutiks ja minutid 60 sekundiks.

Pikkus- ja laiuskraadi mõõdetakse kraadides, minutites ja sekundites; üks minut on 1/60 kraadi ning üks sekund on 1/60 minutist.

Näiteks ekvaatoril:

* 1° laiuskraadi on **111,3 kilomeetrit**
* 1 laiuskraadi minut on 111,3/60 = **1,855 kilomeetrit**
* 1 laiuskraadi sekund on 1,855/60 = **0,031 kilomeetrit**

Minuti tähis on ülakoma ja sekundi tähis jutumärk. Näiteks 2 kraadi, 17 minutit ja 43 sekundit kirjutatakse 2°17'43". Sekundi murdosad esitatakse kümnendmurruna; näiteks pool sekundit on 0°0'0.5".

Arvutid ei tööta 60nd-süsteemis, seega esitatakse need koordinaadid GPS-andmete kasutamisel enamikus arvutisüsteemides kümnendkraadidena. Näiteks 2°17'43" on 2.295277. Kraadimärk jäetakse tavaliselt ära.

Punkti koordinaadid esitatakse alati kujul `latitude, longitude`, seega olid eespool toodud Microsofti ülikoolilinnaku koordinaadid 47.6423109,-122.117198 järgmised:

* Laiuskraad 47.6423109 (47.6423109 kraadi ekvaatorist põhja pool)
* Pikkuskraad -122.1390293 (122.1390293 kraadi algmeridiaanist lääne pool).

![Microsofti ülikoolilinnak koordinaatidel 47.6423109,-122.117198](../../../../../translated_images/et/microsoft-gps-location-world.a321d481b010f6ad.webp)

## Globaalsed positsioneerimissüsteemid (GPS)

GPS-süsteemid kasutavad teie asukoha määramiseks mitut ümber Maa tiirlevat satelliiti. Tõenäoliselt olete GPS-süsteeme kasutanud seda märkamata – näiteks oma asukoha leidmiseks telefoni kaardirakenduses, nagu Apple Maps või Google Maps; sõidujagamisteenuse rakenduses, nagu Uber või Lyft, sõiduki asukoha vaatamiseks; või autos satelliitnavigatsiooni kasutades (satelliitnavigatsiooni) .

> 🎓 Satelliitnavigatsioonis kasutatavad satelliidid on GPS-satelliidid!

GPS-süsteemid toimivad nii, et mitu satelliiti saadavad signaali, mis sisaldab iga satelliidi praegust asukohta ja täpset ajatemplit. Need signaalid edastatakse raadiolainetena ning GPS-anduri antenn võtab need vastu. GPS-andur tuvastab signaalid ja mõõdab praeguse aja põhjal, kui kaua kulus signaalil satelliidilt andurini jõudmiseks. Kuna raadiolainete kiirus on konstantne, saab GPS-andur saadetud ajatempli abil arvutada, kui kaugel andur satelliidist asub. Ühendades vähemalt kolmelt satelliidilt saadud asukohaandmed, saab GPS-andur määrata oma asukoha Maal.

> 💁 GPS-andurid vajavad raadiolainete tuvastamiseks antenne. Veoautodesse ja autodesse sisseehitatud GPS-i antennid paigutatakse hea signaali saamiseks tavaliselt tuuleklaasile või katusele. Eraldi GPS-süsteemi, näiteks nutitelefoni või IoT-seadme kasutamisel tuleb tagada, et GPS-süsteemi või telefoni sisseehitatud antennil oleks takistusteta vaade taevasse, näiteks paigaldades selle tuuleklaasile.

![Anduri kauguse põhjal mitmest satelliidist saab arvutada asukoha](../../../../../translated_images/et/gps-satellites.04acf1148fe25fbf.webp)

GPS-satelliidid tiirlevad ümber Maa ega asu anduri kohal kindlas punktis, seega sisaldavad asukohaandmed lisaks laius- ja pikkuskraadile ka kõrgust merepinnast.

USA sõjavägi piiras varem GPS-i täpsust, nii et see jäi umbes 5 meetri piiresse. Piirang eemaldati 2000. aastal ja täpsus paranes 30 sentimeetrini. Signaalihäirete tõttu ei ole sellise täpsuse saavutamine alati võimalik.

✅ Kui sul on nutitelefon, ava kaardirakendus ja vaata, kui täpne on sinu asukoht. Täpsema asukoha määramiseks võib telefonil kuluda veidi aega, et tuvastada mitu satelliiti.

> 💁 Satelliitidel on äärmiselt täpsed aatomkellad, kuid need jäävad maha 38 mikrosekundit ((0,0000038 sekundit)) päevas võrreldes Maa aatomkelladega, sest Einsteini eri- ja üldrelatiivsusteooria ennustuse kohaselt aeglustub aeg kiiruse kasvades. Satelliidid liiguvad Maa pöörlemisest kiiremini. Seda nihet on kasutatud eri- ja üldrelatiivsusteooria ennustuste tõestamiseks ning GPS-süsteemide projekteerimisel tuleb seda arvesse võtta. GPS-satelliidil kulgeb aeg sõna otseses mõttes aeglasemalt.

GPS-süsteeme on arendanud ja kasutusele võtnud mitmed riigid ja poliitilised ühendused, sealhulgas USA, Venemaa, Jaapan, India, EL ja Hiina. Tänapäevased GPS-andurid saavad kiirema ja täpsema asukohamäärangu saamiseks ühenduda enamiku nende süsteemidega.

> 🎓 Iga kasutuselevõetud satelliidirühma nimetatakse satelliidikogumiks.

## GPS-anduri andmete lugemine

Enamik GPS-andureid edastab GPS-andmeid UART-i kaudu.

> ⚠️ UART-i käsitleti [2. projekti 2. õppetunnis](../../../2-farm/lessons/2-detect-soil-moisture/README.md#universal-asynchronous-receiver-transmitter-uart). Vajaduse korral vaata see õppetund uuesti läbi.

GPS-andmete saamiseks saad kasutada oma IoT-seadme GPS-andurit.

### Ülesanne – ühenda GPS-andur ja loe GPS-andmeid

GPS-andmete lugemiseks oma IoT-seadmega järgi sobivat juhendit:

* [Arduino – Wio Terminal](wio-terminal-gps-sensor.md)
* [Üheplaadiarvuti – Raspberry Pi](pi-gps-sensor.md)
* [Üheplaadiarvuti – virtuaalseade](virtual-device-gps-sensor.md)

## NMEA GPS-andmed

Koodi käivitamisel võis väljundis näha midagi, mis näis arusaamatu tekstina. Tegelikult on need standardsed GPS-andmed, millel kõigil on oma tähendus.

GPS-andurid väljastavad andmeid NMEA sõnumitena, kasutades standardit NMEA 0183. NMEA on lühend väljendist [National Marine Electronics Association](https://www.nmea.org), USA-s asuvast kaubandusorganisatsioonist, mis kehtestab mereside elektroonikaseadmete vahelise side standardid.

> 💁 See standard on omandiõigusega kaitstud ja maksab vähemalt$2000 USA dollarit, kuid selle kohta on avalikus kasutuses piisavalt teavet, et suurem osa standardist on pöördprojekteeritud ning seda saab kasutada avatud lähtekoodiga ja muus mitteärilises koodis.

Need sõnumid põhinevad tekstil. Iga sõnum koosneb *lausest* mis algab `$` märgiga, millele järgneb 2 märki sõnumi allika tähistamiseks (nt GP USA GPS-süsteemi puhul, GN GLONASS-i ehk Venemaa GPS-süsteemi puhul)ja 3 märki sõnumi tüübi tähistamiseks. Ülejäänud sõnum koosneb komadega eraldatud väljadest ning lõpeb reavahetusmärgiga.

Mõned vastuvõetavate sõnumite tüübid on järgmised:

| Tüüp | Kirjeldus |
| ---- | ----------- |
| GGA | GPS-i asukoha fikseerimise andmed, sealhulgas GPS-anduri laiuskraad, pikkuskraad ja kõrgus ning fikseerimise arvutamiseks nähtavate satelliitide arv. |
| ZDA | Praegune kuupäev ja kellaaeg, sealhulgas kohalik ajavöönd |
| GSV | Nähtavate satelliitide andmed – nähtavateks loetakse satelliite, mille signaale GPS-andur suudab tuvastada |

> 💁 GPS-andmed sisaldavad ajatemplid, nii et IoT-seade saab vajaduse korral GPS-andurilt kellaaega, selle asemel et tugineda NTP-serverile või sisemisele reaalajakellale.

GGA-sõnum sisaldab praegust asukohta vormingus `(dd)dmm.mmmm` , millele lisatakse suuna tähistamiseks üks märk. Vormingus `d` tähistavad kraade ja `m` minuteid; sekundid esitatakse minuti kümnendmurruna. Näiteks 2°17'43" oleks 217.716666667 ehk 2 kraadi ja 17.716666667 minutit.

Suunda tähistav märk võib laiuskraadi puhul olla `N` või `S` , et tähistada põhja või lõunat, ning pikkuskraadi puhul `E` või `W` , et tähistada ida või läänt. Näiteks laiuskraadi 2°17'43" suunamärk oleks `N`ja laiuskraadi -2°17'43" suunamärk oleks `S`.

Näiteks NMEA-lause `$GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67`

* Laiuskraadi osa on `4738.538654,N`, mis teisendatuna annab kümnendkraadides 47.6423109. `4738.538654` on 47.6423109 ja suund on `N` (põhi), seega on tegu positiivse laiuskraadiga.

* Pikkuskraadi osa on `12208.341758,W`, mis teisendatuna annab kümnendkraadides -122.1390293. `12208.341758` on 122.1390293° ja suund on `W` (lääs), seega on tegu negatiivse pikkuskraadiga.

## GPS-anduri andmete dekodeerimine

Toor-NMEA-andmete kasutamise asemel on parem need dekodeerida kasulikumasse vormingusse. Toor-NMEA-sõnumitest kasulike andmete eraldamiseks saab kasutada mitut avatud lähtekoodiga teeki.

### Ülesanne – GPS-anduri andmete dekodeerimine

Läbi asjakohane juhend, et dekodeerida GPS-anduri andmeid oma IoT-seadme abil:

* [Arduino – Wio Terminal](wio-terminal-gps-decode.md)
* [Üheplaadiarvuti – Raspberry Pi/Virtuaalne IoT-seade](single-board-computer-gps-decode.md)

---

## 🚀 Väljakutse

Kirjuta ise NMEA-dekooder! Selle asemel et toetuda NMEA-lausete dekodeerimisel kolmandate osapoolte teekidele, kas oskad kirjutada ise dekoodri, mis eraldab NMEA-lausetest laius- ja pikkuskraadi?

## Loengujärgne viktoriin

[Loengujärgne viktoriin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/22)

## Kordamine ja iseseisev õpe

* Loe geograafiliste koordinaatide kohta [Vikipeedia geograafiliste koordinaatide süsteemi lehelt](https://wikipedia.org/wiki/Geographic_coordinate_system).
* Loe teiste taevakehade peale Maa algmeridiaanide kohta [Vikipeedia algmeridiaani lehelt](https://wikipedia.org/wiki/Prime_meridian#Prime_meridian_on_other_planetary_bodies)
* Uuri eri riikide valitsuste ja poliitiliste ühenduste, näiteks EL-i, Jaapani, Venemaa, India ja USA GPS-süsteeme.

## Kodutöö

[Uuri teisi GPS-andmeid](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->