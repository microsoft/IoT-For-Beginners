# Endesha kitambua matunda chako kwenye ukingoni

![Muhtasari wa somo hili kwa mchoro wa sketchnote](../../../../../translated_images/sw/lesson-17.bc333c3c35ba8e42.webp)

> Mchoro wa sketchnote umechorwa na [Nitya Narasimhan](https://github.com/nitya). Bofya picha ili kuona toleo kubwa zaidi.

Video hii inatoa muhtasari wa jinsi ya kuendesha viainishi vya picha kwenye vifaa vya IoT, mada inayojadiliwa katika somo hili.

[![Custom Vision AI kwenye Azure IoT Edge](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## Jaribio la kabla ya somo

[Jaribio la kabla ya somo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## Utangulizi

Katika somo lililopita ulitumia kiainishi chako cha picha kuainisha matunda yaliyoiva na yasiyoiva, kwa kutuma picha iliyopigwa na kamera kwenye kifaa chako cha IoT kupitia intaneti hadi kwenye huduma ya wingu. Maombi haya huchukua muda, hugharimu pesa, na kutegemea aina ya data ya picha unayotumia, yanaweza kuathiri faragha.

Katika somo hili utajifunza jinsi ya kuendesha miundo ya ujifunzaji wa mashine (ML) kwenye ukingoni—kwenye vifaa vya IoT vinavyotumia mtandao wako badala ya wingu. Utajifunza manufaa na hasara za kompyuta za ukingoni ikilinganishwa na kompyuta za wingu, jinsi ya kupeleka modeli yako ya AI kwenye ukingoni, na jinsi ya kuifikia kutoka kwenye kifaa chako cha IoT.

Katika somo hili tutajadili:

* [Kompyuta za ukingoni](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [Sajili kifaa cha IoT Edge](#register-an-iot-edge-device)
* [Sanidi kifaa cha IoT Edge](#set-up-an-iot-edge-device)
* [Hamisha modeli yako](#export-your-model)
* [Andaa kontena lako kwa ajili ya kupeleka](#prepare-your-container-for-deployment)
* [Peleka kontena lako](#deploy-your-container)
* [Tumia kifaa chako cha IoT Edge](#use-your-iot-edge-device)

## Kompyuta za ukingoni

Kompyuta za ukingoni huhusisha kutumia kompyuta zinazochakata data ya IoT karibu kadiri iwezekanavyo na mahali data hiyo inapotengenezwa. Badala ya uchakataji huu kufanyika kwenye wingu, huhamishiwa kwenye ukingo wa wingu—mtandao wako wa ndani.

![Mchoro wa usanifu unaoonyesha huduma za intaneti kwenye wingu na vifaa vya IoT kwenye mtandao wa ndani](../../../../../translated_images/sw/cloud-without-edge.b4da641f6022c95e.webp)

Katika masomo yaliyopita, vifaa vyako vilikusanya data na kuituma kwenye wingu ili ichanganuliwe, huku vitendaji visivyo na seva au modeli za AI zikiendeshwa kwenye wingu.

![Mchoro wa usanifu unaoonyesha vifaa vya IoT kwenye mtandao wa ndani vikiunganishwa na vifaa vya ukingoni, na vifaa hivyo vya ukingoni vikiunganishwa na wingu](../../../../../translated_images/sw/cloud-with-edge.1e26462c62c126fe.webp)

Kompyuta za ukingoni huhusisha kuhamisha baadhi ya huduma za wingu kutoka kwenye wingu hadi kwenye kompyuta zinazotumia mtandao sawa na vifaa vya IoT, na kuwasiliana na wingu tu inapohitajika. Kwa mfano, unaweza kuendesha modeli za AI kwenye vifaa vya ukingoni ili kuchanganua kama matunda yameiva, na kutuma tu takwimu kwenye wingu, kama vile idadi ya matunda yaliyoiva ikilinganishwa na yale ambayo hayajaiva.

✅ Fikiria kuhusu programu za IoT ulizounda kufikia sasa. Ni sehemu zipi kati ya hizo zinaweza kuhamishiwa kwenye ukingoni?

### Manufaa

Manufaa ya kompyuta za ukingoni ni:

1. **Kasi** - kompyuta za ukingoni zinafaa kwa data inayohitaji kushughulikiwa kwa wakati kwa sababu hatua huchukuliwa kwenye mtandao sawa na kifaa, badala ya kutuma maombi kupitia intaneti. Hii huwezesha kasi ya juu zaidi kwa kuwa mitandao ya ndani inaweza kuwa na kasi kubwa zaidi kuliko miunganisho ya intaneti, na data husafiri umbali mfupi zaidi.

    > 💁 Ingawa nyaya za macho hutumiwa kwa miunganisho ya intaneti na kuruhusu data kusafiri kwa kasi ya mwanga, data inaweza kuchukua muda kusafiri kote duniani hadi kwa watoa huduma za wingu. Kwa mfano, ukituma data kutoka Ulaya hadi kwenye huduma za wingu nchini Marekani, data huchukua angalau ms 28 kuvuka Atlantiki kupitia kebo ya macho; na muda huo haujumuishi muda wa kufikisha data kwenye kebo ya kuvukia Atlantiki, kuibadilisha kutoka mawimbi ya umeme hadi mwanga na kuirudisha tena upande mwingine, kisha kuisafirisha kutoka kwenye kebo ya macho hadi kwa mtoa huduma wa wingu.

    Kompyuta za ukingoni pia zinahitaji trafiki ndogo ya mtandao, hivyo kupunguza hatari ya data yako kupungua kasi kwa sababu ya msongamano kwenye kipimo data chenye ukomo cha muunganisho wa intaneti.

1. **Ufikiaji wa mbali** - kompyuta za ukingoni hufanya kazi unapokuwa na muunganisho mdogo au huna kabisa, au muunganisho ni ghali mno kuutumia kila wakati. Kwa mfano, unapofanya kazi katika maeneo ya majanga ya kibinadamu ambako miundombinu ni finyu, au katika nchi zinazoendelea.

1. **Gharama ndogo** - kukusanya, kuhifadhi na kuchanganua data, na kuanzisha vitendo kwenye kifaa cha ukingoni hupunguza matumizi ya huduma za wingu, jambo linaloweza kupunguza gharama ya jumla ya programu yako ya IoT. Hivi karibuni kumekuwa na ongezeko la vifaa vilivyoundwa kwa ajili ya kompyuta za ukingoni, kama vile bodi za kuongeza kasi ya AI kama [Jetson Nano kutoka NVIDIA](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), ambazo zinaweza kuendesha kazi za AI kwa kutumia maunzi yanayotegemea GPU kwenye vifaa vinavyogharimu chini ya US$100.

1. **Faragha na usalama** - kwa kutumia kompyuta za ukingoni, data hubaki kwenye mtandao wako na haipakuliwi kwenye wingu. Hili hupendelewa mara nyingi kwa taarifa nyeti na zinazoweza kumtambulisha mtu binafsi, hasa kwa sababu data haihitaji kuhifadhiwa baada ya kuchanganuliwa, jambo linalopunguza sana hatari ya kuvuja kwa data. Mifano ni data za matibabu na video za kamera za usalama.

1. **Kushughulikia vifaa visivyo salama** - ikiwa una vifaa vyenye dosari za usalama zinazojulikana ambavyo hutaki viunganishwe moja kwa moja kwenye mtandao wako au intaneti, unaweza kuviunganisha kwenye mtandao tofauti na kifaa cha lango cha IoT Edge. Kisha kifaa hiki cha ukingoni kinaweza pia kuunganishwa kwenye mtandao wako mpana zaidi au intaneti, na kudhibiti mtiririko wa data kwenda na kurudi.

1. **Usaidizi kwa vifaa visivyooana** - ikiwa una vifaa visivyoweza kuunganishwa na IoT Hub, kwa mfano vifaa vinavyoweza kuunganishwa kwa kutumia miunganisho ya HTTP pekee au vifaa vinavyotumia Bluetooth pekee kuunganishwa, unaweza kutumia kifaa cha IoT Edge kama kifaa cha lango na kusambaza ujumbe hadi IoT Hub.

✅ Fanya utafiti: Ni manufaa gani mengine yanaweza kupatikana kwa kutumia kompyuta za ukingoni?

### Hasara

Kompyuta za ukingoni zina hasara, na katika hali fulani wingu linaweza kuwa chaguo linalofaa zaidi:

1. **Uwezo wa kupanuka na kubadilika** - kompyuta za wingu zinaweza kurekebishwa kulingana na mahitaji ya mtandao na data kwa wakati halisi kwa kuongeza au kupunguza seva na rasilimali nyingine. Ili kuongeza kompyuta zaidi za ukingoni, ni lazima uongeze vifaa vingine wewe mwenyewe.

1. **Utegemezi na uimara** - kompyuta za wingu hutoa seva nyingi, mara nyingi katika maeneo tofauti, kwa ajili ya urudufu na urejeshaji baada ya majanga. Ili kuwa na kiwango sawa cha urudufu kwenye ukingoni, kunahitajika uwekezaji mkubwa na kazi nyingi za usanidi.

1. **Matengenezo** - watoa huduma za wingu hutoa matengenezo na masasisho ya mfumo.

✅ Fanya utafiti: Ni hasara gani nyingine zinaweza kutokana na kutumia kompyuta za ukingoni?

Kwa kweli, hasara hizi ni kinyume cha manufaa ya kutumia wingu—lazima ujenge na udhibiti vifaa hivi mwenyewe badala ya kutegemea utaalamu na uwezo wa watoa huduma za wingu.

Baadhi ya hatari hupunguzwa na sifa za msingi za kompyuta za ukingoni. Kwa mfano, ikiwa una kifaa cha ukingoni kinachokusanya data kutoka kwa mashine kiwandani, huhitaji kufikiria baadhi ya hali za urejeshaji baada ya majanga. Umeme ukikatika kiwandani, huhitaji kifaa mbadala cha ukingoni kwa sababu mashine zinazozalisha data inayochakatwa na kifaa hicho pia zitakuwa hazina umeme.

Kwa mifumo ya IoT, mara nyingi utataka kuchanganya kompyuta za wingu na za ukingoni, ukitumia kila huduma kulingana na mahitaji ya mfumo, wateja wake na wanaousimamia.

## Azure IoT Edge

![Nembo ya Azure IoT Edge](../../../../../translated_images/sw/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge ni huduma inayoweza kukusaidia kuhamisha kazi kutoka kwenye wingu hadi kwenye ukingoni. Unaweka kifaa kama kifaa cha ukingoni, kisha kutoka kwenye wingu unaweza kupeleka msimbo kwenye kifaa hicho. Hii hukuwezesha kuchanganya uwezo wa wingu na wa ukingoni.

> 🎓 *Kazi* ni neno linalomaanisha huduma yoyote inayofanya kazi fulani, kama vile modeli za AI, programu au vitendaji visivyo na seva.

Kwa mfano, unaweza kufunza kiainishi cha picha kwenye wingu, kisha kukipeleka kutoka kwenye wingu hadi kwenye kifaa cha ukingoni. Kisha kifaa chako cha IoT hutuma picha kwenye kifaa hicho cha ukingoni ili ziainishwe, badala ya kuzituma kupitia intaneti. Ikiwa unahitaji kupeleka toleo jipya la modeli, unaweza kuifunza kwenye wingu na kutumia IoT Edge kusasisha modeli kwenye kifaa cha ukingoni hadi toleo jipya.

> 🎓 Programu inayowekwa kwenye IoT Edge huitwa *moduli*. Kwa chaguomsingi, IoT Edge huendesha moduli zinazowasiliana na IoT Hub, kama vile `edgeAgent` na `edgeHub` moduli. Unapopeleka kiainishi cha picha, hupelekwa kama moduli ya ziada.

IoT Edge imejengwa ndani ya IoT Hub, kwa hivyo unaweza kudhibiti vifaa vya ukingoni kwa kutumia huduma ileile unayotumia kudhibiti vifaa vya IoT, kwa kiwango kilekile cha usalama.

IoT Edge huendesha msimbo kutoka kwenye *makontena* - programu zinazojitosheleza ambazo huendeshwa zikiwa zimetengwa na programu nyingine kwenye kompyuta yako. Unapoendesha kontena, hufanya kazi kama kompyuta tofauti inayoendeshwa ndani ya kompyuta yako, ikiwa na programu, huduma na programu tumizi zake. Mara nyingi makontena hayawezi kufikia chochote kwenye kompyuta yako isipokuwa uchague kushiriki vitu kama folda na kontena. Kisha kontena hutoa huduma kupitia mlango ulio wazi ambao unaweza kuunganisha nao au kuufichua kwa mtandao wako.

![Ombi la wavuti lililoelekezwa upya hadi kwenye kontena](../../../../../translated_images/sw/container-web-browser.4ee81dd4f0d8838c.webp)

Kwa mfano, unaweza kuwa na kontena linaloendesha tovuti kwenye mlango wa 80, ambao ndio mlango chaguomsingi wa HTTP, kisha unaweza kuifichua kwenye kompyuta yako kupitia mlango wa 80 pia.

✅ Fanya utafiti: Soma kuhusu makontena na huduma kama vile Docker au Moby.

Unaweza kutumia Custom Vision kupakua viainishi vya picha na kuvipeleka kama makontena, ama kwa kuvitekeleza moja kwa moja kwenye kifaa au kuvipeleka kupitia IoT Edge. Vinapoendeshwa kwenye kontena, vinaweza kufikiwa kwa kutumia REST API ileile ya toleo la wingu, lakini sehemu ya mwisho huelekeza kwenye kifaa cha Edge kinachoendesha kontena.

## Sajili kifaa cha IoT Edge

Ili kutumia kifaa cha IoT Edge, lazima kisajiliwe kwenye IoT Hub.

### Kazi - sajili kifaa cha IoT Edge

1. Unda IoT Hub katika `fruit-quality-detector` kikundi cha rasilimali. Ipe jina la kipekee linalotokana na `fruit-quality-detector`.

1. Sajili kifaa cha IoT Edge kinachoitwa `fruit-quality-detector-edge` kwenye IoT Hub yako. Amri ya kufanya hivyo inafanana na ile inayotumiwa kusajili kifaa kisicho cha ukingoni, isipokuwa kwamba unaweka alama ya `--edge-enabled` .

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    Badilisha `<hub_name>` kwa jina la IoT Hub yako.

1. Pata mfuatano wa muunganisho wa kifaa chako kwa kutumia amri ifuatayo:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Badilisha `<hub_name>` kwa jina la IoT Hub yako.

    Take a copy of the connection string that is shown in the output.

## Sanidi kifaa cha IoT Edge

Baada ya kuunda usajili wa kifaa cha ukingoni katika IoT Hub yako, unaweza kukisanidi kifaa hicho.

### Kazi - Sakinisha na uanzishe IoT Edge Runtime

**IoT Edge runtime huendesha makontena ya Linux pekee.** Inaweza kuendeshwa kwenye Linux, au kwenye Windows kwa kutumia Mashine Pepe za Linux.

* Ikiwa unatumia Raspberry Pi kama kifaa chako cha IoT, kinaendesha toleo la Linux linalotumika na kinaweza kuendesha IoT Edge runtime. Fuata mwongozo wa [kusakinisha Azure IoT Edge kwa Linux kwenye Microsoft Docs](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) ili kusakinisha IoT Edge na kuweka mfuatano wa muunganisho.

    > 💁 Kumbuka, Raspberry Pi OS ni toleo linalotokana na Debian Linux.

* Ikiwa hutumii Raspberry Pi lakini una kompyuta ya Linux, unaweza kuendesha IoT Edge runtime. Fuata mwongozo wa [kusakinisha Azure IoT Edge kwa Linux kwenye Microsoft Docs](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) ili kusakinisha IoT Edge na kuweka mfuatano wa muunganisho.

* Ikiwa unatumia Windows, unaweza kusakinisha IoT Edge runtime kwenye Mashine Pepe ya Linux kwa kufuata sehemu ya [kusakinisha na kuanzisha IoT Edge runtime katika mwongozo wa haraka wa kupeleka moduli yako ya kwanza ya IoT Edge kwenye kifaa cha Windows kwenye Microsoft Docs](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). Unaweza kusimama unapofika kwenye sehemu ya *Peleka moduli* .

* Ikiwa unatumia macOS, unaweza kuunda mashine pepe (VM) kwenye wingu ili uitumie kama kifaa chako cha IoT Edge. Hizi ni kompyuta unazoweza kuunda kwenye wingu na kuzifikia kupitia intaneti. Unaweza kuunda VM ya Linux ambayo IoT Edge imesakinishwa. Fuata mwongozo wa [kuunda mashine pepe inayoendesha IoT Edge](vm-iotedge.md) kwa maelekezo ya jinsi ya kufanya hivyo.

## Hamisha modeli yako

Ili kuendesha kiainishi kwenye ukingoni, lazima kihamishwe kutoka Custom Vision. Custom Vision inaweza kutengeneza aina mbili za modeli—modeli za kawaida na modeli fupi. Modeli fupi hutumia mbinu mbalimbali kupunguza ukubwa wa modeli ili iwe ndogo vya kutosha kupakuliwa na kupelekwa kwenye vifaa vya IoT.

Ulipounda kiainishi cha picha, ulitumia *Food* kikoa, toleo la modeli lililoboreshwa kwa ajili ya kufunzwa kwa kutumia picha za vyakula. Katika Custom Vision, unaweza kubadilisha kikoa cha mradi wako na kutumia data yako ya mafunzo kufunza modeli mpya yenye kikoa kipya. Vikoa vyote vinavyotumika na Custom Vision vinapatikana kama modeli za kawaida na fupi.

### Kazi - funza modeli yako ukitumia kikoa cha Food cha (compact) kikoa

1. Fungua tovuti ya Custom Vision kwenye [CustomVision.ai](https://customvision.ai) na uingie ikiwa bado hujaifungua. Kisha fungua `fruit-quality-detector` mradi wako.

1. Chagua kitufe cha **Settings** kitufe (ikoni ya ⚙)

1. Katika orodha ya *Domains* chagua *Food (compact)*

1. Chini ya *Uwezo wa Kuhamisha Nje*, hakikisha *Majukwaa ya Msingi (Tensorflow, CoreML, ONNX, ...)* imechaguliwa.

1. Chini ya ukurasa wa Mipangilio, chagua **Hifadhi Mabadiliko**.

1. Funza upya modeli kwa kutumia kitufe cha **Funza** na uchague *Mafunzo ya Haraka*.

### Kazi - hamisha modeli yako

Baada ya modeli kufunzwa, inahitaji kuhamishwa kama kontena.

1. Chagua kichupo cha **Utendaji** na utafute marudio yako ya hivi karibuni yaliyofunzwa kwa kutumia kikoa kifupi.

1. Chagua kitufe cha **Hamisha** kilicho juu.

1. Chagua **DockerFile**, kisha uchague toleo linalolingana na kifaa chako cha edge:

    * Ikiwa unaendesha IoT Edge kwenye kompyuta ya Linux, kompyuta ya Windows au Mashine Pepe, chagua toleo la *Linux* .
    * Ikiwa unaendesha IoT Edge kwenye Raspberry Pi, chagua toleo la *ARM (Raspberry Pi 3)* .

    > 🎓 Docker ni mojawapo ya zana maarufu zaidi za kudhibiti kontena, na DockerFile ni seti ya maagizo ya jinsi ya kusanidi kontena.

1. Chagua **Hamisha** ili Custom Vision iunde faili zinazohusika, kisha **Pakua** ili uzipakue katika faili ya zip.

1. Hifadhi faili kwenye kompyuta yako, kisha fungua zipu ya folda.

## Andaa kontena lako kwa ajili ya kusambaza

![Kontena huundwa kisha kusukumwa kwenye sajili ya kontena, halafu husambazwa kutoka kwenye sajili ya kontena hadi kwenye kifaa cha edge kwa kutumia IoT Edge](../../../../../translated_images/sw/container-edge-flow.c246050dd60ceefd.webp)

Baada ya kupakua modeli yako, inahitaji kujengwa kuwa kontena, kisha kusukumwa kwenye sajili ya kontena - eneo la mtandaoni ambapo unaweza kuhifadhi kontena. Kisha IoT Edge inaweza kupakua kontena kutoka kwenye sajili na kulisukuma kwenye kifaa chako.

![Nembo ya Azure Container Registry](../../../../../translated_images/sw/azure-container-registry-logo.09494206991d4b29.webp)

Sajili ya kontena utakayotumia kwa somo hili ni Azure Container Registry. Huduma hii si ya bure, kwa hiyo ili kuokoa pesa hakikisha [unasafisha mradi wako](../../../clean-up.md) ukimaliza.

> 💁 Unaweza kuona gharama za kutumia Azure Container Registry kwenye [ukurasa wa bei za Azure Container Registry](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### Kazi - sakinisha Docker

Ili kujenga na kusambaza kiainishaji, huenda ukahitaji kusakinisha [Docker](https://www.docker.com/).

Utahitaji kufanya hivi tu ikiwa unapanga kujenga kontena lako kutoka kwenye kifaa tofauti na kile ulichosakinisha IoT Edge - Docker husakinishwa wakati wa kusakinisha IoT Edge.

1. Ikiwa unajenga kontena la Docker kwenye kifaa tofauti na kifaa chako cha IoT Edge, fuata maagizo ya usakinishaji wa Docker kwenye [ukurasa wa usakinishaji wa Docker](https://www.docker.com/products/docker-desktop) ili kusakinisha Docker Desktop au injini ya Docker. Hakikisha inafanya kazi baada ya usakinishaji.

### Kazi - unda rasilimali ya sajili ya kontena

1. Tekeleza amri ifuatayo kutoka kwenye Terminal au kidokezo cha amri ili kuunda rasilimali ya Azure Container Registry:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    Badilisha `<Container registry name>` kwa jina la kipekee la sajili yako ya kontena, ukitumia herufi na nambari pekee. Lihusishe na `fruitqualitydetector`. Jina hili linakuwa sehemu ya URL ya kufikia sajili ya kontena, kwa hiyo lazima liwe la kipekee duniani kote.

1. Ingia kwenye Azure Container Registry kwa kutumia amri ifuatayo:

    ```sh
    az acr login --name <Container registry name>
    ```

    Badilisha `<Container registry name>` kwa jina ulilotumia kwa sajili yako ya kontena.

1. Weka sajili ya kontena katika hali ya msimamizi ili uweze kuzalisha nenosiri kwa kutumia amri ifuatayo:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    Badilisha `<Container registry name>` kwa jina ulilotumia kwa sajili yako ya kontena.

1. Tengeneza nywila za sajili yako ya kontena kwa kutumia amri ifuatayo:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    Badilisha `<Container registry name>` kwa jina ulilotumia kwa sajili yako ya kontena.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### Kazi - jenga kontena lako

Ulichopakua kutoka Custom Vision kilikuwa DockerFile chenye maagizo ya jinsi kontena linavyopaswa kujengwa, pamoja na msimbo wa programu utakaoendeshwa ndani ya kontena ili kupangisha modeli yako ya Custom Vision, pamoja na REST API ya kuiita. Unaweza kutumia Docker kujenga kontena lenye lebo kutoka kwenye DockerFile, kisha kulisukuma kwenye sajili yako ya kontena.

> 🎓 Kontena hupewa lebo inayofafanua jina na toleo lake. Unapohitaji kusasisha kontena, unaweza kulijenga kwa lebo ileile lakini kwa toleo jipya zaidi.

1. Fungua terminal au kidokezo cha amri na uende kwenye modeli iliyofunguliwa kutoka kwenye zipu uliyopakua kutoka Custom Vision.

1. Tekeleza amri ifuatayo ili kujenga na kuweka lebo kwenye picha:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    Badilisha `<platform>` kwa jukwaa ambalo kontena hili litaendeshwa. Ikiwa unaendesha IoT Edge kwenye Raspberry Pi, liweke kuwa `linux/armhf`, vinginevyo liweke kuwa `linux/amd64`.

    > 💁 If you are running this command from the device you are running IoT Edge from, such as running this from your Raspberry Pi, you can omit the `--platform <platform>` part as it defaults to the current platform.

    Replace `<Container registry name>` with the name you used for your container registry.

    > 💁 If you are running on Linux or Raspberry Pi OS you nay need to use `sudo` to run this command.

    Docker will build the image, configuring all the software needed. The image will then be tagged as `classifier:v1`.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker build --platform linux/amd64 -t  fruitqualitydetectorjimb.azurecr.io/classifier:v1 .
    [+] Building 102.4s (11/11) FINISHED
     => [internal] load build definition from Dockerfile
     => => transferring dockerfile: 131B
     => [internal] load .dockerignore
     => => transferring context: 2B
     => [internal] load metadata for docker.io/library/python:3.7-slim
     => [internal] load build context
     => => transferring context: 905B
     => [1/6] FROM docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => resolve docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda 27.15MB / 27.15MB
     => => sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9 2.77MB / 2.77MB
     => => sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8 10.06MB / 10.06MB
     => => sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6 1.86kB / 1.86kB
     => => sha256:44073386687709c437586676b572ff45128ff1f1570153c2f727140d4a9accad 1.37kB / 1.37kB
     => => sha256:3d94f0f2ca798607808b771a7766f47ae62a26f820e871dd488baeccc69838d1 8.31kB / 8.31kB
     => => sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41 233B / 233B
     => => sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f 2.64MB / 2.64MB
     => => extracting sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda
     => => extracting sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9
     => => extracting sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8
     => => extracting sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41
     => => extracting sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f
     => [2/6] RUN pip install -U pip
     => [3/6] RUN pip install --no-cache-dir numpy~=1.17.5 tensorflow~=2.0.2 flask~=1.1.2 pillow~=7.2.0
     => [4/6] RUN pip install --no-cache-dir mscviplib==2.200731.16
     => [5/6] COPY app /app
     => [6/6] WORKDIR /app
     => exporting to image
     => => exporting layers
     => => writing image sha256:1846b6f134431f78507ba7c079358ed66d944c0e185ab53428276bd822400386
     => => naming to fruitqualitydetectorjimb.azurecr.io/classifier:v1
    ```

### Kazi - sukuma kontena lako kwenye sajili yako ya kontena

1. Tumia amri ifuatayo kusukuma kontena lako kwenye sajili yako ya kontena:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    Badilisha `<Container registry name>` kwa jina ulilotumia kwa sajili yako ya kontena.

    > 💁 If you are running Linux you nay need to use `sudo` to run this command.

    The container will be pushed to the container registry.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker push fruitqualitydetectorjimb.azurecr.io/classifier:v1
    The push refers to repository [fruitqualitydetectorjimb.azurecr.io/classifier]
    5f70bf18a086: Pushed 
    8a1ba9294a22: Pushed 
    56cf27184a76: Pushed 
    b32154f3f5dd: Pushed 
    36103e9a3104: Pushed 
    e2abb3cacca0: Pushed 
    4213fd357bbe: Pushed 
    7ea163ba4dce: Pushed 
    537313a13d90: Pushed 
    764055ebc9a7: Pushed 
    v1: digest: sha256:ea7894652e610de83a5a9e429618e763b8904284253f4fa0c9f65f0df3a5ded8 size: 2423
    ```

1. Ili kuthibitisha usukumaji, unaweza kuorodhesha kontena zilizo kwenye sajili yako kwa kutumia amri ifuatayo:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    Badilisha `<Container registry name>` kwa jina ulilotumia kwa sajili yako ya kontena.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    Utaona kiainishaji chako kimeorodheshwa kwenye matokeo.

## Sambaza kontena lako

Sasa kontena lako linaweza kusambazwa kwenye kifaa chako cha IoT Edge. Ili kulisambaza, unahitaji kufafanua manifesti ya usambazaji - hati ya JSON inayoorodhesha moduli zitakazosambazwa kwenye kifaa cha edge.

### Kazi - unda manifesti ya usambazaji

1. Unda faili mpya inayoitwa `deployment.json` mahali fulani kwenye kompyuta yako.

1. Ongeza yafuatayo kwenye faili hii:

    ```json
    {
        "content": {
            "modulesContent": {
                "$edgeAgent": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "runtime": {
                            "type": "docker",
                            "settings": {
                                "minDockerVersion": "v1.25",
                                "loggingOptions": "",
                                "registryCredentials": {
                                    "ClassifierRegistry": {
                                        "username": "<Container registry name>",
                                        "password": "<Container registry password>",
                                        "address": "<Container registry name>.azurecr.io"
                                      }
                                }
                            }
                        },
                        "systemModules": {
                            "edgeAgent": {
                                "type": "docker",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-agent:1.1",
                                    "createOptions": "{}"
                                }
                            },
                            "edgeHub": {
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-hub:1.1",
                                    "createOptions": "{\"HostConfig\":{\"PortBindings\":{\"5671/tcp\":[{\"HostPort\":\"5671\"}],\"8883/tcp\":[{\"HostPort\":\"8883\"}],\"443/tcp\":[{\"HostPort\":\"443\"}]}}}"
                                }
                            }
                        },
                        "modules": {
                            "ImageClassifier": {
                                "version": "1.0",
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "<Container registry name>.azurecr.io/classifier:v1",
                                    "createOptions": "{\"ExposedPorts\": {\"80/tcp\": {}},\"HostConfig\": {\"PortBindings\": {\"80/tcp\": [{\"HostPort\": \"80\"}]}}}"
                                }
                            }
                        }
                    }
                },
                "$edgeHub": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "routes": {
                            "upstream": "FROM /messages/* INTO $upstream"
                        },
                        "storeAndForwardConfiguration": {
                            "timeToLiveSecs": 7200
                        }
                    }
                }
            }
        }
    }
    ```

    > 💁 Unaweza kupata faili hii kwenye folda ya [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) .

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. Kutoka kwenye folda iliyo na manifesti yako ya usambazaji, tekeleza amri ifuatayo:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    Badilisha `<hub_name>` kwa jina la IoT Hub yako.

    The image classifier module will be deployed to your edge device.

### Kazi - thibitisha kuwa kiainishaji kinafanya kazi

1. Unganisha kwenye kifaa cha IoT Edge:

    * Ikiwa unatumia Raspberry Pi kuendesha IoT Edge, unganisha kwa kutumia ssh kutoka kwenye terminal yako au kupitia kipindi cha SSH cha mbali katika VS Code
    * Ikiwa unaendesha IoT Edge katika kontena la Linux kwenye Windows, fuata hatua zilizo kwenye [mwongozo wa kuthibitisha usanidi uliofanikiwa](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) ili kuunganisha kwenye kifaa cha IoT Edge.
    * Ikiwa unaendesha IoT Edge kwenye mashine pepe, unaweza kutumia SSH kuingia kwenye mashine kwa kutumia `adminUsername` na `password` ulizoweka wakati wa kuunda VM, na utumie anwani ya IP au jina la DNS:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        Au:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        Ingiza nenosiri lako utakapoombwa

1. Baada ya kuunganishwa, tekeleza amri ifuatayo ili kupata orodha ya moduli za IoT Edge:

    ```sh
    iotedge list
    ```

    > 💁 Huenda ukahitaji kutekeleza amri hii kwa kutumia `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. Angalia kumbukumbu za moduli ya Kiainishaji picha kwa kutumia amri ifuatayo:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 Huenda ukahitaji kutekeleza amri hii kwa kutumia `sudo`.

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge logs ImageClassifier
    2021-07-05 20:30:15.387144: I tensorflow/core/platform/cpu_feature_guard.cc:142] Your CPU supports instructions that this TensorFlow binary was not compiled to use: AVX2 FMA
    2021-07-05 20:30:15.392185: I tensorflow/core/platform/profile_utils/cpu_utils.cc:94] CPU Frequency: 2394450000 Hz
    2021-07-05 20:30:15.392712: I tensorflow/compiler/xla/service/service.cc:168] XLA service 0x55ed9ac83470 executing computations on platform Host. Devices:
    2021-07-05 20:30:15.392806: I tensorflow/compiler/xla/service/service.cc:175]   StreamExecutor device (0): Host, Default Version
    Loading model...Success!
    Loading labels...2 found. Success!
     * Serving Flask app "app" (lazy loading)
     * Environment: production
       WARNING: This is a development server. Do not use it in a production deployment.
       Use a production WSGI server instead.
     * Debug mode: off
     * Running on http://0.0.0.0:80/ (Press CTRL+C to quit)
    ```

### Kazi - jaribu kiainishaji picha

1. Unaweza kutumia CURL kujaribu kiainishaji picha kwa kutumia anwani ya IP au jina la mpangishaji la kompyuta inayoendesha wakala wa IoT Edge. Tafuta anwani ya IP:

    * Ikiwa unatumia mashine ileile ambayo IoT Edge inaendeshwa, unaweza kutumia `localhost` kama jina la mpangishaji.
    * Ikiwa unatumia VM, unaweza kutumia anwani ya IP au jina la DNS la VM
    * Vinginevyo, unaweza kupata anwani ya IP ya mashine inayoendesha IoT Edge:
      * Kwenye Windows 10, fuata mwongozo wa [kutafuta anwani yako ya IP](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * Kwenye macOS, fuata mwongozo wa [jinsi ya kupata anwani yako ya IP kwenye Mac](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * Kwenye Linux, fuata sehemu ya kutafuta anwani yako ya IP ya faragha katika [mwongozo wa jinsi ya kupata anwani yako ya IP kwenye Linux](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. Unaweza kujaribu kontena kwa kutumia faili ya ndani kwa kutekeleza amri ifuatayo ya curl:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    Badilisha `<IP address or name>` kwa anwani ya IP au jina la mpangishaji la kompyuta inayoendesha IoT Edge. Badilisha `<file_Name>` kwa jina la faili la kujaribu.

    You will see the prediction results in the output:

    ```output
    {
        "created": "2021-07-05T21:44:39.573181",
        "id": "",
        "iteration": "",
        "predictions": [
            {
                "boundingBox": null,
                "probability": 0.9995615482330322,
                "tagId": "",
                "tagName": "ripe"
            },
            {
                "boundingBox": null,
                "probability": 0.0004384400090202689,
                "tagId": "",
                "tagName": "unripe"
            }
        ],
        "project": ""
    }
    ```

    > 💁 Hakuna haja ya kutoa ufunguo wa utabiri hapa, kwa kuwa hili halitumii rasilimali ya Azure. Badala yake, usalama utasanidiwa kwenye mtandao wa ndani kulingana na mahitaji ya usalama ya ndani, badala ya kutegemea mwisho wa huduma wa umma na ufunguo wa API.

## Tumia kifaa chako cha IoT Edge

Sasa kwa kuwa Kiainishaji picha chako kimesambazwa kwenye kifaa cha IoT Edge, unaweza kukitumia kutoka kwenye kifaa chako cha IoT.

### Kazi - tumia kifaa chako cha IoT Edge

Fuata mwongozo husika ili kuainisha picha kwa kutumia kiainishaji cha IoT Edge:

* [Arduino - Wio Terminal](wio-terminal.md)
* [Kompyuta ya bodi moja - Raspberry Pi/Kifaa pepe cha IoT](single-board-computer.md)

### Kufunza upya modeli

Mojawapo ya hasara za kuendesha viainishaji picha kwenye IoT Edge ni kwamba havijaunganishwa na mradi wako wa Custom Vision. Ukiangalia kichupo cha **Utabiri** katika Custom Vision, hutaona picha zilizoainishwa kwa kutumia kiainishaji kinachoendeshwa kwenye Edge.

Huu ndio mwenendo unaotarajiwa - picha hazitumwi kwenye wingu ili kuainishwa, kwa hiyo hazitapatikana kwenye wingu. Mojawapo ya faida za kutumia IoT Edge ni faragha, inayohakikisha kuwa picha haziondoki kwenye mtandao wako; faida nyingine ni uwezo wa kufanya kazi bila mtandao, kwa hiyo huhitaji kupakia picha wakati kifaa hakina muunganisho wa intaneti. Hasara yake ni kuboresha modeli yako - utahitaji kutekeleza njia nyingine ya kuhifadhi picha ambazo zinaweza kuainishwa upya kwa mikono ili kuboresha na kufunza upya kiainishaji picha.

✅ Fikiria njia za kupakia picha ili kufunza kiainishaji upya.

---

## 🚀 Changamoto

Kuendesha modeli za AI kwenye vifaa vya edge kunaweza kuwa haraka zaidi kuliko kwenye wingu - umbali wa mtandao ni mfupi zaidi. Pia kunaweza kuwa polepole zaidi, kwa kuwa maunzi yanayoendesha modeli huenda yasiwe na nguvu kama ya wingu.

Pima muda na ulinganishe ikiwa ombi kwa kifaa chako cha edge ni la haraka au la polepole kuliko ombi kwa wingu. Fikiria sababu zinazoweza kueleza tofauti hiyo, au kutokuwepo kwa tofauti. Chunguza njia za kuendesha modeli za AI kwa kasi zaidi kwenye edge kwa kutumia maunzi maalumu.

## Jaribio la baada ya mhadhara

[Jaribio la baada ya mhadhara](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## Mapitio na Kujisomea

* Soma zaidi kuhusu kontena kwenye [ukurasa wa uvirtuishaji wa kiwango cha mfumo wa uendeshaji kwenye Wikipedia](https://wikipedia.org/wiki/OS-level_virtualization)
* Soma zaidi kuhusu kompyuta za edge, ukisisitiza jinsi 5G inavyoweza kusaidia kupanua kompyuta za edge katika [makala ya NetworkWorld: kompyuta za edge ni nini na kwa nini ni muhimu?](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* Jifunze zaidi kuhusu kuendesha huduma za AI katika IoT Edge kwa kutazama [kipindi cha Learn Live kwenye Microsoft Channel9: jifunze jinsi ya kutumia Azure IoT Edge kwenye huduma ya AI iliyojengwa awali kwenye Edge ili kutambua lugha](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## Kazi ya ziada

[Endesha huduma nyingine kwenye edge](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Kionyozo**:
Hati hii imetafsiriwa kwa kutumia huduma ya tafsiri ya AI [Co-op Translator](https://github.com/Azure/co-op-translator). Ingawa tunajitahidi kupata usahihi, tafadhali fahamu kwamba tafsiri za kiotomatiki zinaweza kuwa na makosa au upungufu wa usahihi. Hati ya asili katika lugha yake halisi inapaswa kuchukuliwa kama chanzo cha mamlaka. Kwa taarifa muhimu, tafsiri ya kitaalamu inayofanywa na binadamu inapendekezwa. Hatutojibu kwa kuelewa vibaya au tafsiri potofu zinazotokea kutokana na matumizi ya tafsiri hii.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->