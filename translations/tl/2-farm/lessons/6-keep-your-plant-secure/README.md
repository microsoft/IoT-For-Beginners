# Panatilihing ligtas ang iyong halaman

![Pangkalahatang sketchnote ng araling ito](../../../../../translated_images/tl/lesson-10.829c86b80b9403bb.webp)

> Sketchnote ni [Nitya Narasimhan](https://github.com/nitya). I-click ang larawan para makita ito nang mas malaki.

## Pagsusulit bago ang aralin

[Pagsusulit bago ang aralin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/19)

## Panimula

Sa mga nakaraang aralin, nakagawa ka ng IoT device para subaybayan ang lupa at naikonekta ito sa cloud. Pero paano kung makontrol ng mga hacker na nagtatrabaho para sa karibal na magsasaka ang iyong mga IoT device? Paano kung magpadala sila ng mataas na reading ng halumigmig ng lupa para hindi madiligan ang iyong mga halaman, o paandarin nila ang sistema ng pandilig mo nang walang tigil, na ikamamatay ng mga halaman dahil sa sobrang dilig at magpapagastos sa iyo nang malaki sa tubig?

Sa araling ito, matututuhan mo ang tungkol sa pag-secure ng mga IoT device. Dahil ito ang huling aralin para sa proyektong ito, matututuhan mo rin kung paano linisin ang mga resource mo sa cloud para mabawasan ang mga posibleng gastos.

Tatalakayin natin sa araling ito ang mga sumusunod:

* [Bakit kailangang i-secure ang mga IoT device?](#why-do-you-need-to-secure-iot-devices)
* [Kriptograpiya](#cryptography)
* [I-secure ang iyong mga IoT device](#secure-your-iot-devices)
* [Gumawa at gumamit ng X.509 certificate](#generate-and-use-an-x.509-certificates)

> 🗑 Ito ang huling aralin sa proyektong ito, kaya pagkatapos mong tapusin ang araling ito at ang takdang-aralin, huwag kalimutang linisin ang mga serbisyo mo sa cloud. Kakailanganin mo ang mga serbisyo para matapos ang takdang-aralin, kaya tiyaking tapusin muna iyon.
>
> Sumangguni sa [gabay sa paglilinis ng iyong proyekto](../../../clean-up.md) kung kailangan mo ng mga tagubilin kung paano ito gawin.

## Bakit kailangang i-secure ang mga IoT device?

Kabilang sa seguridad ng IoT ang pagtitiyak na ang mga inaasahang device lamang ang makakakonekta sa iyong serbisyo ng IoT sa cloud at makapagpapadala rito ng telemetry, at ang serbisyo mo lamang sa cloud ang makapagpapadala ng mga command sa iyong mga device. Maaari ring personal ang datos ng IoT, kabilang ang medikal o pribadong datos, kaya kailangang isaalang-alang ng buong application mo ang seguridad upang hindi mailantad ang datos na ito.

Kung hindi ligtas ang iyong IoT application, may ilang panganib:

* Maaaring magpadala ng maling datos ang isang pekeng device, na magdudulot ng maling pagtugon ng application mo. Halimbawa, maaari itong patuloy na magpadala ng mataas na reading ng halumigmig ng lupa, kaya hindi kailanman bubukas ang sistema mo ng irigasyon at mamamatay ang mga halaman dahil sa kakulangan ng tubig
* Maaaring magbasa ang mga hindi awtorisadong user ng datos mula sa mga IoT device, kabilang ang personal o kritikal na datos ng negosyo
* Maaaring magpadala ng mga command ang mga hacker para kontrolin ang isang device sa paraang maaaring makapinsala sa device o sa nakakonektang hardware
* Sa pagkonekta sa isang IoT device, maaaring gamitin ito ng mga hacker para ma-access ang iba pang network at makapasok sa mga pribadong sistema
* Maaaring ma-access ng mga mapaminsalang user ang personal na datos at gamitin ito para mangikil

Nangyayari ang mga sitwasyong ito sa totoong buhay, at madalas pa. May ilang halimbawang nabanggit sa mga naunang aralin, pero narito pa ang ilan:

* Noong 2018, gumamit ang mga hacker ng bukas na WiFi access point sa thermostat ng aquarium para mapasok ang network ng casino at makapagnakaw ng datos. [The Hacker News - Na-hack ang casino sa pamamagitan ng thermometer ng aquarium na nakakonekta sa Internet](https://thehackernews.com/2018/04/iot-hacking-thermometer.html)
* Noong 2016, nagsagawa ang Mirai Botnet ng denial-of-service attack laban sa Dyn, isang Internet service provider, at pinabagsak ang malalaking bahagi ng Internet. Gumamit ang botnet na ito ng malware para kumonekta sa mga IoT device gaya ng mga DVR at camera na gumagamit ng mga default na username at password, at mula roon ay inilunsad nito ang pag-atake. [The Guardian - Ang DDoS attack na gumambala sa Internet ang pinakamalaki sa uri nito sa kasaysayan, ayon sa mga eksperto](https://www.theguardian.com/technology/2016/oct/26/ddos-attack-dyn-mirai-botnet)
* May database ang Spiral Toys ng mga user ng mga nakakonektang laruan nitong CloudPets na bukas sa publiko sa Internet. [Troy Hunt - Nailantad at hiningan ng pantubos ang datos mula sa mga konektadong teddy bear na CloudPets, kaya nalantad ang mga voice message ng mga bata](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/).
* Tinag ng Strava ang mga runner na nadaanan mo at ipinakita ang mga ruta nila, kaya mabisang naipakita sa mga estranghero kung saan ka nakatira. [Kim Komndo - Maaaring magturo ang fitness app sa isang estranghero ng direkta papunta sa bahay mo — baguhin ang setting na ito](https://www.komando.com/security-privacy/strava-fitness-app-privacy/755349/).

✅ Magsaliksik: Maghanap ng iba pang halimbawa ng mga IoT hack at paglabag sa datos ng IoT, lalo na sa mga personal na gamit gaya ng mga toothbrush o timbangan na nakakonekta sa Internet. Pag-isipan ang maaaring maging epekto ng mga hack na ito sa mga biktima o customer.

> 💁 Napakalawak na paksa ng seguridad, at ilang pangunahing konsepto lamang tungkol sa pagkonekta ng iyong device sa cloud ang tatalakayin sa araling ito. Hindi kasama rito ang iba pang paksa gaya ng pagsubaybay sa mga pagbabago ng datos habang ipinapadala, direktang pagha-hack sa mga device, o pagbabago sa mga configuration ng device. Napakalaking banta ang pagha-hack sa IoT kaya nakabuo ng mga tool gaya ng [Azure Defender for IoT](https://azure.microsoft.com/services/azure-defender-for-iot/?WT.mc_id=academic-17441-jabenn) Ang mga tool na ito ay katulad ng mga antivirus at panseguridad na tool na maaaring mayroon ka sa computer mo, pero idinisenyo ang mga ito para sa maliliit at mabababang-konsumo ng kuryenteng IoT device.

## Kriptograpiya

Kapag kumokonekta ang isang device sa serbisyo ng IoT, gumagamit ito ng ID para makilala ang sarili nito. Ang problema, maaaring kopyahin ang ID na ito — maaaring mag-set up ang isang hacker ng mapaminsalang device na gumagamit ng parehong ID ng totoong device pero nagpapadala ng huwad na datos.

![Maaaring gumamit ng iisang ID ang parehong lehitimo at mapaminsalang mga device para magpadala ng telemetry](../../../../../translated_images/tl/iot-device-and-hacked-device-connecting.e0671675df74d6d9.webp)

Malulutas ito sa pamamagitan ng pag-convert sa ipinapadalang datos tungo sa isang nakalihim na format, gamit ang isang uri ng value na alam lamang ng device at ng cloud para ikubli ang datos. Ang prosesong ito ay tinatawag na *pag-encrypt*, at ang value na ginagamit para i-encrypt ang datos ay tinatawag na *susi sa pag-encrypt*.

![Kung gagamit ng pag-encrypt, mga naka-encrypt na mensahe lamang ang tatanggapin; tatanggihan ang iba](../../../../../translated_images/tl/iot-device-and-hacked-device-connecting-encryption.5941aff601fc978f.webp)

Maaari namang ibalik ng serbisyo sa cloud ang datos sa nababasang format sa pamamagitan ng prosesong tinatawag na *pag-decrypt*, gamit ang alinman sa parehong susi sa pag-encrypt o isang *susi sa pag-decrypt*. Kung hindi ma-decrypt ng susi ang naka-encrypt na mensahe, na-hack ang device at tatanggihan ang mensahe.

Ang teknik sa pag-encrypt at pag-decrypt ay tinatawag na *kriptograpiya*.

### Sinaunang kriptograpiya

Ang pinakamaagang mga uri ng kriptograpiya ay mga substitution cipher, na nagsimula 3,500 taon na ang nakalipas. Pinapalitan ng mga substitution cipher ang isang titik ng ibang titik. Halimbawa, ang [Caesar cipher](https://wikipedia.org/wiki/Caesar_cipher) ay nagpapalipat-lipat sa alpabeto nang itinakdang bilang ng posisyon; tanging ang nagpadala ng naka-encrypt na mensahe at ang nilalayong tatanggap nito ang nakaaalam kung ilang titik ang dapat ilipat.

Ang [Vigenère cipher](https://wikipedia.org/wiki/Vigenère_cipher) ay nagpalawak pa rito sa pamamagitan ng paggamit ng mga salita para i-encrypt ang teksto, kaya magkakaiba ang bilang ng posisyong inililipat para sa bawat titik sa orihinal na teksto, sa halip na laging ilipat ang mga ito nang pare-parehong bilang ng titik.

Ginamit ang kriptograpiya sa maraming layunin, gaya ng pagprotekta sa resipe ng glaze ng mga magpapalayok sa sinaunang Mesopotamia, pagsulat ng mga lihim na liham-pag-ibig sa India, o pagtatago ng mga mahiwagang orasyon ng sinaunang Ehipto.

### Makabagong kriptograpiya

Mas makabago at mas sopistikado ang kriptograpiya ngayon, kaya mas mahirap itong basagin kaysa sa mga naunang pamamaraan. Gumagamit ang makabagong kriptograpiya ng masalimuot na matematika para i-encrypt ang datos, at napakarami ng posibleng susi kaya hindi praktikal ang mga brute-force attack.

Maraming iba't ibang gamit ang kriptograpiya para sa ligtas na komunikasyon. Kung binabasa mo ang pahinang ito sa GitHub, maaaring mapansin mong nagsisimula sa *HTTPS*, ang address ng website, na nangangahulugang naka-encrypt ang komunikasyon sa pagitan ng browser mo at ng mga web server ng GitHub. Kung may makakabasa sa trapiko sa Internet na dumadaloy sa pagitan ng browser mo at ng GitHub, hindi nila mababasa ang datos dahil naka-encrypt ito. Maaari ring i-encrypt ng computer mo ang lahat ng datos sa hard drive nito, kaya kung may magnakaw nito, hindi nila mababasa ang alinman sa datos mo nang wala ang password mo.

> 🎓 Ang ibig sabihin ng HTTPS ay HyperText Transfer Protocol **Secure**

Sa kasamaang-palad, hindi lahat ay ligtas. Walang seguridad ang ilang device, ang iba naman ay gumagamit ng mga susi na madaling basagin, at kung minsan, iisang susi ang ginagamit ng lahat ng device na magkakapareho ang uri. May mga ulat tungkol sa napakapersonal na mga IoT device na iisa ang password para kumonekta sa mga ito sa WiFi o Bluetooth. Kung makakakonekta ka sa sarili mong device, makakakonekta ka rin sa device ng iba. Kapag nakakonekta ka na, maaari mong ma-access ang ilang pribadong datos o kontrolin ang kanilang device.

> 💁 Sa kabila ng pagiging masalimuot ng makabagong kriptograpiya at ng mga pahayag na maaaring abutin ng bilyun-bilyong taon bago mabasag ang pag-encrypt, nagbukas ang pag-usbong ng quantum computing ng posibilidad na mabasag ang lahat ng kilalang paraan ng pag-encrypt sa napakaikling panahon!

### Mga simetriko at asimetrikong susi

May dalawang uri ng pag-encrypt — simetriko at asimetriko.

**Simetriko** ang pag-encrypt ay gumagamit ng iisang susi para i-encrypt at i-decrypt ang datos. Kailangang malaman ng nagpadala at ng tatanggap ang iisang susi. Ito ang hindi gaanong ligtas na uri, dahil kailangang maibahagi ang susi sa kung anong paraan. Para makapagpadala ng naka-encrypt na mensahe ang nagpadala sa tatanggap, maaaring kailangan munang ipadala ng nagpadala sa tatanggap ang susi.

![Gumagamit ang pag-encrypt gamit ang simetrikong susi ng iisang susi para i-encrypt at i-decrypt ang isang mensahe](../../../../../translated_images/tl/send-message-symmetric-key.a2e8ad0d495896ff.webp)

Kung manakaw ang susi habang ipinapadala, o ma-hack ang nagpadala o tatanggap at makita ang susi, maaaring mabasag ang pag-encrypt.

![Ligtas lamang ang pag-encrypt gamit ang simetrikong susi kung hindi makuha ng hacker ang susi — kung makuha nila ito, maaari nilang harangin at i-decrypt ang mensahe](../../../../../translated_images/tl/send-message-symmetric-key-hacker.e7cb53db1707adfb.webp)

**Asimetriko** ang pag-encrypt ay gumagamit ng 2 susi — isang susi sa pag-encrypt at isang susi sa pag-decrypt, na tinatawag na pampubliko/at pribadong pares ng susi. Ginagamit ang pampublikong susi para i-encrypt ang mensahe, pero hindi ito magagamit para i-decrypt ito; ginagamit ang pribadong susi para i-decrypt ang mensahe, pero hindi ito magagamit para i-encrypt ito.

![Gumagamit ang asimetrikong pag-encrypt ng magkaibang susi para mag-encrypt at mag-decrypt. Ipinadadala ang susi sa pag-encrypt sa sinumang magpapadala ng mensahe para ma-encrypt nila ito bago ipadala sa tatanggap na may hawak ng mga susi](../../../../../translated_images/tl/send-message-asymmetric.7abe327c62615b8c.webp)

Ibinabahagi ng tatanggap ang pampublikong susi niya, at ginagamit ito ng nagpadala para i-encrypt ang mensahe. Pagkapadala ng mensahe, dine-decrypt ito ng tatanggap gamit ang pribadong susi niya. Mas ligtas ang asimetrikong pag-encrypt dahil pribado at hindi ibinabahagi ng tatanggap ang pribadong susi. Maaaring makuha ng sinuman ang pampublikong susi dahil magagamit lamang ito para mag-encrypt ng mga mensahe.

Mas mabilis ang simetrikong pag-encrypt kaysa sa asimetrikong pag-encrypt, pero mas ligtas naman ang asimetriko. May mga sistemang gumagamit ng dalawa — gumagamit ng asimetrikong pag-encrypt para i-encrypt at ibahagi ang simetrikong susi, at pagkatapos ay ginagamit ang simetrikong susi para i-encrypt ang lahat ng datos. Sa ganitong paraan, mas ligtas na naibabahagi ang simetrikong susi ng nagpadala at tatanggap, at mas mabilis ang pag-encrypt at pag-decrypt ng datos.

## I-secure ang iyong mga IoT device

Maaaring i-secure ang mga IoT device gamit ang simetriko o asimetrikong pag-encrypt. Mas madali ang simetriko, pero hindi ito gaanong ligtas.

### Mga simetrikong susi

Noong ise-set up mo ang iyong IoT device para makipag-ugnayan sa IoT Hub, gumamit ka ng connection string. Narito ang halimbawang connection string:

```output
HostName=soil-moisture-sensor.azure-devices.net;DeviceId=soil-moisture-sensor;SharedAccessKey=Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=
```

Binubuo ang connection string na ito ng tatlong bahaging pinaghihiwalay ng mga tuldok-kuwit; bawat bahagi ay may susi at value:

| Susi | Value | Paglalarawan |
| --- | ----- | ----------- |
| HostName | `soil-moisture-sensor.azure-devices.net` | Ang URL ng IoT Hub |
| DeviceId | `soil-moisture-sensor` | Ang natatanging ID ng device |
| SharedAccessKey | `Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=` | Isang simetrikong susi na alam ng device at ng IoT Hub |

Ang huling bahagi ng connection string na ito, ang `SharedAccessKey`, ang simetrikong susi na alam ng device at ng IoT Hub. Hindi kailanman ipinadadala ang susi mula sa device papunta sa cloud, o mula sa cloud papunta sa device. Sa halip, ginagamit ito para i-encrypt ang ipinapadala o natatanggap na datos.

✅ Magsagawa ng eksperimento. Ano sa palagay mo ang mangyayari kung papalitan mo ang bahaging `SharedAccessKey` ng connection string kapag ikinokonekta ang iyong IoT device? Subukan mo.

Sa unang pagtatangkang kumonekta ng device, nagpapadala ito ng shared access signature (SAS) token na binubuo ng URL ng IoT Hub, timestamp kung kailan mag-e-expire ang access signature (karaniwan ay 1 araw mula sa kasalukuyang oras), at isang signature. Binubuo ang signature na ito ng URL at oras ng pag-expire na naka-encrypt gamit ang shared access key mula sa connection string.

Dini-decrypt ng IoT Hub ang signature na ito gamit ang shared access key, at kung tumutugma ang na-decrypt na value sa URL at oras ng pag-expire, pinapayagan ang device na kumonekta. Tinitiyak din nito na hindi pa lumilipas ang oras ng pag-expire, upang hindi makuha ng mapaminsalang device ang SAS token ng totoong device at magamit ito.

Isa itong mahusay na paraan para tiyaking ang tamang device ang nagpapadala. Sa pagpapadala ng ilang kilalang datos sa anyong naka-decrypt at naka-encrypt, mabe-verify ng server ang device sa pamamagitan ng pagtitiyak na kapag dinecrypt nito ang naka-encrypt na datos, tumutugma ang resulta sa ipinadalang naka-decrypt na bersyon. Kung magkatugma ang mga ito, iisa ang simetrikong susi sa pag-encrypt na taglay ng nagpadala at ng tatanggap.

> 💁 Dahil may oras ng pag-expire, kailangang malaman ng IoT device mo ang tamang oras, na karaniwang kinukuha mula sa isang [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) server. Kung hindi tama ang oras, mabibigo ang koneksyon.

Pagkatapos kumonekta, ie-encrypt gamit ang shared access key ang lahat ng datos na ipinapadala mula sa device papunta sa IoT Hub o mula sa IoT Hub papunta sa device.

✅ Ano sa palagay mo ang mangyayari kung iisang connection string ang gagamitin ng maraming device?

> 💁 Hindi magandang kasanayan sa seguridad ang pag-iimbak ng susi na ito sa code. Kung makuha ng hacker ang iyong source code, makukuha rin niya ang iyong susi. Mas mahirap din kapag naglalabas ng code dahil kakailanganin mong i-compile itong muli gamit ang na-update na susi para sa bawat device. Mas mainam na kunin ang susi mula sa isang hardware security module—isang chip sa IoT device na nag-iimbak ng mga naka-encrypt na value na mababasa ng iyong code.
>
> Kapag nag-aaral ng IoT, kadalasan ay mas madaling ilagay ang susi sa code, gaya ng ginawa mo sa isang naunang aralin, pero tiyaking hindi mo ito isasama sa pampublikong source code control.

May 2 susi ang mga device, at may 2 katumbas na connection string. Dahil dito, maaari mong palitan ang mga susi—ibig sabihin, lumipat mula sa isang susi patungo sa isa pa kung makompromiso ang una, at buuing muli ang unang susi.

### Mga X.509 certificate

Kapag gumagamit ka ng asymmetric encryption na may pampubliko/at pribadong pares ng susi, kailangan mong ibigay ang iyong pampublikong susi sa sinumang gustong magpadala sa iyo ng data. Ang problema, paano matitiyak ng tatanggap na talagang sa iyo ang susi, at hindi ito mula sa ibang nagpapanggap na ikaw? Sa halip na magbigay ng susi, maaari mong ibigay ang iyong pampublikong susi sa loob ng isang certificate na pinatunayan ng isang pinagkakatiwalaang ikatlong partido, na tinatawag na X.509 certificate.

Ang mga X.509 certificate ay mga digital na dokumentong naglalaman ng pampublikong bahagi ng pares ng susi na pampubliko/at pribado. Karaniwang inilalabas ang mga ito ng isa sa ilang pinagkakatiwalaang organisasyong tinatawag na [mga awtoridad sa sertipikasyon](https://wikipedia.org/wiki/Certificate_authority) (CA), at nilalagdaan nang digital ng CA upang ipakitang wasto ang susi at nagmula ito sa iyo. Pinagkakatiwalaan mo ang certificate at na nagmula ang pampublikong susi sa taong sinasabi ng certificate, dahil pinagkakatiwalaan mo ang CA—gaya ng pagtitiwala mo sa pasaporte o lisensya sa pagmamaneho dahil pinagkakatiwalaan mo ang bansang nag-isyu nito. May bayad ang mga certificate, kaya maaari ka ring gumawa ng “self-signed” certificate, ibig sabihin, ikaw mismo ang gagawa at lalagda rito, para sa mga layunin ng pagsubok.

> 💁 Huwag na huwag gagamit ng self-signed certificate para sa release na gagamitin sa produksyon.

May ilang field ang mga certificate na ito, kabilang ang kung kanino nagmula ang pampublikong susi, ang mga detalye ng CA na nag-isyu nito, kung gaano ito katagal wasto, at ang mismong pampublikong susi. Bago gumamit ng certificate, magandang kasanayan na tiyakin ang pagiging wasto nito sa pamamagitan ng pagsuri kung nilagdaan ito ng orihinal na CA.

✅ Mababasa mo ang buong listahan ng mga field sa certificate sa [tutorial ng Microsoft na Pag-unawa sa mga X.509 Public Key Certificate](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-certificates?WT.mc_id=academic-17441-jabenn#certificate-fields)

Kapag gumagamit ng mga X.509 certificate, kapwa magkakaroon ang nagpadala at ang tatanggap ng sarili nilang pampubliko at pribadong susi, gayundin ng mga X.509 certificate na naglalaman ng pampublikong susi. Pagkatapos, nagpapalitan sila ng mga X.509 certificate sa anumang paraan, at ginagamit ang pampublikong susi ng isa't isa para i-encrypt ang data na ipinapadala nila, at ang sarili nilang pribadong susi para i-decrypt ang data na natatanggap nila.

![Sa halip na magbahagi ng pampublikong susi, maaari kang magbahagi ng certificate. Matitiyak ng gagamit ng certificate na nagmula ito sa iyo sa pamamagitan ng pagkumpirma nito sa awtoridad sa sertipikasyon na lumagda rito.](../../../../../translated_images/tl/send-message-certificate.9cc576ac1e46b76e.webp)

Isang malaking bentahe ng paggamit ng mga X.509 certificate ay maaari itong ibahagi sa iba't ibang device. Maaari kang gumawa ng isang certificate, i-upload ito sa IoT Hub, at gamitin ito para sa lahat ng device mo. Kailangan lang malaman ng bawat device ang pribadong susi para ma-decrypt ang mga mensaheng natatanggap nito mula sa IoT Hub.

Inilalathala ng Microsoft ang certificate na ginagamit ng iyong device para i-encrypt ang mga mensaheng ipinapadala nito sa IoT Hub. Ito rin ang certificate na ginagamit ng maraming serbisyo ng Azure, at kung minsan ay nakapaloob ito sa mga SDK

> 💁 Tandaan, pampubliko nga ang isang pampublikong susi. Magagamit lang ang pampublikong susi ng Azure para i-encrypt ang data na ipinapadala sa Azure, hindi para i-decrypt ito, kaya maaari itong ibahagi kahit saan, kabilang sa source code. Halimbawa, makikita mo ito sa [source code ng Azure IoT C SDK](https://github.com/Azure/azure-iot-sdk-c/blob/master/certs/certs.c).

✅ Maraming jargon na ginagamit sa mga X.509 certificate. Mababasa mo ang mga kahulugan ng ilan sa mga terminong maaari mong makita sa [Gabay para sa karaniwang mambabasa sa jargon ng X.509 certificate](https://techcommunity.microsoft.com/t5/internet-of-things/the-layman-s-guide-to-x-509-certificate-jargon/ba-p/2203540?WT.mc_id=academic-17441-jabenn)

## Gumawa at gumamit ng X.509 certificate

Ang mga hakbang sa paggawa ng X.509 certificate ay:

1. Gumawa ng pares ng susi na pampubliko/at pribado. Isa sa mga pinakaginagamit na algorithm para gumawa ng pares ng susi na pampubliko/at pribado ay tinatawag na [Rivest–Shamir–Adleman](https://wikipedia.org/wiki/RSA_(cryptosystem))(RSA).

1. Isumite ang pampublikong susi kasama ang kaugnay na data para malagdaan ito ng CA o para lagdaan mo ito mismo

May mga command ang Azure CLI para gumawa ng bagong device identity sa IoT Hub, at awtomatikong bumuo ng pares ng susi na pampubliko/at pribado, pati ng self-signed certificate.

> 💁 Kung gusto mong makita nang detalyado ang mga hakbang sa halip na gamitin ang Azure CLI, mahahanap mo ang mga ito sa [tutorial na Paggamit ng OpenSSL para gumawa ng mga self-signed certificate sa dokumentasyon ng Microsoft IoT Hub](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-self-sign?WT.mc_id=academic-17441-jabenn)

### Gawain - gumawa ng device identity gamit ang X.509 certificate

1. Patakbuhin ang sumusunod na command para irehistro ang bagong device identity at awtomatikong buuin ang mga susi at certificate:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor-x509 \
                                      --am x509_thumbprint \
                                      --output-dir . \
                                      --hub-name <hub_name>
    ```

    Palitan ang `<hub_name>` ng pangalang ginamit mo para sa iyong IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor-x509` to distinguish from the device identity you created in the last lesson. This command will also create 2 files in the current directory:

    * `soil-moisture-sensor-x509-key.pem` - this file contains the private key for the device.
    * `soil-moisture-sensor-x509-cert.pem` - this is the X.509 certificate file for the device.

    Keep these files safe! The private key file should not be checked into public source code control.

### Gawain - gamitin ang X.509 certificate sa code ng iyong device

Sundin ang naaangkop na gabay para ikonekta ang iyong IoT device sa cloud gamit ang X.509 certificate:

* [Arduino - Wio Terminal](wio-terminal-x509.md)
* [Single-board computer - Raspberry Pi/Virtual na IoT device](single-board-computer-x509.md)

---

## 🚀 Hamon

Maraming paraan para gumawa, mamahala, at magtanggal ng mga serbisyo ng Azure gaya ng Resource Group at IoT Hub. Ang isang paraan ay ang [Azure Portal](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) - isang web-based na interface na nagbibigay ng GUI para mamahala ng mga serbisyo mo sa Azure.

Pumunta sa [portal.azure.com](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) at siyasatin ang portal. Tingnan kung makakagawa ka ng IoT Hub gamit ang portal, at pagkatapos ay tanggalin ito.

**Pahiwatig** - kapag gumagawa ng mga serbisyo sa portal, hindi mo kailangang gumawa muna ng Resource Group; maaari itong gawin habang ginagawa mo ang serbisyo. Tiyaking tatanggalin mo ito kapag tapos ka na!

Marami kang makikitang dokumentasyon, tutorial, at gabay tungkol sa Azure Portal sa [dokumentasyon ng Azure portal](https://docs.microsoft.com/azure/azure-portal/?WT.mc_id=academic-17441-jabenn).

## Pagsusulit pagkatapos ng leksiyon

[Pagsusulit pagkatapos ng leksiyon](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/20)

## Pagbabalik-aral at Sariling Pag-aaral

* Magbasa tungkol sa kasaysayan ng kriptograpiya sa [pahina ng Wikipedia tungkol sa kasaysayan ng kriptograpiya](https://wikipedia.org/wiki/History_of_cryptography).
* Magbasa tungkol sa mga X.509 certificate sa [pahina ng Wikipedia tungkol sa X.509](https://wikipedia.org/wiki/X.509).

## Takdang-aralin

[Bumuo ng bagong IoT device](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->