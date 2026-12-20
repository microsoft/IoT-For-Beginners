# Magsanay ng tagasuri ng kalidad ng prutas

![Pangkalahatang ideya ng araling ito sa anyong sketchnote](../../../../../translated_images/tl/lesson-15.843d21afdc6fb2bb.webp)

> Sketchnote ni [Nitya Narasimhan](https://github.com/nitya). I-click ang larawan para makita ito nang mas malaki.

Nagbibigay ang video na ito ng pangkalahatang ideya tungkol sa serbisyong Azure Custom Vision, na tatalakayin sa araling ito.

[![Custom Vision – Pinadaling Machine Learning | The Xamarin Show](https://img.youtube.com/vi/TETcDLJlWR4/0.jpg)](https://www.youtube.com/watch?v=TETcDLJlWR4)

> 🎥 I-click ang larawan sa itaas para panoorin ang video

## Pagsusulit bago ang aralin

[Pagsusulit bago ang aralin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/29)

## Panimula

Ang kamakailang pag-usbong ng Artificial Intelligence (AI) at Machine Learning (ML) ay nagbibigay sa mga developer ngayon ng malawak na hanay ng mga kakayahan. Maaaring sanayin ang mga modelo ng ML na kumilala ng iba't ibang bagay sa mga larawan, kabilang ang hilaw na prutas, at magagamit ito sa mga IoT device para makatulong sa pagsasala ng ani habang inaani ito o habang pinoproseso sa mga pabrika o bodega.

Sa araling ito, matututuhan mo ang tungkol sa pag-uuri ng larawan—paggamit ng mga modelo ng ML para makilala ang mga larawan ng iba't ibang bagay. Matututuhan mo kung paano magsanay ng tagauri ng larawan para makilala ang de-kalidad na prutas at ang sirang prutas, hilaw man o sobrang hinog, may pasa, o bulok.

Sa araling ito, tatalakayin natin ang:

* [Paggamit ng AI at ML sa pagsasala ng pagkain](#using-ai-and-ml-to-sort-food)
* [Pag-uuri ng larawan sa pamamagitan ng Machine Learning](#image-classification-via-machine-learning)
* [Magsanay ng tagauri ng larawan](#train-an-image-classifier)
* [Subukan ang iyong tagauri ng larawan](#test-your-image-classifier)
* [Sanayin muli ang iyong tagauri ng larawan](#retrain-your-image-classifier)

## Paggamit ng AI at ML sa pagsasala ng pagkain

Mahirap pakainin ang buong populasyon ng mundo, lalo na sa presyong abot-kaya ng lahat ang pagkain. Isa sa pinakamalalaking gastusin ang pasahod, kaya lalong umaasa ang mga magsasaka sa automation at mga kagamitang tulad ng IoT para mabawasan ang gastos sa paggawa. Malaki ang kailangang paggawa sa pag-aani nang mano-mano (at kadalasan ay napakabigat na trabaho), kaya napapalitan ito ng makinarya, lalo na sa mas mayayamang bansa. Bagama't nakatitipid sa gastos ang paggamit ng makinarya sa pag-aani, may kapalit ito—hindi na madaling maisala ang pagkain habang inaani ito.

Hindi sabay-sabay nahihinog ang lahat ng pananim. Halimbawa, maaaring may mga berdeng kamatis pa sa baging kahit handa nang anihin ang karamihan. Sayang man kung aanihin ang mga ito nang maaga, mas mura at mas madali para sa magsasaka na anihin ang lahat gamit ang makinarya at itapon na lang ang hilaw na ani pagkatapos.

✅ Tingnan ang iba't ibang prutas o gulay, sa mga bukid na malapit sa iyo, sa iyong hardin, o sa mga tindahan. Pare-pareho ba ang pagkakahinog ng mga ito, o may nakikita kang pagkakaiba?

Dahil sa pag-usbong ng awtomatikong pag-aani, nailipat ang pagsasala ng ani mula sa bukid papunta sa pabrika. Dinadala ang pagkain sa mahahabang conveyor belt, kung saan pinipili ng mga pangkat ng tao ang ani at inaalis ang anumang hindi pasok sa pamantayan ng kalidad. Nakatipid sa gastos ang pag-aani dahil sa makinarya, pero may gastos pa rin sa manu-manong pagsasala ng pagkain.

![Kung matukoy ang pulang kamatis, magpapatuloy ito sa paglalakbay nang walang sagabal. Kung matukoy ang berdeng kamatis, itutulak ito ng pingga papunta sa basurahan](../../../../../translated_images/tl/optical-tomato-sorting.61aa134bdda4e5b1.webp)

Ang sumunod na hakbang ay paggamit ng mga makinang nagsasala, na maaaring ikabit sa mismong taga-ani o ilagay sa mga pabrika ng pagpoproseso. Gumamit ang unang henerasyon ng mga makinang ito ng mga optical sensor para tumukoy ng mga kulay, at kinokontrol ang mga actuator para itulak ang berdeng mga kamatis papunta sa basurahan gamit ang mga pingga o bugso ng hangin. Dahil dito, nakapagpapatuloy ang mga pulang kamatis sa mga conveyor belt.

Sa video na ito, habang nahuhulog ang mga kamatis mula sa isang conveyor belt papunta sa isa pa, tinutukoy ang mga berdeng kamatis at itinutulak papunta sa lalagyan gamit ang mga pingga.

✅ Anong mga kondisyon ang kailangan sa isang pabrika o bukid para gumana nang tama ang mga optical sensor na ito?

Sinasamantala ng pinakabagong mga makinang nagsasala ang AI at ML, at gumagamit ng mga modelong sinanay na makilala ang de-kalidad at sirang ani. Hindi lang ito nakabatay sa halatang pagkakaiba ng kulay, gaya ng berdeng kamatis kumpara sa pula, kundi pati sa mas banayad na pagkakaiba sa hitsura na maaaring magpahiwatig ng sakit o pasa.

## Pag-uuri ng larawan sa pamamagitan ng Machine Learning

Sa tradisyonal na programming, kumukuha ka ng datos, naglalapat ng algorithm sa datos, at nakakakuha ng output. Halimbawa, sa nakaraang proyekto, kumuha ka ng mga GPS coordinate at isang geofence, naglapat ng algorithm na ibinigay ng Azure Maps, at nakakuha ng resulta kung nasa loob o labas ng geofence ang punto. Maglagay ka ng mas maraming datos, at makakakuha ka ng mas maraming output.

![Sa tradisyonal na development, kumukuha ng input at algorithm at nagbibigay ng output. Sa machine learning, ginagamit ang input at output na datos para magsanay ng modelo, at maaaring gamitin ng modelong ito ang bagong input na datos para makabuo ng bagong output](../../../../../translated_images/tl/traditional-vs-ml.5c20c169621fa539.webp)

Binabaligtad ito ng machine learning—nagsisimula ka sa datos at mga kilalang output, at natututo mula sa datos ang algorithm ng machine learning. Pagkatapos, magagamit mo ang sinanay na algorithm na ito, na tinatawag na *modelo ng machine learning* o *modelo*, at maglagay ng bagong datos para makakuha ng bagong output.

> 🎓 Ang prosesong natututo ang algorithm ng machine learning mula sa datos ay tinatawag na *pagsasanay*. Ang mga input at kilalang output ay tinatawag na *datos ng pagsasanay*.

Halimbawa, maaari kang magbigay sa isang modelo ng milyun-milyong larawan ng hilaw na saging bilang input na datos ng pagsasanay, at itakda ang output ng pagsasanay bilang `unripe`, at magbigay ng milyun-milyong larawan ng hinog na saging bilang datos ng pagsasanay na may output na nakatakda sa `ripe`. Pagkatapos, gagawa ang algorithm ng ML ng modelo batay sa datos na ito. Pagkatapos ay magbibigay ka sa modelong ito ng bagong larawan ng saging, at huhulaan nito kung hinog o hilaw ang saging sa bagong larawan.

> 🎓 Ang mga resulta ng mga modelo ng ML ay tinatawag na *mga hula*

![Dalawang saging: hinog ang isa, na may hulang 99.7% na hinog at 0.3% na hilaw; hilaw ang isa, na may hulang 1.4% na hinog at 98.6% na hilaw](../../../../../translated_images/tl/bananas-ripe-vs-unripe-predictions.8d0e2034014aa50e.webp)

Hindi binary na sagot ang ibinibigay ng mga modelo ng ML; sa halip, nagbibigay ang mga ito ng mga probabilidad. Halimbawa, maaaring bigyan ang isang modelo ng larawan ng saging at mahulaan nitong `ripe` na 99.7% ito at `unripe` na 0.3%. Pipiliin naman ng iyong code ang pinakamalamang na hula at magpapasyang hinog ang saging.

Ang modelong ML na ginagamit para tumukoy ng mga larawang gaya nito ay tinatawag na *tagauri ng larawan* —binibigyan ito ng mga larawang may label, at inuuri nito ang mga bagong larawan batay sa mga label na iyon.

> 💁 Sobra itong pagpapasimple, at marami pang ibang paraan ng pagsasanay ng mga modelo na hindi palaging nangangailangan ng mga output na may label, gaya ng unsupervised learning. Kung gusto mong matuto pa tungkol sa ML, tingnan ang [ML for beginners, isang kurikulum na may 24 na aralin tungkol sa Machine Learning](https://aka.ms/ML-beginners).

## Magsanay ng tagauri ng larawan

Para matagumpay na makapagsanay ng tagauri ng larawan, kailangan mo ng milyun-milyong larawan. Gayunman, kapag nasanay na ang tagauri ng larawan gamit ang milyun-milyon o bilyun-bilyong sari-saring larawan, maaari mo itong gamitin muli at sanayin uli gamit ang maliit na pangkat ng mga larawan para makakuha ng magagandang resulta. Ang prosesong ito ay tinatawag na *transfer learning*.

> 🎓 Ang transfer learning ay paglilipat ng natutuhan ng isang umiiral na modelo ng ML papunta sa bagong modelo batay sa bagong datos.

Kapag nasanay na ang isang tagauri ng larawan sa maraming iba't ibang larawan, mahusay na itong kumilala ng mga hugis, kulay, at pattern sa loob nito. Dahil sa transfer learning, magagamit ng modelo ang natutuhan na nito sa pagkilala ng mga bahagi ng larawan para makakilala ng mga bagong larawan.

![Kapag nakikilala mo na ang mga hugis, maaari mong pagsama-samahin ang mga ito sa iba't ibang paraan para makabuo ng bangka o pusa](../../../../../translated_images/tl/shapes-to-images.1a309f0ea88dd66f.webp)

Maihahalintulad mo ito sa mga aklat pambata tungkol sa mga hugis. Kapag nakikilala mo na ang kalahating bilog, parihaba, at tatsulok, makikilala mo ang bangkang may layag o pusa depende sa pagkakaayos ng mga hugis na ito. Nakikilala ng tagauri ng larawan ang mga hugis, at itinuturo ng transfer learning kung aling kombinasyon ang bumubuo ng bangka o pusa—o hinog na saging.

Maraming iba't ibang kasangkapan ang makatutulong sa iyo rito, kabilang ang mga serbisyong nakabatay sa cloud na makatutulong sa pagsasanay ng iyong modelo at paggamit nito sa pamamagitan ng mga web API.

> 💁 Malaki ang kailangan na lakas ng pag-compute para sanayin ang mga modelong ito, at kadalasang gumagamit ito ng Graphics Processing Units, o GPU. Magagamit din sa pagsasanay ng mga modelo ng machine learning ang parehong espesyal na hardware na nagpapaganda sa mga laro sa Xbox mo. Sa paggamit ng cloud, maaari kang umupa ng oras sa malalakas na computer na may GPU para sanayin ang mga modelong ito, at makuha ang lakas ng pag-compute na kailangan mo sa panahong kailangan mo lang ito.

## Custom Vision

Ang Custom Vision ay isang tool na nakabatay sa cloud para magsanay ng mga tagauri ng larawan. Nagbibigay-daan ito sa iyong magsanay ng tagauri gamit lang ang kaunting larawan. Maaari kang mag-upload ng mga larawan sa pamamagitan ng web portal, web API, o SDK, at bigyan ang bawat larawan ng *tag* na naglalarawan sa uri ng larawan. Pagkatapos, sinasanay mo ang modelo at sinusubukan kung gaano ito kahusay gumana. Kapag nasiyahan ka na sa modelo, maaari kang mag-publish ng mga bersyon nito na maa-access sa pamamagitan ng web API o SDK.

![Logo ng Azure Custom Vision](../../../../../translated_images/tl/custom-vision-logo.d3d4e7c8a87ec9da.webp)

> 💁 Maaari kang magsanay ng custom vision model gamit ang 5 larawan lang para sa bawat uri, pero mas marami ang mas mabuti. Mas magagandang resulta ang makukuha mo kung gagamit ka ng hindi bababa sa 30 larawan.

Bahagi ang Custom Vision ng hanay ng mga AI tool ng Microsoft na tinatawag na Cognitive Services. Mga AI tool ang mga ito na magagamit nang walang anumang pagsasanay o matapos sanayin nang kaunti. Kabilang dito ang pagkilala at pagsasalin ng pananalita, pag-unawa sa wika, at pagsusuri ng larawan. Available ang mga ito bilang mga serbisyo sa Azure na may libreng antas.

> 💁 Sapat na ang libreng antas para gumawa ng modelo, sanayin ito, at gamitin ito sa gawaing pang-development. Mababasa mo ang mga limitasyon ng libreng antas sa [pahina ng Custom Vision Limits and quotas sa Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/limits-and-quotas?WT.mc_id=academic-17441-jabenn).

### Gawain - gumawa ng resource para sa cognitive services

Para magamit ang Custom Vision, kailangan mo munang gumawa ng dalawang resource para sa cognitive services sa Azure gamit ang Azure CLI: isa para sa pagsasanay ng Custom Vision at isa para sa paghula ng Custom Vision.

1. Gumawa ng Resource Group para sa proyektong ito na pinangalanang `fruit-quality-detector`

1. Gamitin ang sumusunod na command para gumawa ng libreng resource para sa pagsasanay ng Custom Vision:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-training \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Training \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Palitan ang `<location>` ng lokasyong ginamit mo sa paggawa ng Resource Group.

    This will create a Custom Vision training resource in your Resource Group. It will be called `fruit-quality-detector-training` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

> 💁 Gamitin ang `S0` sku kung mayroon ka nang libreng account para sa alinman sa Cognitive Services.

1. Gamitin ang sumusunod na command para gumawa ng libreng resource para sa paghula ng Custom Vision:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-prediction \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Prediction \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Palitan ang `<location>` ng lokasyong ginamit mo sa paggawa ng Resource Group.

    This will create a Custom Vision prediction resource in your Resource Group. It will be called `fruit-quality-detector-prediction` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

### Gawain - gumawa ng proyekto ng tagauri ng larawan

1. Buksan ang Custom Vision portal sa [CustomVision.ai](https://customvision.ai), at mag-sign in gamit ang Microsoft account na ginamit mo para sa iyong Azure account.

1. Sundin ang seksyong [gumawa ng bagong proyekto sa seksyong build a classifier quickstart sa Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#create-a-new-project) para gumawa ng bagong proyekto sa Custom Vision. Maaaring magbago ang UI, at palaging pinakabagong sanggunian ang mga dokumentong ito.

    Pangalanan ang iyong proyekto `fruit-quality-detector`.

    Kapag ginagawa mo ang proyekto, tiyaking gamitin ang `fruit-quality-detector-training` resource na ginawa mo kanina. Pumili ng *Classification* na uri ng proyekto, *Multiclass* na uri ng pag-uuri, at ang *Food* domain.

    ![Mga setting ng proyekto sa custom vision na pinangalanang fruit-quality-detector, walang paglalarawan, ginagamit ang resource na fruit-quality-detector-training, ang uri ng proyekto ay classification, ang mga uri ng pag-uuri ay multiclass, at ang domain ay food](../../../../../translated_images/tl/custom-vision-create-project.cf46325b92d8b131.webp)

✅ Maglaan ng panahon para tuklasin ang UI ng Custom Vision para sa iyong tagauri ng larawan.

### Gawain - sanayin ang iyong proyekto ng tagauri ng larawan

Para magsanay ng tagauri ng larawan, kakailanganin mo ng maraming larawan ng prutas na may mabuti at hindi mabuting kalidad para lagyan ng mga tag na mabuti at hindi mabuti, gaya ng hinog at sobrang hinog na saging.

> 💁 Kayang uriin ng mga tagauring ito ang mga larawan ng kahit ano. Kaya kung wala kang makuhang prutas na may iba't ibang kalidad, maaari kang gumamit ng dalawang magkaibang uri ng prutas, o mga pusa at aso!

Hangga't maaari, prutas lang ang dapat nasa bawat larawan, na may pare-parehong background o maraming iba't ibang background. Tiyaking walang anumang bagay sa background na partikular na nauugnay sa hinog o hilaw na prutas.

> 💁 Mahalagang walang partikular na background o bagay na walang kaugnayan sa inuuri para sa bawat tag; kung hindi, maaaring batay lang sa background ang pag-uuri ng tagauri. May isang tagauri para sa kanser sa balat na sinanay gamit ang mga nunal na normal at may kanser. May mga ruler sa tabi ng lahat ng nunal na may kanser para masukat ang laki ng mga ito. Lumabas na halos 100% ang katumpakan ng tagauri sa pagtukoy ng mga ruler sa mga larawan, hindi ng mga nunal na may kanser.

Gumagana ang mga classifier ng larawan sa napakababang resolution. Halimbawa, tumatanggap ang Custom Vision ng mga larawan para sa pagsasanay at paghula na hanggang 10240x10240, pero sinasanay at pinapatakbo nito ang modelo gamit ang mga larawang 227x227. Pinaliliit ang mas malalaking larawan para maging ganito ang sukat, kaya tiyaking malaking bahagi ng larawan ang bagay na inuuri mo; kung hindi, maaaring maging napakaliit nito sa larawang ginagamit ng classifier.

1. Mangolekta ng mga larawan para sa iyong classifier. Kakailanganin mo ng hindi bababa sa 5 larawan para sa bawat label upang sanayin ang classifier, pero mas marami ay mas mainam. Kakailanganin mo rin ng ilang karagdagang larawan para subukan ang classifier. Dapat magkakaibang larawan ang mga ito ng iisang bagay. Halimbawa:

    * Gamit ang 2 hinog na saging, kumuha ng mga larawan ng bawat isa mula sa ilang magkakaibang anggulo, at kumuha ng hindi bababa sa 7 larawan (5 para sa pagsasanay, 2 para sa pagsubok), pero mas marami sana.

        ![Mga larawan ng 2 magkaibang saging](../../../../../translated_images/tl/banana-training-images.530eb203346d73bc.webp)

    * Ulitin ang parehong proseso gamit ang 2 hilaw na saging

    Dapat ay mayroon kang hindi bababa sa 10 larawan para sa pagsasanay, na may hindi bababa sa 5 hinog at 5 hilaw, at 4 na larawan para sa pagsubok: 2 hinog at 2 hilaw. Dapat png o jpeg ang mga larawan mo at mas maliit sa 6MB. Halimbawa, kung gagawin mo ang mga ito gamit ang iPhone, maaaring mga HEIC na larawang may mataas na resolution ang mga ito, kaya kakailanganin mong i-convert at posibleng paliitin ang mga ito. Mas marami ay mas mainam, at dapat magkahalintulad ang bilang ng mga hinog at hilaw na larawan.

    Kung wala kang parehong hinog at hilaw na prutas, maaari kang gumamit ng magkakaibang prutas o alinmang dalawang bagay na mayroon ka. Makakahanap ka rin ng ilang halimbawang larawan sa [images](../../../../../4-manufacturing/lessons/1-train-fruit-detector/images) na folder ng mga hinog at hilaw na saging na magagamit mo.

1. Sundin ang [bahagi tungkol sa pag-upload at paglalagay ng mga tag sa mga larawan sa mabilisang pagsisimula ng pagbuo ng classifier sa dokumentasyon ng Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) upang i-upload ang iyong mga larawan para sa pagsasanay. Lagyan ng tag ang mga hinog na prutas bilang `ripe`, at ang mga hilaw na prutas bilang `unripe`.

    ![Mga dialog ng pag-upload na nagpapakita ng pag-upload ng mga larawan ng hinog at hilaw na saging](../../../../../translated_images/tl/image-upload-bananas.0751639f3815e0ec.webp)

1. Sundin ang [bahagi tungkol sa pagsasanay ng classifier sa mabilisang pagsisimula ng pagbuo ng classifier sa dokumentasyon ng Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#train-the-classifier) upang sanayin ang classifier ng larawan gamit ang mga larawang na-upload mo.

    Bibigyan ka ng pagpipilian ng uri ng pagsasanay. Piliin ang **Quick Training**.

Sasanayin na ang classifier. Aabutin ng ilang minuto bago matapos ang pagsasanay.

> 🍌 Kung magpapasya kang kainin ang iyong prutas habang sinasanay ang classifier, tiyaking mayroon ka munang sapat na mga larawang magagamit sa pagsubok!

## Subukan ang iyong classifier ng larawan

Kapag nasanay na ang iyong classifier, maaari mo itong subukan sa pamamagitan ng pagbibigay dito ng bagong larawang uuriin.

### Gawain - subukan ang iyong classifier ng larawan

1. Sundin ang [dokumentasyon tungkol sa pagsubok sa iyong modelo sa dokumentasyon ng Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#test-your-model) upang subukan ang iyong classifier ng larawan. Gamitin ang mga larawang ginawa mo kanina para sa pagsubok, hindi ang alinman sa mga larawang ginamit mo sa pagsasanay.

    ![Hinulaang hilaw ang isang hilaw na saging na may 98.9% posibilidad, at hinulaang hinog na may 1.1% posibilidad](../../../../../translated_images/tl/banana-unripe-quick-test-prediction.dae9b5e1c4ef7c64.webp)

1. Subukan ang lahat ng larawan para sa pagsubok na mayroon ka at obserbahan ang mga posibilidad.

## Sanayin muli ang iyong classifier ng larawan

Kapag sinusubukan mo ang iyong classifier, maaaring hindi nito ibigay ang mga resultang inaasahan mo. Gumagamit ang mga classifier ng larawan ng machine learning upang hulaan kung ano ang nasa isang larawan, batay sa mga posibilidad na nagpapahiwatig na tumutugma ang ilang katangian ng larawan sa isang partikular na label. Hindi nito nauunawaan kung ano ang nasa larawan—hindi nito alam kung ano ang saging o nauunawaan kung bakit saging ang isang saging at hindi bangka. Mapagbubuti mo ang classifier mo sa pamamagitan ng pagsasanay muli rito gamit ang mga larawang mali ang pagkakakilala nito.

Sa tuwing gagawa ka ng hula gamit ang opsyong mabilisang pagsubok, sine-save ang larawan at mga resulta. Magagamit mo ang mga larawang ito upang sanayin muli ang modelo mo.

### Gawain - sanayin muli ang iyong classifier ng larawan

1. Sundin ang [dokumentasyon tungkol sa paggamit ng hinulaang larawan para sa pagsasanay sa dokumentasyon ng Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#use-the-predicted-image-for-training) upang sanayin muli ang modelo mo, gamit ang tamang tag para sa bawat larawan.

1. Kapag nasanay na muli ang modelo mo, subukan ito gamit ang mga bagong larawan.

---

## 🚀 Hamon

Ano sa palagay mo ang mangyayari kung gagamit ka ng larawan ng strawberry sa modelong sinanay gamit ang mga saging, o larawan ng inflatable na saging, o taong nakasuot ng kasuotang saging, o maging dilaw na cartoon character gaya ng isang tauhan mula sa The Simpsons?

Subukan ito at tingnan ang mga hula. Makakahanap ka ng mga larawang susubukan gamit ang [Paghahanap ng Larawan sa Bing](https://www.bing.com/images/trending).

## Pagsusulit pagkatapos ng leksiyon

[Pagsusulit pagkatapos ng leksiyon](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/30)

## Pagbabalik-aral at Sariling Pag-aaral

* Noong sinanay mo ang classifier, malamang na nakita mo ang mga halaga ng *Precision*, *Recall*, at *AP* na sumusukat sa nagawang modelo. Alamin ang kahulugan ng mga halagang ito sa pamamagitan ng pagbabasa sa [bahagi tungkol sa pagsusuri ng classifier sa mabilisang pagsisimula ng pagbuo ng classifier sa dokumentasyon ng Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#evaluate-the-classifier)
* Alamin kung paano pagbutihin ang classifier mo sa [dokumentasyon ng Microsoft tungkol sa kung paano pagbutihin ang modelo mo sa Custom Vision](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-improving-your-classifier?WT.mc_id=academic-17441-jabenn)

## Takdang-Aralin

[Sanayin ang iyong classifier para sa maraming uri ng prutas at gulay](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->