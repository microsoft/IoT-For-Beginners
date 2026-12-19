# Angalia ubora wa matunda kutoka kwenye kifaa cha IoT

![Muhtasari wa somo huu kwa mchoro wa maandishi](../../../../../translated_images/sw/lesson-16.215daf18b00631fb.webp)

> Mchoro wa maandishi umetengenezwa na [Nitya Narasimhan](https://github.com/nitya). Bofya picha ili uone toleo kubwa zaidi.

## Jaribio la kabla ya somo

[Jaribio la kabla ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/31)

## Utangulizi

Katika somo lililopita ulijifunza kuhusu viainishaji vya picha, na jinsi ya kuvifunza kutambua matunda mazuri na mabovu. Ili kutumia kiainishaji hiki cha picha katika programu ya IoT, unahitaji kuweza kunasa picha kwa kutumia aina fulani ya kamera, na kuituma picha hiyo kwenye wingu ili iainishwe.

Katika somo hili utajifunza kuhusu vitambuzi vya kamera, na jinsi ya kuvitumia pamoja na kifaa cha IoT kunasa picha. Pia utajifunza jinsi ya kuita kiainishaji cha picha kutoka kwenye kifaa chako cha IoT.

Katika somo hili tutashughulikia:

* [Vitambuzi vya kamera](#camera-sensors)
* [Nasa picha kwa kutumia kifaa cha IoT](#capture-an-image-using-an-iot-device)
* [Chapisha kiainishaji chako cha picha](#publish-your-image-classifier)
* [Ainisha picha kutoka kwenye kifaa chako cha IoT](#classify-images-from-your-iot-device)
* [Boresha modeli](#Improve-the-model)

## Vitambuzi vya kamera

Vitambuzi vya kamera, kama jina linavyodokeza, ni kamera unazoweza kuunganisha kwenye kifaa chako cha IoT. Zinaweza kupiga picha tuli, au kurekodi video inayoendelea. Baadhi hurudisha data ghafi ya picha, ilhali nyingine hubana data ya picha na kuihifadhi katika faili ya picha kama JPEG au PNG. Kwa kawaida, kamera zinazofanya kazi na vifaa vya IoT ni ndogo zaidi na zina mwonekano wa chini kuliko ulivyozoea, lakini unaweza kupata kamera zenye mwonekano wa juu zinazoweza kushindana na simu za hadhi ya juu. Unaweza kupata aina mbalimbali za lenzi zinazoweza kubadilishwa, mipangilio ya kamera nyingi, kamera za joto za infrared, au kamera za UV.

![Mwanga kutoka kwenye mandhari hupita kwenye lenzi na kuelekezwa kwenye kihisi cha CMOS](../../../../../translated_images/sw/cmos-sensor.75f9cd74decb1371.webp)

Vitambuzi vingi vya kamera hutumia vitambuzi vya picha ambavyo kila pikseli ni fotodiodi. Lenzi huelekeza picha kwenye kihisi cha picha, na maelfu au mamilioni ya fotodiodi hutambua mwanga unaoangukia kwenye kila moja na kurekodi kama data ya pikseli.

> 💁 Lenzi hugeuza picha, kisha kihisi cha kamera hugeuza picha tena ili iwe upande sahihi. Hali ni vivyo hivyo machoni mwako—unachokiona hutambuliwa kikiwa kimegeuzwa juu chini nyuma ya jicho lako, kisha ubongo wako hukisahihisha.

> 🎓 Kihisi cha picha hujulikana kama Kihisi cha Pikseli Amilifu (APS), na aina maarufu zaidi ya APS ni kihisi cha semikondakta ya oksidi ya metali inayosaidiana, au CMOS. Huenda umesikia istilahi kihisi cha CMOS ikitumika kurejelea vitambuzi vya kamera.

Vitambuzi vya kamera ni vitambuzi vya kidijitali, vinavyotuma data ya picha kama data ya kidijitali, kwa kawaida kwa msaada wa maktaba inayowezesha mawasiliano. Kamera huunganishwa kwa kutumia itifaki kama SPI ili ziweze kutuma kiasi kikubwa cha data—picha ni kubwa zaidi kuliko nambari moja kutoka kwenye kihisi kama vile kihisi cha halijoto.

✅ Kuna vikwazo gani kuhusu ukubwa wa picha kwenye vifaa vya IoT? Fikiria hasa vikwazo vya maunzi ya vidhibiti vidogo.

## Nasa picha kwa kutumia kifaa cha IoT

Unaweza kutumia kifaa chako cha IoT kunasa picha itakayoainishwa.

### Kazi - nasa picha kwa kutumia kifaa cha IoT

Fuata mwongozo unaofaa wa kunasa picha kwa kutumia kifaa chako cha IoT:

* [Arduino - Wio Terminal](wio-terminal-camera.md)
* [Kompyuta ya ubao mmoja - Raspberry Pi](pi-camera.md)
* [Kompyuta ya ubao mmoja - kifaa pepe](virtual-device-camera.md)

## Chapisha kiainishaji chako cha picha

Ulifunza kiainishaji chako cha picha katika somo lililopita. Kabla ya kukitumia kutoka kwenye kifaa chako cha IoT, unahitaji kuchapisha modeli hiyo.

### Marudio ya modeli

Wakati modeli yako ilipokuwa ikifunzwa katika somo lililopita, huenda uligundua kuwa kichupo cha **Utendaji** kinaonyesha marudio upande wa pembeni. Ulipofunza modeli kwa mara ya kwanza, ungeona *Marudio ya 1* katika mafunzo. Ulipoboresha modeli kwa kutumia picha za utabiri, ungeona *Marudio ya 2* katika mafunzo.

Kila unapofunza modeli, unapata marudio mapya. Hii ni njia ya kufuatilia matoleo tofauti ya modeli yako yaliyofunzwa kwa seti tofauti za data. Unapofanya **Jaribio la Haraka**, kuna menyu kunjuzi unayoweza kutumia kuchagua marudio, ili uweze kulinganisha matokeo katika marudio mengi.

Ukiridhika na marudio fulani, unaweza kuyachapisha ili yaweze kutumiwa na programu za nje. Kwa njia hii unaweza kuwa na toleo lililochapishwa ambalo vifaa vyako vinatumia, kisha ufanyie kazi toleo jipya kupitia marudio kadhaa na kulichapisha ukiridhika nalo.

### Kazi - chapisha marudio

Marudio huchapishwa kutoka kwenye tovuti ya Custom Vision.

1. Fungua tovuti ya Custom Vision kwenye [CustomVision.ai](https://customvision.ai) na uingie ikiwa bado hujaifungua. Kisha fungua `fruit-quality-detector` mradi wako.

1. Chagua kichupo cha **Utendaji** kutoka kwenye chaguo zilizo juu

1. Chagua marudio ya hivi karibuni kutoka kwenye orodha ya *Marudio* iliyo pembeni

1. Chagua kitufe cha **Chapisha** cha marudio hayo

    ![Kitufe cha kuchapisha](../../../../../translated_images/sw/custom-vision-publish-button.b7174e1977b0c33b.webp)

1. Katika kidirisha cha *Chapisha Modeli* , weka *Rasilimali ya Utabiri* kuwa `fruit-quality-detector-prediction` rasilimali uliyounda katika somo lililopita. Acha jina kama lilivyo `Iteration2`, kisha uchague kitufe cha **Chapisha** .

1. Baada ya kuchapisha, chagua kitufe cha **URL ya Utabiri** . Hii itaonyesha maelezo ya API ya utabiri, na utayahitaji ili kuita modeli kutoka kwenye kifaa chako cha IoT. Sehemu ya chini ina lebo *Ikiwa una faili ya picha*, na haya ndiyo maelezo unayohitaji. Nakili URL inayoonyeshwa, ambayo itakuwa mfano kama huu:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/classify/iterations/Iteration2/image
    ```

    Ambapo `<location>` patakuwa mahali ulipotumia ulipounda rasilimali yako ya custom vision, na `<id>` itakuwa kitambulisho kirefu kilichoundwa na herufi na nambari.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/sw/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Marudio mapya yanapochapishwa, yatakuwa na jina tofauti. Unadhani ungebadilishaje marudio yanayotumiwa na kifaa cha IoT?

## Ainisha picha kutoka kwenye kifaa chako cha IoT

Sasa unaweza kutumia maelezo haya ya muunganisho kuita kiainishaji cha picha kutoka kwenye kifaa chako cha IoT.

### Kazi - ainisha picha kutoka kwenye kifaa chako cha IoT

Fuata mwongozo unaofaa wa kuainisha picha kwa kutumia kifaa chako cha IoT:

* [Arduino - Wio Terminal](wio-terminal-classify-image.md)
* [Kompyuta ya ubao mmoja - Raspberry Pi/Kifaa pepe cha IoT](single-board-computer-classify-image.md)

## Boresha modeli

Huenda ukagundua kuwa matokeo unayopata unapotumia kamera iliyounganishwa kwenye kifaa chako cha IoT hayalingani na unavyotarajia. Utabiri si sahihi kila wakati kama ule unaotumia picha zilizopakiwa kutoka kwenye kompyuta yako. Hii ni kwa sababu modeli ilifunzwa kwa data tofauti na ile inayotumiwa kwa utabiri.

Ili kupata matokeo bora zaidi kwa kiainishaji cha picha, unapaswa kufunza modeli kwa kutumia picha zinazofanana kadiri iwezekanavyo na picha zinazotumiwa kwa utabiri. Kwa mfano, ukitumia kamera ya simu yako kunasa picha za mafunzo, ubora wa picha, ukali na rangi vitatofautiana na kamera iliyounganishwa kwenye kifaa cha IoT.

![Picha mbili za ndizi: moja yenye mwonekano wa chini na mwanga hafifu kutoka kwenye kifaa cha IoT, na nyingine yenye mwonekano wa juu na mwanga mzuri kutoka kwenye simu](../../../../../translated_images/sw/banana-picture-compare.174df164dc326a42.webp)

Katika picha iliyo hapo juu, picha ya ndizi iliyo kushoto ilipigwa kwa kutumia Kamera ya Raspberry Pi, na ile iliyo kulia ilipigwa ya ndizi ileile, mahali palepale, kwa kutumia iPhone. Kuna tofauti inayoonekana katika ubora—picha ya iPhone ina ukali zaidi, rangi angavu zaidi na utofauti mkubwa zaidi.

✅ Ni nini kingine kinachoweza kusababisha picha zinazonaswa na kifaa chako cha IoT kupata utabiri usio sahihi? Fikiria mazingira ambamo kifaa cha IoT kinaweza kutumiwa; ni mambo gani yanayoweza kuathiri picha inayonaswa?

Ili kuboresha modeli, unaweza kuifunza tena kwa kutumia picha zilizonaswa kutoka kwenye kifaa cha IoT.

### Kazi - boresha modeli

1. Ainisha picha nyingi za matunda yaliyoiva na ambayo hayajaiva kwa kutumia kifaa chako cha IoT.

1. Katika tovuti ya Custom Vision, funza modeli tena kwa kutumia picha zilizo kwenye kichupo cha *Utabiri* .

    > ⚠️ Unaweza kurejelea [maelekezo ya kufunza tena kiainishaji chako katika somo la 1 ikiwa inahitajika](../1-train-fruit-detector/README.md#retrain-your-image-classifier).

1. Ikiwa picha zako zinaonekana tofauti sana na zile za awali zilizotumiwa kufunza, unaweza kufuta picha zote za awali kwa kuzichagua kwenye kichupo cha *Picha za Mafunzo* na kuchagua kitufe cha **Futa** . Ili kuchagua picha, sogeza kishale chako juu yake na alama ya tiki itaonekana; chagua alama hiyo ya tiki ili kuchagua au kuondoa uteuzi wa picha.

1. Funza marudio mapya ya modeli na uyachapishe kwa kutumia hatua zilizo hapo juu.

1. Sasisha URL ya endpoint kwenye msimbo wako, kisha uendeshe programu tena.

1. Rudia hatua hizi hadi uridhike na matokeo ya utabiri.

---

## 🚀 Changamoto

Mwonekano wa picha au mwanga huathirije utabiri?

Jaribu kubadilisha mwonekano wa picha kwenye msimbo wa kifaa chako na uone kama kunaleta tofauti katika ubora wa picha. Pia jaribu kubadilisha mwanga.

Ikiwa ungetengeneza kifaa cha uzalishaji cha kuuza kwa mashamba au viwanda, ungehakikishaje kinatoa matokeo thabiti kila wakati?

## Jaribio la baada ya somo

[Jaribio la baada ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/32)

## Mapitio na Kujisomea

Ulifunza modeli yako ya custom vision kwa kutumia tovuti. Hii inategemea upatikanaji wa picha—na katika ulimwengu halisi huenda usiweze kupata data ya mafunzo inayolingana na kile kinachonaswa na kamera ya kifaa chako. Unaweza kutatua hili kwa kufunza moja kwa moja kutoka kwenye kifaa chako kwa kutumia API ya mafunzo, ili kufunza modeli kwa kutumia picha zilizonaswa kutoka kwenye kifaa chako cha IoT.

* Soma kuhusu API ya mafunzo kwenye [mwongozo wa kuanza haraka wa kutumia Custom Vision SDK](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/quickstarts/image-classification?WT.mc_id=academic-17441-jabenn&tabs=visual-studio&pivots=programming-language-python)

## Kazi ya nyumbani

[Jibu matokeo ya uainishaji](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->