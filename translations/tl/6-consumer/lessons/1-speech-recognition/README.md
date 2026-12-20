# Kilalanin ang pagsasalita gamit ang IoT device

![Isang sketchnote na pangkalahatang-ideya ng araling ito](../../../../../translated_images/tl/lesson-21.e34de51354d6606f.webp)

> Sketchnote ni [Nitya Narasimhan](https://github.com/nitya). I-click ang larawan para makita ito nang mas malaki.

Nagbibigay ang video na ito ng pangkalahatang-ideya ng serbisyo ng Azure speech, isang paksang tatalakayin sa araling ito:

[![Paano magsimula sa paggamit ng iyong Cognitive Services Speech resource mula sa YouTube channel ng Microsoft Azure](https://img.youtube.com/vi/iW0Fw0l3mrA/0.jpg)](https://www.youtube.com/watch?v=iW0Fw0l3mrA)

> 🎥 I-click ang larawan sa itaas para manood ng video

## Pagsusulit bago ang aralin

[Pagsusulit bago ang aralin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/41)

## Panimula

'Alexa, magtakda ng timer na 12 minuto'

'Alexa, ano ang katayuan ng timer?'

'Alexa, magtakda ng timer na 8 minuto na tatawaging steamed broccoli'

Lalong lumalaganap ang mga smart device. Hindi lang bilang mga smart speaker tulad ng HomePods, Echos at Google Homes, kundi naka-embed din sa mga telepono, relo, at maging sa mga kabit ng ilaw at thermostat natin.

> 💁 Mayroon akong hindi bababa sa 19 na device sa bahay na may voice assistant, at iyon pa lang ang mga alam ko!

Pinahuhusay ng pagkontrol gamit ang boses ang accessibility sa pamamagitan ng pagbibigay-daan sa mga taong limitado ang pagkilos na makipag-ugnayan sa mga device. Mula sa permanenteng kapansanan, gaya ng ipinanganak na walang mga braso, hanggang sa pansamantalang kapansanan, gaya ng mga baling braso, o kapag puno ang mga kamay mo sa pamimili o pag-aalaga sa maliliit na bata, nagbubukas ng maraming posibilidad ang pagkontrol sa bahay gamit ang boses sa halip na mga kamay. Ang pagsigaw ng 'Hey Siri, isara ang pinto ng garahe ko' habang nagpapalit ng lampin ng sanggol at umaasikaso sa malikot na paslit ay maliit ngunit mabisang pagpapabuti sa buhay.

Isa sa mga pinakasikat na gamit ng mga voice assistant ay ang pagtatakda ng mga timer, lalo na ng mga timer sa kusina. Malaking tulong sa kusina ang makapagtakda ng maraming timer gamit lang ang boses—hindi mo kailangang tumigil sa pagmamasa ng masa, paghahalo ng sabaw, o paglilinis ng palaman ng dumpling sa mga kamay mo para gumamit ng pisikal na timer.

Sa araling ito, matututuhan mong magdagdag ng pagkilala sa boses sa mga IoT device. Matututuhan mo ang tungkol sa mga mikropono bilang sensor, kung paano kumuha ng audio mula sa mikroponong nakakabit sa IoT device, at kung paano gumamit ng AI para gawing teksto ang naririnig. Sa mga natitirang bahagi ng proyektong ito, bubuo ka ng smart kitchen timer na kayang magtakda ng mga timer gamit ang boses sa maraming wika.

Tatalakayin natin sa araling ito ang:

* [Mga mikropono](#microphones)
* [Kumuha ng audio mula sa iyong IoT device](#capture-audio-from-your-iot-device)
* [Pagsasalita tungo sa teksto](#speech-to-text)
* [Gawing teksto ang pagsasalita](#convert-speech-to-text)

## Mga mikropono

Mga analog sensor ang mga mikropono na nagko-convert ng mga sound wave tungo sa mga electrical signal. Dahil sa mga pagyanig sa hangin, bahagyang gumagalaw ang mga bahagi ng mikropono, at nagdudulot ito ng maliliit na pagbabago sa mga electrical signal. Pagkatapos, pinalalakas ang mga pagbabagong ito upang makabuo ng electrical output.

### Mga uri ng mikropono

Iba't iba ang mga uri ng mikropono:

* Dynamic — May magnet ang mga dynamic na mikropono na nakakabit sa gumagalaw na diaphragm. Gumagalaw ito sa loob ng coil ng kawad at lumilikha ng kuryenteng dumadaloy. Kabaligtaran ito ng karamihan sa mga loudspeaker, na gumagamit ng dumadaloy na kuryente para igalaw ang magnet sa loob ng coil ng kawad; ginagalaw nito ang diaphragm upang lumikha ng tunog. Ibig sabihin, maaaring gamitin ang mga speaker bilang dynamic na mikropono, at ang mga dynamic na mikropono naman bilang speaker. Sa mga device gaya ng intercom, kung saan nakikinig o nagsasalita ang user ngunit hindi sabay na ginagawa ang dalawa, maaaring gumanap ang iisang device bilang speaker at mikropono.

    Hindi nangangailangan ng kuryente ang mga dynamic na mikropono para gumana; ang electrical signal ay nalilikha mismo ng mikropono.

    ![Kumakanta si Patti Smith gamit ang Shure SM58 (uri ng dynamic cardioid) mikropono](../../../../../translated_images/tl/dynamic-mic.8babac890a2d80df.webp)

* Ribbon — Katulad ng mga dynamic na mikropono ang mga ribbon na mikropono, ngunit metal ribbon ang gamit ng mga ito sa halip na diaphragm. Gumagalaw ang ribbon na ito sa magnetic field at lumilikha ng kuryenteng dumadaloy. Gaya ng mga dynamic na mikropono, hindi nangangailangan ng kuryente ang mga ribbon na mikropono para gumana.

    ![Si Edmund Lowe, Amerikanong aktor, na nakatayo sa harap ng mikropono sa radyo (may label na (NBC) Blue Network), may hawak na iskrip, 1942](../../../../../translated_images/tl/ribbon-mic.eacc8e092c7441ca.webp)

* Condenser — May manipis na metal diaphragm at nakapirming metal backplate ang mga condenser na mikropono. Nilalagyan ng kuryente ang dalawang ito, at habang nanginginig ang diaphragm, nagbabago ang static charge sa pagitan ng mga plate at lumilikha ng signal. Nangangailangan ng kuryente ang mga condenser na mikropono para gumana—tinatawag itong *Phantom power*.

    ![C451B condenser microphone na may maliit na diaphragm, gawa ng AKG Acoustics](../../../../../translated_images/tl/condenser-mic.6f6ed5b76ca19e0e.webp)

* MEMS — Mga mikroponong nasa isang chip ang mga Microelectromechanical systems microphone, o MEMS. May diaphragm na sensitibo sa presyon ang mga ito na naka-ukit sa silicon chip, at gumagana ang mga ito gaya ng condenser microphone. Napakaliit ng mga mikroponong ito at maaari silang isama sa circuitry.

    ![Isang MEMS microphone sa circuit board](../../../../../translated_images/tl/mems-microphone.80574019e1f5e4d9.webp)

    Sa larawan sa itaas, ang chip na may label na **LEFT** ay isang MEMS microphone, na may napakaliit na diaphragm na wala pang isang milimetro ang lapad.

✅ Magsaliksik: Anong mga mikropono ang nasa paligid mo—sa computer, telepono, headset, o iba pang device mo? Anong uri ng mga mikropono ang mga ito?

### Digital na audio

Analog signal ang audio na naglalaman ng napakadetalyadong impormasyon. Para ma-convert ang signal na ito sa digital, kailangang magsagawa ng sampling sa audio nang maraming libong beses bawat segundo.

> 🎓 Ang sampling ay pag-convert sa audio signal tungo sa digital value na kumakatawan sa signal sa isang partikular na sandali.

![Isang line chart na nagpapakita ng signal, na may magkakahiwalay na puntong may takdang pagitan](../../../../../translated_images/tl/sampling.6f4fadb3f2d9dfe7.webp)

Gumagamit ang digital audio ng Pulse Code Modulation, o PCM, para sa sampling. Sa PCM, binabasa ang boltahe ng signal at pinipili ang pinakamalapit na discrete value sa boltahe gamit ang tinukoy na laki.

> 💁 Maaari mong isipin ang PCM bilang bersiyon ng sensor ng pulse width modulation, o PWM (Tinalakay ang PWM sa [aralin 3 ng proyektong panimula](../../../1-getting-started/lessons/3-sensors-and-actuators/README.md#pulse-width-modulation)). Kino-convert ng PCM ang analog signal tungo sa digital, samantalang kino-convert ng PWM ang digital tungo sa analog.

Halimbawa, nag-aalok ang karamihan sa mga serbisyo ng streaming music ng 16-bit o 24-bit na audio. Ibig sabihin, kino-convert nila ang boltahe tungo sa value na kasya sa 16-bit integer o 24-bit integer. Ang 16-bit na audio ay may value na nasa pagitan ng -32,768 at 32,767; ang 24-bit naman ay nasa pagitan ng −8,388,608 at 8,388,607. Habang dumarami ang bit, mas nagiging malapit ang sample sa aktuwal na naririnig ng mga tainga natin.

> 💁 Maaaring narinig mo na ang 8-bit na audio, na kadalasang tinatawag na LoFi. Audio ito na gumagamit lamang ng 8-bit sa sampling, kaya nasa pagitan ng -128 at 127 ang mga value. Nalimitahan sa 8 bit ang unang audio sa computer dahil sa limitasyon ng hardware, kaya madalas itong makita sa mga larong retro.

Kinukuha ang mga sample na ito nang maraming libong beses bawat segundo, gamit ang mga tiyak na sample rate na sinusukat sa KHz (libu-libong reading bawat segundo). Gumagamit ng 48KHz ang mga serbisyo ng streaming music para sa karamihan ng audio, ngunit may ilang 'lossless' na audio na gumagamit ng hanggang 96KHz o maging 192KHz. Habang tumataas ang sample rate, mas nagiging malapit ang audio sa orihinal—hanggang sa isang takdang antas. Pinagtatalunan kung kaya bang mapansin ng mga tao ang pagkakaiba sa lampas 48KHz.

✅ Magsaliksik: Kung gumagamit ka ng serbisyo ng streaming music, anong sample rate at laki ang ginagamit nito? Kung gumagamit ka ng mga CD, ano ang sample rate at laki ng audio ng CD?

Iba't iba ang format ng audio data. Malamang na narinig mo na ang mga mp3 file—audio data na kino-compress para lumiit nang hindi nababawasan ang kalidad. Madalas na iniimbak ang hindi naka-compress na audio bilang WAV file—isang file na may 44 byte na impormasyon sa header, kasunod ang raw audio data. Naglalaman ang header ng impormasyon gaya ng sample rate (halimbawa, 16000 para sa 16KHz) at laki ng sample (16 para sa 16-bit), at bilang ng mga channel. Pagkatapos ng header, taglay ng WAV file ang raw audio data.

> 🎓 Tumutukoy ang mga channel sa bilang ng magkakaibang audio stream na bumubuo sa audio. Halimbawa, may 2 channel ang stereo audio na may kaliwa at kanan. Para sa 7.1 surround sound ng home theater system, 8 ang bilang nito.

### Laki ng audio data

Medyo malaki ang audio data. Halimbawa, ang pagkuha ng hindi naka-compress na 16-bit na audio sa 16KHz (sapat na rate para magamit sa speech-to-text model)ay nangangailangan ng 32KB na data para sa bawat segundo ng audio:

* Ang 16-bit ay nangangahulugang 2 byte bawat sample (Ang 1 byte ay 8 bit).
* Ang 16KHz ay 16,000 sample bawat segundo.
* 16,000 x 2 byte = 32,000 byte bawat segundo.

Maaaring maliit lang ang tingin mo sa dami ng data na ito, ngunit kung gumagamit ka ng microcontroller na limitado ang memory, maaari itong maging napakarami. Halimbawa, may 192KB na memory ang Wio Terminal, at kailangang maglaman ito ng program code at mga variable. Kahit napakaliit ng program code mo, hindi ka makakakuha ng mahigit 5 segundo ng audio.

Maaaring gumamit ang mga microcontroller ng karagdagang storage, gaya ng mga SD card o flash memory. Kapag gumagawa ka ng IoT device na kumukuha ng audio, tiyaking hindi lang mayroon kang karagdagang storage kundi direktang isinusulat din ng code mo sa storage na iyon ang audio mula sa mikropono. Kapag ipinapadala naman ito sa cloud, i-stream ang data mula sa storage papunta sa web request. Sa ganitong paraan, maiiwasan mong maubusan ng memory dahil sa pagsubok na panatilihin sa memory ang buong bloke ng audio data nang sabay-sabay.

## Kumuha ng audio mula sa iyong IoT device

Maaaring ikonekta ang iyong IoT device sa mikropono para kumuha ng audio na handa nang i-convert sa teksto. Maaari rin itong ikonekta sa mga speaker para maglabas ng audio. Gagamitin ito sa mga susunod na aralin para magbigay ng audio feedback, ngunit mainam nang i-set up ang mga speaker ngayon para masubukan ang mikropono.

### Gawain — i-configure ang iyong mikropono at mga speaker

Sundin ang nauugnay na gabay para i-configure ang mikropono at mga speaker ng iyong IoT device:

* [Arduino — Wio Terminal](wio-terminal-microphone.md)
* [Single-board computer — Raspberry Pi](pi-microphone.md)
* [Single-board computer — Virtual device](virtual-device-microphone.md)

### Gawain — kumuha ng audio

Sundin ang nauugnay na gabay para kumuha ng audio sa iyong IoT device:

* [Arduino — Wio Terminal](wio-terminal-audio.md)
* [Single-board computer — Raspberry Pi](pi-audio.md)
* [Single-board computer — Virtual device](virtual-device-audio.md)

## Pagsasalita tungo sa teksto

Ang pagsasalita tungo sa teksto, o pagkilala sa pagsasalita, ay gumagamit ng AI para i-convert sa teksto ang mga salitang nasa audio signal.

### Mga modelo sa pagkilala ng pagsasalita

Para i-convert ang pagsasalita tungo sa teksto, pinagsasama-sama ang mga sample mula sa audio signal at ipinapasok sa isang machine learning model na nakabatay sa Recurrent Neural network (RNN). Isa itong uri ng machine learning model na maaaring gumamit ng dating data para magpasya tungkol sa papasok na data. Halimbawa, maaaring matukoy ng RNN ang isang bloke ng mga audio sample bilang tunog na 'Hel', at kapag nakatanggap ito ng isa pang bloke na sa palagay nito ay tunog na 'lo', maaari itong pagsamahin sa naunang tunog, mapagtantong wastong salita ang 'Hello', at piliin iyon bilang resulta.

Palaging tumatanggap ng data na magkakapareho ang laki ang mga ML model. Binabago ng image classifier na ginawa mo sa naunang aralin ang laki ng mga larawan para maging pare-pareho at pinoproseso ang mga ito. Ganoon din sa mga speech model: kailangang magproseso ang mga ito ng mga audio chunk na magkakapareho ang laki. Kailangang pagsamahin ng mga speech model ang mga resulta ng maraming prediction para makuha ang sagot, at nang matukoy nila ang pagkakaiba ng 'Hi' at 'Highway', o 'flock' at 'floccinaucinihilipilification'.

Sapat na rin ang husay ng mga speech model para maunawaan ang konteksto at maitama ang mga salitang natutukoy nila habang nagpoproseso ng mas maraming tunog. Halimbawa, kung sasabihin mo ang "I went to the shops to get two bananas and an apple too", gagamit ka ng tatlong salitang magkakapareho ang tunog ngunit magkaiba ang baybay—to, two at too. Nauunawaan ng mga speech model ang konteksto at nagagamit ang wastong baybay ng salita.

> 💁 May ilang speech service na maaaring i-customize para mas mahusay na gumana sa maingay na kapaligiran, gaya ng mga pabrika, o sa mga salitang partikular sa industriya, gaya ng mga pangalan ng kemikal. Sinasanay ang mga pag-customize na ito sa pamamagitan ng pagbibigay ng mga sample na audio at transkripsyon, at gumagamit ang mga ito ng transfer learning, gaya ng pagsasanay mo sa image classifier gamit lang ang ilang larawan sa naunang aralin.

### Pagkapribado

Napakahalaga ng pagkapribado kapag gumagamit ng speech-to-text sa consumer IoT device. Patuloy na nakikinig sa audio ang mga device na ito, kaya bilang consumer ay ayaw mong maipadala sa cloud ang lahat ng sinasabi mo at ma-convert ito sa teksto. Bukod sa malaki ang gagamiting Internet bandwidth, may malalaking implikasyon din ito sa pagkapribado, lalo na kapag random na pumipili ng audio ang ilang gumagawa ng smart device para [mapatotohanan ng mga tao kung tumutugma ito sa tekstong nabuo, upang makatulong sa pagpapahusay ng kanilang modelo](https://www.theverge.com/2019/4/10/18305378/amazon-alexa-ai-voice-assistant-annotation-listen-private-recordings).

Dapat magpadala lang sa cloud ng audio ang smart device mo para iproseso kapag ginagamit mo ito, hindi kapag nakakarinig ito ng audio sa bahay mo—audio na maaaring naglalaman ng mga pribadong pagpupulong o malalapit na ugnayan. Kadalasang gumagamit ang mga smart device ng *wake word*, isang mahalagang parirala gaya ng "Alexa", "Hey Siri", o "OK Google" na 'gumigising' sa device at nag-uutos dito na makinig sa sinasabi mo hanggang matukoy nitong huminto ka sa pagsasalita, na nagpapahiwatig na tapos ka nang makipag-usap sa device.

> Tinatawag din ang pagtukoy sa wake word na *pagtukoy sa keyword* o *pagkilala sa keyword*.

Tinutukoy ang mga wake word na ito sa device, hindi sa cloud. May maliliit na AI model ang mga smart device na ito na tumatakbo sa device at nakikinig para sa wake word. Kapag natukoy ito, magsisimula silang mag-stream ng audio papunta sa cloud para kilalanin. Espesyal na ginawa ang mga modelong ito, at wake word lang ang pinakikinggan ng mga ito.

> 💁 Nagdaragdag ng higit pang proteksyon sa privacy ng kanilang mga device ang ilang tech company at ginagawa na rin sa device ang ilan sa proseso ng pag-convert ng speech sa text. Inanunsyo ng Apple na bilang bahagi ng mga update nito sa iOS at macOS noong 2021, susuportahan nito ang pag-convert ng speech sa text sa device at mapoproseso nito ang maraming kahilingan nang hindi kinakailangang gumamit ng cloud. Posible ito dahil sa malalakas na processor sa mga device nito na kayang magpatakbo ng mga ML model.

✅ Ano sa palagay mo ang mga implikasyon sa privacy at etika ng pag-iimbak ng audio na ipinapadala sa cloud? Dapat bang iimbak ang audio na ito, at kung oo, paano? Sa palagay mo ba ay katanggap-tanggap na kapalit ng pagkawala ng privacy ang paggamit ng mga recording para sa pagpapatupad ng batas?

Karaniwang gumagamit ang pagtukoy sa wake word ng teknik na tinatawag na TinyML, kung saan kino-convert ang mga ML model para mapatakbo ang mga ito sa mga microcontroller. Maliit ang mga modelong ito at napakakaunti ng konsumo ng mga ito sa kuryente habang tumatakbo.

Para maiwasan ang pagiging kumplikado ng pagsasanay at paggamit ng wake word model, gagamit ng button ang smart timer na gagawin mo sa araling ito para i-on ang speech recognition.

> 💁 Kung gusto mong subukang gumawa ng wake word detection model na tatakbo sa Wio Terminal o Raspberry Pi, tingnan ang tutorial na ito tungkol sa [pagtugon sa iyong boses ng Edge Impulse](https://docs.edgeimpulse.com/docs/responding-to-your-voice). Kung gusto mong gamitin ang computer mo para gawin ito, maaari mong subukan ang [quickstart na pagsisimula sa Custom Keyword sa dokumentasyon ng Microsoft](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn).

## I-convert ang speech sa text

![Logo ng mga serbisyo ng speech](../../../../../translated_images/tl/azure-speech-logo.a1f08c4befb0159f.webp)

Tulad ng pag-uuri ng larawan sa naunang proyekto, may mga paunang binuong AI service na kayang tumanggap ng speech bilang audio file at i-convert ito sa text. Isa sa mga serbisyong ito ang Speech Service, na bahagi ng Cognitive Services—mga paunang binuong AI service na magagamit mo sa iyong mga app.

### Gawain - mag-configure ng speech AI resource

1. Gumawa ng Resource Group para sa proyektong ito at pangalanan itong `smart-timer`

1. Gamitin ang sumusunod na command para gumawa ng libreng speech resource:

    ```sh
    az cognitiveservices account create --name smart-timer \
                                        --resource-group smart-timer \
                                        --kind SpeechServices \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Palitan ang `<location>` ng lokasyong ginamit mo noong ginawa mo ang Resource Group.

1. Kakailanganin mo ng API key para ma-access ang speech resource mula sa iyong code. Patakbuhin ang sumusunod na command para makuha ang key:

    ```sh
    az cognitiveservices account keys list --name smart-timer \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Kopyahin ang isa sa mga key.

### Gawain - i-convert ang speech sa text

Sundin ang naaangkop na gabay para i-convert ang speech sa text sa iyong IoT device:

* [Arduino - Wio Terminal](wio-terminal-speech-to-text.md)
* [Single-board computer - Raspberry Pi](pi-speech-to-text.md)
* [Single-board computer - Virtual device](virtual-device-speech-to-text.md)

---

## 🚀 Hamon

Matagal nang ginagamit ang speech recognition at patuloy itong umuunlad. Magsaliksik tungkol sa mga kasalukuyang kakayahan nito at ihambing kung paano nagbago ang mga ito sa paglipas ng panahon, kabilang na kung gaano katumpak ang mga machine transcription kumpara sa mga ginawa ng tao.

Ano sa palagay mo ang magiging kinabukasan ng speech recognition?

## Pagsusulit pagkatapos ng lektyur

[Pagsusulit pagkatapos ng lektyur](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/42)

## Pagbabalik-aral at sariling pag-aaral

* Basahin ang tungkol sa iba't ibang uri ng mikropono at kung paano gumagana ang mga ito sa artikulong [ano ang pagkakaiba ng dynamic at condenser microphone sa Musician's HQ](https://musicianshq.com/whats-the-difference-between-dynamic-and-condenser-microphones/).
* Magbasa pa tungkol sa speech service ng Cognitive Services sa [dokumentasyon ng speech service sa Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/?WT.mc_id=academic-17441-jabenn)
* Basahin ang tungkol sa keyword spotting sa [dokumentasyon ng pagkilala sa keyword sa Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/keyword-recognition-overview?WT.mc_id=academic-17441-jabenn)

## Takdang-aralin

[](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->