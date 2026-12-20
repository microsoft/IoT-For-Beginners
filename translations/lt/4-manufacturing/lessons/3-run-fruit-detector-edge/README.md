# Paleiskite vaisių detektorių krašte

![Šios pamokos apžvalga, pateikta sketchnote forma](../../../../../translated_images/lt/lesson-17.bc333c3c35ba8e42.webp)

> Sketchnote sukūrė [Nitya Narasimhan](https://github.com/nitya). Spustelėkite vaizdą, kad pamatytumėte didesnę jo versiją.

Šiame vaizdo įraše apžvelgiama, kaip IoT įrenginiuose paleisti vaizdų klasifikatorius. Tai šioje pamokoje nagrinėjama tema.

[![Custom Vision AI sistemoje Azure IoT Edge](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## Testas prieš pamoką

[Testas prieš pamoką](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## Įvadas

Praeitoje pamokoje naudojote vaizdų klasifikatorių prinokusiems ir neprinokusiems vaisiams klasifikuoti. Vaizdas, užfiksuotas IoT įrenginio kamera, internetu buvo nusiųstas į debesijos paslaugą. Tokie kreipiniai užtrunka, kainuoja, o, atsižvelgiant į naudojamų vaizdų duomenų pobūdį, gali kelti ir privatumo problemų.

Šioje pamokoje sužinosite, kaip vykdyti mašininio mokymosi (ML) modelius krašte – IoT įrenginiuose, veikiančiuose jūsų tinkle, o ne debesijoje. Sužinosite apie kraštinio ir debesijos skaičiavimo privalumus bei trūkumus, kaip įdiegti DI modelį krašte ir kaip jį pasiekti iš IoT įrenginio.

Šioje pamokoje aptarsime:

* [Kraštinį skaičiavimą](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [IoT Edge įrenginio registravimą](#register-an-iot-edge-device)
* [IoT Edge įrenginio parengimą](#set-up-an-iot-edge-device)
* [Modelio eksportavimą](#export-your-model)
* [Konteinerio parengimą diegti](#prepare-your-container-for-deployment)
* [Konteinerio diegimą](#deploy-your-container)
* [IoT Edge įrenginio naudojimą](#use-your-iot-edge-device)

## Kraštinis skaičiavimas

Kraštinis skaičiavimas – tai IoT duomenų apdorojimas kuo arčiau jų generavimo vietos. Užuot apdorojus duomenis debesijoje, apdorojimas perkeliamas į debesijos kraštą – į jūsų vidinį tinklą.

![Architektūros diagrama, kurioje pavaizduotos debesijos interneto paslaugos ir vietiniame tinkle esantys IoT įrenginiai](../../../../../translated_images/lt/cloud-without-edge.b4da641f6022c95e.webp)

Iki šiol pamokose įrenginiai rinko duomenis ir siuntė juos į debesiją analizei, o ten buvo vykdomos beserverės funkcijos arba DI modeliai.

![Architektūros diagrama, kurioje pavaizduoti vietiniame tinkle esantys IoT įrenginiai, prijungti prie krašto įrenginių, o šie – prie debesijos](../../../../../translated_images/lt/cloud-with-edge.1e26462c62c126fe.webp)

Kraštinis skaičiavimas – tai kai kurios debesijos paslaugos perkeliamos iš debesijos į kompiuterius, veikiančius tame pačiame tinkle kaip IoT įrenginiai, o su debesija susisiekiama tik prireikus. Pavyzdžiui, krašto įrenginiuose galite vykdyti DI modelius, kurie įvertina vaisių prinokimą, o į debesiją siųsti tik analizės rezultatus, pavyzdžiui, prinokusių ir neprinokusių vaisių skaičių.

✅ Pagalvokite apie iki šiol sukurtas IoT programas. Kurias jų dalis būtų galima perkelti į kraštą?

### Privalumai

Kraštinio skaičiavimo privalumai:

1. **Sparta** – kraštinis skaičiavimas idealiai tinka laiko požiūriu jautriems duomenims, nes veiksmai atliekami tame pačiame tinkle kaip įrenginys, užuot siuntus užklausas internetu. Taip užtikrinama didesnė sparta, nes vidiniai tinklai gali veikti gerokai sparčiau nei interneto ryšys, o duomenims tenka nukeliauti daug trumpesnį atstumą.

    > 💁 Nors interneto ryšiui naudojami šviesolaidiniai kabeliai, kuriais duomenys gali keliauti šviesos greičiu, jiems vis tiek gali prireikti laiko, kad pasiektų debesijos paslaugų teikėjus kitoje pasaulio pusėje. Pavyzdžiui, siunčiant duomenis iš Europos į debesijos paslaugas JAV, duomenims šviesolaidiniu kabeliu per Atlantą nukeliauti prireikia mažiausiai 28 ms. Čia dar neįskaičiuotas laikas, per kurį duomenys pasiekia transatlantinį kabelį, elektriniai signalai paverčiami šviesos signalais ir vėl elektriniais kitoje pusėje, o tada duomenys kabeliu pasiekia debesijos paslaugų teikėją.

    Kraštiniam skaičiavimui taip pat reikia mažiau tinklo srauto, todėl sumažėja rizika, kad dėl riboto interneto ryšio pralaidumo duomenų perdavimas sulėtės.

1. **Nuotolinis pasiekiamumas** – kraštinis skaičiavimas veikia net tada, kai ryšys ribotas arba jo nėra, arba kai nuolatinis ryšys per brangus. Pavyzdžiui, dirbant humanitarinės pagalbos teikimo vietovėse, kuriose infrastruktūra ribota, arba besivystančiose šalyse.

1. **Mažesnės išlaidos** – renkant, saugant ir analizuojant duomenis bei inicijuojant veiksmus krašto įrenginyje, mažiau naudojamasi debesijos paslaugomis, todėl gali sumažėti bendrosios IoT programos išlaidos. Pastaruoju metu daugėja kraštiniam skaičiavimui skirtų įrenginių, pavyzdžiui, DI spartinimo plokščių, tokių kaip [NVIDIA Jetson Nano](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), kuriose DI užduotims atlikti naudojama GPU pagrindu veikianti aparatinė įranga, o patys įrenginiai kainuoja mažiau nei 100 JAV dolerių.$100.

1. **Privatumas ir saugumas** – naudojant kraštinį skaičiavimą duomenys lieka jūsų tinkle ir nėra įkeliami į debesiją. Tai dažnai pageidautina tvarkant jautrią ir asmens tapatybę nustatančią informaciją, ypač todėl, kad išanalizuotų duomenų nereikia saugoti, o tai gerokai sumažina duomenų nutekėjimo riziką. Pavyzdžiui, tai gali būti medicininiai duomenys ir apsaugos kamerų įrašai.

1. **Nesaugių įrenginių tvarkymas** – jei turite žinomų saugumo spragų turinčių įrenginių, kurių nenorite tiesiogiai prijungti prie savo tinklo ar interneto, galite prijungti juos prie atskiro tinklo kartu su IoT Edge šliuzo įrenginiu. Šis krašto įrenginys gali būti prijungtas ir prie platesnio jūsų tinklo arba interneto bei valdyti duomenų srautus abiem kryptimis.

1. **Nepalaikomų įrenginių palaikymas** – jei turite įrenginių, kurie negali prisijungti prie IoT Hub, pavyzdžiui, galinčių prisijungti tik per HTTP arba turinčių tik „Bluetooth“ ryšį, galite naudoti IoT krašto įrenginį kaip šliuzą, kuris persiunčia pranešimus į IoT Hub.

✅ Pasidomėkite: kokių dar privalumų gali turėti kraštinis skaičiavimas?

### Trūkumai

Kraštinis skaičiavimas turi ir trūkumų, todėl kai kuriais atvejais geriau rinktis debesiją:

1. **Mastelis ir lankstumas** – debesijos skaičiavimą galima pritaikyti prie tinklo ir duomenų poreikių realiuoju laiku, didinant arba mažinant serverių ir kitų išteklių skaičių. Norint pridėti daugiau krašto kompiuterių, reikia rankiniu būdu prijungti daugiau įrenginių.

1. **Patikimumas ir atsparumas** – debesijos skaičiavimo paslaugos teikiamos naudojant kelis serverius, dažnai skirtingose vietovėse, kad būtų užtikrintas rezervavimas ir atkūrimas po nelaimių. Norint pasiekti tokį patį rezervavimo lygį krašte, reikia daug investuoti ir atlikti nemažai konfigūravimo darbų.

1. **Priežiūra** – debesijos paslaugų teikėjai rūpinasi sistemų priežiūra ir naujinimais.

✅ Pasidomėkite: kokių dar trūkumų gali turėti kraštinis skaičiavimas?

Kraštinio skaičiavimo trūkumai iš esmės yra priešingi debesijos naudojimo privalumams: šiuos įrenginius turite sukurti ir valdyti patys, o ne pasikliauti debesijos paslaugų teikėjų patirtimi ir mastu.

Kai kurias rizikas sušvelnina pati kraštinio skaičiavimo prigimtis. Pavyzdžiui, jei gamykloje veikiantis krašto įrenginys renka duomenis iš įrenginių, jums nereikia rūpintis kai kuriais atkūrimo po nelaimių scenarijais. Jei gamykloje dingsta elektra, atsarginio krašto įrenginio nereikia, nes duomenis generuojančios mašinos, kurių duomenis apdoroja krašto įrenginys, taip pat neveiks.

IoT sistemose dažnai norėsite derinti debesijos ir kraštinį skaičiavimą, kiekvieną paslaugą naudodami pagal sistemos, jos klientų ir prižiūrėtojų poreikius.

## Azure IoT Edge

![Azure IoT Edge logotipas](../../../../../translated_images/lt/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge – tai paslauga, padedanti perkelti darbo krūvius iš debesijos į kraštą. Krašto įrenginiu nustatote įrenginį, o tada iš debesijos galite į jį įdiegti kodą. Taip galite derinti debesijos ir krašto galimybes.

> 🎓 *Darbo krūvis* – tai terminas, apibūdinantis bet kokią užduotis atliekančią paslaugą, pavyzdžiui, DI modelius, programas arba beserveres funkcijas.

Pavyzdžiui, galite apmokyti vaizdų klasifikatorių debesijoje, o tada iš debesijos įdiegti jį krašto įrenginyje. Tuomet IoT įrenginys siunčia vaizdus klasifikuoti į krašto įrenginį, o ne internetu. Jei reikia įdiegti naują modelio versiją, galite apmokyti ją debesijoje ir naudodami IoT Edge atnaujinti krašto įrenginyje esantį modelį.

> 🎓 IoT Edge įdiegtos programinės įrangos dalys vadinamos *moduliais*. Pagal numatytuosius nustatymus IoT Edge vykdo su IoT Hub susisiekančius modulius, pavyzdžiui, `edgeAgent` ir `edgeHub` modulius. Įdiegus vaizdų klasifikatorių, jis įdiegiamas kaip papildomas modulis.

IoT Edge yra integruota į IoT Hub, todėl krašto įrenginius galite valdyti naudodami tą pačią paslaugą, kurią naudojate IoT įrenginiams valdyti, ir užtikrinti tokį patį saugumo lygį.

IoT Edge vykdo kodą, pateiktą *konteineriuose* – tai savarankiškos programos, veikiančios izoliuotai nuo kitų kompiuteryje esančių programų. Paleistas konteineris veikia tarsi atskiras kompiuteris jūsų kompiuteryje, turintis savo programinę įrangą, paslaugas ir programas. Paprastai konteineriai negali pasiekti nieko jūsų kompiuteryje, nebent nuspręsite bendrinti, pavyzdžiui, aplanką su konteineriu. Tada konteineris pateikia paslaugas per atvirą prievadą, prie kurio galite prisijungti arba kurį galite atverti savo tinkle.

![Žiniatinklio užklausa, nukreipta į konteinerį](../../../../../translated_images/lt/container-web-browser.4ee81dd4f0d8838c.webp)

Pavyzdžiui, galite turėti konteinerį, kuriame svetainė veikia 80 prievade, numatytajame HTTP prievade, ir atverti ją iš savo kompiuterio taip pat per 80 prievadą.

✅ Pasidomėkite: paskaitykite apie konteinerius ir tokias paslaugas kaip Docker ar Moby.

Naudodami Custom Vision galite atsisiųsti vaizdų klasifikatorius ir įdiegti juos kaip konteinerius – tiesiai įrenginyje arba per IoT Edge. Paleisti konteineryje, jie pasiekiami per tą pačią REST API kaip ir debesijos versija, tik galutinis taškas nurodo krašto įrenginį, kuriame veikia konteineris.

## IoT Edge įrenginio registravimas

Norint naudoti IoT Edge įrenginį, jį reikia užregistruoti IoT Hub.

### Užduotis – užregistruoti IoT Edge įrenginį

1. Sukurkite IoT Hub išteklių grupėje `fruit-quality-detector` Suteikite jam unikalų pavadinimą, paremtą `fruit-quality-detector`.

1. Užregistruokite IoT Edge įrenginį, pavadintą `fruit-quality-detector-edge` savo IoT Hub. Tam skirta komanda panaši į komandą, naudojamą ne krašto įrenginiui užregistruoti, tik reikia perduoti `--edge-enabled` vėliavėlę.

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    Vietoj `<hub_name>` įrašykite savo IoT Hub pavadinimą.

1. Gaukite įrenginio ryšio eilutę naudodami šią komandą:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Vietoj `<hub_name>` įrašykite savo IoT Hub pavadinimą.

    Take a copy of the connection string that is shown in the output.

## IoT Edge įrenginio parengimas

Užregistravę krašto įrenginį savo IoT Hub, galite jį parengti.

### Užduotis – įdiegti ir paleisti IoT Edge vykdymo aplinką

**IoT Edge vykdymo aplinka palaiko tik Linux konteinerius.** Ją galima paleisti Linux sistemoje arba Windows sistemoje naudojant Linux virtualiąsias mašinas.

* Jei kaip IoT įrenginį naudojate Raspberry Pi, jame veikia palaikoma Linux versija ir galima paleisti IoT Edge vykdymo aplinką. Vadovaukitės [„Microsoft“ dokumentuose pateiktu vadovu, kaip įdiegti Azure IoT Edge Linux sistemoje](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) kad įdiegtumėte IoT Edge ir nustatytumėte ryšio eilutę.

    > 💁 Atminkite, kad Raspberry Pi OS yra Debian Linux variantas.

* Jei nenaudojate Raspberry Pi, bet turite Linux kompiuterį, jame galite paleisti IoT Edge vykdymo aplinką. Vadovaukitės [„Microsoft“ dokumentuose pateiktu vadovu, kaip įdiegti Azure IoT Edge Linux sistemoje](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) kad įdiegtumėte IoT Edge ir nustatytumėte ryšio eilutę.

* Jei naudojate Windows, galite įdiegti IoT Edge vykdymo aplinką Linux virtualiojoje mašinoje, vadovaudamiesi [„Microsoft“ dokumentų trumposios pradžios vadovo „Pirmojo IoT Edge modulio diegimas Windows įrenginyje“ skyriumi „IoT Edge vykdymo aplinkos įdiegimas ir paleidimas“](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). Galite sustoti, kai pasieksite *modulio diegimo* skyrių.

* Jei naudojate macOS, galite sukurti virtualiąją mašiną (VM) debesijoje, kurią naudosite kaip IoT Edge įrenginį. Tai kompiuteriai, kuriuos galima sukurti debesijoje ir pasiekti internetu. Galite sukurti Linux VM, kurioje įdiegtas IoT Edge. Vadovaukitės [vadovu, kaip sukurti virtualiąją mašiną, kurioje veikia IoT Edge](vm-iotedge.md) ir sužinosite, kaip tai padaryti.

## Modelio eksportavimas

Norint klasifikatorių vykdyti krašte, jį reikia eksportuoti iš Custom Vision. Custom Vision gali generuoti dviejų tipų modelius – standartinius ir kompaktiškus. Kompaktiškuose modeliuose naudojami įvairūs būdai, padedantys sumažinti modelio dydį, kad jį būtų galima atsisiųsti ir įdiegti IoT įrenginiuose.

Kurdami vaizdų klasifikatorių naudojote *Food* domeną – modelio versiją, optimizuotą maisto vaizdams apmokyti. Custom Vision galite pakeisti projekto domeną ir pagal savo mokymo duomenis apmokyti naują modelį su nauju domenu. Visi Custom Vision palaikomi domenai gali būti standartiniai arba kompaktiški.

### Užduotis – apmokyti modelį naudojant Food (kompaktišką) domeną

1. Atidarykite Custom Vision portalą adresu [CustomVision.ai](https://customvision.ai) ir prisijunkite, jei dar nesate prisijungę. Tada atidarykite savo `fruit-quality-detector` projektą.

1. Pasirinkite **„Settings“** mygtuką (⚙ piktogramą)

1. Sąraše *„Domains“* pasirinkite *Food (kompaktišką)*

1. Skiltyje *Eksportavimo galimybės*, įsitikinkite, kad *Pagrindinės platformos (Tensorflow, CoreML, ONNX, ...)* yra pasirinkta.

1. Nustatymų puslapio apačioje pasirinkite **Išsaugoti pakeitimus**.

1. Iš naujo apmokykite modelį naudodami mygtuką **Apmokyti** pasirinkdami *Greitasis apmokymas*.

### Užduotis – eksportuoti modelį

Kai modelis bus apmokytas, jį reikia eksportuoti kaip konteinerį.

1. Pasirinkite skirtuką **Našumas** ir raskite naujausią iteraciją, apmokytą naudojant kompaktišką domeną.

1. Pasirinkite **Eksportuoti** mygtuką viršuje.

1. Pasirinkite **DockerFile**, tada pasirinkite versiją, atitinkančią jūsų kraštinį įrenginį:

    * Jei naudojate IoT Edge „Linux“ kompiuteryje, „Windows“ kompiuteryje arba virtualiojoje mašinoje, pasirinkite *Linux* versiją.
    * Jei naudojate IoT Edge Raspberry Pi įrenginyje, pasirinkite *ARM (Raspberry Pi 3)* versiją.

    > 🎓 Docker yra vienas populiariausių įrankių konteineriams valdyti, o DockerFile yra instrukcijų rinkinys, nurodantis, kaip nustatyti konteinerį.

1. Pasirinkite **Eksportuoti** kad Custom Vision sukurtų reikiamus failus, tada pasirinkite **Atsisiųsti** ir atsisiųskite juos ZIP faile.

1. Išsaugokite failus savo kompiuteryje, tada išskleiskite aplanką.

## Paruoškite konteinerį diegimui

![Konteineriai sukuriami, tada įkeliami į konteinerių registrą, o iš jo, naudojant IoT Edge, įdiegiami į kraštinį įrenginį](../../../../../translated_images/lt/container-edge-flow.c246050dd60ceefd.webp)

Atsisiųstą modelį reikia sukurti kaip konteinerį, tada įkelti į konteinerių registrą – internetinę vietą, kurioje galite saugoti konteinerius. Tuomet IoT Edge gali atsisiųsti konteinerį iš registro ir įkelti jį į jūsų įrenginį.

![„Azure Container Registry“ logotipas](../../../../../translated_images/lt/azure-container-registry-logo.09494206991d4b29.webp)

Šioje pamokoje naudosite „Azure Container Registry“. Tai nėra nemokama paslauga, todėl, kad sutaupytumėte, būtinai [išvalykite savo projektą](../../../clean-up.md) kai baigsite.

> 💁 „Azure Container Registry“ naudojimo kainas galite peržiūrėti [„Azure Container Registry“ kainų puslapyje](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### Užduotis – įdiegti Docker

Norint sukurti ir įdiegti klasifikatorių, gali reikėti įdiegti [Docker](https://www.docker.com/).

Tai reikės atlikti tik tuo atveju, jei planuojate kurti konteinerį kitame įrenginyje nei tas, kuriame įdiegėte IoT Edge. Diegiant IoT Edge, Docker įdiegiamas automatiškai.

1. Jei Docker konteinerį kuriate kitame įrenginyje nei IoT Edge įrenginys, vadovaukitės Docker diegimo instrukcijomis, pateiktomis [Docker diegimo puslapyje](https://www.docker.com/products/docker-desktop) kad įdiegtumėte Docker Desktop arba Docker variklį. Įsitikinkite, kad po įdiegimo jis veikia.

### Užduotis – sukurti konteinerių registro išteklių

1. Terminale arba komandų eilutėje paleiskite šią komandą, kad sukurtumėte „Azure Container Registry“ išteklių:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    Pakeiskite `<Container registry name>` unikaliu konteinerių registro pavadinimu, naudodami tik raides ir skaičius. Pavadinimą sugalvokite pagal `fruitqualitydetector`. Šis pavadinimas tampa konteinerių registro URL dalimi, todėl turi būti unikalus visame pasaulyje.

1. Prisijunkite prie „Azure Container Registry“ vykdydami šią komandą:

    ```sh
    az acr login --name <Container registry name>
    ```

    Pakeiskite `<Container registry name>` konteinerių registro pavadinimu, kurį naudojote.

1. Įjunkite konteinerių registro administratoriaus režimą, kad galėtumėte sugeneruoti slaptažodį, vykdydami šią komandą:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    Pakeiskite `<Container registry name>` konteinerių registro pavadinimu, kurį naudojote.

1. Sugeneruokite konteinerių registro slaptažodžius vykdydami šią komandą:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    Pakeiskite `<Container registry name>` konteinerių registro pavadinimu, kurį naudojote.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### Užduotis – sukurti konteinerį

Iš Custom Vision atsisiuntėte DockerFile failą su instrukcijomis, kaip sukurti konteinerį, ir programos kodu, kuris bus vykdomas konteineryje, kad jame veiktų jūsų „Custom Vision“ modelis, taip pat REST API, skirta jam iškviesti. Naudodami Docker galite iš DockerFile sukurti pažymėtą konteinerį, tada įkelti jį į savo konteinerių registrą.

> 🎓 Konteineriams priskiriama žyma, kurioje nurodomas jų pavadinimas ir versija. Kai reikia atnaujinti konteinerį, galite sukurti jį su ta pačia žyma, bet naujesne versija.

1. Atidarykite terminalą arba komandų eilutę ir pereikite į išskleistą modelio aplanką, kurį atsisiuntėte iš Custom Vision.

1. Vykdykite šią komandą, kad sukurtumėte ir pažymėtumėte atvaizdą:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    Pakeiskite `<platform>` platforma, kurioje veiks šis konteineris. Jei IoT Edge naudojate Raspberry Pi įrenginyje, nustatykite reikšmę `linux/armhf`, kitu atveju nustatykite reikšmę `linux/amd64`.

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

### Užduotis – įkelti konteinerį į konteinerių registrą

1. Naudokite šią komandą, kad įkeltumėte konteinerį į konteinerių registrą:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    Pakeiskite `<Container registry name>` konteinerių registro pavadinimu, kurį naudojote.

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

1. Norėdami patikrinti, ar įkėlimas pavyko, vykdykite šią komandą ir pateikite registre esančių konteinerių sąrašą:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    Pakeiskite `<Container registry name>` konteinerių registro pavadinimu, kurį naudojote.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    Išvestyje matysite pateiktą klasifikatorių.

## Įdiekite konteinerį

Dabar jūsų konteinerį galima įdiegti į IoT Edge įrenginį. Tam reikia apibrėžti diegimo aprašą – JSON dokumentą, kuriame išvardyti į kraštinį įrenginį diegiami moduliai.

### Užduotis – sukurti diegimo aprašą

1. Sukurkite naują failą pavadinimu `deployment.json` bet kurioje kompiuterio vietoje.

1. Į šį failą įtraukite:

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

    > 💁 Šį failą rasite aplanke [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) .

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. Aplanke, kuriame yra diegimo aprašas, vykdykite šią komandą:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    Pakeiskite `<hub_name>` savo IoT Hub pavadinimu.

    The image classifier module will be deployed to your edge device.

### Užduotis – patikrinti, ar klasifikatorius veikia

1. Prisijunkite prie IoT Edge įrenginio:

    * Jei IoT Edge naudojate Raspberry Pi įrenginyje, prisijunkite per SSH terminale arba naudodami nuotolinę SSH sesiją VS Code
    * Jei IoT Edge naudojate „Linux“ konteineryje sistemoje „Windows“, atlikite nurodytus veiksmus vadove [sėkmingos konfigūracijos patikra](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) ir prisijunkite prie IoT Edge įrenginio.
    * Jei IoT Edge naudojate virtualiojoje mašinoje, prie jos galite prisijungti per SSH naudodami `adminUsername` ir `password` nustatytus kuriant VM, taip pat naudodami IP adresą arba DNS vardą:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        Arba:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        Kai būsite paraginti, įveskite slaptažodį

1. Prisijungę vykdykite šią komandą, kad gautumėte IoT Edge modulių sąrašą:

    ```sh
    iotedge list
    ```

    > 💁 Gali reikėti šią komandą vykdyti naudojant `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. Patikrinkite „Image classifier“ modulio žurnalus vykdydami šią komandą:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 Gali reikėti šią komandą vykdyti naudojant `sudo`.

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

### Užduotis – išbandyti vaizdų klasifikatorių

1. Galite išbandyti vaizdų klasifikatorių naudodami CURL ir IoT Edge agentą vykdančio kompiuterio IP adresą arba pagrindinio kompiuterio vardą. Raskite IP adresą:

    * Jei naudojate tą patį kompiuterį, kuriame veikia IoT Edge, kaip pagrindinio kompiuterio vardą galite naudoti `localhost` .
    * Jei naudojate VM, galite naudoti VM IP adresą arba DNS vardą
    * Kitu atveju galite sužinoti IoT Edge vykdančio kompiuterio IP adresą:
      * Jei naudojate Windows 10, vadovaukitės instrukcijomis [kaip rasti IP adresą](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * Jei naudojate macOS, vadovaukitės instrukcijomis [kaip rasti IP adresą Mac kompiuteryje](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * Jei naudojate Linux, vadove raskite skyrių apie privataus IP adreso paiešką [kaip rasti IP adresą Linux sistemoje](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. Galite išbandyti konteinerį naudodami vietinį failą ir vykdydami šią curl komandą:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    Pakeiskite `<IP address or name>` IoT Edge vykdančio kompiuterio IP adresu arba pagrindinio kompiuterio vardu. Pakeiskite `<file_Name>` bandomo failo pavadinimu.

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

    > 💁 Čia nereikia pateikti prognozavimo rakto, nes nenaudojamas „Azure“ išteklius. Vietoj to sauga būtų konfigūruojama vidiniame tinkle pagal jo saugos reikalavimus, o ne pasikliaujant viešu galiniu punktu ir API raktu.

## Naudokite savo IoT Edge įrenginį

Dabar, kai vaizdų klasifikatorius įdiegtas IoT Edge įrenginyje, galite jį naudoti iš savo IoT įrenginio.

### Užduotis – naudoti IoT Edge įrenginį

Vadovaudamiesi atitinkamu vadovu, klasifikuokite vaizdus naudodami IoT Edge klasifikatorių:

* [Arduino – Wio Terminal](wio-terminal.md)
* [Vieno plokštės kompiuteris – Raspberry Pi/Virtualusis IoT įrenginys](single-board-computer.md)

### Modelio permokymas

Vienas iš vaizdų klasifikatorių naudojimo IoT Edge trūkumų yra tas, kad jie nėra susieti su jūsų Custom Vision projektu. Jei peržiūrėsite Custom Vision skirtuką **Prognozės** , jame nematysite vaizdų, klasifikuotų naudojant kraštinį klasifikatorių.

Taip ir turi būti – vaizdai klasifikuoti nesiunčiami į debesį, todėl debesyje jų nebus. Vienas iš IoT Edge naudojimo privalumų yra privatumas: vaizdai nepalieka jūsų tinklo. Kitas privalumas – galimybė dirbti neprisijungus, todėl nereikia įkelti vaizdų, kai įrenginys neturi interneto ryšio. Trūkumas – modelio tobulinimas: reikėtų įdiegti kitą būdą vaizdams saugoti, kad juos būtų galima rankiniu būdu iš naujo klasifikuoti ir taip tobulinti bei iš naujo apmokyti vaizdų klasifikatorių.

✅ Pagalvokite, kaip būtų galima įkelti vaizdus klasifikatoriui permokyti.

---

## 🚀 Iššūkis

Dirbtinio intelekto modeliai kraštiniuose įrenginiuose gali veikti greičiau nei debesyje, nes tinklo kelias trumpesnis. Tačiau jie gali veikti ir lėčiau, nes modelį vykdanti aparatinė įranga gali būti ne tokia galinga kaip debesijos infrastruktūra.

Išmatuokite veikimo laiką ir palyginkite, ar užklausa jūsų kraštiniam įrenginiui įvykdoma greičiau ar lėčiau nei užklausa debesijai. Pagalvokite, kokios priežastys galėtų paaiškinti skirtumą arba jo nebuvimą. Išsiaiškinkite, kaip paspartinti dirbtinio intelekto modelių veikimą kraštiniuose įrenginiuose naudojant specializuotą aparatinę įrangą.

## Paskaitos pabaigos testas

[Paskaitos pabaigos testas](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## Apžvalga ir savarankiškas mokymasis

* Daugiau apie konteinerius skaitykite [„Wikipedia“ puslapyje apie operacinės sistemos lygmens virtualizaciją](https://wikipedia.org/wiki/OS-level_virtualization)
* Daugiau apie kraštinę kompiuteriją ir tai, kaip 5G gali padėti ją plėtoti, skaitykite straipsnyje [„Kas yra kraštinė kompiuterija ir kodėl ji svarbi?“ „NetworkWorld“ svetainėje](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* Daugiau apie dirbtinio intelekto paslaugų vykdymą IoT Edge sužinokite žiūrėdami [„Learn Live“ epizodą Microsoft Channel9 kanale apie tai, kaip naudoti Azure IoT Edge su iš anksto paruošta dirbtinio intelekto paslauga kraštiniame įrenginyje kalbai aptikti](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## Užduotis

[Paleiskite kitas paslaugas kraštiniame įrenginyje](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->