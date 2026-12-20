# Ufuatiliaji wa mahali

![Muhtasari wa somo kwa michoro](../../../../../translated_images/sw/lesson-11.9fddbac4b664c6d5.webp)

> Michoro ya somo imetengenezwa na [Nitya Narasimhan](https://github.com/nitya). Bofya picha ili kuona toleo kubwa zaidi.

## Jaribio kabla ya somo

[Jaribio kabla ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/21)

## Utangulizi

Mchakato mkuu wa kupeleka chakula kutoka kwa mkulima hadi kwa mlaji huhusisha kupakia masanduku ya mazao kwenye malori, meli, ndege au magari mengine ya usafirishaji wa kibiashara, kisha kupeleka chakula mahali fulani—moja kwa moja kwa mteja, au kwenye kituo kikuu au ghala kwa ajili ya kuchakatwa. Mchakato mzima wa kuanzia shambani hadi kwa mlaji ni sehemu ya mchakato unaoitwa *mnyororo wa ugavi*. Video iliyo hapa chini kutoka Shule ya Biashara ya W. P. Carey ya Chuo Kikuu cha Arizona State inazungumzia kwa undani zaidi dhana ya mnyororo wa ugavi na jinsi unavyosimamiwa.

[![Usimamizi wa Mnyororo wa Ugavi ni nini? Video kutoka Shule ya Biashara ya W. P. Carey ya Chuo Kikuu cha Arizona State](https://img.youtube.com/vi/Mi1QBxVjZAw/0.jpg)](https://www.youtube.com/watch?v=Mi1QBxVjZAw)

> 🎥 Bofya picha iliyo hapo juu ili kutazama video

Kuongeza vifaa vya IoT kunaweza kuboresha sana mnyororo wako wa ugavi, kukuwezesha kusimamia mahali bidhaa zilipo, kupanga usafirishaji na ushughulikiaji wa bidhaa vizuri zaidi, na kujibu matatizo kwa haraka zaidi.

Wakati wa kusimamia kundi la magari kama vile malori, inasaidia kujua mahali kila gari lilipo kwa wakati fulani. Magari yanaweza kuwekwa vitambuzi vya GPS vinavyotuma mahali yalipo kwenye mifumo ya IoT, na hivyo kuwawezesha wamiliki kubainisha mahali yalipo, kuona njia waliyopita, na kujua lini yatawasili yanakoenda. Magari mengi hutumika nje ya maeneo yenye mtandao wa WiFi, kwa hiyo hutumia mitandao ya simu kutuma data ya aina hii. Wakati mwingine kitambuzi cha GPS hujengwa ndani ya vifaa changamano zaidi vya IoT kama vile daftari za kielektroniki za safari. Vifaa hivi hufuatilia muda ambao lori limekuwa safarini ili kuhakikisha madereva wanatii sheria za eneo husika kuhusu saa za kazi.

Katika somo hili utajifunza jinsi ya kufuatilia mahali gari lilipo kwa kutumia mfumo wa (GPS) wa uwekaji mahali.

Katika somo hili tutashughulikia:

* [Magari yaliyounganishwa](#connected-vehicles)
* [Kuratibu za kijiografia](#geospatial-coordinates)
* [Mifumo ya Uwekaji Mahali Duniani (GPS)](#global-positioning-systems-gps)
* [Kusoma data ya kitambuzi cha GPS](#read-gps-sensor-data)
* [Data ya NMEA GPS](#nmea-gps-data)
* [Kusimbua data ya kitambuzi cha GPS](#decode-gps-sensor-data)

## Magari yaliyounganishwa

IoT inabadilisha jinsi bidhaa zinavyosafirishwa kwa kuunda makundi ya *magari yaliyounganishwa*. Magari haya yameunganishwa kwenye mifumo ya kati ya TEHAMA inayoripoti taarifa kuhusu mahali yalipo na data nyingine za vitambuzi. Kuwa na kundi la magari yaliyounganishwa kuna faida nyingi:

* Ufuatiliaji wa mahali—unaweza kubainisha mahali gari lilipo wakati wowote, na hivyo kuwezesha:

  * Kupokea arifa gari linapokaribia kuwasili mahali linakoenda ili kuandaa wafanyakazi kwa ajili ya kupakua
  * Kupata mahali magari yaliyoibwa yalipo
  * Kuchanganya data ya mahali na ya njia pamoja na taarifa za msongamano wa magari ili kubadilisha njia ya magari katikati ya safari
  * Kuzingatia sheria za kodi. Baadhi ya nchi hutoza magari kulingana na umbali ziliosafiri kwenye barabara za umma (kama vile [ada ya RUC ya New Zealand](https://www.nzta.govt.nz/vehicles/licensing-rego/road-user-charges/)), kwa hiyo kujua gari lilipo kwenye barabara za umma dhidi ya barabara za watu binafsi hurahisisha kukokotoa kodi inayodaiwa.
  * Kujua mahali pa kutuma timu za matengenezo gari linapoharibika

* Takwimu za uendeshaji wa dereva—uwezo wa kuhakikisha madereva wanafuata vikomo vya mwendo kasi, wanapokunja kona kwa mwendo unaofaa, wanapunguza mwendo mapema na kwa ufanisi, na wanaendesha kwa usalama. Magari yaliyounganishwa yanaweza pia kuwa na kamera za kurekodi matukio. Hili linaweza kuunganishwa na bima, na hivyo kupunguza viwango vya malipo kwa madereva wazuri.

* Uzingatiaji wa saa za dereva—kuhakikisha madereva wanaendesha kwa saa walizoruhusiwa kisheria pekee, kulingana na nyakati wanazowasha na kuzima injini.

Faida hizi zinaweza kuunganishwa—kwa mfano, kuunganisha ufuatiliaji wa saa za dereva na ufuatiliaji wa mahali ili kubadilisha njia ya madereva ikiwa hawawezi kufika wanakoenda ndani ya saa walizoruhusiwa kuendesha. Hizi pia zinaweza kuunganishwa na takwimu nyingine mahususi za magari, kama vile data ya halijoto kutoka kwa malori yanayodhibiti halijoto, ili kubadilisha njia ya magari ikiwa njia ya sasa itamaanisha kuwa bidhaa haziwezi kuhifadhiwa katika halijoto inayofaa.

> 🎓 Usafirishaji ni mchakato wa kupeleka bidhaa kutoka sehemu moja hadi nyingine, kama vile kutoka shambani hadi dukani kupitia ghala moja au zaidi. Mkulima hupakia masanduku ya nyanya yanayopakiwa kwenye lori na kupelekwa kwenye ghala kuu, kisha huwekwa kwenye lori la pili ambalo huenda likawa na mchanganyiko wa aina mbalimbali za mazao, na baadaye hupelekwa dukani.

Kipengele kikuu cha ufuatiliaji wa magari ni GPS—vitambuzi vinavyoweza kubainisha mahali vilipo popote duniani. Katika somo hili utajifunza jinsi ya kutumia kitambuzi cha GPS, kuanzia kujifunza jinsi ya kufafanua mahali duniani.

## Kuratibu za kijiografia

Kuratibu za kijiografia hutumika kufafanua nukta kwenye uso wa Dunia, sawa na jinsi kuratibu zinavyoweza kutumika kuchora pikseli kwenye skrini ya kompyuta au kuweka mishono ya urembeshaji wa msalaba. Kwa nukta moja, una jozi ya kuratibu. Kwa mfano, Kampasi ya Microsoft huko Redmond, Washington, Marekani iko kwenye 47.6423109, -122.1390293.

### Latitudo na longitudo

Dunia ni tufe—duara lenye vipimo vitatu. Kwa sababu hiyo, nukta hufafanuliwa kwa kuigawa katika nyuzi 360, sawa na jiometria ya duara. Latitudo hupima idadi ya nyuzi kutoka kaskazini hadi kusini, ilhali longitudo hupima idadi ya nyuzi kutoka mashariki hadi magharibi.

> 💁 Hakuna anayejua kwa hakika sababu ya awali ya kugawa duara katika nyuzi 360. Ukurasa wa Wikipedia kuhusu [pembe ya (nyuzi) unaeleza](https://wikipedia.org/wiki/Degree_(angle)) baadhi ya sababu zinazowezekana.

![Mistari ya latitudo kuanzia 90° kwenye Ncha ya Kaskazini, 45° katikati ya Ncha ya Kaskazini na ikweta, 0° kwenye ikweta, -45° katikati ya ikweta na Ncha ya Kusini, na -90° kwenye Ncha ya Kusini](../../../../../translated_images/sw/latitude-lines.11d8d91dfb2014a5.webp)

Latitudo hupimwa kwa kutumia mistari inayozunguka Dunia na kwenda sambamba na ikweta, na kuigawa Hemisfia ya Kaskazini na ya Kusini katika 90° kila moja. Ikweta iko kwenye 0°, Ncha ya Kaskazini iko kwenye 90°, inayojulikana pia kama 90° Kaskazini, na Ncha ya Kusini iko kwenye -90°, au 90° Kusini.

Longitudo hupimwa kama idadi ya nyuzi kuelekea mashariki na magharibi. Mwanzo wa longitudo wa 0° huitwa *Mstari Mkuu wa Meridian*, na ulifafanuliwa mwaka 1884 kuwa mstari kutoka Ncha ya Kaskazini hadi Ncha ya Kusini unaopita kwenye [Royal Observatory ya Uingereza huko Greenwich, Uingereza](https://wikipedia.org/wiki/Royal_Observatory,_Greenwich).

![Mistari ya longitudo inayotoka -180° upande wa magharibi wa Mstari Mkuu wa Meridian, hadi 0° kwenye Mstari Mkuu wa Meridian, na hadi 180° upande wa mashariki wa Mstari Mkuu wa Meridian](../../../../../translated_images/sw/longitude-meridians.ab4ef1c91c064586.webp)

> 🎓 Meridian ni mstari wa kufikirika ulionyooka unaotoka Ncha ya Kaskazini hadi Ncha ya Kusini, na kutengeneza nusu duara.

Ili kupima longitudo ya nukta, unapima idadi ya nyuzi kuzunguka ikweta kutoka Mstari Mkuu wa Meridian hadi meridian inayopita kwenye nukta hiyo. Longitudo huanzia -180°, au 180° Magharibi, hupitia 0° kwenye Mstari Mkuu wa Meridian, hadi 180°, au 180° Mashariki. 180° na -180° hurejelea nukta ileile, meridian ya upande wa pili au meridian ya 180. Hii ni meridian iliyo upande wa pili wa Dunia kutoka Mstari Mkuu wa Meridian.

> 💁 Meridian ya upande wa pili haipaswi kuchanganywa na Mstari wa Tarehe wa Kimataifa, ambao uko takribani sehemu hiyo hiyo, lakini si mstari ulionyooka na hupindapinda ili kuzingatia mipaka ya kijiografia na kisiasa.

✅ Fanya utafiti: Jaribu kutafuta latitudo na longitudo ya mahali ulipo sasa.

### Nyuzi, dakika na sekunde dhidi ya nyuzi za desimali

Kijadi, vipimo vya nyuzi za latitudo na longitudo vilifanywa kwa kutumia mfumo wa namba wa seksagesimali, au wa msingi 60, ambao ni mfumo wa namba uliotumiwa na Wababiloni wa Kale waliofanya vipimo na kumbukumbu za kwanza za muda na umbali. Huenda unatumia seksagesimali kila siku bila hata kutambua—kwa kugawa saa katika dakika 60 na dakika katika sekunde 60.

Longitudo na latitudo hupimwa kwa nyuzi, dakika na sekunde, ambapo dakika moja ni 1/60 ya nyuzi, na sekunde 1 ni 1/60 ya dakika.

Kwa mfano, kwenye ikweta:

* 1° ya latitudo ni **kilomita 111.3**
* Dakika 1 ya latitudo ni 111.3/60 = **kilomita 1.855**
* Sekunde 1 ya latitudo ni 1.855/60 = **kilomita 0.031**

Alama ya dakika ni apostrofi moja, na ya sekunde ni alama mbili za nukuu. Kwa mfano, nyuzi 2, dakika 17 na sekunde 43 huandikwa 2°17'43". Sehemu za sekunde huandikwa kwa desimali; kwa mfano, nusu sekunde ni 0°0'0.5".

Kompyuta hazitumii mfumo wa msingi 60, kwa hiyo kuratibu hizi hutolewa kama nyuzi za desimali wakati wa kutumia data ya GPS katika mifumo mingi ya kompyuta. Kwa mfano, 2°17'43" ni 2.295277. Kwa kawaida alama ya nyuzi huachwa.

Kuratibu za nukta huandikwa kila wakati kama `latitude, longitude`, kwa hiyo mfano wa awali wa Kampasi ya Microsoft katika 47.6423109,-122.117198 una:

* Latitudo ya 47.6423109 (nyuzi 47.6423109 kaskazini mwa ikweta)
* Longitudo ya -122.1390293 (nyuzi 122.1390293 magharibi mwa Mstari Mkuu wa Meridian).

![Kampasi ya Microsoft katika 47.6423109,-122.117198](../../../../../translated_images/sw/microsoft-gps-location-world.a321d481b010f6ad.webp)

## Mifumo ya Uwekaji Mahali Duniani (GPS)

Mifumo ya GPS hutumia satelaiti nyingi zinazozunguka Dunia ili kubaini mahali ulipo. Huenda umetumia mifumo ya GPS bila kujua—kutafuta mahali ulipo kwenye programu ya ramani kwenye simu yako kama Apple Maps au Google Maps, kuona gari lako lilipo kwenye programu ya kuitisha usafiri kama Uber au Lyft, au kutumia mfumo wa urambazaji wa satelaiti (sat-nav) kwenye gari lako.

> 🎓 Satelaiti za 'urambazaji wa satelaiti' ni satelaiti za GPS!

Mifumo ya GPS hufanya kazi kwa kutumia satelaiti kadhaa zinazotuma mawimbi yenye mahali pa sasa pa kila satelaiti na muhuri sahihi wa muda. Mawimbi haya hutumwa kupitia mawimbi ya redio na kupokewa na antena iliyo kwenye kitambuzi cha GPS. Kitambuzi cha GPS hupokea mawimbi haya na, kwa kutumia muda wa sasa, hupima muda ambao mawimbi yalichukua kufika kwenye kitambuzi kutoka kwa satelaiti. Kwa sababu kasi ya mawimbi ya redio ni ya kudumu, kitambuzi cha GPS kinaweza kutumia muhuri wa muda uliotumwa ili kukokotoa umbali kati ya kitambuzi na satelaiti. Kwa kuchanganya data ya angalau satelaiti 3 pamoja na mahali palipotumwa, kitambuzi cha GPS kinaweza kubainisha mahali kilipo duniani.

> 💁 Vitambuzi vya GPS vinahitaji antena ili kupokea mawimbi ya redio. Antena zilizojengwa ndani ya malori na magari yenye GPS ya ndani huwekwa mahali panapopokea mawimbi vizuri, kwa kawaida kwenye kioo cha mbele au paa. Ukitumia mfumo tofauti wa GPS, kama vile simu janja au kifaa cha IoT, unahitaji kuhakikisha kuwa antena iliyojengwa ndani ya mfumo wa GPS au simu inaweza kuona anga bila kizuizi, kwa mfano kwa kuiweka kwenye kioo cha mbele.

![Kwa kujua umbali kutoka kwenye kitambuzi hadi kwenye satelaiti nyingi, mahali kilipo panaweza kukokotolewa](../../../../../translated_images/sw/gps-satellites.04acf1148fe25fbf.webp)

Satelaiti za GPS huzunguka Dunia, hazikai kwenye sehemu isiyobadilika juu ya kitambuzi; kwa hiyo data ya mahali hujumuisha mwinuko kutoka usawa wa bahari pamoja na latitudo na longitudo.

Zamani GPS ilikuwa na vizuizi vya usahihi vilivyowekwa na jeshi la Marekani, vilivyopunguza usahihi hadi takribani mita 5. Kizuizi hiki kiliondolewa mwaka 2000, na kuruhusu usahihi wa sentimita 30. Si rahisi kupata usahihi huu kila wakati kutokana na mwingiliano unaoathiri mawimbi.

✅ Ikiwa una simu janja, fungua programu ya ramani uone mahali ulipo kwa usahihi kiasi gani. Huenda ikachukua muda mfupi kwa simu yako kupokea mawimbi kutoka kwa satelaiti nyingi ili kubaini mahali ulipo kwa usahihi zaidi.

> 💁 Satelaiti zina saa za atomiki zilizo sahihi sana, lakini saa hizo hupotoka kwa mikrosekunde 38 (sekunde 0.0000038) kwa siku ikilinganishwa na saa za atomiki duniani, kwa sababu muda hupungua mwendo kasi unapoongezeka, kama ilivyotabiriwa na nadharia za Einstein za uhusiano maalum na wa jumla—satelaiti husafiri kwa kasi zaidi kuliko mzunguko wa Dunia. Upotovu huu umetumika kuthibitisha utabiri wa nadharia za uhusiano maalum na wa jumla, na lazima urekebishwe katika usanifu wa mifumo ya GPS. Kwa hakika, muda husonga polepole zaidi kwenye satelaiti ya GPS.

Mifumo ya GPS imeundwa na kutumwa na nchi na miungano kadhaa ya kisiasa, ikiwemo Marekani, Urusi, Japani, India, EU na China. Kitambuzi cha kisasa cha GPS kinaweza kuunganishwa na mifumo mingi kati ya hii ili kubaini mahali kwa haraka na kwa usahihi zaidi.

> 🎓 Makundi ya satelaiti katika kila mfumo huitwa mikusanyiko ya satelaiti.

## Kusoma data ya kitambuzi cha GPS

Vitambuzi vingi vya GPS hutuma data ya GPS kupitia UART.

> ⚠️ UART ilielezwa katika [mradi wa 2, somo la 2](../../../2-farm/lessons/2-detect-soil-moisture/README.md#universal-asynchronous-receiver-transmitter-uart). Rejelea somo hilo ikihitajika.

Unaweza kutumia kitambuzi cha GPS kwenye kifaa chako cha IoT kupata data ya GPS.

### Kazi—unganisha kitambuzi cha GPS na usome data ya GPS

Fuata mwongozo unaofaa ili kusoma data ya GPS ukitumia kifaa chako cha IoT:

* [Arduino - Wio Terminal](wio-terminal-gps-sensor.md)
* [Kompyuta ya bodi moja - Raspberry Pi](pi-gps-sensor.md)
* [Kompyuta ya bodi moja - Kifaa pepe](virtual-device-gps-sensor.md)

## Data ya GPS ya NMEA

Ulipotekeleza msimbo wako, huenda uliona kwenye matokeo kile kinachoweza kuonekana kama mchanganyiko wa herufi usioeleweka. Hii ni data sanifu ya GPS, na kila sehemu yake ina maana.

Vihisi vya GPS hutoa data kwa kutumia jumbe za NMEA, kwa kufuata kiwango cha NMEA 0183. NMEA ni kifupi cha [Chama cha Kitaifa cha Elektroniki za Baharini](https://www.nmea.org), shirika la biashara lililo nchini Marekani linaloweka viwango vya mawasiliano kati ya vifaa vya elektroniki vya baharini.

> 💁 Kiwango hiki ni cha umiliki na kinauzwa kwa angalau dola za Marekani$2,000, lakini taarifa za kutosha kukihusu zinapatikana hadharani kiasi kwamba sehemu kubwa ya kiwango hiki imechanganuliwa kinyume na inaweza kutumika katika msimbo huria na msimbo mwingine usio wa kibiashara.

Jumbe hizi hutegemea maandishi. Kila ujumbe huwa na *sentensi* inayoanza kwa `$` herufi, ikifuatiwa na herufi 2 zinazoonyesha chanzo cha ujumbe (kwa mfano, GP kwa mfumo wa GPS wa Marekani, GN kwa GLONASS, mfumo wa GPS wa Urusi), na herufi 3 zinazoonyesha aina ya ujumbe. Sehemu zilizosalia za ujumbe ni sehemu za data zilizotenganishwa kwa koma, na ujumbe huishia kwa herufi ya mstari mpya.

Baadhi ya aina za jumbe zinazoweza kupokewa ni:

| Aina | Maelezo |
| ---- | ----------- |
| GGA | Data ya marekebisho ya GPS, ikijumuisha latitudo, longitudo na mwinuko wa kihisi cha GPS, pamoja na idadi ya setilaiti zinazoonekana zinazotumika kukokotoa marekebisho haya. |
| ZDA | Tarehe na saa ya sasa, ikijumuisha saa za eneo la karibu |
| GSV | Maelezo ya setilaiti zinazoonekana—hufafanuliwa kuwa setilaiti ambazo kihisi cha GPS kinaweza kupokea mawimbi kutoka kwazo |

> 💁 Data ya GPS inajumuisha mihuri ya muda, kwa hiyo kifaa chako cha IoT kinaweza kupata saa kutoka kwenye kihisi cha GPS ikihitajika, badala ya kutegemea seva ya NTP au saa ya ndani ya wakati halisi.

Ujumbe wa GGA hujumuisha eneo la sasa kwa kutumia umbizo la `(dd)dmm.mmmm` , pamoja na herufi moja inayoonyesha mwelekeo. Katika `d` umbizo hili, sehemu ya kwanza ni digrii, na `m` ni dakika, huku sekunde zikiwakilishwa kama sehemu za desimali za dakika. Kwa mfano, 2°17'43" itakuwa 217.716666667—digrii 2 na dakika 17.716666667.

Herufi ya mwelekeo inaweza kuwa `N` au `S` kwa latitudo, kuonyesha kaskazini au kusini, na `E` au `W` kwa longitudo, kuonyesha mashariki au magharibi. Kwa mfano, latitudo ya 2°17'43" ingekuwa na herufi ya mwelekeo `N`, na -2°17'43" ingekuwa na herufi ya mwelekeo `S`.

Kwa mfano—sentensi ya NMEA `$GNGGA,020604.001,4738.538654,N,12208.341758,W,1,3,,164.7,M,-17.1,M,,*67`

* Sehemu ya latitudo ni `4738.538654,N`, ambayo hubadilishwa kuwa 47.6423109 katika digrii za desimali. `4738.538654` ni 47.6423109, na mwelekeo ni `N` (kaskazini), kwa hiyo ni latitudo chanya.

* Sehemu ya longitudo ni `12208.341758,W`, ambayo hubadilishwa kuwa -122.1390293 katika digrii za desimali. `12208.341758` ni 122.1390293°, na mwelekeo ni `W` (magharibi), kwa hiyo ni longitudo hasi.

## Kusimbua data ya kihisi cha GPS

Badala ya kutumia data ghafi ya NMEA, ni bora kuisimbua na kuibadilisha kuwa umbizo linalofaa zaidi. Kuna maktaba nyingi huria unazoweza kutumia kukusaidia kutoa data muhimu kutoka kwenye jumbe ghafi za NMEA.

### Jukumu - kusimbua data ya kihisi cha GPS

Fuata mwongozo husika ili kusimbua data ya kihisi cha GPS kwa kutumia kifaa chako cha IoT:

* [Arduino - Wio Terminal](wio-terminal-gps-decode.md)
* [Kompyuta ya ubao mmoja - Raspberry Pi/Kifaa pepe cha IoT](single-board-computer-gps-decode.md)

---

## 🚀 Changamoto

Andika kisimbuaji chako cha NMEA! Badala ya kutegemea maktaba za watu wengine kusimbua sentensi za NMEA, je, unaweza kuandika kisimbuaji chako mwenyewe ili kutoa latitudo na longitudo kutoka kwenye sentensi za NMEA?

## Jaribio la baada ya somo

[Jaribio la baada ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/22)

## Mapitio na kujisomea

* Soma zaidi kuhusu viwianishi vya kijiografia kwenye [ukurasa wa mfumo wa viwianishi vya kijiografia kwenye Wikipedia](https://wikipedia.org/wiki/Geographic_coordinate_system).
* Soma kuhusu meridiani kuu kwenye miili mingine ya angani kando na Dunia kwenye [ukurasa wa Meridiani Kuu kwenye Wikipedia](https://wikipedia.org/wiki/Prime_meridian#Prime_meridian_on_other_planetary_bodies)
* Chunguza mifumo mbalimbali ya GPS ya serikali na miungano ya kisiasa duniani, kama vile EU, Japani, Urusi, India na Marekani.

## Kazi ya nyumbani

[Chunguza data nyingine za GPS](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->