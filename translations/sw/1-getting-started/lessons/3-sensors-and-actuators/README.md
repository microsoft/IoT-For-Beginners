# Kuingiliana na ulimwengu halisi kwa kutumia vihisi na viendeshaji

![Muhtasari wa somo huu kwa michoro na maandishi](../../../../../translated_images/sw/lesson-3.cc3b7b4cd646de59.webp)

> Michoro ya somo imechorwa na [Nitya Narasimhan](https://github.com/nitya). Bofya picha ili kuona toleo kubwa zaidi.

Somo hili lilifundishwa kama sehemu ya mfululizo wa [Hello IoT](https://youtube.com/playlist?list=PLmsFUfdnGr3xRts0TIwyaHyQuHaNQcb6-) kutoka [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn). Somo hili lilifundishwa katika video 2: somo la saa 1, na kipindi cha maswali na majibu cha saa 1 kilichochunguza kwa undani zaidi sehemu za somo na kujibu maswali.

[![Somo la 3: Kuingiliana na Ulimwengu Halisi kwa Kutumia Vihisi na Viendeshaji](https://img.youtube.com/vi/Lqalu1v6aF4/0.jpg)](https://youtu.be/Lqalu1v6aF4)

[![Somo la 3: Kuingiliana na Ulimwengu Halisi kwa Kutumia Vihisi na Viendeshaji - Kipindi cha maswali na majibu](https://img.youtube.com/vi/qR3ekcMlLWA/0.jpg)](https://youtu.be/qR3ekcMlLWA)

> 🎥 Bofya picha zilizo hapo juu ili kutazama video

## Jaribio la kabla ya somo

[Jaribio la kabla ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/5)

## Utangulizi

Somo hili linatanguliza dhana mbili muhimu kwa kifaa chako cha IoT — vihisi na viendeshaji. Pia utavitumia vyote viwili kwa vitendo, kwa kuongeza kihisi cha mwanga kwenye mradi wako wa IoT, kisha kuongeza LED inayodhibitiwa na viwango vya mwanga, na hivyo kujenga taa ya usiku.

Katika somo hili tutashughulikia:

* [Vihisi ni nini?](#what-are-sensors)
* [Kutumia kihisi](#use-a-sensor)
* [Aina za vihisi](#sensor-types)
* [Viendeshaji ni nini?](#what-are-actuators)
* [Kutumia kiendeshaji](#use-an-actuator)
* [Aina za viendeshaji](#actuator-types)

## Vihisi ni nini?

Vihisi ni vifaa vya maunzi vinavyohisi ulimwengu halisi — yaani, hupima sifa moja au zaidi katika mazingira yake na kutuma taarifa hizo kwa kifaa cha IoT. Vihisi vinajumuisha aina nyingi sana za vifaa kwa sababu kuna vitu vingi vinavyoweza kupimwa, kuanzia sifa za asili kama vile halijoto ya hewa hadi mwingiliano wa kimwili kama vile mwendo.

Baadhi ya vihisi vinavyotumika kwa kawaida ni:

* Vihisi vya halijoto — hivi hutambua halijoto ya hewa au halijoto ya kitu kilichozamishwa ndani yake. Kwa wapenda shughuli za kielektroniki na wasanidi programu, mara nyingi huunganishwa na vihisi vya shinikizo la hewa na unyevunyevu katika kihisi kimoja.
* Vibonye — hivi hutambua vinapobonyezwa.
* Vihisi vya mwanga — hivi hutambua viwango vya mwanga na vinaweza kuwa vya rangi maalum, mwanga wa UV, mwanga wa IR, au mwanga unaoonekana kwa ujumla.
* Kamera — hizi huhisi uwakilishi wa kuona wa ulimwengu kwa kupiga picha au kutiririsha video.
* Vipima kasi — hivi huhisi mwendo katika mielekeo mingi.
* Maikrofoni — hizi huhisi sauti, iwe kiwango cha jumla cha sauti au sauti ya mwelekeo maalum.

✅ Fanya utafiti. Simu yako ina vihisi gani?

Vihisi vyote vina jambo moja linalofanana — hubadilisha chochote wanachohisi kuwa ishara ya umeme inayoweza kufasiriwa na kifaa cha IoT. Jinsi ishara hii ya umeme inavyofasiriwa hutegemea kihisi, pamoja na itifaki ya mawasiliano inayotumiwa kuwasiliana na kifaa cha IoT.

## Kutumia kihisi

Fuata mwongozo unaofaa hapa chini ili kuongeza kihisi kwenye kifaa chako cha IoT:

* [Arduino - Wio Terminal](wio-terminal-sensor.md)
* [Kompyuta yenye ubao mmoja - Raspberry Pi](pi-sensor.md)
* [Kompyuta yenye ubao mmoja - Kifaa pepe](virtual-device-sensor.md)

## Aina za vihisi

Vihisi ni vya analogi au dijitali.

### Vihisi vya analogi

Baadhi ya vihisi vya msingi zaidi ni vihisi vya analogi. Vihisi hivi hupokea volti kutoka kwenye kifaa cha IoT, vipengele vya kihisi hubadilisha volti hii, na volti inayorejeshwa kutoka kwenye kihisi hupimwa ili kupata thamani ya kihisi.

> 🎓 Volti ni kipimo cha msukumo unaohitajika kusogeza umeme kutoka sehemu moja hadi nyingine, kama vile kutoka kwenye ncha chanya ya betri hadi ncha hasi. Kwa mfano, betri ya kawaida ya AA ina 1.5V (V ni alama ya volti) na inaweza kusukuma umeme kwa nguvu ya 1.5V kutoka kwenye ncha yake chanya hadi ncha yake hasi. Vifaa tofauti vya umeme huhitaji volti tofauti ili kufanya kazi; kwa mfano, LED inaweza kuwaka kwa volti kati ya 2-3V, lakini balbu ya filamenti ya 100W itahitaji 240V. Unaweza kusoma zaidi kuhusu volti kwenye [ukurasa wa Volti kwenye Wikipedia](https://wikipedia.org/wiki/Voltage).

Mfano mmoja wa hili ni kipima-potensha. Hiki ni kitufe cha mzunguko unachoweza kuzungusha kati ya nafasi mbili, na kihisi hupima mzunguko huo.

![Kipima-potensha kikiwa katika nafasi ya katikati, kinapokea volti 5 na kurudisha volti 3.8](../../../../../translated_images/sw/potentiometer.35a348b9ce22f6ec.webp)

Kifaa cha IoT kitatuma ishara ya umeme yenye volti fulani kwa kipima-potensha, kama vile volti 5 (5V). Kipima-potensha kinaporekebishwa, hubadilisha volti inayotoka upande mwingine. Fikiria kipima-potensha chenye alama za kipiga inayotoka 0 hadi [11](https://wikipedia.org/wiki/Up_to_eleven), kama vile kidhibiti sauti kwenye kikuza sauti. Kipima-potensha kinapokuwa kimezimwa kabisa (0) basi 0V (volti 0) itatoka. Kinapokuwa kimewashwa kabisa (11), 5V (volti 5) itatoka.

> 🎓 Huu ni ufafanuzi uliorahisishwa kupita kiasi; unaweza kusoma zaidi kuhusu vipima-potensha na vipingamizi vinavyobadilika kwenye [ukurasa wa kipima-potensha kwenye Wikipedia](https://wikipedia.org/wiki/Potentiometer).

Kisha volti inayotoka kwenye kihisi husomwa na kifaa cha IoT, na kifaa hicho kinaweza kuitikia. Kulingana na kihisi, volti hii inaweza kuwa thamani isiyo na kipimo maalum au inaweza kuwakilisha kipimo sanifu. Kwa mfano, kihisi cha halijoto cha analogi kinachotegemea [kipinga-joto](https://wikipedia.org/wiki/Thermistor) hubadilisha ukinzani wake kulingana na halijoto. Kisha volti ya matokeo inaweza kubadilishwa kuwa halijoto katika Kelvin, na vilevile kuwa °C au °F, kupitia hesabu kwenye msimbo.

✅ Unafikiri nini hutokea ikiwa kihisi kitarudisha volti ya juu kuliko ile iliyotumwa (kwa mfano, ikiwa imetoka kwenye chanzo cha nje cha umeme)? ⛔️ USIJARIBU kufanya hivi.

#### Ubadilishaji wa analogi hadi dijitali

Vifaa vya IoT ni vya dijitali — haviwezi kufanya kazi na thamani za analogi; hufanya kazi tu na 0 na 1. Hii ina maana kwamba thamani za kihisi cha analogi zinahitaji kubadilishwa kuwa ishara ya dijitali kabla hazijachakatwa. Vifaa vingi vya IoT vina vigeuzi vya analogi hadi dijitali (ADCs) kwa ajili ya kubadilisha ingizo za analogi kuwa uwakilishi wa thamani zake za dijitali. Vihisi pia vinaweza kufanya kazi na ADC kupitia ubao wa kiunganishi. Kwa mfano, katika mfumo wa Seeed Grove wenye Raspberry Pi, vihisi vya analogi huunganishwa kwenye milango maalum kwenye 'hat' inayokaa juu ya Pi na kuunganishwa kwenye pini za GPIO za Pi; hat hii ina ADC ya kubadilisha volti kuwa ishara ya dijitali inayoweza kutumwa kutoka kwenye pini za GPIO za Pi.

Fikiria una kihisi cha mwanga cha analogi kilichounganishwa kwenye kifaa cha IoT kinachotumia 3.3V na kutoa thamani ya 1V. 1V hii haina maana katika ulimwengu wa dijitali, kwa hiyo inahitaji kubadilishwa. Volti itabadilishwa kuwa thamani ya analogi kwa kutumia skeli inayotegemea kifaa na kihisi. Mfano mmoja ni kihisi cha mwanga cha Seeed Grove kinachotoa thamani kuanzia 0 hadi 1,023. Kwa kihisi hiki kinachotumia 3.3V, matokeo ya 1V yatakuwa thamani ya 300. Kifaa cha IoT hakiwezi kushughulikia 300 kama thamani ya analogi, kwa hiyo thamani hiyo ingebadilishwa kuwa `0000000100101100`, uwakilishi wa mfumo wa jozi wa 300 na Grove hat. Kisha kifaa cha IoT kingechakata thamani hiyo.

✅ Ikiwa hujui mfumo wa jozi, basi fanya utafiti kidogo ili ujifunze jinsi nambari zinavyowakilishwa kwa kutumia 0 na 1. Somo la utangulizi la [BBC Bitesize kuhusu mfumo wa jozi](https://www.bbc.co.uk/bitesize/guides/zwsbwmn/revision/1) ni mahali pazuri pa kuanzia.

Kwa upande wa upangaji programu, kwa kawaida haya yote hushughulikiwa na maktaba zinazokuja pamoja na vihisi, kwa hiyo huhitaji kuwa na wasiwasi kuhusu ubadilishaji huu mwenyewe. Kwa kihisi cha mwanga cha Grove ungetumia maktaba ya Python na kuita `light` sifa, au kutumia maktaba ya Arduino na kuita `analogRead` ili kupata thamani ya 300.

### Vihisi vya dijitali

Vihisi vya dijitali, kama vihisi vya analogi, hutambua ulimwengu unaovizunguka kwa kutumia mabadiliko ya volti ya umeme. Tofauti ni kwamba hutoa ishara ya dijitali, ama kwa kupima hali mbili pekee au kwa kutumia ADC iliyojengewa ndani. Vihisi vya dijitali vinazidi kuwa vya kawaida ili kuepuka hitaji la kutumia ADC kwenye ubao wa kiunganishi au ndani ya kifaa cha IoT chenyewe.

Kihisi rahisi zaidi cha dijitali ni kitufe au swichi. Hiki ni kihisi chenye hali mbili, kuwashwa au kuzimwa.

![Kitufe kinapokea volti 5. Kisipobonyezwa, hurudisha volti 0; kikibonyezwa, hurudisha volti 5](../../../../../translated_images/sw/button.eadb560b77ac45e5.webp)

Pini kwenye vifaa vya IoT, kama vile pini za GPIO, zinaweza kupima ishara hii moja kwa moja kama 0 au 1. Ikiwa volti iliyotumwa ni sawa na volti iliyorejeshwa, thamani inayosomwa ni 1; vinginevyo thamani inayosomwa ni 0. Hakuna haja ya kubadilisha ishara; inaweza kuwa 1 au 0 pekee.

> 💁 Volti si sahihi kamwe kikamilifu, hasa kwa sababu vipengele vya kihisi vitakuwa na ukinzani fulani, kwa hiyo kwa kawaida kuna kiwango cha tofauti kinachokubalika. Kwa mfano, pini za GPIO kwenye Raspberry Pi hufanya kazi kwa 3.3V na husoma ishara inayorejeshwa iliyo juu ya 1.8V kama 1, na iliyo chini ya 1.8V kama 0.

* 3.3V huingia kwenye kitufe. Kitufe kimezimwa, kwa hiyo 0V hutoka na kutoa thamani ya 0
* 3.3V huingia kwenye kitufe. Kitufe kimewashwa, kwa hiyo 3.3V hutoka na kutoa thamani ya 1

Vihisi vya dijitali vya hali ya juu zaidi husoma thamani za analogi, kisha huzibadilisha kuwa ishara za dijitali kwa kutumia ADC zilizojengewa ndani. Kwa mfano, kihisi cha halijoto cha dijitali bado kitatumia thermocouple kwa njia ileile kama kihisi cha analogi, na bado kitapima mabadiliko ya volti yanayosababishwa na ukinzani wa thermocouple katika halijoto ya sasa. Badala ya kutoa thamani ya analogi na kutegemea kifaa au ubao wa kiunganishi kuibadilisha kuwa ishara ya dijitali, ADC iliyojengewa ndani ya kihisi itabadilisha thamani hiyo na kuituma kama mfululizo wa 0 na 1 kwa kifaa cha IoT. 0 na 1 hizi hutumwa kwa njia ileile kama ishara ya dijitali ya kitufe, ambapo 1 ni volti kamili na 0 ni 0v.

![Kihisi cha halijoto cha dijitali kikibadilisha usomaji wa analogi kuwa data ya mfumo wa jozi, ambapo 0 ni volti 0 na 1 ni volti 5, kabla ya kuituma kwenye kifaa cha IoT](../../../../../translated_images/sw/temperature-as-digital.85004491b977bae1.webp)

Kutuma data ya dijitali huruhusu vihisi kuwa changamano zaidi na kutuma data yenye maelezo zaidi, hata data iliyosimbwa kwa njia fiche kwa ajili ya vihisi salama. Mfano mmoja ni kamera. Hiki ni kihisi kinachonasa picha na kuituma kama data ya dijitali iliyo na picha hiyo, kwa kawaida katika umbizo lililobanwa kama JPEG, ili isomwe na kifaa cha IoT. Kinaweza hata kutiririsha video kwa kunasa picha na kutuma ama fremu nzima ya picha moja baada ya nyingine au mtiririko wa video uliobanwa.

## Viendeshaji ni nini?

Viendeshaji ni kinyume cha vihisi — hubadilisha ishara ya umeme kutoka kwenye kifaa chako cha IoT kuwa mwingiliano na ulimwengu halisi, kama vile kutoa mwanga au sauti, au kusogeza mota.

Baadhi ya viendeshaji vinavyotumika kwa kawaida ni:

* LED — hizi hutoa mwanga zinapowashwa
* Spika — hizi hutoa sauti kulingana na ishara inayotumwa kwazo, kuanzia kipiga kengele cha msingi hadi spika ya sauti inayoweza kucheza muziki
* Mota ya hatua — hizi hubadilisha ishara kuwa mzunguko wa kiasi maalum, kama vile kuzungusha kipiga kwa 90°
* Relay — hizi ni swichi zinazoweza kuwashwa au kuzimwa kwa ishara ya umeme. Huruhusu volti ndogo kutoka kwenye kifaa cha IoT kuwasha volti kubwa zaidi.
* Skrini — hizi ni viendeshaji changamano zaidi vinavyoonyesha taarifa kwenye skrini yenye sehemu nyingi. Skrini hutofautiana kuanzia skrini rahisi za LED hadi vifuatiliaji vya video vyenye ubora wa juu.

✅ Fanya utafiti. Simu yako ina viendeshaji gani?

## Kutumia kiendeshaji

Fuata mwongozo unaofaa hapa chini ili kuongeza kiendeshaji kwenye kifaa chako cha IoT, kinachodhibitiwa na kihisi, na kujenga taa ya usiku ya IoT. Kitatambua viwango vya mwanga kwa kutumia kihisi cha mwanga, na kutumia kiendeshaji cha aina ya LED kutoa mwanga wakati kiwango cha mwanga kilichotambuliwa kiko chini sana.

![Chati ya mtiririko ya kazi inayoonyesha viwango vya mwanga vikisomwa na kukaguliwa, na LED ikidhibitiwa](../../../../../translated_images/sw/assignment-1-flow.7552a51acb1a5ec8.webp)

* [Arduino - Wio Terminal](wio-terminal-actuator.md)
* [Kompyuta yenye ubao mmoja - Raspberry Pi](pi-actuator.md)
* [Kompyuta yenye ubao mmoja - Kifaa pepe](virtual-device-actuator.md)

## Aina za viendeshaji

Kama vihisi, viendeshaji ni vya analogi au dijitali.

### Viendeshaji vya analogi

Viendeshaji vya analogi hupokea ishara ya analogi na kuibadilisha kuwa aina fulani ya mwingiliano, ambapo mwingiliano hubadilika kulingana na volti inayotolewa.

Mfano mmoja ni taa inayoweza kupunguzwa mwangaza, kama zile unazoweza kuwa nazo nyumbani. Kiasi cha volti kinachotolewa kwenye taa huamua jinsi inavyong'aa.

![Taa ikiwa na mwanga hafifu kwa volti ya chini na ikiwa angavu zaidi kwa volti ya juu](../../../../../translated_images/sw/dimmable-light.9ceffeb195dec1a8.webp)

Kama ilivyo kwa vihisi, kifaa halisi cha IoT hufanya kazi kwa mawimbi ya kidijitali, si ya analogi. Hii inamaanisha kwamba ili kutuma mawimbi ya analogi, kifaa cha IoT kinahitaji kigeuzi cha kidijitali hadi analogi (DAC), ama ndani ya kifaa cha IoT chenyewe au kwenye bodi ya kiunganishi. Hiki hubadilisha 0 na 1 kutoka kwenye kifaa cha IoT kuwa volti ya analogi ambayo kitendaji kinaweza kutumia.

✅ Unafikiri nini hutokea ikiwa kifaa cha IoT kitatuma volti iliyo juu kuliko ile ambayo kitendaji kinaweza kustahimili?
⛔️ USIJARIBU kufanya jaribio hili.

#### Modulishaji wa Upana wa Mpigo

Chaguo jingine la kubadilisha mawimbi ya kidijitali kutoka kwenye kifaa cha IoT kuwa mawimbi ya analogi ni modulishaji wa upana wa mpigo. Hii huhusisha kutuma mipigo mingi mifupi ya kidijitali inayofanya kazi kana kwamba ni mawimbi ya analogi.

Kwa mfano, unaweza kutumia PWM kudhibiti kasi ya mota.

Wazia kwamba unadhibiti mota inayotumia usambazaji wa umeme wa 5V. Unatuma mpigo mfupi kwenye mota yako, ukiweka volti juu (5V) kwa mia mbili ya sekunde (0.02s). Katika muda huo mota yako inaweza kuzunguka sehemu moja ya kumi ya mzunguko, au 36°. Kisha mawimbi husitishwa kwa mia mbili ya sekunde (0.02s), huku likituma mawimbi ya chini (0V). Kila mzunguko wa kuwasha kisha kuzima hudumu 0.04s. Kisha mzunguko huo hujirudia.

![Mzunguko wa mota kwa kutumia modulishaji wa upana wa mpigo, kwa 150 RPM](../../../../../translated_images/sw/pwm-motor-150rpm.83347ac04ca38482.webp)

Hii inamaanisha kwamba kwa sekunde moja unapata mipigo 25 ya 5V, kila mmoja ukiwa na urefu wa 0.02s, inayozungusha mota; kila mpigo hufuatwa na kusitishwa kwa 0.02s kwa 0V, ambapo mota haizunguki. Kila mpigo huzungusha mota sehemu moja ya kumi ya mzunguko, kwa hiyo mota hukamilisha mizunguko 2.5 kwa sekunde. Umetumia mawimbi ya kidijitali kuzungusha mota kwa mizunguko 2.5 kwa sekunde, au 150 [mizunguko kwa dakika](https://wikipedia.org/wiki/Revolutions_per_minute) (kipimo kisicho sanifu cha kasi ya mzunguko).

```output
25 pulses per second x 0.1 rotations per pulse = 2.5 rotations per second
2.5 rotations per second x 60 seconds in a minute = 150rpm
```

> 🎓 Mawimbi ya PWM yanapowashwa kwa nusu ya muda na kuzimwa kwa nusu nyingine, huitwa [mzunguko wa kazi wa 50%](https://wikipedia.org/wiki/Duty_cycle). Mizunguko ya kazi hupimwa kwa asilimia ya muda ambao mawimbi huwa katika hali ya kuwashwa ikilinganishwa na hali ya kuzimwa.

![Mzunguko wa mota kwa kutumia modulishaji wa upana wa mpigo, kwa 75 RPM](../../../../../translated_images/sw/pwm-motor-75rpm.a5e4c939934b6e14.webp)

Unaweza kubadilisha kasi ya mota kwa kubadilisha urefu wa mipigo. Kwa mfano, kwa mota hiyo hiyo unaweza kudumisha muda uleule wa mzunguko wa 0.04s, huku ukipunguza mpigo wa kuwashwa hadi 0.01s na kuongeza mpigo wa kuzimwa hadi 0.03s. Idadi ya mipigo kwa sekunde inabaki ileile (25), lakini kila mpigo wa kuwashwa unakuwa na nusu ya urefu. Mpigo wenye nusu ya urefu huzungusha mota sehemu moja ya ishirini ya mzunguko, na kwa mipigo 25 kwa sekunde, mota itakamilisha mizunguko 1.25 kwa sekunde au 75rpm. Kwa kubadilisha kasi ya mpigo wa mawimbi ya kidijitali, umepunguza kasi ya mota ya analogi kwa nusu.

```output
25 pulses per second x 0.05 rotations per pulse = 1.25 rotations per second
1.25 rotations per second x 60 seconds in a minute = 75rpm
```

✅ Ungefanyaje ili kuzunguka kwa mota kuwe laini, hasa kwa kasi ndogo? Je, ungetumia mipigo michache mirefu yenye vipindi virefu vya kusitisha, au mipigo mingi mifupi sana yenye vipindi vifupi sana vya kusitisha?

> 💁 Baadhi ya vihisi pia hutumia PWM kubadilisha mawimbi ya analogi kuwa mawimbi ya kidijitali.

> 🎓 Unaweza kusoma zaidi kuhusu modulishaji wa upana wa mpigo kwenye [ukurasa wa modulishaji wa upana wa mpigo wa Wikipedia](https://wikipedia.org/wiki/Pulse-width_modulation).

### Vitendaji vya kidijitali

Vitendaji vya kidijitali, kama vihisi vya kidijitali, ama huwa na hali mbili zinazodhibitiwa na volti ya juu au ya chini, au huwa na DAC iliyojengewa ndani ili viweze kubadilisha mawimbi ya kidijitali kuwa ya analogi.

Kitendaji kimoja rahisi cha kidijitali ni LED. Kifaa kinapotuma mawimbi ya kidijitali ya 1, volti ya juu hutumwa na kuwasha LED. Mawimbi ya kidijitali ya 0 yanapotumwa, volti hushuka hadi 0V na LED huzimika.

![LED huzimika kwa volti 0 na kuwaka kwa 5V](../../../../../translated_images/sw/led.ec6d94f66676a174.webp)

✅ Ni vitendaji gani vingine rahisi vyenye hali mbili unavyoweza kufikiria? Mfano mmoja ni solenoidi, ambayo ni sumaku-umeme inayoweza kuwashwa ili kufanya mambo kama kusogeza komeo la mlango ili kuufunga/au kuufungua mlango.

Vitendaji vya kidijitali vya hali ya juu zaidi, kama vile skrini, huhitaji data ya kidijitali kutumwa katika miundo maalum. Kwa kawaida huja na maktaba zinazorahisisha kutuma data sahihi ili kuvidhibiti.

---

## 🚀 Changamoto

Changamoto katika masomo mawili yaliyopita ilikuwa kuorodhesha vifaa vingi vya IoT uwezavyo vilivyo nyumbani, shuleni au kazini kwako na kubaini kama vimejengwa kwa kutumia vidhibiti vidogo au kompyuta za bodi moja, au hata mchanganyiko wa vyote viwili.

Kwa kila kifaa ulichoorodhesha, kimeunganishwa na vihisi na vitendaji gani? Kila kihisi na kitendaji kilichounganishwa na vifaa hivi kina madhumuni gani?

## Jaribio la baada ya somo

[Jaribio la baada ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/6)

## Mapitio na Kujisomea

* Soma kuhusu umeme na saketi kwenye [ThingLearn](http://thinglearn.jenlooper.com/curriculum/).
* Soma kuhusu aina tofauti za vihisi joto kwenye mwongozo wa [vihisi joto wa Seeed Studios](https://www.seeedstudio.com/blog/2019/10/14/temperature-sensors-for-arduino-projects/)
* Soma kuhusu LED kwenye [ukurasa wa LED wa Wikipedia](https://wikipedia.org/wiki/Light-emitting_diode)

## Kazi ya nyumbani

[Fanya utafiti kuhusu vihisi na vitendaji](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->