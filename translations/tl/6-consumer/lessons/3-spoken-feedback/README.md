# Magtakda ng timer at magbigay ng pasalitang feedback

![Isang sketchnote na buod ng araling ito](../../../../../translated_images/tl/lesson-23.f38483e1d4df4828.webp)

> Sketchnote ni [Nitya Narasimhan](https://github.com/nitya). I-click ang larawan para sa mas malaking bersyon.

## Pagsusulit bago ang leksiyon

[Pagsusulit bago ang leksiyon](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/45)

## Panimula

Hindi mga aparatong iisang direksiyon lang ang komunikasyon ng mga smart assistant. Kakausapin mo sila, at sasagot sila:

"Alexa, magtakda ng 3 minutong timer"

"Sige, nakatakda na ang timer mo nang 3 minuto"

Sa nakaraang 2 aralin, natutuhan mong kumuha ng pagsasalita at gawing teksto ito, at pagkatapos ay kunin mula sa tekstong iyon ang kahilingang magtakda ng timer. Sa araling ito, matututuhan mong itakda ang timer sa IoT device, sumagot sa user gamit ang mga salitang binibigkas upang kumpirmahin ang timer, at abisuhan siya kapag tapos na ang oras.

Sa araling ito, tatalakayin natin ang:

* [Teksto tungo sa pagsasalita](#text-to-speech)
* [Itakda ang timer](#set-the-timer)
* [I-convert ang teksto tungo sa pagsasalita](#convert-text-to-speech)

## Teksto tungo sa pagsasalita

Gaya ng ipinahihiwatig ng pangalan, ang teksto tungo sa pagsasalita ay proseso ng pag-convert ng teksto sa audio na naglalaman ng tekstong binibigkas. Ang pangunahing prinsipyo nito ay hatiin ang mga salita sa teksto sa mga bumubuong tunog ng mga ito (na kilala bilang mga ponema), at pagsama-samahin ang audio ng mga tunog na iyon, gamit man ang mga naunang nairekord na audio o audio na ginawa ng mga AI model.

![Ang tatlong yugto ng mga karaniwang sistema ng teksto tungo sa pagsasalita](../../../../../translated_images/tl/tts-overview.193843cf3f5ee09f.webp)

Karaniwang may 3 yugto ang mga sistema ng teksto tungo sa pagsasalita:

* Pagsusuri ng teksto
* Pagsusuring pangwika
* Pagbuo ng waveform

### Pagsusuri ng teksto

Kasama sa pagsusuri ng teksto ang pagkuha sa ibinigay na teksto at pag-convert nito sa mga salitang magagamit sa pagbuo ng pagsasalita. Halimbawa, kung iko-convert mo ang "Hello world", hindi na kailangan ng pagsusuri ng teksto; maaari nang i-convert sa pagsasalita ang dalawang salitang ito. Gayunman, kung mayroon kang "1234", maaaring kailanganin itong i-convert sa mga salitang "One thousand, two hundred thirty four" o "One, two, three, four", depende sa konteksto. Para sa "I have 1234 apples", magiging "One thousand, two hundred thirty four" ito, pero para sa "The child counted 1234", magiging "One, two, three, four" ito.

Nag-iiba ang mga salitang nabubuo hindi lang batay sa wika, kundi pati sa rehiyon kung saan ginagamit ang wikang iyon. Halimbawa, sa American English, ang 120 ay "One hundred twenty"; sa British English naman, "One hundred and twenty" ito, kung saan ginagamit ang "and" pagkatapos ng daan.

✅ Ilan pang halimbawang nangangailangan ng pagsusuri ng teksto ay ang "in" bilang daglat ng inch, at ang "st" bilang daglat ng saint at street. May naiisip ka pa bang mga salitang malabo ang kahulugan kung walang konteksto sa iyong wika?

Kapag natukoy na ang mga salita, ipinapadala ang mga ito para sa pagsusuring pangwika.

### Pagsusuring pangwika

Hinahati ng pagsusuring pangwika ang mga salita sa mga ponema. Hindi lamang sa mga titik na ginamit nakabatay ang mga ponema, kundi pati sa iba pang titik sa salita. Halimbawa, sa English, magkaiba ang tunog ng 'a' sa 'car' at 'care'. May 44 na magkakaibang ponema ang English para sa 26 na titik ng alpabeto; may ilang ponemang ginagamit ng magkakaibang titik, gaya ng magkaparehong ponema sa simula ng 'circle' at 'serpent'.

✅ Magsaliksik: Ano ang mga ponema sa iyong wika?

Kapag na-convert na ang mga salita sa mga ponema, kailangan ng karagdagang datos ang mga ponemang ito upang masuportahan ang intonasyon at maiangkop ang tono o tagal batay sa konteksto. Halimbawa, sa English, maaaring gamitin ang pagtaas ng tono para gawing tanong ang isang pangungusap; ipinahihiwatig ng pagtaas ng tono sa huling salita na tanong ito.

Halimbawa, ang pangungusap na "You have an apple" ay isang pahayag na nagsasabing mayroon kang mansanas. Kung tataas ang tono sa dulo, lalo na sa salitang apple, magiging tanong ito: "You have an apple?", na nagtatanong kung mayroon kang mansanas. Kailangang gamitin ng pagsusuring pangwika ang tandang pananong sa dulo bilang batayan sa pagpapataas ng tono.

Kapag nabuo na ang mga ponema, maipapadala na ang mga ito para sa pagbuo ng waveform upang malikha ang audio output.

### Pagbuo ng waveform

Gumamit ang mga unang elektronikong sistema ng teksto tungo sa pagsasalita ng magkakahiwalay na audio recording para sa bawat ponema, kaya naging monotonous at parang robot ang mga boses. Bubuo ng mga ponema ang pagsusuring pangwika; kukunin ang mga ito mula sa isang database ng mga tunog at pagsasama-samahin upang makalikha ng audio.

✅ Magsaliksik: Maghanap ng ilang audio recording mula sa mga unang sistema ng speech synthesis. Ihambing ang mga ito sa modernong speech synthesis, gaya ng ginagamit ng mga smart assistant.

Gumagamit ang mas makabagong pagbuo ng waveform ng mga ML model na binuo gamit ang deep learning (napakalalaking neural network na kumikilos nang kahawig ng mga neuron sa utak) upang makalikha ng mga boses na mas natural pakinggan at hindi maibubukod sa mga boses ng tao.

> 💁 Maaaring sanayin muli ang ilan sa mga ML model na ito gamit ang transfer learning upang maging katulad ng boses ng mga totoong tao. Dahil dito, hindi na magandang ideya ang paggamit ng boses bilang panseguridad na sistema—isang paraang lalong sinusubukan ng mga bangko—dahil maaaring gayahin ka ng sinumang may ilang minutong recording ng boses mo.

Sinasanay ang malalaking ML model na ito upang pagsamahin ang tatlong hakbang bilang mga speech synthesizer na end-to-end.

## Itakda ang timer

Para maitakda ang timer, kailangang tawagin ng IoT device mo ang REST endpoint na ginawa mo gamit ang serverless code, at pagkatapos ay gamitin ang resultang bilang ng segundo para magtakda ng timer.

### Gawain - tawagin ang serverless function upang makuha ang tagal ng timer

Sundin ang angkop na gabay para tawagin ang REST endpoint mula sa IoT device mo at magtakda ng timer sa kinakailangang tagal:

* [Arduino - Wio Terminal](wio-terminal-set-timer.md)
* [Single-board computer - Raspberry Pi/Virtual IoT device](single-board-computer-set-timer.md)

## I-convert ang teksto tungo sa pagsasalita

Maaaring gamitin ang parehong speech service na ginamit mo sa pag-convert ng pagsasalita tungo sa teksto upang ibalik ang teksto sa pagsasalita, at maaari itong patugtugin sa speaker ng IoT device mo. Ipinapadala sa speech service ang tekstong iko-convert, kasama ang kinakailangang uri ng audio (gaya ng sample rate), at ibinabalik ang binary data na naglalaman ng audio.

Kapag ipinapadala mo ang kahilingang ito, ginagamit mo ang *Speech Synthesis Markup Language* (SSML), isang markup language na batay sa XML para sa mga speech synthesis application. Tinutukoy nito hindi lang ang tekstong iko-convert, kundi pati ang wika ng teksto at ang gagamiting boses; maaari rin itong gamitin upang tukuyin ang bilis, lakas ng tunog, at tono ng ilan o lahat ng salita sa teksto.

Halimbawa, itinatakda ng SSML na ito ang kahilingang i-convert sa pagsasalita ang tekstong "Your 3 minute 5 second time has been set" gamit ang boses na British English na tinatawag na `en-GB-MiaNeural`

```xml
<speak version='1.0' xml:lang='en-GB'>
    <voice xml:lang='en-GB' name='en-GB-MiaNeural'>
        Your 3 minute 5 second time has been set
    </voice>
</speak>
```

> 💁 Karamihan sa mga sistema ng teksto tungo sa pagsasalita ay may maraming boses para sa iba’t ibang wika, na may angkop na punto gaya ng boses sa British English na may puntong English at boses sa New Zealand English na may puntong New Zealand.

### Gawain - i-convert ang teksto tungo sa pagsasalita

Sundin ang angkop na gabay para i-convert ang teksto tungo sa pagsasalita gamit ang IoT device mo:

* [Arduino - Wio Terminal](wio-terminal-text-to-speech.md)
* [Single-board computer - Raspberry Pi](pi-text-to-speech.md)
* [Single-board computer - Virtual device](virtual-device-text-to-speech.md)

---

## 🚀 Hamon

May mga paraan ang SSML upang baguhin kung paano binibigkas ang mga salita, gaya ng pagbibigay-diin sa ilang salita, pagdaragdag ng mga paghinto, o pagbabago ng tono. Subukan ang ilan sa mga ito: magpadala ng iba’t ibang SSML mula sa IoT device mo at ihambing ang mga output. Mababasa mo ang higit pa tungkol sa SSML, pati na kung paano baguhin ang pagbigkas ng mga salita, sa [Speech Synthesis Markup Language (SSML) detalye ng Bersyon 1.1 mula sa World Wide Web Consortium](https://www.w3.org/TR/speech-synthesis11/).

## Pagsusulit pagkatapos ng leksiyon

[Pagsusulit pagkatapos ng leksiyon](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/46)

## Pagbabalik-aral at Sariling Pag-aaral

* Magbasa pa tungkol sa speech synthesis sa [pahina ng speech synthesis sa Wikipedia](https://wikipedia.org/wiki/Speech_synthesis)
* Magbasa pa tungkol sa mga paraan ng paggamit ng mga kriminal sa speech synthesis upang magnakaw sa [artikulo ng BBC News na “Pekeng mga boses 'tumutulong sa mga cyber crook na magnakaw ng pera'”](https://www.bbc.com/news/technology-48908736)
* Alamin pa ang tungkol sa mga panganib sa mga voice actor mula sa mga sintetikong bersyon ng kanilang mga boses sa [artikulo sa Vice na “Ipinakikita ng kasong ito sa TikTok kung paano pinahihirapan ng AI ang mga voice actor”](https://www.vice.com/en/article/z3xqwj/this-tiktok-lawsuit-is-highlighting-how-ai-is-screwing-over-voice-actors)

## Takdang-aralin

[Kanselahin ang timer](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->