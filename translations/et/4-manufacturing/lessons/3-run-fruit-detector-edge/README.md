# Käivita oma puuviljade tuvastaja servaseadmes

![Selle õppetunni ülevaade visandina](../../../../../translated_images/et/lesson-17.bc333c3c35ba8e42.webp)

> Visandi autor [Nitya Narasimhan](https://github.com/nitya). Suurema versiooni nägemiseks klõpsa pildil.

See video annab ülevaate pildiklassifikaatorite käitamisest asjade interneti seadmetes. Seda teemat käsitletakse selles õppetunnis.

[![Custom Vision AI Azure IoT Edge'is](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## Eeltest

[Eeltest](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## Sissejuhatus

Eelmises õppetunnis kasutasid oma pildiklassifikaatorit küpsete ja toorete puuviljade eristamiseks, saates asjade interneti seadme kaameraga jäädvustatud pildi interneti kaudu pilveteenusesse. Need päringud võtavad aega ja maksavad raha ning olenevalt kasutatavate pildiandmete tüübist võivad tekitada ka privaatsusega seotud probleeme.

Selles õppetunnis saad teada, kuidas käitada masinõppe (ML) mudeleid servas – sinu enda võrgus töötavates asjade interneti seadmetes, mitte pilves. Saad teada servaarvutuse eelised ja puudused pilvandmetöötlusega võrreldes, kuidas juurutada oma tehisintellekti mudel servas ning kuidas sellele asjade interneti seadmest juurde pääseda.

Selles õppetunnis käsitleme järgmist:

* [Servaarvutus](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [IoT Edge'i seadme registreerimine](#register-an-iot-edge-device)
* [IoT Edge'i seadme häälestamine](#set-up-an-iot-edge-device)
* [Mudeli eksportimine](#export-your-model)
* [Konteineri juurutamiseks ettevalmistamine](#prepare-your-container-for-deployment)
* [Konteineri juurutamine](#deploy-your-container)
* [IoT Edge'i seadme kasutamine](#use-your-iot-edge-device)

## Servaarvutus

Servaarvutuse korral töötlevad arvutid asjade interneti andmeid võimalikult lähedal nende tekkekohale. Selle asemel et andmeid pilves töödelda, viiakse töötlemine pilve servale ehk sinu sisevõrku.

![Arhitektuuriskeem, millel on kujutatud pilves asuvad internetiteenused ja kohalikus võrgus asuvad asjade interneti seadmed](../../../../../translated_images/et/cloud-without-edge.b4da641f6022c95e.webp)

Seni käsitletud õppetundides kogusid seadmed andmeid ja saatsid need pilve analüüsimiseks, kus käivitati serverita funktsioone või tehisintellekti mudeleid.

![Arhitektuuriskeem, millel on kujutatud kohalikus võrgus asuvad asjade interneti seadmed, mis on ühendatud servaseadmetega, ning nende servaseadmete ühendus pilvega](../../../../../translated_images/et/cloud-with-edge.1e26462c62c126fe.webp)

Servaarvutuse korral viiakse osa pilveteenuseid pilvest välja ja samas võrgus asuvatesse arvutitesse, kus töötavad asjade interneti seadmed. Pilvega suheldakse ainult vajaduse korral. Näiteks saad servaseadmetes käitada tehisintellekti mudeleid, et analüüsida puuviljade küpsust, ning saata pilve tagasi ainult analüüsitulemused, näiteks küpsete ja toorete puuviljade arvu.

✅ Mõtle seni loodud asjade interneti rakenduste peale. Millised nende osad võiks serva üle viia?

### Eelised

Servaarvutuse eelised on järgmised:

1. **Kiirus** – servaarvutus sobib ideaalselt ajakriitiliste andmete jaoks, sest toimingud tehakse seadmega samas võrgus, selle asemel et saata päringuid interneti kaudu. See tagab suurema kiiruse, sest sisevõrgud võivad töötada internetiühendustest märksa kiiremini ja andmed läbivad palju lühema vahemaa.

    > 💁 Ehkki internetiühendustes kasutatakse valguskaableid, mis võimaldavad andmetel liikuda valguse kiirusel, võib andmete jõudmine pilveteenuse pakkujateni teisel pool maailma võtta aega. Näiteks kui saadad andmeid Euroopast USA pilveteenustesse, kulub andmetel Atlandi ookeani ületamiseks valguskaablis vähemalt 28 ms. Seejuures ei arvestata aega, mis kulub andmete Atlandi-ülese kaablini jõudmiseks, elektrisignaalide valgussignaalideks muutmiseks ja teisel pool tagasi elektrisignaalideks teisendamiseks ning valguskaablist pilveteenuse pakkujani jõudmiseks.

    Servaarvutus tekitab ka vähem võrguliiklust, vähendades riski, et andmed aeglustuvad internetiühenduse piiratud läbilaskevõime ummistumise tõttu.

1. **Kaugjuurdepääs** – servaarvutus töötab ka siis, kui ühendus on piiratud või puudub, või kui ühenduse pidev kasutamine on liiga kallis. Näiteks humanitaarkatastroofide piirkondades, kus taristu on piiratud, või arengumaades töötades.

1. **Väiksemad kulud** – andmete kogumine, salvestamine ja analüüsimine ning toimingute käivitamine servaseadmes vähendab pilveteenuste kasutamist, mis võib vähendada asjade interneti rakenduse kogukulu. Viimasel ajal on kasvanud servaarvutuseks mõeldud seadmete valik, näiteks tehisintellekti kiirendikaardid, nagu [NVIDIA Jetson Nano](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), mis võimaldavad käitada GPU-põhiseid töökoormusi seadmetes, mis maksavad vähem kui USA$100.

1. **Privaatsus ja turvalisus** – servaarvutuse korral jäävad andmed sinu võrku ja neid ei laadita pilve üles. See on sageli eelistatud tundlike ja isikut tuvastada võimaldavate andmete puhul, eriti kuna andmeid pole pärast analüüsimist vaja säilitada, mis vähendab märkimisväärselt andmelekkimise riski. Sellised andmed on näiteks meditsiiniandmed ja turvakaamerate salvestised.

1. **Ebaturvaliste seadmete haldamine** – kui sul on teadaolevate turvaaukudega seadmeid, mida sa ei soovi otse oma võrgu või internetiga ühendada, saad need ühendada eraldi võrku, kus asub IoT Edge'i lüüsiseade. Sellel servaseadmel võib olla ühendus ka sinu laiema võrgu või internetiga ning see saab hallata andmevooge mõlemas suunas.

1. **Tugi ühildumatutele seadmetele** – kui sul on seadmeid, mis ei saa IoT Hubiga ühendust luua, näiteks seadmeid, mis saavad ühenduda ainult HTTP kaudu, või seadmeid, mille ühendamiseks on ainult Bluetooth, saad kasutada lüüsiseadmena IoT Edge'i seadet, mis edastab sõnumeid IoT Hubile.

✅ Uuri lähemalt: milliseid muid eeliseid võib servaarvutus pakkuda?

### Puudused

Servaarvutusel on ka puudusi, mille tõttu võib pilv olla eelistatum lahendus:

1. **Mastaapsus ja paindlikkus** – pilvandmetöötlus saab võrgu- ja andmevajadustele reaalajas kohanduda, lisades või vähendades servereid ja muid ressursse. Servaarvutite lisamiseks tuleb käsitsi rohkem seadmeid lisada.

1. **Töökindlus ja vastupidavus** – pilvandmetöötlus pakub koondamise ja avariitaaste tagamiseks sageli mitut serverit eri asukohtades. Servas samaväärse koondamise saavutamine nõuab suuri investeeringuid ja palju seadistustööd.

1. **Hooldus** – pilveteenuse pakkujad hooldavad ja uuendavad süsteeme.

✅ Uuri lähemalt: milliseid muid puudusi võib servaarvutus kaasa tuua?

Puudused on tegelikult pilve kasutamise eeliste vastandid: pead need seadmed ise looma ja haldama, selle asemel et toetuda pilveteenuse pakkujate teadmistele ja mastaabieelistele.

Servaarvutuse olemus aitab mõningaid riske maandada. Näiteks kui tehases andmeid koguv servaseade hangib neid masinatelt, pole vaja mõelda mõnele avariitaaste stsenaariumile. Kui tehases kaob elekter, pole varuserga servaseadet vaja, sest ka seadmed, mis tekitavad servaseadme töödeldavaid andmeid, jäävad vooluta.

Asjade interneti süsteemides soovid sageli kasutada pilve- ja servaarvutust koos, rakendades kumbagi vastavalt süsteemi, selle klientide ja hooldajate vajadustele.

## Azure IoT Edge

![Azure IoT Edge'i logo](../../../../../translated_images/et/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge on teenus, mis aitab töökoormusi pilvest serva viia. Seadistad ühe seadme servaseadmeks ja saad pilvest sellele koodi juurutada. Nii saad ühendada pilve ja serva võimalused.

> 🎓 *Töökoormus* on mis tahes tööd tegeva teenuse nimetus, näiteks tehisintellekti mudelid, rakendused või serverita funktsioonid.

Näiteks saad treenida pilves pildiklassifikaatori ja juurutada selle seejärel pilvest servaseadmesse. Seejärel saadab asjade interneti seade pildid klassifitseerimiseks servaseadmesse, selle asemel et need interneti kaudu saata. Kui pead juurutama mudeli uue versiooni, saad selle pilves treenida ja kasutada IoT Edge'i mudeli servaseadmes uue versiooniga värskendamiseks.

> 🎓 IoT Edge'i juurutatud tarkvara nimetatakse *mooduliteks*. Vaikimisi käitab IoT Edge mooduleid, mis suhtlevad IoT Hubiga, näiteks `edgeAgent` ja `edgeHub` mooduleid. Pildiklassifikaatori juurutamisel juurutatakse see lisamoodulina.

IoT Edge on IoT Hubi sisse ehitatud, seega saad servaseadmeid hallata sama teenusega, mida kasutad asjade interneti seadmete haldamiseks, ja sama turbetasemega.

IoT Edge käitab koodi *konteinerites* – need on eraldatult töötavad iseseisvad rakendused, mis on sinu arvuti ülejäänud rakendustest isoleeritud. Konteiner käitub nagu eraldi arvuti sinu arvuti sees ning sellel on oma tarkvara, teenused ja rakendused. Enamasti ei pääse konteiner ligi millelegi sinu arvutis, kui sa just ei jaga sellega näiteks mõnda kausta. Seejärel pakub konteiner teenuseid avatud pordi kaudu, millega saad ühenduse luua või mille saad oma võrku avada.

![Veebipäring suunatakse konteinerisse](../../../../../translated_images/et/container-web-browser.4ee81dd4f0d8838c.webp)

Näiteks võib konteineris töötada veebisait pordil 80, mis on HTTP vaikeport. Seejärel saad selle oma arvutis samuti pordil 80 kättesaadavaks teha.

✅ Uuri lähemalt: loe konteinerite ning selliste teenuste nagu Docker või Moby kohta.

Custom Visioni abil saad pildiklassifikaatorid alla laadida ja konteineritena juurutada, käivitades need otse seadmes või juurutades IoT Edge'i kaudu. Kui need töötavad konteineris, saad neile juurde pääseda sama REST API abil nagu pilveversioonile, kuid lõpp-punkt osutab konteinerit käitavale servaseadmele.

## IoT Edge'i seadme registreerimine

IoT Edge'i seadme kasutamiseks tuleb see IoT Hubis registreerida.

### Ülesanne – IoT Edge'i seadme registreerimine

1. Loo IoT Hub `fruit-quality-detector` ressursirühmas. Pane sellele kordumatu nimi, mis põhineb `fruit-quality-detector`.

1. Registreeri IoT Hubis IoT Edge'i seade nimega `fruit-quality-detector-edge` Selleks kasutatav käsk sarnaneb tavalise, servaseadmeks mitteoleva seadme registreerimise käsuga, kuid lisad sellele lipu `--edge-enabled` .

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    Asenda `<hub_name>` oma IoT Hubi nimega.

1. Hangi järgmise käsuga oma seadme ühendusstring:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Asenda `<hub_name>` oma IoT Hubi nimega.

    Take a copy of the connection string that is shown in the output.

## IoT Edge'i seadme häälestamine

Kui oled loonud IoT Hubis servaseadme registreeringu, saad servaseadme häälestada.

### Ülesanne – IoT Edge'i käituskeskkonna installimine ja käivitamine

**IoT Edge'i käituskeskkond käitab ainult Linuxi konteinereid.** Seda saab käitada Linuxis või Windowsis Linuxi virtuaalmasinas.

* Kui kasutad asjade interneti seadmena Raspberry Pi-d, töötab see Linuxi toetatud versiooniga ja suudab käitada IoT Edge'i käituskeskkonda. Järgi juhendit [Azure IoT Edge'i installimine Linuxi jaoks Microsofti dokumentatsioonis](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) IoT Edge'i installimiseks ja ühendusstringi määramiseks.

    > 💁 Pea meeles, et Raspberry Pi OS on Debiani Linuxi variant.

* Kui sa ei kasuta Raspberry Pi-d, kuid sul on Linuxi arvuti, saad käitada IoT Edge'i käituskeskkonda. Järgi juhendit [Azure IoT Edge'i installimine Linuxi jaoks Microsofti dokumentatsioonis](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) IoT Edge'i installimiseks ja ühendusstringi määramiseks.

* Kui kasutad Windowsi, saad installida IoT Edge'i käituskeskkonna Linuxi virtuaalmasinasse, järgides juhendi [IoT Edge'i käituskeskkonna installimise ja käivitamise jaotist kiirjuhendis „Esimese IoT Edge'i mooduli juurutamine Windowsi seadmesse“ Microsofti dokumentatsioonis](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). Võid lõpetada, kui jõuad jaotiseni *Mooduli juurutamine* .

* Kui kasutad macOS-i, saad luua pilves virtuaalmasina (VM-i) kasutamiseks IoT Edge'i seadmena. Need on arvutid, mille saad pilves luua ja millele interneti kaudu juurde pääseda. Saad luua Linuxi virtuaalmasina, kuhu on IoT Edge installitud. Järgi juhendit [IoT Edge'i käitava virtuaalmasina loomine](vm-iotedge.md) ja järgi selleks antud juhiseid.

## Mudeli eksportimine

Klassifikaatori servas käitamiseks tuleb see Custom Visionist eksportida. Custom Vision saab luua kahte tüüpi mudeleid: standardmudeleid ja kompaktmudeleid. Kompaktsed mudelid kasutavad mudeli suuruse vähendamiseks mitmesuguseid võtteid, et mudeli saaks piisavalt väikeseks, nii et seda saab asjade interneti seadmetesse alla laadida ja juurutada.

Pildiklassifikaatori loomisel kasutasid *Food* domeeni ehk mudeliversiooni, mis on optimeeritud toidupiltide treenimiseks. Custom Visionis saad muuta oma projekti domeeni ja kasutada treeningandmeid uue domeeniga mudeli treenimiseks. Kõik Custom Visioni toetatud domeenid on saadaval standardsete ja kompaktsetena.

### Ülesanne – treeni oma mudelit Foodi (kompaktses) domeenis

1. Ava Custom Visioni portaal aadressil [CustomVision.ai](https://customvision.ai) ja logi sisse, kui portaal pole juba avatud. Seejärel ava oma `fruit-quality-detector` projekt.

1. Vali nupp **Settings** (sätted) (hammasrattaikoon)

1. Loendist *Domains* vali *Food (compact)*

1. Jaotises *Ekspordivõimalused*, veenduge, et *Põhiplatvormid (Tensorflow, CoreML, ONNX, ...)* oleks valitud.

1. Valige lehe Settings allosas **Salvesta muudatused**.

1. Treenige mudel uuesti, kasutades **Treeni** nuppu ja valides *Kiirtreening*.

### Ülesanne – mudeli eksportimine

Kui mudel on treenitud, tuleb see eksportida konteinerina.

1. Valige **Jõudlus** vahekaart ja leidke kompaktset domeeni kasutades treenitud uusim iteratsioon.

1. Valige **Ekspordi** nupp ülaosas.

1. Valige **DockerFile**, ja seejärel valige versioon, mis sobib teie servaseadmega:

    * Kui kasutate IoT Edge'i Linuxi- või Windowsi arvutis või virtuaalmasinas, valige *Linuxi* versioon.
    * Kui kasutate IoT Edge'i Raspberry Pi peal, valige *ARM-i (Raspberry Pi 3)* versioon.

    > 🎓 Docker on üks populaarsemaid tööriistu konteinerite haldamiseks ning DockerFile on juhiste kogum, mis kirjeldab, kuidas konteinerit seadistada.

1. Valige **Ekspordi** et Custom Vision looks vajalikud failid, seejärel **Laadi alla** nende ZIP-failina allalaadimiseks.

1. Salvestage failid oma arvutisse ja pakkige kaust seejärel lahti.

## Valmistage konteiner juurutamiseks ette

![Konteinerid koostatakse ja saadetakse konteineriregistrisse ning juurutatakse sealt IoT Edge'i abil servaseadmesse](../../../../../translated_images/et/container-edge-flow.c246050dd60ceefd.webp)

Kui olete mudeli alla laadinud, tuleb see koostada konteineriks ja seejärel saata konteineriregistrisse – veebipõhisesse asukohta, kus saate konteinereid talletada. Seejärel saab IoT Edge konteineri registrist alla laadida ja teie seadmesse saata.

![Azure Container Registry logo](../../../../../translated_images/et/azure-container-registry-logo.09494206991d4b29.webp)

Selles õppetunnis kasutate konteineriregistrina Azure Container Registryt. See ei ole tasuta teenus, seega kulude säästmiseks veenduge, et [kustutate oma projekti](../../../clean-up.md) kui olete lõpetanud.

> 💁 Azure Container Registry kasutamise kulud leiate lehelt [Azure Container Registry hinnad](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### Ülesanne – Dockeri installimine

Klassifikaatori koostamiseks ja juurutamiseks võib olla vaja installida [Docker](https://www.docker.com/).

Seda on vaja teha ainult siis, kui plaanite konteineri koostada muus seadmes kui selles, kuhu installisite IoT Edge'i – IoT Edge'i installimisel installitakse Docker teie eest.

1. Kui koostate Dockeri konteineri muus seadmes kui IoT Edge'i seade, järgige Dockeri installimisjuhiseid lehel [Dockeri installimine](https://www.docker.com/products/docker-desktop) et installida Docker Desktop või Dockeri mootor. Veenduge, et see pärast installimist töötab.

### Ülesanne – konteineriregistri ressursi loomine

1. Azure Container Registry ressursi loomiseks käivitage terminalis või käsuviibas järgmine käsk:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    Asendage `<Container registry name>` see konteineriregistri kordumatu nimega, kasutades ainult tähti ja numbreid. Võtke aluseks `fruitqualitydetector`. See nimi lisatakse konteineriregistri juurdepääsu URL-ile, seega peab see olema ülemaailmselt kordumatu.

1. Azure Container Registry kontole sisselogimiseks käivitage järgmine käsk:

    ```sh
    az acr login --name <Container registry name>
    ```

    Asendage `<Container registry name>` selle nimega, mille valisite oma konteineriregistrile.

1. Seadke konteineriregister administraatorirežiimi, et saaksite järgmise käsuga parooli luua:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    Asendage `<Container registry name>` selle nimega, mille valisite oma konteineriregistrile.

1. Looge järgmise käsuga oma konteineriregistrile paroolid:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    Asendage `<Container registry name>` selle nimega, mille valisite oma konteineriregistrile.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### Ülesanne – konteineri koostamine

Custom Visionist allalaaditud fail oli DockerFile, mis sisaldas juhiseid konteineri koostamiseks, ning rakenduse koodi, mida käitatakse konteineris teie kohandatud visioonimudeli majutamiseks koos REST API-ga, mille kaudu mudelit kasutada. DockerFile'i abil saate Dockeriga koostada märgistatud konteineri ja seejärel saata selle oma konteineriregistrisse.

> 🎓 Konteineritele määratakse silt, mis tähistab nende nime ja versiooni. Kui peate konteinerit värskendama, saate selle koostada sama sildiga, kuid uuema versiooniga.

1. Avage terminal või käsuviip ja liikuge Custom Visionist allalaaditud lahtipakitud mudelini.

1. Kujutise koostamiseks ja märgistamiseks käivitage järgmine käsk:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    Asendage `<platform>` selle platvormiga, millel seda konteinerit käitatakse. Kui kasutate IoT Edge'i Raspberry Pi peal, määrake selle väärtuseks `linux/armhf`, muul juhul määrake selle väärtuseks `linux/amd64`.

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

### Ülesanne – konteineri saatmine konteineriregistrisse

1. Konteineri saatmiseks oma konteineriregistrisse kasutage järgmist käsku:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    Asendage `<Container registry name>` selle nimega, mille valisite oma konteineriregistrile.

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

1. Saatmise kontrollimiseks saate järgmise käsuga loetleda registris olevad konteinerid:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    Asendage `<Container registry name>` selle nimega, mille valisite oma konteineriregistrile.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    Väljundis näete oma klassifikaatorit.

## Konteineri juurutamine

Nüüd saab teie konteineri juurutada IoT Edge'i seadmesse. Selleks peate määratlema juurutusmanifesti – JSON-dokumendi, milles on loetletud servaseadmesse juurutatavad moodulid.

### Ülesanne – juurutusmanifesti loomine

1. Looge uus fail nimega `deployment.json` kusagil oma arvutis.

1. Lisage sellesse faili järgmine sisu:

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

    > 💁 Selle faili leiate kaustast [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) .

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. Käivitage juurutusmanifesti sisaldavast kaustast järgmine käsk:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    Asendage `<hub_name>` oma IoT Hubi nimega.

    The image classifier module will be deployed to your edge device.

### Ülesanne – klassifikaatori töötamise kontrollimine

1. Ühendage IoT Edge'i seadmega:

    * Kui kasutate IoT Edge'i käitamiseks Raspberry Pi-d, looge ühendus SSH kaudu kas terminalist või VS Code'i kaug-SSH-seansi kaudu
    * Kui kasutate IoT Edge'i Windowsis Linuxi konteineris, järgige juhendi [konfiguratsiooni õnnestumise kontrollimine](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) samme, et luua ühendus IoT Edge'i seadmega.
    * Kui kasutate IoT Edge'i virtuaalmasinas, saate masinasse SSH kaudu sisse logida, kasutades `adminUsername` ja `password` mida kasutasite virtuaalmasina loomisel, ning IP-aadressi või DNS-nime:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        Või:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        Sisestage küsimise korral oma parool

1. Kui olete ühenduse loonud, käivitage IoT Edge'i moodulite loendi kuvamiseks järgmine käsk:

    ```sh
    iotedge list
    ```

    > 💁 Võimalik, et peate selle käsu käivitama valikuga `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. Kontrollige kujutise klassifikaatori mooduli logisid järgmise käsuga:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 Võimalik, et peate selle käsu käivitama valikuga `sudo`.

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

### Ülesanne – kujutise klassifikaatori testimine

1. Kujutise klassifikaatori testimiseks saate kasutada CURL-i, sisestades IoT Edge'i agenti käitava arvuti IP-aadressi või hostinime. Leidke IP-aadress:

    * Kui kasutate sama arvutit, kus IoT Edge töötab, saate hostinimena kasutada `localhost` .
    * Kui kasutate virtuaalmasinat, saate kasutada selle IP-aadressi või DNS-nime
    * Vastasel juhul saate hankida IoT Edge'i käitava masina IP-aadressi:
      * Windows 10 puhul järgige juhendit [IP-aadressi leidmine](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * macOS-i puhul järgige juhendit [IP-aadressi leidmine Macis](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * Linuxi puhul vaadake oma privaatse IP-aadressi leidmise jaotist juhendis [IP-aadressi leidmine Linuxis](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. Saate konteinerit kohaliku failiga testida, käivitades järgmise curl-käsu:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    Asendage `<IP address or name>` IoT Edge'i käitava arvuti IP-aadressi või hostinimega. Asendage `<file_Name>` testitava faili nimega.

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

    > 💁 Ennustusvõtit pole siin vaja esitada, kuna see ei kasuta Azure'i ressurssi. Selle asemel seadistataks turve sisevõrgus vastavalt selle turbenõuetele, mitte ei toetutaks avalikule lõpp-punktile ja API-võtmele.

## IoT Edge'i seadme kasutamine

Nüüd, kui kujutise klassifikaator on IoT Edge'i seadmesse juurutatud, saate seda oma IoT-seadmest kasutada.

### Ülesanne – IoT Edge'i seadme kasutamine

Kasutage asjakohast juhendit, et klassifitseerida pilte IoT Edge'i klassifikaatori abil:

* [Arduino – Wio Terminal](wio-terminal.md)
* [Üheplaadiarvuti – Raspberry Pi/Virtuaalne IoT-seade](single-board-computer.md)

### Mudeli ümbertreenimine

Üks IoT Edge'is kujutise klassifikaatorite käitamise miinuseid on see, et need pole ühendatud teie Custom Visioni projektiga. Kui vaatate Custom Visionis vahekaarti **Ennustused** , ei näe te pilte, mis klassifitseeriti servapõhise klassifikaatori abil.

Nii see peabki olema – pilte ei saadeta klassifitseerimiseks pilve, seega pole need pilves saadaval. IoT Edge'i kasutamise üks eeliseid on privaatsus, mis tagab, et pildid ei lahku teie võrgust. Teine eelis on võimalus töötada võrguühenduseta, nii et seadme internetiühenduse puudumisel ei pea pilte üles laadima. Puuduseks on mudeli täiustamine – peate rakendama teistsuguse viisi piltide talletamiseks, et neid saaks käsitsi uuesti klassifitseerida ning kujutise klassifikaatorit täiustada ja uuesti treenida.

✅ Mõelge, kuidas pilte klassifikaatori ümbertreenimiseks üles laadida.

---

## 🚀 Väljakutse

Tehisintellekti mudelite käitamine servaseadmetes võib olla kiirem kui pilves, sest võrguteekond on lühem. See võib olla ka aeglasem, kuna mudelit käitav riistvara ei pruugi olla sama võimas kui pilves.

Mõõtke ja võrrelge, kas päring teie servaseadmesse on kiirem või aeglasem kui päring pilve. Mõelge erinevuse või selle puudumise põhjustele. Uurige võimalusi tehisintellekti mudelite kiiremaks käitamiseks servas spetsiaalse riistvara abil.

## Loengu lõpu viktoriin

[Loengu lõpu viktoriin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## Ülevaade ja iseseisev õpe

* Lugege konteinerite kohta lisateavet [Wikipedias asuvalt operatsioonisüsteemi taseme virtualiseerimise lehelt](https://wikipedia.org/wiki/OS-level_virtualization)
* Lugege servandmetöötluse kohta lisateavet, keskendudes sellele, kuidas 5G aitab servandmetöötlust laiendada, artiklist [Mis on servandmetöötlus ja miks see oluline on? NetworkWorldi artikkel](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* Vaadake lisateavet tehisintellekti teenuste käitamise kohta IoT Edge'is, vaadates saadet [Õppige Microsoft Channel9 saates Learn Live kasutama Azure IoT Edge'i eelehitatud tehisintellektiteenuses servas keele tuvastamiseks](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## Ülesanne

[Käivitage servas muid teenuseid](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->