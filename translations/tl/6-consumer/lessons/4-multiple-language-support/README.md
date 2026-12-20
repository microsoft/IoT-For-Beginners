# Suportahan ang maraming wika

![Pangkalahatang sketchnote ng araling ito](../../../../../translated_images/tl/lesson-24.4246968ed058510a.webp)

> Sketchnote ni [Nitya Narasimhan](https://github.com/nitya). I-click ang larawan para makita ito nang mas malaki.

Nagbibigay ang video na ito ng pangkalahatang ideya tungkol sa mga serbisyo ng Azure Speech, kabilang ang speech-to-text at text-to-speech mula sa mga naunang aralin, pati na rin ang pagsasalin ng speech, na tatalakayin sa araling ito:

[![Pagkilala sa speech gamit ang ilang linya ng Python mula sa Microsoft Build 2020](https://img.youtube.com/vi/h6xbpMPSGEA/0.jpg)](https://www.youtube.com/watch?v=h6xbpMPSGEA)

> 🎥 I-click ang larawan sa itaas para panoorin ang video

## Pagsusulit bago ang aralin

[Pagsusulit bago ang aralin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/47)

## Panimula

Sa nakaraang 3 aralin, natutuhan mo ang tungkol sa pag-convert ng speech tungo sa text, pag-unawa sa wika, at pag-convert ng text tungo sa speech, na pawang pinapagana ng AI. Isa pang larangan ng komunikasyon ng tao na matutulungan ng AI ay ang pagsasalin ng wika—pag-convert mula sa isang wika tungo sa iba, gaya ng mula Ingles tungo sa Pranses.

Sa araling ito, matututuhan mo kung paano gamitin ang AI sa pagsasalin ng text, upang makipag-ugnayan ang iyong smart timer sa mga user sa maraming wika.

Tatalakayin natin sa araling ito ang:

* [Pagsasalin ng text](#translate-text)
* [Mga serbisyo ng pagsasalin](#translation-services)
* [Gumawa ng Translator resource](#create-a-translator-resource)
* [Suportahan ang maraming wika sa mga application gamit ang mga pagsasalin](#support-multiple-languages-in-applications-with-translations)
* [Magsalin ng text gamit ang serbisyo ng AI](#translate-text-using-an-ai-service)

> 🗑 Ito ang huling aralin sa proyektong ito, kaya pagkatapos mong tapusin ang araling ito at ang takdang-aralin, huwag kalimutang linisin ang iyong mga cloud service. Kakailanganin mo ang mga serbisyo para matapos ang takdang-aralin, kaya siguraduhing tapusin muna iyon.
>
> Sumangguni sa [gabay sa paglilinis ng iyong proyekto](../../../clean-up.md) kung kailangan mo ng mga tagubilin kung paano ito gawin.

## Pagsasalin ng text

Mahigit 70 taon nang pinag-aaralan sa computer science ang pagsasalin ng text, at ngayon lamang, dahil sa mga pagsulong sa AI at lakas ng pag-compute, malapit na itong malutas sa antas na halos kasinghusay na ng mga taong tagasalin.

> 💁 Mas matagal pa ang pinagmulan nito, na maaaring masubaybayan hanggang kay [Al-Kindi](https://wikipedia.org/wiki/Al-Kindi), isang Arabeng kriptograpo noong ika-9 na siglo na bumuo ng mga pamamaraan para sa pagsasalin ng wika

### Pagsasalin ng makina

Nagsimula ang pagsasalin ng text bilang teknolohiyang kilala bilang pagsasalin ng makina (MT), na kayang magsalin sa pagitan ng iba't ibang pares ng wika. Gumagana ang MT sa pamamagitan ng pagpapalit ng mga salita sa isang wika ng mga salita sa isa pa, at pagdaragdag ng mga pamamaraan para piliin ang tamang paraan ng pagsasalin ng mga parirala o bahagi ng pangungusap kapag hindi angkop ang simpleng pagsasalin nang salita-sa-salita.

> 🎓 Kapag sinusuportahan ng mga tagasalin ang pagsasalin sa pagitan ng isang wika at iba pa, tinatawag ang mga ito na *mga pares ng wika*. Iba't ibang pares ng wika ang sinusuportahan ng iba't ibang tool, at maaaring hindi kumpleto ang mga ito. Halimbawa, maaaring suportahan ng isang tagasalin ang Ingles-patungong-Espanyol bilang pares ng wika at Espanyol-patungong-Italyano bilang pares ng wika, ngunit hindi ang Ingles-patungong-Italyano.

Halimbawa, maaaring isalin ang "Hello world" mula Ingles tungo sa Pranses sa pamamagitan ng pagpapalit: "Bonjour" para sa "Hello" at "le monde" para sa "world", na magbibigay ng tamang saling "Bonjour le monde".

Hindi gumagana ang pagpapalit kapag magkaiba ang paraan ng pagpapahayag ng iisang bagay sa iba't ibang wika. Halimbawa, ang pangungusap na Ingles na "My name is Jim" ay isinasalin sa Pranses bilang "Je m'appelle Jim"—na literal na nangangahulugang "Tinatawag ko ang sarili ko na Jim". Ang "Je" ay Pranses para sa "I", ang "moi" ay nangangahulugang ako, ngunit idinurugtong ito sa pandiwa dahil nagsisimula ito sa patinig, kaya nagiging "m'"; ang "appelle" ay nangangahulugang tumawag, at hindi isinasalin ang "Jim" dahil pangalan ito, hindi salitang maaaring isalin. Problema rin ang pagkakasunod-sunod ng mga salita: kung papalitan lamang ang mga salita sa "Je m'appelle Jim", magiging "I myself call Jim" ito, na iba ang pagkakasunod-sunod sa Ingles.

> 💁 May ilang salitang hindi kailanman isinasalin—Jim pa rin ang pangalan ko anuman ang wikang gamitin sa pagpapakilala sa akin. Kapag nagsasalin sa mga wikang gumagamit ng ibang alpabeto o ibang mga titik para sa magkakaibang tunog, maaaring *isulat ayon sa tunog*, ang mga salita, ibig sabihin, pumili ng mga titik o karakter na nagbibigay ng angkop na tunog upang tumulad sa ibinigay na salita.

Problema rin sa pagsasalin ang mga idyoma. Mga parirala ang mga ito na may nauunawaang kahulugang naiiba sa tuwirang kahulugan ng mga salita. Halimbawa, sa Ingles, hindi literal na nangangahulugan ang idyomang "I've got ants in my pants" na may mga langgam sa damit mo, kundi hindi ka mapakali. Kung isasalin mo ito sa Aleman, malilito ang nakikinig dahil ang katumbas nito sa Aleman ay "May mga bubuyog akong nasa puwitan".

> 💁 Nagdaragdag ng iba pang komplikasyon ang iba't ibang rehiyon. Sa idyomang "ants in your pants", ang "pants" ay tumutukoy sa panlabas na kasuotan sa American English, samantalang damit-panloob ang ibig sabihin nito sa British English.

✅ Kung nakapagsasalita ka ng maraming wika, mag-isip ng ilang pariralang hindi direktang maisasalin

Umaasa ang mga sistema ng pagsasalin ng makina sa malalaking database ng mga tuntuning naglalarawan kung paano isasalin ang ilang parirala at idyoma, kasama ang mga pamamaraang estadistikal para piliin ang mga angkop na salin mula sa mga posibleng pagpipilian. Gumagamit ang mga pamamaraang estadistikal na ito ng malalaking database ng mga akdang isinalin ng mga tao sa maraming wika upang piliin ang pinakamalamang na salin. Tinatawag ang pamamaraang ito na *pagsasalin ng makina batay sa estadistika*. Gumagamit ang ilan sa mga ito ng mga pansamantalang representasyon ng wika, kaya maisasalin ang isang wika tungo sa pansamantalang wika at mula rito tungo sa isa pang wika. Sa ganitong paraan, kapag nagdagdag ng mga wika, pagsasalin lamang papunta at mula sa pansamantalang wika ang kailangan, sa halip na pagsasalin sa pagitan ng lahat ng iba pang wika.

### Pagsasaling neural

Gumagamit ang pagsasaling neural ng kapangyarihan ng AI para magsalin, karaniwang mga buong pangungusap gamit ang iisang modelo. Sinasanay ang mga modelong ito gamit ang malalaking set ng datos na isinalin ng mga tao, gaya ng mga web page, aklat, at dokumentasyon ng United Nations.

Karaniwang mas maliliit ang mga modelo ng pagsasaling neural kaysa sa mga modelo ng pagsasalin ng makina dahil hindi nangangailangan ang mga ito ng malalaking database ng mga parirala at idyoma. Madalas na pinaghahalo ng mga makabagong serbisyo ng AI na nagbibigay ng mga pagsasalin ang iba't ibang pamamaraan, gaya ng pagsasalin ng makina batay sa estadistika at pagsasaling neural

Walang eksaktong katumbas na salin para sa anumang pares ng wika. Bahagyang magkakaiba ang mga resultang ibibigay ng iba't ibang modelo ng pagsasalin depende sa datos na ginamit sa pagsasanay sa modelo. Hindi laging magkapareho ang mga salin sa magkabilang direksyon—kung magsasalin ka ng pangungusap mula sa isang wika tungo sa isa pa, at pagkatapos ay ibabalik ito sa unang wika, maaaring bahagyang magkaiba ang makuhang pangungusap.

✅ Subukan ang iba't ibang online na tagasalin gaya ng [Bing Translate](https://www.bing.com/translator), [Google Translate](https://translate.google.com), o ang Apple translate app. Ihambing ang mga isinaling bersyon ng ilang pangungusap. Subukan ding magsalin sa isang serbisyo at ibalik ang salin gamit ang iba.

## Mga serbisyo ng pagsasalin

May ilang serbisyo ng AI na magagamit sa iyong mga application para magsalin ng speech at text.

### Serbisyo ng Cognitive Services Speech

![Logo ng Speech service](../../../../../translated_images/tl/azure-speech-logo.a1f08c4befb0159f.webp)

May mga kakayahan sa pagsasalin ng speech ang Speech service na ginagamit mo nitong mga nakaraang aralin. Kapag kumikilala ka ng speech, maaari mong hingin hindi lamang ang text ng speech sa parehong wika, kundi pati na rin sa iba pang mga wika.

> 💁 Sa speech SDK lamang ito magagamit; walang nakapaloob na pagsasalin sa REST API.

### Serbisyo ng Cognitive Services Translator

![Logo ng Translator service](../../../../../translated_images/tl/azure-translator-logo.c6ed3a4a433edfd2.webp)

Isa itong dedikadong serbisyo ng pagsasalin na kayang magsalin ng text mula sa isang wika tungo sa isa o higit pang target na wika. Bukod sa pagsasalin, sinusuportahan nito ang maraming karagdagang feature, kabilang ang pagtatakip ng mga salitang malaswa. Hinahayaan ka rin nitong magtakda ng partikular na salin para sa isang salita o pangungusap, para sa mga terminong ayaw mong isalin, o para sa mga kilala nang may partikular na salin.

Halimbawa, kapag isinasalin sa ibang wika gaya ng Pranses ang pangungusap na "I have a Raspberry Pi" na tumutukoy sa single-board computer, gugustuhin mong panatilihin ang pangalang "Raspberry Pi" at huwag itong isalin, kaya magiging "J’ai un Raspberry Pi" ang salin sa halip na "J’ai une pi aux framboises".

## Gumawa ng Translator resource

Para sa araling ito, kakailanganin mo ng Translator resource. Gagamitin mo ang REST API para magsalin ng text.

### Gawain - gumawa ng Translator resource

1. Sa iyong terminal o command prompt, patakbuhin ang sumusunod na command para gumawa ng Translator resource sa iyong `smart-timer` resource group.

    ```sh
    az cognitiveservices account create --name smart-timer-translator \
                                        --resource-group smart-timer \
                                        --kind TextTranslation \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Palitan ang `<location>` ng lokasyong ginamit mo noong ginawa mo ang Resource Group.

1. Kunin ang key para sa Translator service:

    ```sh
    az cognitiveservices account keys list --name smart-timer-translator \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Kopyahin ang isa sa mga key.

## Suportahan ang maraming wika sa mga application gamit ang mga pagsasalin

Sa isang mainam na mundo, dapat makaunawa ang iyong buong application ng pinakamaraming wikang posible—mula sa pakikinig sa speech, pag-unawa sa wika, hanggang sa pagtugon gamit ang speech. Malaking trabaho ito, kaya mapabibilis ng mga serbisyo ng pagsasalin ang paghahatid ng iyong application.

![Arkitektura ng smart timer na nagsasalin mula Japanese tungo sa English, nagpoproseso sa English at nagsasalin pabalik sa Japanese](../../../../../translated_images/tl/translated-smart-timer.08ac20057fdc5c37.webp)

Isipin na gumagawa ka ng smart timer na gumagamit ng English sa bawat yugto nito: nakauunawa ito ng sinasalitang English at kino-convert iyon sa text, pinoproseso nito ang pag-unawa sa wika sa English, bumubuo ng mga sagot sa English, at tumutugon gamit ang English na speech. Kung gusto mong magdagdag ng suporta para sa Japanese, maaari kang magsimula sa pagsasalin ng sinasalitang Japanese tungo sa English na text, panatilihing pareho ang ubod ng application, at pagkatapos ay isalin ang text ng sagot sa Japanese bago ito bigkasin. Mabilis kang makapagdaragdag ng suporta para sa Japanese sa ganitong paraan, at maaari kang magdagdag ng ganap na end-to-end na suporta sa Japanese sa hinaharap.

> 💁 Ang kahinaan ng pag-asa sa pagsasalin ng makina ay magkakaiba ang paraan ng pagpapahayag ng iisang bagay sa iba't ibang wika at kultura, kaya maaaring hindi tumugma ang salin sa inaasahan mong pananalita.

Nagbubukas din ng mga posibilidad ang pagsasalin ng makina para sa mga app at device na nakapagsasalin ng nilalamang ginawa ng user habang ginagawa ito. Madalas itampok sa science fiction ang mga 'universal translator'—mga device na kayang magsalin mula sa mga wikang alien tungo sa (karaniwang) American English. Hindi na gaanong kathang-isip sa science fiction ang mga device na ito at mas maituturing nang katotohanang siyentipiko, kung hindi isasama ang bahagi tungkol sa mga alien. Mayroon nang mga app at device na nagbibigay ng real-time na pagsasalin ng speech at nakasulat na text sa pamamagitan ng pinagsamang mga serbisyo ng speech at pagsasalin.

Isang halimbawa ang [Microsoft Translator](https://www.microsoft.com/translator/apps/?WT.mc_id=academic-17441-jabenn) na mobile phone app, na ipinakita sa video na ito:

[![Aktuwal na paggamit ng live feature ng Microsoft Translator](https://img.youtube.com/vi/16yAGeP2FuM/0.jpg)](https://www.youtube.com/watch?v=16yAGeP2FuM)

> 🎥 I-click ang larawan sa itaas para panoorin ang video

Isipin kung mayroon kang ganitong device, lalo na kapag naglalakbay o nakikipag-ugnayan sa mga taong hindi mo alam ang wika. Makapagbibigay ng kailangang-kailangang pagpapahusay sa accessibility ang mga awtomatikong device sa pagsasalin sa mga paliparan o ospital.

✅ Magsaliksik: Mayroon bang mga IoT device para sa pagsasalin na mabibili sa merkado? Kumusta naman ang mga kakayahan sa pagsasalin na nakapaloob sa mga smart device?

> 👽 Bagama't wala pang tunay na mga universal translator na nagbibigay-daan para makipag-usap tayo sa mga alien, sinusuportahan ng [Microsoft Translator ang Klingon](https://www.microsoft.com/translator/blog/2013/05/14/announcing-klingon-for-bing-translator/?WT.mc_id=academic-17441-jabenn). Qapla’!

## Magsalin ng text gamit ang serbisyo ng AI

Maaari kang gumamit ng serbisyo ng AI para idagdag ang kakayahang magsalin sa iyong smart timer.

### Gawain - magsalin ng text gamit ang serbisyo ng AI

Sundin ang nauugnay na gabay para magsalin ng text sa iyong IoT device:

* [Arduino - Wio Terminal](wio-terminal-translate-speech.md)
* [Single-board computer - Raspberry Pi](pi-translate-speech.md)
* [Single-board computer - Virtual device](virtual-device-translate-speech.md)

---

## 🚀 Hamon

Paano makatutulong ang pagsasalin ng makina sa iba pang IoT application bukod sa mga smart device? Mag-isip ng iba't ibang paraan kung paano makatutulong ang pagsasalin, hindi lamang sa sinasalitang salita kundi pati sa text.

## Pagsusulit pagkatapos ng aralin

[Pagsusulit pagkatapos ng aralin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/48)

## Pagbabalik-aral at sariling pag-aaral

* Magbasa pa tungkol sa pagsasalin ng makina sa [pahina ng Wikipedia tungkol sa pagsasalin ng makina](https://wikipedia.org/wiki/Machine_translation)
* Magbasa pa tungkol sa pagsasaling neural ng makina sa [pahina ng Wikipedia tungkol sa pagsasaling neural ng makina](https://wikipedia.org/wiki/Neural_machine_translation)
* Tingnan ang listahan ng mga sinusuportahang wika para sa mga serbisyo ng Microsoft Speech sa dokumentasyon ng [suporta sa wika at boses para sa Speech service sa Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn)

## Takdang-aralin

[Bumuo ng universal translator](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->