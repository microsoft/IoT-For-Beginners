# Tabiri ukuaji wa mimea kwa kutumia IoT

![Muhtasari wa somo hili kwa michoro ya sketchnote](../../../../../translated_images/sw/lesson-5.42b234299279d263.webp)

> Sketchnote imechorwa na [Nitya Narasimhan](https://github.com/nitya). Bofya picha ili kuona toleo kubwa zaidi.

## Jaribio la kabla ya somo

[Jaribio la kabla ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/9)

## Utangulizi

Mimea huhitaji vitu fulani ili ikue—maji, dioksidi ya kaboni, virutubisho, mwanga na joto. Katika somo hili, utajifunza jinsi ya kukokotoa viwango vya ukuaji na ukomavu wa mimea kwa kupima halijoto ya hewa.

Katika somo hili tutajadili:

* [Kilimo cha kidijitali](#digital-agriculture)
* [Kwa nini halijoto ni muhimu katika kilimo?](#why-is-temperature-important-when-farming)
* [Pima halijoto ya mazingira](#measure-ambient-temperature)
* [Siku za ukuaji kwa nyuzi-joto (GDD)](#growing-degree-days)
* [Kokotoa GDD kwa kutumia data ya kihisi cha halijoto](#calculate-gdd-using-temperature-sensor-data)

## Kilimo cha kidijitali

Kilimo cha Kidijitali kinabadilisha jinsi tunavyolima, kwa kutumia zana za kukusanya, kuhifadhi na kuchanganua data ya kilimo. Kwa sasa tuko katika kipindi kinachoelezewa na Jukwaa la Kiuchumi la Dunia kama 'Mapinduzi ya Nne ya Viwanda', na kuibuka kwa kilimo cha kidijitali kumetajwa kuwa 'Mapinduzi ya Nne ya Kilimo', au 'Kilimo 4.0'.

> 🎓 Neno Kilimo cha Kidijitali pia linajumuisha 'mnyororo mzima wa thamani ya kilimo', yaani safari nzima kutoka shambani hadi mezani. Linajumuisha kufuatilia ubora wa mazao yanaposafirishwa na kuchakatwa kuwa chakula, mifumo ya ghala na biashara ya mtandaoni, na hata programu za kukodisha trekta!

Mabadiliko haya huwawezesha wakulima kuongeza mavuno, kutumia mbolea na viuatilifu kwa kiasi kidogo, na kutumia maji kwa ufanisi zaidi. Ingawa hutumika hasa katika nchi tajiri zaidi, vihisi na vifaa vingine vinazidi kuwa nafuu, na hivyo kupatikana kwa urahisi zaidi katika nchi zinazoendelea.

Baadhi ya mbinu zinazowezeshwa na kilimo cha kidijitali ni:

* Upimaji wa halijoto - kupima halijoto huwawezesha wakulima kutabiri ukuaji na ukomavu wa mimea.
* Umwagiliaji wa kiotomatiki - kupima unyevunyevu wa udongo na kuwasha mifumo ya umwagiliaji udongo unapokuwa mkavu sana, badala ya kumwagilia kwa ratiba. Umwagiliaji wa ratiba unaweza kusababisha mazao kupata maji kidogo wakati wa kipindi cha joto na ukame, au maji mengi kupita kiasi wakati wa mvua. Kwa kumwagilia tu udongo unapohitaji maji, wakulima wanaweza kutumia maji yao kwa ufanisi zaidi.
* Udhibiti wa wadudu - wakulima wanaweza kutumia kamera kwenye roboti au ndege zisizo na rubani za kiotomatiki kutafuta wadudu, kisha kunyunyizia viuatilifu pale tu vinapohitajika. Hii hupunguza kiasi cha viuatilifu vinavyotumika na kupunguza mtiririko wa viuatilifu hadi kwenye vyanzo vya maji vya eneo husika.

✅ Fanya utafiti. Ni mbinu gani nyingine zinazotumika kuboresha mavuno ya kilimo?

> 🎓 Neno 'Kilimo cha Usahihi' hutumika kufafanua kuchunguza, kupima na kuitikia hali ya mazao kwa kuzingatia kila shamba, au hata sehemu za shamba. Hii inajumuisha kupima viwango vya maji, virutubisho na wadudu, na kuitikia kwa usahihi, kama vile kumwagilia sehemu ndogo tu ya shamba.

## Kwa nini halijoto ni muhimu katika kilimo?

Wanapojifunza kuhusu mimea, wanafunzi wengi hufundishwa kuhusu umuhimu wa maji, mwanga, dioksidi ya kaboni (CO<sub>2</sub>) na virutubisho. Mimea pia huhitaji joto ili ikue—ndiyo maana huchanua katika majira ya kuchipua halijoto inapoongezeka, kwa nini matone ya theluji au daffodili yanaweza kuchipua mapema baada ya kipindi kifupi cha joto, na kwa nini nyumba za mimea zenye joto na nyumba za kioo hufaa sana kukuza mimea.

> 🎓 Nyumba za mimea zenye joto na nyumba za kioo hufanya kazi zinazofanana, lakini zina tofauti muhimu. Nyumba za mimea zenye joto huwashwa kwa njia bandia na huwawezesha wakulima kudhibiti halijoto kwa usahihi zaidi; nyumba za kioo hutegemea jua kupata joto na kwa kawaida njia pekee ya kudhibiti halijoto ni madirisha au matundu mengine ya kutoa joto.

Mimea ina halijoto ya msingi au ya chini kabisa, halijoto bora zaidi, na halijoto ya juu kabisa; yote hutegemea wastani wa halijoto ya kila siku.

* Halijoto ya msingi - huu ndio wastani wa chini kabisa wa halijoto ya kila siku unaohitajika ili mmea ukue.
* Halijoto bora - huu ndio wastani bora zaidi wa halijoto ya kila siku ili kupata ukuaji wa juu zaidi.
* Halijoto ya juu kabisa - hii ndiyo halijoto ya juu kabisa ambayo mmea unaweza kustahimili. Halijoto ikizidi hapo, mmea utasitisha ukuaji wake ili kujaribu kuhifadhi maji na kuendelea kuishi.

> 💁 Hizi ni halijoto za wastani, zinazokokotolewa kwa wastani wa halijoto za mchana na usiku. Pia mimea huhitaji halijoto tofauti mchana na usiku ili kusaidia usanisinuru kwa ufanisi zaidi na kuhifadhi nishati usiku.

Kila spishi ya mmea ina thamani tofauti za halijoto yake ya msingi, bora na ya juu kabisa. Ndiyo maana baadhi ya mimea hustawi katika nchi zenye joto, na mingine katika nchi zenye baridi zaidi.

✅ Fanya utafiti. Kwa mimea yoyote uliyo nayo kwenye bustani yako, shuleni au bustani ya umma iliyo karibu, angalia kama unaweza kupata halijoto yake ya msingi.

![Grafu inayoonyesha kiwango cha ukuaji kikiongezeka kadiri halijoto inavyopanda, kisha kikishuka halijoto inapokuwa juu sana](../../../../../translated_images/sw/plant-growth-temp-graph.c6d69c9478e6ca83.webp)

Grafu iliyo hapo juu inaonyesha mfano wa grafu ya kiwango cha ukuaji kulingana na halijoto. Hadi kufikia halijoto ya msingi, hakuna ukuaji. Kiwango cha ukuaji huongezeka hadi kufikia halijoto bora, kisha hushuka baada ya kufikia kilele hicho. Ukuaji husimama halijoto ya juu kabisa inapofikiwa.

Umbo la grafu hii hutofautiana kutoka spishi moja ya mmea hadi nyingine. Baadhi huwa na kushuka kwa kasi zaidi halijoto inapozidi kiwango bora, ilhali nyingine huongezeka polepole zaidi kutoka kiwango cha msingi hadi kiwango bora.

> 💁 Ili mkulima apate ukuaji bora zaidi, anahitaji kujua thamani hizo tatu za halijoto na kuelewa maumbo ya grafu za mimea anayolima.

Ikiwa mkulima anaweza kudhibiti halijoto, kwa mfano katika nyumba ya kioo ya kibiashara, basi anaweza kuirekebisha kulingana na mimea yake. Kwa mfano, nyumba ya kioo ya kibiashara inayolima nyanya itaweka halijoto karibu 25°C mchana na 20°C usiku ili kupata ukuaji wa haraka zaidi.

> 🍅 Kwa kuchanganya halijoto hizi na mwanga bandia, mbolea na viwango vya CO<sub>2</sub> wakulima wa kibiashara wanaweza kulima na kuvuna mwaka mzima.

## Pima halijoto ya mazingira

Vihisi vya halijoto vinaweza kutumika pamoja na vifaa vya IoT kupima halijoto ya mazingira.

### Kazi - pima halijoto

Fuata mwongozo husika ili kufuatilia halijoto kwa kutumia kifaa chako cha IoT:

* [Arduino - Wio Terminal](wio-terminal-temp.md)
* [Kompyuta ya ubao mmoja - Raspberry Pi](pi-temp.md)
* [Kompyuta ya ubao mmoja - kifaa pepe](virtual-device-temp.md)

## Siku za ukuaji kwa nyuzi-joto

Siku za ukuaji kwa nyuzi-joto (pia hujulikana kama vipimo vya ukuaji kwa nyuzi-joto) ni njia ya kupima ukuaji wa mimea kulingana na halijoto. Tukidhani kwamba mmea una maji ya kutosha, virutubisho na CO<sub>2</sub>, halijoto ndiyo huamua kiwango cha ukuaji.

Siku za ukuaji kwa nyuzi-joto, au GDD, hukokotolewa kwa kila siku kama wastani wa halijoto kwa Selsiasi kwa siku moja, ikiwa juu ya halijoto ya msingi ya mmea. Kila mmea huhitaji kiasi fulani cha GDD ili ukue, utoe maua au uzae na kukomaza mazao. Kadiri GDD za kila siku zinavyokuwa nyingi, ndivyo mmea utakavyokua kwa kasi zaidi.

> 🇺🇸 Kwa Wamarekani, siku za ukuaji kwa nyuzi-joto pia zinaweza kukokotolewa kwa kutumia Fahrenheit. 5 GDD<sup>C</sup> (siku za ukuaji kwa nyuzi-joto kwa Selsiasi) ni sawa na 9 GDD<sup>F</sup> (siku za ukuaji kwa nyuzi-joto kwa Fahrenheit).

Fomula kamili ya GDD ni changamano kidogo, lakini kuna mlinganyo rahisi unaotumika mara nyingi kama makadirio mazuri:

![GDD = T max + T min gawanya kwa 2, kisha toa T base](../../../../../translated_images/sw/gdd-calculation.79b3660f9c5757aa.webp)

* **GDD** - hiki ndicho kiasi cha siku za ukuaji kwa nyuzi-joto
* **T<sub>max</sub>** - hii ndiyo halijoto ya juu kabisa ya siku, kwa nyuzi-joto za Selsiasi
* **T<sub>min</sub>** - hii ndiyo halijoto ya chini kabisa ya siku, kwa nyuzi-joto za Selsiasi
* **T<sub>base</sub>** - hii ndiyo halijoto ya msingi ya mmea, kwa nyuzi-joto za Selsiasi

> 💁 Kuna matoleo yanayoshughulikia T<sub>max</sub> inapozidi 30°C au T<sub>min</sub> inapokuwa chini ya T<sub>base</sub>, lakini kwa sasa tutapuuza hali hizi.

### Mfano - Mahindi/Mahindi 🌽

Kulingana na aina yake, mahindi (au mahindi) yanahitaji kati ya GDD 800 na 2,700 ili kukomaa, yakiwa na halijoto ya msingi ya 10°C.

Katika siku ya kwanza ambayo halijoto ilizidi halijoto ya msingi, halijoto zifuatazo zilipimwa:

| Kipimo | Halijoto °C |
| :---------- | :-----: |
| Kiwango cha juu     | 16      |
| Kiwango cha chini     | 12      |

Tukiweka nambari hizi kwenye hesabu yetu:

* T<sub>max</sub> = 16
* T<sub>min</sub> = 12
* T<sub>base</sub> = 10

Hii inatoa hesabu ifuatayo:

![GDD = 16 + 12 gawanya kwa 2, kisha toa 10; jibu ni 4](../../../../../translated_images/sw/gdd-calculation-corn.64a58b7a7afcd0df.webp)

Mahindi yalipata GDD 4 siku hiyo. Tukidhani ni aina ya mahindi inayohitaji GDD 800 ili kukomaa, itahitaji GDD nyingine 796 ili kukomaa.

✅ Fanya utafiti. Kwa mimea yoyote uliyo nayo kwenye bustani yako, shuleni au bustani ya umma iliyo karibu, angalia kama unaweza kupata idadi ya GDD inayohitajika ili kukomaa au kutoa mazao.

## Kokotoa GDD kwa kutumia data ya kihisi cha halijoto

Mimea haikui kwa kufuata tarehe maalum—kwa mfano, huwezi kupanda mbegu na kujua kwamba mmea utazaa matunda hasa baada ya siku 100. Badala yake, ukiwa mkulima unaweza kukadiria muda ambao mmea huchukua kukua, kisha ukakagua kila siku ili kuona wakati mazao yako tayari.

Hili huongeza sana kazi katika shamba kubwa, na kuna hatari kwamba mkulima atakosa kuvuna mazao yanayokomaa mapema bila kutarajiwa. Kwa kupima halijoto, mkulima anaweza kukokotoa GDD ambazo mmea umepokea, na hivyo kukagua mazao karibu tu na wakati unaotarajiwa kukomaa.

Kwa kukusanya data ya halijoto kwa kutumia kifaa cha IoT, mkulima anaweza kuarifiwa kiotomatiki mimea inapokaribia kukomaa. Muundo wa kawaida wa mfumo huu ni kutumia vifaa vya IoT kupima halijoto, kisha kuchapisha data hii ya telemetry kupitia Intaneti kwa kutumia kitu kama MQTT. Kisha msimbo wa seva husikiliza data hii na kuihifadhi mahali fulani, kama vile kwenye hifadhidata. Hii inamaanisha kwamba data inaweza kuchanganuliwa baadaye, kwa mfano kwa kutumia kazi ya kila usiku kukokotoa GDD za siku hiyo, kujumlisha GDD za kila zao hadi sasa, na kutoa tahadhari mmea unapokaribia kukomaa.

![Data ya telemetry hutumwa kwenye seva kisha kuhifadhiwa kwenye hifadhidata](../../../../../translated_images/sw/save-telemetry-database.ddc9c6bea0c5ba39.webp)

Msimbo wa seva pia unaweza kuongeza maelezo mengine kwenye data. Kwa mfano, kifaa cha IoT kinaweza kuchapisha kitambulisho kinachoonyesha ni kifaa gani, na msimbo wa seva unaweza kukitumia kutafuta mahali kifaa kilipo na mazao kinayofuatilia. Pia unaweza kuongeza data ya msingi kama vile muda wa sasa, kwa kuwa baadhi ya vifaa vya IoT havina maunzi yanayohitajika kufuatilia muda kwa usahihi, au vinahitaji msimbo wa ziada ili kusoma muda wa sasa kupitia Intaneti.

✅ Kwa nini unafikiri mashamba tofauti yanaweza kuwa na halijoto tofauti?

### Kazi - chapisha taarifa za halijoto

Fuata mwongozo husika ili kuchapisha data ya halijoto kupitia MQTT ukitumia kifaa chako cha IoT, ili iweze kuchanganuliwa baadaye:

* [Arduino - Wio Terminal](wio-terminal-temp-publish.md)
* [Kompyuta ya ubao mmoja - Raspberry Pi/Kifaa pepe cha IoT](single-board-computer-temp-publish.md)

### Kazi - nasa na uhifadhi taarifa za halijoto

Kifaa cha IoT kinapokuwa kinachapisha telemetry, msimbo wa seva unaweza kuandikwa ili kujiandikisha kupokea data hii na kuihifadhi. Badala ya kuihifadhi kwenye hifadhidata, msimbo wa seva utaihifadhi katika faili ya Thamani Zilizotenganishwa kwa Koma (CSV) faili. Faili za CSV huhifadhi data kama safu za thamani za maandishi, kila thamani ikitenganishwa na koma na kila rekodi ikiwa kwenye mstari mpya. Ni njia rahisi ya kuhifadhi data kwenye faili, inayosomeka na watu na inayoungwa mkono na mifumo mingi.

Faili ya CSV itakuwa na safu wima mbili - *tarehe* na *halijoto*. Safu wima ya *tarehe* itawekwa kuwa tarehe na saa ya sasa ambayo ujumbe ulipokelewa na seva; *halijoto* itatokana na ujumbe wa telemetry.

1. Rudia hatua katika somo la 4 ili kuunda msimbo wa seva unaojiandikisha kupokea telemetry. Huhitaji kuongeza msimbo wa kuchapisha amri.

    Hatua za kufanya hivi ni:

    * Sanidi na uwashe Mazingira Pepe ya Python

    * Sakinisha kifurushi cha pip cha paho-mqtt

    * Andika msimbo wa kusikiliza ujumbe wa MQTT unaochapishwa kwenye mada ya telemetry

      > ⚠️ Unaweza kurejelea [maelekezo katika somo la 4 ya kuunda programu ya Python ya kupokea telemetry ikiwa inahitajika](../../../1-getting-started/lessons/4-connect-internet/README.md#receive-telemetry-from-the-mqtt-broker).

    Taja folda ya mradi huu `temperature-sensor-server`.

1. Hakikisha kwamba `client_name` inaonyesha mradi huu:

    ```cpp
    client_name = id + 'temperature_sensor_server'
    ```

1. Ongeza imports zifuatazo juu ya faili, chini ya imports zilizopo:

    ```python
    from os import path
    import csv
    from datetime import datetime
    ```

    Hii huleta maktaba ya kusoma faili, maktaba ya kuingiliana na faili za CSV, na maktaba ya kusaidia tarehe na saa.

1. Ongeza msimbo ufuatao kabla ya `handle_telemetry` function:

    ```python
    temperature_file_name = 'temperature.csv'
    fieldnames = ['date', 'temperature']
    
    if not path.exists(temperature_file_name):
        with open(temperature_file_name, mode='w') as csv_file:
            writer = csv.DictWriter(csv_file, fieldnames=fieldnames)
            writer.writeheader()
    ```

    Msimbo huu hutangaza baadhi ya vigezo thabiti vya jina la faili litakaloandikiwa, na majina ya vichwa vya safu wima za faili ya CSV. Kwa kawaida, safu mlalo ya kwanza ya faili ya CSV huwa na vichwa vya safu wima vilivyotenganishwa kwa koma.

    The code then checks to see if the CSV file already exists. If it doesn't exist, it is created with the column headers on the first row.

1. Ongeza msimbo ufuatao mwishoni mwa `handle_telemetry` kipengele cha kukokotoa:

    ```python
    with open(temperature_file_name, mode='a') as temperature_file:        
        temperature_writer = csv.DictWriter(temperature_file, fieldnames=fieldnames)
        temperature_writer.writerow({'date' : datetime.now().astimezone().replace(microsecond=0).isoformat(), 'temperature' : payload['temperature']})
    ```

    Msimbo huu hufungua faili la CSV, kisha huongeza safu mpya mwishoni. Safu hiyo ina tarehe na saa ya sasa katika umbizo linalosomeka na binadamu, ikifuatiwa na halijoto iliyopokelewa kutoka kwenye kifaa cha IoT. Data huhifadhiwa katika [umbizo la ISO 8601](https://wikipedia.org/wiki/ISO_8601) pamoja na saa za eneo, lakini bila mikrosekunde.

1. Endesha msimbo huu kwa njia ileile kama hapo awali, ukihakikisha kwamba kifaa chako cha IoT kinatuma data. Faili la CSV linaloitwa `temperature.csv` litaundwa katika folda hiyo hiyo. Ukilitazama utaona tarehe/na nyakati pamoja na vipimo vya halijoto:

    ```output
    date,temperature
    2021-04-19T17:21:36-07:00,25
    2021-04-19T17:31:36-07:00,24
    2021-04-19T17:41:36-07:00,25
    ```

1. Endesha msimbo huu kwa muda ili kunasa data. Inafaa zaidi uendeshe msimbo huu kwa siku nzima ili kukusanya data ya kutosha kwa ajili ya hesabu za GDD.

    > 💁 Ikiwa unatumia Kifaa Pepe cha IoT, chagua kisanduku cha kuteua cha nasibu na uweke masafa ili kuepuka kupata halijoto ileile kila mara thamani ya halijoto inaporejeshwa.
    ![Chagua kisanduku cha kuteua cha nasibu na uweke masafa](../../../../../translated_images/sw/select-the-random-checkbox-and-set-a-range.32cf4bc7c12e797f.webp) 

    > 💁 Ikiwa unataka kuendesha msimbo huu kwa siku nzima, unahitaji kuhakikisha kwamba kompyuta ambayo msimbo wa seva yako unaendeshwa haitalala, ama kwa kubadilisha mipangilio ya nishati au kwa kuendesha kitu kama [hati hii ya Python ya kuweka mfumo ukiwa amilifu](https://github.com/jaqsparow/keep-system-active).
    
> 💁 Unaweza kupata msimbo huu katika folda ya [code-server/temperature-sensor-server](../../../../../2-farm/lessons/1-predict-plant-growth/code-server/temperature-sensor-server) .

### Kazi - kukokotoa GDD kwa kutumia data iliyohifadhiwa

Baada ya seva kunasa data ya halijoto, GDD ya mmea inaweza kukokotolewa.

Hatua za kufanya hivi kwa mikono ni:

1. Tafuta halijoto ya msingi ya mmea. Kwa mfano, kwa jordgubbar halijoto ya msingi ni 10°C.

1. Kutoka kwenye `temperature.csv`, tafuta halijoto ya juu zaidi na ya chini zaidi kwa siku hiyo

1. Tumia hesabu ya GDD iliyotolewa awali ili kukokotoa GDD

Kwa mfano, ikiwa halijoto ya juu zaidi kwa siku hiyo ni 25°C, na ya chini zaidi ni 12°C:

![GDD = 25 pamoja na 12 gawanya kwa 2, kisha toa 10 kutoka kwenye jibu ili kupata 8.5](../../../../../translated_images/sw/gdd-calculation-strawberries.59f57db94b22adb8.webp)

* 25 + 12 = 37
* 37 / 2 = 18.5
* 18.5 - 10 = 8.5

Kwa hiyo jordgubbar zimepata **8.5** GDD. Jordgubbar zinahitaji takriban GDD 250 ili kuzaa matunda, kwa hiyo bado kuna muda kabla ya hapo.

---

## 🚀 Changamoto

Mimea inahitaji zaidi ya joto ili ikue. Inahitaji vitu gani vingine?

Kwa vitu hivi, tafuta ikiwa kuna vitambuzi vinavyoweza kuvipima. Vipi kuhusu viamilishi vya kudhibiti viwango hivi? Ungeunganisha vipi kifaa kimoja au zaidi cha IoT ili kuboresha ukuaji wa mimea?

## Jaribio la baada ya somo

[Jaribio la baada ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/10)

## Marudio na Kujisomea

* Soma zaidi kuhusu kilimo cha kidijitali kwenye ukurasa wa [Kilimo cha Kidijitali wa Wikipedia](https://wikipedia.org/wiki/Digital_agriculture). Pia soma zaidi kuhusu kilimo cha usahihi kwenye ukurasa wa [Kilimo cha Usahihi wa Wikipedia](https://wikipedia.org/wiki/Precision_agriculture).
* Hesabu kamili ya siku za ukuaji kulingana na halijoto ni changamano zaidi kuliko ile iliyorahisishwa iliyotolewa hapa. Soma zaidi kuhusu mlinganyo huo changamano na jinsi ya kushughulikia halijoto zilizo chini ya kiwango cha msingi kwenye ukurasa wa [Siku za Ukuaji wa Wikipedia](https://wikipedia.org/wiki/Growing_degree-day).
* Huenda chakula kikawa haba siku zijazo hata kama bado tutatumia mbinu zilezile za kilimo. Jifunze zaidi kuhusu mbinu za kilimo za teknolojia ya juu katika video hii ya [Mashamba ya Teknolojia ya Juu ya Wakati Ujao kwenye YouTube](https://www.youtube.com/watch?v=KIEOuKD9KX8).

## Kazi ya Ziada

[Wasilisha data ya GDD kwa mchoro ukitumia Jupyter Notebook](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->