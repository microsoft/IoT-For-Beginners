# Umwagiliaji wa mimea kiotomatiki

![Muhtasari wa somo hili kwa michoro](../../../../../translated_images/sw/lesson-7.30b5f577d3cb8e03.webp)

> Mchoro wa maelezo umechorwa na [Nitya Narasimhan](https://github.com/nitya). Bofya picha ili kuona toleo kubwa zaidi.

Somo hili lilifundishwa kama sehemu ya [Mfululizo wa Mradi wa 2 wa IoT kwa Wanaoanza - Kilimo Dijitali](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) kutoka [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Umwagiliaji wa mimea kiotomatiki unaotumia IoT](https://img.youtube.com/vi/g9FfZwv9R58/0.jpg)](https://youtu.be/g9FfZwv9R58)

## Jaribio la kabla ya somo

[Jaribio la kabla ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/13)

## Utangulizi

Katika somo lililopita, ulijifunza jinsi ya kufuatilia unyevu wa udongo. Katika somo hili utajifunza jinsi ya kujenga vipengele vya msingi vya mfumo wa umwagiliaji wa kiotomatiki unaoitikia unyevu wa udongo. Pia utajifunza kuhusu muda—jinsi vitambuzi vinavyoweza kuchukua muda kujibu mabadiliko, na jinsi viamilishi vinavyoweza kuchukua muda kubadilisha sifa zinazopimwa na vitambuzi.

Katika somo hili tutashughulikia:

* [Kudhibiti vifaa vinavyotumia nguvu nyingi kutoka kwenye kifaa cha IoT chenye nguvu ndogo](#control-high-power-devices-from-a-low-power-iot-device)
* [Kudhibiti relay](#control-a-relay)
* [Kudhibiti mmea wako kupitia MQTT](#control-a-relay)
* [Muda wa kitambuzi na kiamilishi](#sensor-and-actuator-timing)
* [Kuongeza muda kwenye seva yako ya kudhibiti mimea](#add-timing-to-your-plant-control-server)

## Kudhibiti vifaa vinavyotumia nguvu nyingi kutoka kwenye kifaa cha IoT chenye nguvu ndogo

Vifaa vya IoT hutumia volteji ya chini. Ingawa inatosha kwa vitambuzi na viamilishi vinavyotumia nguvu kidogo kama vile LED, haitoshi kudhibiti vifaa vikubwa zaidi, kama pampu ya maji inayotumika kwa umwagiliaji. Hata pampu ndogo unazoweza kutumia kwa mimea ya ndani hutumia mkondo mwingi mno kwa kifaa cha ukuzaji cha IoT na zinaweza kuunguza ubao.

> 🎓 Mkondo, unaopimwa kwa Ampea (A), ni kiasi cha umeme kinachopita kwenye saketi. Volteji hutoa msukumo, na mkondo ni kiasi kinachosukumwa. Unaweza kusoma zaidi kuhusu mkondo kwenye ukurasa wa [mkondo wa umeme kwenye Wikipedia](https://wikipedia.org/wiki/Electric_current).

Suluhisho ni kuunganisha pampu kwenye chanzo cha nje cha nishati, kisha kutumia kiamilishi kuwasha pampu, sawa na jinsi unavyowasha taa. Inahitaji kiasi kidogo sana cha nishati (kwa namna ya nguvu mwilini mwako) ili kidole chako kiwasheshe swichi, na hivyo kuunganisha taa na umeme wa gridi unaofanya kazi kwa 110v/240v.

![Swichi ya taa huwasha umeme unaoiwasha taa](../../../../../translated_images/sw/light-switch.760317ad6ab8bd6d.webp)

> 🎓 [Umeme wa gridi](https://wikipedia.org/wiki/Mains_electricity) humaanisha umeme unaosambazwa majumbani na kwenye biashara kupitia miundombinu ya kitaifa katika maeneo mengi ya dunia.

✅ Vifaa vya IoT kwa kawaida vinaweza kutoa 3.3V au 5V, kwa mkondo usiozidi ampea 1 (1A) ya mkondo. Linganisha hili na umeme wa gridi ambao mara nyingi huwa 230V (120V Amerika Kaskazini na 100V Japani), na unaweza kutoa nishati kwa vifaa vinavyotumia 30A.

Kuna aina mbalimbali za viamilishi vinavyoweza kufanya hivyo, zikiwemo vifaa vya kimitambo unavyoweza kuambatisha kwenye swichi zilizopo ili kuiga kidole kinachowasha swichi. Kinachotumika zaidi ni relay.

### Relay

Relay ni swichi ya kielektromechaniki inayobadilisha ishara ya umeme kuwa mwendo wa kimitambo unaowasha swichi. Kiini cha relay ni sumaku-umeme.

> 🎓 [Sumaku-umeme](https://wikipedia.org/wiki/Electromagnet) ni sumaku zinazoundwa kwa kupitisha umeme kwenye koili ya waya. Umeme unapowashwa, koili inakuwa na usumaku. Umeme unapozimwa, koili inapoteza usumaku wake.

![Inapowashwa, sumaku-umeme hutengeneza uga wa sumaku na kuwasha swichi ya saketi ya matokeo](../../../../../translated_images/sw/relay-on.4db16a0fd6b66926.webp)

Kwenye relay, saketi ya udhibiti huipa sumaku-umeme nishati. Sumaku-umeme inapowashwa, huvuta kiwiko kinachosogeza swichi, kufunga jozi ya miguso na kukamilisha saketi ya matokeo.

![Inapozimwa, sumaku-umeme haitengenezi uga wa sumaku, na kuzima swichi ya saketi ya matokeo](../../../../../translated_images/sw/relay-off.c34a178a2960fecd.webp)

Saketi ya udhibiti inapozimwa, sumaku-umeme huzimwa, na hivyo kuachilia kiwiko na kufungua miguso, jambo linalozima saketi ya matokeo. Relay ni viamilishi vya dijitali—ishara ya juu huiwasha relay, na ishara ya chini huizima.

Saketi ya matokeo inaweza kutumika kuipa nishati vifaa vya ziada, kama vile mfumo wa umwagiliaji. Kifaa cha IoT kinaweza kuwasha relay, na kukamilisha saketi ya matokeo inayoupa mfumo wa umwagiliaji nishati, kisha mimea inamwagiliwa. Kifaa cha IoT kinaweza kisha kuzima relay, na kukata nishati kwenye mfumo wa umwagiliaji, hivyo kusimamisha maji.

![Relay inapowasha pampu inayotuma maji kwa mmea](../../../../../images/strawberry-pump.gif)

Katika video hapo juu, relay inawashwa. LED kwenye relay huwaka kuonyesha kuwa imewashwa (baadhi ya bodi za relay zina LED zinazoonyesha kama relay imewashwa au imezimwa), na nishati hutumwa kwenye pampu, na kuifanya iwake na kusukuma maji kwenye mmea.

> 💁 Relay zinaweza pia kutumika kubadilisha kati ya saketi mbili za matokeo badala ya kuwasha na kuzima saketi moja. Kiwiko kinaposogea, husogeza swichi kutoka kukamilisha saketi moja ya matokeo hadi kukamilisha saketi nyingine, kwa kawaida zikitumia muunganisho mmoja wa pamoja wa nishati au wa ardhini.

✅ Fanya utafiti: Kuna aina nyingi za relay, zenye tofauti kama vile kama saketi ya udhibiti huwasha au kuzima relay umeme unapotolewa, au kama kuna saketi nyingi za matokeo. Chunguza aina hizi tofauti.

Kiwiko kinaposogea, kwa kawaida unaweza kusikia kikigusana na sumaku-umeme kwa sauti ya kubofya iliyo wazi.

> 💁 Relay inaweza kuunganishwa kwa nyaya kwa namna ambayo kuunda muunganisho hukata umeme kwenye relay na kuizima, kisha umeme hutumwa tena kwenye relay na kuiwasha, na kadhalika. Hii husababisha relay kubofya kwa kasi sana na kutoa sauti ya mtetemo. Hivi ndivyo baadhi ya ving'ora vya kwanza vilivyotumiwa kwenye kengele za milango za umeme vilivyofanya kazi.

### Nishati ya relay

Sumaku-umeme haihitaji nishati nyingi ili kuwashwa na kuvuta kiwiko; inaweza kudhibitiwa kwa kutumia matokeo ya 3.3V au 5V kutoka kwenye kifaa cha ukuzaji cha IoT. Saketi ya matokeo inaweza kubeba nishati nyingi zaidi, kutegemea relay, ikijumuisha volteji ya gridi au hata viwango vya juu zaidi vya nishati kwa matumizi ya viwandani. Kwa njia hii, kifaa cha ukuzaji cha IoT kinaweza kudhibiti mfumo wa umwagiliaji, kuanzia pampu ndogo ya mmea mmoja hadi mfumo mkubwa wa viwandani wa shamba zima la kibiashara.

![Relay ya Grove yenye lebo za saketi ya udhibiti, saketi ya matokeo na relay](../../../../../translated_images/sw/grove-relay-labelled.293e068f5c3c2a19.webp)

Picha hapo juu inaonyesha relay ya Grove. Saketi ya udhibiti huunganishwa na kifaa cha IoT na kuwasha au kuzima relay kwa kutumia 3.3V au 5V. Saketi ya matokeo ina vituo viwili; mojawapo inaweza kuwa ya nishati au ya ardhini. Saketi ya matokeo inaweza kushughulikia hadi 250V kwa 10A, kiasi kinachotosha kwa aina mbalimbali za vifaa vinavyotumia umeme wa gridi. Unaweza kupata relay zinazoweza kushughulikia viwango vya juu zaidi vya nishati.

![Pampu iliyounganishwa kupitia relay](../../../../../translated_images/sw/pump-wired-to-relay.66c5cfc0d8918990.webp)

Katika picha hapo juu, nishati inapelekwa kwenye pampu kupitia relay. Kuna waya mwekundu unaounganisha kituo cha +5V cha chanzo cha nishati cha USB na kituo kimoja cha saketi ya matokeo ya relay, na waya mwingine mwekundu unaounganisha kituo kingine cha saketi ya matokeo na pampu. Waya mweusi huunganisha pampu na ardhi ya chanzo cha nishati cha USB. Relay inapowashwa, hukamilisha saketi, na kutuma 5V kwenye pampu, hivyo kuwasha pampu.

## Kudhibiti relay

Unaweza kudhibiti relay kutoka kwenye kifaa chako cha ukuzaji cha IoT.

### Kazi - kudhibiti relay

Fuata mwongozo husika ili kudhibiti relay kwa kutumia kifaa chako cha IoT:

* [Arduino - Wio Terminal](wio-terminal-relay.md)
* [Kompyuta ya ubao mmoja - Raspberry Pi](pi-relay.md)
* [Kompyuta ya ubao mmoja - kifaa pepe](virtual-device-relay.md)

## Kudhibiti mmea wako kupitia MQTT

Hadi sasa relay yako inadhibitiwa moja kwa moja na kifaa cha IoT kulingana na usomaji mmoja wa unyevu wa udongo. Katika mfumo wa kibiashara wa umwagiliaji, mantiki ya udhibiti itawekwa sehemu moja, ili iweze kufanya maamuzi kuhusu umwagiliaji kwa kutumia data kutoka kwa vitambuzi vingi, na kuruhusu usanidi wowote ubadilishwe sehemu moja. Ili kuiga hali hii, unaweza kudhibiti relay kupitia MQTT.

### Kazi - kudhibiti relay kupitia MQTT

1. Ongeza maktaba husika za MQTT/vifurushi vya pip na msimbo kwenye `soil-moisture-sensor` mradi wako ili kuunganisha kwenye MQTT. Ipe kitambulisho cha mteja jina `soilmoisturesensor_client` lililotanguliwa na kitambulisho chako.

    > ⚠️ Unaweza kurejelea [maelekezo ya kuunganisha kwenye MQTT katika mradi wa 1, somo la 4 ikiwa inahitajika](../../../1-getting-started/lessons/4-connect-internet/README.md#connect-your-iot-device-to-mqtt).

1. Ongeza msimbo husika wa kifaa ili kutuma data za telemetry zenye mipangilio ya unyevu wa udongo. Kwa ujumbe wa telemetry, ipe sifa jina `soil_moisture`.

    > ⚠️ Unaweza kurejelea [maelekezo ya kutuma data za telemetry kwenye MQTT katika mradi wa 1, somo la 4 ikiwa inahitajika](../../../1-getting-started/lessons/4-connect-internet/README.md#send-telemetry-from-your-iot-device).

1. Unda msimbo wa seva ya ndani wa kujiandikisha kupokea data za telemetry na kutuma amri ya kudhibiti relay, ndani ya folda inayoitwa `soil-moisture-sensor-server`. Ipe sifa kwenye ujumbe wa amri jina `relay_on`, na uweke kitambulisho cha mteja kuwa `soilmoisturesensor_server` kilichotanguliwa na kitambulisho chako. Tumia muundo uleule wa msimbo wa seva ulioandika kwa mradi wa 1, somo la 4, kwani utaongeza kwenye msimbo huu baadaye katika somo hili.

    > ⚠️ Unaweza kurejelea [maelekezo ya kutuma data za telemetry kwenye MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#write-the-server-code) na [kutuma amri kupitia MQTT](../../../1-getting-started/lessons/4-connect-internet/README.md#send-commands-to-the-mqtt-broker) katika mradi wa 1, somo la 4 ikiwa inahitajika.

1. Ongeza msimbo husika wa kifaa ili kudhibiti relay kutoka kwenye amri zilizopokewa, kwa kutumia sifa ya `relay_on` kutoka kwenye ujumbe. Tuma true kwa `relay_on` ikiwa `soil_moisture` ni kubwa kuliko 450; vinginevyo tuma false, kama mantiki ileile uliyoongeza kwa kifaa cha IoT awali.

    > ⚠️ Unaweza kurejelea [maelekezo ya kujibu amri kutoka MQTT katika mradi wa 1, somo la 4 ikiwa inahitajika](../../../1-getting-started/lessons/4-connect-internet/README.md#handle-commands-on-the-iot-device).

> 💁 Unaweza kupata msimbo huu kwenye folda ya [code-mqtt](../../../../../2-farm/lessons/3-automated-plant-watering/code-mqtt) .

Hakikisha msimbo unafanya kazi kwenye kifaa chako na seva ya ndani, kisha ujaribu kwa kubadilisha viwango vya unyevu wa udongo, ama kwa kubadilisha thamani zinazotumwa na kitambuzi pepe, au kwa kubadilisha viwango vya unyevu wa udongo kwa kuongeza maji au kutoa kitambuzi kwenye udongo.

## Muda wa kitambuzi na kiamilishi

Katika somo la 3, ulitengeneza taa ya usiku—LED inayowaka mara tu kiwango cha chini cha mwanga kinapogunduliwa na kitambuzi cha mwanga. Kitambuzi cha mwanga kiligundua mabadiliko ya viwango vya mwanga papo hapo, na kifaa kiliweza kujibu haraka, kikizuiwa tu na urefu wa ucheleweshaji kwenye `loop` kitendaji au `while True:` kitanzi. Kama msanidi wa IoT, huwezi kutegemea kila wakati mzunguko huo wa maoni wa haraka.

### Muda wa unyevu wa udongo

Ikiwa ulifanya somo lililopita kuhusu unyevu wa udongo kwa kutumia kitambuzi halisi, huenda uligundua kuwa ilichukua sekunde chache kwa usomaji wa unyevu wa udongo kushuka baada ya kumwagilia mmea wako. Hii haisababishwi na kitambuzi kuwa polepole, bali ni kwa sababu maji huchukua muda kupenya kwenye udongo.

> 💁 Ikiwa ulimwagilia karibu mno na kitambuzi, huenda uliona usomaji ukishuka haraka kisha kupanda tena—hii husababishwa na maji yaliyo karibu na kitambuzi kusambaa kwenye udongo uliobaki, na kupunguza unyevu wa udongo unaozunguka kitambuzi.

![Kipimo cha unyevu wa udongo cha 658 hakibadiliki wakati wa kumwagilia; hushuka tu hadi 320 baada ya kumwagilia maji yanapopenya kwenye udongo](../../../../../translated_images/sw/soil-moisture-travel.a0e31af222cf1438.webp)

Katika mchoro hapo juu, usomaji wa unyevu wa udongo unaonyesha 658. Mmea unamwagiliwa, lakini usomaji huu haubadiliki mara moja, kwani maji bado hayajafika kwenye kitambuzi. Umwagiliaji unaweza hata kumalizika kabla maji hayajafika kwenye kitambuzi na thamani kushuka ili kuonyesha kiwango kipya cha unyevu.

Ikiwa ungeandika msimbo wa kudhibiti mfumo wa umwagiliaji kupitia relay kulingana na viwango vya unyevu wa udongo, ungehitaji kuzingatia ucheleweshaji huu na kuweka mpangilio bora wa muda kwenye kifaa chako cha IoT.

✅ Chukua muda kufikiria jinsi unavyoweza kufanya hivi.

### Kudhibiti muda wa kitambuzi na kiamilishi

Fikiria umepewa jukumu la kujenga mfumo wa umwagiliaji wa shamba. Kulingana na aina ya udongo, imebainika kuwa kiwango bora cha unyevu wa udongo kwa mimea inayokuzwa kinalingana na usomaji wa volteji ya analojia wa 400-450.

Unaweza kupanga kifaa kwa njia ileile ya taa ya usiku—kila wakati kitambuzi kinaposoma zaidi ya 450, washa relay ili kuwasha pampu. Tatizo ni kwamba maji huchukua muda kutoka kwenye pampu, kupita kwenye udongo na kufika kwenye kitambuzi. Kitambuzi kitasimamisha maji kinapogundua kiwango cha 450, lakini kiwango cha maji kitaendelea kushuka huku maji yaliyosukumwa yakiendelea kupenya kwenye udongo. Matokeo yake ni upotevu wa maji na hatari ya kuharibu mizizi.

✅ Kumbuka—maji mengi yanaweza kuwa mabaya kwa mimea kama maji machache, na husababisha upotevu wa rasilimali muhimu.

Suluhisho bora ni kuelewa kwamba kuna ucheleweshaji kati ya kuwashwa kwa kiendeshi na mabadiliko ya sifa inayosomwa na kihisi. Hii inamaanisha kwamba kihisi hakipaswi tu kusubiri kwa muda kabla ya kupima thamani tena, bali kiendeshi pia kinahitaji kuzimwa kwa muda kabla ya kipimo kinachofuata cha kihisi.

Relay inapaswa kuwashwa kwa muda gani kila mara? Ni bora kuchukua tahadhari na kuiwasha relay kwa muda mfupi tu, kisha kusubiri maji yapenye kwenye udongo, halafu kukagua tena kiwango cha unyevu. Baada ya yote, unaweza kuiwasha tena ili kuongeza maji zaidi, lakini huwezi kuondoa maji kwenye udongo.

> 💁 Udhibiti wa muda wa aina hii hutegemea sana kifaa cha IoT unachounda, sifa unayopima, na vihisi na viendeshi vinavyotumika.

![Mmea wa stroberi uliounganishwa na maji kupitia pampu, huku pampu ikiwa imeunganishwa na relay. Relay na kihisi cha unyevu wa udongo kilicho kwenye mmea vyote vimeunganishwa kwenye Raspberry Pi](../../../../../translated_images/sw/strawberry-with-pump.b410fc72ac6aabad.webp)

Kwa mfano, nina mmea wa stroberi wenye kihisi cha unyevu wa udongo na pampu inayodhibitiwa na relay. Nimeona kwamba ninapoongeza maji, huchukua takriban sekunde 20 kwa usomaji wa unyevu wa udongo kutulia. Hii inamaanisha ninahitaji kuzima relay na kusubiri sekunde 20 kabla ya kukagua kiwango cha unyevu. Afadhali maji yawe machache kuliko mengi sana — ninaweza kuiwasha pampu tena, lakini siwezi kuondoa maji kwenye mmea.

![Hatua ya 1, pima. Hatua ya 2, ongeza maji. Hatua ya 3, subiri maji yapenye kwenye udongo. Hatua ya 4, pima tena](../../../../../translated_images/sw/soil-moisture-delay.865f3fae206db01d.webp)

Hii inamaanisha kwamba utaratibu bora ungekuwa mzunguko wa kumwagilia maji unaofanana na huu:

* Washa pampu kwa sekunde 5
* Subiri sekunde 20
* Kagua unyevu wa udongo
* Ikiwa kiwango bado kiko juu kuliko ninavyohitaji, rudia hatua zilizo hapo juu

Sekunde 5 zinaweza kuwa muda mrefu mno kwa pampu, hasa ikiwa kiwango cha unyevu kiko juu kidogo tu ya kiwango kinachohitajika. Njia bora ya kujua muda wa kutumia ni kujaribu, kisha kurekebisha unapokuwa na data ya kihisi, kwa kutumia mzunguko endelevu wa maoni. Hii inaweza pia kuwezesha udhibiti wa muda ulio sahihi zaidi, kama kuwasha pampu kwa sekunde 1 kwa kila kipimo 100 kilicho juu ya kiwango cha unyevu wa udongo kinachohitajika, badala ya muda usiobadilika wa sekunde 5.

✅ Fanya utafiti: Je, kuna mambo mengine ya kuzingatia kuhusu muda? Je, mmea unaweza kumwagiliwa maji wakati wowote unyevu wa udongo unapokuwa chini sana, au kuna nyakati maalum za siku zinazofaa na zisizofaa kwa kumwagilia mimea?

> 💁 Utabiri wa hali ya hewa unaweza pia kuzingatiwa wakati wa kudhibiti mifumo ya kiotomatiki ya kumwagilia mimea inayokuzwa nje. Ikiwa mvua inatarajiwa, kumwagilia kunaweza kusitishwa hadi mvua iishe. Wakati huo huenda udongo ukawa na unyevu wa kutosha kiasi kwamba hauhitaji kumwagiliwa, jambo ambalo ni bora zaidi kuliko kupoteza maji kwa kumwagilia kabla tu ya mvua.

## Ongeza udhibiti wa muda kwenye seva yako ya kudhibiti mimea

Msimbo wa seva unaweza kurekebishwa ili kuongeza udhibiti wa muda wa mzunguko wa kumwagilia, na kusubiri viwango vya unyevu wa udongo vibadilike. Mantiki ya seva ya kudhibiti muda wa relay ni:

1. Ujumbe wa telemetry umepokelewa
1. Kagua kiwango cha unyevu wa udongo
1. Ikiwa kiko sawa, usifanye chochote. Ikiwa usomaji uko juu sana (yaani, unyevu wa udongo uko chini sana) basi:
    1. Tuma amri ya kuwasha relay
    1. Subiri sekunde 5
    1. Tuma amri ya kuzima relay
    1. Subiri sekunde 20 ili viwango vya unyevu wa udongo vitulie

Mzunguko wa kumwagilia, yaani mchakato kuanzia kupokea ujumbe wa telemetry hadi kuwa tayari kuchakata tena viwango vya unyevu wa udongo, huchukua takriban sekunde 25. Tunatuma viwango vya unyevu wa udongo kila sekunde 10, kwa hiyo kuna mwingiliano ambapo ujumbe unapokelewa seva ikiwa inasubiri viwango vya unyevu wa udongo vitulie. Hali hii inaweza kuanzisha mzunguko mwingine wa kumwagilia.

Kuna njia mbili za kushughulikia hali hii:

* Badilisha msimbo wa kifaa cha IoT ili kitume telemetry kila dakika tu; kwa njia hii mzunguko wa kumwagilia utakamilika kabla ya ujumbe unaofuata kutumwa
* Jiondoe kwenye telemetry wakati wa mzunguko wa kumwagilia

Chaguo la kwanza si suluhisho zuri kila wakati kwa mashamba makubwa. Mkulima anaweza kutaka kurekodi viwango vya unyevu wa udongo wakati udongo unamwagiliwa kwa ajili ya uchanganuzi wa baadaye, kwa mfano ili kufahamu mtiririko wa maji katika maeneo tofauti ya shamba na kusaidia kuelekeza umwagiliaji mahususi zaidi. Chaguo la pili ni bora zaidi — msimbo unapuuza tu telemetry wakati hauwezi kuitumia, lakini telemetry bado inapatikana kwa huduma nyingine ambazo zinaweza kujisajili kuipokea.

> 💁 Data ya IoT haitumwi kutoka kifaa kimoja tu kwenda kwenye huduma moja tu; badala yake, vifaa vingi vinaweza kutuma data kwa wakala, na huduma nyingi zinaweza kusikiliza data kutoka kwa wakala huyo. Kwa mfano, huduma moja inaweza kusikiliza data ya unyevu wa udongo na kuihifadhi kwenye hifadhidata kwa ajili ya uchanganuzi baadaye. Huduma nyingine pia inaweza kusikiliza telemetry hiyo hiyo ili kudhibiti mfumo wa umwagiliaji.

### Kazi - ongeza udhibiti wa muda kwenye seva yako ya kudhibiti mimea

Sasisha msimbo wa seva yako ili iendeshe relay kwa sekunde 5, kisha isubiri sekunde 20.

1. Fungua `soil-moisture-sensor-server` folda katika VS Code ikiwa bado haijafunguliwa. Hakikisha mazingira pepe yamewashwa.

1. Fungua `app.py` faili

1. Ongeza msimbo ufuatao kwenye `app.py` faili baada ya maagizo yaliyopo ya import:

    ```python
    import threading
    ```

    Taarifa hii inaingiza `threading` kutoka kwenye maktaba za Python; threading huwezesha Python kutekeleza msimbo mwingine wakati inasubiri.

1. Ongeza msimbo ufuatao kabla ya `handle_telemetry` kitendaji kinachoshughulikia ujumbe wa telemetry uliopokelewa na msimbo wa seva:

    ```python
    water_time = 5
    wait_time = 20
    ```

    Hii hufafanua muda wa kuiendesha relay (`water_time`), na muda wa kusubiri baadaye ili kukagua unyevu wa udongo (`wait_time`).

1. Chini ya msimbo huu, ongeza yafuatayo:

    ```python
    def send_relay_command(client, state):
        command = { 'relay_on' : state }
        print("Sending message:", command)
        client.publish(server_command_topic, json.dumps(command))
    ```

    Msimbo huu hufafanua kitendaji kinachoitwa `send_relay_command` kinachotuma amri kupitia MQTT ili kudhibiti relay. Telemetry huundwa kama kamusi, kisha hubadilishwa kuwa mfuatano wa JSON. Thamani inayopitishwa kwenye `state` huamua ikiwa relay inapaswa kuwashwa au kuzimwa.

1. Baada ya kitendaji cha `send_relay_code` ongeza msimbo ufuatao:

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

    Hii hufafanua kitendaji cha kudhibiti relay kulingana na muda unaohitajika. Huanza kwa kujiondoa kwenye telemetry ili ujumbe wa unyevu wa udongo usichakatwe wakati umwagiliaji unaendelea. Kisha hutuma amri ya kuwasha relay. Halafu husubiri kwa `water_time` kabla ya kutuma amri ya kuzima relay. Hatimaye husubiri viwango vya unyevu wa udongo vitulie kwa `wait_time` sekunde. Kisha hujisajili tena kupokea telemetry.

1. Badilisha kitendaji cha `handle_telemetry` kiwe kama ifuatavyo:

    ```python
    def handle_telemetry(client, userdata, message):
        payload = json.loads(message.payload.decode())
        print("Message received:", payload)
    
        if payload['soil_moisture'] > 450:
            threading.Thread(target=control_relay, args=(client,)).start()
    ```

    Msimbo huu hukagua kiwango cha unyevu wa udongo. Ikiwa ni zaidi ya 450, udongo unahitaji kumwagiliwa, kwa hiyo huita kitendaji cha `control_relay` Kitendaji hiki huendeshwa kwenye thread tofauti, chinichini.

1. Hakikisha kifaa chako cha IoT kinafanya kazi, kisha endesha msimbo huu. Badilisha viwango vya unyevu wa udongo na uangalie kinachotokea kwenye relay — inapaswa kuwashwa kwa sekunde 5 kisha kubaki imezimwa kwa angalau sekunde 20, na kuwashwa tu ikiwa viwango vya unyevu wa udongo havitoshi.

    ```output
    (.venv) ➜  soil-moisture-sensor-server ✗ python app.py
    Message received: {'soil_moisture': 457}
    Unsubscribing from telemetry
    Sending message: {'relay_on': True}
    Sending message: {'relay_on': False}
    Subscribing to telemetry
    Message received: {'soil_moisture': 302}
    ```

    Njia nzuri ya kujaribu hili katika mfumo wa umwagiliaji ulioigwa ni kutumia udongo mkavu, kisha kumimina maji mwenyewe wakati relay imewashwa, na kuacha kumimina relay inapozimwa.

> 💁 Unaweza kupata msimbo huu kwenye [code-timing](../../../../../2-farm/lessons/3-automated-plant-watering/code-timing) folda.

> 💁 Ikiwa ungependa kutumia pampu kujenga mfumo halisi wa umwagiliaji, unaweza kutumia [pampu ya maji ya 6V](https://www.seeedstudio.com/6V-Mini-Water-Pump-p-1945.html) pamoja na [chanzo cha nishati cha USB chenye terminal](https://www.adafruit.com/product/3628). Hakikisha nishati inayoingia au kutoka kwenye pampu imeunganishwa kupitia relay.

---

## 🚀 Changamoto

Je, unaweza kufikiria vifaa vingine vya IoT au vifaa vingine vya umeme vyenye tatizo linalofanana, ambapo huchukua muda kwa matokeo ya kiendeshi kufika kwenye kihisi? Huenda una vifaa kadhaa nyumbani au shuleni kwako.

* Vinapima sifa gani?
* Inachukua muda gani kwa sifa kubadilika baada ya kutumia kiendeshi?
* Je, ni sawa sifa ikibadilika na kuvuka thamani inayohitajika?
* Ikiwa ni lazima, inaweza kurudishwaje kwenye thamani inayohitajika?

## Jaribio la baada ya somo

[Jaribio la baada ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/14)

## Mapitio na kujisomea

* Soma zaidi kuhusu relay, ikiwemo matumizi yake ya kihistoria katika vituo vya kubadilishia simu, kwenye [ukurasa wa relay wa Wikipedia](https://wikipedia.org/wiki/Relay).

## Kazi ya nyumbani

[Jenga mzunguko bora zaidi wa kumwagilia](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->