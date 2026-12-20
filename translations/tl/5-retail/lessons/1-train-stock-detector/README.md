# Magsanay ng object detector

![Pangkalahatang sketchnote ng araling ito](../../../../../translated_images/tl/lesson-19.cf6973cecadf080c.webp)

> Sketchnote ni [Nitya Narasimhan](https://github.com/nitya). I-click ang larawan para sa mas malaking bersyon.

Nagbibigay ang video na ito ng pangkalahatang-ideya tungkol sa Object Detection ng serbisyo ng Azure Custom Vision, isang serbisyong tatalakayin sa araling ito.

[![Custom Vision 2 - Pinadali ang Object Detection | The Xamarin Show](https://img.youtube.com/vi/wtTYSyBUpFc/0.jpg)](https://www.youtube.com/watch?v=wtTYSyBUpFc)

> 🎥 I-click ang larawan sa itaas para panoorin ang video

## Pagsusulit bago ang aralin

[Pagsusulit bago ang aralin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/37)

## Panimula

Sa nakaraang proyekto, gumamit ka ng AI para sanayin ang isang image classifier—isang modelo na nakakatukoy kung may laman ang isang larawan, gaya ng hinog o hilaw na prutas. Isa pang uri ng AI model na magagamit sa mga larawan ay ang object detection. Hindi inuuri ng mga modelong ito ang larawan batay sa mga tag; sa halip, sinasanay ang mga ito na makakilala ng mga object at mahanap ang mga ito sa mga larawan. Hindi lang nito natutukoy kung naroon ang object sa larawan, natutukoy din nito kung saan ito naroroon. Dahil dito, mabibilang mo ang mga object sa mga larawan.

Sa araling ito, matututuhan mo ang tungkol sa object detection, pati na kung paano ito magagamit sa retail. Matututuhan mo rin kung paano magsanay ng object detector sa cloud.

Tatalakayin natin sa araling ito ang:

* [Object detection](#object-detection)
* [Paggamit ng object detection sa retail](#use-object-detection-in-retail)
* [Pagsasanay ng object detector](#train-an-object-detector)
* [Pagsubok sa object detector mo](#test-your-object-detector)
* [Muling pagsasanay sa object detector mo](#retrain-your-object-detector)

## Object detection

Kasama sa object detection ang pagtukoy ng mga object sa mga larawan gamit ang AI. Di-gaya ng image classifier na sinanay mo sa nakaraang proyekto, hindi layunin ng object detection na hulaan ang pinakamainam na tag para sa buong larawan; sa halip, hinahanap nito ang isa o higit pang object sa isang larawan.

### Object detection kumpara sa image classification

Inuuri ng image classification ang buong larawan—kung gaano kalamang na tumutugma ang buong larawan sa bawat tag. Makakakuha ka ng mga posibilidad para sa bawat tag na ginamit sa pagsasanay ng modelo.

![Image classification ng kasuy at tomato paste](../../../../../translated_images/tl/image-classifier-cashews-tomato.bc2e16ab8f05cf9a.webp)

Sa halimbawa sa itaas, inuuri ang dalawang larawan gamit ang modelong sinanay na kumilala sa mga lalagyan ng kasuy o mga lata ng tomato paste. Ang unang larawan ay lalagyan ng kasuy, at may dalawang resulta mula sa image classifier:

| Tag            | posibilidad |
| -------------- | ----------: |
| `cashew nuts`  | 98.4%       |
| `tomato paste` | 1.6%        |

Lata ng tomato paste ang nasa ikalawang larawan, at ganito ang mga resulta:

| Tag            | Posibilidad |
| -------------- | ----------: |
| `cashew nuts`  | 0.7%        |
| `tomato paste` | 99.3%       |

Magagamit mo ang mga halagang ito kasama ng isang porsiyento bilang threshold para hulaan kung ano ang nasa larawan. Pero paano kung maraming lata ng tomato paste, o parehong kasuy at tomato paste, ang nasa larawan? Malamang na hindi mo makukuha ang mga resultang kailangan mo. Dito pumapasok ang object detection.

Kasama sa object detection ang pagsasanay ng modelo para makakilala ng mga object. Sa halip na bigyan ito ng mga larawang may object at sabihing kabilang ang bawat larawan sa isang tag o sa iba pa, itinatampok mo ang bahagi ng larawang may partikular na object at nilalagyan ito ng tag. Maaari kang mag-tag ng iisang object o maraming object sa isang larawan. Sa ganitong paraan, natututuhan ng modelo kung ano ang hitsura ng object mismo, hindi lang kung ano ang hitsura ng mga larawang may ganoong object.

Kapag ginamit mo ito para manghula batay sa mga larawan, sa halip na listahan ng mga tag at porsiyento ang makukuha mo, makakakuha ka ng listahan ng mga natukoy na object, kasama ang bounding box ng mga ito at ang posibilidad na tumutugma ang object sa itinalagang tag.

> 🎓 *Mga bounding box* ang mga kahon sa paligid ng isang object.

![Object detection ng kasuy at tomato paste](../../../../../translated_images/tl/object-detector-cashews-tomato.1af7c26686b4db0e.webp)

May lalagyan ng kasuy at tatlong lata ng tomato paste ang larawan sa itaas. Natukoy ng object detector ang kasuy at ibinalik nito ang bounding box na sumasaklaw dito, kasama ang porsiyentong posibilidad na naglalaman ng object ang bounding box—97.6% sa kasong ito. Natukoy rin ng object detector ang tatlong lata ng tomato paste at nagbigay ito ng magkakahiwalay na bounding box para sa bawat natukoy na lata. May porsiyentong posibilidad ang bawat isa na naglalaman ito ng lata ng tomato paste.

✅ Mag-isip ng ilang sitwasyong maaaring paggamitan mo ng mga AI model na nakabatay sa larawan. Alin sa mga ito ang mangangailangan ng classification, at alin ang mangangailangan ng object detection?

### Paano gumagana ang object detection

Gumagamit ang object detection ng mga komplikadong ML model. Gumagana ang mga modelong ito sa pamamagitan ng paghahati ng larawan sa maraming cell, at pagkatapos ay sinusuri kung ang gitna ng bounding box ay nasa gitna ng isang larawang tumutugma sa isa sa mga larawang ginamit sa pagsasanay ng modelo. Maiisip mo ito na parang pagpapatakbo ng image classifier sa iba't ibang bahagi ng larawan para maghanap ng mga tugma.

> 💁 Napakalaking pagpapasimple nito. Maraming pamamaraan para sa object detection, at mababasa mo pa ang tungkol sa mga ito sa [pahina tungkol sa Object detection sa Wikipedia](https://wikipedia.org/wiki/Object_detection).

May iba't ibang modelong kayang magsagawa ng object detection. Isang kilalang modelo ay ang [YOLO (You only look once)](https://pjreddie.com/darknet/yolo/), na napakabilis at kayang tumukoy ng 20 iba't ibang klase ng object, gaya ng mga tao, aso, bote at kotse.

✅ Magbasa pa tungkol sa YOLO model sa [pjreddie.com/darknet/yolo/](https://pjreddie.com/darknet/yolo/)

Maaaring sanayin muli ang mga object detection model gamit ang transfer learning para makatukoy ng mga custom na object.

## Paggamit ng object detection sa retail

Maraming gamit ang object detection sa retail. Kabilang dito ang:

* **Pagsusuri at pagbibilang ng stock** — pagtukoy kapag kakaunti na ang stock sa mga estante. Kung masyadong kaunti ang stock, maaaring magpadala ng mga abiso sa mga kawani o robot para mag-restock ng mga estante.
* **Pagtukoy ng mask** — sa mga tindahang may patakarang magsuot ng mask sa panahon ng mga pangyayaring may kinalaman sa kalusugan ng publiko, makikilala ng object detection ang mga taong may mask at wala nito.
* **Awtomatikong pagsingil** — pagtukoy sa mga produktong kinukuha sa mga estante sa mga awtomatikong tindahan at pagsingil nang naaangkop sa mga customer.
* **Pagtukoy ng panganib** — pagkilala sa mga sirang bagay sa sahig o mga natapong likido, at pagbibigay-alam sa mga tagalinis.

✅ Magsaliksik: Ano pa ang mga gamit ng object detection sa retail?

## Magsanay ng object detector

Maaari kang magsanay ng object detector gamit ang Custom Vision, sa paraang katulad ng ginamit mo sa pagsasanay ng image classifier.

### Gawain - gumawa ng object detector

1. Gumawa ng Resource Group para sa proyektong ito na tinatawag na `stock-detector`

1. Gumawa ng libreng Custom Vision training resource at libreng Custom Vision prediction resource sa `stock-detector` resource group. Pangalanan ang mga ito ng `stock-detector-training` at `stock-detector-prediction`.

    > 💁 Isang libreng training at prediction resource lang ang maaari mong magkaroon, kaya tiyaking nalinis mo na ang proyekto mo mula sa mga naunang aralin.

    > ⚠️ Maaari mong tingnan ang [mga tagubilin sa paggawa ng training at prediction resource mula sa proyekto 4, aralin 1 kung kinakailangan](../../../4-manufacturing/lessons/1-train-fruit-detector/README.md#task---create-a-cognitive-services-resource).

1. Buksan ang Custom Vision portal sa [CustomVision.ai](https://customvision.ai), at mag-sign in gamit ang Microsoft account na ginamit mo para sa Azure account mo.

1. Sundin ang seksyong [Gumawa ng bagong Project sa gabay na Mabilisang pagsisimula sa paggawa ng object detector sa Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#create-a-new-project) para gumawa ng bagong Custom Vision project. Maaaring magbago ang UI, at ang dokumentasyong ito ang palaging pinakabagong sanggunian.

    Pangalanan ang proyekto mo na `stock-detector`.

    Kapag ginagawa mo ang proyekto, tiyaking gamitin ang `stock-detector-training` resource na ginawa mo kanina. Gamitin ang *Object Detection* na uri ng proyekto, at ang *Products on Shelves* na domain.

    ![Mga setting ng Custom Vision project na may pangalang fruit-quality-detector, walang paglalarawan, fruit-quality-detector-training bilang resource, classification bilang uri ng proyekto, multi class bilang uri ng classification at food bilang domain](../../../../../translated_images/tl/custom-vision-create-object-detector-project.32d4fb9aa8e7e737.webp)

    ✅ Partikular na idinisenyo ang domain na products on shelves para tumukoy ng stock sa mga estante ng tindahan. Magbasa pa tungkol sa iba't ibang domain sa [dokumentasyong Select a domain sa Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/select-domain?WT.mc_id=academic-17441-jabenn#object-detection)

✅ Maglaan ng oras para tuklasin ang Custom Vision UI para sa object detector mo.

### Gawain - sanayin ang object detector mo

Para sanayin ang modelo mo, kakailanganin mo ng hanay ng mga larawang naglalaman ng mga object na gusto mong matukoy.

1. Magtipon ng mga larawang naglalaman ng object na tutukuyin. Kakailanganin mo ng hindi bababa sa 15 larawang nagpapakita sa bawat object na tutukuyin, mula sa iba't ibang anggulo at kundisyon ng ilaw. Mas marami, mas mabuti. Gumagamit ang object detector na ito ng domain na *Products on shelves* , kaya subukang ayusin ang mga object na parang nasa estante ng tindahan ang mga ito. Kakailanganin mo rin ng ilang larawan para subukan ang modelo. Kung mahigit sa isang object ang tutukuyin mo, dapat may mga test image kang naglalaman ng lahat ng object.

    > 💁 Kasama sa minimum na 15 larawan para sa lahat ng object na nasa larawan ang mga larawang may maraming magkakaibang object.

    Dapat PNG o JPEG ang mga larawan mo at mas maliit sa 6 MB. Halimbawa, kung gagamit ka ng iPhone sa paggawa ng mga ito, maaaring HEIC ang mga larawang may mataas na resolusyon, kaya kakailanganin mong i-convert at posibleng paliitin ang mga ito. Mas marami, mas mabuti, at dapat halos magkapantay ang bilang ng hinog at hilaw.

    Idinisenyo ang modelo para sa mga produktong nasa estante, kaya subukang kunan ng larawan ang mga object habang nasa estante ang mga ito.

    Makakakita ka ng ilang halimbawang larawang magagamit mo sa [images](../../../../../5-retail/lessons/1-train-stock-detector/images) na folder ng mga kasuy at tomato paste na magagamit mo.

1. Sundin ang seksyong [Mag-upload at mag-tag ng mga larawan sa gabay na Mabilisang pagsisimula sa paggawa ng object detector sa Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) para i-upload ang mga training image mo. Gumawa ng mga angkop na tag batay sa mga uri ng object na gusto mong matukoy.

    ![Mga dialog ng pag-upload na nagpapakita ng pag-upload ng mga larawan ng hinog at hilaw na saging](../../../../../translated_images/tl/image-upload-object-detector.77c7892c3093cb59.webp)

    Kapag gumuguhit ka ng mga bounding box sa paligid ng mga object, tiyaking masikip at malapit ang mga ito sa object. Maaaring magtagal ang pagbalangkas sa lahat ng larawan, pero tutukuyin ng tool ang mga inaakala nitong bounding box para mas mapabilis ang proseso.

    ![Paglalagay ng tag sa ilang tomato paste](../../../../../translated_images/tl/object-detector-tag-tomato-paste.f47c362fb0f0eb58.webp)

    > 💁 Kung mayroon kang mahigit 15 larawan para sa bawat object, maaari kang magsanay pagkatapos ng 15 larawan at gamitin ang feature na **Mga iminungkahing tag** Pagagamitin nito ang sinanay na modelo para tukuyin ang mga object sa larawang wala pang tag. Pagkatapos, maaari mong kumpirmahin ang mga natukoy na object, o tanggihan ang mga ito at iguhit muli ang mga bounding box. Makakatipid ito ng *maraming* oras.

1. Sundin ang seksyong [Sanayin ang detector sa gabay na Mabilisang pagsisimula sa paggawa ng object detector sa Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#train-the-detector) para sanayin ang object detector gamit ang mga larawang nilagyan mo ng tag.

    Pagpipilian ka ng uri ng pagsasanay. Piliin ang **Mabilisang Pagsasanay**.

Sasanayin na ang object detector. Aabutin ng ilang minuto bago matapos ang pagsasanay.

## Subukan ang object detector mo

Kapag nasanay na ang object detector mo, maaari mo itong subukan sa pamamagitan ng pagbibigay rito ng mga bagong larawang pagtutukuyan ng mga object.

### Gawain - subukan ang object detector mo

1. Gamitin ang button na **Mabilisang Pagsubok** para mag-upload ng mga test image at tiyaking natukoy ang mga object. Gamitin ang mga test image na ginawa mo kanina, hindi ang mga larawang ginamit mo sa pagsasanay.

    ![Natukoy ang 3 lata ng tomato paste na may mga posibilidad na 38%, 35.5% at 34.6%](../../../../../translated_images/tl/object-detector-detected-tomato-paste.52656fe87af4c37b.webp)

1. Subukan ang lahat ng test image na mayroon ka at obserbahan ang mga posibilidad.

## Muling sanayin ang object detector mo

Kapag sinusubukan mo ang object detector mo, maaaring hindi nito ibigay ang mga resultang inaasahan mo, gaya rin ng nangyari sa mga image classifier sa nakaraang proyekto. Mapapahusay mo ang object detector mo sa pamamagitan ng muling pagsasanay dito gamit ang mga larawang mali ang pagkakatukoy nito.

Sa tuwing gagawa ka ng hula gamit ang opsyong quick test, ise-save ang larawan at mga resulta. Magagamit mo ang mga larawang ito para sanayin muli ang modelo mo.

1. Gamitin ang tab na **Mga Hula** para hanapin ang mga larawang ginamit mo sa pagsubok

1. Kumpirmahin ang mga tamang pagtukoy, burahin ang mga maling pagtukoy at idagdag ang anumang nawawalang object.

1. Sanayin muli at subukang muli ang modelo.

---

## 🚀 Hamon

Ano kaya ang mangyayari kung gagamitin mo ang object detector sa mga magkakahawig na produkto, gaya ng mga lata ng tomato paste at tinadtad na kamatis na pareho ang brand?

Kung mayroon kang mga magkakahawig na produkto, subukan ito sa pamamagitan ng pagdaragdag ng mga larawan ng mga ito sa object detector mo.

## Pagsusulit pagkatapos ng aralin

[Pagsusulit pagkatapos ng aralin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/38)

## Pagbabalik-aral at Sariling Pag-aaral

* Noong sinanay mo ang object detector mo, malamang na nakakita ka ng mga halaga para sa *Precision*, *Recall*, at *mAP* na sumusukat sa modelong ginawa. Magbasa pa tungkol sa mga halagang ito sa pamamagitan ng paggamit sa [seksyon na Evaluate the detector ng gabay na Mabilisang pagsisimula sa paggawa ng object detector sa Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#evaluate-the-detector)
* Magbasa pa tungkol sa object detection sa [pahina tungkol sa Object detection sa Wikipedia](https://wikipedia.org/wiki/Object_detection)

## Takdang-Aralin

[Paghambingin ang mga domain](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->