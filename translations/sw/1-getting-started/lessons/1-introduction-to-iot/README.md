# Utangulizi wa IoT

![Muhtasari wa somo hili kwa sketchnote](../../../../../translated_images/sw/lesson-1.2606670fa61ee904.webp)

> Sketchnote ya [Nitya Narasimhan](https://github.com/nitya). Bofya picha ili uone toleo kubwa zaidi.

Somo hili lilifundishwa kama sehemu ya mfululizo wa [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) kutoka kwa [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Somo lilifundishwa kupitia video 2 — somo la saa 1 na kipindi cha maswali na majibu cha saa 1 kilichoingia kwa undani zaidi katika sehemu za somo na kujibu maswali.

[![Somo la 1: Utangulizi wa IoT](https://img.youtube.com/vi/bVFfcYh6UBw/0.jpg)](https://youtu.be/bVFfcYh6UBw)

[![Somo la 1: Utangulizi wa IoT - Kipindi cha maswali na majibu](https://img.youtube.com/vi/YI772q5v3yI/0.jpg)](https://youtu.be/YI772q5v3yI)

> 🎥 Bofya picha zilizo hapo juu ili kutazama video

## Jaribio la kabla ya somo

[Jaribio la kabla ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/1)

## Utangulizi

Somo hili linashughulikia baadhi ya mada za utangulizi kuhusu Mtandao wa Vitu, na litakusaidia kuanza kusanidi maunzi yako.

Katika somo hili tutashughulikia:

* [‘Mtandao wa Vitu’ ni nini?](#what-is-the-internet-of-things)
* [Vifaa vya IoT](#iot-devices)
* [Sanidi kifaa chako](#set-up-your-device)
* [Matumizi ya IoT](#applications-of-iot)
* [Mifano ya vifaa vya IoT ambavyo huenda unavyo karibu nawe](#examples-of-iot-devices-you-may-have-around-you)

## ‘Mtandao wa Vitu’ ni nini?

Neno ‘Mtandao wa Vitu’ lilibuniwa na [Kevin Ashton](https://wikipedia.org/wiki/Kevin_Ashton) mwaka 1999, likirejelea kuunganisha Intaneti na ulimwengu halisi kupitia vitambuzi. Tangu wakati huo, neno hilo limetumiwa kuelezea kifaa chochote kinachoingiliana na ulimwengu halisi unaokizunguka, ama kwa kukusanya data kutoka kwa vitambuzi au kwa kufanya vitendo katika ulimwengu halisi kupitia viwezeshaji (vifaa vinavyofanya jambo kama kuwasha swichi au taa ya LED), ambavyo kwa kawaida huunganishwa na vifaa vingine au Intaneti.

> **Vitambuzi** hukusanya taarifa kutoka ulimwenguni, kama vile kupima kasi, halijoto au eneo.
>
> **Viwezeshaji** hubadilisha ishara za umeme kuwa vitendo katika ulimwengu halisi, kama vile kuwasha swichi, kuwasha taa, kutoa sauti au kutuma ishara za udhibiti kwa maunzi mengine, kwa mfano, kuwasha soketi ya umeme.

IoT kama eneo la teknolojia ni zaidi ya vifaa tu — inajumuisha huduma za wingu zinazoweza kuchakata data ya vitambuzi au kutuma maombi kwa viwezeshaji vilivyounganishwa na vifaa vya IoT. Pia inajumuisha vifaa ambavyo havina au havihitaji muunganisho wa Intaneti, ambavyo mara nyingi huitwa vifaa vya ukingoni. Hivi ni vifaa vinavyoweza kuchakata na kuitikia data ya vitambuzi vyenyewe, kwa kawaida kwa kutumia miundo ya AI iliyofunzwa kwenye wingu.

IoT ni eneo la teknolojia linalokua kwa kasi. Inakadiriwa kuwa kufikia mwisho wa 2020, vifaa bilioni 30 vya IoT vilikuwa vimewekwa na kuunganishwa kwenye Intaneti. Kwa kuangalia siku zijazo, inakadiriwa kuwa kufikia 2025, vifaa vya IoT vitakuwa vinakusanya karibu zetabaiti 80 za data, au gigabaiti trilioni 80. Hiyo ni data nyingi!

![Grafu inayoonyesha idadi ya vifaa vya IoT vinavyotumika kwa muda, ikiongezeka kutoka chini ya bilioni 5 mwaka 2015 hadi zaidi ya bilioni 30 mwaka 2025](../../../../../images/connected-iot-devices.svg)

✅ Fanya utafiti kidogo: Ni kiasi gani cha data inayozalishwa na vifaa vya IoT hutumiwa kweli, na kiasi gani hupotea? Kwa nini data nyingi hivyo hupuuzwa?

Data hii ndiyo ufunguo wa mafanikio ya IoT. Ili uwe msanidi programu wa IoT aliyefanikiwa, unahitaji kuelewa data unayohitaji kukusanya, jinsi ya kuikusanya, jinsi ya kufanya maamuzi kutokana nayo, na jinsi ya kutumia maamuzi hayo kuingiliana na ulimwengu halisi inapohitajika.

## Vifaa vya IoT

Herufi **T** katika IoT inawakilisha **Things** — vifaa vinavyoingiliana na ulimwengu halisi unaovizunguka ama kwa kukusanya data kutoka kwa vitambuzi au kwa kufanya vitendo katika ulimwengu halisi kupitia viwezeshaji.

Vifaa vya matumizi ya uzalishaji au kibiashara, kama vile vifuatiliaji vya mazoezi ya mwili vya watumiaji au vidhibiti vya mashine za viwandani, kwa kawaida hutengenezwa mahususi. Vinatumia bodi za saketi zilizoundwa mahususi, na huenda hata vichakataji maalumu, vilivyoundwa kutimiza mahitaji ya kazi fulani, iwe ni kuwa vidogo vya kutosha kuvaliwa kwenye mkono au imara vya kutosha kufanya kazi katika mazingira ya kiwandani yenye joto kali, msongo mkubwa au mtikisiko mwingi.

Kama msanidi programu unayejifunza kuhusu IoT au unayounda mfano wa kifaa, utahitaji kuanza na kifaa cha mafunzo kwa wasanidi programu. Hivi ni vifaa vya IoT vya matumizi ya jumla vilivyoundwa kwa ajili ya wasanidi programu, mara nyingi vikiwa na vipengele ambavyo usingevipata kwenye kifaa cha uzalishaji, kama vile seti ya pini za nje za kuunganisha vitambuzi au viwezeshaji, maunzi ya kusaidia utatuzi wa hitilafu, au rasilimali za ziada ambazo zingeongeza gharama bila sababu wakati wa uzalishaji mkubwa.

Vifaa hivi vya mafunzo kwa wasanidi programu kwa kawaida viko katika makundi mawili — vidhibiti vidogo na kompyuta za bodi moja. Vitambulishwa hapa, na tutavieleza kwa undani zaidi katika somo linalofuata.

> 💁 Simu yako pia inaweza kuchukuliwa kuwa kifaa cha IoT cha matumizi ya jumla, chenye vitambuzi na viwezeshaji vilivyojengewa ndani, huku programu tofauti zikitumia vitambuzi na viwezeshaji hivyo kwa njia tofauti pamoja na huduma tofauti za wingu. Unaweza hata kupata mafunzo kadhaa ya IoT yanayotumia programu ya simu kama kifaa cha IoT.

### Vidhibiti vidogo

Kidhibiti kidogo (pia huitwa MCU, kifupi cha microcontroller unit) ni kompyuta ndogo inayojumuisha:

🧠 Kitengo kimoja au zaidi vya uchakataji mkuu (CPU) — ‘ubongo’ wa kidhibiti kidogo unaoendesha programu yako

💾 Kumbukumbu (RAM na kumbukumbu ya programu) — mahali ambapo programu, data na vigeu vyako huhifadhiwa

Ingizo linaloweza kuratibiwa/toleo (I/O) miunganisho — ya kuwasiliana na vifaa vya pembeni vya nje (vifaa vilivyounganishwa) kama vile vitambuzi na viwezeshaji

Vidhibiti vidogo kwa kawaida ni vifaa vya kompyuta vya gharama nafuu; bei ya wastani ya vile vinavyotumiwa katika maunzi maalumu imeshuka hadi karibu dola za Marekani$0.50, na baadhi ya vifaa hugharimu dola za Marekani 0.03 tu. Vifaa vya mafunzo kwa wasanidi programu vinaweza kuanzia bei ya chini kama dola za Marekani$4, na gharama huongezeka unapoongeza vipengele zaidi.$Kifaa cha mafunzo kwa wasanidi programu cha kidhibiti kidogo cha [Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html), kutoka kwa [Seeed studios](https://www.seeedstudio.com) chenye vitambuzi, viwezeshaji, WiFi na skrini hugharimu takriban dola za Marekani$30.

![Wio Terminal](../../../../../translated_images/sw/wio-terminal.b8299ee16587db9a.webp)

> 💁 Unapotafuta taarifa kuhusu vidhibiti vidogo kwenye Intaneti, kuwa mwangalifu unapotafuta neno **MCU** kwa kuwa matokeo mengi yatakuwa kuhusu Marvel Cinematic Universe, si vidhibiti vidogo.

Vidhibiti vidogo vimeundwa ili kupangiwa programu zinazofanya idadi ndogo ya kazi mahususi sana, badala ya kuwa kompyuta za matumizi ya jumla kama vile PC au Mac. Isipokuwa katika hali mahususi sana, huwezi kuunganisha skrini, kibodi na kipanya na kuvitumia kwa kazi za matumizi ya jumla.

Vifaa vya mafunzo kwa wasanidi programu vya vidhibiti vidogo kwa kawaida huja na vitambuzi na viwezeshaji vya ziada vilivyowekwa kwenye bodi. Bodi nyingi huwa na LED moja au zaidi unazoweza kuzipangia programu, pamoja na vifaa vingine kama vile soketi za kawaida za kuongeza vitambuzi au viwezeshaji zaidi kwa kutumia mifumo ya watengenezaji mbalimbali au vitambuzi vilivyojengewa ndani (kwa kawaida vile vinavyotumiwa sana zaidi, kama vile vitambuzi vya halijoto). Baadhi ya vidhibiti vidogo vina muunganisho wa pasiwaya uliojengewa ndani, kama vile Bluetooth au WiFi, au vina vidhibiti vidogo vya ziada kwenye bodi ili kuongeza muunganisho huu.

> 💁 Vidhibiti vidogo kwa kawaida hupangiwa programu kwa C/C++.

### Kompyuta za bodi moja

Kompyuta ya bodi moja ni kifaa kidogo cha kompyuta kilicho na vipengele vyote vya kompyuta kamili vilivyowekwa kwenye bodi moja ndogo. Vifaa hivi vina sifa zinazokaribiana na PC au Mac ya mezani au ya kompyuta mpakato, huendesha mfumo kamili wa uendeshaji, lakini ni vidogo, hutumia nishati kidogo na ni vya bei nafuu zaidi.

![Raspberry Pi 4](../../../../../translated_images/sw/raspberry-pi-4.fd4590d308c3d456.webp)

Raspberry Pi ni mojawapo ya kompyuta za bodi moja zinazotumiwa sana.

Kama vidhibiti vidogo, kompyuta za bodi moja zina CPU, kumbukumbu na pini za ingizo/na toleo, lakini zina vipengele vya ziada kama vile chipu ya michoro inayokuwezesha kuunganisha skrini, matokeo ya sauti na milango ya USB ya kuunganisha kibodi, vipanya na vifaa vingine vya kawaida vya USB kama vile kamera za wavuti au hifadhi za nje. Programu huhifadhiwa kwenye kadi za SD au diski kuu pamoja na mfumo wa uendeshaji, badala ya kuhifadhiwa kwenye chipu ya kumbukumbu iliyojengewa ndani ya bodi.

> 🎓 Unaweza kufikiria kompyuta ya bodi moja kama toleo dogo na la bei nafuu la PC au Mac unayosoma makala haya kwayo, likiwa na nyongeza ya pini za GPIO (ingizo la matumizi ya jumla/na toleo) za kuingiliana na vitambuzi na viwezeshaji.

Kompyuta za bodi moja ni kompyuta kamili zenye vipengele vyote, kwa hivyo zinaweza kupangiwa programu kwa lugha yoyote. Vifaa vya IoT kwa kawaida hupangiwa programu kwa Python.

### Chaguo za maunzi kwa masomo yaliyosalia

Masomo yote yanayofuata yana kazi zinazotumia kifaa cha IoT kuingiliana na ulimwengu halisi na kuwasiliana na wingu. Kila somo linaunga mkono chaguo 3 za vifaa — Arduino (kwa kutumia Seeed Studios Wio Terminal), au kompyuta ya bodi moja, ambayo inaweza kuwa kifaa halisi (Raspberry Pi 4) au kompyuta pepe ya bodi moja inayoendeshwa kwenye PC au Mac yako.

Unaweza kusoma kuhusu maunzi yanayohitajika kukamilisha kazi zote katika [mwongozo wa maunzi](../../../hardware.md).

> 💁 Huhitaji kununua maunzi yoyote ya IoT ili kukamilisha kazi hizi; unaweza kufanya kila kitu kwa kutumia kompyuta pepe ya bodi moja.

Chaguo la maunzi unalofanya ni juu yako — linategemea kile ulicho nacho nyumbani au shuleni kwako, na lugha ya programu unayoijua au unayopanga kujifunza. Aina zote mbili za maunzi zitatumia mfumo sawa wa vitambuzi, kwa hivyo ukianza na moja, unaweza kubadili na kutumia nyingine bila kubadilisha vifaa vingi. Kompyuta pepe ya bodi moja itakupa uzoefu sawa na kujifunza kwenye Raspberry Pi, huku sehemu kubwa ya msimbo ikiweza kuhamishiwa kwenye Pi ikiwa hatimaye utapata kifaa na vitambuzi.

### Kifaa cha mafunzo kwa wasanidi programu cha Arduino

Ikiwa ungependa kujifunza uundaji wa vidhibiti vidogo, unaweza kukamilisha kazi kwa kutumia kifaa cha Arduino. Utahitaji kuelewa misingi ya programu za C/na C++, kwa kuwa masomo yatafundisha tu msimbo unaohusiana na mfumo wa Arduino, vitambuzi na viwezeshaji vinavyotumiwa, pamoja na maktaba zinazowasiliana na wingu.

Kazi zitatumia [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn) pamoja na [kiendelezi cha PlatformIO cha uundaji wa programu za vidhibiti vidogo](https://platformio.org). Unaweza pia kutumia Arduino IDE ikiwa una uzoefu na zana hii, kwani maelekezo hayatolewi.

### Kifaa cha mafunzo kwa wasanidi programu cha kompyuta ya bodi moja

Ikiwa ungependa kujifunza uundaji wa IoT kwa kutumia kompyuta za bodi moja, unaweza kukamilisha kazi kwa kutumia Raspberry Pi au kifaa pepe kinachoendeshwa kwenye PC au Mac yako.

Utahitaji kuelewa misingi ya programu za Python, kwa kuwa masomo yatafundisha tu msimbo unaohusiana na vitambuzi na viwezeshaji vinavyotumiwa, pamoja na maktaba zinazowasiliana na wingu.

> 💁 Ikiwa ungependa kujifunza kuandika msimbo kwa Python, tazama mfululizo huu wa video:
>
> * [Python kwa wanaoanza](https://channel9.msdn.com/Series/Intro-to-Python-Development?WT.mc_id=academic-17441-jabenn)
> * [Python zaidi kwa wanaoanza](https://channel9.msdn.com/Series/More-Python-for-Beginners?WT.mc_id=academic-7372-jabenn)

Kazi zitatumia [Visual Studio Code](https://code.visualstudio.com/?WT.mc_id=academic-17441-jabenn).

Ikiwa unatumia Raspberry Pi, unaweza kuiendesha kwa kutumia toleo kamili la eneo-kazi la Raspberry Pi OS, na kufanya kazi zote za kuandika msimbo moja kwa moja kwenye Pi kwa kutumia [toleo la VS Code la Raspberry Pi OS](https://code.visualstudio.com/docs/setup/raspberry-pi?WT.mc_id=academic-17441-jabenn), au kuiendesha Pi bila skrini, kibodi na kipanya kisha uandike msimbo kutoka kwenye PC au Mac yako kwa kutumia VS Code pamoja na [kiendelezi cha Remote SSH](https://code.visualstudio.com/docs/remote/ssh?WT.mc_id=academic-17441-jabenn) kinachokuwezesha kuunganisha kwenye Pi yako na kuhariri, kutatua hitilafu na kuendesha msimbo kana kwamba unafanya kazi moja kwa moja kwenye Pi.

Ukichagua kutumia kifaa pepe, utaandika msimbo moja kwa moja kwenye kompyuta yako. Badala ya kufikia vitambuzi na viwezeshaji, utatumia zana kuiga maunzi haya, kutoa thamani za vitambuzi unazoweza kubainisha na kuonyesha matokeo ya viwezeshaji kwenye skrini.

## Sanidi kifaa chako

Kabla ya kuanza kupanga programu ya kifaa chako cha IoT, utahitaji kufanya maandalizi machache. Fuata maelekezo yanayofaa hapa chini kulingana na kifaa utakachotumia.

> 💁 Ikiwa bado huna kifaa, rejelea [mwongozo wa maunzi](../../../hardware.md) ili kukusaidia kuamua kifaa utakachotumia na maunzi ya ziada unayohitaji kununua. Huhitaji kununua maunzi, kwa kuwa miradi yote inaweza kuendeshwa kwa kutumia maunzi pepe.

Maelekezo haya yanajumuisha viungo vya tovuti za wahusika wengine zilizoundwa na watengenezaji wa maunzi au zana utakazotumia. Hii inahakikisha kuwa unatumia maelekezo yaliyosasishwa zaidi kuhusu zana na maunzi mbalimbali.

Fuata mwongozo unaofaa ili kusanidi kifaa chako na kukamilisha mradi wa ‘Hello World’. Hii itakuwa hatua ya kwanza ya kuunda taa ya usiku ya IoT katika masomo 4 ya sehemu hii ya kuanza.

* [Arduino - Wio Terminal](wio-terminal.md)
* [Kompyuta ya bodi moja - Raspberry Pi](pi.md)
* [Kompyuta ya bodi moja - Kifaa pepe](virtual-device.md)

✅ Utatumia VS Code kwa Arduino na kompyuta za bodi moja. Ikiwa hujawahi kuitumia, soma zaidi kuihusu kwenye [tovuti ya VS Code](https://code.visualstudio.com?WT.mc_id=academic-17441-jabenn)

## Matumizi ya IoT

IoT inajumuisha matumizi mengi sana, katika makundi machache mapana:

* IoT ya watumiaji
* IoT ya biashara
* IoT ya viwandani
* IoT ya miundombinu

✅ Fanya utafiti kidogo: Kwa kila eneo lililoelezwa hapa chini, tafuta mfano mmoja mahususi ambao haujatajwa kwenye maandishi.

### IoT ya watumiaji

IoT ya watumiaji inahusu vifaa vya IoT ambavyo watumiaji hununua na kutumia nyumbani. Baadhi ya vifaa hivi vina manufaa makubwa, kama vile spika mahiri, mifumo mahiri ya kupasha nyumba joto na visafishaji vya sakafu vya roboti. Vingine vina manufaa yanayotiliwa shaka, kama vile bomba zinazodhibitiwa kwa sauti, ambazo haziwezi kuzimwa kwa sauti kwa sababu sauti ya maji yanayotiririka hufanya amri isisikike.

Vifaa vya IoT vya watumiaji vinawawezesha watu kufanya mengi zaidi katika mazingira yao, hasa watu bilioni 1 wenye ulemavu. Visafishaji vya sakafu vya roboti vinaweza kuwasaidia watu wenye matatizo ya kutembea ambao hawawezi kujisafishia sakafu. Oveni zinazodhibitiwa kwa sauti huwawezesha watu wenye uoni hafifu au udhibiti mdogo wa misuli kuwasha oveni zao kwa kutumia sauti pekee. Vifuatiliaji vya afya vinaweza kuwawezesha wagonjwa kufuatilia magonjwa sugu wenyewe, kwa kupata masasisho ya mara kwa mara na yenye maelezo zaidi kuhusu hali zao. Vifaa hivi vinazidi kuenea sana hivi kwamba hata watoto wadogo wanavitumia katika maisha yao ya kila siku. Kwa mfano, wanafunzi waliokuwa wakisoma kwa njia ya mtandao wakati wa janga la COVID waliweka vipima muda kwenye vifaa mahiri vya nyumbani ili kufuatilia kazi zao za shule, au kuweka kengele za kuwakumbusha kuhusu vipindi vya darasani vilivyokuwa vikikaribia.

✅ Una vifaa gani vya IoT vya watumiaji mwilini mwako au nyumbani kwako?

### IoT ya kibiashara

IoT ya kibiashara inahusu matumizi ya IoT kazini. Ofisini, huenda kukawa na vihisi vya watu waliopo na vitambua mwendo vinavyodhibiti taa na mfumo wa kupasha joto, ili taa na joto vitumike tu inapohitajika, na hivyo kupunguza gharama na utoaji wa hewa ya kaboni. Kiwandani, vifaa vya IoT vinaweza kufuatilia hatari za usalama, kama vile wafanyakazi kutovaa kofia ngumu au kelele kufikia viwango vya hatari. Katika maduka ya rejareja, vifaa vya IoT vinaweza kupima halijoto ya sehemu za kuhifadhia vitu baridi na kumjulisha mwenye duka ikiwa friji au friza iko nje ya kiwango kinachohitajika cha halijoto. Vinaweza pia kufuatilia bidhaa kwenye rafu ili kuwaelekeza wafanyakazi kujaza tena bidhaa zilizouzwa. Sekta ya uchukuzi inazidi kutegemea IoT kufuatilia mahali magari yalipo, kurekodi umbali wa safari barabarani kwa ajili ya kutoza ada za matumizi ya barabara, kufuatilia saa za kazi za madereva na uzingatiaji wa mapumziko, au kuwajulisha wafanyakazi gari linapokaribia kituo ili wajitayarishe kulipakia au kulishusha.

✅ Kuna vifaa gani vya IoT vya kibiashara shuleni au kazini kwako?

### IoT ya viwandani (IIoT)

IoT ya viwandani, au IIoT, ni matumizi ya vifaa vya IoT kudhibiti na kusimamia mashine kwa kiwango kikubwa. Hii inajumuisha matumizi mengi mbalimbali, kuanzia viwandani hadi kilimo cha kidijitali.

Viwanda hutumia vifaa vya IoT kwa njia nyingi tofauti. Mashine zinaweza kufuatiliwa kwa kutumia vihisi vingi vinavyopima mambo kama vile halijoto, mtetemo na kasi ya mzunguko. Kisha data hii inaweza kufuatiliwa ili mashine izimwe ikizidi viwango fulani vinavyokubalika—kwa mfano, mashine inapopata joto kupita kiasi huzimwa. Data hii pia inaweza kukusanywa na kuchanganuliwa baada ya muda ili kufanya matengenezo ya ubashiri. Katika mbinu hii, modeli za AI huchunguza data iliyokusanywa kabla ya hitilafu kutokea, na kuitumia kutabiri hitilafu nyingine kabla hazijatokea.

Kilimo cha kidijitali ni muhimu ili sayari iweze kulisha idadi ya watu inayoongezeka, hasa watu bilioni 2 katika kaya milioni 500 wanaojikimu kwa [kilimo cha kujikimu](https://wikipedia.org/wiki/Subsistence_agriculture). Kilimo cha kidijitali kinaweza kutumia vihisi vichache vya bei ya dola moja moja hadi mifumo mikubwa ya kibiashara. Mkulima anaweza kuanza kwa kufuatilia halijoto na kutumia [siku za nyuzi-joto za ukuaji](https://wikipedia.org/wiki/Growing_degree-day) kutabiri wakati zao litakuwa tayari kuvunwa. Wanaweza kuunganisha ufuatiliaji wa unyevunyevu wa udongo na mifumo ya umwagiliaji ya kiotomatiki ili mimea ipate maji ya kutosha, lakini si zaidi ya yanayohitajika, kuhakikisha mazao hayakauki bila kupoteza maji. Wakulima wanazidi kupanua matumizi haya kwa kutumia ndege zisizo na rubani, data za setilaiti na AI kufuatilia ukuaji wa mazao, magonjwa na ubora wa udongo katika maeneo makubwa ya mashamba.

✅ Ni vifaa gani vingine vya IoT vinavyoweza kuwasaidia wakulima?

### IoT ya miundombinu

IoT ya miundombinu ni ufuatiliaji na udhibiti wa miundombinu ya eneo husika na ya dunia nzima ambayo watu huitumia kila siku.

[Miji mahiri](https://wikipedia.org/wiki/Smart_city) ni maeneo ya mijini yanayotumia vifaa vya IoT kukusanya data kuhusu jiji na kuitumia kuboresha uendeshaji wa jiji. Kwa kawaida, miji hii huendeshwa kwa ushirikiano kati ya serikali za mitaa, wasomi na biashara za eneo husika. Hufuatilia na kudhibiti mambo mbalimbali, kuanzia usafiri hadi maegesho na uchafuzi wa mazingira. Kwa mfano, mjini Copenhagen, Denmark, uchafuzi wa hewa ni suala muhimu kwa wakazi wa eneo hilo. Kwa hiyo, hupimwa na data hiyo hutumiwa kutoa taarifa kuhusu njia safi zaidi za kuendesha baiskeli na kukimbia.

[Gridi mahiri za umeme](https://wikipedia.org/wiki/Smart_grid) hutoa uchanganuzi bora zaidi wa mahitaji ya umeme kwa kukusanya data ya matumizi katika kiwango cha kila nyumba. Data hii inaweza kusaidia maamuzi katika ngazi ya nchi, ikiwemo mahali pa kujenga vituo vipya vya kuzalisha umeme, na katika ngazi ya mtu binafsi kwa kuwapa watumiaji taarifa kuhusu kiasi cha umeme wanachotumia, wakati wanapokitumia, na hata mapendekezo ya kupunguza gharama, kama vile kuchaji magari ya umeme usiku.

✅ Ikiwa ungeweza kuongeza vifaa vya IoT vya kupima kitu chochote mahali unapoishi, ungepima nini?

## Mifano ya vifaa vya IoT vinavyoweza kuwa karibu nawe

Utashangazwa na idadi ya vifaa vya IoT vilivyo karibu nawe. Ninaandika haya nikiwa nyumbani, na nina vifaa vifuatavyo vilivyounganishwa kwenye Intaneti vyenye vipengele mahiri kama vile kudhibitiwa kupitia programu au kwa sauti, au uwezo wa kunitumia data kupitia simu yangu:

* Spika mahiri kadhaa
* Friji, mashine ya kuosha vyombo, oveni na microwave
* Kifuatiliaji cha matumizi ya umeme kwa paneli za sola
* Plagi mahiri
* Kengele ya mlangoni yenye kamera na kamera za usalama
* Kidhibiti mahiri cha halijoto chenye vihisi mahiri kadhaa vya vyumba
* Kifaa cha kufungua mlango wa gereji
* Mifumo ya burudani ya nyumbani na televisheni zinazodhibitiwa kwa sauti
* Taa
* Vifuatiliaji vya mazoezi ya mwili na afya

Aina zote hizi za vifaa zina vihisi na/au viamilishi, na huwasiliana na Intaneti. Ninaweza kutumia simu yangu kujua ikiwa mlango wa gereji yangu uko wazi, na kumwomba spika yangu mahiri aufunge. Ninaweza hata kuweka kipima muda ili ikiwa bado uko wazi usiku, ujifunge wenyewe. Kengele ya mlangoni inapolia, ninaweza kutumia simu yangu kuona aliye hapo popote nilipo duniani, na kuzungumza naye kupitia spika na maikrofoni iliyojengewa ndani ya kengele ya mlangoni. Ninaweza kufuatilia kiwango cha glukosi kwenye damu yangu, mapigo ya moyo na mifumo ya usingizi, na kutafuta mifumo katika data ili kuboresha afya yangu. Ninaweza kudhibiti taa zangu kupitia wingu, kisha kuketi gizani muunganisho wangu wa Intaneti unapokatika.

---

## 🚀 Changamoto

Orodhesha vifaa vingi vya IoT uwezavyo vilivyo nyumbani, shuleni au kazini kwako—huenda vipo vingi zaidi ya unavyodhani!

## Maswali ya baada ya somo

[Maswali ya baada ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/2)

## Mapitio na kujisomea

Soma kuhusu manufaa na kushindwa kwa miradi ya IoT ya watumiaji. Tafuta makala kwenye tovuti za habari kuhusu hali ambazo mambo yalienda mrama, kama vile masuala ya faragha, matatizo ya vifaa au matatizo yaliyosababishwa na ukosefu wa muunganisho.

Baadhi ya mifano:

* Angalia akaunti ya Twitter ya **[Internet of Sh*t](https://twitter.com/internetofshit)** *(onyo: lugha chafu)* kwa mifano mizuri ya kushindwa kwa IoT ya watumiaji.
* [c|net - Apple Watch yangu iliokoa maisha yangu: watu 5 wasimulia visa vyao](https://www.cnet.com/news/apple-watch-lifesaving-health-features-read-5-peoples-stories/)
* [c|net - Fundi wa ADT akiri kosa la kupeleleza mipasho ya kamera za wateja kwa miaka mingi](https://www.cnet.com/news/adt-home-security-technician-pleads-guilty-to-spying-on-customer-camera-feeds-for-years/) *(onyo: upelelezi wa kingono bila ridhaa)*

## Kazi ya mradi

[Chunguza mradi wa IoT](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->