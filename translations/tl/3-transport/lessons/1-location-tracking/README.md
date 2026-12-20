# Pagsubaybay sa lokasyon

![Pangkalahatang-ideya ng araling ito sa anyong sketchnote](../../../../../translated_images/tl/lesson-11.9fddbac4b664c6d5.webp)

> Sketchnote ni [Nitya Narasimhan](https://github.com/nitya). I-click ang larawan para makita ito nang mas malaki.

## Pagsusulit bago ang aralin

[Pagsusulit bago ang aralin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/21)

## Panimula

Sa pangunahing proseso ng pagdadala ng pagkain mula sa magsasaka patungo sa mamimili, inilalagay ang mga kahon ng ani sa mga trak, barko, eroplano, o iba pang sasakyang pangkomersyal, at inihahatid ang pagkain sa isang lugar—direkta man sa mamimili o sa isang sentrong lugar o bodega para iproseso. Bahagi ng prosesong tinatawag na *supply chain*. ang buong proseso mula sa bukid hanggang sa mamimili. Tatalakayin nang mas detalyado sa video sa ibaba mula sa W. P. Carey School of Business ng Arizona State University ang konsepto ng supply chain at kung paano ito pinamamahalaan.

[![Ano ang Pamamahala ng Supply Chain? Isang video mula sa W. P. Carey School of Business ng Arizona State University](https://img.youtube.com/vi/Mi1QBxVjZAw/0.jpg)](https://www.youtube.com/watch?v=Mi1QBxVjZAw)

> 🎥 I-click ang larawan sa itaas para manood ng video

Malaki ang maitutulong ng pagdaragdag ng mga IoT device sa supply chain mo. Masusubaybayan mo kung nasaan ang mga item, mas maayos na mapaplano ang transportasyon at paghawak sa mga produkto, at mas mabilis kang makatutugon sa mga problema.

Kapag namamahala ng pangkat ng mga sasakyan gaya ng mga trak, makatutulong na malaman kung nasaan ang bawat sasakyan sa isang takdang oras. Maaaring lagyan ang mga sasakyan ng mga GPS sensor na nagpapadala ng kanilang lokasyon sa mga IoT system. Dahil dito, matutukoy ng mga may-ari ang kanilang lokasyon, makikita ang rutang dinaanan nila, at malalaman kung kailan sila darating sa pupuntahan. Kadalasang nasa labas ng saklaw ng Wi-Fi ang mga sasakyan, kaya gumagamit ang mga ito ng mga cellular network para magpadala ng ganitong uri ng data. Minsan, nakapaloob ang GPS sensor sa mas masalimuot na IoT device gaya ng mga elektronikong logbook. Sinusubaybayan ng mga device na ito kung gaano katagal bumibiyahe ang isang trak upang matiyak na sumusunod ang mga drayber sa mga lokal na batas tungkol sa oras ng pagtatrabaho.

Sa araling ito, matututuhan mo kung paano subaybayan ang lokasyon ng sasakyan gamit ang isang Global Positioning System (GPS) sensor.

Tatalakayin sa araling ito ang:

* [Mga konektadong sasakyan](#connected-vehicles)
* [Mga heospasyal na koordinado](#geospatial-coordinates)
* [Mga Global Positioning System (GPS)](#global-positioning-systems-gps)
* [Pagbasa ng data mula sa GPS sensor](#read-gps-sensor-data)
* [NMEA GPS data](#nmea-gps-data)
* [Pagde-decode ng data mula sa GPS sensor](#decode-gps-sensor-data)

## Mga konektadong sasakyan

Binabago ng IoT ang paraan ng pagdadala ng mga produkto sa pamamagitan ng pagbuo ng mga pangkat ng *mga konektadong sasakyan*. Nakakonekta ang mga sasakyang ito sa mga sentral na IT system na nag-uulat ng impormasyon tungkol sa lokasyon ng mga ito at iba pang data mula sa mga sensor. Maraming pakinabang ang pagkakaroon ng pangkat ng mga konektadong sasakyan:

* Pagsubaybay sa lokasyon—matutukoy mo kung nasaan ang isang sasakyan anumang oras, kaya magagawa mong:

  * Tumanggap ng mga alerto kapag malapit nang makarating ang sasakyan sa pupuntahan nito upang makapaghanda ang mga tauhan sa pagbaba ng kargamento
  * Matukoy ang lokasyon ng mga ninakaw na sasakyan
  * Pagsamahin ang data ng lokasyon at ruta sa impormasyon tungkol sa trapiko upang maiba ang ruta ng mga sasakyan habang bumibiyahe
  * Sumunod sa mga buwis. May mga bansang naniningil sa mga sasakyan batay sa milyaheng tinakbo sa mga pampublikong kalsada (gaya ng [RUC ng New Zealand](https://www.nzta.govt.nz/vehicles/licensing-rego/road-user-charges/)), kaya mas madaling kalkulahin ang kailangang bayarang buwis kapag alam kung kailan bumibiyahe ang sasakyan sa mga pampubliko kumpara sa mga pribadong kalsada.
  * Malaman kung saan magpapadala ng mga tauhan sa pagpapanatili kapag nasiraan ang sasakyan

* Telemetriya ng drayber—masisiguro mong sumusunod ang mga drayber sa mga limitasyon ng bilis, lumiliko sa angkop na bilis, maaga at mahusay na pumipreno, at ligtas na nagmamaneho. Maaari ring lagyan ng mga kamera ang mga konektadong sasakyan upang maitala ang mga insidente. Maiuugnay ito sa insurance para makakuha ng mas mababang singil ang mahuhusay na drayber.

* Pagsunod sa mga oras ng pagmamaneho ng drayber—pagtitiyak na nagmamaneho lamang ang mga drayber sa mga oras na pinapayagan ng batas, batay sa oras ng pag-on at pag-off nila ng makina.

Maaaring pagsamahin ang mga pakinabang na ito. Halimbawa, maaaring pagsamahin ang pagsubaybay sa oras ng pagmamaneho at lokasyon upang baguhin ang ruta ng mga drayber kung hindi nila mararating ang pupuntahan sa loob ng pinapayagang oras ng pagmamaneho. Maaari ring pagsamahin ang mga ito sa iba pang telemetriyong partikular sa sasakyan, gaya ng datos ng temperatura mula sa mga trak na may kontrol sa temperatura. Sa gayon, mababago ang ruta ng mga sasakyan kung hindi mapananatili sa tamang temperatura ang mga produkto sa kasalukuyang ruta.

> 🎓 Ang logistik ay proseso ng pagdadala ng mga produkto mula sa isang lugar patungo sa iba, gaya ng pagdadala ng mga produkto mula sa bukid patungo sa supermarket sa pamamagitan ng isa o higit pang bodega. Nag-iimpake ang isang magsasaka ng mga kahon ng kamatis na ikinakarga sa trak, inihahatid sa isang sentral na bodega, at inililipat sa ikalawang trak. Maaaring may halo-halong iba't ibang uri ng ani ang ikalawang trak, na ihahatid naman sa supermarket.

Ang pangunahing bahagi ng pagsubaybay sa mga sasakyan ay ang GPS—mga sensor na tumutukoy sa kanilang lokasyon saanman sa Mundo. Sa araling ito, matututuhan mo kung paano gumamit ng GPS sensor, simula sa pag-aaral kung paano tukuyin ang isang lokasyon sa Mundo.

## Mga heospasyal na koordinado

Ginagamit ang mga heospasyal na koordinado upang tukuyin ang mga punto sa ibabaw ng Mundo, gaya ng paggamit ng mga koordinado sa pagguhit sa isang pixel sa screen ng computer o pagtukoy sa puwesto ng mga tahi sa pagbuburda. Para sa isang punto, mayroon kang pares ng mga koordinado. Halimbawa, nasa 47.6423109, -122.1390293 ang Microsoft Campus sa Redmond, Washington, USA.

### Latitud at longhitud

Bilog ang Mundo—isa itong bilog na may tatlong dimensiyon. Dahil dito, tinutukoy ang mga punto sa pamamagitan ng paghahati rito sa 360 digri, gaya ng mga bilog sa heometriya. Sinusukat ng latitud ang bilang ng mga digri mula hilaga hanggang timog, samantalang sinusukat ng longhitud ang bilang ng mga digri mula silangan hanggang kanluran.

> 💁 Walang nakaaalam nang tiyak sa orihinal na dahilan kung bakit hinahati sa 360 digri ang mga bilog. Tinatalakay sa [pahinang tungkol sa anggulo ng (digri) sa Wikipedia](https://wikipedia.org/wiki/Degree_(angle)) ang ilan sa mga posibleng dahilan.

![Mga guhit ng latitud: 90° sa North Pole, 45° sa kalagitnaan ng North Pole at ekwador, 0° sa ekwador, -45° sa kalagitnaan ng ekwador at South Pole, at -90° sa South Pole](../../../../../translated_images/tl/latitude-lines.11d8d91dfb2014a5.webp)

Sinusukat ang latitud gamit ang mga guhit na umiikot sa Mundo at kahanay ng ekwador. Hinahati ng mga ito sa tig-90° ang Hilaga at Timog Hemisperyo. Nasa 0° ang ekwador, nasa 90° ang North Pole na tinatawag ding 90° Hilaga, at nasa -90° ang South Pole, o 90° Timog.

Sinusukat ang longhitud bilang bilang ng mga digri pasilangan o pakanluran. Tinatawag na *Prime Meridian*, ang panimulang guhit na nasa 0° ng longhitud. Itinakda ito noong 1884 bilang guhit mula North Pole hanggang South Pole na dumaraan sa [British Royal Observatory sa Greenwich, England](https://wikipedia.org/wiki/Royal_Observatory,_Greenwich).

![Mga guhit ng longhitud mula -180° sa kanluran ng Prime Meridian, hanggang 0° sa Prime Meridian, at hanggang 180° sa silangan nito](../../../../../translated_images/tl/longitude-meridians.ab4ef1c91c064586.webp)

> 🎓 Ang meridian ay isang kathang-isip na tuwid na guhit mula North Pole hanggang South Pole na bumubuo ng kalahating bilog.

Upang sukatin ang longhitud ng isang punto, sukatin ang bilang ng mga digri sa kahabaan ng ekwador mula sa Prime Meridian hanggang sa meridian na dumaraan sa puntong iyon. Nagsisimula ang longhitud sa -180°, o 180° Kanluran, dumaraan sa 0° sa Prime Meridian, at umaabot sa 180°, o 180° Silangan. Iisang punto ang tinutukoy ng 180° at -180°: ang antimeridian o ika-180 meridian. Ito ang meridian na nasa kabilang panig ng Mundo mula sa Prime Meridian.

> 💁 Huwag ipagkamali ang antimeridian sa International Date Line. Halos magkapareho ang puwesto ng mga ito, pero hindi tuwid na guhit ang International Date Line at nagbabago ang hugis nito upang umayon sa mga hangang heopolitikal.

✅ Magsaliksik: Hanapin ang latitud at longhitud ng kinaroroonan mo ngayon.

### Mga digri, minuto at segundo kumpara sa mga desimal na digri

Ayon sa tradisyon, sinusukat ang mga digri ng latitud at longhitud gamit ang sistemang seksahesimal, o base-60. Ginamit ito ng mga sinaunang taga-Babilonya na unang nagsukat at nagtala ng oras at distansiya. Malamang na ginagamit mo ang sistemang seksahesimal araw-araw nang hindi mo namamalayan—hinahati mo ang mga oras sa 60 minuto at ang mga minuto sa 60 segundo.

60 ng isang digri, at ang 1 segundo ay 1/60 minuto./60 minuto.

Halimbawa, sa ekwador:

* Ang 1° ng latitud ay **111.3 kilometro**
* Ang 1 minuto ng latitud ay 111.3/60 = **1.855 kilometro**
* Ang 1 segundo ng latitud ay 1.855/60 = **0.031 kilometro**

Isinusulat ang minuto gamit ang iisang kudlit, at ang segundo naman gamit ang dobleng kudlit. Halimbawa, isinusulat bilang 2°17'43" ang 2 digri, 17 minuto, at 43 segundo. Isinusulat bilang desimal ang mga bahagi ng segundo; halimbawa, ang kalahating segundo ay 0°0'0.5".

Hindi gumagamit ng base-60 ang mga computer, kaya ipinapahayag ang mga koordinadong ito bilang mga desimal na digri kapag gumagamit ng GPS data sa karamihan ng mga computer system. Halimbawa, ang 2°17'43" ay 2.295277. Karaniwang hindi isinasama ang simbolo ng digri.

isang pares na `latitude, longitude`, kaya ang naunang halimbawa ng Microsoft Campus na 47.6423109,-122.117198 ay may:

* Latitud na 47.6423109 (47.6423109 digri sa hilaga ng ekwador)
* Longhitud na -122.1390293 (122.1390293 digri sa kanluran ng Prime Meridian).

![Ang Microsoft Campus sa 47.6423109,-122.117198](../../../../../translated_images/tl/microsoft-gps-location-world.a321d481b010f6ad.webp)

## Mga Global Positioning System (GPS)

Gumagamit ang mga GPS system ng maraming satellite na umiikot sa Mundo upang tukuyin ang kinaroroonan mo. Malamang na gumamit ka na ng GPS system nang hindi mo namamalayan—upang hanapin ang lokasyon mo sa isang map app sa telepono gaya ng Apple Maps o Google Maps, upang makita kung nasaan ang masasakyan mo sa ride-hailing app gaya ng Uber o Lyft, o habang gumagamit ng satellite navigation ((sat-nav)) sa sasakyan mo.

> 🎓 Mga GPS satellite ang mga satellite na ginagamit sa “satellite navigation”!

Gumagana ang mga GPS system sa pamamagitan ng paggamit ng maraming satellite na nagpapadala ng signal na naglalaman ng kasalukuyang lokasyon ng bawat satellite at tumpak na timestamp. Ipinapadala ang mga signal na ito sa pamamagitan ng mga radio wave at tinatanggap ng antena sa GPS sensor. Tumatanggap ng mga signal na ito ang GPS sensor at, gamit ang kasalukuyang oras, sinusukat nito kung gaano katagal bago makarating ang signal mula sa satellite. Dahil pare-pareho ang bilis ng mga radio wave, magagamit ng GPS sensor ang ipinadalang timestamp upang malaman kung gaano kalayo ang sensor mula sa satellite. Sa pamamagitan ng pagsasama ng datos mula sa hindi bababa sa 3 satellite at ng mga ipinadalang lokasyon ng mga ito, natutukoy ng GPS sensor ang lokasyon nito sa Mundo.

> 💁 Kailangan ng mga GPS sensor ng mga antena upang makatanggap ng mga radio wave. Inilalagay sa puwestong mahusay makatanggap ng signal ang mga antenang nakapaloob sa mga trak at kotseng may GPS—karaniwan sa windshield o bubong. Kung hiwalay na GPS system ang ginagamit mo, gaya ng smartphone o IoT device, tiyaking may malinaw na tanaw sa kalangitan ang antenang nakapaloob sa GPS system o telepono. Halimbawa, ikabit ito sa windshield.

![Sa pag-alam sa layo mula sa sensor hanggang sa maraming satellite, makakalkula ang lokasyon](../../../../../translated_images/tl/gps-satellites.04acf1148fe25fbf.webp)

Umiikot ang mga GPS satellite sa Mundo at hindi nakapirmi sa isang puntong nasa ibabaw ng sensor. Kaya kasama sa datos ng lokasyon ang taas mula sa lebel ng dagat, bukod pa sa latitud at longhitud.

Dati, nililimitahan ng militar ng US ang katumpakan ng GPS sa humigit-kumulang 5 metro. Inalis ang limitasyong ito noong 2000, kaya naging posible ang katumpakang 30 sentimetro. Hindi laging nakakamit ang ganitong katumpakan dahil maaaring maantala ang mga signal.

✅ Kung mayroon kang smartphone, buksan ang map app at tingnan kung gaano katumpak ang lokasyon mo. Maaaring maghintay nang kaunti habang tinutukoy ng telepono mo ang maraming satellite upang makakuha ng mas tumpak na lokasyon.

> 💁 May mga atomic clock ang mga satellite na napakatumpak, pero lumilihis ang oras ng mga ito nang 38 microsecond (0.0000038 segundo) bawat araw kumpara sa mga atomic clock sa Mundo. Nangyayari ito dahil bumabagal ang oras habang tumataas ang bilis, gaya ng inihula ng mga teorya ni Einstein tungkol sa espesyal at pangkalahatang relatibidad. Mas mabilis umikot ang mga satellite kaysa sa pag-ikot ng Mundo. Ginamit ang paglihis na ito upang patunayan ang mga hula ng espesyal at pangkalahatang relatibidad, at kailangang isaalang-alang ito sa disenyo ng mga GPS system. Literal na mas mabagal ang pagtakbo ng oras sa GPS satellite.

Binuo at inilunsad ng ilang bansa at unyong pampolitika ang mga GPS system, kabilang ang US, Russia, Japan, India, EU, at China. Kayang kumonekta ng mga makabagong GPS sensor sa karamihan sa mga sistemang ito upang makakuha ng mas mabilis at mas tumpak na lokasyon.

> 🎓 Tinatawag na mga konstelasyon ang mga pangkat ng satellite sa bawat inilunsad na sistema.

## Pagbasa ng data mula sa GPS sensor

Karamihan sa mga GPS sensor ay nagpapadala ng GPS data gamit ang UART.

> ⚠️ Natalakay ang UART sa [proyekto 2, aralin 2](../../../2-farm/lessons/2-detect-soil-moisture/README.md#universal-asynchronous-receiver-transmitter-uart). Balikan ang araling iyon kung kinakailangan.

Maaari kang gumamit ng GPS sensor sa IoT device mo upang makakuha ng GPS data.

### Gawain—ikonekta ang GPS sensor at basahin ang GPS data

Sundin ang angkop na gabay upang magbasa ng GPS data gamit ang IoT device mo:

* [Arduino - Wio Terminal](wio-terminal-gps-sensor.md)
* [Single-board computer - Raspberry Pi](pi-gps-sensor.md)
* [Single-board computer - Virtual device](virtual-device-gps-sensor.md)

## Data ng NMEA GPS

Noong pinatakbo mo ang iyong code, maaaring nakakita ka ng tila walang kabuluhang mga karakter sa output. Sa katunayan, karaniwang data ito ng GPS, at may kahulugan ang bawat bahagi nito.

Naglalabas ng data ang mga GPS sensor gamit ang mga mensaheng NMEA, alinsunod sa pamantayang NMEA 0183. Daglat ang NMEA para sa [National Marine Electronics Association](https://www.nmea.org), isang organisasyong pangkalakalan na nakabase sa US at nagtatakda ng pamantayan sa komunikasyon sa pagitan ng mga elektronikong kagamitan sa dagat.

> 💁 Pagmamay-ari ang pamantayang ito at ibinebenta ito sa halagang hindi bababa sa US$2,000, pero sapat na impormasyon tungkol dito ang nasa pampublikong domain kaya na-reverse engineer na ang malaking bahagi ng pamantayan at magagamit ito sa open-source at iba pang di-komersiyal na code.

Nakabatay sa teksto ang mga mensaheng ito. Binubuo ang bawat mensahe ng isang *pangungusap* na nagsisimula sa isang `$` karakter, na sinusundan ng 2 karakter na tumutukoy sa pinagmulan ng mensahe (hal. GP para sa US GPS system, GN para sa GLONASS, ang Russian GPS system), at 3 karakter na tumutukoy sa uri ng mensahe. Binubuo ang natitirang bahagi ng mensahe ng mga field na pinaghihiwalay ng mga kuwit at nagtatapos sa karakter ng bagong linya.

Ilan sa mga uri ng mensaheng maaaring matanggap ay:

| Uri | Paglalarawan |
| ---- | ----------- |
| GGA | Data ng GPS fix, kasama ang latitude, longitude, at altitude ng GPS sensor, gayundin ang bilang ng mga satellite na nakikita para makalkula ang fix na ito. |
| ZDA | Kasalukuyang petsa at oras, kasama ang lokal na time zone |
| GSV | Mga detalye ng mga satellite na nakikita — tinutukoy bilang mga satellite na nakakakita ng signal mula sa GPS sensor |

> 💁 May mga timestamp ang data ng GPS, kaya kung kailangan, makukuha ng iyong IoT device ang oras mula sa GPS sensor sa halip na umasa sa NTP server o panloob na real-time clock.

Kasama sa mensaheng GGA ang kasalukuyang lokasyon gamit ang `(dd)dmm.mmmm` na format, kasama ang isang karakter na nagsasaad ng direksiyon. Ang `d` sa format ay mga digri, at ang `m` ay mga minuto, kung saan ang mga segundo ay ipinapahayag bilang decimal ng mga minuto. Halimbawa, ang 2°17'43" ay magiging 217.716666667 — 2 digri at 17.716666667 minuto.

Maaaring ang karakter ng direksiyon ay `N` o `S` para sa latitude upang tukuyin ang hilaga o timog, at `E` o `W` para sa longitude upang tukuyin ang silangan o kanluran. Halimbawa, ang latitude na 2°17'43" ay magkakaroon ng karakter ng direksiyong `N`, samantalang ang -2°17'43" ay magkakaroon ng karakter ng direksiyong `S`.

Halimbawa — ang pangungusap na NMEA `$GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67`

* Ang bahagi ng latitude ay `4738.538654,N`, na nagiging 47.6423109 sa decimal degrees. `4738.538654` ay 47.6423109, at ang direksiyon ay `N` (hilaga), kaya positibo ang latitude nito.

* Ang bahagi ng longitude ay `12208.341758,W`, na nagiging -122.1390293 sa decimal degrees. `12208.341758` ay 122.1390293°, at ang direksiyon ay `W` (kanluran), kaya negatibo ang longitude nito.

## I-decode ang data ng GPS sensor

Sa halip na gamitin ang hilaw na data ng NMEA, mas mainam na i-decode ito sa isang mas kapaki-pakinabang na format. May ilang open-source na library na magagamit mo upang makatulong sa pagkuha ng kapaki-pakinabang na data mula sa mga hilaw na mensaheng NMEA.

### Gawain — i-decode ang data ng GPS sensor

Sundin ang nauugnay na gabay upang i-decode ang data ng GPS sensor gamit ang iyong IoT device:

* [Arduino - Wio Terminal](wio-terminal-gps-decode.md)
* [Computer na single-board - Raspberry Pi/Virtual na IoT device](single-board-computer-gps-decode.md)

---

## 🚀 Hamon

Isulat ang sarili mong NMEA decoder! Sa halip na umasa sa mga third-party library para i-decode ang mga pangungusap na NMEA, kaya mo bang isulat ang sarili mong decoder upang kunin ang latitude at longitude mula sa mga pangungusap na NMEA?

## Pagsusulit pagkatapos ng leksiyon

[Pagsusulit pagkatapos ng leksiyon](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/22)

## Pagbabalik-aral at Sariling Pag-aaral

* Magbasa pa tungkol sa mga geospatial coordinate sa [pahina ng Geographic coordinate system sa Wikipedia](https://wikipedia.org/wiki/Geographic_coordinate_system).
* Magbasa tungkol sa mga Prime Meridian sa ibang mga katawang selestiyal bukod sa Daigdig sa [pahina ng Prime Meridian sa Wikipedia](https://wikipedia.org/wiki/Prime_meridian#Prime_meridian_on_other_planetary_bodies)
* Magsaliksik tungkol sa iba't ibang GPS system ng mga pamahalaan at unyong pampolitika sa buong mundo, gaya ng EU, Japan, Russia, India, at US.

## Takdang-aralin

[Magsaliksik tungkol sa iba pang data ng GPS](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->