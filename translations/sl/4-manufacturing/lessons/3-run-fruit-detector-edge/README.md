# Zaženite zaznavalnik sadja na robni napravi

![Pregled lekcije v obliki sketchnota](../../../../../translated_images/sl/lesson-17.bc333c3c35ba8e42.webp)

> Sketchnot je ustvarila [Nitya Narasimhan](https://github.com/nitya). Kliknite sliko za večjo različico.

Ta videoposnetek ponuja pregled izvajanja klasifikatorjev slik v napravah IoT, kar je tema te lekcije.

[![Custom Vision AI v storitvi Azure IoT Edge](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## Kviz pred lekcijo

[Kviz pred lekcijo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## Uvod

V prejšnji lekciji ste uporabili klasifikator slik za razvrščanje zrelega in nezrelega sadja ter prek interneta poslali sliko, zajeto s kamero v napravi IoT, v storitev v oblaku. Takšni klici zahtevajo čas, stanejo denar in imajo lahko posledice za zasebnost, odvisno od vrste slikovnih podatkov, ki jih uporabljate.

V tej lekciji boste spoznali, kako izvajati modele strojnega učenja (ML) na robni napravi – v napravah IoT, ki delujejo v vašem omrežju, in ne v oblaku. Spoznali boste prednosti in slabosti robnega računalništva v primerjavi z računalništvom v oblaku, kako razmestiti model umetne inteligence na robno napravo in kako do njega dostopati iz naprave IoT.

V tej lekciji bomo obravnavali:

* [Robno računalništvo](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [Registracija naprave IoT Edge](#register-an-iot-edge-device)
* [Nastavitev naprave IoT Edge](#set-up-an-iot-edge-device)
* [Izvoz modela](#export-your-model)
* [Priprava vsebnika za razmestitev](#prepare-your-container-for-deployment)
* [Razmestitev vsebnika](#deploy-your-container)
* [Uporaba naprave IoT Edge](#use-your-iot-edge-device)

## Robno računalništvo

Robno računalništvo pomeni, da računalniki obdelujejo podatke IoT čim bližje mestu, kjer so ti podatki ustvarjeni. Namesto da bi obdelava potekala v oblaku, se premakne na rob oblaka – v vaše notranje omrežje.

![Diagram arhitekture, ki prikazuje internetne storitve v oblaku in naprave IoT v lokalnem omrežju](../../../../../translated_images/sl/cloud-without-edge.b4da641f6022c95e.webp)

V dosedanjih lekcijah so naprave zbirale podatke in jih pošiljale v oblak, kjer so jih analizirali, izvajali brezstrežniške funkcije ali modele umetne inteligence.

![Diagram arhitekture, ki prikazuje naprave IoT v lokalnem omrežju, povezane z robnimi napravami, te pa se povezujejo z oblakom](../../../../../translated_images/sl/cloud-with-edge.1e26462c62c126fe.webp)

Robno računalništvo pomeni, da nekatere storitve oblaka premaknemo iz oblaka v računalnike v istem omrežju kot naprave IoT, ki z oblakom komunicirajo le, kadar je to potrebno. Modele umetne inteligence lahko na primer izvajate v robnih napravah za analizo zrelosti sadja, v oblak pa pošiljate le analitične podatke, na primer število zrelih in nezrelih kosov sadja.

✅ Premislite o aplikacijah IoT, ki ste jih doslej ustvarili. Katere njihove dele bi lahko premaknili na rob?

### Prednosti

Prednosti robnega računalništva so:

1. **Hitrost** – robno računalništvo je idealno za časovno občutljive podatke, saj se dejanja izvedejo v istem omrežju kot naprava, namesto da bi klice pošiljali prek interneta. To omogoča večje hitrosti, saj lahko notranja omrežja delujejo bistveno hitreje od internetnih povezav, podatki pa potujejo precej krajšo razdaljo.

    > 💁 Čeprav optični kabli za internetne povezave omogočajo potovanje podatkov s svetlobno hitrostjo, lahko podatki potrebujejo nekaj časa, da potujejo okoli sveta do ponudnikov storitev v oblaku. Če na primer pošiljate podatke iz Evrope v storitve v oblaku v ZDA, potrebujejo vsaj 28 ms, da prečkajo Atlantik po optičnem kablu. Pri tem ni upoštevan čas, potreben za dostop do čezatlantskega kabla, pretvorbo električnih signalov v svetlobne in nazaj na drugi strani ter prenos iz optičnega kabla do ponudnika storitev v oblaku.

    Robno računalništvo zahteva tudi manj omrežnega prometa, kar zmanjša tveganje, da bi se vaši podatki upočasnili zaradi zasičenosti omejene pasovne širine internetne povezave.

1. **Dostopnost na oddaljenih lokacijah** – robno računalništvo deluje tudi ob omejeni povezljivosti ali brez nje oziroma kadar je stalna povezava predraga. To pride prav na primer pri delu na območjih humanitarnih nesreč, kjer je infrastruktura omejena, ali v državah v razvoju.

1. **Nižji stroški** – zbiranje, shranjevanje in analiza podatkov ter sprožanje dejanj v robni napravi zmanjšujejo uporabo storitev v oblaku, kar lahko zniža skupne stroške vaše aplikacije IoT. V zadnjem času je vse več naprav, zasnovanih za robno računalništvo, na primer pospeševalne plošče za umetno inteligenco, kot je [Jetson Nano podjetja NVIDIA](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), ki lahko izvajajo delovne obremenitve umetne inteligence s strojno opremo na osnovi grafičnega procesorja v napravah, ki stanejo manj kot$100.

1. **Zasebnost in varnost** – pri robnem računalništvu podatki ostanejo v vašem omrežju in se ne prenesejo v oblak. To je pogosto primernejše za občutljive in osebno določljive podatke, zlasti ker podatkov po analizi ni treba shranjevati, kar močno zmanjša tveganje uhajanja podatkov. Med primeri so zdravstveni podatki in posnetki varnostnih kamer.

1. **Obravnava nezavarovanih naprav** – če imate naprave z znanimi varnostnimi pomanjkljivostmi, ki jih ne želite neposredno povezati z omrežjem ali internetom, jih lahko povežete z ločenim omrežjem in prehodno napravo IoT Edge. Ta robna naprava je lahko nato povezana tudi z vašim širšim omrežjem ali internetom ter upravlja pretok podatkov v obe smeri.

1. **Podpora za nezdružljive naprave** – če imate naprave, ki se ne morejo povezati s storitvijo IoT Hub, na primer naprave, ki se lahko povežejo samo prek HTTP ali samo prek povezave Bluetooth, lahko za posredovanje sporočil v IoT Hub uporabite robno napravo IoT kot prehod.

✅ Raziščite: Katere druge prednosti bi lahko imelo robno računalništvo?

### Slabosti

Robno računalništvo ima tudi slabosti, zaradi katerih je lahko oblak primernejša izbira:

1. **Razširljivost in prilagodljivost** – računalništvo v oblaku se lahko sproti prilagaja potrebam omrežja in podatkov z dodajanjem ali odstranjevanjem strežnikov in drugih virov. Za dodajanje več robnih računalnikov je treba ročno namestiti dodatne naprave.

1. **Zanesljivost in odpornost** – računalništvo v oblaku zagotavlja več strežnikov, pogosto na več lokacijah, za redundanco in obnovitev po nesreči. Enaka raven redundance na robu zahteva velika vlaganja in veliko konfiguracijskega dela.

1. **Vzdrževanje** – ponudniki storitev v oblaku skrbijo za vzdrževanje sistema in posodobitve.

✅ Raziščite: Katere druge slabosti bi lahko imelo robno računalništvo?

Slabosti so v resnici nasprotje prednosti uporabe oblaka – te naprave morate izdelati in upravljati sami, namesto da bi se zanašali na znanje in obseg ponudnikov storitev v oblaku.

Nekatera tveganja so ublažena že zaradi same narave robnega računalništva. Če na primer robna naprava v tovarni zbira podatke iz strojev, vam ni treba razmišljati o nekaterih scenarijih obnove po nesreči. Če v tovarni zmanjka elektrike, ne potrebujete rezervne robne naprave, saj stroji, ki ustvarjajo podatke, ki jih obdeluje robna naprava, prav tako ne bodo imeli elektrike.

Pri sistemih IoT boste pogosto želeli kombinacijo računalništva v oblaku in robnega računalništva ter vsako storitev uporabiti glede na potrebe sistema, njegovih strank in vzdrževalcev.

## Azure IoT Edge

![Logotip storitve Azure IoT Edge](../../../../../translated_images/sl/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge je storitev, ki vam lahko pomaga premakniti delovne obremenitve iz oblaka na rob. Napravo nastavite kot robno napravo, nato pa lahko iz oblaka vanjo razmestite kodo. Tako lahko združite zmogljivosti oblaka in roba.

> 🎓 *Delovne obremenitve* je izraz za katero koli storitev, ki opravlja določeno delo, na primer modele umetne inteligence, aplikacije ali brezstrežniške funkcije.

Klasifikator slik lahko na primer naučite v oblaku, nato pa ga iz oblaka razmestite v robno napravo. Naprava IoT nato pošilja slike v robno napravo za razvrščanje, namesto da bi jih pošiljala prek interneta. Če želite razmestiti novo različico modela, ga lahko naučite v oblaku in z IoT Edge posodobite model v robni napravi na novo različico.

> 🎓 Programska oprema, razmeščena v IoT Edge, se imenuje *moduli*. IoT Edge privzeto izvaja module, ki komunicirajo s storitvijo IoT Hub, na primer modula `edgeAgent` in `edgeHub` . Ko razmestite klasifikator slik, je ta razmeščen kot dodaten modul.

IoT Edge je vgrajen v IoT Hub, zato lahko robne naprave upravljate z isto storitvijo, ki jo uporabljate za upravljanje naprav IoT, in z enako ravnjo varnosti.

IoT Edge izvaja kodo iz *vsebnikov* – samostojnih aplikacij, ki se izvajajo ločeno od drugih aplikacij v računalniku. Ko zaženete vsebnik, deluje kot ločen računalnik znotraj vašega računalnika, z lastno programsko opremo, storitvami in aplikacijami. Vsebnik običajno ne more dostopati do ničesar v vašem računalniku, razen če se odločite, da mu omogočite skupno rabo, na primer mape. Vsebnik nato prek odprtih vrat ponuja storitve, do katerih lahko dostopate ali jih izpostavite svojemu omrežju.

![Spletna zahteva, preusmerjena v vsebnik](../../../../../translated_images/sl/container-web-browser.4ee81dd4f0d8838c.webp)

Na primer, vsebnik lahko gosti spletno mesto na vratih 80, privzetih vratih HTTP, nato pa ga lahko izpostavite iz svojega računalnika prav tako na vratih 80.

✅ Raziščite: Preberite več o vsebnikih in storitvah, kot sta Docker ali Moby.

S storitvijo Custom Vision lahko prenesete klasifikatorje slik in jih razmestite kot vsebnike, ki se izvajajo neposredno v napravi ali pa so razmeščeni prek IoT Edge. Ko se izvajajo v vsebniku, so dostopni prek istega REST API-ja kot različica v oblaku, vendar je končna točka usmerjena na robno napravo, v kateri se izvaja vsebnik.

## Registracija naprave IoT Edge

Če želite uporabljati napravo IoT Edge, jo morate registrirati v storitvi IoT Hub.

### Naloga – registracija naprave IoT Edge

1. Ustvarite storitev IoT Hub v `fruit-quality-detector` skupini virov. Določite enolično ime na podlagi `fruit-quality-detector`.

1. V storitvi IoT Hub registrirajte napravo IoT Edge z imenom `fruit-quality-detector-edge` v storitvi IoT Hub. Ukaz za to je podoben ukazu za registracijo naprave, ki ni naprava edge, le da podate zastavico `--edge-enabled` .

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    Zamenjajte `<hub_name>` z imenom svoje storitve IoT Hub.

1. Z naslednjim ukazom pridobite povezovalni niz za napravo:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Zamenjajte `<hub_name>` z imenom svoje storitve IoT Hub.

    Take a copy of the connection string that is shown in the output.

## Nastavitev naprave IoT Edge

Ko ustvarite registracijo robne naprave v storitvi IoT Hub, lahko nastavite robno napravo.

### Naloga – namestitev in zagon izvajalnega okolja IoT Edge

**Izvajalno okolje IoT Edge izvaja samo vsebnike Linux.** Izvajate ga lahko v Linuxu ali v sistemu Windows z uporabo navideznih računalnikov Linux.

* Če kot napravo IoT uporabljate Raspberry Pi, ta deluje s podprto različico Linuxa in lahko gosti izvajalno okolje IoT Edge. Sledite vodniku [Namestitev Azure IoT Edge za Linux v Microsoftovi dokumentaciji](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) za namestitev IoT Edge in nastavitev povezovalnega niza.

    > 💁 Ne pozabite, da je Raspberry Pi OS različica sistema Debian Linux.

* Če ne uporabljate Raspberry Pi, imate pa računalnik Linux, lahko v njem zaženete izvajalno okolje IoT Edge. Sledite vodniku [Namestitev Azure IoT Edge za Linux v Microsoftovi dokumentaciji](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) za namestitev IoT Edge in nastavitev povezovalnega niza.

* Če uporabljate Windows, lahko izvajalno okolje IoT Edge namestite v navidezni računalnik Linux, tako da sledite razdelku [Namestitev in zagon izvajalnega okolja IoT Edge v vodniku za hrih začetek z razmestitvijo prvega modula IoT Edge v napravo Windows v Microsoftovi dokumentaciji](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). Ustavite se, ko pridete do razdelka *Razmestitev modula* .

* Če uporabljate macOS, lahko v oblaku ustvarite navidezni računalnik (VM) za uporabo kot napravo IoT Edge. To so računalniki, ki jih lahko ustvarite v oblaku in do njih dostopate prek interneta. Ustvarite lahko navidezni računalnik Linux z nameščenim IoT Edge. Sledite vodniku [Ustvarjanje navideznega računalnika z nameščenim IoT Edge](vm-iotedge.md) za navodila, kako to storiti.

## Izvoz modela

Če želite klasifikator izvajati na robu, ga morate izvoziti iz storitve Custom Vision. Custom Vision lahko ustvari dve vrsti modelov – standardne in kompaktne. Kompaktni modeli uporabljajo različne tehnike za zmanjšanje velikosti, zato jih je mogoče prenesti in namestiti v naprave IoT.

Ko ste ustvarili klasifikator slik, ste uporabili domeno *Hrana* , različico modela, optimizirano za učenje na slikah hrane. V storitvi Custom Vision lahko spremenite domeno projekta in s svojimi učnimi podatki naučite nov model z novo domeno. Vse domene, ki jih podpira Custom Vision, so na voljo v standardni in kompaktni različici.

### Naloga – naučite model z domeno Hrana (kompaktna) domena

1. Odprite portal Custom Vision na naslovu [CustomVision.ai](https://customvision.ai) in se prijavite, če še niste prijavljeni. Nato odprite svoj `fruit-quality-detector` projekt.

1. Izberite gumb **Nastavitve** (ikona (⚙))

1. Na seznamu *Domena* izberite *Hrana (kompaktna)*

1. V razdelku *Zmogljivosti izvoza*, poskrbite, da je *Osnovne platforme (Tensorflow, CoreML, ONNX, ...)* izbrano.

1. Na dnu strani z nastavitvami izberite **Shrani spremembe**.

1. Znova naučite model z gumbom **Uči** in izberite *Hitro učenje*.

### Opravilo – izvoz modela

Ko je model naučen, ga je treba izvoziti kot vsebnik.

1. Izberite zavihek **Zmogljivost** in poiščite zadnjo iteracijo, naučeno z uporabo kompaktne domene.

1. Izberite gumb **Izvozi** na vrhu.

1. Izberite **DockerFile**, in nato različico, ki ustreza vaši robni napravi:

    * Če IoT Edge uporabljate v računalniku z Linuxom ali Windowsom oziroma v navideznem računalniku, izberite različico *Linux* .
    * Če IoT Edge uporabljate v napravi Raspberry Pi, izberite različico *ARM (Raspberry Pi 3)* .

    > 🎓 Docker je eno najbolj priljubljenih orodij za upravljanje vsebnikov, DockerFile pa vsebuje navodila za nastavitev vsebnika.

1. Izberite **Izvozi** da bo Custom Vision ustvaril ustrezne datoteke, nato pa **Prenesi** za prenos v datoteki ZIP.

1. Shranite datoteke v računalnik in razširite mapo.

## Priprava vsebnika za uvajanje

![Vsebniki se ustvarijo in nato prenesejo v register vsebnikov, od koder se z uporabo IoT Edge uvedejo v robno napravo](../../../../../translated_images/sl/container-edge-flow.c246050dd60ceefd.webp)

Ko prenesete model, ga je treba vgraditi v vsebnik in ga nato prenesti v register vsebnikov – spletno mesto, kjer lahko shranjujete vsebnike. IoT Edge lahko nato prenese vsebnik iz registra in ga namesti v napravo.

![Logotip storitve Azure Container Registry](../../../../../translated_images/sl/azure-container-registry-logo.09494206991d4b29.webp)

Register vsebnikov, ki ga boste uporabili v tej lekciji, je Azure Container Registry. Ta storitev ni brezplačna, zato za prihranek poskrbite, da [počistite svoj projekt](../../../clean-up.md) ko končate.

> 💁 Stroške uporabe storitve Azure Container Registry si lahko ogledate na strani [s cenami storitve Azure Container Registry](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### Opravilo – namestitev Dockerja

Za izdelavo in uvajanje klasifikatorja boste morda morali namestiti [Docker](https://www.docker.com/).

To boste morali storiti le, če nameravate vsebnik izdelati v drugi napravi, ne pa v tisti, v katero ste namestili IoT Edge – Docker se namesti med namestitvijo IoT Edge.

1. Če vsebnik Docker izdelujete v drugi napravi kot tisti, v kateri je IoT Edge, upoštevajte navodila za namestitev Dockerja na strani [za namestitev Dockerja](https://www.docker.com/products/docker-desktop) in namestite Docker Desktop ali Docker Engine. Po namestitvi preverite, ali se izvaja.

### Opravilo – ustvarjanje vira registra vsebnikov

1. V terminalu ali ukaznem pozivu zaženite ta ukaz, da ustvarite vir Azure Container Registry:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    Zamenjajte `<Container registry name>` z enoličnim imenom za register vsebnikov, ki vsebuje samo črke in številke. Ime naj bo zasnovano na `fruitqualitydetector`. To ime postane del URL-ja za dostop do registra vsebnikov, zato mora biti enolično po vsem svetu.

1. Z naslednjim ukazom se prijavite v Azure Container Registry:

    ```sh
    az acr login --name <Container registry name>
    ```

    Zamenjajte `<Container registry name>` z imenom, ki ste ga uporabili za register vsebnikov.

1. Z naslednjim ukazom nastavite skrbniški način registra vsebnikov, da lahko ustvarite geslo:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    Zamenjajte `<Container registry name>` z imenom, ki ste ga uporabili za register vsebnikov.

1. Z naslednjim ukazom ustvarite gesla za register vsebnikov:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    Zamenjajte `<Container registry name>` z imenom, ki ste ga uporabili za register vsebnikov.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### Opravilo – izdelava vsebnika

Prenesli ste DockerFile iz storitve Custom Vision. Vsebuje navodila za izdelavo vsebnika in kodo aplikacije, ki se bo izvajala v vsebniku, gostila vaš model Custom Vision in omogočala klicanje prek REST API-ja. Z Dockerjem lahko iz DockerFile izdelate vsebnik z oznako in ga nato prenesete v register vsebnikov.

> 🎓 Vsebnikom je dodeljena oznaka, ki določa njihovo ime in različico. Ko morate vsebnik posodobiti, ga lahko izdelate z isto oznako, vendar z novejšo različico.

1. Odprite terminal ali ukazni poziv in se pomaknite do razširjenega modela, ki ste ga prenesli iz storitve Custom Vision.

1. Z naslednjim ukazom izdelajte in označite sliko:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    Zamenjajte `<platform>` s platformo, na kateri se bo izvajal ta vsebnik. Če IoT Edge uporabljate v napravi Raspberry Pi, nastavite to vrednost na `linux/armhf`, sicer pa na `linux/amd64`.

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

### Opravilo – prenos vsebnika v register vsebnikov

1. Z naslednjim ukazom prenesite vsebnik v register vsebnikov:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    Zamenjajte `<Container registry name>` z imenom, ki ste ga uporabili za register vsebnikov.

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

1. Prenos preverite tako, da z naslednjim ukazom prikažete seznam vsebnikov v registru:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    Zamenjajte `<Container registry name>` z imenom, ki ste ga uporabili za register vsebnikov.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    Na seznamu bo prikazan vaš klasifikator.

## Uvajanje vsebnika

Vsebnik lahko zdaj uvedete v napravo IoT Edge. Za uvajanje morate določiti manifest uvajanja – dokument JSON s seznamom modulov, ki bodo uvedeni v robno napravo.

### Opravilo – ustvarjanje manifesta uvajanja

1. Ustvarite novo datoteko z imenom `deployment.json` nekje v računalniku.

1. V datoteko dodajte naslednjo vsebino:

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

    > 💁 To datoteko najdete v mapi [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) .

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. V mapi, ki vsebuje manifest uvajanja, zaženite naslednji ukaz:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    Zamenjajte `<hub_name>` z imenom svojega središča IoT.

    The image classifier module will be deployed to your edge device.

### Opravilo – preverjanje delovanja klasifikatorja

1. Vzpostavite povezavo z napravo IoT Edge:

    * Če IoT Edge uporabljate v napravi Raspberry Pi, vzpostavite povezavo SSH v terminalu ali prek oddaljene seje SSH v VS Code
    * Če IoT Edge uporabljate v vsebniku Linux v sistemu Windows, upoštevajte korake v vodniku za [preverjanje uspešne konfiguracije](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) in vzpostavite povezavo z napravo IoT Edge.
    * Če IoT Edge uporabljate v navideznem računalniku, se lahko vanj povežete prek SSH z uporabo `adminUsername` in `password` ki ste ju določili pri ustvarjanju navideznega računalnika, ter naslova IP ali imena DNS:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        Ali:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        Ob pozivu vnesite geslo

1. Ko vzpostavite povezavo, z naslednjim ukazom pridobite seznam modulov IoT Edge:

    ```sh
    iotedge list
    ```

    > 💁 Ta ukaz boste morda morali zagnati z `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. Z naslednjim ukazom preverite dnevnike modula za klasifikacijo slik:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 Ta ukaz boste morda morali zagnati z `sudo`.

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

### Opravilo – preizkus klasifikatorja slik

1. Klasifikator slik lahko preizkusite z uporabo CURL ter naslova IP ali imena gostitelja računalnika, v katerem se izvaja agent IoT Edge. Poiščite naslov IP:

    * Če uporabljate isti računalnik, v katerem se izvaja IoT Edge, lahko kot ime gostitelja uporabite `localhost` .
    * Če uporabljate navidezni računalnik, lahko uporabite njegov naslov IP ali ime DNS
    * V nasprotnem primeru lahko pridobite naslov IP računalnika, v katerem se izvaja IoT Edge:
      * V sistemu Windows 10 upoštevajte navodila v vodniku [za iskanje naslova IP](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * V sistemu macOS upoštevajte navodila v vodniku [za iskanje naslova IP v računalniku Mac](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * V sistemu Linux si oglejte razdelek o iskanju zasebnega naslova IP v vodniku [za iskanje naslova IP v sistemu Linux](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. Vsebnik lahko preizkusite z lokalno datoteko tako, da zaženete naslednji ukaz curl:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    Zamenjajte `<IP address or name>` z naslovom IP ali imenom gostitelja računalnika, v katerem se izvaja IoT Edge. Zamenjajte `<file_Name>` z imenom datoteke za preizkus.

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

    > 💁 Tukaj ni treba navesti ključa za napovedovanje, saj se ne uporablja vir Azure. Namesto tega bi bilo treba varnost nastaviti v notranjem omrežju glede na varnostne potrebe, namesto da bi se zanašali na javno končno točko in ključ API.

## Uporaba naprave IoT Edge

Zdaj, ko je klasifikator slik uveden v napravo IoT Edge, ga lahko uporabljate iz svoje naprave IoT.

### Opravilo – uporaba naprave IoT Edge

Upoštevajte ustrezna navodila za klasifikacijo slik s klasifikatorjem IoT Edge:

* [Arduino – Wio Terminal](wio-terminal.md)
* [Enoploščni računalnik – Raspberry Pi/Navidezna naprava IoT](single-board-computer.md)

### Vnovično učenje modela

Ena od slabosti izvajanja klasifikatorjev slik v IoT Edge je, da niso povezani s projektom Custom Vision. Če si ogledate zavihek **Napovedi** v storitvi Custom Vision, tam ne boste videli slik, ki so bile razvrščene s klasifikatorjem v okolju Edge.

To je pričakovano – slike se ne pošiljajo v oblak za klasifikacijo, zato tam niso na voljo. Ena od prednosti uporabe IoT Edge je zasebnost, saj slike ne zapustijo vašega omrežja. Druga prednost je možnost delovanja brez povezave, zato vam ni treba nalagati slik, ko naprava nima internetne povezave. Slabost je izboljševanje modela – uvesti bi morali drug način shranjevanja slik, ki bi jih bilo mogoče ročno znova razvrstiti ter tako izboljšati in znova naučiti klasifikator slik.

✅ Razmislite, kako bi lahko naložili slike za vnovično učenje klasifikatorja.

---

## 🚀 Izziv

Izvajanje modelov UI v robnih napravah je lahko hitrejše kot v oblaku, saj je pot prek omrežja krajša. Lahko pa je tudi počasnejše, ker strojna oprema za izvajanje modela morda ni tako zmogljiva kot strojna oprema v oblaku.

Izmerite čase in primerjajte, ali je klic robne naprave hitrejši ali počasnejši od klica v oblaku. Razmislite o razlogih za razliko oziroma za to, da je ni. Raziščite načine za hitrejše izvajanje modelov UI na robnih napravah z uporabo specializirane strojne opreme.

## Preverjanje znanja po predavanju

[Preverjanje znanja po predavanju](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## Pregled in samostojno učenje

* Več o vsebnikih preberite na strani [o virtualizaciji na ravni operacijskega sistema v Wikipediji](https://wikipedia.org/wiki/OS-level_virtualization)
* Več o robnem računalništvu in o tem, kako lahko 5G pripomore k njegovi širitvi, preberite v članku [Kaj je robno računalništvo in zakaj je pomembno? na spletnem mestu NetworkWorld](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* Več o izvajanju storitev UI v IoT Edge izveste v epizodi [Naučite se uporabljati Azure IoT Edge z vnaprej pripravljeno storitvijo UI na robu za zaznavanje jezika v oddaji Learn Live na Microsoft Channel9](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## Naloga

[Zagon drugih storitev na robni napravi](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->