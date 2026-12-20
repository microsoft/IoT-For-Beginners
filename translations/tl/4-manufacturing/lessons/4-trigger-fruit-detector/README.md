# Mag-trigger ng pagtukoy sa kalidad ng prutas gamit ang sensor

![Pangkalahatang-ideya ng araling ito sa anyong sketchnote](../../../../../translated_images/tl/lesson-18.92c32ed1d354caa5.webp)

> Sketchnote ni [Nitya Narasimhan](https://github.com/nitya). I-click ang larawan para makita ito nang mas malaki.

## Pagsusulit bago ang aralin

[Pagsusulit bago ang aralin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/35)

## Panimula

Hindi lang iisang device na kumukuha ng data at nagpapadala nito sa cloud ang isang IoT application. Mas madalas, binubuo ito ng maraming device na nagtutulungan upang kumuha ng data mula sa pisikal na mundo gamit ang mga sensor, gumawa ng mga pagpapasya batay sa data na iyon, at makipag-ugnayan muli sa pisikal na mundo sa pamamagitan ng mga actuator o visualization.

Sa araling ito, higit mong matututuhan ang tungkol sa pagdidisenyo ng mga kumplikadong IoT application, pagsasama ng maraming sensor at cloud service para suriin at mag-imbak ng data, at pagpapakita ng tugon sa pamamagitan ng actuator. Matututuhan mo kung paano magdisenyo ng prototype ng sistema para sa pagkontrol sa kalidad ng prutas, kabilang ang paggamit ng mga proximity sensor para mag-trigger ng IoT application at ang magiging arkitektura ng prototype na ito.

Tatalakayin natin sa araling ito ang:

* [Pagdidisenyo ng mga kumplikadong IoT application](#architect-complex-iot-applications)
* [Pagdidisenyo ng sistema para sa pagkontrol sa kalidad ng prutas](#design-a-fruit-quality-control-system)
* [Pag-trigger ng pagsusuri sa kalidad ng prutas gamit ang sensor](#trigger-fruit-quality-checking-from-a-sensor)
* [Data na ginagamit para sa tagatukoy ng kalidad ng prutas](#data-used-for-a-fruit-quality-detector)
* [Paggamit ng mga device ng developer para gayahin ang maraming IoT device](#using-developer-devices-to-simulate-multiple-iot-devices)
* [Paglipat sa produksiyon](#moving-to-production)

> 🗑 Ito ang huling aralin sa proyektong ito, kaya pagkatapos makumpleto ang araling ito at ang takdang-aralin, huwag kalimutang linisin ang iyong mga cloud service. Kakailanganin mo ang mga service para makumpleto ang takdang-aralin, kaya tiyaking tapusin muna iyon.
>
> Sumangguni sa [gabay sa paglilinis ng iyong proyekto](../../../clean-up.md) kung kailangan mo ng mga tagubilin kung paano ito gawin.

## Pagdidisenyo ng mga kumplikadong IoT application

Binubuo ang mga IoT application ng maraming bahagi. Kabilang dito ang iba't ibang bagay at iba't ibang serbisyo sa internet.

Mailalarawan ang mga IoT application bilang *mga bagay* (mga device) na nagpapadala ng data na lumilikha ng *mga kabatiran*. Ang mga *kabatirang ito* ay lumilikha ng *mga pagkilos* upang mapahusay ang isang negosyo o proseso. Halimbawa nito ang isang makina (ang bagay) na nagpapadala ng data tungkol sa temperatura. Ginagamit ang data na ito para tasahin kung gumagana ang makina ayon sa inaasahan (ang kabatiran). Ginagamit ang kabatiran upang maagap na bigyang-priyoridad ang iskedyul ng pagpapanatili ng makina (ang pagkilos).

* Iba't ibang bahagi ng data ang kinokolekta ng iba't ibang bagay.
* Nagbibigay ang mga IoT service ng mga kabatiran mula sa data na iyon, at kung minsan ay dinaragdagan ito ng data mula sa iba pang pinagmumulan.
* Nagbibigay-daan ang mga kabatirang ito sa mga pagkilos, kabilang ang pagkontrol sa mga actuator sa mga device o pagpapakita ng data.

### Sanggunian na arkitektura ng IoT

![Sanggunian na arkitektura ng IoT](../../../../../translated_images/tl/iot-reference-architecture.2278b98b55c6d4e8.webp)

Ipinapakita ng diagram sa itaas ang isang sanggunian na arkitektura ng IoT.

> 🎓 Ang isang *sanggunian na arkitektura* ay halimbawang arkitektura na magagamit mong sanggunian kapag nagdidisenyo ng mga bagong sistema. Sa kasong ito, kung gagawa ka ng bagong IoT system, maaari mong sundin ang sanggunian na arkitektura at palitan ang mga device at service nito ng sarili mong mga angkop na device at service.

* **Mga bagay** ay mga device na kumukuha ng data mula sa mga sensor at posibleng nakikipag-ugnayan sa mga edge service upang bigyang-kahulugan ang data na iyon, gaya ng mga image classifier para bigyang-kahulugan ang data ng larawan. Ipinapadala ang data mula sa mga device sa isang IoT service.
* **Nagmumula ang mga kabatiran** sa mga serverless application o sa analytics na isinasagawa sa nakaimbak na data.
* **Maaaring kabilang sa mga pagkilos** ang mga command na ipinapadala sa mga device o ang pagpapakita ng data upang makapagpasya ang mga tao.

![Sanggunian na arkitektura ng IoT](../../../../../translated_images/tl/iot-reference-architecture-azure.0b8d2161af924cb1.webp)

Ipinapakita ng diagram sa itaas ang ilan sa mga component at service na natalakay sa mga araling ito at kung paano nagkakaugnay ang mga ito sa isang sanggunian na arkitektura ng IoT.

* **Mga bagay** — sumulat ka ng code para sa mga device upang kumuha ng data mula sa mga sensor at magsuri ng mga larawan gamit ang Custom Vision na tumatakbo kapwa sa cloud at sa isang edge device. Ipinadala ang data na ito sa IoT Hub.
* **Mga kabatiran** — gumamit ka ng Azure Functions upang tumugon sa mga mensaheng ipinadala sa IoT Hub, at nag-imbak ka ng data sa Azure Storage para masuri sa ibang pagkakataon.
* **Mga pagkilos** — kinontrol mo ang mga actuator batay sa mga pagpapasyang ginawa sa cloud at mga command na ipinadala sa mga device, at ipinakita mo ang data gamit ang Azure Maps.


✅ Pag-isipan ang iba pang IoT device na nagamit mo, gaya ng mga smart home appliance. Ano ang mga bagay, kabatiran, at pagkilos na kasama sa device na iyon at sa software nito?

Maaaring palakihin o paliitin ang ganitong padron ayon sa pangangailangan mo, sa pamamagitan ng pagdaragdag ng mga device at service.

### Data at seguridad

Habang binubuo mo ang arkitektura ng iyong sistema, palagi mong kailangang isaalang-alang ang data at seguridad.

* Anong data ang ipinapadala at tinatanggap ng iyong device?
* Paano dapat tiyakin ang seguridad at protektahan ang data na iyon?
* Paano dapat kontrolin ang pag-access sa device at sa cloud service?

✅ Pag-isipan ang seguridad ng data ng alinman sa mga IoT device na pag-aari mo. Gaano karami sa data na iyon ang personal at dapat panatilihing pribado, habang ipinapadala man o iniimbak? Anong data ang hindi dapat iimbak?

## Pagdidisenyo ng sistema para sa pagkontrol sa kalidad ng prutas

Gamitin natin ngayon ang ideyang ito tungkol sa mga bagay, kabatiran, at pagkilos sa ating tagatukoy ng kalidad ng prutas upang magdisenyo ng mas malawak na end-to-end na application.

Ipagpalagay na inatasan kang gumawa ng tagatukoy ng kalidad ng prutas para gamitin sa isang planta ng pagproseso. Dumadaan ang mga prutas sa isang conveyor belt, kung saan kasalukuyang gumugugol ng oras ang mga empleyado sa manu-manong pagsusuri sa mga ito at pag-aalis sa bawat hilaw na prutas pagdating nito. Nais ng may-ari ng planta na magkaroon ng awtomatikong sistema upang mabawasan ang mga gastos.

✅ Isa sa mga kalakarang kasabay ng pag-usbong ng IoT (at ng teknolohiya sa pangkalahatan) ay ang pagpapalit sa mga trabahong mano-mano ng mga makina. Magsaliksik: Ilang trabaho ang tinatayang mawawala dahil sa IoT? Ilang bagong trabaho ang malilikha sa paggawa ng mga IoT device?

Kailangan mong gumawa ng sistemang tutukoy sa prutas pagdating nito sa conveyor belt, kukunan ito ng larawan, at susuriin gamit ang AI model na tumatakbo sa edge. Ipapadala ang mga resulta sa cloud para maiimbak, at kung hilaw ang prutas, magbibigay ng abiso upang maalis ito.

|   |   |
| - | - |
| **Mga bagay** | Tagatukoy sa prutas na dumarating sa conveyor belt<br>Kamera para kunan ng larawan at uriin ang prutas<br>Edge device na nagpapatakbo sa classifier<br>Device na mag-aabiso tungkol sa hilaw na prutas |
| **Mga kabatiran** | Pagpapasyang suriin kung hinog na ang prutas<br>Pag-iimbak ng mga resulta ng pag-uuri ayon sa pagkahinog<br>Pagtukoy kung kailangang magbigay ng alerto tungkol sa hilaw na prutas |
| **Mga pagkilos** | Pagpapadala ng command sa isang device upang kunan ng larawan ang prutas at suriin ito gamit ang image classifier<br>Pagpapadala ng command sa isang device upang magbigay ng alertong hilaw ang prutas |

### Pagbuo ng prototype ng iyong application

![Sanggunian na arkitektura ng IoT para sa pagsusuri ng kalidad ng prutas](../../../../../translated_images/tl/iot-reference-architecture-fruit-quality.cc705f121c3b6fa7.webp)

Ipinapakita ng diagram sa itaas ang sanggunian na arkitektura para sa prototype application na ito.

* Tinutukoy ng IoT device na may proximity sensor ang pagdating ng prutas. Nagpapadala ito ng mensahe sa cloud upang ipaalam na may natukoy na prutas.
* Nagpapadala ang isang serverless application sa cloud ng command sa isa pang device upang kumuha ng larawan at uriin ito.
* Kumukuha ng larawan ang IoT device na may kamera at ipinapadala ito sa image classifier na tumatakbo sa edge. Pagkatapos, ipinapadala ang mga resulta sa cloud.
* Iniimbak ng isang serverless application sa cloud ang impormasyong ito upang masuri sa ibang pagkakataon at malaman kung ilang porsiyento ng prutas ang hilaw. Kung hilaw ang prutas, nagpapadala ito ng command sa isa pang IoT device upang abisuhan ang mga manggagawa sa pabrika sa pamamagitan ng LED.

> 💁 Maaaring ipatupad ang buong IoT application na ito bilang iisang device, na may nakapaloob na lohika para simulan ang pag-uuri ng larawan at kontrolin ang LED. Maaari itong gumamit ng IoT Hub para lang subaybayan ang bilang ng mga natukoy na hilaw na prutas at i-configure ang device. Pinalawak ito sa araling ito upang maipakita ang mga konsepto para sa malakihang IoT application.

Para sa prototype, ipatutupad mo ang lahat ng ito sa iisang device. Kung gumagamit ka ng microcontroller, gagamit ka ng hiwalay na edge device para patakbuhin ang image classifier. Natutuhan mo na ang karamihan sa mga kakailanganin mo para magawa ito.

## Pag-trigger ng pagsusuri sa kalidad ng prutas gamit ang sensor

Kailangan ng IoT device ng isang uri ng trigger upang ipahiwatig kung handa nang uriin ang prutas. Isang paraan para mag-trigger nito ay sukatin kung kailan nasa tamang lokasyon ang prutas sa conveyor belt, sa pamamagitan ng pagsukat sa distansya nito mula sa isang sensor.

![Nagpapadala ang mga proximity sensor ng mga sinag ng laser sa mga bagay gaya ng saging at sinusukat kung gaano katagal bago bumalik ang sinag](../../../../../translated_images/tl/proximity-sensor.f5cd752c77fb62fe.webp)

Maaaring gamitin ang mga proximity sensor upang sukatin ang distansya mula sa sensor papunta sa isang bagay. Karaniwan silang nagpapadala ng sinag ng electromagnetic radiation, gaya ng sinag ng laser o infrared na liwanag, at pagkatapos ay tinutukoy ang radiation na tumalbog mula sa isang bagay. Magagamit ang tagal sa pagitan ng pagpapadala ng sinag ng laser at pagbalik ng signal upang kalkulahin ang distansya mula sa sensor.

> 💁 Malamang na nakagamit ka na ng mga proximity sensor nang hindi mo namamalayan. Pinapatay ng karamihan sa mga smartphone ang screen kapag inilapit mo ang mga ito sa tainga mo upang hindi mo aksidenteng maputol ang tawag gamit ang iyong tainga. Gumagana ito sa pamamagitan ng proximity sensor na tumutukoy ng bagay na malapit sa screen habang may tawag at nagdi-disable sa mga kakayahan ng touch hanggang sa lumayo ang telepono nang sapat.

### Gawain - mag-trigger ng pagtukoy sa kalidad ng prutas gamit ang distance sensor

Sundin ang nauugnay na gabay upang gumamit ng proximity sensor sa pagtukoy ng bagay gamit ang iyong IoT device:

* [Arduino - Wio Terminal](wio-terminal-proximity.md)
* [Single-board computer - Raspberry Pi](pi-proximity.md)
* [Single-board computer - Virtual device](virtual-device-proximity.md)

## Data na ginagamit para sa tagatukoy ng kalidad ng prutas

Maraming component ang prototype na tagatukoy ng prutas, at nakikipag-ugnayan ang mga ito sa isa't isa.

![Mga component na nakikipag-ugnayan sa isa't isa](../../../../../translated_images/tl/fruit-quality-detector-message-flow.adf2a65da8fd8741.webp)

* Proximity sensor na sumusukat sa distansya papunta sa isang piraso ng prutas at nagpapadala nito sa IoT Hub
* Command para kontrolin ang kamera na ipinapadala mula IoT Hub papunta sa camera device
* Mga resulta ng pag-uuri ng larawan na ipinapadala sa IoT Hub
* Command para kontrolin ang LED at magbigay ng alerto kapag hilaw ang prutas na ipinapadala mula IoT Hub papunta sa device na may LED

Makabubuting tukuyin nang maaga ang estruktura ng mga mensaheng ito bago buuin ang application.

> 💁 Halos lahat ng bihasang developer ay gumugol na sa isang punto ng kanilang karera ng ilang oras, araw, o kahit linggo sa pagsubaybay sa mga bug na dulot ng pagkakaiba ng ipinadalang data at ng inaasahang data.

Halimbawa, kung nagpapadala ka ng impormasyon tungkol sa temperatura, paano mo tutukuyin ang JSON? Maaari kang magkaroon ng field na tinatawag na `temperature`, o maaari mong gamitin ang karaniwang daglat na `temp`.

```json
{
    "temperature": 20.7
}
```

kumpara sa:

```json
{
    "temp": 20.7
}
```

Kailangan mo ring isaalang-alang ang mga yunit—nasa °C ba o °F ang temperatura? Kung sumusukat ka ng temperatura gamit ang consumer device at binabago nila ang mga yunit ng ipinapakita, kailangan mong tiyaking hindi nagbabago ang mga yunit na ipinapadala sa cloud.

✅ Magsaliksik: Paano naging sanhi ng problema sa mga yunit ang pagbagsak ng $125 million Mars Climate Orbiter?

Pag-isipan ang data na ipinapadala para sa tagatukoy ng kalidad ng prutas. Paano mo tutukuyin ang bawat mensahe? Saan mo susuriin ang data at magpapasya kung anong data ang ipapadala?

Halimbawa, pag-trigger sa pag-uuri ng larawan gamit ang proximity sensor. Sinusukat ng IoT device ang distansya, pero saan ginagawa ang pagpapasya? Nagpapasya ba ang device na sapat nang malapit ang prutas at nagpapadala ng mensahe para sabihan ang IoT Hub na simulan ang pag-uuri? O nagpapadala ba ito ng mga sukat ng kalapitan at hinahayaang magpasya ang IoT Hub?

Ang sagot sa mga tanong na tulad nito ay: depende. Iba-iba ang bawat sitwasyon, kaya bilang developer ng IoT, kailangan mong maunawaan ang sistemang ginagawa mo, kung paano ito ginagamit, at ang data na natutukoy.

* Kung IoT Hub ang magpapasya, kailangan mong magpadala ng maraming sukat ng distansya.
* Kung napakaraming mensahe ang ipapadala mo, tataas ang gastos sa IoT Hub at ang dami ng bandwidth na kailangan ng iyong mga IoT device (lalo na sa pabrikang may milyun-milyong device). Maaari rin nitong pabagalin ang iyong device.
* Kung sa device ka magpapasya, kakailanganin mong magbigay ng paraan para i-configure ang device at maiayos ang pag-tono sa makina.

## Paggamit ng mga device ng developer para gayahin ang maraming IoT device

Para buuin ang iyong prototype, kakailanganin mong gawing parang maraming device ang iyong IoT dev kit—magpapadala ito ng telemetry at tutugon sa mga command.

### Paggaya sa maraming IoT device sa Raspberry Pi o virtual na IoT hardware

Kapag gumagamit ng single-board computer gaya ng Raspberry Pi, maaari kang magpatakbo ng maraming application nang sabay-sabay. Nangangahulugan ito na maaari mong gayahin ang maraming IoT device sa pamamagitan ng paggawa ng maraming application, tig-isa para sa bawat 'IoT device'. Halimbawa, maaari mong ipatupad ang bawat device bilang hiwalay na Python file at patakbuhin ang mga ito sa magkakaibang terminal session.

> 💁 Tandaan na maaaring hindi gumana ang ilang hardware kapag ina-access ito ng maraming application na sabay-sabay na tumatakbo.

### Paggaya sa maraming device sa microcontroller

Mas mahirap gayahin ang maraming device gamit ang mga microcontroller. Hindi tulad ng mga single-board computer, hindi ka makakapagpatakbo ng maraming application nang sabay-sabay; kailangan mong isama sa iisang application ang lahat ng lohika para sa magkakahiwalay na IoT device.

Narito ang ilang mungkahi para mapadali ang prosesong ito:

* Gumawa ng isa o higit pang klase para sa bawat IoT device—halimbawa, mga klaseng tinatawag na `DistanceSensor`, `ClassifierCamera`, `LEDController`. Bawat isa ay maaaring magkaroon ng sarili nitong `setup` at `loop` mga method na tinatawag ng pangunahing `setup` at `loop` mga function.
* Pangasiwaan ang mga command sa iisang lugar, at ipadala ang mga ito sa nauugnay na klase ng device kung kinakailangan.
* Sa pangunahing `loop` function, kailangan mong isaalang-alang ang timing para sa bawat magkakaibang device. Halimbawa, kung mayroon kang isang klase ng device na kailangang magproseso kada 10 segundo, at isa pa na kailangang magproseso kada 1 segundo, gumamit ng 1 segundong pagkaantala sa iyong pangunahing `loop` function. Bawat `loop` tawag ay magpapatakbo sa nauugnay na code para sa device na kailangang magproseso bawat segundo. Gumamit ng counter para bilangin ang bawat loop at iproseso ang isa pang device kapag umabot sa 10 ang counter (pagkatapos ay i-reset ang counter).

## Paglipat sa produksyon

Magsisilbing batayan ang prototype para sa pinal na sistemang pangproduksyon. Narito ang ilan sa mga pagkakaiba kapag lumipat ka na sa produksyon:

* Matitibay na component — gumamit ng hardware na idinisenyong makatiis sa ingay, init, panginginig at puwersa sa isang pabrika.
* Gumamit ng panloob na komunikasyon — direktang mag-uusap ang ilan sa mga component para maiwasan ang pagdaan sa cloud; sa cloud lamang ipapadala ang datos para itago. Nakasalalay sa setup ng pabrika kung paano ito gagawin: maaaring direktang komunikasyon, o pagpapatakbo ng bahagi ng serbisyo ng IoT sa edge gamit ang gateway device.
* Mga opsyon sa configuration — magkakaiba ang bawat pabrika at gamit, kaya kailangang ma-configure ang hardware. Halimbawa, maaaring kailangang makadetekta ang proximity sensor ng iba't ibang prutas sa iba't ibang distansya. Sa halip na i-hard-code ang distansyang magti-trigger sa pag-uuri, dapat itong ma-configure sa pamamagitan ng cloud, halimbawa gamit ang device twin
* Awtomatikong pagtanggal ng prutas — sa halip na LED na mag-aalerto na hilaw pa ang prutas, awtomatikong aalisin ito ng mga device.

✅ Magsaliksik: Sa anu-ano pang paraan naiiba ang mga device na ginagamit sa produksyon sa mga developer kit?

---

## 🚀 Hamon

Sa araling ito, natutuhan mo ang ilan sa mga konseptong kailangan mong malaman tungkol sa pagdidisenyo ng arkitektura ng sistemang IoT. Balikan ang mga naunang proyekto. Paano nauugnay ang mga ito sa reference architecture na ipinakita sa itaas?

Pumili ng isa sa mga proyektong nagawa mo sa ngayon at pag-isipan ang disenyo ng mas masalimuot na solusyon na pinagsasama ang maraming kakayahan, lampas sa mga natalakay sa mga proyekto. Iguhit ang arkitektura at pag-isipan ang lahat ng device at serbisyong kakailanganin mo.

Halimbawa — isang device para sa pagsubaybay ng sasakyan na pinagsasama ang GPS at mga sensor para subaybayan ang mga bagay gaya ng temperatura sa isang refrigerated truck, mga oras ng pag-andar at paghinto ng makina, at pagkakakilanlan ng drayber. Anu-anong device at serbisyo ang kasama? Anong datos ang ipinapadala? Ano ang mga dapat isaalang-alang tungkol sa seguridad at privacy?

## Pagsusulit pagkatapos ng lektura

[Pagsusulit pagkatapos ng lektura](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/36)

## Pagrepaso at Sariling Pag-aaral

* Magbasa pa tungkol sa arkitektura ng IoT sa [dokumentasyon ng reference architecture ng Azure IoT sa Microsoft Docs](https://docs.microsoft.com/azure/architecture/reference-architectures/iot?WT.mc_id=academic-17441-jabenn)
* Magbasa pa tungkol sa mga device twin sa [dokumentasyon ng pag-unawa at paggamit ng mga device twin sa IoT Hub sa Microsoft Docs](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-device-twins?WT.mc_id=academic-17441-jabenn)
* Magbasa tungkol sa OPC-UA, isang protocol para sa komunikasyon ng makina sa makina na ginagamit sa industriyal na automation, sa [pahina ng OPC-UA sa Wikipedia](https://wikipedia.org/wiki/OPC_Unified_Architecture)

## Takdang-Aralin

[Bumuo ng detector para sa kalidad ng prutas](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Pagtatanggi**:
Ang dokumentong ito ay isinalin gamit ang serbisyo ng AI translation na [Co-op Translator](https://github.com/Azure/co-op-translator). Bagama't nagsusumikap kami para sa katumpakan, pakatandaan na ang awtomatikong pagsasalin ay maaaring maglaman ng mga pagkakamali o hindi pagkakatugma. Ang orihinal na dokumento sa orihinal nitong wika ang dapat ituring na pangunahing sanggunian. Para sa mahahalagang impormasyon, inirerekomenda ang propesyonal na pagsasalin ng tao. Hindi kami mananagot sa anumang maling pagkakaintindi o maling interpretasyon na nagmula sa paggamit ng pagsasaling ito.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->