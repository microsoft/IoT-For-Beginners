# Suriin ang stock mula sa isang IoT device

![Pangkalahatang-ideya ng araling ito sa anyong sketchnote](../../../../../translated_images/tl/lesson-20.0211df9551a8abb3.webp)

> Sketchnote ni [Nitya Narasimhan](https://github.com/nitya). I-click ang larawan para makita ito nang mas malaki.

## Pagsusulit bago ang aralin

[Pagsusulit bago ang aralin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/39)

## Panimula

Sa nakaraang aralin, natutuhan mo ang iba't ibang gamit ng object detection sa retail. Natutuhan mo rin kung paano magsanay ng object detector para matukoy ang stock. Sa araling ito, matututuhan mo kung paano gamitin ang iyong object detector mula sa IoT device para bilangin ang stock.

Tatalakayin natin sa araling ito ang:

* [Pagbibilang ng stock](#stock-counting)
* [Tawagan ang iyong object detector mula sa IoT device](#call-your-object-detector-from-your-iot-device)
* [Mga bounding box](#bounding-boxes)
* [Muling sanayin ang modelo](#retrain-the-model)
* [Bilangin ang stock](#count-stock)

> 🗑 Ito ang huling aralin sa proyektong ito, kaya pagkatapos makumpleto ang aralin at ang takdang-aralin, huwag kalimutang linisin ang iyong mga cloud service. Kakailanganin mo ang mga service para makumpleto ang takdang-aralin, kaya tiyaking tapusin muna ito.
>
> Sumangguni sa [gabay sa paglilinis ng iyong proyekto](../../../clean-up.md) kung kailangan mo ng mga tagubilin kung paano ito gawin.

## Pagbibilang ng stock

Maaaring gamitin ang mga object detector sa pagsusuri ng stock, sa pamamagitan man ng pagbibilang nito o pagtiyak na nasa dapat nitong kinalalagyan ito. Maaaring maglagay ng mga IoT device na may camera sa iba't ibang bahagi ng tindahan para subaybayan ang stock, simula sa mga lugar na mahalagang mapunan agad ang mga paninda, gaya ng mga lugar na pinaglalagyan ng kaunting mamahaling produkto.

Halimbawa, kung nakaturo ang camera sa isang istante na kayang maglaman ng 8 lata ng tomato paste, at 7 lata lang ang natukoy ng object detector, nangangahulugan itong may nawawala at kailangang magdagdag ng stock.

![7 lata ng tomato paste sa istante, 4 sa itaas na hanay, 3 sa ibabaw](../../../../../translated_images/tl/stock-7-cans-tomato-paste.f86059cc573d7bec.webp)

Sa larawan sa itaas, may natukoy na 7 lata ng tomato paste ang object detector sa istanteng kayang maglaman ng 8 lata. Bukod sa pagpapadala ng abiso ng pangangailangang magdagdag ng stock, maaari ring ipahiwatig ng IoT device kung saan matatagpuan ang nawawalang produkto—mahalagang impormasyon kung gumagamit ka ng mga robot para maglagay muli ng paninda sa mga istante.

> 💁 Depende sa tindahan at kasikatan ng produkto, malamang na hindi agad magdadagdag ng stock kung 1 lata lang ang nawawala. Kakailanganin mong bumuo ng algorithm na tumutukoy kung kailan magdadagdag ng stock batay sa mga produkto mo, mga customer, at iba pang pamantayan.

✅ Sa anu-ano pang sitwasyon mo maaaring pagsamahin ang object detection at mga robot?

Minsan, maling produkto ang napupunta sa mga istante. Maaaring dahil ito sa pagkakamali ng tao habang nagdaragdag ng stock, o kaya ay nagbago ang isip ng mga customer sa binili nila at ibinalik ito sa unang bakanteng puwesto. Kung hindi nasisira ang produkto, gaya ng mga de-latang pagkain, hindi ito malaking problema. Pero kung madaling masira ang produkto, gaya ng mga frozen o pinalamig na pagkain, maaaring hindi na ito maibenta dahil imposibleng malaman kung gaano ito katagal nawala sa freezer.

Maaaring gamitin ang object detection para matukoy ang mga hindi inaasahang produkto at abisuhan ang isang tao o robot na ibalik agad ang produkto kapag natukoy ito.

![Isang lata ng baby corn na napunta sa istante ng tomato paste](../../../../../translated_images/tl/stock-rogue-corn.be1f3ada8c457854.webp)

Sa larawan sa itaas, may inilagay na lata ng baby corn sa istante katabi ng tomato paste. Natukoy ito ng object detector, kaya maaabisuhan ng IoT device ang isang tao o robot na ibalik ang lata sa tamang puwesto nito.

## Tawagan ang iyong object detector mula sa IoT device

Maaaring tawagan mula sa IoT device mo ang object detector na sinanay mo sa nakaraang aralin.

### Gawain - mag-publish ng isang iteration ng iyong object detector

Nagpa-publish ng mga iteration mula sa portal ng Custom Vision.

1. Buksan ang portal ng Custom Vision sa [CustomVision.ai](https://customvision.ai) at mag-sign in kung hindi mo pa ito nabubuksan. Pagkatapos, buksan ang iyong `stock-detector` proyekto.

1. Piliin ang **Performance** tab mula sa mga opsyon sa itaas

1. Piliin ang pinakabagong iteration mula sa listahan ng *Iterations* sa gilid

1. Piliin ang button na **Publish** para sa iteration

    ![Ang button na Publish](../../../../../translated_images/tl/custom-vision-object-detector-publish-button.34ee379fc650ccb9.webp)

1. Sa dialog na *Publish Model* , itakda ang *Prediction resource* sa `stock-detector-prediction` resource na ginawa mo sa nakaraang aralin. Huwag baguhin ang pangalan; iwan itong `Iteration2`, at piliin ang button na **Publish** .

1. Kapag na-publish na, piliin ang button na **Prediction URL** . Ipapakita rito ang mga detalye ng prediction API na kakailanganin mo para tawagan ang modelo mula sa IoT device mo. Ang ibabang seksyon ay may label na *Kung mayroon kang image file*, at ito ang mga detalyeng kailangan mo. Kopyahin ang URL na ipinapakita; magiging ganito ito:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/detect/iterations/Iteration2/image
    ```

    Kung saan ang `<location>` ang lokasyong ginamit mo noong ginawa ang iyong custom vision resource, at ang `<id>` ay isang mahabang ID na binubuo ng mga letra at numero.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/tl/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Kapag nag-publish ng bagong iteration, iba ang magiging pangalan nito. Sa palagay mo, paano mo babaguhin ang iteration na ginagamit ng IoT device?

### Gawain - tawagan ang iyong object detector mula sa IoT device

Sundin ang naaangkop na gabay sa ibaba para gamitin ang object detector mula sa IoT device mo:

* [Arduino - Wio Terminal](wio-terminal-object-detector.md)
* [Single-board computer - Raspberry Pi/Virtual device](single-board-computer-object-detector.md)

## Mga bounding box

Kapag ginamit mo ang object detector, hindi lang ang mga natukoy na object, kasama ang mga tag at probability ng mga ito, ang makukuha mo; makukuha mo rin ang mga bounding box ng mga object. Ipinapakita ng mga ito kung saan natukoy ng object detector ang object batay sa ibinigay na probability.

> 💁 Ang bounding box ay kahong nagtatakda sa bahaging kinaroroonan ng natukoy na object—isang kahong nagtatakda sa hangganan ng object.

Ang mga resulta ng isang prediction sa tab na **Predictions** sa Custom Vision ay may mga bounding box na iginuhit sa larawang ginamit para sa prediction.

![4 na lata ng tomato paste sa istante, na may mga prediction para sa 4 na natukoy na object na 35.8%, 33.5%, 25.7% at 16.6%](../../../../../translated_images/tl/custom-vision-stock-prediction.942266ab1bcca341.webp)

Sa larawan sa itaas, natukoy ang 4 na lata ng tomato paste. Sa mga resulta, may pulang parisukat na nakapatong sa bawat natukoy na object sa larawan. Ipinapakita ng mga ito ang bounding box ng object.

✅ Buksan ang mga prediction sa Custom Vision at tingnan ang mga bounding box.

Tinutukoy ang mga bounding box gamit ang 4 na value: top, left, height at width. Nasa iskala mula 0-1 ang mga value na ito at ipinapakita ng mga ito ang mga posisyon bilang porsiyento ng laki ng larawan. Ang pinagmulan (ang posisyong 0,0) ay nasa kaliwang itaas ng larawan. Kaya ang value ng top ay ang layo mula sa itaas, at ang ibaba ng bounding box ay katumbas ng top dagdag ang height.

![Isang bounding box sa paligid ng lata ng tomato paste](../../../../../translated_images/tl/bounding-box.1420a7ea0d3d15f7.webp)

600 pixel ang lapad at 800 pixel ang taas ng larawan sa itaas. Nagsisimula ang bounding box 320 pixel mula sa itaas, kaya 0.4 ang coordinate ng top (800 x 0.4 = 320). Mula sa kaliwa, nagsisimula ang bounding box nang 240 pixel papasok, kaya 0.4 ang coordinate ng left (600 x 0.4 = 240). 240 pixel ang taas ng bounding box, kaya 0.3 ang value ng height (800 x 0.3 = 240). 120 pixel ang lapad ng bounding box, kaya 0.2 ang value ng width (600 x 0.2 = 120).

| Coordinate | Value |
| ---------- | ----: |
| Top        | 0.4   |
| Left       | 0.4   |
| Height     | 0.3   |
| Width      | 0.2   |

Dahil gumagamit ng mga porsiyentong value mula 0-1, nasusukat man sa anumang laki ang larawan, magsisimula ang bounding box sa 0.4 ng lapad at taas nito, at sasaklaw ito sa 0.3 ng taas at 0.2 ng lapad ng larawan.

Maaari mong gamitin ang mga bounding box kasama ng mga probability para suriin kung gaano katumpak ang detection. Halimbawa, maaaring makakita ang object detector ng maraming nagkakapatong na object, gaya ng pagtukoy sa isang lata sa loob ng isa pang lata. Maaaring suriin ng code mo ang mga bounding box, malaman na imposible ito, at balewalain ang mga object na malaki ang pagkakapatong sa ibang object.

![Dalawang nagkakapatong na bounding box sa lata ng tomato paste](../../../../../translated_images/tl/overlap-object-detection.d431e03cae75072a.webp)

Sa halimbawa sa itaas, ipinahiwatig ng isang bounding box ang hinulaang lata ng tomato paste na may 78.3% na probability. Bahagyang mas maliit ang pangalawang bounding box at nasa loob ito ng una, na may 64.3% na probability. Maaaring suriin ng code mo ang mga bounding box, mapansing lubos na nagkakapatong ang mga ito, at balewalain ang mas mababang probability dahil imposibleng may isang lata sa loob ng isa pa.

✅ May naiisip ka bang sitwasyon kung saan makatwiran ang pagtukoy sa isang object na nasa loob ng isa pa?

## Muling sanayin ang modelo

Tulad ng image classifier, maaari mong muling sanayin ang modelo gamit ang data na nakuhanan ng IoT device mo. Titiyakin ng paggamit sa data mula sa totoong mundo na gagana nang maayos ang modelo kapag ginamit mula sa IoT device mo.

Di-gaya ng image classifier, hindi sapat na lagyan lang ng tag ang isang larawan. Sa halip, kailangan mong suriin ang bawat bounding box na natukoy ng modelo. Kung maling bagay ang napalibutan ng box, kailangan itong tanggalin; kung mali ang lokasyon nito, kailangan itong ayusin.

### Gawain - muling sanayin ang modelo

1. Tiyaking nakakuha ka ng iba't ibang larawan gamit ang IoT device mo.

1. Mula sa tab na **Predictions** , pumili ng larawan. Makakakita ka ng mga pulang kahon na nagpapakita sa mga bounding box ng mga natukoy na object.

1. Suriin ang bawat bounding box. Piliin muna ito at may lalabas na pop-up na nagpapakita sa tag. Gamitin ang mga hawakan sa mga sulok ng bounding box para baguhin ang laki nito kung kinakailangan. Kung mali ang tag, alisin ito gamit ang button na **X** at idagdag ang tamang tag. Kung walang object sa bounding box, tanggalin ito gamit ang button na basurahan.

1. Kapag tapos ka na, isara ang editor at ililipat ang larawan mula sa tab na **Predictions** papunta sa tab na **Training Images** . Ulitin ang prosesong ito para sa lahat ng prediction.

1. Gamitin ang button na **Train** para muling sanayin ang modelo mo. Kapag nasanay na ito, i-publish ang iteration at i-update ang IoT device mo para gamitin ang URL ng bagong iteration.

1. Muling i-deploy ang code mo at subukan ang IoT device.

## Bilangin ang stock

Sa pamamagitan ng pagsasama ng bilang ng mga natukoy na object at ng mga bounding box, mabibilang mo ang stock sa isang istante.

### Gawain - bilangin ang stock

Sundin ang naaangkop na gabay sa ibaba para mabilang ang stock gamit ang mga resulta ng object detector mula sa IoT device mo:

* [Arduino - Wio Terminal](wio-terminal-count-stock.md)
* [Single-board computer - Raspberry Pi/Virtual device](single-board-computer-count-stock.md)

---

## 🚀 Hamon

Kaya mo bang matukoy ang maling stock? Sanayin ang modelo mo sa maraming object, pagkatapos ay i-update ang app mo para abisuhan ka kapag maling stock ang natukoy.

Maaari mo pa itong palawakin sa pamamagitan ng pagtukoy sa magkakatabing stock sa iisang istante, at pag-alam kung may nailagay sa maling puwesto sa pamamagitan ng pagtatakda ng mga hangganan sa mga bounding box.

## Pagsusulit pagkatapos ng aralin

[Pagsusulit pagkatapos ng aralin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/40)

## Pagbabalik-aral at Sariling Pag-aaral

* Matuto pa tungkol sa pagdidisenyo ng end-to-end na sistema ng pagtukoy ng stock sa [gabay sa pattern na Out of stock detection at the edge sa Microsoft Docs](https://docs.microsoft.com/hybrid/app-solutions/pattern-out-of-stock-at-edge?WT.mc_id=academic-17441-jabenn)
* Matuto ng iba pang paraan sa pagbuo ng end-to-end na mga retail solution na pinagsasama ang iba't ibang IoT at cloud service sa panonood ng [Behind the scenes of a retail solution - Hands On! video sa YouTube](https://www.youtube.com/watch?v=m3Pc300x2Mw).

## Takdang-aralin

[Gamitin ang object detector mo sa edge](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->