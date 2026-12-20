# Tambua usemi kwa kutumia kifaa cha IoT

![Muhtasari wa somo hili kwa michoro](../../../../../translated_images/sw/lesson-21.e34de51354d6606f.webp)

> Sketchnote imechorwa na [Nitya Narasimhan](https://github.com/nitya). Bofya picha ili uione katika ukubwa mkubwa zaidi.

Video hii inatoa muhtasari wa huduma ya Azure ya usemi, mada itakayofundishwa katika somo hili:

[![Jinsi ya kuanza kutumia rasilimali yako ya Speech ya Cognitive Services kutoka kwenye kituo cha YouTube cha Microsoft Azure](https://img.youtube.com/vi/iW0Fw0l3mrA/0.jpg)](https://www.youtube.com/watch?v=iW0Fw0l3mrA)

> 🎥 Bofya picha iliyo hapo juu ili kutazama video

## Jaribio la kabla ya somo

[Jaribio la kabla ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/41)

## Utangulizi

'Alexa, weka kipima muda cha dakika 12'

'Alexa, hali ya kipima muda'

'Alexa, weka kipima muda cha dakika 8 kinachoitwa pika broccoli kwa mvuke'

Vifaa mahiri vinazidi kuenea kila mahali. Sio tu spika mahiri kama HomePods, Echos na Google Homes, bali pia vimejengewa ndani ya simu, saa na hata swichi za taa na vidhibiti vya halijoto.

> 💁 Nina angalau vifaa 19 nyumbani kwangu vyenye visaidizi vya sauti, na hivyo ni vile tu ninavyovijua!

Udhibiti wa sauti huongeza ufikivu kwa kuwezesha watu wenye uwezo mdogo wa kutembeza viungo kuingiliana na vifaa. Iwe ni ulemavu wa kudumu kama vile kuzaliwa bila mikono, ulemavu wa muda kama mikono iliyovunjika, au kuwa na mikono iliyojaa mifuko ya ununuzi au watoto wadogo, uwezo wa kudhibiti nyumba zetu kwa sauti badala ya mikono hutufungulia fursa nyingi za ufikivu. Kupaza sauti, 'Hey Siri, funga mlango wa gereji' unapomhudumia mtoto mchanga na kumshughulikia mtoto mdogo mtukutu kunaweza kuboresha maisha kwa kiasi kidogo lakini kwa ufanisi.

Mojawapo ya matumizi maarufu zaidi ya visaidizi vya sauti ni kuweka vipima muda, hasa vipima muda vya jikoni. Kuweza kuweka vipima muda vingi kwa kutumia sauti yako tu ni msaada mkubwa jikoni—hakuna haja ya kuacha kukanda donati, kukoroga supu, au kusafisha mikono yako iliyo na mabaki ya kujaza maandazi ili kutumia kipima muda halisi.

Katika somo hili utajifunza kuhusu kujumuisha utambuzi wa sauti kwenye vifaa vya IoT. Utajifunza kuhusu maikrofoni kama vihisi, jinsi ya kunasa sauti kutoka kwenye maikrofoni iliyounganishwa na kifaa cha IoT, na jinsi ya kutumia AI kubadilisha kile kinachosikika kuwa maandishi. Katika mradi huu uliosalia utaunda kipima muda mahiri cha jikoni, kinachoweza kuweka vipima muda kwa sauti yako katika lugha nyingi.

Katika somo hili tutashughulikia:

* [Maikrofoni](#microphones)
* [Nasa sauti kutoka kwenye kifaa chako cha IoT](#capture-audio-from-your-iot-device)
* [Sauti kuwa maandishi](#speech-to-text)
* [Badilisha sauti kuwa maandishi](#convert-speech-to-text)

## Maikrofoni

Maikrofoni ni vihisi vya analojia vinavyobadilisha mawimbi ya sauti kuwa ishara za umeme. Mitetemo ya hewa husababisha sehemu za maikrofoni kusogea kwa kiasi kidogo, na hivyo husababisha mabadiliko madogo katika ishara za umeme. Mabadiliko haya huimarishwa ili kutoa ishara ya umeme.

### Aina za maikrofoni

Maikrofoni hupatikana katika aina mbalimbali:

* Dynamic — Maikrofoni za dynamic zina sumaku iliyounganishwa na utando unaosogea ndani ya koili ya waya na kuzalisha mkondo wa umeme. Hii ni kinyume cha spika nyingi, ambazo hutumia mkondo wa umeme kusogeza sumaku ndani ya koili ya waya, na hivyo kusogeza utando ili kutoa sauti. Hii inamaanisha kuwa spika zinaweza kutumiwa kama maikrofoni za dynamic, na maikrofoni za dynamic zinaweza kutumiwa kama spika. Katika vifaa kama vile mifumo ya mawasiliano ya ndani ambamo mtumiaji husikiliza au kuzungumza, lakini hafanyi yote mawili kwa wakati mmoja, kifaa kimoja kinaweza kufanya kazi kama spika na maikrofoni.

    Maikrofoni za dynamic hazihitaji umeme ili kufanya kazi; ishara ya umeme huzalishwa na maikrofoni pekee.

    ![Patti Smith akiimba kwenye maikrofoni ya Shure SM58 (aina ya dynamic ya cardioid) maikrofoni](../../../../../translated_images/sw/dynamic-mic.8babac890a2d80df.webp)

* Ribbon — Maikrofoni za ribbon zinafanana na maikrofoni za dynamic, isipokuwa zina utepe wa metali badala ya utando. Utepe huu husogea ndani ya uga wa sumaku na kuzalisha mkondo wa umeme. Kama maikrofoni za dynamic, maikrofoni za ribbon hazihitaji umeme ili kufanya kazi.

    ![Edmund Lowe, mwigizaji wa Marekani, akiwa amesimama kwenye maikrofoni ya redio (iliyoandikwa (NBC) Blue Network), akiwa ameshika hati, 1942](../../../../../translated_images/sw/ribbon-mic.eacc8e092c7441ca.webp)

* Condenser — Maikrofoni za condenser zina utando mwembamba wa metali na bamba la nyuma lisilosogea la metali. Umeme huwekwa kwenye vyote viwili na utando unapotetemeka chaji tuli kati ya mabamba hubadilika na kuzalisha ishara. Maikrofoni za condenser zinahitaji umeme ili kufanya kazi—unaoitwa *Phantom power*.

    ![Maikrofoni ya condenser ya AKG Acoustics C451B yenye utando mdogo](../../../../../translated_images/sw/condenser-mic.6f6ed5b76ca19e0e.webp)

* MEMS — Maikrofoni za mifumo midogo ya kielektroniki-mitambo, au MEMS, ni maikrofoni zilizo kwenye chipu. Zina utando unaohisi shinikizo uliochongwa kwenye chipu ya silicon, na hufanya kazi kama maikrofoni ya condenser. Maikrofoni hizi zinaweza kuwa ndogo sana na kuunganishwa kwenye saketi.

    ![Maikrofoni ya MEMS kwenye ubao wa saketi](../../../../../translated_images/sw/mems-microphone.80574019e1f5e4d9.webp)

    Katika picha iliyo hapo juu, chipu iliyoandikwa **LEFT** ni maikrofoni ya MEMS, yenye utando mdogo sana wenye upana wa chini ya milimita moja.

✅ Fanya utafiti: Una maikrofoni gani karibu nawe—iwe kwenye kompyuta yako, simu, kifaa cha sauti au vifaa vingine? Ni maikrofoni za aina gani?

### Sauti ya dijitali

Sauti ni ishara ya analojia inayobeba taarifa zenye maelezo mengi sana. Ili kubadilisha ishara hii kuwa ya dijitali, sauti inahitaji kupimwa mara nyingi sana kwa sekunde.

> 🎓 Sampuli ni mchakato wa kubadilisha ishara ya sauti kuwa thamani ya dijitali inayowakilisha ishara hiyo wakati husika.

![Chati ya mstari inayoonyesha ishara yenye nukta tofauti katika vipindi maalum](../../../../../translated_images/sw/sampling.6f4fadb3f2d9dfe7.webp)

Sauti ya dijitali hupimwa kwa kutumia Pulse Code Modulation, au PCM. PCM huhusisha kusoma volti ya ishara na kuchagua thamani tofauti iliyo karibu zaidi na volti hiyo kwa kutumia ukubwa uliobainishwa.

> 💁 Unaweza kufikiria PCM kama toleo la kihisi la pulse width modulation, au PWM (PWM ilifundishwa katika [somo la 3 la mradi wa kuanza](../../../1-getting-started/lessons/3-sensors-and-actuators/README.md#pulse-width-modulation)). PCM hubadilisha ishara ya analojia kuwa ya dijitali, ilhali PWM hubadilisha ishara ya dijitali kuwa ya analojia.

Kwa mfano, huduma nyingi za utiririshaji wa muziki hutoa sauti ya biti 16 au biti 24. Hii inamaanisha hubadilisha volti kuwa thamani inayoweza kuhifadhiwa katika nambari kamili ya biti 16 au biti 24. Sauti ya biti 16 huhifadhi thamani katika nambari kuanzia -32,768 hadi 32,767; ya biti 24 huwa katika masafa ya −8,388,608 hadi 8,388,607. Kadiri biti zinavyoongezeka, ndivyo sampuli inavyokaribia zaidi kile ambacho masikio yetu husikia.

> 💁 Huenda umesikia kuhusu sauti ya biti 8, ambayo mara nyingi huitwa LoFi. Hii ni sauti iliyopimwa kwa kutumia biti 8 pekee, yaani kuanzia -128 hadi 127. Sauti ya kompyuta za kwanza ilikuwa na biti 8 tu kutokana na vizuizi vya maunzi, kwa hivyo aina hii huonekana mara nyingi katika michezo ya zamani ya video.

Sampuli hizi huchukuliwa mara nyingi sana kwa sekunde, kwa kutumia viwango maalum vya sampuli vinavyopimwa kwa KHz (maelfu ya vipimo kwa sekunde). Huduma za utiririshaji wa muziki hutumia 48KHz kwa sauti nyingi, lakini baadhi ya sauti za 'lossless' hutumia hadi 96KHz au hata 192KHz. Kadiri kiwango cha sampuli kinavyokuwa cha juu, ndivyo sauti inavyokaribia zaidi sauti asilia, hadi kiwango fulani. Kuna mjadala kuhusu iwapo binadamu wanaweza kutambua tofauti ya zaidi ya 48KHz.

✅ Fanya utafiti: Ikiwa unatumia huduma ya utiririshaji wa muziki, hutumia kiwango na ukubwa gani wa sampuli? Ikiwa unatumia CD, kiwango na ukubwa wa sampuli ya sauti ya CD ni upi?

Kuna miundo mbalimbali ya data ya sauti. Huenda umesikia kuhusu faili za mp3—data ya sauti iliyobanwa ili kupunguza ukubwa wake bila kupoteza ubora wowote. Sauti ambayo haijabanwa mara nyingi huhifadhiwa kama faili ya WAV—faili hii ina baiti 44 za taarifa ya kichwa, zikifuatiwa na data ghafi ya sauti. Kichwa kina taarifa kama vile kiwango cha sampuli (kwa mfano, 16000 kwa 16KHz) na ukubwa wa sampuli (16 kwa biti 16), na idadi ya chaneli. Baada ya kichwa, faili ya WAV huwa na data ghafi ya sauti.

> 🎓 Chaneli humaanisha idadi ya mitiririko tofauti ya sauti inayounda sauti hiyo. Kwa mfano, sauti ya stereo yenye sauti ya kushoto na kulia huwa na chaneli 2. Kwa sauti ya mfumo wa ukumbi wa nyumbani wa 7.1, kutakuwa na chaneli 8.

### Ukubwa wa data ya sauti

Data ya sauti ni kubwa kiasi. Kwa mfano, kunasa sauti isiyobanwa ya biti 16 kwa 16KHz (kiwango kinachofaa vya kutosha kwa matumizi na modeli ya sauti kuwa maandishi), huchukua 32KB za data kwa kila sekunde ya sauti:

* Biti 16 humaanisha baiti 2 kwa kila sampuli (Baiti 1 ni biti 8).
* 16KHz ni sampuli 16,000 kwa sekunde.
* 16,000 x baiti 2 = baiti 32,000 kwa sekunde.

Hii inaonekana kuwa kiasi kidogo cha data, lakini ikiwa unatumia kidhibiti kidogo chenye kumbukumbu finyu, inaweza kuwa nyingi. Kwa mfano, Wio Terminal ina kumbukumbu ya 192KB, ambayo inahitaji kuhifadhi msimbo wa programu na vigeu. Hata kama msimbo wa programu yako ungekuwa mdogo sana, usingeweza kunasa sauti ya zaidi ya sekunde 5.

Vidhibiti vidogo vinaweza kufikia hifadhi ya ziada, kama vile kadi za SD au kumbukumbu ya flash. Unapounda kifaa cha IoT kinachonasa sauti, utahitaji kuhakikisha kuwa una hifadhi ya ziada na kwamba msimbo wako unaandika sauti iliyonaswa kutoka kwenye maikrofoni moja kwa moja kwenye hifadhi hiyo. Unapotuma sauti kwenye wingu, itiririshe kutoka kwenye hifadhi hadi kwenye ombi la wavuti. Kwa njia hiyo unaweza kuepuka kuishiwa na kumbukumbu kwa kujaribu kuhifadhi kipande kizima cha data ya sauti kwenye kumbukumbu kwa wakati mmoja.

## Nasa sauti kutoka kwenye kifaa chako cha IoT

Kifaa chako cha IoT kinaweza kuunganishwa na maikrofoni ili kunasa sauti, tayari kwa kubadilishwa kuwa maandishi. Pia kinaweza kuunganishwa na spika ili kutoa sauti. Katika masomo yanayofuata, hili litatumiwa kutoa mrejesho wa sauti, lakini ni vyema kusanidi spika sasa ili kujaribu maikrofoni.

### Kazi — sanidi maikrofoni na spika zako

Fuata mwongozo unaofaa ili kusanidi maikrofoni na spika za kifaa chako cha IoT:

* [Arduino - Wio Terminal](wio-terminal-microphone.md)
* [Kompyuta ya ubao mmoja - Raspberry Pi](pi-microphone.md)
* [Kompyuta ya ubao mmoja - Kifaa pepe](virtual-device-microphone.md)

### Kazi — nasa sauti

Fuata mwongozo unaofaa ili kunasa sauti kwenye kifaa chako cha IoT:

* [Arduino - Wio Terminal](wio-terminal-audio.md)
* [Kompyuta ya ubao mmoja - Raspberry Pi](pi-audio.md)
* [Kompyuta ya ubao mmoja - Kifaa pepe](virtual-device-audio.md)

## Sauti kuwa maandishi

Kubadilisha sauti kuwa maandishi, au utambuzi wa sauti, huhusisha kutumia AI kubadilisha maneno katika ishara ya sauti kuwa maandishi.

### Miundo ya utambuzi wa sauti

Ili kubadilisha sauti kuwa maandishi, sampuli kutoka kwenye ishara ya sauti huunganishwa pamoja na kuingizwa kwenye modeli ya mashine kujifunza inayotegemea mtandao wa neva unaojirudia (RNN). Hii ni aina ya modeli ya mashine kujifunza inayoweza kutumia data ya awali kufanya uamuzi kuhusu data inayoingia. Kwa mfano, RNN inaweza kutambua kipande kimoja cha sampuli za sauti kama sauti ya 'Hel', na inapopokea kipande kingine inachodhani kuwa ni sauti ya 'lo', inaweza kukiunganisha na sauti iliyotangulia, kubaini kuwa 'Hello' ni neno halali na kulichagua kama matokeo.

Miundo ya ML hukubali data yenye ukubwa uleule kila mara. Kiainisha picha ulichounda katika somo lililotangulia hubadilisha ukubwa wa picha kuwa ukubwa maalum na kuzichakata. Ndivyo ilivyo pia kwa miundo ya sauti; lazima ichakate vipande vya sauti vyenye ukubwa maalum. Miundo ya sauti inahitaji kuweza kuunganisha matokeo ya utabiri mbalimbali ili kupata jibu, na hivyo kuitofautisha 'Hi' na 'Highway', au 'flock' na 'floccinaucinihilipilification'.

Miundo ya sauti pia imeendelea vya kutosha kuelewa muktadha na inaweza kusahihisha maneno inayotambua kadiri sauti zaidi zinavyochakatwa. Kwa mfano, ukisema "I went to the shops to get two bananas and an apple too", utakuwa umetumia maneno matatu yanayosikika sawa lakini yanaandikwa tofauti—to, two na too. Miundo ya sauti inaweza kuelewa muktadha na kutumia tahajia inayofaa ya neno.

> 💁 Baadhi ya huduma za sauti huruhusu ubinafsishaji ili zifanye kazi vizuri zaidi katika mazingira yenye kelele kama vile viwandani, au kwa maneno maalum ya sekta kama vile majina ya kemikali. Ubinafsishaji huu hufundishwa kwa kutoa sampuli za sauti na maandishi yake, na hutumia uhamishaji wa mafunzo, kama vile ulivyofundisha kiainisha picha kwa kutumia picha chache tu katika somo lililotangulia.

### Faragha

Unapotumia sauti kuwa maandishi katika kifaa cha IoT cha watumiaji, faragha ni muhimu sana. Vifaa hivi husikiliza sauti mfululizo, kwa hivyo kama mtumiaji hutaki kila kitu unachosema kitumwe kwenye wingu na kubadilishwa kuwa maandishi. Hili halitumii tu kipimo data kingi cha Intaneti, bali pia lina athari kubwa kwa faragha, hasa pale baadhi ya watengenezaji wa vifaa mahiri wanapochagua sauti bila mpangilio ili [wanadamu walinganishe na maandishi yaliyotengenezwa ili kusaidia kuboresha modeli yao](https://www.theverge.com/2019/4/10/18305378/amazon-alexa-ai-voice-assistant-annotation-listen-private-recordings).

Unataka kifaa chako mahiri kitume sauti kwenye wingu ichakatwe tu unapokitumia, si kinaposikia sauti nyumbani kwako, ambayo inaweza kujumuisha mikutano ya faragha au mazungumzo ya karibu. Vifaa vingi mahiri hufanya kazi kwa kutumia *neno la kuamsha*, kauli muhimu kama vile "Alexa", "Hey Siri" au "OK Google" inayosababisha kifaa 'kuamka' na kusikiliza unachosema hadi kitambue kusimama kwa usemi wako, jambo linaloonyesha kuwa umemaliza kuzungumza na kifaa.

> 🎓 Utambuzi wa neno la kuamsha pia huitwa *utambuzi wa maneno muhimu* au *utambuzi wa maneno muhimu*.

Maneno haya ya kuamsha hutambuliwa kwenye kifaa, si kwenye wingu. Vifaa hivi mahiri vina miundo midogo ya AI inayoendeshwa kwenye kifaa na kusikiliza neno la kuamsha; neno hilo linapotambuliwa, kifaa huanza kutiririsha sauti kwenye wingu ili itambuliwe. Miundo hii imebobea sana, na husikiliza tu neno la kuamsha.

> 💁 Baadhi ya kampuni za teknolojia zinaongeza faragha kwenye vifaa vyao kwa kufanya baadhi ya ubadilishaji wa sauti kuwa maandishi kwenye kifaa. Apple imetangaza kwamba kama sehemu ya masasisho yake ya iOS na macOS ya mwaka 2021, itasaidia ubadilishaji wa sauti kuwa maandishi kwenye kifaa, na itaweza kushughulikia maombi mengi bila kuhitaji kutumia wingu. Hili linawezekana kwa sababu vifaa vyao vina vichakataji vyenye nguvu vinavyoweza kuendesha miundo ya ML.

✅ Unafikiri kuna athari gani za faragha na kimaadili za kuhifadhi sauti inayotumwa kwenye wingu? Je, sauti hii inapaswa kuhifadhiwa, na ikiwa ndivyo, ihifadhiweje? Je, unafikiri kutumia rekodi kwa ajili ya utekelezaji wa sheria ni suluhu inayofaa kwa kupoteza faragha?

Utambuzi wa neno la kuamsha kwa kawaida hutumia mbinu inayojulikana kama TinyML, yaani kubadilisha miundo ya ML ili iweze kuendeshwa kwenye vidhibiti vidogo. Miundo hii ni midogo na hutumia nishati kidogo sana inapokuwa inaendeshwa.

Ili kuepuka ugumu wa kufunza na kutumia modeli ya neno la kuamsha, kipima muda mahiri unachojenga katika somo hili kitatumia kitufe kuwasha utambuzi wa matamshi.

> 💁 Ikiwa ungependa kujaribu kuunda modeli ya utambuzi wa neno la kuamsha itakayoendeshwa kwenye Wio Terminal au Raspberry Pi, angalia mafunzo haya ya [kujibu sauti yako kutoka Edge Impulse](https://docs.edgeimpulse.com/docs/responding-to-your-voice). Ikiwa ungependa kutumia kompyuta yako kufanya hivi, unaweza kujaribu mwongozo wa [kuanza haraka na Custom Keyword kwenye nyaraka za Microsoft](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn).

## Badilisha matamshi kuwa maandishi

![Nembo ya huduma za matamshi](../../../../../translated_images/sw/azure-speech-logo.a1f08c4befb0159f.webp)

Kama ilivyo kwa uainishaji wa picha katika mradi uliopita, kuna huduma za AI zilizotayarishwa ambazo zinaweza kuchukua matamshi kama faili ya sauti na kuyabadilisha kuwa maandishi. Huduma mojawapo ni Speech Service, ambayo ni sehemu ya Cognitive Services, huduma za AI zilizotayarishwa unazoweza kutumia kwenye programu zako.

### Kazi - sanidi rasilimali ya AI ya matamshi

1. Unda Kikundi cha Rasilimali kwa ajili ya mradi huu kinachoitwa `smart-timer`

1. Tumia amri ifuatayo kuunda rasilimali ya matamshi ya bila malipo:

    ```sh
    az cognitiveservices account create --name smart-timer \
                                        --resource-group smart-timer \
                                        --kind SpeechServices \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Badilisha `<location>` kwa eneo ulilotumia ulipounda Kikundi cha Rasilimali.

1. Utahitaji ufunguo wa API ili kufikia rasilimali ya matamshi kutoka kwenye msimbo wako. Tekeleza amri ifuatayo ili kupata ufunguo huo:

    ```sh
    az cognitiveservices account keys list --name smart-timer \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Nakili mojawapo ya funguo.

### Kazi - badilisha matamshi kuwa maandishi

Fuata mwongozo husika wa kubadilisha matamshi kuwa maandishi kwenye kifaa chako cha IoT:

* [Arduino - Wio Terminal](wio-terminal-speech-to-text.md)
* [Kompyuta ya bodi moja - Raspberry Pi](pi-speech-to-text.md)
* [Kompyuta ya bodi moja - kifaa pepe](virtual-device-speech-to-text.md)

---

## 🚀 Changamoto

Utambuzi wa matamshi umekuwepo kwa muda mrefu, na unaendelea kuboreshwa. Chunguza uwezo wake wa sasa na ulinganishe jinsi ulivyobadilika baada ya muda, ikiwemo usahihi wa unukuzi wa mashine ikilinganishwa na wa binadamu.

Unafikiri mustakabali wa utambuzi wa matamshi utakuwaje?

## Jaribio baada ya somo

[Jaribio baada ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/42)

## Mapitio na Kujisomea

* Soma kuhusu aina mbalimbali za maikrofoni na jinsi zinavyofanya kazi katika makala ya [tofauti kati ya maikrofoni za dynamic na condenser kwenye Musician's HQ](https://musicianshq.com/whats-the-difference-between-dynamic-and-condenser-microphones/).
* Soma zaidi kuhusu huduma ya matamshi ya Cognitive Services katika [nyaraka za huduma ya matamshi kwenye Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/?WT.mc_id=academic-17441-jabenn)
* Soma kuhusu utambuzi wa maneno muhimu katika [nyaraka za utambuzi wa maneno muhimu kwenye Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn)

## Kazi

[](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->