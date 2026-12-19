# Linda mmea wako

![Muhtasari wa somo hili kwa michoro](../../../../../translated_images/sw/lesson-10.829c86b80b9403bb.webp)

> Michoro ya somo imetengenezwa na [Nitya Narasimhan](https://github.com/nitya). Bofya picha ili kuona toleo kubwa zaidi.

## Jaribio la kabla ya somo

[Jaribio la kabla ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/19)

## Utangulizi

Katika masomo machache yaliyopita umetengeneza kifaa cha IoT cha kufuatilia udongo na kukiunganisha kwenye wingu. Lakini vipi ikiwa wadukuzi wanaofanya kazi kwa ajili ya mkulima hasimu wataweza kudhibiti vifaa vyako vya IoT? Vipi ikiwa watatuma vipimo vya juu vya unyevu wa udongo ili mimea yako isiweze kumwagiliwa kamwe, au kuwasha mfumo wako wa umwagiliaji muda wote na kuua mimea yako kwa kumwagilia kupita kiasi huku ukitumia pesa nyingi sana kununua maji?

Katika somo hili utajifunza kuhusu kulinda vifaa vya IoT. Kwa kuwa hili ndilo somo la mwisho la mradi huu, pia utajifunza jinsi ya kusafisha rasilimali zako za wingu, na hivyo kupunguza gharama zinazoweza kutokea.

Katika somo hili tutazungumzia:

* [Kwa nini unahitaji kulinda vifaa vya IoT?](#why-do-you-need-to-secure-iot-devices)
* [Kriptografia](#cryptography)
* [Linda vifaa vyako vya IoT](#secure-your-iot-devices)
* [Tengeneza na utumie cheti cha X.509](#generate-and-use-an-x.509-certificates)

> 🗑 Hili ndilo somo la mwisho katika mradi huu, kwa hivyo baada ya kukamilisha somo hili na kazi ya mazoezi, usisahau kusafisha huduma zako za wingu. Utahitaji huduma hizo ili kukamilisha kazi ya mazoezi, kwa hivyo hakikisha unakamilisha hilo kwanza.
>
> Tazama [mwongozo wa kusafisha mradi wako](../../../clean-up.md) ikiwa unahitaji maelekezo ya jinsi ya kufanya hivyo.

## Kwa nini unahitaji kulinda vifaa vya IoT?

Usalama wa IoT unahusisha kuhakikisha kuwa ni vifaa vinavyotarajiwa pekee vinavyoweza kuunganishwa kwenye huduma yako ya IoT ya wingu na kutuma data ya telemetry, na kuwa ni huduma yako ya wingu pekee inayoweza kutuma amri kwa vifaa vyako. Data ya IoT inaweza pia kuwa ya kibinafsi, ikijumuisha data ya matibabu au ya faragha, kwa hivyo programu yako yote inahitaji kuzingatia usalama ili kuzuia data hii kuvuja.

Ikiwa programu yako ya IoT si salama, kuna hatari kadhaa:

* Kifaa bandia kinaweza kutuma data isiyo sahihi na kusababisha programu yako kuitikia vibaya. Kwa mfano, kinaweza kutuma vipimo vya juu vya unyevu wa udongo kila wakati, na hivyo mfumo wako wa umwagiliaji usiwashwe kamwe na mimea yako kufa kwa kukosa maji
* Watumiaji wasioidhinishwa wanaweza kusoma data kutoka kwenye vifaa vya IoT, ikijumuisha data ya kibinafsi au muhimu kwa biashara
* Wadukuzi wanaweza kutuma amri za kudhibiti kifaa kwa njia inayoweza kusababisha uharibifu wa kifaa au maunzi yaliyounganishwa nacho
* Kwa kuunganishwa kwenye kifaa cha IoT, wadukuzi wanaweza kutumia kifaa hicho kufikia mitandao mingine na kuingia kwenye mifumo ya faragha
* Watumiaji hasidi wanaweza kufikia data ya kibinafsi na kuitumia kwa ajili ya vitisho vya kulazimisha watu kutoa fedha

Haya ni matukio halisi yanayotokea kila wakati. Baadhi ya mifano ilitajwa katika masomo yaliyotangulia, lakini hii hapa ni mingine:

* Mwaka wa 2018, wadukuzi walitumia sehemu ya wazi ya ufikiaji wa WiFi kwenye kidhibiti cha halijoto cha tangi la samaki ili kupata ufikiaji wa mtandao wa kasino na kuiba data. [The Hacker News - Kasino yadukuliwa kupitia kipimajoto cha tangi la samaki kilichounganishwa kwenye Intaneti](https://thehackernews.com/2018/04/iot-hacking-thermometer.html)
* Mwaka wa 2016, botnet ya Mirai ilianzisha shambulio la kunyima huduma dhidi ya Dyn, mtoa huduma wa Intaneti, na kusababisha sehemu kubwa ya Intaneti kutofanya kazi. Botnet hii ilitumia programu hasidi kuunganisha kwenye vifaa vya IoT kama vile DVR na kamera zilizotumia majina ya watumiaji na manenosiri chaguomsingi, kisha ikaanzisha shambulio hilo. [The Guardian - Wataalamu wasema shambulio la DDoS lililovuruga Intaneti lilikuwa kubwa zaidi katika historia](https://www.theguardian.com/technology/2016/oct/26/ddos-attack-dyn-mirai-botnet)
* Spiral Toys ilikuwa na hifadhidata ya watumiaji wa vinyago vyake vya CloudPets vilivyounganishwa, ambayo iliwekwa wazi kwa umma kupitia Intaneti. [Troy Hunt - Data kutoka kwa dubu wa CloudPets waliounganishwa ilivuja na kutumiwa kudai fidia, na kufichua ujumbe wa sauti wa watoto](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/).
* Strava iliweka alama kwa wakimbiaji uliowapita na kuonyesha njia zao, na kuwawezesha watu usiowajua kuona kwa urahisi mahali unapoishi. [Kim Komando - Programu ya mazoezi ya viungo inaweza kumwelekeza mtu usiyemjua moja kwa moja nyumbani kwako — badilisha mipangilio hii](https://www.komando.com/security-privacy/strava-fitness-app-privacy/755349/).

✅ Fanya utafiti: Tafuta mifano zaidi ya udukuzi wa IoT na ukiukaji wa data ya IoT, hasa kuhusu vifaa vya kibinafsi kama miswaki au mizani iliyounganishwa kwenye Intaneti. Fikiria jinsi udukuzi huu unavyoweza kuwaathiri waathiriwa au wateja.

> 💁 Usalama ni mada pana sana, na somo hili litagusia tu baadhi ya misingi ya kuunganisha kifaa chako kwenye wingu. Mada nyingine ambazo hazitajadiliwa ni pamoja na kufuatilia mabadiliko ya data inapokuwa safarini, kudukua vifaa moja kwa moja, au kubadilisha usanidi wa vifaa. Udukuzi wa IoT ni tishio kubwa sana hivi kwamba zana kama [Azure Defender for IoT](https://azure.microsoft.com/services/azure-defender-for-iot/?WT.mc_id=academic-17441-jabenn) zimetengenezwa. Zana hizi zinafanana na zana za kuzuia virusi na usalama ambazo huenda unazo kwenye kompyuta yako, lakini zimeundwa kwa ajili ya vifaa vidogo vya IoT vyenye nguvu ndogo.

## Kriptografia

Kifaa kinapounganishwa kwenye huduma ya IoT, hutumia kitambulisho kujitambulisha. Tatizo ni kwamba kitambulisho hiki kinaweza kunakiliwa — mdukuzi anaweza kusanidi kifaa hasidi kinachotumia kitambulisho kilekile kama kifaa halisi lakini kikituma data ya uongo.

![Vifaa halali na hasidi vinaweza kutumia kitambulisho kilekile kutuma data ya telemetry](../../../../../translated_images/sw/iot-device-and-hacked-device-connecting.e0671675df74d6d9.webp)

Njia ya kukabiliana na hili ni kubadilisha data inayotumwa kuwa muundo uliochanganywa, kwa kutumia thamani fulani inayojulikana na kifaa na wingu pekee ili kuichanganya data. Mchakato huu huitwa *usimbaji fiche*, na thamani inayotumiwa kusimba data huitwa *ufunguo wa usimbaji fiche*.

![Ikiwa usimbaji fiche unatumiwa, ujumbe uliosimbwa tu ndio utakubaliwa; mingine itakataliwa](../../../../../translated_images/sw/iot-device-and-hacked-device-connecting-encryption.5941aff601fc978f.webp)

Kisha huduma ya wingu inaweza kubadilisha data hiyo tena kuwa muundo unaosomeka, kwa kutumia mchakato unaoitwa *usimbuaji*, kwa kutumia ufunguo uleule wa usimbaji fiche, au *ufunguo wa usimbuaji*. Ikiwa ujumbe uliosimbwa hauwezi kufumbuliwa kwa kutumia ufunguo huo, kifaa kimedukuliwa na ujumbe hukataliwa.

Mbinu ya kufanya usimbaji fiche na usimbuaji huitwa *kriptografia*.

### Kriptografia ya awali

Aina za awali zaidi za kriptografia zilikuwa misimbo ya kubadilisha herufi, iliyoanzia miaka 3,500 iliyopita. Misimbo ya kubadilisha herufi huhusisha kubadilisha herufi moja na nyingine. Kwa mfano, [msimbo wa Kaisari](https://wikipedia.org/wiki/Caesar_cipher) unahusisha kusogeza alfabeti kwa kiasi kilichobainishwa, huku ni mtumaji wa ujumbe uliosimbwa na mpokeaji aliyekusudiwa pekee wanaojua herufi ngapi zinapaswa kusogezwa.

Msimbo wa [Vigenère](https://wikipedia.org/wiki/Vigenère_cipher) uliendeleza zaidi mbinu hii kwa kutumia maneno kusimba maandishi, ili kila herufi katika maandishi ya awali isogezwe kwa kiasi tofauti, badala ya kusogeza herufi kwa idadi ileile kila mara.

Kriptografia ilitumika kwa madhumuni mengi tofauti, kama vile kulinda kichocheo cha glaze ya ufinyanzi katika Mesopotamia ya kale, kuandika barua za siri za mapenzi nchini India, au kuweka siri za maneno ya kichawi ya Misri ya kale.

### Kriptografia ya kisasa

Kriptografia ya kisasa imeendelea sana, na kuifanya iwe ngumu zaidi kuvunja kuliko mbinu za awali. Kriptografia ya kisasa hutumia hisabati changamani kusimba data kwa idadi kubwa sana ya funguo zinazowezekana kiasi kwamba mashambulizi ya kutumia nguvu ghafi hayawezekani.

Kriptografia hutumika kwa njia nyingi tofauti kwa ajili ya mawasiliano salama. Ikiwa unasoma ukurasa huu kwenye GitHub, huenda utaona kuwa anwani ya tovuti inaanza na *HTTPS*, ikimaanisha kuwa mawasiliano kati ya kivinjari chako na seva za wavuti za GitHub yamesimbwa kwa njia fiche. Ikiwa mtu angeweza kusoma trafiki ya Intaneti inayopita kati ya kivinjari chako na GitHub, hangeweza kusoma data hiyo kwa kuwa imesimbwa kwa njia fiche. Kompyuta yako inaweza hata kusimba data yote kwenye diski kuu kwa njia fiche ili mtu akiiba asiweze kusoma data yako yoyote bila nenosiri lako.

> 🎓 HTTPS ni kifupi cha HyperText Transfer Protocol **Salama**

Kwa bahati mbaya, si kila kitu kiko salama. Baadhi ya vifaa havina usalama wowote, vingine hulindwa kwa kutumia funguo ambazo ni rahisi kuvunja, na wakati mwingine vifaa vyote vya aina moja hutumia ufunguo uleule. Kumekuwa na taarifa kuhusu vifaa vya IoT vya faragha sana ambavyo vyote vina nenosiri lilelile la kuunganishwa navyo kupitia WiFi au Bluetooth. Ikiwa unaweza kuunganishwa kwenye kifaa chako mwenyewe, unaweza kuunganishwa kwenye kifaa cha mtu mwingine. Ukishaunganishwa unaweza kufikia data ya faragha sana, au kudhibiti kifaa chake.

> 💁 Licha ya ugumu wa kriptografia ya kisasa na madai kwamba kuvunja usimbaji fiche kunaweza kuchukua mabilioni ya miaka, kuibuka kwa kompyuta za quantum kumeleta uwezekano wa kuvunja usimbaji fiche wote unaojulikana kwa muda mfupi sana!

### Funguo linganifu na zisizolingana

Usimbaji fiche una aina mbili — linganifu na usiolingana.

**Usimbaji fiche linganifu** hutumia ufunguo uleule kusimba na kusimbua data. Mtumaji na mpokeaji wote wanahitaji kujua ufunguo uleule. Hii ndiyo aina isiyo salama zaidi, kwa sababu ufunguo lazima ushirikishwe kwa njia fulani. Ili mtumaji atume ujumbe uliosimbwa kwa mpokeaji, huenda akalazimika kwanza kumtumia mpokeaji ufunguo.

![Usimbaji fiche kwa ufunguo linganifu hutumia ufunguo uleule kusimba na kusimbua ujumbe](../../../../../translated_images/sw/send-message-symmetric-key.a2e8ad0d495896ff.webp)

Ikiwa ufunguo utaibiwa wakati wa kutumwa, au mtumaji au mpokeaji akidukuliwa na ufunguo kupatikana, usimbaji fiche unaweza kuvunjwa.

![Usimbaji fiche kwa ufunguo linganifu huwa salama tu ikiwa mdukuzi hapati ufunguo — akiupata, anaweza kunasa na kusimbua ujumbe](../../../../../translated_images/sw/send-message-symmetric-key-hacker.e7cb53db1707adfb.webp)

**Usimbaji fiche usiolingana** hutumia funguo 2 — ufunguo wa usimbaji fiche na ufunguo wa usimbuaji, unaojulikana kama ufunguo wa umma na/ufunguo wa faragha. Ufunguo wa umma hutumika kusimba ujumbe, lakini hauwezi kutumika kuusimbua; ufunguo wa faragha hutumika kusimbua ujumbe, lakini hauwezi kutumika kuusimba.

![Usimbaji fiche usiolingana hutumia funguo tofauti kusimba na kusimbua. Ufunguo wa usimbaji fiche hutumwa kwa watumaji wote wa ujumbe ili waweze kusimba ujumbe kabla ya kuutuma kwa mpokeaji anayemiliki funguo hizo](../../../../../translated_images/sw/send-message-asymmetric.7abe327c62615b8c.webp)

Mpokeaji hushiriki ufunguo wake wa umma, na mtumaji hutumia ufunguo huo kusimba ujumbe. Ujumbe ukishatumwa, mpokeaji huusimbua kwa kutumia ufunguo wake wa faragha. Usimbaji fiche usiolingana ni salama zaidi kwa sababu ufunguo wa faragha huwekwa kuwa siri na mpokeaji na haushirikishwi kamwe. Mtu yeyote anaweza kuwa na ufunguo wa umma kwa kuwa unaweza kutumika kusimba ujumbe pekee.

Usimbaji fiche linganifu una kasi zaidi kuliko usimbaji fiche usiolingana, ilhali usimbaji fiche usiolingana ni salama zaidi. Baadhi ya mifumo hutumia yote mawili — hutumia usimbaji fiche usiolingana kusimba na kushiriki ufunguo linganifu, kisha hutumia ufunguo linganifu kusimba data yote. Hii hufanya kushiriki ufunguo linganifu kati ya mtumaji na mpokeaji kuwa salama zaidi, na huongeza kasi ya kusimba na kusimbua data.

## Linda vifaa vyako vya IoT

Vifaa vya IoT vinaweza kulindwa kwa kutumia usimbaji fiche linganifu au usiolingana. Usimbaji fiche linganifu ni rahisi zaidi, lakini si salama sana.

### Funguo linganifu

Uliposakinisha kifaa chako cha IoT ili kiwasiliane na IoT Hub, ulitumia mfuatano wa muunganisho. Mfano wa mfuatano wa muunganisho ni:

```output
HostName=soil-moisture-sensor.azure-devices.net;DeviceId=soil-moisture-sensor;SharedAccessKey=Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=
```

Mfuatano huu wa muunganisho una sehemu tatu zilizotenganishwa kwa alama za nusukoloni, na kila sehemu ina ufunguo na thamani:

| Ufunguo | Thamani | Maelezo |
| --- | ----- | ----------- |
| HostName | `soil-moisture-sensor.azure-devices.net` | URL ya IoT Hub |
| DeviceId | `soil-moisture-sensor` | Kitambulisho cha kipekee cha kifaa |
| SharedAccessKey | `Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=` | Ufunguo linganifu unaojulikana na kifaa na IoT Hub |

Sehemu ya mwisho ya mfuatano huu wa muunganisho, `SharedAccessKey`, ni ufunguo linganifu unaojulikana na kifaa na IoT Hub. Ufunguo huu hautumwi kamwe kutoka kwenye kifaa kwenda kwenye wingu, wala kutoka kwenye wingu kwenda kwenye kifaa. Badala yake, hutumika kusimba data inayotumwa au kupokewa.

✅ Fanya jaribio. Unadhani nini kitatokea ukibadilisha sehemu ya `SharedAccessKey` ya mfuatano wa muunganisho unapounganisha kifaa chako cha IoT? Jaribu uone.

Kifaa kinapojaribu kuunganishwa kwa mara ya kwanza, hutuma sahihi ya ufikiaji ya pamoja (SAS) tokeni inayojumuisha URL ya IoT Hub, muhuri wa muda ambao sahihi ya ufikiaji itaisha muda wake (kwa kawaida siku 1 kutoka wakati wa sasa), na sahihi. Sahihi hii inajumuisha URL na muda wa kuisha vilivyosimbwa kwa kutumia ufunguo wa ufikiaji wa pamoja kutoka kwenye mfuatano wa muunganisho.

IoT Hub hufumbua sahihi hii kwa kutumia ufunguo wa ufikiaji wa pamoja, na ikiwa thamani iliyofumbuliwa inalingana na URL na muda wa kuisha, kifaa kinaruhusiwa kuunganishwa. Pia huthibitisha kuwa wakati wa sasa ni kabla ya muda wa kuisha, ili kuzuia kifaa hasidi kunasa tokeni ya SAS ya kifaa halisi na kuitumia.

Hii ni njia bora ya kuthibitisha kuwa mtumaji ndiye kifaa sahihi. Kwa kutuma data fulani inayojulikana katika hali iliyofumbuliwa na iliyosimbwa, seva inaweza kuthibitisha kifaa kwa kuhakikisha kuwa inapofumbua data iliyosimbwa, matokeo yanalingana na toleo lililofumbuliwa lililotumwa. Ikiwa zinalingana, basi mtumaji na mpokeaji wote wana ufunguo uleule wa usimbaji fiche linganifu.

> 💁 Kwa sababu ya muda wa kuisha, kifaa chako cha IoT kinahitaji kujua wakati sahihi, ambao kwa kawaida husomwa kutoka kwenye seva ya [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) . Ikiwa wakati si sahihi, muunganisho hautafaulu.

Baada ya kuunganishwa, data yote inayotumwa kutoka kwenye kifaa kwenda kwenye IoT Hub, au kutoka kwenye IoT Hub kwenda kwenye kifaa, itasimbwa kwa kutumia ufunguo wa ufikiaji wa pamoja.

✅ Unadhani nini kitatokea ikiwa vifaa vingi vitashiriki mfuatano uleule wa muunganisho?

> 💁 Ni desturi mbaya ya usalama kuhifadhi ufunguo huu kwenye msimbo. Mdukuzi akipata msimbo wako wa chanzo, anaweza kupata ufunguo wako. Pia ni vigumu zaidi unapotoa msimbo, kwani utahitaji kuusanidi upya kwa ufunguo uliosasishwa kwa kila kifaa. Ni bora kupakia ufunguo huu kutoka kwenye moduli ya usalama wa maunzi — chipu kwenye kifaa cha IoT inayohifadhi thamani zilizosimbwa kwa njia fiche ambazo msimbo wako unaweza kusoma.
>
> Unapojifunza IoT, mara nyingi ni rahisi kuweka ufunguo kwenye msimbo, kama ulivyofanya katika somo lililotangulia, lakini lazima uhakikishe kuwa ufunguo huu hauwekwi kwenye mfumo wa umma wa kudhibiti msimbo wa chanzo.

Vifaa vina funguo 2 na mifuatano 2 ya muunganisho inayolingana. Hii hukuwezesha kubadilisha funguo — yaani, kubadili kutoka ufunguo mmoja hadi mwingine ikiwa wa kwanza utaathiriwa, na kutengeneza upya ufunguo wa kwanza.

### Vyeti vya X.509

Unapotumia usimbaji fiche usiolingana wenye/jozi ya funguo ya umma na ya faragha, unahitaji kumpa ufunguo wako wa umma mtu yeyote anayetaka kukutumia data. Tatizo ni hili: mpokeaji wa ufunguo wako anawezaje kuwa na uhakika kuwa kweli ni ufunguo wako wa umma, na si mtu mwingine anayejifanya kuwa wewe? Badala ya kutoa ufunguo, unaweza kutoa ufunguo wako wa umma ndani ya cheti ambacho kimethibitishwa na mhusika mwingine anayeaminika, kinachoitwa cheti cha X.509.

Vyeti vya X.509 ni hati za kidijitali zilizo na sehemu ya ufunguo wa umma ya/jozi ya funguo ya umma na ya faragha. Kwa kawaida hutolewa na mojawapo ya mashirika kadhaa yanayoaminika yanayoitwa [mamlaka za uthibitishaji](https://wikipedia.org/wiki/Certificate_authority) (CA), na kutiwa saini kidijitali na CA ili kuonyesha kuwa ufunguo ni halali na unatoka kwako. Unakiamini cheti na unaamini kuwa ufunguo wa umma ni wa mtu ambaye cheti kinasema ni wake, kwa sababu unaamini CA, sawa na jinsi unavyoweza kuamini pasipoti au leseni ya udereva kwa sababu unaamini nchi iliyoitoa. Vyeti hugharimu pesa, kwa hiyo unaweza pia 'kujisainia', yaani, kujitengenezea cheti ambacho umekisaini mwenyewe kwa madhumuni ya majaribio.

> 💁 Hupaswi kamwe kutumia cheti kilichojisainiwa mwenyewe katika toleo la matumizi halisi.

Vyeti hivi vina sehemu kadhaa, zikiwemo taarifa za mmiliki wa ufunguo wa umma, maelezo ya CA iliyokitoa, muda wa uhalali wake na ufunguo wa umma wenyewe. Kabla ya kutumia cheti, ni desturi nzuri kukithibitisha kwa kuangalia kuwa kilisainiwa na CA asili.

✅ Unaweza kusoma orodha kamili ya sehemu za cheti katika mafunzo ya [Microsoft ya Kuelewa Vyeti vya Ufunguo wa Umma vya X.509](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-certificates?WT.mc_id=academic-17441-jabenn#certificate-fields)

Unapotumia vyeti vya X.509, mtumaji na mpokeaji wote watakuwa na funguo zao za umma na za faragha, pamoja na vyeti vyao vya X.509 vilivyo na ufunguo wa umma. Kisha hubadilishana vyeti vya X.509 kwa namna fulani, wakitumia funguo za umma za kila mmoja kusimba kwa njia fiche data wanayotuma, na funguo zao za faragha kufumbua data wanayopokea.

![Badala ya kushiriki ufunguo wa umma, unaweza kushiriki cheti. Mtumiaji wa cheti anaweza kuthibitisha kuwa kimetoka kwako kwa kuwasiliana na mamlaka ya vyeti iliyokisaini.](../../../../../translated_images/sw/send-message-certificate.9cc576ac1e46b76e.webp)

Faida moja kubwa ya kutumia vyeti vya X.509 ni kwamba vinaweza kushirikiwa kati ya vifaa. Unaweza kuunda cheti kimoja, kukipakia kwenye IoT Hub na kukitumia kwa vifaa vyako vyote. Kisha kila kifaa kinahitaji tu kujua ufunguo wa faragha ili kufumbua ujumbe kinachopokea kutoka IoT Hub.

Cheti kinachotumiwa na kifaa chako kusimba kwa njia fiche ujumbe kinachotuma kwa IoT Hub hutolewa na Microsoft. Ni cheti kilekile kinachotumiwa na huduma nyingi za Azure, na wakati mwingine hujengwa ndani ya SDK

> 💁 Kumbuka, ufunguo wa umma ni wa umma tu. Ufunguo wa umma wa Azure unaweza kutumika tu kusimba kwa njia fiche data inayotumwa kwa Azure, si kuifumbua, kwa hiyo unaweza kushirikiwa kila mahali, ikiwemo ndani ya msimbo wa chanzo. Kwa mfano, unaweza kuuona katika msimbo wa [chanzo wa Azure IoT C SDK](https://github.com/Azure/azure-iot-sdk-c/blob/master/certs/certs.c).

✅ Kuna istilahi nyingi za kitaalamu zinazohusiana na vyeti vya X.509. Unaweza kusoma ufafanuzi wa baadhi ya istilahi unazoweza kukutana nazo katika [Mwongozo rahisi wa istilahi za vyeti vya X.509](https://techcommunity.microsoft.com/t5/internet-of-things/the-layman-s-guide-to-x-509-certificate-jargon/ba-p/2203540?WT.mc_id=academic-17441-jabenn)

## Tengeneza na utumie cheti cha X.509

Hatua za kutengeneza cheti cha X.509 ni:

1. Unda jozi ya funguo ya umma na/ya faragha. Mojawapo ya algoriti zinazotumiwa sana kutengeneza jozi ya funguo ya umma/na ya faragha inaitwa [Rivest–Shamir–Adleman](https://wikipedia.org/wiki/RSA_(cryptosystem))(RSA).

1. Wasilisha ufunguo wa umma pamoja na data husika ili usainiwe, ama na CA au kwa kujisainia mwenyewe

Azure CLI ina amri za kuunda utambulisho mpya wa kifaa katika IoT Hub, na kutengeneza kiotomatiki jozi ya funguo ya umma/na ya faragha na kuunda cheti kilichojisainiwa mwenyewe.

> 💁 Ikiwa ungependa kuona hatua hizo kwa kina badala ya kutumia Azure CLI, unaweza kuzipata katika mafunzo ya [Kutumia OpenSSL kuunda vyeti vilivyojisainiwa mwenyewe katika nyaraka za Microsoft IoT Hub](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-self-sign?WT.mc_id=academic-17441-jabenn)

### Kazi - unda utambulisho wa kifaa kwa kutumia cheti cha X.509

1. Tekeleza amri ifuatayo ili kusajili utambulisho mpya wa kifaa, huku funguo na vyeti vikitengenezwa kiotomatiki:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor-x509 \
                                      --am x509_thumbprint \
                                      --output-dir . \
                                      --hub-name <hub_name>
    ```

    Badilisha `<hub_name>` kwa jina ulilotumia kwa IoT Hub yako.

    This will create a device with an ID of `soil-moisture-sensor-x509` to distinguish from the device identity you created in the last lesson. This command will also create 2 files in the current directory:

    * `soil-moisture-sensor-x509-key.pem` - this file contains the private key for the device.
    * `soil-moisture-sensor-x509-cert.pem` - this is the X.509 certificate file for the device.

    Keep these files safe! The private key file should not be checked into public source code control.

### Kazi - tumia cheti cha X.509 katika msimbo wa kifaa chako

Fuata mwongozo husika ili kuunganisha kifaa chako cha IoT kwenye wingu kwa kutumia cheti cha X.509:

* [Arduino - Wio Terminal](wio-terminal-x509.md)
* [Kompyuta ya bodi moja - Raspberry Pi/Kifaa pepe cha IoT](single-board-computer-x509.md)

---

## 🚀 Changamoto

Kuna njia nyingi za kuunda, kudhibiti na kufuta huduma za Azure kama vile Resource Groups na IoT Hubs. Njia moja ni kutumia [Azure Portal](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) - kiolesura cha wavuti chenye GUI ya kudhibiti huduma zako za Azure.

Nenda kwenye [portal.azure.com](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) na uchunguze portal hiyo. Jaribu kuona kama unaweza kuunda IoT Hub kupitia portal hiyo, kisha uifute.

**Dokezo** - unapounda huduma kupitia portal, huhitaji kuunda Resource Group mapema; unaweza kuunda moja wakati wa kuunda huduma. Hakikisha umeifuta ukimaliza!

Unaweza kupata nyaraka, mafunzo na miongozo mingi kuhusu Azure Portal katika [nyaraka za Azure portal](https://docs.microsoft.com/azure/azure-portal/?WT.mc_id=academic-17441-jabenn).

## Jaribio la baada ya somo

[Jaribio la baada ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/20)

## Marudio na kujisomea

* Soma kuhusu historia ya kriptografia kwenye [ukurasa wa Historia ya kriptografia kwenye Wikipedia](https://wikipedia.org/wiki/History_of_cryptography).
* Soma kuhusu vyeti vya X.509 kwenye [ukurasa wa X.509 kwenye Wikipedia](https://wikipedia.org/wiki/X.509).

## Kazi ya nyumbani

[Jenga kifaa kipya cha IoT](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->