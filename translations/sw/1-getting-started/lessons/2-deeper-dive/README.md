# Uchambuzi wa kina zaidi wa IoT

![Muhtasari wa somo hili kwa michoro](../../../../../translated_images/sw/lesson-2.324b0580d620c25e.webp)

> Michoro ya somo na [Nitya Narasimhan](https://github.com/nitya). Bofya picha ili kuona toleo kubwa zaidi.

Somo hili lilifundishwa kama sehemu ya mfululizo wa [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) wa [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Somo lilifundishwa katika video 2 — somo la saa 1 na kipindi cha saa 1 cha maswali na majibu kilichochunguza kwa kina zaidi sehemu za somo na kujibu maswali.

[![Somo la 2: Uchambuzi wa kina zaidi wa IoT](https://img.youtube.com/vi/t0SySWw3z9M/0.jpg)](https://youtu.be/t0SySWw3z9M)

[![Somo la 2: Uchambuzi wa kina zaidi wa IoT — kipindi cha maswali na majibu](https://img.youtube.com/vi/tTZYf9EST1E/0.jpg)](https://youtu.be/tTZYf9EST1E)

> 🎥 Bofya picha zilizo hapo juu ili kutazama video

## Jaribio la kabla ya somo

[Jaribio la kabla ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/3)

## Utangulizi

Somo hili linachunguza kwa kina zaidi baadhi ya dhana zilizojadiliwa katika somo lililopita.

Katika somo hili tutajadili:

* [Vipengele vya programu ya IoT](#components-of-an-iot-application)
* [Uchambuzi wa kina zaidi wa vidhibiti vidogo](#deeper-dive-into-microcontrollers)
* [Uchambuzi wa kina zaidi wa kompyuta za bodi moja](#deeper-dive-into-single-board-computers)

## Vipengele vya programu ya IoT

Vipengele viwili vya programu ya IoT ni *Intaneti* na *kitu*. Hebu tuangalie vipengele hivi viwili kwa undani zaidi.

### Kitu

![Raspberry Pi 4](../../../../../translated_images/sw/raspberry-pi-4.fd4590d308c3d456.webp)

Sehemu ya **Kitu** ya IoT inarejelea kifaa kinachoweza kuingiliana na ulimwengu halisi. Kwa kawaida vifaa hivi ni kompyuta ndogo za bei nafuu, zinazofanya kazi kwa kasi ndogo na kutumia nishati kidogo — kwa mfano, vidhibiti vidogo rahisi vyenye RAM ya kilobaiti (tofauti na gigabaiti kwenye PC) vinavyofanya kazi kwa megahertz mia chache tu (tofauti na gigahertz kwenye PC), lakini wakati mwingine hutumia nishati kidogo kiasi kwamba vinaweza kufanya kazi kwa wiki, miezi au hata miaka kwa kutumia betri.

Vifaa hivi huingiliana na ulimwengu halisi, ama kwa kutumia vitambuzi kukusanya data kutoka mazingira yake, au kwa kudhibiti matokeo au vitendaji ili kufanya mabadiliko ya kimwili. Mfano wa kawaida ni kidhibiti joto mahiri — kifaa chenye kitambuzi cha halijoto, njia ya kuweka halijoto inayotakiwa kama vile kitufe cha kuzungusha au skrini ya kugusa, na muunganisho wa mfumo wa kupasha au kupooza unaoweza kuwashwa halijoto inayotambuliwa ikiwa nje ya kiwango kinachotakiwa. Kitambuzi cha halijoto hutambua kuwa chumba kina baridi sana, na kitendaji huwasha mfumo wa kupasha joto.

![Mchoro unaoonyesha halijoto na kitufe cha kuzungusha kama pembejeo za kifaa cha IoT, na udhibiti wa hita kama matokeo](../../../../../translated_images/sw/basic-thermostat.a923217fd1f37e5a.webp)

Kuna aina nyingi sana za vitu vinavyoweza kutumika kama vifaa vya IoT, kuanzia maunzi maalumu yanayotambua jambo moja hadi vifaa vya matumizi ya jumla, hata simu yako mahiri! Simu mahiri inaweza kutumia vitambuzi kutambua mazingira yake na vitendaji kuingiliana na ulimwengu — kwa mfano, kutumia kitambuzi cha GPS kutambua mahali ulipo na spika kukupa maelekezo ya njia ya kuelekea unakoenda.

✅ Fikiria mifumo mingine uliyo nayo inayosoma data kutoka kwa kitambuzi na kuitumia kufanya maamuzi. Mfano mmoja ni kidhibiti joto cha oveni. Je, unaweza kupata mifano mingine?

### Intaneti

Upande wa **Intaneti** wa programu ya IoT unajumuisha programu ambazo kifaa cha IoT kinaweza kuunganishwa nazo ili kutuma na kupokea data, pamoja na programu nyingine zinazoweza kuchakata data kutoka kwa kifaa cha IoT na kusaidia kuamua maombi ya kutuma kwa vitendaji vya vifaa vya IoT.

Mpangilio mmoja wa kawaida ungekuwa na aina fulani ya huduma ya wingu ambayo kifaa cha IoT huunganisha nayo. Huduma hii ya wingu hushughulikia mambo kama vile usalama, kupokea ujumbe kutoka kwa kifaa cha IoT na kutuma ujumbe tena kwa kifaa hicho. Kisha huduma hii ya wingu huunganisha na programu nyingine zinazoweza kuchakata au kuhifadhi data ya vitambuzi, au kutumia data ya vitambuzi pamoja na data kutoka mifumo mingine kufanya maamuzi.

Vifaa pia haviunganishwi moja kwa moja kwenye Intaneti kila wakati kupitia WiFi au miunganisho ya waya. Baadhi ya vifaa hutumia mtandao wa matundu kuwasiliana kupitia teknolojia kama vile Bluetooth, vikijiunganisha kupitia kifaa kitovu chenye muunganisho wa Intaneti.

Katika mfano wa kidhibiti joto mahiri, kidhibiti joto kingeunganishwa kwa kutumia WiFi ya nyumbani na huduma ya wingu inayoendeshwa kwenye wingu. Kingetuma data ya halijoto kwa huduma hii ya wingu, kisha data hiyo ingeandikwa kwenye hifadhidata fulani ili mwenye nyumba aweze kuangalia halijoto ya sasa na ya awali kwa kutumia programu ya simu. Huduma nyingine kwenye wingu ingejua halijoto anayotaka mwenye nyumba na kutuma ujumbe kwa kifaa cha IoT kupitia huduma ya wingu, ikiuelekeza mfumo wa kupasha joto uwashe au uzime.

![Mchoro unaoonyesha halijoto na kitufe cha kuzungusha kama pembejeo za kifaa cha IoT, kifaa cha IoT kikiwa na mawasiliano ya pande mbili na wingu, ambalo nalo lina mawasiliano ya pande mbili na simu, na udhibiti wa hita kama matokeo kutoka kwa kifaa cha IoT](../../../../../translated_images/sw/mobile-controlled-thermostat.4a994010473d8d6a.webp)

Toleo mahiri zaidi lingeweza kutumia AI kwenye wingu pamoja na data kutoka kwa vitambuzi vingine vilivyounganishwa na vifaa vingine vya IoT, kama vile vitambuzi vya uwepo vinavyotambua vyumba vinavyotumika, na pia data kama vile hali ya hewa na hata kalenda yako, ili kufanya maamuzi kuhusu jinsi ya kuweka halijoto kwa njia mahiri. Kwa mfano, lingeweza kuzima mfumo wako wa kupasha joto likisoma kwenye kalenda yako kuwa uko likizoni, au kuzima mfumo wa kupasha joto katika chumba kimoja baada ya kingine kulingana na vyumba unavyotumia, likijifunza kutokana na data ili kuwa sahihi zaidi kadiri muda unavyopita.

![Mchoro unaoonyesha vitambuzi vingi vya halijoto na kitufe cha kuzungusha kama pembejeo za kifaa cha IoT, kifaa cha IoT kikiwa na mawasiliano ya pande mbili na wingu, ambalo nalo lina mawasiliano ya pande mbili na simu, kalenda na huduma ya hali ya hewa, na udhibiti wa hita kama matokeo kutoka kwa kifaa cha IoT](../../../../../translated_images/sw/smarter-thermostat.a75855f15d2d9e63.webp)

✅ Ni data gani nyingine inayoweza kusaidia kufanya kidhibiti joto kilichounganishwa kwenye Intaneti kiwe mahiri zaidi?

### IoT kwenye ukingo wa mtandao

Ingawa herufi I katika IoT inasimamia Intaneti, vifaa hivi si lazima viunganishwe kwenye Intaneti. Katika baadhi ya hali, vifaa vinaweza kuunganishwa na vifaa vya 'ukingo' — vifaa vya lango vinavyoendeshwa kwenye mtandao wako wa ndani, hivyo unaweza kuchakata data bila kutuma ombi kupitia Intaneti. Hii inaweza kuwa haraka zaidi unapokuwa na data nyingi au muunganisho wa Intaneti wa polepole, hukuwezesha kufanya kazi nje ya mtandao pale ambapo muunganisho wa Intaneti hauwezekani, kama vile kwenye meli au eneo la maafa wakati wa kukabiliana na janga la kibinadamu, na hukuwezesha kuweka data yako faraghani. Baadhi ya vifaa huwa na msimbo wa kuchakata data ulioundwa kwa kutumia zana za wingu na kuendesha msimbo huo ndani ya kifaa ili kukusanya data na kuitikia bila kutumia muunganisho wa Intaneti kufanya uamuzi.

Mfano mmoja ni kifaa mahiri cha nyumbani kama Apple HomePod, Amazon Alexa au Google Home, ambacho kitasikiliza sauti yako kwa kutumia modeli za AI zilizofunzwa kwenye wingu lakini zinazoendeshwa ndani ya kifaa. Vifaa hivi 'huamka' neno au kifungu fulani kinaposemwa, na ndipo tu hutuma sauti yako kupitia Intaneti ili ichakatwe. Kifaa huacha kutuma sauti wakati unaofaa, kama vile kinapotambua kuwa umesitisha kuzungumza. Kila kitu unachosema kabla ya kukiamsha kifaa kwa neno la kuamsha, na kila kitu unachosema baada ya kifaa kuacha kusikiliza, hakitatumwa kupitia Intaneti kwa mtoa huduma wa kifaa, na kwa hiyo kitabaki faraghani.

✅ Fikiria hali nyingine ambapo faragha ni muhimu, hivyo uchakataji wa data ungefaa kufanywa kwenye ukingo wa mtandao badala ya kwenye wingu. Kidokezo: fikiria vifaa vya IoT vyenye kamera au vifaa vingine vya kunasa picha.

### Usalama wa IoT

Katika muunganisho wowote wa Intaneti, usalama ni jambo muhimu la kuzingatia. Kuna utani wa zamani kwamba 'S katika IoT inasimamia Usalama' — hakuna 'S' katika IoT, ikimaanisha kuwa si salama.

Vifaa vya IoT huunganishwa na huduma ya wingu, kwa hiyo usalama wake hauwezi kuzidi usalama wa huduma hiyo ya wingu — ikiwa huduma yako ya wingu inaruhusu kifaa chochote kuunganishwa, data hasidi inaweza kutumwa au mashambulizi ya virusi yanaweza kutokea. Hili linaweza kuwa na matokeo halisi kabisa, kwani vifaa vya IoT huingiliana na kudhibiti vifaa vingine. Kwa mfano, [mdudu wa Stuxnet](https://wikipedia.org/wiki/Stuxnet) ulidhibiti vali katika mitambo ya kusokota ili kuiharibu. Wadukuzi pia wametumia fursa ya [usalama duni kupata ufikiaji wa vifaa vya kufuatilia watoto](https://www.npr.org/sections/thetwo-way/2018/06/05/617196788/s-c-mom-says-baby-monitor-was-hacked-experts-say-many-devices-are-vulnerable) na vifaa vingine vya uangalizi wa nyumbani.

> 💁 Wakati mwingine vifaa vya IoT na vifaa vya ukingo huendeshwa kwenye mtandao ambao umetengwa kabisa na Intaneti ili kuweka data faraghani na salama. Hali hii inajulikana kama [kutenganisha mtandao kimwili](https://wikipedia.org/wiki/Air_gap_(networking)).

## Uchambuzi wa kina zaidi wa vidhibiti vidogo

Katika somo lililopita, tulitambulisha vidhibiti vidogo. Sasa tuviangalie kwa undani zaidi.

### CPU

CPU ndiyo 'ubongo' wa kidhibiti kidogo. Ni kichakataji kinachoendesha msimbo wako na kinaweza kutuma na kupokea data kutoka kwa vifaa vyovyote vilivyounganishwa. CPU zinaweza kuwa na kiini kimoja au zaidi — yaani, CPU moja au zaidi zinazoweza kufanya kazi pamoja kuendesha msimbo wako.

CPU hutegemea saa inayopiga mamilioni au mabilioni ya mara kwa sekunde. Kila mpigo, au mzunguko, husawazisha vitendo vinavyoweza kufanywa na CPU. Kwa kila mpigo, CPU inaweza kutekeleza agizo kutoka kwenye programu, kama vile kupata data kutoka kwa kifaa cha nje au kufanya hesabu ya kihisabati. Mzunguko huu wa kawaida huruhusu vitendo vyote kukamilishwa kabla ya agizo linalofuata kuchakatwa.

Kadiri mzunguko wa saa unavyokuwa wa haraka, ndivyo maagizo mengi zaidi yanavyoweza kuchakatwa kwa kila sekunde, na kwa hiyo CPU huwa na kasi zaidi. Kasi za CPU hupimwa kwa [Hertz (Hz)](https://wikipedia.org/wiki/Hertz), kipimo sanifu ambapo 1 Hz humaanisha mzunguko mmoja au mpigo mmoja wa saa kwa sekunde.

> 🎓 Kasi za CPU mara nyingi huonyeshwa kwa MHz au GHz. 1MHz ni Hz milioni 1, na 1GHz ni Hz bilioni 1.

> 💁 CPU hutekeleza programu kwa kutumia mzunguko wa [kuchukua-agizo-kulifasiri-kulitekeleza](https://wikipedia.org/wiki/Instruction_cycle). Kwa kila mpigo wa saa, CPU huchukua agizo linalofuata kutoka kwenye kumbukumbu, hulifasiri, kisha hulitekeleza, kwa mfano kwa kutumia kitengo cha mantiki ya hesabu (ALU) kujumlisha namba 2. Baadhi ya utekelezaji huchukua mipigo mingi kukamilika, kwa hiyo mzunguko unaofuata utaanza kwenye mpigo unaofuata baada ya agizo kukamilika.

![Mizunguko ya kuchukua, kufasiri na kutekeleza ikionyesha hatua ya kuchukua ikipata agizo kutoka kwenye programu iliyohifadhiwa kwenye RAM, kisha kulifasiri na kulitekeleza kwenye CPU](../../../../../translated_images/sw/fetch-decode-execute.2fd6f150f6280392.webp)

Vidhibiti vidogo vina kasi za saa zilizo chini sana kuliko kompyuta za mezani au mpakato, na hata kuliko simu mahiri nyingi. Kwa mfano, Wio Terminal ina CPU inayofanya kazi kwa 120MHz, au mizunguko 120,000,000 kwa sekunde.

✅ PC au Mac ya kawaida ina CPU yenye viini vingi vinavyofanya kazi kwa Gigahertz nyingi, yaani saa hupiga mabilioni ya mara kwa sekunde. Tafuta kasi ya saa ya kompyuta yako na ulinganishe ni mara ngapi ina kasi zaidi ya Wio Terminal.

Kila mzunguko wa saa hutumia nishati na kutoa joto. Kadiri mipigo inavyokuwa ya haraka, ndivyo nishati inayotumika na joto linalotolewa vinavyoongezeka. PC zina vipooza-joto na feni za kuondoa joto; bila hivyo zingepata joto kupita kiasi na kuzimika ndani ya sekunde chache. Vidhibiti vidogo mara nyingi havina hivyo kwa sababu hutoa joto kidogo na kwa hiyo hufanya kazi kwa kasi ndogo zaidi. PC hutumia umeme wa njia kuu au betri kubwa zinazodumu kwa saa chache, ilhali vidhibiti vidogo vinaweza kufanya kazi kwa siku, miezi au hata miaka kwa kutumia betri ndogo. Vidhibiti vidogo vinaweza pia kuwa na viini vinavyofanya kazi kwa kasi tofauti, na kubadili hadi viini vya kasi ndogo vinavyotumia nishati kidogo mahitaji ya CPU yanapokuwa chini ili kupunguza matumizi ya nishati.

> 💁 Baadhi ya PC na Mac zinaanza kutumia mchanganyiko huo huo wa viini vya kasi kubwa vinavyotumia nishati nyingi na viini vya kasi ndogo vinavyotumia nishati kidogo, vikibadilisha hali ili kuhifadhi chaji ya betri. Kwa mfano, chipu ya M1 katika kompyuta mpakato za Apple za hivi karibuni inaweza kubadilisha kati ya viini 4 vya utendaji na viini 4 vya ufanisi ili kuboresha muda wa matumizi ya betri au kasi kulingana na kazi inayotekelezwa.

✅ Fanya utafiti kidogo: Soma kuhusu CPU katika [makala ya CPU kwenye Wikipedia](https://wikipedia.org/wiki/Central_processing_unit)

#### Kazi

Chunguza Wio Terminal.

Ikiwa unatumia Wio Terminal kwa masomo haya, jaribu kutafuta CPU. Tafuta sehemu ya *Muhtasari wa maunzi* kwenye [ukurasa wa bidhaa wa Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) ili kuona picha ya sehemu za ndani, kisha ujaribu kutafuta CPU kupitia dirisha la plastiki angavu lililo nyuma.

### Kumbukumbu

Vidhibiti vidogo kwa kawaida vina aina mbili za kumbukumbu — kumbukumbu ya programu na kumbukumbu ya ufikiaji nasibu (RAM).

Kumbukumbu ya programu haiwezi kufutika, yaani chochote kilichoandikwa humo hubaki hata kifaa kikiwa hakina nishati. Hii ndiyo kumbukumbu inayohifadhi msimbo wa programu yako.

RAM ndiyo kumbukumbu inayotumiwa na programu kufanya kazi. Ina vigeu vilivyotengwa na programu yako na data iliyokusanywa kutoka kwa vifaa vya pembeni. RAM ni kumbukumbu tete; umeme ukikatika, yaliyomo hupotea, na hivyo programu yako huwekwa upya.

> 🎓 Kumbukumbu ya programu huhifadhi msimbo wako na huubakisha hata umeme ukiwa umezimwa.

> 🎓 RAM hutumika kuendesha programu yako na huwekwa upya umeme unapozimwa.

Kama ilivyo kwa CPU, kumbukumbu kwenye kidhibiti kidogo ni ndogo mara nyingi zaidi kuliko kwenye PC au Mac. PC ya kawaida inaweza kuwa na Gigabytes 8 (GB) za RAM, au baiti 8,000,000,000, huku kila baiti ikiwa na nafasi ya kutosha kuhifadhi herufi moja au nambari kutoka 0 hadi 255. Kidhibiti kidogo kinaweza kuwa na Kilobytes chache tu (KB) za RAM, ambapo kilobaiti moja ni baiti 1,000. Terminal ya Wio iliyotajwa hapo juu ina KB 192 za RAM, au baiti 192,000 — pungufu kwa zaidi ya mara 40,000 ikilinganishwa na PC ya wastani!

Mchoro ulio hapa chini unaonyesha tofauti ya ukubwa kati ya KB 192 na GB 8 — nukta ndogo iliyo katikati inawakilisha KB 192.

![Ulinganisho kati ya KB 192 na GB 8 — ukubwa ni zaidi ya mara 40,000](../../../../../translated_images/sw/ram-comparison.6beb73541b42ac6f.webp)

Hifadhi ya programu pia ni ndogo kuliko ya PC. PC ya kawaida inaweza kuwa na diski kuu ya GB 500 kwa ajili ya kuhifadhi programu, ilhali kidhibiti kidogo kinaweza kuwa na kilobaiti chache tu au labda megabaiti chache (MB) za hifadhi (MB 1 ni KB 1,000, au baiti 1,000,000). Terminal ya Wio ina MB 4 za hifadhi ya programu.

✅ Fanya utafiti kidogo: Kompyuta unayotumia kusoma haya ina RAM na hifadhi kiasi gani? Hii inalinganishwaje na kidhibiti kidogo?

### Ingizo/Towe

Vidhibiti vidogo vinahitaji miunganisho ya ingizo na towe (I/O) ili kusoma data kutoka kwa vitambuzi na kutuma ishara za udhibiti kwa viwezeshaji. Kwa kawaida huwa na idadi ya ingizo za matumizi ya jumla/towe (GPIO) pini. Pini hizi zinaweza kusanidiwa katika programu kuwa ingizo (yaani, hupokea ishara), au towe (hutuma ishara).

🧠⬅️ Pini za ingizo hutumiwa kusoma thamani kutoka kwa vitambuzi

🧠➡️ Pini za towe hutuma maagizo kwa viwezeshaji

✅ Utajifunza zaidi kuhusu hili katika somo linalofuata.

#### Jukumu

Chunguza Wio Terminal.

Ikiwa unatumia Wio Terminal kwa masomo haya, tafuta pini za GPIO. Tafuta sehemu ya *mchoro wa pini* kwenye [ukurasa wa bidhaa wa Wio Terminal](https://www.seeedstudio.com/Wio-Terminal-p-4509.html) ili ujifunze ni pini zipi ni zipi. Wio Terminal huja na kibandiko unachoweza kubandika nyuma chenye nambari za pini, kwa hivyo kibandike sasa ikiwa bado hujafanya hivyo.

### Ukubwa halisi

Vidhibiti vidogo kwa kawaida huwa vidogo, na kidogo zaidi, yaani [Freescale Kinetis KL03 MCU ni ndogo kiasi cha kutoshea kwenye kishimo cha mpira wa gofu](https://www.edn.com/tiny-arm-cortex-m0-based-mcu-shrinks-package/). CPU pekee kwenye PC inaweza kuwa na ukubwa wa mm 40 x mm 40, bila kujumuisha vifaa vya kuondoa joto na feni zinazohitajika kuhakikisha CPU inaweza kufanya kazi kwa zaidi ya sekunde chache bila kupata joto kupita kiasi; hivyo ni kubwa zaidi kuliko kidhibiti kidogo kizima. Kifaa cha kutengeneza programu cha Wio Terminal chenye kidhibiti kidogo, kasha, skrini na miunganisho pamoja na vijenzi mbalimbali si kikubwa sana kuliko CPU tupu ya Intel i9, na ni kidogo zaidi kuliko CPU iliyo na kifaa cha kuondoa joto na feni!

| Kifaa                          | Ukubwa                  |
| ------------------------------- | --------------------- |
| Freescale Kinetis KL03          | mm 1.6 x mm 2 x mm 1     |
| Wio Terminal                    | mm 72 x mm 57 x mm 12    |
| CPU ya Intel i9, kifaa cha kuondoa joto na feni | mm 136 x mm 145 x mm 103 |

### Mifumo ya uundaji na mifumo endeshi

Kwa sababu ya kasi yake ndogo na ukubwa mdogo wa kumbukumbu, vidhibiti vidogo havitumii mfumo endeshi (OS) kwa maana inayotumika kwenye kompyuta za mezani. Mfumo endeshi unaofanya kompyuta yako ifanye kazi (Windows, Linux au macOS) unahitaji kumbukumbu na uwezo mwingi wa uchakataji ili kuendesha kazi ambazo hazihitajiki kabisa kwa kidhibiti kidogo. Kumbuka kwamba vidhibiti vidogo kwa kawaida hupangwa kufanya kazi moja au zaidi maalum sana, tofauti na kompyuta ya matumizi ya jumla kama PC au Mac, ambayo inahitaji kutumia kiolesura cha mtumiaji, kucheza muziki au filamu, kutoa zana za kuandika hati au msimbo, kucheza michezo, au kuvinjari Intaneti.

Ili kupanga kidhibiti kidogo bila mfumo endeshi, unahitaji zana zitakazokuwezesha kuunda msimbo wako kwa namna ambayo kidhibiti kidogo kinaweza kuuendesha, kwa kutumia API zinazoweza kuwasiliana na vifaa vyovyote vya pembeni. Kila kidhibiti kidogo ni tofauti, kwa hivyo watengenezaji kwa kawaida huunga mkono mifumo sanifu ya uundaji inayokuwezesha kufuata 'mapishi' sanifu ya kuunda msimbo wako na kuuendesha kwenye kidhibiti kidogo chochote kinachounga mkono mfumo huo.

Unaweza kupanga vidhibiti vidogo ukitumia mfumo endeshi — ambao mara nyingi huitwa mfumo endeshi wa wakati halisi (RTOS), kwa kuwa mifumo hii imeundwa kushughulikia utumaji data kwenda na kutoka kwa vifaa vya pembeni kwa wakati halisi. Mifumo hii endeshi ni myepesi sana na hutoa vipengele kama vile:

* Utekelezaji wa nyuzi nyingi, unaowezesha msimbo wako kuendesha zaidi ya kizuizi kimoja cha msimbo kwa wakati mmoja, ama kwenye viini vingi au kwa kupokezana kwenye kiini kimoja
* Mitandao inayowezesha mawasiliano salama kupitia Intaneti
* Kiolesura cha picha cha mtumiaji (GUI) vijenzi vya kuunda violesura vya mtumiaji (UI) kwenye vifaa vyenye skrini.

✅ Jisomee kuhusu baadhi ya RTOS mbalimbali: [Azure RTOS](https://azure.microsoft.com/services/rtos/?WT.mc_id=academic-17441-jabenn), [FreeRTOS](https://www.freertos.org), [Zephyr](https://www.zephyrproject.org)

#### Arduino

![Nembo ya Arduino](../../../../../images/arduino-logo.svg)

[Arduino](https://www.arduino.cc) huenda ndiyo mfumo maarufu zaidi wa uundaji wa vidhibiti vidogo, hasa miongoni mwa wanafunzi, wapenda teknolojia na wabunifu. Arduino ni jukwaa la vifaa vya kielektroniki lililo wazi linalounganisha programu na maunzi. Unaweza kununua bodi zinazooana na Arduino kutoka kwa Arduino wenyewe au watengenezaji wengine, kisha uandike msimbo kwa kutumia mfumo wa Arduino.

Bodi za Arduino hupangiwa programu kwa kutumia C au C++. Kwa kutumia C/C++ huwezesha msimbo wako kukusanywa na kuwa mdogo sana na kufanya kazi kwa kasi, jambo linalohitajika kwenye kifaa chenye rasilimali chache kama kidhibiti kidogo. Kiini cha programu ya Arduino huitwa mchoro, na ni msimbo wa C/C++ wenye vitendaji 2 - `setup` na `loop`. Bodi inapowashwa, msimbo wa mfumo wa Arduino huendesha `setup` kitendaji mara moja, kisha huendesha `loop` kitendaji tena na tena, na kuendelea kukiendesha hadi umeme uzimwe.

Utaandika msimbo wako wa usanidi katika `setup` kitendaji, kama vile kuunganisha kwenye WiFi na huduma za wingu au kuanzisha pini za ingizo na towe. Kisha msimbo wa kitanzi chako utakuwa na msimbo wa uchakataji, kama vile kusoma kutoka kwa kitambuzi na kutuma thamani hiyo kwenye wingu. Kwa kawaida utaweka ucheleweshaji katika kila mzunguko wa kitanzi; kwa mfano, ikiwa unataka data ya kitambuzi itumwe kila baada ya sekunde 10 tu, utaongeza ucheleweshaji wa sekunde 10 mwishoni mwa kitanzi ili kidhibiti kidogo kiweze kusitisha kazi na kuokoa nishati, kisha kiendeshe kitanzi tena baada ya sekunde 10 inapohitajika.

![Mchoro wa Arduino unaoendesha setup kwanza, kisha kuendesha loop tena na tena](../../../../../translated_images/sw/arduino-sketch.79590cb837ff7a7c.webp)

✅ Muundo huu wa programu unajulikana kama *kitanzi cha matukio* au *kitanzi cha ujumbe*. Programu nyingi hutumia muundo huu chinichini, na ndio muundo wa kawaida kwa programu nyingi za kompyuta za mezani zinazoendeshwa kwenye mifumo endeshi kama Windows, macOS au Linux. Kitanzi cha matukio `loop` husikiliza ujumbe kutoka kwa vijenzi vya kiolesura cha mtumiaji kama vitufe, au vifaa kama kibodi, na kuvijibu. Unaweza kusoma zaidi katika [makala kuhusu kitanzi cha matukio](https://wikipedia.org/wiki/Event_loop).

Arduino hutoa maktaba sanifu za kuingiliana na vidhibiti vidogo na pini za I/O, zikiwa na utekelezaji tofauti chinichini ili kufanya kazi kwenye vidhibiti vidogo tofauti. Kwa mfano, [`delay` kitendaji cha](https://www.arduino.cc/reference/en/language/functions/time/delay/) husitisha programu kwa muda maalum, [`digitalRead` kitendaji cha](https://www.arduino.cc/reference/en/language/functions/digital-io/digitalread/) husoma thamani ya `HIGH` au `LOW` kutoka kwenye pini iliyotolewa, bila kujali msimbo unaendeshwa kwenye bodi ipi. Maktaba hizi sanifu humaanisha kwamba msimbo wa Arduino ulioandikwa kwa bodi moja unaweza kukusanywa upya kwa bodi nyingine yoyote ya Arduino na kufanya kazi, mradi pini zinafanana na bodi zinaunga mkono vipengele vilevile.

Kuna mfumo mkubwa wa maktaba za Arduino za wahusika wengine zinazokuwezesha kuongeza vipengele kwenye miradi yako ya Arduino, kama vile kutumia vitambuzi na viwezeshaji au kuunganisha kwenye huduma za IoT za wingu.

##### Jukumu

Chunguza Wio Terminal.

Ikiwa unatumia Wio Terminal kwa masomo haya, soma tena msimbo ulioandika katika somo lililopita. Tafuta vitendaji vya `setup` na `loop` . Fuatilia matokeo ya mfululizo ili kuona kitendaji cha loop kikiitwa tena na tena. Jaribu kuongeza msimbo kwenye kitendaji cha `setup` ili kuandika kwenye mlango wa mfululizo na uone kwamba msimbo huu huitwa mara moja tu kila unapowasha upya kifaa. Jaribu kuwasha upya kifaa chako kwa kutumia swichi ya umeme iliyo pembeni ili kuona kwamba kitendaji hiki huitwa kila kifaa kinapowashwa upya.

## Kuchunguza zaidi kompyuta za bodi moja

Katika somo lililopita, tulitambulisha kompyuta za bodi moja. Sasa tuzichunguze kwa kina zaidi.

### Raspberry Pi

![Nembo ya Raspberry Pi](../../../../../translated_images/sw/raspberry-pi-logo.4efaa16605cee054.webp)

Shirika la [Raspberry Pi](https://www.raspberrypi.org) ni shirika la hisani kutoka Uingereza lililoanzishwa mwaka wa 2009 ili kukuza masomo ya sayansi ya kompyuta, hasa shuleni. Kama sehemu ya dhamira hii, lilitengeneza kompyuta ya bodi moja, inayoitwa Raspberry Pi. Kwa sasa Raspberry Pi zinapatikana katika aina 3 — toleo la ukubwa kamili, Pi Zero ndogo zaidi, na moduli ya kompyuta inayoweza kujengwa ndani ya kifaa chako cha mwisho cha IoT.

![Raspberry Pi 4](../../../../../translated_images/sw/raspberry-pi-4.fd4590d308c3d456.webp)

Toleo jipya zaidi la Raspberry Pi ya ukubwa kamili ni Raspberry Pi 4B. Ina CPU ya (viini 4) inayofanya kazi kwa GHz 1.5, RAM ya GB 2, 4 au 8, Ethaneti ya gigabit, WiFi, milango 2 ya HDMI inayotumia skrini za 4K, mlango wa kutoa sauti na video mchanganyiko, na milango ya USB (USB 2.0 2, USB 3.0 2), pini 40 za GPIO, kiunganishi cha kamera kwa moduli ya kamera ya Raspberry Pi, na nafasi ya kadi ya SD. Vyote hivi vimo kwenye bodi yenye ukubwa wa mm 88 x mm 58 x mm 19.5 na inayopata umeme kutoka kwa chanzo cha USB-C cha 3A. Bei ya kuanzia ni dola za Marekani$35, ambayo ni nafuu zaidi kuliko PC au Mac.

> 💁 Pia kuna Pi400, kompyuta kamili iliyounganishwa na kibodi, yenye Pi4 iliyojengwa ndani yake.

![Raspberry Pi Zero](../../../../../translated_images/sw/raspberry-pi-zero.f7a4133e1e7d54bb.webp)

Pi Zero ni ndogo zaidi na hutumia nishati kidogo. Ina CPU ya kiini kimoja ya GHz 1, RAM ya MB 512, WiFi (kwenye modeli ya Zero W), mlango mmoja wa HDMI, mlango wa micro-USB, pini 40 za GPIO, kiunganishi cha kamera kwa moduli ya kamera ya Raspberry Pi, na nafasi ya kadi ya SD. Ina ukubwa wa mm 65 x mm 30 x mm 5, na hutumia nishati kidogo sana. Bei ya Zero ni dola za Marekani$5, huku toleo la W lenye WiFi likigharimu dola za Marekani$10.

> 🎓 CPU za vifaa hivi vyote viwili ni vichakataji vya ARM, tofauti na vichakataji vya Intel/na AMD x86 au x64 vinavyopatikana kwenye PC na Mac nyingi. Vinafanana na CPU unazopata katika baadhi ya vidhibiti vidogo, pamoja na karibu simu zote za mkononi, Microsoft Surface X na Mac mpya za Apple zinazotumia Apple Silicon.

Aina zote za Raspberry Pi huendesha toleo la Debian Linux linaloitwa Raspberry Pi OS. Linapatikana kama toleo jepesi lisilo na kompyuta ya mezani, linalofaa kabisa kwa miradi isiyo na skrini ambapo huitaji skrini, au toleo kamili lenye mazingira kamili ya kompyuta ya mezani, kivinjari cha wavuti, programu za ofisi, zana za kupanga programu na michezo. Kwa kuwa mfumo endeshi huu ni toleo la Debian Linux, unaweza kusakinisha programu au zana yoyote inayoendeshwa kwenye Debian na iliyoundwa kwa kichakataji cha ARM kilicho ndani ya Pi.

#### Jukumu

Chunguza Raspberry Pi.

Ikiwa unatumia Raspberry Pi kwa masomo haya, soma kuhusu vijenzi tofauti vya maunzi vilivyo kwenye bodi.

* Unaweza kupata maelezo kuhusu vichakataji vilivyotumika kwenye ukurasa wa [nyaraka za maunzi ya Raspberry Pi](https://www.raspberrypi.org/documentation/hardware/raspberrypi/). Soma kuhusu kichakataji kilichotumika kwenye Pi unayotumia.
* Tafuta pini za GPIO. Soma zaidi kuzihusu katika [nyaraka za GPIO za Raspberry Pi](https://www.raspberrypi.org/documentation/hardware/raspberrypi/gpio/README.md). Tumia [mwongozo wa matumizi ya pini za GPIO](https://www.raspberrypi.org/documentation/usage/gpio/README.md) kutambua pini tofauti kwenye Pi yako.

### Kupanga programu kwenye kompyuta za bodi moja

Kompyuta za bodi moja ni kompyuta kamili zinazoendesha mfumo endeshi kamili. Hii ina maana kuwa kuna aina mbalimbali za lugha za kupanga programu, mifumo ya uundaji na zana unazoweza kutumia kuziandikia msimbo, tofauti na vidhibiti vidogo vinavyotegemea uungwaji mkono wa bodi katika mifumo ya uundaji kama Arduino. Lugha nyingi za kupanga programu zina maktaba zinazoweza kufikia pini za GPIO ili kutuma na kupokea data kutoka kwa vitambuzi na viwezeshaji.

✅ Unafahamu lugha zipi za kupanga programu? Je, zinaungwa mkono kwenye Linux?

Lugha inayotumika zaidi ya kupanga programu kwa ajili ya kuunda programu za IoT kwenye Raspberry Pi ni Python. Kuna mfumo mkubwa wa maunzi yaliyoundwa kwa ajili ya Pi, na karibu yote yana msimbo husika unaohitajika ili kuyatumia kama maktaba za Python. Baadhi ya mifumo hii hutegemea 'hats' — zinazoitwa hivyo kwa sababu hukaa juu ya Pi kama kofia na huunganishwa na pini 40 za GPIO kupitia soketi kubwa. Hats hizi huongeza uwezo, kama vile skrini, vitambuzi, magari yanayodhibitiwa kwa mbali, au adapta zinazokuwezesha kuchomeka vitambuzi kwa kutumia nyaya sanifu

### Matumizi ya kompyuta za bodi moja katika utekelezaji wa kitaalamu wa IoT

Kwa mfano, kuna [moduli ya kompyuta ya Raspberry Pi 4](https://www.raspberrypi.org/blog/raspberry-pi-compute-module-4/) inayotoa nguvu zote za Raspberry Pi 4 lakini ikiwa na umbo dogo na la bei nafuu zaidi, bila milango mingi, na iliyoundwa kusakinishwa ndani ya maunzi maalum.

---

## 🚀 Changamoto

Changamoto ya somo lililopita ilikuwa kuorodhesha vifaa vingi vya IoT uwezavyo vilivyo nyumbani, shuleni au kazini kwako. Kwa kila kifaa kwenye orodha hii, unafikiri kimejengwa kwa kutumia vidhibiti vidogo au kompyuta za bodi moja, au labda mchanganyiko wa vyote viwili?

## Jaribio baada ya somo

[Jaribio baada ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/4)

## Mapitio na Kujisomea

* Soma [mwongozo wa kuanza kutumia Arduino](https://www.arduino.cc/en/Guide/Introduction) ili kuelewa zaidi kuhusu mfumo wa Arduino.
* Soma [utangulizi wa Raspberry Pi 4](https://www.raspberrypi.org/products/raspberry-pi-4-model-b/) ili ujifunze zaidi kuhusu Raspberry Pi.
* Jifunze zaidi kuhusu baadhi ya dhana na vifupisho katika [makala ya “CPU, MPU, MCU na GPU ni nini?” katika jarida la Electrical Engineering Journal](https://www.eejournal.com/article/what-the-faq-are-cpus-mpus-mcus-and-gpus/).

✅ Tumia miongozo hii, pamoja na gharama zilizoonyeshwa kwa kufuata viungo vilivyo kwenye [mwongozo wa maunzi](../../../hardware.md) ili kuamua ni jukwaa gani la maunzi unalotaka kutumia, au kama ungependa kutumia kifaa pepe.

## Kazi ya kufanya

[Linganisha na utofautishe vidhibiti vidogo na kompyuta za bodi moja](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->