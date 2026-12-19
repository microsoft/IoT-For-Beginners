# Anzisha utambuzi wa ubora wa matunda kwa kutumia kihisi

![Muhtasari wa somo hili kwa michoro ya sketchnote](../../../../../translated_images/sw/lesson-18.92c32ed1d354caa5.webp)

> Sketchnote imechorwa na [Nitya Narasimhan](https://github.com/nitya). Bofya picha ili kuona toleo kubwa zaidi.

## Jaribio la kabla ya somo

[Jaribio la kabla ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/35)

## Utangulizi

Programu ya IoT si kifaa kimoja tu kinachokusanya data na kuituma kwenye wingu; mara nyingi huwa na vifaa vingi vinavyofanya kazi pamoja kukusanya data kutoka ulimwengu halisi kwa kutumia vihisi, kufanya maamuzi kutokana na data hiyo, na kuingiliana tena na ulimwengu halisi kupitia viamilishi au maonyesho ya kuona.

Katika somo hili utajifunza zaidi kuhusu kubuni usanifu wa programu changamano za IoT, kwa kujumuisha vihisi vingi na huduma nyingi za wingu za kuchanganua na kuhifadhi data, na kuonyesha majibu kupitia kiamilishi. Utajifunza jinsi ya kubuni mfano wa mfumo wa kudhibiti ubora wa matunda, ikijumuisha kutumia vihisi vya ukaribu kuanzisha programu ya IoT na jinsi usanifu wa mfano huu utakavyokuwa.

Katika somo hili tutajadili:

* [Kubuni usanifu wa programu changamano za IoT](#architect-complex-iot-applications)
* [Kubuni mfumo wa kudhibiti ubora wa matunda](#design-a-fruit-quality-control-system)
* [Kuanzisha ukaguzi wa ubora wa matunda kwa kutumia kihisi](#trigger-fruit-quality-checking-from-a-sensor)
* [Data inayotumiwa na kigunduzi cha ubora wa matunda](#data-used-for-a-fruit-quality-detector)
* [Kutumia vifaa vya wasanidi programu kuiga vifaa vingi vya IoT](#using-developer-devices-to-simulate-multiple-iot-devices)
* [Kuelekea uzalishaji](#moving-to-production)

> 🗑 Hili ndilo somo la mwisho katika mradi huu, kwa hivyo baada ya kukamilisha somo hili na kazi, usisahau kusafisha huduma zako za wingu. Utahitaji huduma hizo ili kukamilisha kazi, kwa hivyo hakikisha umeikamilisha kwanza.
>
> Rejelea [mwongozo wa kusafisha mradi wako](../../../clean-up.md) ikiwa unahitaji maelekezo ya jinsi ya kufanya hivi.

## Kubuni usanifu wa programu changamano za IoT

Programu za IoT zinaundwa na vipengele vingi. Hivi vinajumuisha vitu mbalimbali na huduma mbalimbali za intaneti.

Programu za IoT zinaweza kuelezwa kama *vitu* (vifaa) vinavyotuma data inayozalisha *maarifa*. Maarifa haya *maarifa* huzalisha *hatua* za kuboresha biashara au mchakato. Kwa mfano, injini (kitu hicho) hutuma data ya halijoto. Data hii hutumiwa kutathmini ikiwa injini inafanya kazi inavyotarajiwa (maarifa). Maarifa haya hutumiwa kupanga kwa makini ratiba ya matengenezo ya injini (hatua).

* Vitu mbalimbali hukusanya aina mbalimbali za data.
* Huduma za IoT hupata maarifa kutokana na data hiyo, na wakati mwingine huiboresha kwa kuongeza data kutoka vyanzo vingine.
* Maarifa haya huongoza hatua, ikiwemo kudhibiti viamilishi katika vifaa au kuonyesha data kwa njia ya kuona.

### Usanifu rejea wa IoT

![Usanifu rejea wa IoT](../../../../../translated_images/sw/iot-reference-architecture.2278b98b55c6d4e8.webp)

Mchoro ulio hapo juu unaonyesha usanifu rejea wa IoT.

> 🎓 Usanifu *rejea* ni mfano wa usanifu unaoweza kuutumia kama marejeo unapobuni mifumo mipya. Katika hali hii, ikiwa unaunda mfumo mpya wa IoT, unaweza kufuata usanifu rejea na kubadilisha vifaa na huduma zake kwa vyako inapofaa.

* **Vitu** ni vifaa vinavyokusanya data kutoka kwa vihisi, na huenda vikashirikiana na huduma za ukingo kutafsiri data hiyo, kama vile viainishaji picha vinavyotafsiri data ya picha. Data kutoka kwenye vifaa hutumwa kwa huduma ya IoT.
* **Maarifa** hutokana na programu zisizo na seva au uchanganuzi unaofanywa kwa data iliyohifadhiwa.
* **Hatua** zinaweza kuwa amri zinazotumwa kwa vifaa au uonyeshaji wa data unaowawezesha watu kufanya maamuzi.

![Usanifu rejea wa IoT](../../../../../translated_images/sw/iot-reference-architecture-azure.0b8d2161af924cb1.webp)

Mchoro ulio hapo juu unaonyesha baadhi ya vipengele na huduma zilizojadiliwa katika masomo haya kufikia sasa, na jinsi zinavyounganishwa katika usanifu rejea wa IoT.

* **Vitu** - umeandika msimbo wa kifaa ili kukusanya data kutoka kwa vihisi na kuchanganua picha kwa kutumia Custom Vision inayoendeshwa kwenye wingu na kwenye kifaa cha ukingo. Data hii ilitumwa kwa IoT Hub.
* **Maarifa** - umetumia Azure Functions kujibu ujumbe uliotumwa kwa IoT Hub, na kuhifadhi data kwa ajili ya uchanganuzi wa baadaye katika Azure Storage.
* **Hatua** - umedhibiti viamilishi kulingana na maamuzi yaliyofanywa kwenye wingu na amri zilizotumwa kwa vifaa, na umeonyesha data kwa kutumia Azure Maps.


✅ Fikiria kuhusu vifaa vingine vya IoT ulivyotumia, kama vile vifaa mahiri vya nyumbani. Ni vitu, maarifa na hatua gani vinavyohusika katika kifaa hicho na programu yake?

Muundo huu unaweza kupanuliwa kwa ukubwa wowote unaohitaji, kwa kuongeza vifaa na huduma zaidi.

### Data na usalama

Unapobainisha usanifu wa mfumo wako, unahitaji kuzingatia data na usalama kila wakati.

* Kifaa chako hutuma na kupokea data gani?
* Data hiyo inapaswa kulindwa na kuhifadhiwa salama vipi?
* Ufikiaji wa kifaa na huduma ya wingu unapaswa kudhibitiwa vipi?

✅ Fikiria kuhusu usalama wa data ya vifaa vyovyote vya IoT ulivyonavyo. Ni kiasi gani cha data hiyo ni cha kibinafsi na kinapaswa kuwa siri, iwe kinapotumwa au kinapohifadhiwa? Ni data gani ambayo haipaswi kuhifadhiwa?

## Kubuni mfumo wa kudhibiti ubora wa matunda

Sasa tuchukue wazo hili la vitu, maarifa na hatua, tulitumie kwa kigunduzi chetu cha ubora wa matunda na tubuni programu kubwa ya kuanzia mwanzo hadi mwisho.

Fikiria kuwa umepewa jukumu la kujenga kigunduzi cha ubora wa matunda kitakachotumiwa katika kiwanda cha kusindika mazao. Matunda husafirishwa kwenye mfumo wa mkanda wa kusafirisha, ambapo kwa sasa wafanyakazi hutumia muda kuyakagua kwa mkono na kuondoa matunda yoyote ambayo hayajaiva yanapowasili. Ili kupunguza gharama, mmiliki wa kiwanda anataka mfumo wa kiotomatiki.

✅ Mojawapo ya mielekeo inayoambatana na kuongezeka kwa matumizi ya IoT (na teknolojia kwa ujumla) ni kwamba kazi za mikono zinachukuliwa na mashine. Fanya utafiti: Inakadiriwa kuwa IoT itasababisha upotevu wa ajira ngapi? Ni ajira ngapi mpya zitaundwa kwa kujenga vifaa vya IoT?

Unahitaji kujenga mfumo unaotambua matunda yanapowasili kwenye mkanda wa kusafirisha, kisha kuyapiga picha na kuyakagua kwa kutumia modeli ya AI inayoendeshwa kwenye ukingo. Matokeo hutumwa kwenye wingu ili yahifadhiwe, na ikiwa tunda halijaiva, arifa hutolewa ili liweze kuondolewa.

|   |   |
| - | - |
| **Vitu** | Kigunduzi cha matunda yanayowasili kwenye mkanda wa kusafirisha<br>Kamera ya kupiga picha za matunda na kuyaainisha<br>Kifaa cha ukingo kinachoendesha kiainishaji<br>Kifaa cha kutoa arifa kuhusu matunda ambayo hayajaiva |
| **Maarifa** | Kuamua kukagua kiwango cha kuiva kwa tunda<br>Kuhifadhi matokeo ya uainishaji wa kiwango cha kuiva<br>Kuamua kama kuna haja ya kutoa arifa kuhusu matunda ambayo hayajaiva |
| **Hatua** | Kutuma amri kwa kifaa ili kipige picha ya tunda na kulikagua kwa kutumia kiainishaji picha<br>Kutuma amri kwa kifaa ili kitoe arifa kwamba tunda halijaiva |

### Kutengeneza mfano wa programu yako

![Usanifu rejea wa IoT wa kukagua ubora wa matunda](../../../../../translated_images/sw/iot-reference-architecture-fruit-quality.cc705f121c3b6fa7.webp)

Mchoro ulio hapo juu unaonyesha usanifu rejea wa mfano huu wa programu.

* Kifaa cha IoT chenye kihisi cha ukaribu hutambua kuwasili kwa tunda. Kifaa hiki hutuma ujumbe kwenye wingu kuarifu kwamba tunda limetambuliwa.
* Programu isiyo na seva kwenye wingu hutuma amri kwa kifaa kingine ili kipige picha na kuainisha picha hiyo.
* Kifaa cha IoT chenye kamera hupiga picha na kuituma kwa kiainishaji picha kinachoendeshwa kwenye ukingo. Kisha matokeo hutumwa kwenye wingu.
* Programu isiyo na seva kwenye wingu huhifadhi maelezo haya ili yachanganuliwe baadaye na kubaini asilimia ya matunda ambayo hayajaiva. Ikiwa tunda halijaiva, hutuma amri kwa kifaa kingine cha IoT ili kitoe arifa kwa wafanyakazi wa kiwanda kupitia LED.

> 💁 Programu hii yote ya IoT inaweza kutekelezwa kwenye kifaa kimoja, huku mantiki yote ya kuanzisha uainishaji wa picha na kudhibiti LED ikiwa ndani yake. Inaweza kutumia IoT Hub kufuatilia tu idadi ya matunda ambayo hayajaiva yaliyotambuliwa na kusanidi kifaa. Katika somo hili, programu imepanuliwa ili kuonyesha dhana za programu kubwa za IoT.

Kwa mfano huu, utatekeleza yote haya kwenye kifaa kimoja. Ikiwa unatumia kidhibiti kidogo, utatumia kifaa tofauti cha ukingo kuendesha kiainishaji picha. Tayari umejifunza mambo mengi utakayohitaji ili uweze kujenga mfumo huu.

## Kuanzisha ukaguzi wa ubora wa matunda kwa kutumia kihisi

Kifaa cha IoT kinahitaji aina fulani ya kichochezi kinachoonyesha wakati matunda yako tayari kuainishwa. Njia mojawapo ya kuchochea hili ni kupima wakati tunda liko mahali panapofaa kwenye mkanda wa kusafirisha, kwa kupima umbali wake kutoka kwenye kihisi.

![Vihisi vya ukaribu hutuma miale ya leza kuelekea vitu kama ndizi na kupima muda unaochukua hadi mwale urudishwe](../../../../../translated_images/sw/proximity-sensor.f5cd752c77fb62fe.webp)

Vihisi vya ukaribu vinaweza kutumika kupima umbali kutoka kwenye kihisi hadi kwenye kitu. Kwa kawaida hutuma mwale wa mionzi ya sumakuumeme kama vile mwale wa leza au mwanga wa infraredi, kisha hutambua mionzi inayoakisiwa kutoka kwenye kitu. Muda kati ya kutumwa kwa mwale wa leza na kurudi kwa ishara unaweza kutumiwa kukokotoa umbali kutoka kwenye kihisi.

> 💁 Huenda umetumia vihisi vya ukaribu bila hata kujua. Simu nyingi mahiri huzima skrini unapoiweka karibu na sikio ili kukuzuia kukatisha simu kimakosa kwa sikio lako. Hili hufanywa kwa kutumia kihisi cha ukaribu, kinachotambua kitu kilicho karibu na skrini wakati wa simu na kuzima uwezo wa kugusa hadi simu iwe umbali fulani.

### Kazi - anzisha utambuzi wa ubora wa matunda kwa kutumia kihisi cha umbali

Fuata mwongozo husika ili kutumia kihisi cha ukaribu kutambua kitu kwa kutumia kifaa chako cha IoT:

* [Arduino - Wio Terminal](wio-terminal-proximity.md)
* [Kompyuta ya bodi moja - Raspberry Pi](pi-proximity.md)
* [Kompyuta ya bodi moja - kifaa pepe](virtual-device-proximity.md)

## Data inayotumiwa na kigunduzi cha ubora wa matunda

Kigunduzi cha mfano cha matunda kina vipengele vingi vinavyowasiliana.

![Vipengele vinavyowasiliana](../../../../../translated_images/sw/fruit-quality-detector-message-flow.adf2a65da8fd8741.webp)

* Kihisi cha ukaribu kinachopima umbali hadi kwenye tunda na kutuma kipimo hicho kwa IoT Hub
* Amri ya kudhibiti kamera inayotoka IoT Hub kwenda kwenye kifaa cha kamera
* Matokeo ya uainishaji wa picha yanayotumwa kwa IoT Hub
* Amri ya kudhibiti LED ili kutoa arifa tunda lisipoiva, inayotumwa kutoka IoT Hub kwenda kwenye kifaa chenye LED

Ni vyema kufafanua muundo wa ujumbe huu mapema, kabla ya kujenga programu.

> 💁 Takriban kila msanidi programu mwenye uzoefu ametumia saa, siku au hata wiki katika kipindi fulani cha kazi yake kufuatilia hitilafu zinazosababishwa na tofauti kati ya data inayotumwa na data inayotarajiwa.

Kwa mfano - ikiwa unatuma maelezo ya halijoto, ungefafanuaje JSON? Unaweza kuwa na sehemu inayoitwa `temperature`, au utumie kifupisho cha kawaida `temp`.

```json
{
    "temperature": 20.7
}
```

ikilinganishwa na:

```json
{
    "temp": 20.7
}
```

Pia unapaswa kuzingatia vipimo - je, halijoto imeonyeshwa kwa °C au °F? Ikiwa unapima halijoto kwa kutumia kifaa cha matumizi ya kawaida na mtumiaji akabadilisha vipimo vinavyoonyeshwa, unahitaji kuhakikisha kuwa vipimo vinavyotumwa kwenye wingu vinabaki vilevile.

✅ Fanya utafiti: Matatizo ya vipimo yalisababishaje $125 million Mars Climate Orbiter kuanguka?

Fikiria kuhusu data inayotumwa kwa ajili ya kigunduzi cha ubora wa matunda. Utafafanuaje kila ujumbe? Utachanganua data wapi na kufanya maamuzi kuhusu data ya kutuma?

Kwa mfano - kuanzisha uainishaji wa picha kwa kutumia kihisi cha ukaribu. Kifaa cha IoT hupima umbali, lakini uamuzi hufanywa wapi? Je, kifaa huamua kwamba tunda liko karibu vya kutosha na kutuma ujumbe kuiambia IoT Hub ianzishe uainishaji? Au hutuma vipimo vya ukaribu na kuiacha IoT Hub iamue?

Jibu la maswali kama haya ni - inategemea. Kila matumizi ni tofauti, ndiyo maana ukiwa msanidi programu wa IoT unahitaji kuelewa mfumo unaoujenga, jinsi unavyotumiwa na data inayotambuliwa.

* Ikiwa uamuzi unafanywa na IoT Hub, unahitaji kutuma vipimo vingi vya umbali.
* Ukituma ujumbe mwingi sana, gharama ya IoT Hub na kiasi cha kipimo data kinachohitajika na vifaa vyako vya IoT vitaongezeka (hasa katika kiwanda chenye vifaa milioni). Pia inaweza kupunguza kasi ya kifaa chako.
* Ukifanya uamuzi kwenye kifaa, utahitaji kutoa njia ya kusanidi kifaa ili kurekebisha mashine kwa usahihi.

## Kutumia vifaa vya wasanidi programu kuiga vifaa vingi vya IoT

Ili kujenga mfano wako, utahitaji kifaa chako cha ukuzaji cha IoT kifanye kazi kama vifaa vingi, kikituma data ya telemetry na kujibu amri.

### Kuiga vifaa vingi vya IoT kwenye Raspberry Pi au maunzi pepe ya IoT

Unapotumia kompyuta ya bodi moja kama Raspberry Pi, unaweza kuendesha programu nyingi kwa wakati mmoja. Hii inamaanisha unaweza kuiga vifaa vingi vya IoT kwa kuunda programu nyingi, moja kwa kila 'kifaa cha IoT'. Kwa mfano, unaweza kutekeleza kila kifaa kama faili tofauti ya Python na kuziendesha katika vipindi tofauti vya terminal.

> 💁 Kumbuka kwamba baadhi ya maunzi hayatafanya kazi yakitumiwa na programu nyingi zinazoendeshwa kwa wakati mmoja.

### Kuiga vifaa vingi kwenye kidhibiti kidogo

Ni changamano zaidi kuiga vifaa vingi kwa kutumia vidhibiti vidogo. Tofauti na kompyuta za bodi moja, huwezi kuendesha programu nyingi kwa wakati mmoja; unapaswa kujumuisha mantiki yote ya vifaa tofauti vya IoT katika programu moja.

Baadhi ya mapendekezo ya kurahisisha mchakato huu ni:

* Unda klasi moja au zaidi kwa kila kifaa cha IoT — kwa mfano, klasi zinazoitwa `DistanceSensor`, `ClassifierCamera`, `LEDController`. Kila moja inaweza kuwa na `setup` na `loop` mbinu zinazoitwa na `setup` kuu na `loop` vitendaji.
* Shughulikia amri mahali pamoja, kisha zielekeze kwenye klasi husika ya kifaa inapohitajika.
* Katika `loop` kitendaji, utahitaji kuzingatia muda wa kila kifaa tofauti. Kwa mfano, ikiwa una klasi moja ya kifaa inayohitaji kuchakata kila sekunde 10, na nyingine inayohitaji kuchakata kila sekunde 1, basi katika `loop` kitendaji tumia muda wa kusubiri wa sekunde 1. Kila `loop` mwito huanzisha msimbo husika kwa kifaa kinachohitaji kuchakata kila sekunde, na utumie kihesabu kuhesabu kila mzunguko, kisha uchakate kifaa kingine kihesabu kinapofikia 10 (na baada ya hapo uweke upya kihesabu).

## Kuhamia kwenye uzalishaji

Mfano huo utakuwa msingi wa mfumo wa mwisho wa uzalishaji. Baadhi ya tofauti utakazokutana nazo unapohamia kwenye uzalishaji ni:

* Vipengele imara — kutumia maunzi yaliyoundwa kustahimili kelele, joto, mtetemo na mikazo ya kiwanda.
* Kutumia mawasiliano ya ndani — baadhi ya vipengele vitawasiliana moja kwa moja, hivyo kuepuka kupitia wingu na kutuma data kwenye wingu kwa ajili ya kuhifadhi pekee. Jinsi jambo hili linavyofanyika hutegemea usanidi wa kiwanda; mawasiliano yanaweza kuwa ya moja kwa moja, au sehemu ya huduma ya IoT ikaendeshwa kwenye ukingo wa mtandao kwa kutumia kifaa cha lango.
* Chaguo za usanidi — kila kiwanda na matumizi yake ni tofauti, kwa hiyo maunzi yanahitaji kusanidiwa. Kwa mfano, kihisi cha ukaribu kinaweza kuhitaji kutambua matunda tofauti katika umbali tofauti. Badala ya kuweka umbali wa kuanzisha uainishaji moja kwa moja kwenye msimbo, ungependa uweze kusanidiwa kupitia wingu, kwa mfano kwa kutumia pacha ya kifaa
* Uondoaji wa matunda kiotomatiki — badala ya LED kutoa arifa kwamba tunda halijaiva, vifaa vya kiotomatiki vitaliondoa.

✅ Fanya utafiti: Vifaa vya uzalishaji vinatofautianaje na vifaa vya wasanidi programu kwa njia nyingine?

---

## 🚀 Changamoto

Katika somo hili umejifunza baadhi ya dhana unazohitaji kujua kuhusu jinsi ya kubuni usanifu wa mfumo wa IoT. Fikiria miradi iliyotangulia. Je, inalinganaje na usanifu wa marejeo ulioonyeshwa hapo juu?

Chagua mojawapo ya miradi iliyofanywa kufikia sasa, kisha fikiria muundo wa suluhisho changamano zaidi linalounganisha uwezo mbalimbali zaidi ya yale yaliyojumuishwa kwenye miradi. Chora usanifu huo na ufikirie vifaa na huduma zote utakazohitaji.

Kwa mfano — kifaa cha kufuatilia magari kinachounganisha GPS na vihisi ili kufuatilia mambo kama vile halijoto ndani ya lori la friji, muda ambao injini huwasha na kuzima, na utambulisho wa dereva. Ni vifaa gani vinavyohusika, ni huduma gani zinazohusika, ni data gani inayotumwa, na ni mambo gani ya usalama na faragha yanayopaswa kuzingatiwa?

## Jaribio la baada ya mhadhara

[Jaribio la baada ya mhadhara](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/36)

## Mapitio na Kujisomea

* Soma zaidi kuhusu usanifu wa IoT katika [hati za usanifu wa marejeo wa Azure IoT kwenye Microsoft Docs](https://docs.microsoft.com/azure/architecture/reference-architectures/iot?WT.mc_id=academic-17441-jabenn)
* Soma zaidi kuhusu mapacha wa vifaa katika [hati za kuelewa na kutumia mapacha wa vifaa katika IoT Hub kwenye Microsoft Docs](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-device-twins?WT.mc_id=academic-17441-jabenn)
* Soma kuhusu OPC-UA, itifaki ya mawasiliano ya mashine kwa mashine inayotumiwa katika otomatiki za viwandani, kwenye [ukurasa wa OPC-UA kwenye Wikipedia](https://wikipedia.org/wiki/OPC_Unified_Architecture)

## Kazi ya kufanya

[Tengeneza kigunduzi cha ubora wa matunda](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->