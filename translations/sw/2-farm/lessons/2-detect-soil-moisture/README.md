# Kugundua unyevunyevu wa udongo

![Muhtasari wa mchoro wa maelezo ya somo hili](../../../../../translated_images/sw/lesson-6.3e493b60eee85adc.webp)

> Mchoro wa maelezo na [Nitya Narasimhan](https://github.com/nitya). Bofya picha ili kuona toleo kubwa zaidi.

Somo hili lilifundishwa kama sehemu ya [mfululizo wa IoT for Beginners Project 2 - Digital Agriculture](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) kutoka kwa [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Vihisi unyevunyevu wa udongo na kilimo cha kidijitali](https://img.youtube.com/vi/ZzpTu3x4c6M/0.jpg)](https://youtu.be/ZzpTu3x4c6M)

## Jaribio la kabla ya somo

[Jaribio la kabla ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/11)

## Utangulizi

Katika somo lililopita tuliangalia kupima sifa ya mazingira na kuitumia kutabiri ukuaji wa mimea. Halijoto inaweza kudhibitiwa, lakini kufanya hivyo ni ghali, kwani kunahitaji mazingira yanayodhibitiwa. Sifa ya mazingira iliyo rahisi zaidi kudhibiti kwa mimea ni maji - kitu kinachodhibitiwa kila siku, kuanzia mifumo mikubwa ya umwagiliaji hadi watoto wadogo wanaotumia mikebe ya kumwagilia bustani zao.

![Mtoto akimwagilia bustani](../../../../../translated_images/sw/child-watering-garden.9a5d3f1bfe6d0d8d.webp)

Katika somo hili utajifunza kuhusu kupima unyevunyevu wa udongo, na katika somo linalofuata utajifunza jinsi ya kudhibiti mfumo wa kiotomatiki wa kumwagilia. Somo hili linatanguliza kihisi cha tatu; tayari umetumia kihisi cha mwanga na kihisi cha halijoto, kwa hiyo katika somo hili pia utajifunza zaidi kuhusu jinsi vihisi na viamilishi vinavyowasiliana na vifaa vya IoT ili kuelewa zaidi jinsi kihisi cha unyevunyevu wa udongo kinavyoweza kutuma data kwa kifaa cha IoT.

Katika somo hili tutashughulikia:

* [Unyevunyevu wa udongo](#soil-moisture)
* [Jinsi vihisi vinavyowasiliana na vifaa vya IoT](#how-sensors-communicate-with-iot-devices)
* [Kupima viwango vya unyevunyevu kwenye udongo](#measure-the-moisture-levels-in-soil)
* [Urekebishaji wa kihisi](#sensor-calibration)

## Unyevunyevu wa udongo

Mimea huhitaji maji ili ikue. Hufyonza maji katika mmea mzima, huku sehemu kubwa ikifyonzwa na mfumo wa mizizi. Mmea hutumia maji kwa mambo matatu:

* [Usanisinuru](https://wikipedia.org/wiki/Photosynthesis) - mimea husababisha mmenyuko wa kikemikali kwa kutumia maji, kaboni dioksidi na mwanga ili kuzalisha wanga na oksijeni.
* [Mvukizo kupitia mimea](https://wikipedia.org/wiki/Transpiration) - mimea hutumia maji kwa ajili ya usambazaji wa kaboni dioksidi kutoka hewani hadi ndani ya mmea kupitia matundu kwenye majani. Mchakato huu pia husambaza virutubisho katika mmea mzima, na kuupoza mmea, sawa na jinsi binadamu wanavyotokwa na jasho.
* Muundo - mimea pia huhitaji maji ili kudumisha muundo wake - ina maji kwa asilimia 90 (tofauti na binadamu ambao wana asilimia 60 tu), na maji haya huzifanya seli kuwa imara. Ikiwa mmea hauna maji ya kutosha utanyauka na hatimaye kufa.

![Maji hufyonzwa kupitia mizizi ya mmea kisha husambazwa katika mmea mzima, na hutumiwa kwa usanisinuru na muundo wa mmea](../../../../../translated_images/sw/transpiration.b735aa34e4372e65.webp)

✅ Fanya utafiti: ni kiasi gani cha maji hupotea kupitia mvukizo wa mimea?

Mfumo wa mizizi hupata maji kutoka kwenye unyevunyevu wa udongo ambamo mmea hukua. Maji yakiwa machache mno kwenye udongo, mmea hauwezi kufyonza kiasi cha kutosha ili ukue; maji yakiwa mengi mno, mizizi haiwezi kufyonza oksijeni ya kutosha inayohitajika ili ifanye kazi. Hali hii husababisha mizizi kufa na mmea kushindwa kupata virutubisho vya kutosha ili kuishi.

Ili mkulima apate ukuaji bora wa mimea, udongo haupaswi kuwa na unyevunyevu mwingi wala kuwa mkavu sana. Vifaa vya IoT vinaweza kusaidia kwa kupima unyevunyevu wa udongo, na kumwezesha mkulima kumwagilia pale tu inapohitajika.

### Njia za kupima unyevunyevu wa udongo

Kuna aina mbalimbali za vihisi unavyoweza kutumia kupima unyevunyevu wa udongo:

* Kinzani - kihisi kinzani kina vichunguzi 2 vinavyoingizwa kwenye udongo. Mkondo wa umeme hutumwa kwenye kichunguzi kimoja, na kupokelewa na kingine. Kisha kihisi hupima ukinzani wa udongo - yaani, hupima kiasi ambacho mkondo hupungua kwenye kichunguzi cha pili. Maji ni kondakta mzuri wa umeme, kwa hiyo kadiri maji yaliyomo kwenye udongo yanavyoongezeka, ndivyo ukinzani unavyopungua.

    ![Kihisi kinzani cha unyevunyevu wa udongo](../../../../../translated_images/sw/resistive-soil-moisture-sensor.728a138a3d109e06.webp)

    > 💁 Unaweza kujenga kihisi kinzani cha unyevunyevu wa udongo kwa kutumia vipande viwili vya chuma, kama vile misumari, vilivyotenganishwa kwa sentimita kadhaa, na kupima ukinzani kati yake kwa kutumia multimeter.

* Kihisi cha kapasitansi - kihisi cha unyevunyevu cha kapasitansi hupima kiasi cha chaji ya umeme kinachoweza kuhifadhiwa kati ya bamba chanya na hasi la umeme, au [kapasitansi](https://wikipedia.org/wiki/Capacitance). Kapasitansi ya udongo hubadilika kadiri kiwango cha unyevunyevu kinavyobadilika, na hii inaweza kubadilishwa kuwa volteji inayoweza kupimwa na kifaa cha IoT. Kadiri udongo unavyokuwa na unyevunyevu zaidi, ndivyo volteji inayotoka inavyopungua.

    ![Kihisi cha kapasitansi cha unyevunyevu wa udongo](../../../../../translated_images/sw/grove-capacitive-soil-moisture-sensor.e7f0776cce30e78b.webp)

Hivi vyote ni vihisi vya analogi, vinavyorejesha volteji ili kuonyesha unyevunyevu wa udongo. Basi volteji hii hufikaje kwenye msimbo wako? Kabla hatujaendelea zaidi na vihisi hivi, hebu tuangalie jinsi vihisi na viamilishi vinavyowasiliana na vifaa vya IoT.

## Jinsi vihisi vinavyowasiliana na vifaa vya IoT

Kufikia sasa katika masomo haya umejifunza kuhusu vihisi na viamilishi kadhaa, na vimekuwa vikiwasiliana na kifaa chako cha kutengeneza IoT ikiwa umekuwa ukifanya maabara ya maunzi halisi. Lakini mawasiliano haya hufanyikaje? Je, kipimo cha ukinzani kutoka kwenye kihisi cha unyevunyevu wa udongo huwa nambari unayoweza kutumia kwenye msimbo?

Ili kuwasiliana na vihisi na viamilishi vingi unahitaji maunzi fulani, na itifaki ya mawasiliano - yaani, njia iliyoainishwa vizuri ya kutuma na kupokea data. Fikiria, kwa mfano, kihisi cha kapasitansi cha unyevunyevu wa udongo:

* Kihisi hiki huunganishwaje na kifaa cha IoT?
* Ikiwa hupima volteji ambayo ni ishara ya analogi, kitahitaji ADC ili kuunda uwakilishi wa kidijitali wa thamani, na thamani hii hutumwa kama volteji inayopishana ili kutuma 0 na 1 - lakini kila biti hutumwa kwa muda gani?
* Ikiwa kihisi hurejesha thamani ya kidijitali, hiyo itakuwa mtiririko wa 0 na 1; tena, kila biti hutumwa kwa muda gani?
* Ikiwa volteji iko juu kwa sekunde 0.1, je, hiyo ni biti moja ya 1, biti 2 mfululizo za 1, au biti 10?
* Nambari huanza wakati gani? Je, `00001101` ni 25, au biti 5 za kwanza ni mwisho wa thamani iliyotangulia?

Maunzi hutoa muunganisho halisi ambao data hutumwa kupitia, na itifaki mbalimbali za mawasiliano huhakikisha kwamba data inatumwa au kupokelewa kwa njia sahihi ili iweze kufasiriwa.

### Pini za Ingizo/Tokeo za Matumizi ya Jumla (GPIO)

GPIO ni seti ya pini unazoweza kutumia kuunganisha maunzi kwenye kifaa chako cha IoT, na mara nyingi zinapatikana kwenye vifaa vya kutengeneza IoT kama Raspberry Pi au Wio Terminal. Unaweza kutumia itifaki mbalimbali za mawasiliano zilizojadiliwa katika sehemu hii kupitia pini za GPIO. Baadhi ya pini za GPIO hutoa volteji, kwa kawaida 3.3V au 5V; baadhi ya pini ni za ardhi, na nyingine zinaweza kuwekwa kwa kutumia programu ili zitume volteji (toleo), au zipokee volteji (ingizo).

> 💁 Saketi ya umeme inahitaji kuunganisha volteji na ardhi kupitia saketi yoyote unayotumia. Unaweza kufikiria volteji kama ncha chanya (+ve) ya betri na ardhi kama ncha hasi (-ve).

Unaweza kutumia pini za GPIO moja kwa moja pamoja na baadhi ya vihisi na viamilishi vya kidijitali pale unapojali tu thamani za kuwasha au kuzima - kuwasha huitwa hali ya juu, na kuzima hali ya chini. Baadhi ya mifano ni:

* Kitufe. Unaweza kuunganisha kitufe kati ya pini ya 5V na pini iliyowekwa kwa ingizo. Unapobonyeza kitufe, kinakamilisha saketi kati ya pini ya 5V, kupitia kitufe hadi kwenye pini ya ingizo. Kutoka kwenye msimbo unaweza kusoma volteji kwenye pini ya ingizo, na ikiwa iko juu (5V) basi kitufe kimebonyezwa; ikiwa iko chini (0v) basi kitufe hakijabonyezwa. Kumbuka kuwa volteji halisi haisomwi yenyewe; badala yake, unapata ishara ya kidijitali ya 1 au 0 kutegemea kama volteji iko juu ya kiwango fulani cha kizingiti au la.

    ![Kitufe hutumiwa volteji ya volti 5. Kisipobonyezwa hurejesha volti 0, au 0; kikibonyezwa hurejesha volti 5, au 1](../../../../../translated_images/sw/button-with-digital.3749edea8eb885af.webp)

* LED. Unaweza kuunganisha LED kati ya pini ya toleo na pini ya ardhi (kwa kutumia kipinga; vinginevyo LED itaharibika). Kutoka kwenye msimbo unaweza kuweka pini ya toleo kuwa juu na itatuma 3.3V, ikitengeneza saketi kutoka kwenye pini ya 3.3V, kupitia LED, hadi kwenye pini ya ardhi. Hii itawasha LED.

    ![LED inatumwa ishara ya 0 (3.3V), inayoiwasha. Ikitumwa 0 (0v), LED haiwaki.](../../../../../translated_images/sw/led-digital-control.13b9be14077ea49f.webp)

Kwa vihisi vya hali ya juu zaidi, unaweza kutumia pini za GPIO kutuma na kupokea data ya kidijitali moja kwa moja kutoka kwa vihisi na viamilishi vya kidijitali, au kupitia bodi za vidhibiti zilizo na ADC na DAC ili kuwasiliana na vihisi na viamilishi vya analogi.

> 💁 Ikiwa unatumia Raspberry Pi kwa maabara hizi, Grove Base Hat ina maunzi ya kubadilisha ishara za vihisi vya analogi kuwa za kidijitali ili kuzituma kupitia GPIO.

✅ Ikiwa una kifaa cha IoT chenye pini za GPIO, tafuta pini hizi na utafute mchoro unaoonyesha pini zipi ni za volteji, ardhi au zinaweza kupangwa.

### Pini za analogi

Baadhi ya vifaa, kama vile vifaa vya Arduino, hutoa pini za analogi. Hizi ni sawa na pini za GPIO, lakini badala ya kutumia ishara ya kidijitali pekee, zina ADC ya kubadilisha masafa ya volteji kuwa thamani za nambari. Kwa kawaida ADC ina ubora wa biti 10, ikimaanisha hubadilisha volteji kuwa thamani kati ya 0-1,023.

Kwa mfano, kwenye bodi ya 3.3V, ikiwa kihisi kinarejesha 3.3V, thamani itakayorejeshwa itakuwa 1,023. Ikiwa volteji iliyorejeshwa ilikuwa 1.65v, thamani itakayorejeshwa itakuwa 511.

![Kihisi cha unyevunyevu wa udongo kimetuma 3.3V na kurejesha 1.65v, au kipimo cha 511](../../../../../translated_images/sw/analog-sensor-voltage.3b6f315392247399.webp)

> 💁 Katika nightlight - somo la 3, kihisi cha mwanga kilirejesha thamani kati ya 0-1,023. Ikiwa unatumia Wio Terminal, kihisi kiliunganishwa kwenye pini ya analogi. Ikiwa unatumia Raspberry Pi, basi kihisi kiliunganishwa kwenye pini ya analogi kwenye base hat yenye ADC iliyojumuishwa ili kuwasiliana kupitia pini za GPIO. Kifaa pepe kiliwekwa kutuma thamani kati ya 0-1,023 ili kuiga pini ya analogi.

Vihisi vya unyevunyevu wa udongo hutumia volteji, kwa hiyo vitatumia pini za analogi na kutoa thamani kati ya 0-1,023.

### Mzunguko Jumuishi wa Viunganishi (I<sup>2</sup>C)

I<sup>2</sup>C, hutamkwa *I-squared-C*, ni itifaki ya vidhibiti vingi na vifaa vingine vingi, ambapo kifaa chochote kilichounganishwa kinaweza kufanya kazi kama kidhibiti au kifaa kingine kinachowasiliana kupitia basi la I<sup>2</sup>C (jina la mfumo wa mawasiliano unaohamisha data). Data hutumwa kama pakiti zenye anwani, huku kila pakiti ikiwa na anwani ya kifaa kilichounganishwa ambacho imekusudiwa kufikia.

> 💁 Muundo huu hapo awali uliitwa master/slave, lakini istilahi hii inaachwa kutokana na uhusiano wake na utumwa. [Open Source Hardware Association limekubali controller/peripheral](https://www.oshwa.org/a-resolution-to-redefine-spi-signal-names/), lakini bado unaweza kuona marejeleo ya istilahi za zamani.

Vifaa vina anwani inayotumiwa vinapounganishwa kwenye basi la I<sup>2</sup>C, na kwa kawaida huwekwa moja kwa moja kwenye kifaa. Kwa mfano, kila aina ya kihisi cha Grove kutoka Seeed ina anwani sawa, kwa hiyo vihisi vyote vya mwanga vina anwani sawa, vitufe vyote vina anwani sawa ambayo ni tofauti na anwani ya kihisi cha mwanga. Baadhi ya vifaa vina njia za kubadilisha anwani, kwa kubadilisha mipangilio ya jumper au kuunganisha pini kwa kutengeneza kiunganishi cha solder.

Basi la I<sup>2</sup>C lina nyaya kuu 2, pamoja na nyaya 2 za umeme:

| Waya | Jina | Maelezo |
| ---- | --------- | ----------- |
| SDA | Data ya Mfululizo | Waya huu hutuma data kati ya vifaa. |
| SCL | Saa ya Mfululizo | Waya huu hutuma ishara ya saa kwa kasi iliyowekwa na kidhibiti. |
| VCC | Kikusanyaji cha pamoja cha volteji | Chanzo cha umeme cha vifaa. Hii huunganishwa kwenye nyaya za SDA na SCL ili kuvipa umeme kupitia kipinga cha kuvuta juu kinachozima ishara wakati hakuna kifaa kinachofanya kazi kama kidhibiti. |
| GND | Ardhi | Hii hutoa ardhi ya pamoja kwa saketi ya umeme. |

![Basi la I2C lenye vifaa 3 vilivyounganishwa kwenye nyaya za SDA na SCL, vikishiriki waya wa pamoja wa ardhi](../../../../../translated_images/sw/i2c.83da845dde02256b.webp)

Ili kutuma data, kifaa kimoja kitaanzisha hali ya kuanza ili kuonyesha kuwa kiko tayari kutuma data. Kisha kitakuwa kidhibiti. Kidhibiti hutuma anwani ya kifaa kinachotaka kuwasiliana nacho, pamoja na taarifa ya kama kinataka kusoma au kuandika data. Baada ya data kutumwa, kidhibiti hutuma hali ya kusimama kuonyesha kuwa kimekamilisha. Baada ya hapo kifaa kingine kinaweza kuwa kidhibiti na kutuma au kupokea data.

I<sup>2</sup>C ina vikomo vya kasi, ikiwa na modi 3 tofauti zinazotumia kasi zisizobadilika. Ya kasi zaidi ni modi ya Kasi ya Juu yenye kasi ya juu kabisa ya 3.4Mbps (megabiti kwa sekunde), ingawa vifaa vichache sana hutumia kasi hiyo. Kwa mfano, Raspberry Pi ina kikomo cha modi ya kasi ya juu cha 400Kbps (kilobiti kwa sekunde). Modi ya Kawaida hutumia kasi ya 100Kbps.

> 💁 Ikiwa unatumia Raspberry Pi iliyo na Grove Base hat kama maunzi yako ya IoT, utaweza kuona soketi kadhaa za I<sup>2</sup>C kwenye ubao unazoweza kutumia kuwasiliana na vihisi vya I<sup>2</sup>C. Vihisi vya Grove vya analogi pia hutumia I<sup>2</sup>C pamoja na ADC kutuma thamani za analogi kama data za dijitali, kwa hiyo kihisi cha mwanga ulichotumia kiliiga pini ya analogi, huku thamani ikitumwa kupitia I<sup>2</sup>C kwa kuwa Raspberry Pi hutumia pini za dijitali pekee.

### Kipokezi-kisambazaji cha ulimwengu wote kisicholingana (UART)

UART huhusisha sakiti halisi zinazoruhusu vifaa viwili kuwasiliana. Kila kifaa kina pini 2 za mawasiliano - za kutuma (Tx) na kupokea (Rx), huku pini ya Tx ya kifaa cha kwanza ikiunganishwa na pini ya Rx ya kifaa cha pili, na pini ya Tx ya kifaa cha pili ikiunganishwa na pini ya Rx ya kifaa cha kwanza. Hii huruhusu data kutumwa katika pande zote mbili.

* Kifaa cha 1 hutuma data kupitia pini yake ya Tx, ambayo hupokelewa na kifaa cha 2 kwenye pini yake ya Rx
* Kifaa cha 1 hupokea data kwenye pini yake ya Rx, inayotumwa na kifaa cha 2 kupitia pini yake ya Tx

![UART yenye pini ya Tx kwenye chipu moja iliyounganishwa na pini ya Rx kwenye chipu nyingine, na kinyume chake](../../../../../translated_images/sw/uart.d0dbd3fb9e3728c6.webp)

> 🎓 Data hutumwa biti moja kwa wakati, na hii inajulikana kama mawasiliano ya *mfululizo*. Mifumo mingi ya uendeshaji na vidhibiti vidogo vina *milango ya mfululizo*, yaani miunganisho inayoweza kutuma na kupokea data za mfululizo ambazo zinapatikana kwa msimbo wako.

Vifaa vya UART vina [kiwango cha baud](https://wikipedia.org/wiki/Symbol_rate) (kinachojulikana pia kama kiwango cha alama), ambacho ni kasi ya kutuma na kupokea data kwa biti kwa sekunde. Kiwango cha kawaida cha baud ni 9,600, kumaanisha biti 9,600 (0 na 1) za data hutumwa kila sekunde.

UART hutumia biti za kuanza na kusimama - yaani hutuma biti ya kuanza kuashiria kuwa iko karibu kutuma baiti (biti 8) ya data, kisha biti ya kusimama baada ya kutuma biti 8.

Kasi ya UART hutegemea maunzi, lakini hata utekelezaji wa kasi zaidi hauzidi Mbps 6.5 (megabiti kwa sekunde, au mamilioni ya biti, 0 au 1, zinazotumwa kwa sekunde).

Unaweza kutumia UART kupitia pini za GPIO - unaweza kuweka pini moja kama Tx na nyingine kama Rx, kisha kuziunganisha na kifaa kingine.

> 💁 Ikiwa unatumia Raspberry Pi iliyo na Grove Base hat kama maunzi yako ya IoT, utaweza kuona soketi ya UART kwenye ubao unayoweza kutumia kuwasiliana na vihisi vinavyotumia itifaki ya UART.

### Kiolesura cha Mfululizo cha Vifaa vya Pembeni (SPI)

SPI imeundwa kwa ajili ya mawasiliano ya umbali mfupi, kama vile kidhibiti kidogo kuwasiliana na kifaa cha hifadhi kama vile kumbukumbu ya flash. Inategemea modeli ya kidhibiti/kifaa cha pembeni, ambapo kidhibiti kimoja (kwa kawaida kichakataji cha kifaa cha IoT) huwasiliana na vifaa vingi vya pembeni. Kidhibiti hudhibiti kila kitu kwa kuchagua kifaa cha pembeni na kutuma au kuomba data.

> 💁 Kama ilivyo kwa I<sup>2</sup>C, istilahi za kidhibiti na kifaa cha pembeni ni mabadiliko ya hivi majuzi, kwa hiyo unaweza kuona istilahi za zamani bado zikitumika.

Vidhibiti vya SPI hutumia nyaya 3, pamoja na waya 1 ya ziada kwa kila kifaa cha pembeni. Vifaa vya pembeni hutumia nyaya 4. Nyaya hizi ni:

| Waya | Jina | Maelezo |
| ---- | --------- | ----------- |
| COPI | Pato la Kidhibiti, Ingizo la Kifaa cha Pembeni | Waya huu hutuma data kutoka kwa kidhibiti hadi kwa kifaa cha pembeni. |
| CIPO | Ingizo la Kidhibiti, Pato la Kifaa cha Pembeni | Waya huu hutuma data kutoka kwa kifaa cha pembeni hadi kwa kidhibiti. |
| SCLK | Saa ya Mfululizo | Waya huu hutuma ishara ya saa kwa kiwango kilichowekwa na kidhibiti. |
| CS   | Chagua Chipu | Kidhibiti kina nyaya nyingi, moja kwa kila kifaa cha pembeni, na kila waya huunganishwa na waya wa CS kwenye kifaa cha pembeni husika. |

![SPI yenye kidhibiti kimoja na vifaa viwili vya pembeni](../../../../../translated_images/sw/spi.297431d6f98b386b.webp)

Waya wa CS hutumika kuwezesha kifaa kimoja cha pembeni kwa wakati mmoja, huku mawasiliano yakifanyika kupitia nyaya za COPI na CIPO. Kidhibiti kinapohitaji kubadilisha kifaa cha pembeni, huzima waya wa CS uliounganishwa na kifaa cha pembeni kinachotumika kwa sasa, kisha huwasha waya uliounganishwa na kifaa cha pembeni kinachofuata kinachotaka kuwasiliana nacho.

SPI ni ya *pande mbili kwa wakati mmoja*, kumaanisha kidhibiti kinaweza kutuma na kupokea data kwa wakati mmoja kutoka kwa kifaa hicho hicho cha pembeni kwa kutumia nyaya za COPI na CIPO. SPI hutumia ishara ya saa kwenye waya wa SCLK kuweka vifaa katika ulinganifu, kwa hiyo tofauti na kutuma moja kwa moja kupitia UART, haihitaji biti za kuanza na kusimama.

Hakuna vikomo vya kasi vilivyobainishwa kwa SPI, huku utekelezaji wake mara nyingi ukiweza kutuma megabaiti kadhaa za data kwa sekunde.

Vifaa vya kutengeneza IoT mara nyingi hutumia SPI kupitia baadhi ya pini za GPIO. Kwa mfano, kwenye Raspberry Pi unaweza kutumia pini za GPIO 19, 21, 23, 24 na 26 kwa SPI.

### Mawasiliano yasiyotumia waya

Baadhi ya vihisi vinaweza kuwasiliana kupitia itifaki za kawaida zisizotumia waya, kama vile Bluetooth (hasa Bluetooth Low Energy, au BLE), LoRaWAN (itifaki ya mtandao ya **Lo**ng **Ra**nge yenye matumizi madogo ya nishati), au WiFi. Hizi huruhusu vihisi vya mbali ambavyo havijaunganishwa kimwili na kifaa cha IoT.

Mfano mmoja ni vihisi vya kibiashara vya unyevu wa udongo. Hivi hupima unyevu wa udongo shambani, kisha hutuma data kupitia LoRaWan hadi kwenye kifaa cha kitovu, ambacho huchakata data au kuituma kupitia Intaneti. Hii huruhusu kihisi kuwa mbali na kifaa cha IoT kinachosimamia data, na hivyo kupunguza matumizi ya nishati na hitaji la mitandao mikubwa ya WiFi au nyaya ndefu.

BLE ni maarufu kwa vihisi vya hali ya juu kama vile vifaa vya kufuatilia mazoezi vinavyovaliwa mkononi. Hivi huunganisha vihisi vingi na kutuma data ya vihisi kwenye kifaa cha IoT kwa namna ya simu yako kupitia BLE.

✅ Je, una vihisi vyovyote vya bluetooth mwilini mwako, nyumbani kwako au shuleni kwako? Hivi vinaweza kujumuisha vihisi vya halijoto, vihisi vya uwepo wa watu, vifaa vya kufuatilia vifaa na vifaa vya mazoezi ya viungo.

Njia moja maarufu ya vifaa vya kibiashara kuunganishwa ni Zigbee. Zigbee hutumia WiFi kuunda mitandao ya matundu kati ya vifaa, ambapo kila kifaa huunganishwa na vifaa vingi vya karibu iwezekanavyo, na hivyo kuunda miunganisho mingi kama utando wa buibui. Kifaa kimoja kinapotaka kutuma ujumbe kwenye Intaneti kinaweza kuutuma kwa vifaa vilivyo karibu zaidi, ambavyo kisha huusambaza kwa vifaa vingine vilivyo karibu, na kuendelea hivyo hadi ufike kwa mratibu na uweze kutumwa kwenye Intaneti.

> 🐝 Jina Zigbee linarejelea dansi ya nyuki wa asali wanapocheza baada ya kurudi kwenye mzinga.

## Pima viwango vya unyevu kwenye udongo

Unaweza kupima kiwango cha unyevu kwenye udongo kwa kutumia kihisi cha unyevu wa udongo, kifaa cha IoT na mmea wa nyumbani au sehemu ya udongo iliyo karibu.

### Kazi - pima unyevu wa udongo

Fuata mwongozo unaofaa ili kupima unyevu wa udongo kwa kutumia kifaa chako cha IoT:

* [Arduino - Wio Terminal](wio-terminal-soil-moisture.md)
* [Kompyuta ya bodi moja - Raspberry Pi](pi-soil-moisture.md)
* [Kompyuta ya bodi moja - Kifaa pepe](virtual-device-soil-moisture.md)

## Urekebishaji wa vihisi

Vihisi hutegemea kupima sifa za umeme kama vile ukinzani au uwezo wa kuhifadhi chaji.

> 🎓 Ukinzani, unaopimwa kwa ohm (Ω), ni kiwango cha upinzani dhidi ya mkondo wa umeme unaopita kwenye kitu. Voltage inapowekwa kwenye nyenzo, kiasi cha mkondo unaopita ndani yake hutegemea ukinzani wa nyenzo hiyo. Unaweza kusoma zaidi kwenye [ukurasa wa ukinzani wa umeme kwenye Wikipedia](https://wikipedia.org/wiki/Electrical_resistance_and_conductance).

> 🎓 Uwezo wa kuhifadhi chaji, unaopimwa kwa farad (F), ni uwezo wa kijenzi au sakiti kukusanya na kuhifadhi nishati ya umeme. Unaweza kusoma zaidi kuhusu uwezo wa kuhifadhi chaji kwenye [ukurasa wa uwezo wa kuhifadhi chaji kwenye Wikipedia](https://wikipedia.org/wiki/Capacitance).

Vipimo hivi si muhimu kila wakati - fikiria kihisi cha halijoto kinachokupa kipimo cha 22.5KΩ! Badala yake, thamani iliyopimwa inahitaji kubadilishwa kuwa kipimo chenye manufaa kwa kukirekebisha - yaani kulinganisha thamani zilizopimwa na kiasi kinachopimwa ili vipimo vipya viweze kubadilishwa kuwa kipimo sahihi.

Baadhi ya vihisi huja vikiwa vimefanyiwa urekebishaji mapema. Kwa mfano, kihisi cha halijoto ulichotumia katika somo lililopita kilikuwa tayari kimefanyiwa urekebishaji ili kiweze kurudisha kipimo cha halijoto katika °C. Kiwandani, kihisi cha kwanza kilichotengenezwa kingewekwa katika viwango mbalimbali vya halijoto vinavyojulikana na ukinzani wake kupimwa. Kisha hili lingetumika kuunda hesabu inayoweza kubadilisha thamani iliyopimwa kwa Ω (kipimo cha ukinzani) kuwa °C.

> 💁 Fomula ya kukokotoa ukinzani kutokana na halijoto inaitwa [mlinganyo wa Steinhart–Hart](https://wikipedia.org/wiki/Steinhart–Hart_equation).

### Urekebishaji wa kihisi cha unyevu wa udongo

Unyevu wa udongo hupimwa kwa kutumia kiwango cha maji kwa uzito au kwa ujazo.

* Kiwango cha maji kwa uzito ni uzito wa maji katika uzito maalumu wa udongo, unaopimwa kama idadi ya kilogramu za maji kwa kilogramu ya udongo mkavu
* Kiwango cha maji kwa ujazo ni ujazo wa maji katika ujazo maalumu wa udongo, unaopimwa kama idadi ya mita za ujazo za maji kwa mita za ujazo za udongo mkavu

> 🇺🇸 Kwa Wamarekani, kutokana na uthabiti wa vipimo hivi, vinaweza kupimwa kwa pauni badala ya kilogramu au futi za ujazo badala ya mita za ujazo.

Vihisi vya unyevu wa udongo hupima ukinzani wa umeme au uwezo wa kuhifadhi chaji - hali hii haitofautiani tu kutokana na unyevu wa udongo, bali pia aina ya udongo kwa kuwa viambato vilivyomo kwenye udongo vinaweza kubadilisha sifa zake za umeme. Inafaa vihisi virekebishwe - yaani kuchukua vipimo kutoka kwenye kihisi na kuvilinganisha na vipimo vilivyopatikana kwa kutumia mbinu ya kisayansi zaidi. Kwa mfano, maabara inaweza kukokotoa unyevu wa udongo kwa uzito kwa kutumia sampuli za sehemu mahususi ya shamba zilizochukuliwa mara chache kwa mwaka, na nambari hizi zikatumiwa kurekebisha kihisi, kwa kulinganisha usomaji wa kihisi na unyevu wa udongo kwa uzito.

![Grafu ya voltage dhidi ya kiwango cha unyevu wa udongo](../../../../../translated_images/sw/soil-moisture-to-voltage.df86d80cda158700.webp)

Grafu iliyo hapo juu inaonyesha jinsi ya kurekebisha kihisi . Voltage hurekodiwa kwa sampuli ya udongo ambayo kisha hupimwa maabara kwa kulinganisha uzito wake ikiwa na unyevu na uzito wake ikiwa kavu (kwa kupima uzito ikiwa na unyevu, kisha kuikausha kwenye oveni na kupima ikiwa kavu). Baada ya kuchukua vipimo vichache, vinaweza kuwekwa kwenye grafu na mstari ukachorwa kupitia alama hizo. Mstari huu unaweza kutumika kubadilisha usomaji wa kihisi cha unyevu wa udongo kilichochukuliwa na kifaa cha IoT kuwa vipimo halisi vya unyevu wa udongo.

💁 Kwa vihisi vya unyevu wa udongo vya kinzani, voltage huongezeka kadiri unyevu wa udongo unavyoongezeka. Kwa vihisi vya unyevu wa udongo vya uwezo wa kuhifadhi chaji, voltage hupungua kadiri unyevu wa udongo unavyoongezeka, kwa hiyo grafu za hivi zingeelekea chini, si juu.

![Thamani ya unyevu wa udongo iliyokadiriwa kwa kutumia grafu](../../../../../translated_images/sw/soil-moisture-to-voltage-with-reading.681cb3e1f8b68caf.webp)

Grafu iliyo hapo juu inaonyesha usomaji wa voltage kutoka kwa kihisi cha unyevu wa udongo, na kwa kufuata usomaji huo hadi kwenye mstari wa grafu, unyevu halisi wa udongo unaweza kukokotolewa.

Mbinu hii inamaanisha kuwa mkulima anahitaji tu kupata vipimo vichache vya maabara kwa shamba, kisha anaweza kutumia vifaa vya IoT kupima unyevu wa udongo - na hivyo kuharakisha sana muda unaohitajika kuchukua vipimo.

---

## 🚀 Changamoto

Vihisi vya unyevu wa udongo vya kinzani na vya uwezo wa kuhifadhi chaji vina tofauti kadhaa. Tofauti hizi ni zipi, na ni aina ipi (ikiwa ipo) inayofaa zaidi kwa mkulima kutumia? Je, jibu hili hubadilika kati ya nchi zinazoendelea na zilizoendelea?

## Jaribio la baada ya somo

[Jaribio la baada ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/12)

## Mapitio na kujisomea

Soma kuhusu maunzi na itifaki zinazotumiwa na vihisi na viamilishi:

* [Ukurasa wa GPIO kwenye Wikipedia](https://wikipedia.org/wiki/General-purpose_input/output)
* [Ukurasa wa UART kwenye Wikipedia](https://wikipedia.org/wiki/Universal_asynchronous_receiver-transmitter)
* [Ukurasa wa SPI kwenye Wikipedia](https://wikipedia.org/wiki/Serial_Peripheral_Interface)
* [Ukurasa wa I<sup>2</sup>C kwenye Wikipedia](https://wikipedia.org/wiki/I²C)
* [Ukurasa wa Zigbee kwenye Wikipedia](https://wikipedia.org/wiki/Zigbee)

## Kazi ya nyumbani

[Rekebisha kihisi chako](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->