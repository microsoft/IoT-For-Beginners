# Kagua bidhaa zilizopo kwenye kifaa cha IoT

![Muhtasari wa somo huu kwa michoro ya sketchnote](../../../../../translated_images/sw/lesson-20.0211df9551a8abb3.webp)

> Sketchnote imechorwa na [Nitya Narasimhan](https://github.com/nitya). Bofya picha ili kuona toleo kubwa zaidi.

## Jaribio la kabla ya somo

[Jaribio la kabla ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/39)

## Utangulizi

Katika somo lililopita ulijifunza kuhusu matumizi mbalimbali ya utambuzi wa vitu katika biashara ya rejareja. Pia ulijifunza jinsi ya kufunza kitambua-vitu ili kitambue bidhaa zilizopo. Katika somo hili utajifunza jinsi ya kutumia kitambua-vitu chako kutoka kwenye kifaa chako cha IoT ili kuhesabu bidhaa zilizopo.

Katika somo hili tutashughulikia:

* [Kuhesabu bidhaa zilizopo](#stock-counting)
* [Piga simu kwa kitambua-vitu chako kutoka kwenye kifaa chako cha IoT](#call-your-object-detector-from-your-iot-device)
* [Visanduku vya mipaka](#bounding-boxes)
* [Funza upya modeli](#retrain-the-model)
* [Hesabu bidhaa zilizopo](#count-stock)

> 🗑 Hili ndilo somo la mwisho katika mradi huu, kwa hivyo baada ya kukamilisha somo hili na kazi ya nyumbani, usisahau kusafisha huduma zako za wingu. Utahitaji huduma hizo ili kukamilisha kazi ya nyumbani, kwa hivyo hakikisha umeikamilisha kwanza.
>
> Rejelea [mwongozo wa kusafisha mradi wako](../../../clean-up.md) ikiwa unahitaji maelekezo ya jinsi ya kufanya hivi.

## Kuhesabu bidhaa zilizopo

Vitambua-vitu vinaweza kutumika kukagua bidhaa zilizopo, ama kwa kuzihesabu au kuhakikisha ziko mahali zinapostahili. Vifaa vya IoT vyenye kamera vinaweza kuwekwa sehemu mbalimbali dukani ili kufuatilia bidhaa zilizopo, kuanzia maeneo muhimu ambako ni muhimu kujaza bidhaa tena, kama vile sehemu ambako huhifadhiwa idadi ndogo ya bidhaa zenye thamani kubwa.

Kwa mfano, ikiwa kamera inaelekezwa kwenye rafu inayoweza kubeba makopo 8 ya nyanya iliyosagwa, na kitambua-vitu kikagundua makopo 7 pekee, basi moja halipo na linahitaji kujazwa tena.

![Makopo 7 ya nyanya iliyosagwa kwenye rafu, 4 kwenye safu ya juu, 3 juu yake](../../../../../translated_images/sw/stock-7-cans-tomato-paste.f86059cc573d7bec.webp)

Katika picha iliyo hapo juu, kitambua-vitu kimegundua makopo 7 ya nyanya iliyosagwa kwenye rafu inayoweza kubeba makopo 8. Kifaa cha IoT kinaweza kutuma arifa kuhusu hitaji la kujaza bidhaa tena, na pia kinaweza kuonyesha mahali bidhaa iliyokosekana ilipokuwa. Hii ni data muhimu ikiwa unatumia roboti kujaza rafu.

> 💁 Kutegemea duka na umaarufu wa bidhaa, huenda bidhaa zisijazwe tena ikiwa kopo 1 pekee ndilo limekosekana. Utahitaji kujenga algoriti inayoamua wakati wa kujaza bidhaa tena kulingana na bidhaa zako, wateja na vigezo vingine.

✅ Ni katika hali gani nyingine unaweza kuchanganya utambuzi wa vitu na roboti?

Wakati mwingine bidhaa zisizo sahihi zinaweza kuwekwa kwenye rafu. Hii inaweza kusababishwa na makosa ya binadamu wakati wa kujaza rafu tena, au wateja kubadili mawazo kuhusu ununuzi na kurudisha bidhaa kwenye nafasi ya kwanza inayopatikana. Ikiwa bidhaa hiyo haiharibiki, kama vile bidhaa za makopo, hili ni kero tu. Ikiwa ni bidhaa inayoharibika kama vile bidhaa zilizogandishwa au zilizopozwa, huenda bidhaa hiyo isiuzike tena kwa sababu inaweza kuwa vigumu kujua ilikaa nje ya friza kwa muda gani.

Utambuzi wa vitu unaweza kutumiwa kugundua bidhaa zisizotarajiwa, na tena kumtahadharisha mtu au roboti ili irudishe bidhaa hiyo mara tu inapogunduliwa.

![Kopo la mahindi machanga lililowekwa kimakosa kwenye rafu ya nyanya iliyosagwa](../../../../../translated_images/sw/stock-rogue-corn.be1f3ada8c457854.webp)

Katika picha iliyo hapo juu, kopo la mahindi machanga limewekwa kwenye rafu karibu na nyanya iliyosagwa. Kitambua-vitu kimegundua hili, hivyo kifaa cha IoT kinaweza kumjulisha mtu au roboti ili irudishe kopo mahali pake panapostahili.

## Piga simu kwa kitambua-vitu chako kutoka kwenye kifaa chako cha IoT

Kitambua-vitu ulichofunza katika somo lililopita kinaweza kuitwa kutoka kwenye kifaa chako cha IoT.

### Kazi - chapisha marudio ya kitambua-vitu chako

Marudio huchapishwa kutoka kwenye tovuti ya Custom Vision.

1. Fungua tovuti ya Custom Vision kwenye [CustomVision.ai](https://customvision.ai) na uingie ikiwa bado haijafunguliwa. Kisha fungua `stock-detector` mradi wako.

1. Chagua kichupo cha **Utendaji** kutoka kwenye chaguo zilizo juu

1. Chagua marudio ya hivi karibuni kutoka kwenye orodha ya *Marudio* iliyo pembeni

1. Chagua kitufe cha **Chapisha** cha marudio hayo

    ![Kitufe cha kuchapisha](../../../../../translated_images/sw/custom-vision-object-detector-publish-button.34ee379fc650ccb9.webp)

1. Katika kisanduku cha mazungumzo cha *Chapisha Modeli* , weka *rasilimali ya Utabiri* kuwa `stock-detector-prediction` rasilimali uliyounda katika somo lililopita. Acha jina kama lilivyo `Iteration2`, kisha uchague kitufe cha **Chapisha** .

1. Baada ya kuchapisha, chagua kitufe cha **URL ya Utabiri** . Hii itaonyesha maelezo ya API ya utabiri, na utayahitaji ili kuiita modeli kutoka kwenye kifaa chako cha IoT. Sehemu ya chini imeandikwa *Ikiwa una faili ya picha*, na haya ndiyo maelezo unayotaka. Nakili URL inayoonyeshwa; itakuwa na muundo kama huu:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/detect/iterations/Iteration2/image
    ```

    Ambapo `<location>` patakuwa mahali ulipotumia ulipounda rasilimali yako ya custom vision, na `<id>` patakuwa kitambulisho kirefu kilichoundwa kwa herufi na nambari.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/sw/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Marudio mapya yanapochapishwa, yatakuwa na jina tofauti. Unafikiri ungebadilishaje marudio ambayo kifaa cha IoT kinatumia?

### Kazi - ita kitambua-vitu chako kutoka kwenye kifaa chako cha IoT

Fuata mwongozo unaofaa hapa chini ili kutumia kitambua-vitu kutoka kwenye kifaa chako cha IoT:

* [Arduino - Wio Terminal](wio-terminal-object-detector.md)
* [Kompyuta ya bodi moja - Raspberry Pi/Kifaa pepe](single-board-computer-object-detector.md)

## Visanduku vya mipaka

Unapotumia kitambua-vitu, hupati tu vitu vilivyogunduliwa pamoja na lebo na uwezekano wake, bali pia hupata visanduku vya mipaka vya vitu hivyo. Hivi hufafanua mahali ambapo kitambua-vitu kiligundua kitu hicho kwa uwezekano uliotolewa.

> 💁 Kisanduku cha mpaka ni kisanduku kinachofafanua eneo lililo na kitu kilichogunduliwa, yaani kisanduku kinachoonyesha mpaka wa kitu hicho.

Matokeo ya utabiri katika kichupo cha **Utabiri** katika Custom Vision huwa na visanduku vya mipaka vilivyochorwa kwenye picha iliyotumwa kwa utabiri.

![Makopo 4 ya nyanya iliyosagwa kwenye rafu yenye utabiri wa makopo 4 yaliyogunduliwa kwa viwango vya 35.8%, 33.5%, 25.7% na 16.6%](../../../../../translated_images/sw/custom-vision-stock-prediction.942266ab1bcca341.webp)

Katika picha iliyo hapo juu, makopo 4 ya nyanya iliyosagwa yaligunduliwa. Katika matokeo, kila kitu kilichogunduliwa kimewekewa mraba mwekundu, unaoonyesha kisanduku cha mpaka cha kitu hicho kwenye picha.

✅ Fungua utabiri katika Custom Vision na uangalie visanduku vya mipaka.

Visanduku vya mipaka hufafanuliwa kwa thamani 4 - juu, kushoto, urefu na upana. Thamani hizi ziko kwenye kipimo cha 0-1, zikionyesha nafasi kama asilimia ya ukubwa wa picha. Asili (nafasi ya 0,0) iko kwenye kona ya juu kushoto ya picha, kwa hivyo thamani ya juu ni umbali kutoka juu, na chini ya kisanduku cha mpaka ni thamani ya juu pamoja na urefu.

![Kisanduku cha mpaka kuzunguka kopo la nyanya iliyosagwa](../../../../../translated_images/sw/bounding-box.1420a7ea0d3d15f7.webp)

Picha iliyo hapo juu ina upana wa pikseli 600 na urefu wa pikseli 800. Kisanduku cha mpaka kinaanzia pikseli 320 kutoka juu, hivyo kuratibu ya juu ni 0.4 (800 x 0.4 = 320). Kutoka kushoto, kisanduku cha mpaka kinaanzia pikseli 240 kuelekea kulia, hivyo kuratibu ya kushoto ni 0.4 (600 x 0.4 = 240). Urefu wa kisanduku cha mpaka ni pikseli 240, hivyo thamani ya urefu ni 0.3 (800 x 0.3 = 240). Upana wa kisanduku cha mpaka ni pikseli 120, hivyo thamani ya upana ni 0.2 (600 x 0.2 = 120).

| Kuratibu | Thamani |
| ---------- | ----: |
| Juu        | 0.4   |
| Kushoto       | 0.4   |
| Urefu     | 0.3   |
| Upana      | 0.2   |

Kutumia thamani za asilimia kuanzia 0-1 kunamaanisha kwamba bila kujali ukubwa ambao picha imebadilishwa, kisanduku cha mpaka huanzia sehemu ya 0.4 ya upana na urefu, na kina urefu wa sehemu ya 0.3 na upana wa sehemu ya 0.2.

Unaweza kutumia visanduku vya mipaka pamoja na uwezekano ili kutathmini usahihi wa ugunduzi. Kwa mfano, kitambua-vitu kinaweza kugundua vitu vingi vinavyoingiliana, kama vile kugundua kopo moja ndani ya jingine. Msimbo wako unaweza kukagua visanduku vya mipaka, kutambua kwamba hili haliwezekani, na kupuuza vitu vyovyote vinavyoingiliana sana na vitu vingine.

![Visanduku viwili vya mipaka vinavyoingiliana juu ya kopo la nyanya iliyosagwa](../../../../../translated_images/sw/overlap-object-detection.d431e03cae75072a.webp)

Katika mfano ulio hapo juu, kisanduku kimoja cha mpaka kilionyesha kopo la nyanya iliyosagwa lililotabiriwa kwa 78.3%. Kisanduku cha pili cha mpaka ni kidogo kwa kiasi na kiko ndani ya kisanduku cha kwanza cha mpaka, kikiwa na uwezekano wa 64.3%. Msimbo wako unaweza kukagua visanduku vya mipaka, kuona kwamba vinaingiliana kabisa, na kupuuza uwezekano wa chini kwa kuwa hakuna uwezekano wa kopo moja kuwa ndani ya jingine.

✅ Je, unaweza kufikiria hali ambapo ni sahihi kugundua kitu kimoja ndani ya kingine?

## Funza upya modeli

Kama ilivyo kwa kiainishaji picha, unaweza kufunza upya modeli yako kwa kutumia data iliyonaswa na kifaa chako cha IoT. Kutumia data hii ya ulimwengu halisi kutahakikisha kwamba modeli yako inafanya kazi vizuri inapotumiwa kutoka kwenye kifaa chako cha IoT.

Tofauti na kiainishaji picha, huwezi kuweka tu lebo kwenye picha. Badala yake, unahitaji kukagua kila kisanduku cha mpaka kilichogunduliwa na modeli. Ikiwa kisanduku kimezunguka kitu kisicho sahihi, kinahitaji kufutwa; ikiwa kiko mahali pasipo sahihi, kinahitaji kurekebishwa.

### Kazi - funza upya modeli

1. Hakikisha umenasa picha mbalimbali kwa kutumia kifaa chako cha IoT.

1. Kutoka kwenye kichupo cha **Utabiri** , chagua picha. Utaona visanduku vyekundu vinavyoonyesha visanduku vya mipaka vya vitu vilivyogunduliwa.

1. Pitia kila kisanduku cha mpaka. Kichague kwanza ili uone dirisha ibukizi linaloonyesha lebo. Tumia vishikio vilivyo kwenye pembe za kisanduku cha mpaka kurekebisha ukubwa ikihitajika. Ikiwa lebo si sahihi, iondoe kwa kutumia kitufe cha **X** na uongeze lebo sahihi. Ikiwa kisanduku cha mpaka hakina kitu ndani yake, kifute kwa kutumia kitufe cha pipa la taka.

1. Funga kihariri ukimaliza, na picha itahamishwa kutoka kwenye kichupo cha **Utabiri** kwenda kwenye kichupo cha **Picha za Mafunzo** . Rudia mchakato huu kwa utabiri wote.

1. Tumia kitufe cha **Funza** ili kufunza upya modeli yako. Baada ya kufunzwa, chapisha marudio hayo na usasishe kifaa chako cha IoT ili kitumie URL ya marudio mapya.

1. Sambaza msimbo wako tena na ujaribu kifaa chako cha IoT.

## Hesabu bidhaa zilizopo

Kwa kutumia idadi ya vitu vilivyogunduliwa pamoja na visanduku vya mipaka, unaweza kuhesabu bidhaa zilizopo kwenye rafu.

### Kazi - hesabu bidhaa zilizopo

Fuata mwongozo unaofaa hapa chini ili kuhesabu bidhaa zilizopo kwa kutumia matokeo kutoka kwa kitambua-vitu kwenye kifaa chako cha IoT:

* [Arduino - Wio Terminal](wio-terminal-count-stock.md)
* [Kompyuta ya bodi moja - Raspberry Pi/Kifaa pepe](single-board-computer-count-stock.md)

---

## 🚀 Changamoto

Je, unaweza kugundua bidhaa zisizo sahihi? Funza modeli yako kwa vitu vingi, kisha usasishe programu yako ili ikuarifu ikiwa bidhaa zisizo sahihi zitagunduliwa.

Unaweza hata kwenda hatua zaidi na kugundua bidhaa zilizo kando kando kwenye rafu moja, na kuona kama kuna kitu kimewekwa mahali pasipofaa kwa kuweka mipaka ya visanduku vya mipaka.

## Jaribio la baada ya somo

[Jaribio la baada ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/40)

## Mapitio na Kujisomea

* Jifunze zaidi kuhusu jinsi ya kubuni mfumo kamili wa kugundua bidhaa zilizopo kuanzia mwanzo hadi mwisho katika [mwongozo wa muundo wa kutambua bidhaa zilizoisha kwenye rafu kupitia edge kwenye Microsoft Docs](https://docs.microsoft.com/hybrid/app-solutions/pattern-out-of-stock-at-edge?WT.mc_id=academic-17441-jabenn)
* Jifunze njia nyingine za kujenga suluhisho kamili za rejareja kwa kuchanganya huduma mbalimbali za IoT na wingu kwa kutazama [Mambo ya ndani ya suluhisho la rejareja - Maonyesho ya vitendo! video kwenye YouTube](https://www.youtube.com/watch?v=m3Pc300x2Mw).

## Kazi ya nyumbani

[Tumia kitambua-vitu chako kwenye edge](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->