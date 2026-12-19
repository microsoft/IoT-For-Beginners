# Mulla niiskuse tuvastamine

![Selle õppetunni visuaalne kokkuvõte](../../../../../translated_images/et/lesson-6.3e493b60eee85adc.webp)

> Visuaalse kokkuvõtte autor: [Nitya Narasimhan](https://github.com/nitya). Suurema versiooni nägemiseks klõpsake pildil.

Seda õppetundi õpetati osana sarjast [IoT algajatele: projekt 2 – digitaalne põllumajandus](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) platvormil [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Mulla niiskuse andurid ja digitaalne põllumajandus](https://img.youtube.com/vi/ZzpTu3x4c6M/0.jpg)](https://youtu.be/ZzpTu3x4c6M)

## Õppetunni eelne viktoriin

[Õppetunni eelne viktoriin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/11)

## Sissejuhatus

Eelmises õppetunnis uurisime, kuidas mõõta keskkonna omadusi ja kasutada neid taimede kasvu ennustamiseks. Temperatuuri saab reguleerida, kuid see on kulukas ja nõuab kontrollitud keskkonda. Taimede jaoks on kõige lihtsam reguleerida vett – seda tehakse iga päev nii suurtes niisutussüsteemides kui ka väikeste laste puhul, kes oma aeda kastekannuga kastavad.

![Laps kastab aeda](../../../../../translated_images/et/child-watering-garden.9a5d3f1bfe6d0d8d.webp)

Selles õppetunnis õpid mõõtma mulla niiskust ning järgmises õppetunnis seda, kuidas juhtida automaatset kastmissüsteemi. See õppetund tutvustab kolmandat andurit: oled juba kasutanud valgusandurit ja temperatuuriandurit, nii et õpid ka seda, kuidas andurid ja täiturid IoT-seadmetega suhtlevad. Nii saad paremini aru, kuidas mulla niiskuse andur saab andmeid IoT-seadmesse saata.

Selles õppetunnis käsitleme järgmist:

* [Mulla niiskus](#soil-moisture)
* [Andurite suhtlus IoT-seadmetega](#how-sensors-communicate-with-iot-devices)
* [Mulla niiskustaseme mõõtmine](#measure-the-moisture-levels-in-soil)
* [Anduri kalibreerimine](#sensor-calibration)

## Mulla niiskus

Taimed vajavad kasvamiseks vett. Nad imavad vett kogu taime ulatuses, kusjuures suurem osa imendub juurestiku kaudu. Taim kasutab vett kolmel eesmärgil:

* [Fotosüntees](https://wikipedia.org/wiki/Photosynthesis) – taimed kasutavad vett, süsinikdioksiidi ja valgust keemilise reaktsiooni käigus süsivesikute ning hapniku tootmiseks.
* [Transpiratsioon](https://wikipedia.org/wiki/Transpiration) – taimed kasutavad vett, et süsinikdioksiid õhust lehtedes olevate pooride kaudu taime pääseks. See protsess aitab ka toitaineid taimes laiali kanda ja taime jahutada, sarnaselt sellele, kuidas inimesed higistavad.
* Ehitus – taimed vajavad vett ka oma struktuuri säilitamiseks; nende massist moodustab vesi 90% (inimestel on seevastu vaid 60%). Vesi hoiab rakud jäigana. Kui taimel pole piisavalt vett, närbub ta ja lõpuks sureb.

![Taim imab vee juurte kaudu ning kannab seda mööda taime laiali, kasutades seda fotosünteesiks ja oma struktuuri säilitamiseks](../../../../../translated_images/et/transpiration.b735aa34e4372e65.webp)

✅ Uuri järele: kui palju vett kaob transpiratsiooni käigus?

Juurestik saab vee mullaniiskusest, kus taim kasvab. Kui mullas on vett liiga vähe, ei saa taim kasvamiseks piisavalt vett imada; kui vett on liiga palju, ei saa juured piisavalt hapnikku, mida nad toimimiseks vajavad. Selle tagajärjel juured surevad ja taim ei saa ellujäämiseks piisavalt toitaineid.

Parima taimekasvu saavutamiseks peab muld olema parajalt niiske – mitte liiga märg ega liiga kuiv. IoT-seadmed saavad seda aidata, mõõtes mulla niiskust, nii et põllupidaja saab kasta ainult vajaduse korral.

### Mulla niiskuse mõõtmise viisid

Mulla niiskuse mõõtmiseks saab kasutada mitut tüüpi andureid:

* Takistusandur – takistusanduril on kaks mulda pistetavat sondi. Ühele sondile juhitakse elektrivool ja teine võtab selle vastu. Seejärel mõõdab andur mulla takistust ehk seda, kui palju vool teise sondini jõudes väheneb. Vesi juhib elektrit hästi, seega mida rohkem on mullas vett, seda väiksem on takistus.

    ![Takistusanduriga mulla niiskuse andur](../../../../../translated_images/et/resistive-soil-moisture-sensor.728a138a3d109e06.webp)

    > 💁 Takistusanduriga mulla niiskuse anduri saab valmistada kahest metallitükist, näiteks naeltest, mis on üksteisest paari sentimeetri kaugusel. Nendevahelist takistust saab mõõta multimeetriga.

* Mahtuvusandur – mahtuvuslik niiskusandur mõõdab, kui palju elektrilaengut saab salvestada positiivse ja negatiivse elektriplaadi vahel ehk [mahtuvus](https://wikipedia.org/wiki/Capacitance). Mulla mahtuvus muutub koos niiskustasemega ning selle saab teisendada pingeks, mida IoT-seade saab mõõta. Mida niiskem on muld, seda madalam on väljundpinge.

    ![Mahtuvuslik mulla niiskuse andur](../../../../../translated_images/et/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

Mõlemad on analoogandurid, mis annavad mulla niiskust näitava pinge. Kuidas see pinge sinu koodini jõuab? Enne nende anduritega jätkamist vaatame, kuidas andurid ja täiturid IoT-seadmetega suhtlevad.

## Andurite suhtlus IoT-seadmetega

Nendes õppetundides oled seni õppinud tundma mitmeid andureid ja täitureid. Kui oled teinud riistvaralaboreid, on need suhelnud sinu IoT arenduskomplektiga. Aga kuidas see suhtlus toimib? Kuidas saab mulla niiskuse anduri takistuse mõõtmisest arv, mida saab koodis kasutada?

Enamiku andurite ja täituritega suhtlemiseks on vaja riistvara ja sideprotokolli – see on täpselt määratletud viis andmete saatmiseks ja vastuvõtmiseks. Võtame näiteks mahtuvusliku mulla niiskuse anduri:

* Kuidas see andur IoT-seadmega ühendatakse?
* Kui see mõõdab pinget ehk analoogsignaali, vajab see ADC-d, mis teisendab väärtuse digitaalseks esituseks. See väärtus saadetakse vahelduva pingena, et edastada nulle ja ühtesid – aga kui kaua iga bitt saadetakse?
* Kui andur tagastab digitaalväärtuse, on see nullide ja ühtede jada. Kui kaua iga bitt jälle saadetakse?
* Kui pinge on kõrge 0,1 sekundit, kas see tähendab ühte 1-bitti, kahte järjestikust 1-bitti või kümmet?
* Millal see arv algab? Kas `00001101` 25 või on esimesed 5 bitti eelmise väärtuse lõpp?

Riistvara tagab füüsilise ühenduse, mille kaudu andmeid saadetakse; eri sideprotokollid tagavad, et andmeid saadetakse või võetakse vastu õigel viisil, nii et neid saab tõlgendada.

### Üldotstarbeline sisend/väljund (GPIO) viigud

GPIO on viikude komplekt, mille abil saab riistvara IoT-seadmega ühendada. Need on sageli olemas IoT arenduskomplektides, nagu Raspberry Pi või Wio Terminal. GPIO-viikude kaudu saab kasutada mitmesuguseid selles jaotises käsitletavaid sideprotokolle. Mõni GPIO-viik annab pinget, tavaliselt 3,3 V või 5 V, mõned viigud on maandusega ühendatud ning teised saab programmiliselt seadistada kas pinget väljastama (väljundina)või pinget vastu võtma (sisendina).

> 💁 Elektriahelas peab kasutatava vooluahela kaudu olema ühendus pinge ja maanduse vahel. Pinget võib mõelda kui aku positiivset (+ve) klemmi ja maandust kui aku negatiivset (-ve) klemmi.

Mõne digitaalse anduri ja täituriga saab GPIO-viike otse kasutada, kui sind huvitavad ainult sisse- ja väljalülitatud olekud – sisselülitatud olekut nimetatakse kõrgeks ning väljalülitatud olekut madalaks. Näiteks:

* Nupp. Nupu saab ühendada 5 V viigu ja sisendiks seadistatud viigu vahele. Nupu vajutamisel tekib vooluahel 5 V viigu, nupu ja sisendviigu vahel. Koodist saab lugeda sisendviigu pinget: kui see on kõrge (5 V) siis on nupp alla vajutatud; kui see on madal (0 V) siis pole nuppu vajutatud. Pea meeles, et pinget ennast ei loeta, vaid saad digitaalse signaali 1 või 0 olenevalt sellest, kas pinge ületab läviväärtuse või mitte.

    ![Nupule antakse 5 volti. Kui nuppu ei vajutata, on väljund 0 volti ehk 0; vajutamisel on väljund 5 volti ehk 1](../../../../../translated_images/et/button-with-digital.3749edea8eb885af.webp)

* LED. LED-i saab ühendada väljundviigu ja maandusviigu vahele (kasutades takistit, muidu põleb LED läbi). Koodist saab seadistada väljundviigu kõrgeks, mille tulemusel saadetakse 3,3 V ja tekib vooluahel 3,3 V viigu, LED-i ja maandusviigu vahel. LED süttib.

    ![LED-ile saadetakse signaal 0 (3,3 V), mis paneb LED-i põlema. Kui sellele saadetakse 0 (0 V), siis LED ei põle.](../../../../../translated_images/et/led-digital-control.13b9be14077ea49f.webp)

Keerukamate andurite puhul saab GPIO-viikude abil digitaalsete andurite ja täituritega otse digitaalseid andmeid saata ja vastu võtta või kasutada ADC-de ja DAC-idega kontrollerplaate analooganduritega ja täituritega suhtlemiseks.

> 💁 Kui kasutad nendes laborites Raspberry Pi-d, on Grove Base Hatil riistvara, mis teisendab analoogandurite signaalid digitaalseks, et need GPIO kaudu edastada.

✅ Kui sinu IoT-seadmel on GPIO-viigud, leia need üles ja otsi skeem, mis näitab, millised viigud on pinge, maanduse või programmeeritava funktsiooniga.

### Analoogviigud

Mõnel seadmel, näiteks Arduino seadmetel, on analoogviigud. Need sarnanevad GPIO-viikudega, kuid toetavad ainult digitaalsignaali asemel ka ADC-d, mis teisendab pingeväärtused arvudeks. Tavaliselt on ADC eraldusvõime 10 bitti, mis tähendab, et see teisendab pinged väärtusteks vahemikus 0–1023.

Näiteks 3,3 V plaadil annab andur 3,3 V tagastamisel väärtuseks 1023. Kui tagastatav pinge on 1,65 V, on väärtus 511.

![Mulla niiskuse andur väljastab 3,3 V ja tagastab 1,65 V ehk mõõtetulemuse 511](../../../../../translated_images/et/analog-sensor-voltage.3b6f315392247399.webp)

> 💁 Eelmises, öölambi 3. õppetunnis tagastas valgusandur väärtuse vahemikus 0–1023. Kui kasutad Wio Terminali, oli andur ühendatud analoogviiguga. Kui kasutad Raspberry Pi-d, oli andur ühendatud baasmooduli analoogviiguga, millel on GPIO kaudu suhtlemiseks integreeritud ADC. Virtuaalne seade oli seadistatud tagastama väärtusi vahemikus 0–1023, et analoogviiku simuleerida.

Mulla niiskuse andurid põhinevad pingel, seega kasutavad need analoogviike ja annavad väärtusi vahemikus 0–1023.

### Integraallülitustevaheline  (I<sup>2</sup>C)

I<sup>2</sup>C, mida hääldatakse *I-ruudus-C*, on mitme kontrolleri ja mitme välisseadmega protokoll, milles iga ühendatud seade saab toimida kontrolleri või välisseadmena ning suhelda üle I<sup>2</sup>C-siini (– see on andmeid edastava sidesüsteemi nimetus). Andmed saadetakse adresseeritud pakettidena, millest igaüks sisaldab selle ühendatud seadme aadressi, millele pakett on mõeldud.

> 💁 Seda mudelit nimetati varem ülemaks/ja alluvaks, kuid sellest terminoloogiast loobutakse, kuna seda seostatakse orjusega. Organisatsioon [Open Source Hardware Association on kasutusele võtnud terminid kontroller/ja välisseade](https://www.oshwa.org/a-resolution-to-redefine-spi-signal-names/), kuid vanale terminoloogiale võib veel viiteid kohata.

Seadmetel on aadress, mida kasutatakse I<sup>2</sup>C-siiniga ühenduse loomisel. Tavaliselt on see seadmesse püsivalt programmeeritud. Näiteks on kõigil sama tüüpi Seeedi Grove’i anduritel sama aadress, seega on kõigil valgusanduritel sama aadress ja kõigil nuppudel omavahel sama aadress, mis erineb valgusanduri aadressist. Mõnel seadmel saab aadressi muuta džemprite seadistamise või viikude kokkujootmise teel.

I<sup>2</sup>C-l on siin, mis koosneb kahest põhijuhtmest ja kahest toitejuhtmest:

| Juhe | Nimetus | Kirjeldus |
| ---- | --------- | ----------- |
| SDA | Jadaandmed | Seda juhet kasutatakse seadmetevaheliste andmete saatmiseks. |
| SCL | Jadatakts | See juhe edastab kontrolleri määratud sagedusega taktsignaali. |
| VCC | Ühine toitepinge | Seadmete toiteallikas. See ühendatakse SDA- ja SCL-juhtmetega, et anda seadmetele toidet tõmbetakisti kaudu, mis lülitab signaali välja, kui ükski seade pole kontroller. |
| GND | Maandus | See tagab elektriahelale ühise maanduse. |

![I2C-siin, mille SDA- ja SCL-juhtmetega on ühendatud kolm seadet ning millel on ühine maandusjuhe](../../../../../translated_images/et/i2c.83da845dde02256b.webp)

Andmete saatmiseks annab üks seade alustustingimuse, et näidata, et on valmis andmeid saatma. Seejärel saab sellest kontroller. Kontroller saadab seadme aadressi, millega ta soovib suhelda, ning märgib, kas ta soovib andmeid lugeda või kirjutada. Pärast andmete edastamist saadab kontroller lõpetustingimuse, mis näitab, et töö on tehtud. Seejärel saab mõni teine seade kontrolleriks hakata ning andmeid saata või vastu võtta.

I<sup>2</sup>C-l on kiiruspiirangud ja kolm eri režiimi, mis töötavad kindlatel kiirustel. Kiireim on suure kiiruse režiim, mille maksimaalne kiirus on 3,4 Mbps (megabitti sekundis), kuid väga vähesed seadmed toetavad seda kiirust. Näiteks on Raspberry Pi piiratud kiirrežiimiga, mille kiirus on 400 Kbps (kilobitti sekundis). Tavarežiimi kiirus on 100 Kbps.

> 💁 Kui kasutate IoT-riistvarana Grove Base hatiga Raspberry Pi-d, näete plaadil mitut I<sup>2</sup>C-pesa, mille abil saate suhelda I<sup>2</sup>C-anduritega. Analoogsed Grove'i andurid kasutavad analoogväärtuste digitaalandmetena edastamiseks samuti I<sup>2</sup>C-d koos ADC-ga. Seega jäljendas teie kasutatud valgusandur analoogviiku, mille väärtus edastati I<sup>2</sup>C kaudu, kuna Raspberry Pi toetab ainult digitaalviike.

### Universaalne asünkroonne vastuvõtja-saatja (UART)

UART kasutab füüsilisi vooluahelaid, mis võimaldavad kahel seadmel suhelda. Igal seadmel on kaks sideviiku – edastusviik (Tx) ja vastuvõtuviik (Rx). Esimese seadme Tx-viik on ühendatud teise seadme Rx-viiguga ning teise seadme Tx-viik esimese seadme Rx-viiguga. See võimaldab andmeid mõlemas suunas edastada.

* Seade 1 edastab andmeid oma Tx-viigust ja seade 2 võtab need vastu oma Rx-viigul
* Seade 1 võtab oma Rx-viigul vastu andmeid, mida seade 2 edastab oma Tx-viigust

![UART, kus ühe kiibi Tx-viik on ühendatud teise kiibi Rx-viiguga ja vastupidi](../../../../../translated_images/et/uart.d0dbd3fb9e3728c6.webp)

> 🎓 Andmed saadetakse ühe biti kaupa ning seda nimetatakse *jada-* sideks. Enamikul operatsioonisüsteemidel ja mikrokontrolleritel on *jadapordid*, ehk ühendused, mille kaudu saab kood saata ja vastu võtta jadaandmeid.

UART-seadmetel on [edastuskiirus](https://wikipedia.org/wiki/Symbol_rate) (ehk sümbolikiirus), mis näitab andmete saatmise ja vastuvõtmise kiirust bittides sekundis. Levinud edastuskiirus on 9600, mis tähendab, et sekundis saadetakse 9600 bitti ehk (0-e ja 1-e) koosnevaid andmeid.

UART kasutab algus- ja lõpubitte: saadetakse algusbitt, mis näitab, et kohe saadetakse bait ehk (8 bitti) andmeid, ja pärast 8 biti saatmist saadetakse lõpubitt.

UART-i kiirus sõltub riistvarast, kuid isegi kiireimad teostused ei ületa 6,5 Mbps (megabitti sekundis ehk miljoneid sekundi jooksul saadetavaid bitte (0 või 1)).

UART-i saab kasutada GPIO-viikude kaudu: määra üks viik Tx-iks ja teine Rx-iks ning ühenda need seejärel teise seadmega.

> 💁 Kui kasutate IoT-riistvarana Grove Base hatiga Raspberry Pi-d, näete plaadil UART-pesa, mille abil saate suhelda UART-protokolli kasutavate anduritega.

### Jada-välisseadme liides (SPI)

SPI on mõeldud lähikaugusel sidepidamiseks, näiteks mikrokontrolleri ja salvestusseadme, näiteks välkmälu vahel. See põhineb kontrolleri/ja välisseadme mudelil, kus on üks kontroller (tavaliselt IoT-seadme protsessor) ning mitu välisseadet. Kontroller juhib kõike, valides välisseadme ning saates või küsides andmeid.

> 💁 Nagu I<sup>2</sup>C puhul on terminid „kontroller“ ja „välisseade“ hiljuti kasutusele võetud, seega võite kohata ka vanemaid termineid.

SPI-kontrollerid kasutavad kolme juhet ning iga välisseadme kohta veel üht lisajuhet. Välisseadmed kasutavad nelja juhet. Need juhtmed on järgmised:

| Juhe | Nimi | Kirjeldus |
| ---- | --------- | ----------- |
| COPI | Kontrolleri väljund, välisseadme sisend | Selle juhtme kaudu saadetakse andmeid kontrollerist välisseadmesse. |
| CIPO | Kontrolleri sisend, välisseadme väljund | Selle juhtme kaudu saadetakse andmeid välisseadmest kontrollerisse. |
| SCLK | Jadatakts | Selle juhtme kaudu saadetakse kontrolleri määratud sagedusega taktsignaal. |
| CS   | Kiibi valik | Kontrolleril on mitu juhet, üks iga välisseadme jaoks, ning iga juhe ühendub vastava välisseadme CS-juhtmega. |

![SPI ühe kontrolleri ja kahe välisseadmega](../../../../../translated_images/et/spi.297431d6f98b386b.webp)

CS-juhet kasutatakse ühe välisseadme kaupa aktiveerimiseks; side toimub COPI- ja CIPO-juhtmete kaudu. Kui kontroller peab välisseadet vahetama, deaktiveerib ta praegu aktiivse välisseadmega ühendatud CS-juhtme ja aktiveerib seejärel juhtme, mis on ühendatud järgmise välisseadmega, millega ta soovib suhelda.

SPI on *täisdupleksne*, ehk kontroller saab sama välisseadmega COPI- ja CIPO-juhtmete kaudu samal ajal andmeid saata ja vastu võtta. SPI kasutab seadmete sünkroonis hoidmiseks SCLK-juhtme taktsignaali, mistõttu pole erinevalt otse UART-i kaudu saatmisest algus- ja lõpubitte vaja.

SPI jaoks pole määratletud kiiruspiiranguid ning sageli suudavad teostused edastada mitu megabaiti andmeid sekundis.

IoT-arenduskomplektid toetavad sageli SPI-d mõne GPIO-viigu kaudu. Näiteks saab Raspberry Pi puhul kasutada SPI jaoks GPIO-viike 19, 21, 23, 24 ja 26.

### Juhtmeta side

Mõned andurid saavad suhelda standardsete juhtmeta protokollide, näiteks Bluetoothi kaudu (peamiselt Bluetooth Low Energy ehk BLE kaudu), LoRaWAN-i (( **Lo**ng **Ra**nge'i väikese energiatarbega sideprotokolli kaudu)või Wi-Fi kaudu. Need võimaldavad kasutada kaugandureid, mis pole IoT-seadmega füüsiliselt ühendatud.

Üks näide on kaubanduslikud mulla niiskusandurid. Need mõõdavad põllul mulla niiskust ja saadavad seejärel andmed LoRaWAN-i kaudu jaoturisse, mis töötleb andmeid või saadab need internetti. Nii saab andur paikneda andmeid haldavast IoT-seadmest eemal, mis vähendab energiatarvet ning suurte Wi-Fi-võrkude või pikkade kaablite vajadust.

BLE on populaarne täiustatud andurites, näiteks randmel kantavates aktiivsusmonitorides. Need ühendavad mitu andurit ja saadavad anduriandmed BLE kaudu IoT-seadmesse, näiteks telefoni.

✅ Kas sul on enda juures, kodus või koolis Bluetooth-andureid? Nende hulka võivad kuuluda temperatuuriandurid, kohaloluandurid, seadmejälgijad ja treeningseadmed.

Üks populaarne viis kaubanduslike seadmete ühendamiseks on Zigbee. Zigbee kasutab seadmete vahel võrkude moodustamiseks Wi-Fi-t; iga seade ühendub võimalikult paljude lähedalasuvate seadmetega, luues suure hulga ämblikuvõrku meenutavaid ühendusi. Kui seade soovib sõnumi internetti saata, saab ta edastada selle lähimale seadmele, mis saadab selle edasi teistele lähedalasuvatele seadmetele, kuni see jõuab koordinaatorini ja saadetakse internetti.

> 🐝 Nimi Zigbee viitab meemesilaste tantsule, millega nad pärast tarusse naasmist teistele mesilastele teavet edastavad.

## Mõõda mulla niiskust

Mulla niiskust saab mõõta mulla niiskusanduri, IoT-seadme ning toataime või lähedal asuva mullalapi abil.

### Ülesanne – mulla niiskuse mõõtmine

Mulla niiskuse mõõtmiseks IoT-seadmega järgi sobivat juhendit:

* [Arduino – Wio Terminal](wio-terminal-soil-moisture.md)
* [Ühe pardaarvutiga arvuti – Raspberry Pi](pi-soil-moisture.md)
* [Ühe pardaarvutiga arvuti – virtuaalne seade](virtual-device-soil-moisture.md)

## Andurite kalibreerimine

Andurid mõõdavad elektrilisi omadusi, näiteks takistust või mahtuvust.

> 🎓 Takistus, mõõdetuna oomides (Ω) näitab, kui tugevalt miski takistab elektrivoolu liikumist. Kui materjalile rakendada pinget, sõltub seda läbiva voolu hulk materjali takistusest. Lisateavet leiad Vikipeedia lehelt [„Elektritakistus“](https://wikipedia.org/wiki/Electrical_resistance_and_conductance).

> 🎓 Mahtuvus, mõõdetuna faradites (F), näitab komponendi või vooluahela võimet elektrienergiat koguda ja salvestada. Lisateavet mahtuvuse kohta leiad Vikipeedia lehelt [„Mahtuvus“](https://wikipedia.org/wiki/Capacitance).

Need mõõtmised pole alati kasulikud – kujutle temperatuuriandurit, mis annab näiduks 22,5 kΩ.! Selle asemel tuleb mõõdetud väärtus kalibreerimise teel kasulikuks ühikuks teisendada. See tähendab mõõdetud väärtuste vastavusse viimist mõõdetava suurusega, et uusi mõõtmistulemusi saaks teisendada õigesse ühikusse.

Mõned andurid on tehases kalibreeritud. Näiteks eelmises õppetunnis kasutatud temperatuuriandur oli juba kalibreeritud, nii et see suutis väljastada temperatuuri °C-des. Tehases puututakse esimest andurit kokku mitme teadaoleva temperatuuriga ja mõõdetakse takistust. Selle põhjal koostatakse arvutusvalem, mis teisendab mõõdetud väärtuse ühikust Ω (takistuse ühikust) °C-ks.

> 💁 Temperatuuri põhjal takistuse arvutamise valemit nimetatakse [Steinharti–Harti võrrandiks](https://wikipedia.org/wiki/Steinhart–Hart_equation).

### Mulla niiskusanduri kalibreerimine

Mulla niiskust mõõdetakse gravimeetrilise või volumetrilise veesisaldusena.

* Gravimeetriline veesisaldus on mõõdetud vee mass mullaühiku massi kohta ehk vee kilogrammide arv kuiva mulla kilogrammi kohta
* Volumetriline veesisaldus on mõõdetud vee ruumala mullaühiku ruumala kohta ehk vee kuupmeetrite arv kuiva mulla kuupmeetri kohta

> 🇺🇸 Ameeriklased võivad ühikute ühtsuse tõttu kasutada kilogrammide asemel naelu ning kuupmeetrite asemel kuupjalgu.

Mulla niiskusandurid mõõdavad elektritakistust või mahtuvust. Need omadused sõltuvad nii mulla niiskusest kui ka mullatüübist, sest mulla koostisosad võivad muuta selle elektrilisi omadusi. Ideaalis tuleks andurid kalibreerida: võtta andurilt näidud ja võrrelda neid teaduslikuma meetodiga saadud mõõtmistulemustega. Näiteks saab labor arvutada gravimeetrilise mulla niiskuse konkreetse põllu proovidest, mida võetakse mitu korda aastas; nende arvude abil saab andurit kalibreerida, viies anduri näidud vastavusse gravimeetrilise mulla niiskusega.

![Graafik, mis näitab pinge sõltuvust mulla niiskusesisaldusest](../../../../../translated_images/et/soil-moisture-to-voltage.df86d80cda158700.webp)

Ülaltoodud graafik näitab anduri kalibreerimist. Mullaproovi pinge mõõdetakse ning seejärel analüüsitakse proovi laboris, võrreldes selle niisket massi kuiva massiga (mõõtes esmalt märja proovi massi, kuivatades selle seejärel ahjus ja mõõtes kuiva proovi massi). Kui mõned mõõtmised on tehtud, saab need graafikule kanda ja punktidele joone sobitada. Seda joont saab seejärel kasutada IoT-seadme mulla niiskusanduri näitude teisendamiseks tegelikeks mulla niiskuse mõõtmistulemusteks.

💁 Takistuslike mulla niiskusandurite puhul pinge suureneb koos mulla niiskuse suurenemisega. Mahtuvuslike mulla niiskusandurite puhul pinge aga väheneb mulla niiskuse suurenedes, mistõttu nende graafikud kulgeksid ülespoole tõusmise asemel allapoole.

![Graafikult interpoleeritud mulla niiskuse väärtus](../../../../../translated_images/et/soil-moisture-to-voltage-with-reading.681cb3e1f8b68caf.webp)

Ülaltoodud graafik näitab mulla niiskusanduri pingenäitu. Järgides graafikul seda joone juurde, saab arvutada tegeliku mulla niiskuse.

Selle meetodi puhul peab põllumees tegema põllult vaid mõned laborimõõtmised, seejärel saab ta kasutada mulla niiskuse mõõtmiseks IoT-seadmeid – mõõtmiste tegemine muutub palju kiiremaks.

---

## 🚀 Väljakutse

Takistuslikel ja mahtuvuslikel mulla niiskusanduritel on mitu erinevust. Millised need erinevused on ja kumb tüüp (kui kumbki) sobib põllumehele paremini? Kas vastus erineb arengu- ja arenenud riikides?

## Loengujärgne viktoriin

[Loengujärgne viktoriin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/12)

## Kordamine ja iseseisev õppimine

Tutvu andurites ja ajamites kasutatava riistvara ning protokollidega:

* [GPIO Vikipeedias](https://wikipedia.org/wiki/General-purpose_input/output)
* [UART Vikipeedias](https://wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter)
* [SPI Vikipeedias](https://wikipedia.org/wiki/Serial_Peripheral_Interface)
* [I<sup>2</sup>C Vikipeedias](https://wikipedia.org/wiki/I²C)
* [Zigbee Vikipeedias](https://wikipedia.org/wiki/Zigbee)

## Ülesanne

[Kalibreeri oma andur](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->