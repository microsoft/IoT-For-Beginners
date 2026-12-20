# Weka kipima muda na utoe mrejesho kwa sauti

![Muhtasari wa somo huu kwa michoro](../../../../../translated_images/sw/lesson-23.f38483e1d4df4828.webp)

> Mchoro wa muhtasari umetengenezwa na [Nitya Narasimhan](https://github.com/nitya). Bofya picha ili kuona toleo kubwa zaidi.

## Jaribio la kabla ya somo

[Jaribio la kabla ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/45)

## Utangulizi

Visaidizi mahiri si vifaa vya mawasiliano vya upande mmoja. Unaviongelea, navyo vinajibu:

"Alexa, weka kipima muda cha dakika 3"

"Sawa, kipima muda chako kimewekwa kwa dakika 3"

Katika masomo 2 yaliyopita, ulijifunza jinsi ya kuchukua sauti na kuibadilisha kuwa maandishi, kisha kutoa ombi la kuweka kipima muda kutoka kwenye maandishi hayo. Katika somo hili utajifunza jinsi ya kuweka kipima muda kwenye kifaa cha IoT, kumjibu mtumiaji kwa maneno yanayosemwa yanayothibitisha muda wa kipima muda chake, na kumtahadharisha muda wake unapokwisha.

Katika somo hili tutashughulikia:

* [Maandishi kuwa sauti](#text-to-speech)
* [Weka kipima muda](#set-the-timer)
* [Badilisha maandishi kuwa sauti](#convert-text-to-speech)

## Maandishi kuwa sauti

Maandishi kuwa sauti, kama jina linavyodokeza, ni mchakato wa kubadilisha maandishi kuwa sauti iliyo na maneno hayo yakitamkwa. Kanuni ya msingi ni kuyagawa maneno katika maandishi kuwa sauti zake zinazoyaunda (zinazojulikana kama fonimu), kisha kuunganisha sauti za fonimu hizo, ama kwa kutumia sauti zilizorekodiwa awali au sauti zilizozalishwa na miundo ya AI.

![Hatua tatu za mifumo ya kawaida ya kubadilisha maandishi kuwa sauti](../../../../../translated_images/sw/tts-overview.193843cf3f5ee09f.webp)

Mifumo ya kubadilisha maandishi kuwa sauti kwa kawaida huwa na hatua 3:

* Uchambuzi wa maandishi
* Uchambuzi wa lugha
* Uzalishaji wa umbo la mawimbi

### Uchambuzi wa maandishi

Uchambuzi wa maandishi huhusisha kuchukua maandishi yaliyotolewa na kuyabadilisha kuwa maneno yanayoweza kutumiwa kuzalisha matamshi. Kwa mfano, ukibadilisha "Hello world", hakuna uchambuzi wa maandishi unaohitajika; maneno hayo mawili yanaweza kubadilishwa kuwa matamshi. Hata hivyo, ukiwa na "1234", huenda yakahitaji kubadilishwa kuwa maneno "Elfu moja, mia mbili na thelathini na nne" au "Moja, mbili, tatu, nne", kutegemea muktadha. Kwa "Nina tufaha 1234", yangekuwa "Elfu moja, mia mbili na thelathini na nne", lakini kwa "Mtoto alihesabu 1234", yangekuwa "Moja, mbili, tatu, nne".

Maneno yanayoundwa hutofautiana si kwa lugha pekee, bali pia kwa eneo la lugha hiyo. Kwa mfano, katika Kiingereza cha Marekani, 120 ni "Mia moja na ishirini", ilhali katika Kiingereza cha Uingereza ni "Mia moja na ishirini", huku neno "and" likitumika baada ya mamia.

✅ Mifano mingine inayohitaji uchambuzi wa maandishi ni pamoja na "in" kama kifupisho cha inch, na "st" kama kifupisho cha saint na street. Je, unaweza kufikiria mifano mingine ya maneno katika lugha yako ambayo yana utata bila muktadha?

Maneno yakishabainishwa, hutumwa kwa uchambuzi wa lugha.

### Uchambuzi wa lugha

Uchambuzi wa lugha hugawa maneno kuwa fonimu. Fonimu hazitegemei herufi zilizotumiwa pekee, bali pia herufi nyingine zilizomo kwenye neno. Kwa mfano, katika Kiingereza sauti ya 'a' katika 'car' ni tofauti na ile ya 'care'. Lugha ya Kiingereza ina fonimu 44 tofauti kwa herufi 26 za alfabeti; baadhi hutumiwa na herufi tofauti, kama fonimu ileile inayotumika mwanzoni mwa 'circle' na 'serpent'.

✅ Fanya utafiti: Fonimu za lugha yako ni zipi?

Maneno yakishabadilishwa kuwa fonimu, fonimu hizo zinahitaji data ya ziada ili kusaidia kiimbo, kwa kurekebisha toni au muda kulingana na muktadha. Kwa mfano, katika Kiingereza, kupandisha sauti kunaweza kutumiwa kubadilisha sentensi kuwa swali; kupandisha sauti kwenye neno la mwisho huashiria swali.

Kwa mfano, sentensi "You have an apple" ni kauli inayosema kwamba una tufaha. Toni ikipanda mwishoni, hasa kwenye neno apple, sentensi inakuwa swali "You have an apple?", ikiuliza kama una tufaha. Uchambuzi wa lugha huhitaji kutumia alama ya swali mwishoni ili kuamua kupandisha toni.

Fonimu zikishazalishwa, zinaweza kutumwa kwa hatua ya uzalishaji wa umbo la mawimbi ili kutoa sauti.

### Uzalishaji wa umbo la mawimbi

Mifumo ya kwanza ya kielektroniki ya kubadilisha maandishi kuwa sauti ilitumia rekodi moja ya sauti kwa kila fonimu, na hivyo kutoa sauti za roboti zenye monotoni kubwa. Uchambuzi wa lugha ulizalisha fonimu, ambazo zilichukuliwa kutoka kwenye hifadhidata ya sauti na kuunganishwa ili kutengeneza sauti.

✅ Fanya utafiti: Tafuta rekodi za sauti kutoka kwa mifumo ya awali ya usanisi wa matamshi. Zilinganishe na usanisi wa kisasa wa matamshi, kama ule unaotumiwa na visaidizi mahiri.

Uzalishaji wa kisasa zaidi wa umbo la mawimbi hutumia miundo ya ML iliyoundwa kwa kutumia ujifunzaji wa kina (mitandao mikubwa sana ya neva inayofanya kazi kwa njia inayofanana na niuroni za ubongo) ili kutoa sauti za kawaida zaidi ambazo haziwezi kutofautishwa na sauti za binadamu.

> 💁 Baadhi ya miundo hii ya ML inaweza kufunzwa upya kwa kutumia ujifunzaji wa uhamishaji ili isikike kama watu halisi. Hii inamaanisha kuwa kutumia sauti kama mfumo wa usalama, jambo ambalo benki zinazidi kujaribu kufanya, si wazo zuri tena, kwa kuwa mtu yeyote aliye na rekodi ya sauti yako ya dakika chache anaweza kujifanya wewe.

Miundo hii mikubwa ya ML inafunzwa ili kuunganisha hatua zote tatu katika visanisi vya matamshi vinavyofanya kazi kuanzia mwanzo hadi mwisho.

## Weka kipima muda

Ili kuweka kipima muda, kifaa chako cha IoT kinahitaji kuita sehemu ya mwisho ya REST uliyounda kwa kutumia msimbo usiohitaji seva, kisha kutumia idadi ya sekunde inayopatikana kuweka kipima muda.

### Kazi - ita kitendakazi kisichohitaji seva ili kupata muda wa kipima muda

Fuata mwongozo unaofaa wa kuita sehemu ya mwisho ya REST kutoka kwenye kifaa chako cha IoT na kuweka kipima muda kwa muda unaohitajika:

* [Arduino - Wio Terminal](wio-terminal-set-timer.md)
* [Kompyuta ya ubao mmoja - Raspberry Pi/Kifaa pepe cha IoT](single-board-computer-set-timer.md)

## Badilisha maandishi kuwa sauti

Huduma ileile ya sauti uliyotumia kubadilisha sauti kuwa maandishi inaweza kutumika kubadilisha maandishi kuwa sauti, kisha sauti hiyo inaweza kuchezwa kupitia spika kwenye kifaa chako cha IoT. Maandishi yatakayobadilishwa hutumwa kwenye huduma ya sauti pamoja na aina ya sauti inayohitajika (kama vile kiwango cha sampuli), na data ya mfumo wa jozi iliyo na sauti hurejeshwa.

Unapotuma ombi hili, unalituma kwa kutumia *Lugha ya Alama ya Usanisi wa Matamshi* (SSML), lugha ya alama inayotegemea XML kwa programu za usanisi wa matamshi. Hufafanua si maandishi yatakayobadilishwa pekee, bali pia lugha ya maandishi na sauti itakayotumiwa; inaweza hata kutumiwa kufafanua kasi, sauti kubwa, na toni ya baadhi au maneno yote kwenye maandishi.

Kwa mfano, SSML hii inafafanua ombi la kubadilisha maandishi "Your 3 minute 5 second time has been set" kuwa matamshi kwa kutumia sauti ya Kiingereza cha Uingereza inayoitwa `en-GB-MiaNeural`

```xml
<speak version='1.0' xml:lang='en-GB'>
    <voice xml:lang='en-GB' name='en-GB-MiaNeural'>
        Your 3 minute 5 second time has been set
    </voice>
</speak>
```

> 💁 Mifumo mingi ya kubadilisha maandishi kuwa sauti ina sauti nyingi kwa lugha tofauti, zikiwa na lafudhi zinazofaa kama sauti ya Kiingereza cha Uingereza yenye lafudhi ya Kiingereza na sauti ya Kiingereza cha New Zealand yenye lafudhi ya New Zealand.

### Kazi - badilisha maandishi kuwa sauti

Fuata mwongozo unaofaa ili kubadilisha maandishi kuwa sauti kwa kutumia kifaa chako cha IoT:

* [Arduino - Wio Terminal](wio-terminal-text-to-speech.md)
* [Kompyuta ya ubao mmoja - Raspberry Pi](pi-text-to-speech.md)
* [Kompyuta ya ubao mmoja - Kifaa pepe](virtual-device-text-to-speech.md)

---

## 🚀 Changamoto

SSML ina njia za kubadilisha jinsi maneno yanavyotamkwa, kama vile kusisitiza maneno fulani, kuongeza mapumziko, au kubadilisha toni. Jaribu baadhi ya njia hizi kwa kutuma SSML tofauti kutoka kwenye kifaa chako cha IoT na kulinganisha matokeo. Unaweza kusoma zaidi kuhusu SSML, ikiwemo jinsi ya kubadilisha namna maneno yanavyotamkwa, katika [Lugha ya Alama ya Usanisi wa Matamshi (SSML) toleo la 1.1 la vipimo kutoka kwa muungano wa World Wide Web](https://www.w3.org/TR/speech-synthesis11/).

## Jaribio la baada ya somo

[Jaribio la baada ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/46)

## Mapitio na Kujisomea

* Soma zaidi kuhusu usanisi wa matamshi kwenye [ukurasa wa usanisi wa matamshi wa Wikipedia](https://wikipedia.org/wiki/Speech_synthesis)
* Soma zaidi kuhusu jinsi wahalifu wanavyotumia usanisi wa matamshi kuiba kwenye [habari ya BBC kuhusu sauti bandia zinazosaidia wahalifu wa mtandaoni kuiba pesa](https://www.bbc.com/news/technology-48908736)
* Jifunze zaidi kuhusu hatari zinazowakabili waigizaji wa sauti kutokana na matoleo sanisi ya sauti zao katika [makala ya Vice kuhusu jinsi kesi hii ya TikTok inavyoonyesha namna AI inavyowaonea waigizaji wa sauti](https://www.vice.com/en/article/z3xqwj/this-tiktok-lawsuit-is-highlighting-how-ai-is-screwing-over-voice-actors)

## Kazi ya nyumbani

[Ghairi kipima muda](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->