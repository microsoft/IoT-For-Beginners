# Kusaidia lugha nyingi

![Muhtasari wa somo huu kwa michoro](../../../../../translated_images/sw/lesson-24.4246968ed058510a.webp)

> Michoro ya somo imetengenezwa na [Nitya Narasimhan](https://github.com/nitya). Bofya picha ili kuona toleo kubwa zaidi.

Video hii inatoa muhtasari wa huduma za hotuba za Azure, ikijumuisha hotuba hadi maandishi na maandishi hadi hotuba kutoka katika masomo yaliyotangulia, pamoja na kutafsiri hotuba, mada inayozungumziwa katika somo hili:

[![Kutambua hotuba kwa kutumia mistari michache ya Python kutoka Microsoft Build 2020](https://img.youtube.com/vi/h6xbpMPSGEA/0.jpg)](https://www.youtube.com/watch?v=h6xbpMPSGEA)

> 🎥 Bofya picha iliyo hapo juu ili kutazama video

## Jaribio la kabla ya somo

[Jaribio la kabla ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/47)

## Utangulizi

Katika masomo 3 yaliyopita ulijifunza kuhusu kubadilisha hotuba kuwa maandishi, uelewa wa lugha na kubadilisha maandishi kuwa hotuba, yote yakiendeshwa na AI. Eneo jingine la mawasiliano ya binadamu ambalo AI inaweza kusaidia ni tafsiri ya lugha—kubadilisha kutoka lugha moja kwenda nyingine, kama vile kutoka Kiingereza kwenda Kifaransa.

Katika somo hili utajifunza kutumia AI kutafsiri maandishi, ili kipima muda chako mahiri kiweze kuwasiliana na watumiaji kwa lugha nyingi.

Katika somo hili tutazungumzia:

* [Kutafsiri maandishi](#translate-text)
* [Huduma za tafsiri](#translation-services)
* [Kuunda rasilimali ya mtafsiri](#create-a-translator-resource)
* [Kusaidia lugha nyingi katika programu kwa kutumia tafsiri](#support-multiple-languages-in-applications-with-translations)
* [Kutafsiri maandishi kwa kutumia huduma ya AI](#translate-text-using-an-ai-service)

> 🗑 Hili ndilo somo la mwisho katika mradi huu, kwa hivyo baada ya kukamilisha somo hili na kazi, usisahau kusafisha huduma zako za wingu. Utahitaji huduma hizo ili kukamilisha kazi, kwa hivyo hakikisha unaikamilisha kwanza.
>
> Rejelea [mwongozo wa kusafisha mradi wako](../../../clean-up.md) ikiwa unahitaji maelekezo ya jinsi ya kufanya hivyo.

## Kutafsiri maandishi

Tafsiri ya maandishi imekuwa tatizo la sayansi ya kompyuta ambalo limefanyiwa utafiti kwa zaidi ya miaka 70, na ni sasa tu, kutokana na maendeleo ya AI na uwezo wa kompyuta, ndipo linakaribia kutatuliwa kwa kiwango ambacho tafsiri yake inakaribia ubora wa watafsiri binadamu.

> 💁 Asili yake inaweza kufuatiliwa hadi zamani zaidi, kwa [Al-Kindi](https://wikipedia.org/wiki/Al-Kindi), mtaalamu wa siri za maandishi wa Kiarabu wa karne ya 9 aliyebuni mbinu za kutafsiri lugha

### Tafsiri za mashine

Tafsiri ya maandishi ilianza kama teknolojia iliyojulikana kama Tafsiri ya Mashine (MT), inayoweza kutafsiri kati ya jozi tofauti za lugha. MT hufanya kazi kwa kubadilisha maneno ya lugha moja kwa maneno ya lugha nyingine, na kuongeza mbinu za kuchagua njia sahihi za kutafsiri vifungu au sehemu za sentensi pale ambapo tafsiri ya moja kwa moja ya neno kwa neno haina maana.

> 🎓 Wakati watafsiri wanapowezesha tafsiri kati ya lugha moja na nyingine, hizi hujulikana kama *jozi za lugha*. Zana tofauti hutumia jozi tofauti za lugha, na huenda zisikamilike. Kwa mfano, mtafsiri anaweza kutumia Kiingereza kwenda Kihispania kama jozi ya lugha, na Kihispania kwenda Kiitaliano kama jozi ya lugha, lakini asitumie Kiingereza kwenda Kiitaliano.

Kwa mfano, kutafsiri "Hello world" kutoka Kiingereza kwenda Kifaransa kunaweza kufanywa kwa kubadilisha maneno—"Bonjour" badala ya "Hello", na "le monde" badala ya "world"—na kupata tafsiri sahihi ya "Bonjour le monde".

Kubadilisha maneno hakufanyi kazi pale ambapo lugha tofauti hutumia njia tofauti za kusema jambo lilelile. Kwa mfano, sentensi ya Kiingereza "My name is Jim" hutafsiriwa kuwa "Je m'appelle Jim" kwa Kifaransa—ambayo maana yake halisi ni "Ninajiita Jim". "Je" ni "mimi" kwa Kifaransa, "moi" ni "mimi", lakini huunganishwa na kitenzi kinapoanza kwa irabu, na hivyo kuwa "m'"; "appelle" ni "kujiita", na "Jim" haitafsiriwi kwa kuwa ni jina, si neno linaloweza kutafsiriwa. Mpangilio wa maneno pia huwa changamoto—kubadilisha tu maneno ya "Je m'appelle Jim" kunatoa "Mimi mwenyewe najiita Jim", wenye mpangilio tofauti na wa Kiingereza.

> 💁 Baadhi ya maneno hayatiliwi tafsiri kamwe—jina langu ni Jim bila kujali lugha inayotumiwa kunitambulisha. Wakati wa kutafsiri kwenda lugha zinazotumia alfabeti tofauti, au herufi tofauti kwa sauti tofauti, maneno yanaweza *kuandikwa kwa kutumia herufi zinazowakilisha matamshi yake*, yaani, kuchagua herufi au alama zinazotoa sauti inayofanana na ile ya neno husika.

Nahau pia ni changamoto katika tafsiri. Hivi ni vifungu vyenye maana inayojulikana ambayo ni tofauti na tafsiri ya moja kwa moja ya maneno yake. Kwa mfano, nahau ya Kiingereza "I've got ants in my pants" haimaanishi kihalisi kuwa na siafu ndani ya nguo, bali kutokuwa mtulivu. Ukiitafsiri kwa Kijerumani, utamchanganya msikilizaji, kwa kuwa toleo la Kijerumani linasema "Nina nyuki wakubwa kwenye makalio".

> 💁 Maeneo tofauti huongeza changamoto tofauti. Katika nahau ya "ants in your pants", kwa Kiingereza cha Marekani "pants" humaanisha suruali ya nje, ilhali kwa Kiingereza cha Uingereza "pants" humaanisha chupi.

✅ Ikiwa unazungumza lugha nyingi, fikiria baadhi ya misemo isiyotafsiriwa moja kwa moja

Mifumo ya tafsiri za mashine hutegemea hifadhidata kubwa za kanuni zinazoeleza jinsi ya kutafsiri vifungu na nahau fulani, pamoja na mbinu za kitakwimu za kuchagua tafsiri zinazofaa kutoka kwa chaguo zilizopo. Mbinu hizi za kitakwimu hutumia hifadhidata kubwa sana za kazi zilizotafsiriwa na binadamu katika lugha nyingi ili kuchagua tafsiri inayowezekana zaidi; mbinu hii huitwa *tafsiri ya mashine ya kitakwimu*. Baadhi ya mifumo hii hutumia uwakilishaji wa kati wa lugha, unaowezesha kutafsiri kutoka lugha moja kwenda lugha ya kati, kisha kutoka lugha hiyo ya kati kwenda lugha nyingine. Kwa njia hii, kuongeza lugha nyingine kunahitaji tafsiri kwenda na kutoka lugha ya kati, badala ya kwenda na kutoka lugha nyingine zote.

### Tafsiri za neva

Tafsiri za neva hutumia uwezo wa AI kutafsiri, na kwa kawaida hutafsiri sentensi nzima kwa kutumia modeli moja. Modeli hizi hufunzwa kwa seti kubwa za data zilizotafsiriwa na binadamu, kama vile kurasa za wavuti, vitabu na nyaraka za Umoja wa Mataifa.

Modeli za tafsiri za neva kwa kawaida ni ndogo kuliko modeli za tafsiri za mashine kwa kuwa hazihitaji hifadhidata kubwa za vifungu na nahau. Huduma za kisasa za AI zinazotoa tafsiri mara nyingi huchanganya mbinu kadhaa, zikiwemo tafsiri ya mashine ya kitakwimu na tafsiri ya neva

Hakuna tafsiri inayolingana kikamilifu kati ya jozi yoyote ya lugha. Modeli tofauti za tafsiri hutoa matokeo yanayotofautiana kidogo kulingana na data iliyotumika kuifundisha modeli. Tafsiri hazilingani kila wakati katika pande zote mbili—ukitafsiri sentensi kutoka lugha moja kwenda nyingine kisha uirudishe katika lugha ya kwanza, huenda sentensi utakayopata ikawa tofauti kidogo.

✅ Jaribu watafsiri tofauti wa mtandaoni kama vile [Bing Translate](https://www.bing.com/translator), [Google Translate](https://translate.google.com), au programu ya kutafsiri ya Apple. Linganisha matoleo yaliyotafsiriwa ya sentensi chache. Pia jaribu kutafsiri katika programu moja kisha urudishe tafsiri hiyo katika programu nyingine.

## Huduma za tafsiri

Kuna huduma kadhaa za AI zinazoweza kutumiwa katika programu zako kutafsiri hotuba na maandishi.

### Huduma ya Hotuba ya Cognitive Services

![Nembo ya huduma ya hotuba](../../../../../translated_images/sw/azure-speech-logo.a1f08c4befb0159f.webp)

Huduma ya hotuba ambayo umekuwa ukitumia katika masomo machache yaliyopita ina uwezo wa kutafsiri hotuba inayotambuliwa. Unapotambua hotuba, unaweza kuomba si maandishi ya hotuba katika lugha ileile pekee, bali pia maandishi yake katika lugha nyingine.

> 💁 Hili linapatikana tu kupitia SDK ya hotuba; API ya REST haina uwezo wa kutafsiri uliojengewa ndani.

### Huduma ya Translator ya Cognitive Services

![Nembo ya huduma ya Translator](../../../../../translated_images/sw/azure-translator-logo.c6ed3a4a433edfd2.webp)

Huduma ya Translator ni huduma maalum ya tafsiri inayoweza kutafsiri maandishi kutoka lugha moja kwenda lugha lengwa moja au zaidi. Mbali na kutafsiri, inasaidia vipengele vingi vya ziada, ikiwemo kuficha lugha chafu. Pia hukuruhusu kutoa tafsiri mahususi ya neno au sentensi fulani, ili kushughulikia istilahi ambazo hutaki zitafsiriwe au ambazo zina tafsiri maalum inayojulikana.

Kwa mfano, unapotafsiri sentensi "I have a Raspberry Pi", inayorejelea kompyuta ya bodi moja, kwenda lugha nyingine kama Kifaransa, ungependa jina "Raspberry Pi" libaki kama lilivyo na lisitafsiriwe, hivyo kupata "J’ai un Raspberry Pi" badala ya "J’ai une pi aux framboises".

## Kuunda rasilimali ya mtafsiri

Kwa somo hili utahitaji rasilimali ya Translator. Utatumia API ya REST kutafsiri maandishi.

### Kazi - kuunda rasilimali ya mtafsiri

1. Kutoka kwenye terminal au kidokezo cha amri, endesha amri ifuatayo ili kuunda rasilimali ya mtafsiri katika `smart-timer` kikundi chako cha rasilimali.

    ```sh
    az cognitiveservices account create --name smart-timer-translator \
                                        --resource-group smart-timer \
                                        --kind TextTranslation \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Badilisha `<location>` kwa eneo ulilotumia ulipounda Resource Group.

1. Pata ufunguo wa huduma ya mtafsiri:

    ```sh
    az cognitiveservices account keys list --name smart-timer-translator \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Nakili mojawapo ya funguo.

## Kusaidia lugha nyingi katika programu kwa kutumia tafsiri

Katika ulimwengu bora, programu yako nzima inapaswa kuelewa lugha nyingi iwezekanavyo, kuanzia kusikiliza hotuba, kuelewa lugha hadi kujibu kwa hotuba. Hili linahitaji kazi nyingi, kwa hivyo huduma za tafsiri zinaweza kupunguza muda unaohitajika kuwasilisha programu yako.

![Muundo wa kipima muda mahiri kinachotafsiri Kijapani kwenda Kiingereza, kuchakata kwa Kiingereza kisha kutafsiri tena kwenda Kijapani](../../../../../translated_images/sw/translated-smart-timer.08ac20057fdc5c37.webp)

Fikiria unajenga kipima muda mahiri kinachotumia Kiingereza kuanzia mwanzo hadi mwisho: kinaelewa Kiingereza kinachozungumzwa na kukibadilisha kuwa maandishi, hufanya uelewa wa lugha kwa Kiingereza, hutunga majibu kwa Kiingereza na kujibu kwa hotuba ya Kiingereza. Ukitaka kuongeza uwezo wa kutumia Kijapani, unaweza kuanza kwa kutafsiri Kijapani kinachozungumzwa kuwa maandishi ya Kiingereza, kisha kuacha kiini cha programu kama kilivyo, halafu kutafsiri maandishi ya jibu kwenda Kijapani kabla ya kulitamka. Hii itakuwezesha kuongeza haraka uwezo wa kutumia Kijapani, na baadaye unaweza kupanua programu ili itumie Kijapani kikamilifu kuanzia mwanzo hadi mwisho.

> 💁 Hasara ya kutegemea tafsiri ya mashine ni kwamba lugha na tamaduni tofauti zina njia tofauti za kusema mambo yaleyale, kwa hivyo huenda tafsiri isilingane na namna ya kujieleza unayotarajia.

Tafsiri za mashine pia huwezesha programu na vifaa kutafsiri maudhui yaliyoundwa na watumiaji kadiri yanavyoundwa. Hadithi za kisayansi mara nyingi huonyesha 'watafsiri wa ulimwengu wote', vifaa vinavyoweza kutafsiri kutoka lugha za viumbe wa angani kwenda (kwa kawaida) Kiingereza cha Marekani. Vifaa hivi si vya kubuni sayansi sana, bali vinakaribia kuwa ukweli wa kisayansi, ukiacha kipengele cha viumbe wa angani. Tayari kuna programu na vifaa vinavyotoa tafsiri ya wakati halisi ya hotuba na maandishi, kwa kutumia mchanganyiko wa huduma za hotuba na tafsiri.

Mfano mmoja ni programu ya simu ya [Microsoft Translator](https://www.microsoft.com/translator/apps/?WT.mc_id=academic-17441-jabenn) , iliyoonyeshwa katika video hii:

[![Kipengele cha moja kwa moja cha Microsoft Translator kikifanya kazi](https://img.youtube.com/vi/16yAGeP2FuM/0.jpg)](https://www.youtube.com/watch?v=16yAGeP2FuM)

> 🎥 Bofya picha iliyo hapo juu ili kutazama video

Fikiria kuwa na kifaa kama hicho, hasa unaposafiri au kuwasiliana na watu ambao hujui lugha yao. Kuweka vifaa vya kutafsiri kiotomatiki katika viwanja vya ndege au hospitalini kungeboresha sana ufikivu unaohitajika.

✅ Fanya utafiti: Je, kuna vifaa vya IoT vinavyoweza kutafsiri na vinavyopatikana kibiashara? Vipi kuhusu uwezo wa kutafsiri uliojengewa ndani ya vifaa mahiri?

> 👽 Ingawa hakuna watafsiri halisi wa ulimwengu wote wanaotuwezesha kuzungumza na viumbe wa angani, [Microsoft Translator inasaidia Klingon](https://www.microsoft.com/translator/blog/2013/05/14/announcing-klingon-for-bing-translator/?WT.mc_id=academic-17441-jabenn). Qapla’!

## Kutafsiri maandishi kwa kutumia huduma ya AI

Unaweza kutumia huduma ya AI kuongeza uwezo huu wa kutafsiri kwenye kipima muda chako mahiri.

### Kazi - kutafsiri maandishi kwa kutumia huduma ya AI

Fuata mwongozo husika wa kutafsiri maandishi kwenye kifaa chako cha IoT:

* [Arduino - Wio Terminal](wio-terminal-translate-speech.md)
* [Kompyuta ya bodi moja - Raspberry Pi](pi-translate-speech.md)
* [Kompyuta ya bodi moja - kifaa pepe](virtual-device-translate-speech.md)

---

## 🚀 Changamoto

Tafsiri za mashine zinawezaje kunufaisha programu nyingine za IoT zaidi ya vifaa mahiri? Fikiria njia tofauti ambazo tafsiri zinaweza kusaidia, si kwa maneno yanayozungumzwa pekee bali pia kwa maandishi.

## Jaribio la baada ya somo

[Jaribio la baada ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/48)

## Mapitio na kujisomea

* Soma zaidi kuhusu tafsiri ya mashine kwenye [ukurasa wa Wikipedia kuhusu tafsiri ya mashine](https://wikipedia.org/wiki/Machine_translation)
* Soma zaidi kuhusu tafsiri ya mashine ya neva kwenye [ukurasa wa Wikipedia kuhusu tafsiri ya mashine ya neva](https://wikipedia.org/wiki/Neural_machine_translation)
* Tazama orodha ya lugha zinazotumika katika huduma za hotuba za Microsoft kwenye [nyaraka za Microsoft Docs kuhusu usaidizi wa lugha na sauti kwa huduma ya Hotuba](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn)

## Kazi

[Jenga mtafsiri wa ulimwengu wote](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->