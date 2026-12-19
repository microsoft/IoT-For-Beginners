# Fundisha kitambua bidhaa za dukani

![Muhtasari wa somo hili kwa michoro ya sketchnote](../../../../../translated_images/sw/lesson-19.cf6973cecadf080c.webp)

> Sketchnote imechorwa na [Nitya Narasimhan](https://github.com/nitya). Bofya picha ili kuona toleo kubwa zaidi.

Video hii inatoa muhtasari wa Object Detection katika huduma ya Azure Custom Vision, huduma itakayojadiliwa katika somo hili.

[![Custom Vision 2 - Object Detection Made Easy | The Xamarin Show](https://img.youtube.com/vi/wtTYSyBUpFc/0.jpg)](https://www.youtube.com/watch?v=wtTYSyBUpFc)

> 🎥 Bofya picha hapo juu ili kutazama video

## Jaribio kabla ya somo

[Jaribio kabla ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/37)

## Utangulizi

Katika mradi uliopita, ulitumia AI kufundisha kiainishaji cha picha — modeli inayoweza kubaini ikiwa picha ina kitu fulani, kama vile matunda yaliyoiva au yasiyoiva. Aina nyingine ya modeli ya AI inayoweza kutumiwa na picha ni utambuzi wa vitu. Modeli hizi haziainishi picha kwa lebo; badala yake, hufundishwa kutambua vitu na kuvitafuta kwenye picha. Hazibaini tu kuwa kitu kipo kwenye picha, bali pia hubaini mahali kilipo ndani ya picha. Hii hukuwezesha kuhesabu vitu vilivyo kwenye picha.

Katika somo hili utajifunza kuhusu utambuzi wa vitu, ikiwemo jinsi unavyoweza kutumika katika biashara ya rejareja. Pia utajifunza jinsi ya kufundisha kitambua vitu kwenye wingu.

Katika somo hili tutajadili:

* [Utambuzi wa vitu](#object-detection)
* [Kutumia utambuzi wa vitu katika biashara ya rejareja](#use-object-detection-in-retail)
* [Kufundisha kitambua vitu](#train-an-object-detector)
* [Kujaribu kitambua vitu chako](#test-your-object-detector)
* [Kufundisha upya kitambua vitu chako](#retrain-your-object-detector)

## Utambuzi wa vitu

Utambuzi wa vitu huhusisha kugundua vitu kwenye picha kwa kutumia AI. Tofauti na kiainishaji cha picha ulichofundisha katika mradi uliopita, utambuzi wa vitu haulengi kutabiri lebo inayofaa zaidi kwa picha nzima, bali kutafuta kitu kimoja au zaidi ndani ya picha.

### Utambuzi wa vitu dhidi ya uainishaji wa picha

Uainishaji wa picha huhusu kuainisha picha nzima — kuna uwezekano gani kwamba picha nzima inalingana na kila lebo. Utapata uwezekano wa kila lebo iliyotumiwa kufundisha modeli.

![Uainishaji wa picha za korosho na tomato paste](../../../../../translated_images/sw/image-classifier-cashews-tomato.bc2e16ab8f05cf9a.webp)

Katika mfano ulio hapo juu, picha mbili zimeainishwa kwa kutumia modeli iliyofundishwa kuainisha mapipa ya korosho au makopo ya tomato paste. Picha ya kwanza ni pipa la korosho, na kiainishaji cha picha kimetoa matokeo mawili:

| Lebo            | Uwezekano |
| -------------- | ----------: |
| `cashew nuts`  | 98.4%       |
| `tomato paste` | 1.6%        |

Picha ya pili ni kopo la tomato paste, na matokeo ni:

| Lebo            | Uwezekano |
| -------------- | ----------: |
| `cashew nuts`  | 0.7%        |
| `tomato paste` | 99.3%       |

Unaweza kutumia thamani hizi pamoja na asilimia ya kizingiti kutabiri kilichomo kwenye picha. Lakini vipi ikiwa picha ina makopo mengi ya tomato paste, au korosho na tomato paste kwa pamoja? Huenda matokeo yasiwe yale unayotaka. Hapo ndipo utambuzi wa vitu unapohitajika.

Utambuzi wa vitu huhusisha kufundisha modeli ili itambue vitu. Badala ya kuipa picha zenye kitu na kuiambia kila picha ni lebo moja au nyingine, unaweka alama kwenye sehemu ya picha iliyo na kitu mahususi, kisha unaweka lebo ya kitu hicho. Unaweza kuweka lebo kwa kitu kimoja au vitu vingi kwenye picha. Kwa njia hii, modeli hujifunza jinsi kitu chenyewe kinavyoonekana, si tu jinsi picha zilizo na kitu hicho zinavyoonekana.

Unapoitumia baadaye kutabiri kilicho kwenye picha, badala ya kupata orodha ya lebo na asilimia, utapata orodha ya vitu vilivyogunduliwa, pamoja na kisanduku cha kuvizunguka na uwezekano kwamba kitu hicho kinalingana na lebo iliyokabidhiwa.

> 🎓 *Visanduku vya mipaka* ni visanduku vinavyozunguka kitu.

![Utambuzi wa vitu kwenye korosho na tomato paste](../../../../../translated_images/sw/object-detector-cashews-tomato.1af7c26686b4db0e.webp)

Picha iliyo hapo juu ina pipa la korosho na makopo matatu ya tomato paste. Kitambua vitu kiligundua korosho na kurudisha kisanduku cha mipaka kinachozizunguka, pamoja na asilimia ya uwezekano kwamba kisanduku hicho kina kitu hicho; katika hali hii ni 97.6%. Kitambua vitu pia kiligundua makopo matatu ya tomato paste, na kutoa visanduku vitatu tofauti vya mipaka, kimoja kwa kila kopo lililogunduliwa. Kila kisanduku kina asilimia yake ya uwezekano kwamba kina kopo la tomato paste.

✅ Fikiria hali tofauti ambazo ungependa kutumia modeli za AI zinazotumia picha. Ni zipi zingehitaji uainishaji, na zipi zingehitaji utambuzi wa vitu?

### Jinsi utambuzi wa vitu unavyofanya kazi

Utambuzi wa vitu hutumia modeli changamano za ML. Modeli hizi hufanya kazi kwa kugawa picha katika visanduku vingi, kisha hukagua ikiwa kitovu cha kisanduku cha mipaka ni kitovu cha picha inayolingana na mojawapo ya picha zilizotumiwa kufundisha modeli. Unaweza kufikiria hili kama kuendesha kiainishaji cha picha kwenye sehemu tofauti za picha ili kutafuta zinazolingana.

> 💁 Huu ni urahisishaji mkubwa mno. Kuna mbinu nyingi za utambuzi wa vitu, na unaweza kusoma zaidi kuzihusu kwenye ukurasa wa [Utambuzi wa vitu kwenye Wikipedia](https://wikipedia.org/wiki/Object_detection).

Kuna modeli mbalimbali zinazoweza kutambua vitu. Modeli moja maarufu sana ni [YOLO (Unaangalia mara moja tu)](https://pjreddie.com/darknet/yolo/), ambayo ni ya kasi ya ajabu na inaweza kugundua aina 20 tofauti za vitu, kama vile watu, mbwa, chupa na magari.

✅ Jifunze zaidi kuhusu modeli ya YOLO kwenye [pjreddie.com/darknet/yolo/](https://pjreddie.com/darknet/yolo/)

Modeli za utambuzi wa vitu zinaweza kufundishwa upya kwa kutumia uhamishaji wa mafunzo ili zitambue vitu maalum.

## Kutumia utambuzi wa vitu katika biashara ya rejareja

Utambuzi wa vitu una matumizi mengi katika biashara ya rejareja. Baadhi yake ni:

* **Kukagua na kuhesabu bidhaa za dukani** — kutambua bidhaa zinapopungua kwenye rafu. Bidhaa zikipungua sana, arifa zinaweza kutumwa kwa wafanyakazi au roboti ili kujaza rafu tena.
* **Kutambua barakoa** — katika maduka yenye masharti ya kuvaa barakoa wakati wa matukio ya afya ya umma, utambuzi wa vitu unaweza kutambua watu waliovaa barakoa na wasiovaa.
* **Kutoza kiotomatiki** — kugundua bidhaa zinazochukuliwa kwenye rafu katika maduka ya kiotomatiki na kuwatoza wateja ipasavyo.
* **Kutambua hatari** — kutambua vitu vilivyovunjika sakafuni au vimiminika vilivyomwagika, na kuwaarifu wafanyakazi wa usafi.

✅ Fanya utafiti: Ni matumizi gani mengine ya utambuzi wa vitu katika biashara ya rejareja?

## Fundisha kitambua vitu

Unaweza kufundisha kitambua vitu kwa kutumia Custom Vision, kwa njia inayofanana na ile uliyotumia kufundisha kiainishaji cha picha.

### Jukumu — unda kitambua vitu

1. Unda Resource Group ya mradi huu inayoitwa `stock-detector`

1. Unda rasilimali ya mafunzo ya Custom Vision isiyolipishwa, na rasilimali ya utabiri ya Custom Vision isiyolipishwa katika `stock-detector` resource group. Ziite `stock-detector-training` na `stock-detector-prediction`.

    > 💁 Unaweza kuwa na rasilimali moja tu ya mafunzo na moja ya utabiri isiyolipishwa, kwa hiyo hakikisha umefuta rasilimali za mradi wako kutoka kwenye masomo yaliyotangulia.

    > ⚠️ Unaweza kurejelea [maelekezo ya kuunda rasilimali za mafunzo na utabiri kutoka mradi wa 4, somo la 1 ikiwa inahitajika](../../../4-manufacturing/lessons/1-train-fruit-detector/README.md#task---create-a-cognitive-services-resource).

1. Fungua tovuti ya Custom Vision kwenye [CustomVision.ai](https://customvision.ai), kisha ingia kwa kutumia akaunti ya Microsoft uliyotumia kwa akaunti yako ya Azure.

1. Fuata sehemu ya [Create a new Project katika Build an object detector quickstart kwenye Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#create-a-new-project) ili kuunda mradi mpya wa Custom Vision. Kiolesura kinaweza kubadilika, na nyaraka hizi ndizo marejeleo yaliyosasishwa zaidi kila wakati.

    Uite mradi wako `stock-detector`.

    Unapounda mradi wako, hakikisha unatumia `stock-detector-training` rasilimali uliyounda awali. Tumia *Object Detection* kama aina ya mradi, na *Products on Shelves* kama kikoa.

    ![Mipangilio ya mradi wa custom vision wenye jina fruit-quality-detector, usio na maelezo, unaotumia rasilimali fruit-quality-detector-training, aina ya mradi ikiwa classification, aina za uainishaji zikiwa multi class na kikoa kikiwa food](../../../../../translated_images/sw/custom-vision-create-object-detector-project.32d4fb9aa8e7e737.webp)

    ✅ Kikoa cha products on shelves kimeundwa mahususi kwa ajili ya kutambua bidhaa kwenye rafu za maduka. Soma zaidi kuhusu vikoa mbalimbali katika nyaraka za [Select a domain kwenye Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/select-domain?WT.mc_id=academic-17441-jabenn#object-detection)

✅ Tumia muda kuchunguza kiolesura cha Custom Vision cha kitambua vitu chako.

### Jukumu — fundisha kitambua vitu chako

Ili kufundisha modeli yako, utahitaji seti ya picha zenye vitu unavyotaka kutambua.

1. Kusanya picha zenye kitu unachotaka kutambua. Utahitaji angalau picha 15 za kila kitu cha kutambua, zikiwa zimepigwa kutoka pembe mbalimbali na katika hali tofauti za mwangaza; kadiri zilivyo nyingi ndivyo inavyokuwa bora. Kitambua vitu hiki kinatumia kikoa cha *Products on shelves* , kwa hiyo jaribu kupanga vitu kana kwamba viko kwenye rafu ya duka. Utahitaji pia picha chache za kujaribu modeli. Ikiwa unatambua zaidi ya kitu kimoja, hakikisha baadhi ya picha za majaribio zina vitu vyote.

    > 💁 Picha zilizo na vitu mbalimbali huchangia katika kiwango cha chini cha picha 15 kwa kila kitu kilicho kwenye picha.

    Picha zako zinapaswa kuwa png au jpegs na ziwe chini ya 6MB. Kwa mfano, ukizipiga kwa iPhone, huenda zikawa picha za HEIC zenye ubora wa juu, kwa hiyo utahitaji kuzibadilisha na huenda ukahitaji kupunguza ukubwa wake. Kadiri picha zilivyo nyingi ndivyo inavyokuwa bora, na unapaswa kuwa na idadi inayokaribiana ya picha za vilivyoiva na visivyoiva.

    Modeli imeundwa kwa ajili ya bidhaa zilizo kwenye rafu, kwa hiyo jaribu kupiga picha za vitu vikiwa kwenye rafu.

    Unaweza kupata baadhi ya picha za mfano unazoweza kutumia katika folda ya [images](../../../../../5-retail/lessons/1-train-stock-detector/images) yenye korosho na tomato paste.

1. Fuata sehemu ya [Upload and tag images katika Build an object detector quickstart kwenye Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) ili kupakia picha zako za mafunzo. Unda lebo zinazofaa kulingana na aina za vitu unavyotaka kutambua.

    ![Visanduku vya kupakia vinavyoonyesha upakiaji wa picha za ndizi zilizoiva na zisizoiva](../../../../../translated_images/sw/image-upload-object-detector.77c7892c3093cb59.webp)

    Unapochora visanduku vya mipaka kuzunguka vitu, vihifadhi vikiwa vya kubana na karibu na kitu. Inaweza kuchukua muda kuweka mipaka kwenye picha zote, lakini zana itagundua visanduku vya mipaka inavyokadiria, hivyo kufanya kazi iwe ya haraka zaidi.

    ![Kuweka lebo kwenye tomato paste](../../../../../translated_images/sw/object-detector-tag-tomato-paste.f47c362fb0f0eb58.webp)

    > 💁 Ikiwa una zaidi ya picha 15 kwa kila kitu, unaweza kufundisha modeli baada ya picha 15 kisha utumie kipengele cha **Suggested tags** Hiki kitatumia modeli iliyofundishwa kugundua vitu kwenye picha ambazo hazijawekewa lebo. Kisha unaweza kuthibitisha vitu vilivyogunduliwa, au kuvikataa na kuchora upya visanduku vya mipaka. Hii inaweza kuokoa *muda* mwingi.

1. Fuata sehemu ya [Train the detector katika Build an object detector quickstart kwenye Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#train-the-detector) ili kufundisha kitambua vitu kwa kutumia picha zako zenye lebo.

    Utapewa chaguo la aina ya mafunzo. Chagua **Quick Training**.

Kisha kitambua vitu kitafundishwa. Itachukua dakika chache kukamilisha mafunzo.

## Jaribu kitambua vitu chako

Kitambua vitu chako kikishafundishwa, unaweza kukijaribu kwa kukipa picha mpya ili kitambue vitu vilivyomo.

### Jukumu — jaribu kitambua vitu chako

1. Tumia kitufe cha **Quick Test** kupakia picha za majaribio na kuthibitisha kuwa vitu vimetambuliwa. Tumia picha za majaribio ulizounda awali, si picha ulizotumia kufundishia.

    ![Makopo 3 ya tomato paste yametambuliwa kwa uwezekano wa 38%, 35.5% na 34.6%](../../../../../translated_images/sw/object-detector-detected-tomato-paste.52656fe87af4c37b.webp)

1. Jaribu picha zote za majaribio ulizonazo na uangalie uwezekano wake.

## Fundisha upya kitambua vitu chako

Unapojaribu kitambua vitu chako, huenda kisitoe matokeo unayotarajia, kama ilivyokuwa kwa viainishaji vya picha katika mradi uliopita. Unaweza kuboresha kitambua vitu chako kwa kukifundisha upya kwa kutumia picha ambazo kimekosea.

Kila mara unapofanya utabiri kwa kutumia chaguo la quick test, picha na matokeo huhifadhiwa. Unaweza kutumia picha hizi kufundisha upya modeli yako.

1. Tumia kichupo cha **Predictions** kutafuta picha ulizotumia katika majaribio

1. Thibitisha utambuzi wowote sahihi, futa utambuzi usio sahihi na uongeze vitu vyovyote vilivyokosekana.

1. Fundisha upya modeli kisha uijaribu tena.

---

## 🚀 Changamoto

Nini kitatokea ukitumia kitambua vitu kwenye bidhaa zinazofanana kwa mwonekano, kama vile makopo ya chapa moja yenye tomato paste na nyanya zilizokatwa?

Ikiwa una bidhaa zinazofanana kwa mwonekano, zijaribu kwa kuongeza picha zake kwenye kitambua vitu chako.

## Jaribio baada ya somo

[Jaribio baada ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/38)

## Mapitio na Kujisomea

* Ulipofundisha kitambua vitu chako, huenda uliona thamani za *Precision*, *Recall*, na *mAP* zinazotathmini modeli iliyoundwa. Soma zaidi kuhusu thamani hizi katika sehemu ya [Evaluate the detector kwenye Build an object detector quickstart kwenye Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#evaluate-the-detector)
* Soma zaidi kuhusu utambuzi wa vitu kwenye ukurasa wa [Utambuzi wa vitu kwenye Wikipedia](https://wikipedia.org/wiki/Object_detection)

## Kazi ya Nyumbani

[Linganisha vikoa](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->