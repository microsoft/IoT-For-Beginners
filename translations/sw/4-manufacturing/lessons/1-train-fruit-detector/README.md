# Funza kigunduzi cha ubora wa matunda

![Muhtasari wa somo hili kwa michoro ya sketchnote](../../../../../translated_images/sw/lesson-15.843d21afdc6fb2bb.webp)

> Michoro ya sketchnote imechorwa na [Nitya Narasimhan](https://github.com/nitya). Bofya picha ili kuona toleo kubwa zaidi.

Video hii inatoa muhtasari wa huduma ya Azure Custom Vision, huduma itakayojadiliwa katika somo hili.

[![Custom Vision – Ujifunzaji wa Mashine Umerahisishwa | The Xamarin Show](https://img.youtube.com/vi/TETcDLJlWR4/0.jpg)](https://www.youtube.com/watch?v=TETcDLJlWR4)

> 🎥 Bofya picha hapo juu ili kutazama video

## Jaribio la kabla ya somo

[Jaribio la kabla ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/29)

## Utangulizi

Kuibuka kwa hivi karibuni kwa Akili Bandia (AI) na Ujifunzaji wa Mashine (ML) kunawapa wasanidi programu wa siku hizi uwezo mbalimbali. Miundo ya ML inaweza kufunzwa kutambua vitu tofauti kwenye picha, ikiwemo matunda ambayo hayajaiva, na hii inaweza kutumiwa katika vifaa vya IoT kusaidia kupanga mazao, wakati wa kuvuna au wakati wa kuyachakata katika viwanda au maghala.

Katika somo hili utajifunza kuhusu uainishaji wa picha - kutumia miundo ya ML kutofautisha picha za vitu mbalimbali. Utajifunza kufunza kiainishaji cha picha ili kutofautisha matunda mazuri na mabovu, yaliyoiva kidogo au kupita kiasi, yaliyopondeka au kuoza.

Katika somo hili tutajadili:

* [Kutumia AI na ML kupanga chakula](#using-ai-and-ml-to-sort-food)
* [Uainishaji wa picha kupitia Ujifunzaji wa Mashine](#image-classification-via-machine-learning)
* [Kufunza kiainishaji cha picha](#train-an-image-classifier)
* [Kujaribu kiainishaji chako cha picha](#test-your-image-classifier)
* [Kufunza upya kiainishaji chako cha picha](#retrain-your-image-classifier)

## Kutumia AI na ML kupanga chakula

Kulisha watu wote duniani ni kazi ngumu, hasa kwa bei inayofanya chakula kiweze kumuduwa na kila mtu. Mojawapo ya gharama kubwa zaidi ni kazi, kwa hiyo wakulima wanazidi kutumia mifumo ya kiotomatiki na zana kama IoT ili kupunguza gharama za kazi. Kuvuna kwa mikono kunahitaji nguvu nyingi (na mara nyingi ni kazi ngumu sana), na nafasi yake inachukuliwa na mashine, hasa katika mataifa tajiri zaidi. Ingawa kutumia mashine kuvuna hupunguza gharama, kuna hasara yake - uwezo wa kupanga chakula wakati kinavunwa.

Si mazao yote huiva kwa wakati mmoja. Kwa mfano, baadhi ya nyanya zinaweza bado kuwa za kijani kwenye mmea wakati nyingi ziko tayari kuvunwa. Ingawa ni upotevu kuvuna hizi mapema, kwa mkulima ni nafuu na rahisi kuvuna zote kwa kutumia mashine kisha kutupa mazao ambayo hayajaiva baadaye.

✅ Angalia matunda au mboga mbalimbali, iwe zinakua karibu nawe shambani au bustanini, au zinauzwa madukani. Je, zote zimeiva kwa kiwango sawa, au unaona tofauti?

Kuibuka kwa uvunaji wa kiotomatiki kulihamisha upangaji wa mazao kutoka shambani hadi kiwandani. Chakula kilisafirishwa kwenye mikanda mirefu ya kusafirisha huku timu za watu zikiyachunguza mazao na kuondoa chochote ambacho hakikufikia kiwango cha ubora kilichotakiwa. Mashine zilifanya uvunaji kuwa nafuu, lakini bado kulikuwa na gharama ya kupanga chakula kwa mikono.

![Nyanya nyekundu ikigunduliwa, huendelea na safari yake bila kukatizwa. Nyanya ya kijani ikigunduliwa, husukumwa ndani ya pipa la taka kwa kutumia kishikio](../../../../../translated_images/sw/optical-tomato-sorting.61aa134bdda4e5b1.webp)

Hatua iliyofuata ilikuwa kutumia mashine kupanga mazao, ama zilizojengwa ndani ya mashine za kuvunia au zilizowekwa kwenye viwanda vya uchakataji. Kizazi cha kwanza cha mashine hizi kilitumia vihisi vya mwanga kutambua rangi, na kudhibiti viendeshaji ili kusukuma nyanya za kijani ndani ya pipa la taka kwa kutumia vishikio au mipulizo ya hewa, huku nyanya nyekundu zikiendelea kwenye mtandao wa mikanda ya kusafirisha.

Katika video hii, nyanya zinapoanguka kutoka mkanda mmoja wa kusafirisha hadi mwingine, nyanya za kijani hutambuliwa na kusukumwa ndani ya pipa kwa kutumia vishikio.

✅ Ni hali gani zinazohitajika kiwandani au shambani ili vihisi hivi vya mwanga vifanye kazi ipasavyo?

Matoleo ya hivi karibuni zaidi ya mashine hizi za kupanga hunufaika na AI na ML, kwa kutumia miundo iliyofunzwa kutofautisha mazao mazuri na mabovu, si kwa kutegemea tu tofauti za wazi za rangi kama nyanya za kijani na nyekundu, bali pia tofauti fiche zaidi za mwonekano zinazoweza kuashiria ugonjwa au michubuko.

## Uainishaji wa picha kupitia Ujifunzaji wa Mashine

Upangaji programu wa kawaida ni pale unapochukua data, kutumia algoriti kwenye data hiyo, na kupata matokeo. Kwa mfano, katika mradi uliopita ulichukua viwianishi vya GPS na eneo lililowekewa mipaka, ukatumia algoriti iliyotolewa na Azure Maps, kisha ukapata matokeo yanayoonyesha kama nukta ilikuwa ndani au nje ya eneo lililowekewa mipaka. Ukiingiza data zaidi, unapata matokeo zaidi.

![Uendelezaji wa kawaida huchukua ingizo na algoriti na kutoa matokeo. Ujifunzaji wa mashine hutumia data ya ingizo na matokeo kufunza modeli, na modeli hii inaweza kuchukua data mpya ya ingizo ili kutoa matokeo mapya](../../../../../translated_images/sw/traditional-vs-ml.5c20c169621fa539.webp)

Ujifunzaji wa mashine hubadilisha mchakato huu - unaanza na data na matokeo yanayojulikana, kisha algoriti ya ujifunzaji wa mashine hujifunza kutokana na data hiyo. Kisha unaweza kuchukua algoriti hiyo iliyofunzwa, inayoitwa *modeli ya ujifunzaji wa mashine* au *modeli*, na kuingiza data mpya ili kupata matokeo mapya.

> 🎓 Mchakato wa algoriti ya ujifunzaji wa mashine kujifunza kutokana na data huitwa *mafunzo*. Ingizo na matokeo yanayojulikana huitwa *data ya mafunzo*.

Kwa mfano, unaweza kuipa modeli mamilioni ya picha za ndizi ambazo hazijaiva kama data ya mafunzo ya ingizo, huku matokeo ya mafunzo yakiwa `unripe`, na mamilioni ya picha za ndizi zilizoiva kama data ya mafunzo huku matokeo yakiwa `ripe`. Kisha algoriti ya ML itaunda modeli kulingana na data hii. Halafu unaipa modeli hii picha mpya ya ndizi, nayo itatabiri kama ndizi katika picha hiyo mpya imeiva au haijaiva.

> 🎓 Matokeo ya modeli za ML huitwa *utabiri*

![Ndizi 2: moja iliyoiva yenye utabiri wa 99.7% kuwa imeiva na 0.3% kuwa haijaiva, na moja ambayo haijaiva yenye utabiri wa 1.4% kuwa imeiva na 98.6% kuwa haijaiva](../../../../../translated_images/sw/bananas-ripe-vs-unripe-predictions.8d0e2034014aa50e.webp)

Modeli za ML hazitoi jibu la ndiyo au hapana; badala yake hutoa uwezekano. Kwa mfano, modeli inaweza kupewa picha ya ndizi na kutabiri kuwa `ripe` imeiva kwa 99.7% na `unripe` haijaiva kwa 0.3%. Kisha msimbo wako utachagua utabiri wenye uwezekano mkubwa zaidi na kuamua kuwa ndizi imeiva.

Modeli ya ML inayotumiwa kutambua picha kama hii huitwa *kiainishaji cha picha* - hupewa picha zilizo na lebo, kisha huainisha picha mpya kulingana na lebo hizo.

> 💁 Huu ni ufafanuzi uliorahisishwa kupita kiasi, na kuna njia nyingine nyingi za kufunza modeli ambazo hazihitaji matokeo yenye lebo kila wakati, kama vile ujifunzaji usiosimamiwa. Ukitaka kujifunza zaidi kuhusu ML, angalia [ML kwa wanaoanza, mtaala wa masomo 24 kuhusu Ujifunzaji wa Mashine](https://aka.ms/ML-beginners).

## Funza kiainishaji cha picha

Ili kufunza kiainishaji cha picha kwa mafanikio, unahitaji mamilioni ya picha. Inavyoonekana, baada ya kufunza kiainishaji cha picha kwa kutumia mamilioni au mabilioni ya picha mbalimbali, unaweza kukitumia tena na kukifunza upya kwa kutumia seti ndogo ya picha na kupata matokeo mazuri, kwa kutumia mchakato unaoitwa *uhamishaji wa mafunzo*.

> 🎓 Uhamishaji wa mafunzo ni pale unapohamisha mafunzo kutoka kwa modeli iliyopo ya ML hadi modeli mpya inayotegemea data mpya.

Kiainishaji cha picha kinapofunzwa kwa kutumia aina mbalimbali za picha, vipengele vyake vya ndani huwa bora katika kutambua maumbo, rangi na ruwaza. Uhamishaji wa mafunzo huruhusu modeli kutumia yale ambayo tayari imejifunza kuhusu kutambua sehemu za picha, na kutumia maarifa hayo kutambua picha mpya.

![Ukishajua kutambua maumbo, yanaweza kupangwa kwa njia tofauti ili kuunda mashua au paka](../../../../../translated_images/sw/shapes-to-images.1a309f0ea88dd66f.webp)

Unaweza kufikiria hili kama vitabu vya watoto vya maumbo, ambapo ukishajua kutambua nusu duara, mstatili na pembetatu, unaweza kutambua mashua ya tanga au paka kulingana na jinsi maumbo hayo yalivyopangwa. Kiainishaji cha picha kinaweza kutambua maumbo, na uhamishaji wa mafunzo hukifundisha ni mchanganyiko gani unaounda mashua au paka - au ndizi iliyoiva.

Kuna zana mbalimbali zinazoweza kukusaidia kufanya hivi, zikiwemo huduma za wingu zinazoweza kukusaidia kufunza modeli yako na kisha kuitumia kupitia API za wavuti.

> 💁 Kufunza modeli hizi kunahitaji nguvu nyingi za kompyuta, kwa kawaida kupitia Vitengo vya Uchakataji wa Michoro, au GPU. Vifaa maalumu vilevile vinavyofanya michezo kwenye Xbox yako ionekane ya kuvutia vinaweza kutumiwa kufunza modeli za ujifunzaji wa mashine. Kwa kutumia wingu unaweza kukodisha muda kwenye kompyuta zenye nguvu na GPU ili kufunza modeli hizi, na kupata uwezo wa kompyuta unaohitaji kwa muda unaouhitaji tu.

## Custom Vision

Custom Vision ni zana ya wingu ya kufunza viainishaji vya picha. Inakuruhusu kufunza kiainishaji kwa kutumia idadi ndogo tu ya picha. Unaweza kupakia picha kupitia tovuti ya wavuti, API ya wavuti au SDK, na kuipa kila picha *lebo* inayoonyesha uainishaji wa picha hiyo. Kisha unafunza modeli na kuijaribu ili kuona jinsi inavyofanya kazi. Ukisharidhika na modeli hiyo, unaweza kuchapisha matoleo yake ambayo yanaweza kufikiwa kupitia API ya wavuti au SDK.

![Nembo ya Azure Custom Vision](../../../../../translated_images/sw/custom-vision-logo.d3d4e7c8a87ec9da.webp)

> 💁 Unaweza kufunza modeli ya custom vision kwa kutumia picha 5 tu kwa kila uainishaji, lakini picha nyingi zaidi ni bora. Unaweza kupata matokeo bora kwa kutumia angalau picha 30.

Custom Vision ni sehemu ya zana mbalimbali za AI kutoka Microsoft zinazoitwa Cognitive Services. Hizi ni zana za AI zinazoweza kutumiwa bila mafunzo yoyote au kwa mafunzo machache. Zinajumuisha utambuzi na tafsiri ya usemi, uelewa wa lugha na uchanganuzi wa picha. Zinapatikana kama huduma za Azure katika kiwango cha bure.

> 💁 Kiwango cha bure kinatosha kabisa kuunda modeli, kuifunza na kisha kuitumia kwa kazi za uendelezaji. Unaweza kusoma kuhusu mipaka ya kiwango cha bure kwenye [ukurasa wa mipaka na mgao wa Custom Vision katika nyaraka za Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/limits-and-quotas?WT.mc_id=academic-17441-jabenn).

### Kazi - unda rasilimali ya huduma za utambuzi

Ili kutumia Custom Vision, kwanza unahitaji kuunda rasilimali mbili za huduma za utambuzi katika Azure kwa kutumia Azure CLI: moja ya kufunza Custom Vision na nyingine ya utabiri wa Custom Vision.

1. Unda Kikundi cha Rasilimali kwa mradi huu kinachoitwa `fruit-quality-detector`

1. Tumia amri ifuatayo kuunda rasilimali ya bure ya mafunzo ya Custom Vision:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-training \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Training \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Badilisha `<location>` kwa eneo ulilotumia ulipounda Kikundi cha Rasilimali.

    This will create a Custom Vision training resource in your Resource Group. It will be called `fruit-quality-detector-training` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

> 💁 Tumia `S0` sku ikiwa tayari una akaunti ya bure ya mojawapo ya Cognitive Services.

1. Tumia amri ifuatayo kuunda rasilimali ya bure ya utabiri wa Custom Vision:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-prediction \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Prediction \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Badilisha `<location>` kwa eneo ulilotumia ulipounda Kikundi cha Rasilimali.

    This will create a Custom Vision prediction resource in your Resource Group. It will be called `fruit-quality-detector-prediction` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

### Kazi - unda mradi wa kiainishaji cha picha

1. Fungua tovuti ya Custom Vision kwenye [CustomVision.ai](https://customvision.ai), na uingie kwa kutumia akaunti ya Microsoft uliyotumia kwa akaunti yako ya Azure.

1. Fuata sehemu ya [kuunda mradi mpya katika mwongozo wa haraka wa kujenga kiainishaji kwenye nyaraka za Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#create-a-new-project) ili kuunda mradi mpya wa Custom Vision. Kiolesura cha mtumiaji kinaweza kubadilika, na nyaraka hizi huwa ndizo rejeleo la kisasa zaidi.

    Uite mradi wako `fruit-quality-detector`.

    Unapounda mradi wako, hakikisha unatumia rasilimali ya `fruit-quality-detector-training` uliyounda awali. Tumia aina ya mradi ya *Uainishaji* , aina ya uainishaji ya *Madaraja mengi* , na kikoa cha *Chakula* .

    ![Mipangilio ya mradi wa custom vision wenye jina fruit-quality-detector, usio na maelezo, unaotumia rasilimali fruit-quality-detector-training, aina ya mradi iliyowekwa kuwa uainishaji, aina ya uainishaji iliyowekwa kuwa madaraja mengi, na kikoa kilichowekwa kuwa chakula](../../../../../translated_images/sw/custom-vision-create-project.cf46325b92d8b131.webp)

✅ Chukua muda kuchunguza kiolesura cha Custom Vision cha kiainishaji chako cha picha.

### Kazi - funza mradi wako wa kiainishaji cha picha

Ili kufunza kiainishaji cha picha, utahitaji picha nyingi za matunda yenye ubora mzuri na mbaya ili kuyawekea lebo ya mazuri na mabovu, kama vile ndizi iliyoiva na iliyoiva kupita kiasi.

> 💁 Viainishaji hivi vinaweza kuainisha picha za kitu chochote, kwa hiyo kama huna matunda yenye viwango tofauti vya ubora, unaweza kutumia aina mbili tofauti za matunda, au paka na mbwa!

Kwa kweli, kila picha inapaswa kuonyesha tunda pekee, ikiwa na mandharinyuma yanayofanana au aina mbalimbali za mandharinyuma. Hakikisha hakuna kitu chochote kwenye mandharinyuma kinachohusishwa na matunda yaliyoiva au ambayo hayajaiva.

> 💁 Ni muhimu kutokuwa na mandharinyuma maalumu au vitu maalumu visivyohusiana na kitu kinachoainishwa kwa kila lebo; la sivyo, kiainishaji kinaweza kuainisha kwa kutegemea mandharinyuma tu. Kulikuwa na kiainishaji cha saratani ya ngozi kilichofunzwa kwa kutumia fuko za kawaida na za saratani, na zile za saratani zote zilikuwa na rula karibu nazo ili kupima ukubwa. Ilibainika kuwa kiainishaji kilikuwa na usahihi wa karibu 100% wa kutambua rula kwenye picha, wala si fuko za saratani.

Viainishaji vya picha hufanya kazi kwa kutumia picha zenye mwonekano wa chini sana. Kwa mfano, Custom Vision inaweza kuchukua picha za mafunzo na utabiri zenye ukubwa wa hadi 10240x10240, lakini hufunza na kuendesha modeli kwa kutumia picha za 227x227. Picha kubwa hupunguzwa hadi ukubwa huu, kwa hivyo hakikisha kitu unachokiainisha kinachukua sehemu kubwa ya picha; la sivyo, kinaweza kuwa kidogo sana kwenye picha ndogo inayotumiwa na kiainishaji.

1. Kusanya picha za kiainishaji chako. Utahitaji angalau picha 5 kwa kila lebo ili kukifunza kiainishaji, lakini kadiri zinavyokuwa nyingi ndivyo inavyokuwa bora. Utahitaji pia picha chache za ziada ili kukijaribu kiainishaji. Picha hizi zote zinapaswa kuwa picha tofauti za kitu kilekile. Kwa mfano:

    * Kwa kutumia ndizi 2 zilizoiva, piga picha kadhaa za kila moja kutoka pembe tofauti, ukipiga angalau picha 7 (5 za mafunzo, 2 za majaribio), lakini ikiwezekana zaidi.

        ![Picha za ndizi 2 tofauti](../../../../../translated_images/sw/banana-training-images.530eb203346d73bc.webp)

    * Rudia mchakato huohuo ukitumia ndizi 2 ambazo hazijaiva

    Unapaswa kuwa na angalau picha 10 za mafunzo, angalau 5 za ndizi zilizoiva na 5 za ambazo hazijaiva, pamoja na picha 4 za majaribio, 2 za zilizoiva na 2 za ambazo hazijaiva. Picha zako zinapaswa kuwa katika umbizo la png au jpeg na ziwe chini ya 6MB. Kwa mfano, ukizipiga kwa iPhone zinaweza kuwa picha za HEIC zenye mwonekano wa juu, kwa hivyo zitahitaji kubadilishwa umbizo na huenda zikahitaji kupunguzwa ukubwa. Kadiri picha zinavyokuwa nyingi ndivyo inavyokuwa bora, na unapaswa kuwa na idadi inayokaribiana ya ndizi zilizoiva na ambazo hazijaiva.

    Ikiwa huna matunda yaliyoiva na ambayo hayajaiva, unaweza kutumia matunda tofauti au vitu vyovyote viwili ulivyo navyo. Unaweza pia kupata baadhi ya picha za mfano katika folda ya [images](../../../../../4-manufacturing/lessons/1-train-fruit-detector/images) yenye ndizi zilizoiva na ambazo hazijaiva unazoweza kutumia.

1. Fuata sehemu ya [kupakia na kuweka lebo kwenye picha katika mwongozo wa haraka wa kujenga kiainishaji kwenye nyaraka za Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) ili kupakia picha zako za mafunzo. Weka lebo ya tunda lililoiva kama `ripe`, na tunda ambalo halijaiva kama `unripe`.

    ![Visanduku vya kupakia vinavyoonyesha upakiaji wa picha za ndizi zilizoiva na ambazo hazijaiva](../../../../../translated_images/sw/image-upload-bananas.0751639f3815e0ec.webp)

1. Fuata sehemu ya [kufunza kiainishaji katika mwongozo wa haraka wa kujenga kiainishaji kwenye nyaraka za Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#train-the-classifier) ili kufunza kiainishaji cha picha kwa kutumia picha ulizopakia.

    Utapewa chaguo la aina ya mafunzo. Chagua **Mafunzo ya Haraka**.

Kisha kiainishaji kitafunzwa. Itachukua dakika chache kukamilisha mafunzo.

> 🍌 Ukiamua kula matunda yako wakati kiainishaji kinafunzwa, hakikisha kwanza una picha za kutosha za kufanya majaribio nazo!

## Jaribu kiainishaji chako cha picha

Baada ya kiainishaji chako kufunzwa, unaweza kukijaribu kwa kukipa picha mpya ili kiainishe.

### Jukumu - jaribu kiainishaji chako cha picha

1. Fuata [nyaraka za kujaribu modeli yako kwenye nyaraka za Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#test-your-model) ili kujaribu kiainishaji chako cha picha. Tumia picha za majaribio ulizounda awali, si picha zozote ulizotumia kwa mafunzo.

    ![Ndizi ambayo haijaiva imetabiriwa kuwa haijaiva kwa uwezekano wa 98.9%, na kuwa imeiva kwa uwezekano wa 1.1%](../../../../../translated_images/sw/banana-unripe-quick-test-prediction.dae9b5e1c4ef7c64.webp)

1. Jaribu picha zote za majaribio ulizonazo na uangalie uwezekano.

## Funza upya kiainishaji chako cha picha

Unapojaribu kiainishaji chako, huenda kisitoe matokeo unayotarajia. Viainishaji vya picha hutumia ujifunzaji wa mashine kutabiri kilicho kwenye picha, kwa kutegemea uwezekano kwamba vipengele fulani vya picha vinaonyesha kuwa inalingana na lebo fulani. Hakielewi kilicho kwenye picha—hakijui ndizi ni nini wala hakielewi kinachofanya ndizi iwe ndizi badala ya mashua. Unaweza kuboresha kiainishaji chako kwa kukifunza upya kwa kutumia picha ambazokwa hizo kilikosea.

Kila mara unapofanya utabiri kwa kutumia chaguo la jaribio la haraka, picha na matokeo huhifadhiwa. Unaweza kutumia picha hizi kufunza modeli yako upya.

### Jukumu - funza upya kiainishaji chako cha picha

1. Fuata [nyaraka za kutumia picha iliyotabiriwa kwa mafunzo kwenye nyaraka za Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#use-the-predicted-image-for-training) ili kufunza modeli yako upya, ukitumia lebo sahihi kwa kila picha.

1. Baada ya modeli yako kufunzwa upya, ijaribu kwa kutumia picha mpya.

---

## 🚀 Changamoto

Unafikiri nini kingetokea ikiwa ungetumia picha ya stroberi kwenye modeli iliyofunzwa kwa kutumia ndizi, au picha ya ndizi ya kuchezea inayoweza kujaa hewa, au mtu aliyevaa vazi la ndizi, au hata mhusika wa katuni wa rangi ya njano kama mmoja wa wahusika wa The Simpsons?

Ijaribu uone utabiri utakavyokuwa. Unaweza kupata picha za kujaribu kwa kutumia [Utafutaji wa Picha wa Bing](https://www.bing.com/images/trending).

## Jaribio la baada ya somo

[Jaribio la baada ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/30)

## Mapitio na Kujisomea

* Ulipofunza kiainishaji chako, ungeona thamani za *Precision*, *Recall*, na *AP* zinazotathmini modeli iliyoundwa. Soma zaidi kuhusu thamani hizi katika [sehemu ya kutathmini kiainishaji katika mwongozo wa haraka wa kujenga kiainishaji kwenye nyaraka za Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#evaluate-the-classifier)
* Soma zaidi kuhusu jinsi ya kuboresha kiainishaji chako katika [maelezo ya jinsi ya kuboresha modeli yako ya Custom Vision kwenye nyaraka za Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-improving-your-classifier?WT.mc_id=academic-17441-jabenn)

## Kazi ya nyumbani

[Funza kiainishaji chako kwa ajili ya matunda na mboga za aina nyingi](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->