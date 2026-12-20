# Suriin ang kalidad ng prutas mula sa isang IoT device

![Pangkalahatang-ideya ng araling ito sa anyong sketchnote](../../../../../translated_images/tl/lesson-16.215daf18b00631fb.webp)

> Sketchnote ni [Nitya Narasimhan](https://github.com/nitya). I-click ang larawan para sa mas malaking bersyon.

## Pagsusulit bago ang aralin

[Pagsusulit bago ang aralin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/31)

## Panimula

Sa nakaraang aralin, natutuhan mo ang tungkol sa mga classifier ng larawan at kung paano sanayin ang mga ito para matukoy ang mabuti at sirang prutas. Para magamit ang classifier na ito ng larawan sa isang IoT application, kailangan mong makakuha ng larawan gamit ang isang uri ng camera at ipadala ito sa cloud para ma-classify.

Sa araling ito, matututuhan mo ang tungkol sa mga sensor ng camera at kung paano gamitin ang mga ito sa isang IoT device para kumuha ng larawan. Matututuhan mo rin kung paano tawagin ang classifier ng larawan mula sa iyong IoT device.

Tatalakayin natin sa araling ito ang:

* [Mga sensor ng camera](#camera-sensors)
* [Kumuha ng larawan gamit ang IoT device](#capture-an-image-using-an-iot-device)
* [I-publish ang classifier ng larawan](#publish-your-image-classifier)
* [I-classify ang mga larawan mula sa iyong IoT device](#classify-images-from-your-iot-device)
* [Pagbutihin ang modelo](#Improve-the-model)

## Mga sensor ng camera

Gaya ng ipinahihiwatig ng pangalan, ang mga sensor ng camera ay mga camera na maaari mong ikonekta sa iyong IoT device. Maaari silang kumuha ng mga still na larawan o magrekord ng streaming video. May ilang nagbabalik ng hilaw na datos ng larawan, samantalang kino-compress naman ng iba ang datos ng larawan bilang isang file ng larawan gaya ng JPEG o PNG. Karaniwang mas maliit at mas mababa ang resolusyon ng mga camera na gumagana sa mga IoT device kaysa sa nakasanayan mo, pero makakakuha ka rin ng mga camera na may mataas na resolusyon at kayang makipagsabayan sa mga nangungunang telepono. Marami kang mapagpipiliang napapalitang lente, setup na maraming camera, infrared na thermal camera, o UV camera.

![Dumaraan sa lente ang liwanag mula sa isang tanawin at itinutuon ito sa isang CMOS sensor](../../../../../translated_images/tl/cmos-sensor.75f9cd74decb1371.webp)

Karamihan sa mga sensor ng camera ay gumagamit ng mga sensor ng larawan kung saan ang bawat pixel ay isang photodiode. Itinutuon ng lente ang larawan sa sensor ng larawan, at natutukoy ng libo-libo o milyon-milyong photodiode ang liwanag na tumatama sa bawat isa at itinatala ito bilang datos ng pixel.

> 💁 Binabaligtad ng mga lente ang mga larawan, at saka ibinabalik ng sensor ng camera ang larawan sa tamang ayos. Ganoon din sa iyong mga mata—nakabaligtad ang nakikita mo sa likod ng iyong mata, at itinatama ito ng iyong utak.

> 🎓 Ang sensor ng larawan ay kilala bilang Active-Pixel Sensor (APS), at ang pinakakaraniwang uri ng APS ay complementary metal-oxide semiconductor sensor, o CMOS. Maaaring narinig mo na ang terminong CMOS sensor para sa mga sensor ng camera.

Mga digital sensor ang mga sensor ng camera; nagpapadala ang mga ito ng datos ng larawan bilang digital na datos, karaniwan sa tulong ng isang library na nagbibigay ng komunikasyon. Kumokonekta ang mga camera gamit ang mga protocol tulad ng SPI para makapagpadala ang mga ito ng malalaking dami ng datos—mas malaki nang husto ang mga larawan kaysa sa iisang numerong nagmumula sa sensor gaya ng sensor ng temperatura.

✅ Ano ang mga limitasyon sa laki ng larawan sa mga IoT device? Isaalang-alang lalo na ang mga limitasyon ng hardware ng microcontroller.

## Kumuha ng larawan gamit ang IoT device

Magagamit mo ang iyong IoT device para kumuha ng larawang i-classify.

### Gawain - kumuha ng larawan gamit ang IoT device

Sundin ang nauugnay na gabay para kumuha ng larawan gamit ang iyong IoT device:

* [Arduino - Wio Terminal](wio-terminal-camera.md)
* [Single-board computer - Raspberry Pi](pi-camera.md)
* [Single-board computer - Virtual device](virtual-device-camera.md)

## I-publish ang classifier ng larawan

Sinanay mo ang classifier ng larawan sa nakaraang aralin. Bago mo ito magamit mula sa iyong IoT device, kailangan mong i-publish ang modelo.

### Mga pag-ulit ng modelo

Noong sinasanay ang modelo sa nakaraang aralin, maaaring napansin mong ipinapakita ng tab na **Performance** ang mga pag-ulit sa gilid. Noong una mong sinanay ang modelo, malamang na nakita mo ang *Iteration 1* sa pagsasanay. Nang pagbutihin mo ang modelo gamit ang mga larawan para sa prediksyon, malamang na nakita mo ang *Iteration 2* sa pagsasanay.

Sa tuwing sasanayin mo ang modelo, makakakuha ka ng bagong pag-ulit. Paraan ito para masubaybayan ang iba't ibang bersyon ng iyong modelong sinanay gamit ang iba't ibang set ng datos. Kapag nagsagawa ka ng **Quick Test**, may drop-down na magagamit mo para pumili ng pag-ulit, upang maihambing mo ang mga resulta ng maraming pag-ulit.

Kapag nasiyahan ka na sa isang pag-ulit, maaari mo itong i-publish para magamit ito ng mga panlabas na application. Sa ganitong paraan, maaari kang magkaroon ng naka-publish na bersyong ginagamit ng iyong mga device, gumawa ng bagong bersyon sa pamamagitan ng maraming pag-ulit, at pagkatapos ay i-publish iyon kapag nasiyahan ka na rito.

### Gawain - mag-publish ng pag-ulit

Napi-publish ang mga pag-ulit mula sa portal ng Custom Vision.

1. Buksan ang portal ng Custom Vision sa [CustomVision.ai](https://customvision.ai) at mag-sign in kung hindi pa ito nakabukas. Pagkatapos, buksan ang iyong `fruit-quality-detector` proyekto.

1. Piliin ang tab na **Performance** mula sa mga opsyon sa itaas

1. Piliin ang pinakabagong pag-ulit mula sa listahan ng *Iterations* sa gilid

1. Piliin ang button na **Publish** para sa pag-ulit

    ![Ang button na pang-publish](../../../../../translated_images/tl/custom-vision-publish-button.b7174e1977b0c33b.webp)

1. Sa dialog na *Publish Model* , itakda ang *Prediction resource* sa `fruit-quality-detector-prediction` resource na ginawa mo sa nakaraang aralin. Panatilihin ang pangalan bilang `Iteration2`, at piliin ang button na **Publish** .

1. Kapag na-publish na ito, piliin ang button na **Prediction URL** . Ipapakita nito ang mga detalye ng prediction API, at kakailanganin mo ang mga ito para tawagin ang modelo mula sa iyong IoT device. Ang seksyon sa ibaba ay may label na *If you have an image file*, at ito ang mga detalyeng kailangan mo. Kopyahin ang ipinapakitang URL na magiging ganito ang anyo:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/classify/iterations/Iteration2/image
    ```

    Kung saan ang `<location>` ang lokasyong ginamit mo noong ginawa mo ang iyong custom vision resource, at ang `<id>` ay isang mahabang ID na binubuo ng mga titik at numero.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/tl/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Kapag na-publish ang isang bagong pag-ulit, magkakaroon ito ng ibang pangalan. Sa palagay mo, paano mo babaguhin ang pag-ulit na ginagamit ng isang IoT device?

## I-classify ang mga larawan mula sa iyong IoT device

Magagamit mo na ngayon ang mga detalye ng koneksiyong ito para tawagin ang classifier ng larawan mula sa iyong IoT device.

### Gawain - i-classify ang mga larawan mula sa iyong IoT device

Sundin ang nauugnay na gabay para mag-classify ng mga larawan gamit ang iyong IoT device:

* [Arduino - Wio Terminal](wio-terminal-classify-image.md)
* [Single-board computer - Raspberry Pi/Virtual IoT device](single-board-computer-classify-image.md)

## Pagbutihin ang modelo

Maaaring hindi tumugma sa inaasahan mo ang mga resultang nakukuha mo kapag ginagamit ang camera na nakakonekta sa iyong IoT device. Hindi palaging kasing-tumpak ng mga larawang na-upload mula sa iyong computer ang mga prediksyon. Dahil ito sa pagkakaiba ng datos na ginamit sa pagsasanay ng modelo at ng datos na ginagamit para sa mga prediksyon.

Para makuha ang pinakamagandang resulta mula sa classifier ng larawan, sanayin ang modelo gamit ang mga larawang halos kapareho hangga't maaari ng mga larawang gagamitin para sa mga prediksyon. Halimbawa, kung ginamit mo ang camera ng telepono mo para kumuha ng mga larawan sa pagsasanay, mag-iiba ang kalidad, talas, at kulay ng mga ito kumpara sa mga larawang kuha ng camera na nakakonekta sa IoT device.

![Dalawang larawan ng saging: isang mababa ang resolusyon at madilim na kuha mula sa IoT device, at isang mataas ang resolusyon at maliwanag na kuha mula sa telepono](../../../../../translated_images/tl/banana-picture-compare.174df164dc326a42.webp)

Sa larawan sa itaas, kinunan ang saging sa kaliwa gamit ang Raspberry Pi Camera, samantalang kinunan ang nasa kanan gamit ang iPhone—parehong saging at parehong lokasyon. Kapansin-pansin ang pagkakaiba ng kalidad: mas malinaw ang larawan ng iPhone, mas matingkad ang mga kulay nito, at mas mataas ang contrast.

✅ Ano pa ang maaaring maging sanhi ng maling mga prediksyon mula sa mga larawang kinukunan ng iyong IoT device? Isaalang-alang ang kapaligirang maaaring paggamitan ng IoT device at kung anong mga salik ang maaaring makaapekto sa kinukuhang larawan.

Para pagbutihin ang modelo, maaari mo itong sanayin muli gamit ang mga larawang nakunan mula sa IoT device.

### Gawain - pagbutihin ang modelo

1. I-classify ang maraming larawan ng parehong hinog at hilaw na prutas gamit ang iyong IoT device.

1. Sa portal ng Custom Vision, sanayin muli ang modelo gamit ang mga larawan sa tab na *Predictions* .

    > ⚠️ Maaari mong tingnan ang [mga tagubilin sa muling pagsasanay ng iyong classifier sa aralin 1 kung kinakailangan](../1-train-fruit-detector/README.md#retrain-your-image-classifier).

1. Kung ibang-iba ang hitsura ng mga larawan mo kumpara sa mga orihinal na ginamit sa pagsasanay, maaari mong burahin ang lahat ng orihinal na larawan sa pamamagitan ng pagpili sa mga ito sa tab na *Training Images* at pagpili sa button na **Delete** . Para pumili ng larawan, itapat dito ang cursor mo at may lalabas na tsek. Piliin ang tsek na iyon para piliin o alisin sa pagkakapili ang larawan.

1. Sanayin ang isang bagong pag-ulit ng modelo at i-publish ito gamit ang mga hakbang sa itaas.

1. I-update ang endpoint URL sa iyong code at patakbuhin muli ang app.

1. Ulitin ang mga hakbang na ito hanggang masiyahan ka sa mga resulta ng mga prediksyon.

---

## 🚀 Hamon

Gaano kalaki ang epekto ng resolusyon o liwanag ng larawan sa prediksyon?

Subukang baguhin ang resolusyon ng mga larawan sa code ng iyong device at tingnan kung may epekto ito sa kalidad ng mga larawan. Subukan ding baguhin ang liwanag.

Kung gagawa ka ng pangkomersiyong device na ibebenta sa mga sakahan o pabrika, paano mo matitiyak na palagi itong magbibigay ng pare-parehong resulta?

## Pagsusulit pagkatapos ng aralin

[Pagsusulit pagkatapos ng aralin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/32)

## Pagbabalik-aral at Sariling Pag-aaral

Sinanay mo ang iyong custom vision model gamit ang portal. Umaasa ito sa pagkakaroon ng mga larawan—at sa totoong mundo, maaaring hindi ka makakuha ng datos sa pagsasanay na tumutugma sa mga kinukunan ng camera ng iyong device. Malalampasan mo ito sa pamamagitan ng direktang pagsasanay mula sa iyong device gamit ang training API, para sanayin ang modelo gamit ang mga larawang nakunan ng iyong IoT device.

* Magbasa pa tungkol sa training API sa [pagsisimula gamit ang Custom Vision SDK](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/quickstarts/image-classification?WT.mc_id=academic-17441-jabenn&tabs=visual-studio&pivots=programming-language-python)

## Takdang-aralin

[Tumugon sa mga resulta ng pag-classify](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->