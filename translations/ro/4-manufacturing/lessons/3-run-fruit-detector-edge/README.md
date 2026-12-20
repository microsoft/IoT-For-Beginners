# Rulați detectorul de fructe la periferie

![O prezentare generală a acestei lecții, sub formă de schiță](../../../../../translated_images/ro/lesson-17.bc333c3c35ba8e42.webp)

> Schiță de [Nitya Narasimhan](https://github.com/nitya). Faceți clic pe imagine pentru a o vedea la o dimensiune mai mare.

Acest videoclip oferă o prezentare generală a rulării clasificatoarelor de imagini pe dispozitive IoT, subiectul abordat în această lecție.

[![Custom Vision AI pe Azure IoT Edge](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## Chestionar înainte de lecție

[Chestionar înainte de lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## Introducere

În ultima lecție, ați folosit clasificatorul de imagini pentru a clasifica fructele coapte și necoapte, trimițând prin internet către un serviciu cloud o imagine capturată de camera dispozitivului IoT. Aceste apeluri necesită timp, costă bani și, în funcție de tipul de date imagine folosite, pot avea implicații asupra confidențialității.

În această lecție veți afla cum să rulați modele de învățare automată (ML) la periferie — pe dispozitive IoT care rulează în propria rețea, nu în cloud. Veți afla care sunt avantajele și dezavantajele calculului la periferie în comparație cu cel în cloud, cum să implementați modelul AI la periferie și cum să îl accesați de pe dispozitivul IoT.

În această lecție vom aborda:

* [Calculul la periferie](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [Înregistrarea unui dispozitiv IoT Edge](#register-an-iot-edge-device)
* [Configurarea unui dispozitiv IoT Edge](#set-up-an-iot-edge-device)
* [Exportarea modelului](#export-your-model)
* [Pregătirea containerului pentru implementare](#prepare-your-container-for-deployment)
* [Implementarea containerului](#deploy-your-container)
* [Utilizarea dispozitivului IoT Edge](#use-your-iot-edge-device)

## Calculul la periferie

Calculul la periferie presupune procesarea datelor IoT de către computere aflate cât mai aproape de locul în care sunt generate datele. În loc ca această procesare să aibă loc în cloud, ea este mutată la periferia cloudului — în rețeaua dvs. internă.

![O diagramă de arhitectură care prezintă servicii de internet în cloud și dispozitive IoT într-o rețea locală](../../../../../translated_images/ro/cloud-without-edge.b4da641f6022c95e.webp)

În lecțiile de până acum, ați avut dispozitive care colectau date și le trimiteau în cloud pentru analiză, rulând funcții fără server sau modele AI în cloud.

![O diagramă de arhitectură care prezintă dispozitive IoT într-o rețea locală conectate la dispozitive de periferie, iar acestea conectate la cloud](../../../../../translated_images/ro/cloud-with-edge.1e26462c62c126fe.webp)

Calculul la periferie presupune mutarea unor servicii cloud din cloud pe computere care rulează în aceeași rețea cu dispozitivele IoT, comunicând cu cloudul numai atunci când este necesar. De exemplu, puteți rula modele AI pe dispozitive de periferie pentru a analiza gradul de coacere al fructelor și a trimite în cloud doar date de analiză, precum numărul de fructe coapte față de cele necoapte.

✅ Gândiți-vă la aplicațiile IoT pe care le-ați creat până acum. Care părți ale acestora ar putea fi mutate la periferie?

### Avantaje

Avantajele calculului la periferie sunt:

1. **Viteză** - calculul la periferie este ideal pentru datele sensibile la timp, deoarece acțiunile sunt efectuate în aceeași rețea cu dispozitivul, în loc să se facă apeluri prin internet. Acest lucru permite viteze mai mari, deoarece rețelele interne pot funcționa la viteze substanțial mai mari decât conexiunile la internet, iar datele parcurg o distanță mult mai scurtă.

    > 💁 Deși cablurile optice folosite pentru conexiunile la internet permit datelor să călătorească cu viteza luminii, datele pot avea nevoie de timp pentru a ajunge la furnizorii cloud din întreaga lume. De exemplu, dacă trimiteți date din Europa către servicii cloud din SUA, acestea au nevoie de cel puțin 28 ms pentru a traversa Atlanticul printr-un cablu optic, fără a lua în calcul timpul necesar pentru a ajunge la cablul transatlantic, conversia din semnale electrice în semnale luminoase și înapoi la celălalt capăt, apoi transferul de la cablul optic la furnizorul cloud.

    Calculul la periferie necesită, de asemenea, mai puțin trafic în rețea, reducând riscul ca datele să încetinească din cauza congestiei lățimii de bandă limitate disponibile pentru o conexiune la internet.

1. **Accesibilitate de la distanță** - calculul la periferie funcționează atunci când aveți conectivitate limitată sau inexistentă, ori când conectivitatea este prea costisitoare pentru a fi folosită în permanență. De exemplu, atunci când lucrați în zone afectate de dezastre umanitare, unde infrastructura este limitată, sau în țări în curs de dezvoltare.

1. **Costuri mai mici** - colectarea, stocarea și analiza datelor, precum și declanșarea acțiunilor pe dispozitivul de periferie reduc utilizarea serviciilor cloud, ceea ce poate reduce costul total al aplicației IoT. Recent, au apărut tot mai multe dispozitive concepute pentru calculul la periferie, precum plăcile de accelerare AI, cum ar fi [Jetson Nano de la NVIDIA](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), care poate rula sarcini AI folosind hardware bazat pe GPU pe dispozitive care costă mai puțin de 100 USD$100.

1. **Confidențialitate și securitate** - în cazul calculului la periferie, datele rămân în rețeaua dvs. și nu sunt încărcate în cloud. Acest lucru este adesea preferat pentru informațiile sensibile și cele cu caracter personal identificabil, mai ales deoarece datele nu trebuie stocate după analiză, ceea ce reduce considerabil riscul scurgerilor de date. Exemplele includ date medicale și înregistrări de la camerele de supraveghere.

1. **Gestionarea dispozitivelor nesigure** - dacă aveți dispozitive cu vulnerabilități de securitate cunoscute pe care nu doriți să le conectați direct la rețea sau la internet, le puteți conecta la o rețea separată de cea a unui dispozitiv gateway IoT Edge. Acest dispozitiv de periferie poate avea, la rândul său, o conexiune la rețeaua mai extinsă sau la internet și poate gestiona fluxurile de date în ambele sensuri.

1. **Compatibilitate cu dispozitivele incompatibile** - dacă aveți dispozitive care nu se pot conecta la IoT Hub, de exemplu dispozitive care se pot conecta doar prin HTTP sau dispozitive care au numai Bluetooth pentru conectare, puteți folosi un dispozitiv IoT Edge ca dispozitiv gateway, redirecționând mesajele către IoT Hub.

✅ Documentați-vă: Ce alte avantaje ar putea avea calculul la periferie?

### Dezavantaje

Calculul la periferie are și dezavantaje, iar cloudul poate fi o opțiune preferabilă:

1. **Scalare și flexibilitate** - calculul în cloud se poate adapta în timp real la nevoile rețelei și ale datelor, adăugând sau reducând numărul de servere și alte resurse. Pentru a adăuga mai multe computere de periferie, este nevoie să adăugați manual mai multe dispozitive.

1. **Fiabilitate și reziliență** - calculul în cloud oferă mai multe servere, adesea în locații diferite, pentru redundanță și recuperare în caz de dezastru. Asigurarea aceluiași nivel de redundanță la periferie necesită investiții mari și multă muncă de configurare.

1. **Întreținere** - furnizorii de servicii cloud asigură întreținerea și actualizările sistemului.

✅ Documentați-vă: Ce alte dezavantaje ar putea avea calculul la periferie?

Dezavantajele sunt, în esență, opusul avantajelor utilizării cloudului — trebuie să construiți și să gestionați singuri aceste dispozitive, în loc să vă bazați pe experiența și capacitatea de scalare ale furnizorilor cloud.

Unele riscuri sunt atenuate chiar de natura calculului la periferie. De exemplu, dacă aveți un dispozitiv de periferie într-o fabrică, care colectează date de la utilaje, nu trebuie să vă gândiți la anumite scenarii de recuperare în caz de dezastru. Dacă se întrerupe alimentarea cu energie electrică a fabricii, nu aveți nevoie de un dispozitiv de periferie de rezervă, deoarece utilajele care generează datele procesate de acesta nu vor avea nici ele curent.

În cazul sistemelor IoT, veți dori adesea să combinați calculul în cloud cu cel la periferie, valorificând fiecare serviciu în funcție de nevoile sistemului, ale clienților și ale celor care îl întrețin.

## Azure IoT Edge

![Logoul Azure IoT Edge](../../../../../translated_images/ro/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge este un serviciu care vă poate ajuta să mutați sarcinile de lucru din cloud la periferie. Configurați un dispozitiv ca dispozitiv de periferie, apoi implementați cod pe acesta din cloud. Astfel, puteți combina capabilitățile cloudului și ale periferiei.

> 🎓 *Sarcini de lucru* este un termen folosit pentru orice serviciu care îndeplinește un anumit tip de activitate, precum modele AI, aplicații sau funcții fără server.

De exemplu, puteți antrena un clasificator de imagini în cloud, apoi îl puteți implementa din cloud pe un dispozitiv de periferie. Dispozitivul IoT trimite apoi imagini către dispozitivul de periferie pentru clasificare, în loc să le trimită prin internet. Dacă trebuie să implementați o nouă versiune a modelului, îl puteți antrena în cloud și puteți folosi IoT Edge pentru a actualiza modelul de pe dispozitivul de periferie la noua versiune.

> 🎓 Software-ul implementat pe IoT Edge se numește *module*. În mod implicit, IoT Edge rulează module care comunică cu IoT Hub, precum modulele `edgeAgent` și `edgeHub` . Atunci când implementați un clasificator de imagini, acesta este implementat ca modul suplimentar.

IoT Edge este integrat în IoT Hub, astfel încât puteți gestiona dispozitivele de periferie folosind același serviciu pe care l-ați folosi pentru a gestiona dispozitivele IoT, cu același nivel de securitate.

IoT Edge rulează cod din *containere* - aplicații autonome care rulează izolat de restul aplicațiilor de pe computer. Când rulați un container, acesta se comportă ca un computer separat care rulează în interiorul computerului dvs., cu propriul software, servicii și aplicații. De cele mai multe ori, containerele nu pot accesa nimic de pe computerul dvs., cu excepția cazului în care alegeți să partajați elemente, cum ar fi un folder, cu containerul. Apoi, containerul expune servicii printr-un port deschis, la care vă puteți conecta sau pe care îl puteți expune în rețea.

![O solicitare web redirecționată către un container](../../../../../translated_images/ro/container-web-browser.4ee81dd4f0d8838c.webp)

De exemplu, puteți avea un container care rulează un site web pe portul 80, portul HTTP implicit, și îl puteți expune apoi de pe computerul dvs. tot pe portul 80.

✅ Documentați-vă: Citiți despre containere și servicii precum Docker sau Moby.

Puteți folosi Custom Vision pentru a descărca clasificatoare de imagini și a le implementa ca containere, fie rulându-le direct pe un dispozitiv, fie implementându-le prin IoT Edge. Odată ce rulează într-un container, acestea pot fi accesate folosind același API REST ca versiunea cloud, dar cu punctul final indicând dispozitivul Edge pe care rulează containerul.

## Înregistrarea unui dispozitiv IoT Edge

Pentru a folosi un dispozitiv IoT Edge, acesta trebuie înregistrat în IoT Hub.

### Sarcină - înregistrarea unui dispozitiv IoT Edge

1. Creați un IoT Hub în grupul de resurse `fruit-quality-detector` . Dați-i un nume unic bazat pe `fruit-quality-detector`.

1. Înregistrați în IoT Hub un dispozitiv IoT Edge numit `fruit-quality-detector-edge` . Comanda pentru aceasta este asemănătoare celei folosite la înregistrarea unui dispozitiv non-edge, cu excepția faptului că trebuie să includeți marcajul `--edge-enabled` .

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    Înlocuiți `<hub_name>` cu numele IoT Hub-ului dvs.

1. Obțineți șirul de conexiune pentru dispozitivul dvs. folosind următoarea comandă:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Înlocuiți `<hub_name>` cu numele IoT Hub-ului dvs.

    Take a copy of the connection string that is shown in the output.

## Configurarea unui dispozitiv IoT Edge

După ce ați creat înregistrarea dispozitivului de periferie în IoT Hub, puteți configura dispozitivul.

### Sarcină - instalarea și pornirea IoT Edge Runtime

**IoT Edge runtime rulează numai containere Linux.** Acesta poate rula pe Linux sau pe Windows folosind mașini virtuale Linux.

* Dacă folosiți un Raspberry Pi ca dispozitiv IoT, acesta rulează o versiune Linux compatibilă și poate găzdui IoT Edge runtime. Urmați ghidul [de instalare a Azure IoT Edge pentru Linux din documentația Microsoft](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) pentru a instala IoT Edge și a seta șirul de conexiune.

    > 💁 Rețineți că Raspberry Pi OS este o variantă de Debian Linux.

* Dacă nu folosiți un Raspberry Pi, dar aveți un computer Linux, puteți rula IoT Edge runtime. Urmați ghidul [de instalare a Azure IoT Edge pentru Linux din documentația Microsoft](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) pentru a instala IoT Edge și a seta șirul de conexiune.

* Dacă folosiți Windows, puteți instala IoT Edge runtime într-o mașină virtuală Linux, urmând secțiunea [de instalare și pornire a IoT Edge runtime din ghidul de pornire rapidă pentru implementarea primului modul IoT Edge pe un dispozitiv Windows, din documentația Microsoft](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). Vă puteți opri când ajungeți la secțiunea *Implementarea unui modul* .

* Dacă folosiți macOS, puteți crea o mașină virtuală (VM) în cloud pentru a o folosi ca dispozitiv IoT Edge. Acestea sunt computere pe care le puteți crea în cloud și accesa prin internet. Puteți crea o mașină virtuală Linux cu IoT Edge instalat. Urmați ghidul [pentru crearea unei mașini virtuale cu IoT Edge](vm-iotedge.md) pentru instrucțiuni despre cum să faceți acest lucru.

## Exportarea modelului

Pentru a rula clasificatorul la periferie, acesta trebuie exportat din Custom Vision. Custom Vision poate genera două tipuri de modele — modele standard și modele compacte. Modelele compacte folosesc diverse tehnici pentru a reduce dimensiunea modelului, astfel încât acesta să fie suficient de mic pentru a fi descărcat și implementat pe dispozitive IoT.

Când ați creat clasificatorul de imagini, ați folosit domeniul *Food* , o versiune a modelului optimizată pentru antrenarea pe imagini cu alimente. În Custom Vision, puteți schimba domeniul proiectului și puteți folosi datele de antrenare pentru a antrena un nou model cu noul domeniu. Toate domeniile acceptate de Custom Vision sunt disponibile în versiuni standard și compacte.

### Sarcină - antrenați modelul folosind domeniul Food (compact) domain

1. Accesați portalul Custom Vision la adresa [CustomVision.ai](https://customvision.ai) și conectați-vă dacă nu este deja deschis. Apoi deschideți `fruit-quality-detector` proiectul dvs.

1. Selectați butonul **Settings** (Setări) (pictograma ⚙)

1. În lista *Domains* , selectați *Food (compact)*

1. În *Export Capabilities*, asigurați-vă că *Basic platforms (Tensorflow, CoreML, ONNX, ...)* este selectată.

1. În partea de jos a paginii Settings, selectați **Save Changes**.

1. Reantrenați modelul folosind butonul **Train** , selectând *Quick training*.

### Sarcină - exportarea modelului

După ce modelul a fost antrenat, acesta trebuie exportat ca un container.

1. Selectați fila **Performance** și găsiți cea mai recentă iterație antrenată folosind domeniul compact.

1. Selectați butonul **Export** din partea de sus.

1. Selectați **DockerFile**, , apoi alegeți o versiune compatibilă cu dispozitivul edge:

    * Dacă rulați IoT Edge pe un computer Linux, pe un computer Windows sau într-o mașină virtuală, selectați versiunea *Linux* .
    * Dacă rulați IoT Edge pe un Raspberry Pi, selectați versiunea *ARM (Raspberry Pi 3)* .

    > 🎓 Docker este unul dintre cele mai populare instrumente pentru gestionarea containerelor, iar un DockerFile este un set de instrucțiuni despre configurarea containerului.

1. Selectați **Export** pentru ca Custom Vision să creeze fișierele necesare, apoi **Download** pentru a le descărca într-un fișier zip.

1. Salvați fișierele pe computer, apoi dezarhivați folderul.

## Pregătirea containerului pentru implementare

![Containerele sunt create, apoi trimise într-un registru de containere și implementate de acolo pe un dispozitiv edge folosind IoT Edge](../../../../../translated_images/ro/container-edge-flow.c246050dd60ceefd.webp)

După ce ați descărcat modelul, acesta trebuie creat într-un container, apoi trimis într-un registru de containere — o locație online în care puteți stoca containere. IoT Edge poate apoi să descarce containerul din registru și să îl trimită pe dispozitiv.

![Sigla Azure Container Registry](../../../../../translated_images/ro/azure-container-registry-logo.09494206991d4b29.webp)

Registrul de containere pe care îl veți folosi pentru această lecție este Azure Container Registry. Acesta nu este un serviciu gratuit, așa că, pentru a economisi bani, asigurați-vă că [ștergeți resursele proiectului](../../../clean-up.md) după ce ați terminat.

> 💁 Puteți vedea costurile utilizării Azure Container Registry pe [pagina de prețuri Azure Container Registry](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### Sarcină - instalarea Docker

Pentru a crea și implementa clasificatorul, poate fi necesar să instalați [Docker](https://www.docker.com/).

Va trebui să faceți acest lucru numai dacă intenționați să creați containerul de pe un dispozitiv diferit de cel pe care ați instalat IoT Edge; Docker este instalat automat în cadrul instalării IoT Edge.

1. Dacă creați containerul Docker pe un dispozitiv diferit de dispozitivul IoT Edge, urmați instrucțiunile de instalare Docker de pe [pagina de instalare Docker](https://www.docker.com/products/docker-desktop) pentru a instala Docker Desktop sau motorul Docker. Asigurați-vă că rulează după instalare.

### Sarcină - crearea unei resurse de registru de containere

1. Rulați următoarea comandă din Terminal sau din linia de comandă pentru a crea o resursă Azure Container Registry:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    Înlocuiți `<Container registry name>` cu un nume unic pentru registrul de containere, folosind doar litere și cifre. Bazați-vă pe `fruitqualitydetector`. Acest nume devine parte din URL-ul folosit pentru accesarea registrului de containere, deci trebuie să fie unic la nivel global.

1. Conectați-vă la Azure Container Registry cu următoarea comandă:

    ```sh
    az acr login --name <Container registry name>
    ```

    Înlocuiți `<Container registry name>` cu numele pe care l-ați folosit pentru registrul de containere.

1. Activați modul de administrare pentru registrul de containere, ca să puteți genera o parolă, folosind următoarea comandă:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    Înlocuiți `<Container registry name>` cu numele pe care l-ați folosit pentru registrul de containere.

1. Generați parole pentru registrul de containere cu următoarea comandă:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    Înlocuiți `<Container registry name>` cu numele pe care l-ați folosit pentru registrul de containere.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### Sarcină - crearea containerului

Elementul descărcat din Custom Vision a fost un DockerFile care conține instrucțiuni despre crearea containerului, împreună cu codul aplicației care va rula în interiorul containerului pentru a găzdui modelul Custom Vision și un REST API pentru apelarea acestuia. Puteți folosi Docker pentru a crea un container etichetat din DockerFile, apoi îl puteți trimite în registrul de containere.

> 🎓 Containerelor li se atribuie o etichetă care le definește numele și versiunea. Când trebuie să actualizați un container, îl puteți crea folosind aceeași etichetă, dar o versiune mai nouă.

1. Deschideți terminalul sau linia de comandă și navigați la modelul dezarhivat pe care l-ați descărcat din Custom Vision.

1. Rulați următoarea comandă pentru a crea și eticheta imaginea:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    Înlocuiți `<platform>` cu platforma pe care va rula acest container. Dacă rulați IoT Edge pe un Raspberry Pi, setați această valoare la `linux/armhf`, iar în caz contrar setați-o la `linux/amd64`.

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

### Sarcină - trimiterea containerului în registrul de containere

1. Folosiți următoarea comandă pentru a trimite containerul în registrul de containere:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    Înlocuiți `<Container registry name>` cu numele pe care l-ați folosit pentru registrul de containere.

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

1. Pentru a verifica trimiterea, puteți lista containerele din registru folosind următoarea comandă:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    Înlocuiți `<Container registry name>` cu numele pe care l-ați folosit pentru registrul de containere.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    Clasificatorul va apărea în rezultat.

## Implementarea containerului

Acum puteți implementa containerul pe dispozitivul IoT Edge. Pentru implementare, trebuie să definiți un manifest de implementare — un document JSON care enumeră modulele ce vor fi implementate pe dispozitivul edge.

### Sarcină - crearea manifestului de implementare

1. Creați un fișier nou numit `deployment.json` oriunde pe computer.

1. Adăugați următoarele în acest fișier:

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

    > 💁 Puteți găsi acest fișier în folderul [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) .

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. Din folderul care conține manifestul de implementare, rulați următoarea comandă:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    Înlocuiți `<hub_name>` cu numele hubului IoT.

    The image classifier module will be deployed to your edge device.

### Sarcină - verificarea funcționării clasificatorului

1. Conectați-vă la dispozitivul IoT Edge:

    * Dacă folosiți un Raspberry Pi pentru a rula IoT Edge, conectați-vă folosind ssh, fie din terminal, fie printr-o sesiune SSH la distanță în VS Code
    * Dacă rulați IoT Edge într-un container Linux pe Windows, urmați pașii din [ghidul de verificare a configurării reușite](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) pentru a vă conecta la dispozitivul IoT Edge.
    * Dacă rulați IoT Edge într-o mașină virtuală, vă puteți conecta prin SSH la mașină folosind `adminUsername` și `password` pe care le-ați setat la crearea mașinii virtuale, precum și adresa IP sau numele DNS:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        Sau:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        Introduceți parola când vi se solicită

1. După conectare, rulați următoarea comandă pentru a obține lista modulelor IoT Edge:

    ```sh
    iotedge list
    ```

    > 💁 Poate fi necesar să rulați această comandă cu `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. Verificați jurnalele modulului Image classifier folosind următoarea comandă:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 Poate fi necesar să rulați această comandă cu `sudo`.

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

### Sarcină - testarea clasificatorului de imagini

1. Puteți folosi CURL pentru a testa clasificatorul de imagini folosind adresa IP sau numele gazdei computerului care rulează agentul IoT Edge. Găsiți adresa IP:

    * Dacă sunteți pe același computer pe care rulează IoT Edge, puteți folosi `localhost` ca nume de gazdă.
    * Dacă folosiți o mașină virtuală, puteți folosi fie adresa IP, fie numele DNS al mașinii virtuale
    * În caz contrar, puteți obține adresa IP a computerului care rulează IoT Edge:
      * În Windows 10, urmați ghidul [pentru găsirea adresei IP](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * În macOS, urmați ghidul [pentru a afla cum să găsiți adresa IP pe un Mac](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * În Linux, urmați secțiunea despre găsirea adresei IP private din [ghidul pentru găsirea adresei IP în Linux](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. Puteți testa containerul cu un fișier local rulând următoarea comandă curl:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    Înlocuiți `<IP address or name>` cu adresa IP sau numele gazdei computerului care rulează IoT Edge. Înlocuiți `<file_Name>` cu numele fișierului de testat.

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

    > 💁 Nu este necesar să furnizați aici o cheie de predicție, deoarece nu se folosește o resursă Azure. În schimb, securitatea ar fi configurată în rețeaua internă, în funcție de cerințele de securitate interne, nu s-ar baza pe un punct final public și pe o cheie API.

## Utilizarea dispozitivului IoT Edge

Acum că Image Classifier a fost implementat pe un dispozitiv IoT Edge, îl puteți folosi de pe dispozitivul IoT.

### Sarcină - utilizarea dispozitivului IoT Edge

Parcurgeți ghidul relevant pentru a clasifica imagini folosind clasificatorul IoT Edge:

* [Arduino - Wio Terminal](wio-terminal.md)
* [Computer cu o singură placă - Raspberry Pi/Dispozitiv IoT virtual](single-board-computer.md)

### Reantrenarea modelului

Unul dintre dezavantajele rulării clasificatoarelor de imagini pe IoT Edge este că acestea nu sunt conectate la proiectul Custom Vision. Dacă vă uitați la fila **Predictions** din Custom Vision, nu veți vedea imaginile clasificate folosind clasificatorul bazat pe Edge.

Acesta este comportamentul așteptat — imaginile nu sunt trimise în cloud pentru clasificare, așa că nu vor fi disponibile acolo. Unul dintre avantajele utilizării IoT Edge este confidențialitatea, deoarece imaginile nu părăsesc rețeaua; un altul este posibilitatea de a lucra offline, fără a depinde de încărcarea imaginilor atunci când dispozitivul nu are conexiune la internet. Dezavantajul este îmbunătățirea modelului — ar trebui să implementați o altă modalitate de a stoca imaginile, astfel încât acestea să poată fi reclasificate manual pentru a îmbunătăți și reantrena clasificatorul de imagini.

✅ Gândiți-vă la modalități de a încărca imagini pentru a reantrena clasificatorul.

---

## 🚀 Provocare

Rularea modelelor AI pe dispozitive edge poate fi mai rapidă decât în cloud — traseul prin rețea este mai scurt. De asemenea, poate fi mai lentă, deoarece este posibil ca hardware-ul pe care rulează modelul să nu fie la fel de performant ca cel din cloud.

Faceți câteva măsurători de timp și comparați dacă apelul către dispozitivul edge este mai rapid sau mai lent decât apelul către cloud. Gândiți-vă la motive care să explice diferența sau lipsa acesteia. Cercetați modalități de a rula mai rapid modelele AI pe edge folosind hardware specializat.

## Chestionar de după lecție

[Chestionar de după lecție](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## Recapitulare și studiu individual

* Citiți mai multe despre containere pe [pagina Wikipedia despre virtualizarea la nivelul sistemului de operare](https://wikipedia.org/wiki/OS-level_virtualization)
* Citiți mai multe despre edge computing, cu accent pe modul în care 5G poate contribui la extinderea edge computing, în [articolul NetworkWorld „Ce este edge computing și de ce contează?”](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* Aflați mai multe despre rularea serviciilor AI în IoT Edge urmărind [episodul Learn Live de pe Microsoft Channel9 despre utilizarea Azure IoT Edge cu un serviciu AI preconfigurat pe Edge pentru detectarea limbii](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## Temă

[Rulați alte servicii pe edge](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Declinare a responsabilității**:
Acest document a fost tradus folosind serviciul de traducere AI [Co-op Translator](https://github.com/Azure/co-op-translator). În timp ce ne străduim pentru acuratețe, vă rugăm să rețineți că traducerile automate pot conține erori sau inexactități. Documentul original în limba sa nativă trebuie considerat sursa autorizată. Pentru informații critice, se recomandă traducerea profesională realizată de un om. Nu ne asumăm responsabilitatea pentru eventualele neînțelegeri sau interpretări greșite care decurg din utilizarea acestei traduceri.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->