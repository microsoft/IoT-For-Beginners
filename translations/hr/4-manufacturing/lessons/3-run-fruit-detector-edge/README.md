# Pokrenite detektor voća na rubnom uređaju

![Ilustrirani pregled ove lekcije](../../../../../translated_images/hr/lesson-17.bc333c3c35ba8e42.webp)

> Ilustraciju izradila [Nitya Narasimhan](https://github.com/nitya). Kliknite sliku za veći prikaz.

Ovaj video daje pregled pokretanja klasifikatora slika na IoT uređajima, što je tema ove lekcije.

[![Custom Vision AI na Azure IoT Edgeu](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## Kviz prije predavanja

[Kviz prije predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## Uvod

U prethodnoj ste lekciji upotrijebili svoj klasifikator slika za klasifikaciju zrelog i nezrelog voća, tako što ste sliku snimljenu kamerom na IoT uređaju poslali putem interneta u uslugu u oblaku. Ti pozivi traju, koštaju, a ovisno o vrsti slikovnih podataka koje upotrebljavate, mogu imati i posljedice za privatnost.

U ovoj ćete lekciji naučiti kako pokretati modele strojnog učenja (ML) na rubnim uređajima – na IoT uređajima koji rade u vašoj mreži, a ne u oblaku. Naučit ćete koje su prednosti i nedostaci rubnog računalstva u usporedbi s računalstvom u oblaku, kako implementirati AI model na rubni uređaj i kako mu pristupiti s IoT uređaja.

U ovoj ćemo lekciji obraditi:

* [Rubno računalstvo](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [Registriranje IoT Edge uređaja](#register-an-iot-edge-device)
* [Postavljanje IoT Edge uređaja](#set-up-an-iot-edge-device)
* [Izvoz modela](#export-your-model)
* [Priprema spremnika za implementaciju](#prepare-your-container-for-deployment)
* [Implementacija spremnika](#deploy-your-container)
* [Upotreba IoT Edge uređaja](#use-your-iot-edge-device)

## Rubno računalstvo

Rubno računalstvo obuhvaća obradu IoT podataka na računalima koja su što bliže mjestu na kojem se podaci generiraju. Umjesto obrade u oblaku, ona se premješta na rub oblaka – u vašu internu mrežu.

![Dijagram arhitekture koji prikazuje internetske usluge u oblaku i IoT uređaje na lokalnoj mreži](../../../../../translated_images/hr/cloud-without-edge.b4da641f6022c95e.webp)

U dosadašnjim ste lekcijama imali uređaje koji prikupljaju podatke i šalju ih u oblak na analizu, gdje se izvršavaju funkcije bez poslužitelja ili AI modeli.

![Dijagram arhitekture koji prikazuje IoT uređaje na lokalnoj mreži povezane s rubnim uređajima, koji su pak povezani s oblakom](../../../../../translated_images/hr/cloud-with-edge.1e26462c62c126fe.webp)

Rubno računalstvo podrazumijeva premještanje nekih usluga iz oblaka na računala koja rade na istoj mreži kao i IoT uređaji te komuniciraju s oblakom samo kada je to potrebno. Primjerice, na rubnim uređajima možete pokretati AI modele za analizu zrelosti voća, a u oblak slati samo analitičke podatke, kao što je broj komada zrelog voća u odnosu na nezrelo.

✅ Razmislite o IoT aplikacijama koje ste dosad izradili. Koje biste njihove dijelove mogli premjestiti na rub?

### Prednosti

Prednosti rubnog računalstva su:

1. **Brzina** – rubno računalstvo idealno je za vremenski osjetljive podatke jer se radnje izvršavaju na istoj mreži kao i uređaj, umjesto da se šalju zahtjevi putem interneta. To omogućuje veće brzine jer interne mreže mogu raditi znatno brže od internetskih veza, a podaci pritom prelaze mnogo kraću udaljenost.

    > 💁 Iako optički kabeli koji se upotrebljavaju za internetske veze omogućuju prijenos podataka brzinom svjetlosti, podacima može trebati vremena da stignu do pružatelja usluga u oblaku diljem svijeta. Primjerice, ako šaljete podatke iz Europe u usluge u oblaku u SAD-u, potrebno je najmanje 28 ms da podaci optičkim kabelom prijeđu Atlantik. Pritom ne računamo vrijeme potrebno da podaci stignu do transatlantskog kabela, pretvore se iz električnih u svjetlosne signale i natrag na drugoj strani te zatim optičkim kabelom stignu do pružatelja usluga u oblaku.

    Rubno računalstvo zahtijeva i manje mrežnog prometa, čime se smanjuje rizik od usporavanja prijenosa podataka zbog zagušenja ograničene propusnosti internetske veze.

1. **Pristup na udaljenim lokacijama** – rubno računalstvo funkcionira i kada imate ograničenu ili nikakvu povezivost, odnosno kada je neprestana povezivost preskupa. Primjerice, pri radu u područjima humanitarnih katastrofa s ograničenom infrastrukturom ili u zemljama u razvoju.

1. **Niži troškovi** – prikupljanje i pohrana podataka, njihova analiza te pokretanje radnji na rubnom uređaju smanjuju upotrebu usluga u oblaku, što može sniziti ukupne troškove vaše IoT aplikacije. U posljednje vrijeme sve je više uređaja namijenjenih rubnom računalstvu, primjerice ploča s AI akceleratorima poput [Jetson Nano tvrtke NVIDIA](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), koji mogu izvršavati AI zadatke pomoću hardvera temeljenog na GPU-u na uređajima koji koštaju manje od 100 američkih dolara.$100.

1. **Privatnost i sigurnost** – uz rubno računalstvo podaci ostaju u vašoj mreži i ne prenose se u oblak. To je često poželjno za osjetljive podatke i podatke koji otkrivaju identitet, osobito zato što podatke nakon analize nije potrebno pohranjivati, čime se znatno smanjuje rizik od curenja podataka. Primjeri su medicinski podaci i snimke sigurnosnih kamera.

1. **Upravljanje nezaštićenim uređajima** – ako imate uređaje s poznatim sigurnosnim nedostacima koje ne želite izravno povezati s mrežom ili internetom, možete ih povezati s odvojenom mrežom i pristupnikom IoT Edge. Taj se rubni uređaj zatim može povezati s vašom širom mrežom ili internetom i upravljati protokom podataka u oba smjera.

1. **Podrška za nekompatibilne uređaje** – ako imate uređaje koji se ne mogu povezati s IoT Hubom, primjerice uređaje koji se mogu povezati samo putem HTTP-a ili uređaje koji za povezivanje imaju samo Bluetooth, kao pristupnik možete upotrijebiti IoT Edge uređaj koji prosljeđuje poruke u IoT Hub.

✅ Istražite: Koje bi još prednosti moglo imati rubno računalstvo?

### Nedostaci

Rubno računalstvo ima i nedostatke zbog kojih bi oblak mogao biti bolji izbor:

1. **Skaliranje i fleksibilnost** – računalstvo u oblaku može prilagoditi mrežne i podatkovne potrebe u stvarnom vremenu dodavanjem ili smanjivanjem broja poslužitelja i drugih resursa. Za dodavanje novih rubnih računala potrebno je ručno dodati nove uređaje.

1. **Pouzdanost i otpornost** – računalstvo u oblaku nudi više poslužitelja, često na više lokacija, radi redundancije i oporavka od katastrofa. Postizanje jednake razine redundancije na rubu zahtijeva velika ulaganja i mnogo konfiguracijskog posla.

1. **Održavanje** – pružatelji usluga u oblaku brinu se o održavanju sustava i ažuriranjima.

✅ Istražite: Koje bi još nedostatke moglo imati rubno računalstvo?

Nedostaci su zapravo suprotnost prednostima upotrebe oblaka – te uređaje morate sami izraditi i njima upravljati, umjesto da se oslonite na stručnost i kapacitete pružatelja usluga u oblaku.

Neki se rizici ublažavaju samom prirodom rubnog računalstva. Primjerice, ako rubni uređaj u tvornici prikuplja podatke sa strojeva, ne morate razmišljati o nekim scenarijima oporavka od katastrofe. Ako u tvornici nestane struje, ne treba vam rezervni rubni uređaj jer ni strojevi koji generiraju podatke koje rubni uređaj obrađuje neće imati napajanje.

Za IoT sustave često ćete htjeti kombinirati računalstvo u oblaku i rubno računalstvo, koristeći svaku uslugu u skladu s potrebama sustava, njegovih korisnika i osoba koje ga održavaju.

## Azure IoT Edge

![Logotip servisa Azure IoT Edge](../../../../../translated_images/hr/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge usluga je koja vam može pomoći premjestiti radna opterećenja iz oblaka na rub. Jedan uređaj postavite kao rubni uređaj, a zatim mu iz oblaka možete implementirati kod. Tako možete kombinirati mogućnosti oblaka i rubnog računalstva.

> 🎓 *Radna opterećenja* izraz je za svaku uslugu koja obavlja neku vrstu posla, kao što su AI modeli, aplikacije ili funkcije bez poslužitelja.

Primjerice, klasifikator slika možete istrenirati u oblaku, a zatim ga iz oblaka implementirati na rubni uređaj. Vaš IoT uređaj potom šalje slike rubnom uređaju na klasifikaciju, umjesto da ih šalje putem interneta. Ako trebate implementirati novu inačicu modela, možete ga istrenirati u oblaku i uz IoT Edge ažurirati model na rubnom uređaju novom inačicom.

> 🎓 Softver koji se implementira na IoT Edge naziva se *modulima*. IoT Edge prema zadanim postavkama pokreće module koji komuniciraju s IoT Hubom, primjerice module `edgeAgent` i `edgeHub` . Kada implementirate klasifikator slika, on se implementira kao dodatni modul.

IoT Edge ugrađen je u IoT Hub, pa rubnim uređajima možete upravljati putem iste usluge kojom upravljate IoT uređajima, uz jednaku razinu sigurnosti.

IoT Edge pokreće kod iz *spremnika* – samostalnih aplikacija koje se izvršavaju izolirano od ostalih aplikacija na računalu. Kada pokrenete spremnik, on se ponaša poput zasebnog računala unutar vašeg računala, s vlastitim softverom, uslugama i aplikacijama. Spremnici većinu vremena ne mogu pristupiti ničemu na vašem računalu, osim ako ne odlučite dijeliti sadržaj, primjerice mapu, sa spremnikom. Spremnik zatim izlaže usluge putem otvorenog priključka s kojim se možete povezati ili ga izložiti svojoj mreži.

![Web-zahtjev preusmjeren u spremnik](../../../../../translated_images/hr/container-web-browser.4ee81dd4f0d8838c.webp)

Primjerice, možete imati spremnik u kojem se web-mjesto izvodi na priključku 80, zadanom HTTP priključku, a zatim ga možete izložiti s računala, također na priključku 80.

✅ Istražite: Saznajte više o spremnicima i uslugama kao što su Docker ili Moby.

Uz Custom Vision možete preuzeti klasifikatore slika i implementirati ih kao spremnike, bilo da se izravno izvode na uređaju ili se implementiraju putem IoT Edgea. Kada se izvode u spremniku, može im se pristupiti putem istog REST API-ja kao i verziji u oblaku, ali krajnja točka upućuje na rubni uređaj na kojem se spremnik izvodi.

## Registriranje IoT Edge uređaja

Da biste upotrebljavali IoT Edge uređaj, morate ga registrirati u IoT Hubu.

### Zadatak – registrirajte IoT Edge uređaj

1. Stvorite IoT Hub u grupi resursa `fruit-quality-detector` i dodijelite mu jedinstven naziv koji se temelji na `fruit-quality-detector`.

1. Registrirajte IoT Edge uređaj pod nazivom `fruit-quality-detector-edge` u svom IoT Hubu. Naredba za to slična je naredbi za registriranje uređaja koji nije rubni, osim što prosljeđujete oznaku `--edge-enabled` .

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    Zamijenite `<hub_name>` nazivom svojeg IoT Huba.

1. Dohvatite niz za povezivanje uređaja sljedećom naredbom:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Zamijenite `<hub_name>` nazivom svojeg IoT Huba.

    Take a copy of the connection string that is shown in the output.

## Postavljanje IoT Edge uređaja

Nakon što registrirate rubni uređaj u IoT Hubu, možete ga postaviti.

### Zadatak – instalirajte i pokrenite IoT Edge Runtime

**IoT Edge Runtime pokreće samo Linux spremnike.** Može se pokrenuti na Linuxu ili u Linuxovim virtualnim računalima na sustavu Windows.

* Ako kao IoT uređaj upotrebljavate Raspberry Pi, on pokreće podržanu verziju Linuxa i može hostirati IoT Edge Runtime. Slijedite upute iz vodiča [Instalacija Azure IoT Edgea za Linux na Microsoftovoj dokumentaciji](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) da biste instalirali IoT Edge i postavili niz za povezivanje.

    > 💁 Imajte na umu da je Raspberry Pi OS inačica sustava Debian Linux.

* Ako ne upotrebljavate Raspberry Pi, ali imate računalo sa sustavom Linux, na njemu možete pokrenuti IoT Edge Runtime. Slijedite upute iz vodiča [Instalacija Azure IoT Edgea za Linux na Microsoftovoj dokumentaciji](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) da biste instalirali IoT Edge i postavili niz za povezivanje.

* Ako upotrebljavate Windows, možete instalirati IoT Edge Runtime na virtualno računalo sa sustavom Linux tako da slijedite odjeljak [Instalacija i pokretanje IoT Edge Runtimea u vodiču za brzi početak implementacije prvog modula IoT Edge na uređaj sa sustavom Windows na Microsoftovoj dokumentaciji](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). Možete stati kada dođete do odjeljka *Implementacija modula* .

* Ako upotrebljavate macOS, možete izraditi virtualno računalo (VM) u oblaku koje ćete upotrebljavati kao IoT Edge uređaj. To su računala koja možete izraditi u oblaku i kojima možete pristupiti putem interneta. Možete izraditi VM sa sustavom Linux na kojem je instaliran IoT Edge. Slijedite upute iz vodiča [Izrada virtualnog računala sa sustavom IoT Edge](vm-iotedge.md) za upute o tome kako to učiniti.

## Izvoz modela

Da biste pokrenuli klasifikator na rubnom uređaju, morate ga izvesti iz usluge Custom Vision. Custom Vision može generirati dvije vrste modela – standardne i kompaktne. Kompaktni modeli koriste se raznim tehnikama za smanjenje veličine modela kako bi ga bilo moguće preuzeti i implementirati na IoT uređajima.

Kada ste izradili klasifikator slika, upotrijebili ste domenu *Hrana* , odnosno inačicu modela optimiziranu za treniranje na slikama hrane. U usluzi Custom Vision možete promijeniti domenu projekta i upotrijebiti podatke za treniranje kako biste istrenirali novi model s novom domenom. Sve domene koje podržava Custom Vision dostupne su u standardnoj i kompaktnoj inačici.

### Zadatak – istrenirajte model pomoću kompaktne domene (kompaktne) Hrana

1. Otvorite portal Custom Vision na adresi [CustomVision.ai](https://customvision.ai) i prijavite se ako već niste prijavljeni. Zatim otvorite svoj `fruit-quality-detector` projekt.

1. Odaberite gumb **Postavke** (ikonu (⚙))

1. Na popisu *Domene* odaberite *Hrana (kompaktna)*

1. U odjeljku *Mogućnosti izvoza*, provjerite je li *Osnovne platforme (Tensorflow, CoreML, ONNX, ...)* odabrano.

1. Pri dnu stranice Settings odaberite **Spremi promjene**.

1. Ponovno trenirajte model pomoću gumba **Treniraj** , odabirom opcije *Brzo treniranje*.

### Zadatak – izvezite svoj model

Nakon treniranja modela potrebno ga je izvesti kao spremnik.

1. Odaberite karticu **Performanse** i pronađite posljednju iteraciju treniranu pomoću kompaktne domene.

1. Odaberite gumb **Izvezi** pri vrhu.

1. Odaberite **DockerFile**, , a zatim odaberite verziju koja odgovara vašem rubnom uređaju:

    * Ako koristite IoT Edge na računalu sa sustavom Linux ili Windows ili na virtualnom računalu, odaberite verziju za *Linux* .
    * Ako koristite IoT Edge na Raspberry Piju, odaberite verziju za *ARM (Raspberry Pi 3)* .

    > 🎓 Docker je jedan od najpopularnijih alata za upravljanje spremnicima, a DockerFile je skup uputa za postavljanje spremnika.

1. Odaberite **Izvezi** kako bi Custom Vision stvorio odgovarajuće datoteke, a zatim **Preuzmi** da biste ih preuzeli u ZIP datoteci.

1. Spremite datoteke na računalo, a zatim raspakirajte mapu.

## Priprema spremnika za implementaciju

![Spremnici se sastavljaju i zatim šalju u registar spremnika, a potom se iz registra spremnika implementiraju na rubni uređaj pomoću servisa IoT Edge](../../../../../translated_images/hr/container-edge-flow.c246050dd60ceefd.webp)

Nakon preuzimanja modela potrebno ga je izgraditi u spremnik, a zatim poslati u registar spremnika – mrežno mjesto na koje možete pohraniti spremnike. IoT Edge zatim može preuzeti spremnik iz registra i poslati ga na vaš uređaj.

![Logotip servisa Azure Container Registry](../../../../../translated_images/hr/azure-container-registry-logo.09494206991d4b29.webp)

Registar spremnika koji ćete upotrebljavati u ovoj lekciji jest Azure Container Registry. Ta se usluga naplaćuje, pa radi uštede svakako [očistite svoj projekt](../../../clean-up.md) kad završite.

> 💁 Troškove upotrebe servisa Azure Container Registry možete vidjeti na stranici [Cijene servisa Azure Container Registry](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### Zadatak – instalirajte Docker

Da biste izgradili i implementirali klasifikator, možda ćete morati instalirati [Docker](https://www.docker.com/).

To ćete morati učiniti samo ako spremnik planirate izgraditi na drugom uređaju, a ne na onom na koji ste instalirali IoT Edge – Docker se instalira prilikom instalacije IoT Edgea.

1. Ako Dockerov spremnik gradite na uređaju koji nije vaš IoT Edge uređaj, slijedite upute za instalaciju Dockera na stranici [Instalacija Dockera](https://www.docker.com/products/docker-desktop) kako biste instalirali Docker Desktop ili Dockerov mehanizam. Nakon instalacije provjerite je li pokrenut.

### Zadatak – stvorite resurs registra spremnika

1. U terminalu ili naredbenom retku pokrenite sljedeću naredbu da biste stvorili resurs Azure Container Registry:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    Zamijenite `<Container registry name>` jedinstvenim nazivom registra spremnika, koristeći samo slova i brojke. Naziv oblikujte prema `fruitqualitydetector`. Taj naziv postaje dio URL-a za pristup registru spremnika, pa mora biti jedinstven na globalnoj razini.

1. Prijavite se u Azure Container Registry sljedećom naredbom:

    ```sh
    az acr login --name <Container registry name>
    ```

    Zamijenite `<Container registry name>` nazivom koji ste upotrijebili za registar spremnika.

1. Postavite registar spremnika u administratorski način da biste mogli generirati lozinku, pomoću sljedeće naredbe:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    Zamijenite `<Container registry name>` nazivom koji ste upotrijebili za registar spremnika.

1. Generirajte lozinke za registar spremnika sljedećom naredbom:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    Zamijenite `<Container registry name>` nazivom koji ste upotrijebili za registar spremnika.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### Zadatak – izgradite spremnik

Ono što ste preuzeli iz servisa Custom Vision bio je DockerFile s uputama za izgradnju spremnika, zajedno s kodom aplikacije koji će se pokretati unutar spremnika radi posluživanja vašeg prilagođenog modela za prepoznavanje slika i REST API-ja za njegovo pozivanje. Dockerom možete izgraditi označeni spremnik iz DockerFilea, a zatim ga poslati u registar spremnika.

> 🎓 Spremnicima se dodjeljuje oznaka koja određuje njihov naziv i verziju. Kada trebate ažurirati spremnik, možete ga izgraditi s istom oznakom, ali novijom verzijom.

1. Otvorite terminal ili naredbeni redak i idite u raspakiranu mapu modela koji ste preuzeli iz servisa Custom Vision.

1. Pokrenite sljedeću naredbu da biste izgradili sliku i dodijelili joj oznaku:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    Zamijenite `<platform>` platformom na kojoj će se ovaj spremnik izvoditi. Ako koristite IoT Edge na Raspberry Piju, postavite je na `linux/armhf`, a u suprotnom je postavite na `linux/amd64`.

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

### Zadatak – pošaljite spremnik u registar spremnika

1. Upotrijebite sljedeću naredbu da biste poslali spremnik u registar spremnika:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    Zamijenite `<Container registry name>` nazivom koji ste upotrijebili za registar spremnika.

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

1. Da biste provjerili je li slanje uspjelo, možete navesti spremnike u registru pomoću sljedeće naredbe:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    Zamijenite `<Container registry name>` nazivom koji ste upotrijebili za registar spremnika.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    U izlazu će se prikazati vaš klasifikator.

## Implementirajte spremnik

Spremnik sada možete implementirati na svoj IoT Edge uređaj. Da biste ga implementirali, morate definirati manifest implementacije – JSON dokument u kojem su navedeni moduli koji će se implementirati na rubni uređaj.

### Zadatak – izradite manifest implementacije

1. Stvorite novu datoteku pod nazivom `deployment.json` negdje na računalu.

1. Dodajte u tu datoteku sljedeće:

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

    > 💁 Tu datoteku možete pronaći u mapi [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) .

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. U mapi koja sadrži manifest implementacije pokrenite sljedeću naredbu:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    Zamijenite `<hub_name>` nazivom svojeg IoT Huba.

    The image classifier module will be deployed to your edge device.

### Zadatak – provjerite radi li klasifikator

1. Povežite se s IoT Edge uređajem:

    * Ako za pokretanje IoT Edgea koristite Raspberry Pi, povežite se putem SSH-a iz terminala ili putem udaljene SSH sesije u VS Codeu
    * Ako koristite IoT Edge u spremniku sa sustavom Linux na Windowsu, slijedite korake u vodiču [za provjeru uspješne konfiguracije](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) da biste se povezali s IoT Edge uređajem.
    * Ako koristite IoT Edge na virtualnom računalu, možete se povezati s njim putem SSH-a koristeći `adminUsername` i `password` koje ste postavili prilikom stvaranja virtualnog računala te IP adresu ili naziv DNS-a:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        Ili:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        Kada se to zatraži, unesite lozinku

1. Nakon povezivanja pokrenite sljedeću naredbu da biste dobili popis modula IoT Edgea:

    ```sh
    iotedge list
    ```

    > 💁 Možda ćete ovu naredbu morati pokrenuti pomoću `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. Provjerite zapisnike modula Image classifier sljedećom naredbom:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 Možda ćete ovu naredbu morati pokrenuti pomoću `sudo`.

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

### Zadatak – testirajte klasifikator slika

1. Klasifikator slika možete testirati pomoću CURL-a te IP adrese ili naziva računala na kojem se izvodi agent IoT Edge. Pronađite IP adresu:

    * Ako se nalazite na istom računalu na kojem se izvodi IoT Edge, kao naziv glavnog računala možete upotrijebiti `localhost` .
    * Ako koristite virtualno računalo, možete upotrijebiti njegovu IP adresu ili naziv DNS-a
    * U suprotnom možete dohvatiti IP adresu računala na kojem se izvodi IoT Edge:
      * U sustavu Windows 10 slijedite vodič [za pronalaženje IP adrese](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * U sustavu macOS slijedite vodič [o pronalaženju IP adrese na Macu](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * U sustavu Linux u vodiču [za pronalaženje IP adrese u Linuxu slijedite odjeljak o pronalaženju privatne IP adrese](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. Spremnik možete testirati lokalnom datotekom tako da pokrenete sljedeću naredbu curl:

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    Zamijenite `<IP address or name>` IP adresom ili nazivom računala na kojem se izvodi IoT Edge. Zamijenite `<file_Name>` nazivom datoteke koju želite testirati.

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

    > 💁 Ovdje ne morate navesti ključ za predviđanje jer se ne koristi resurs Azure. Umjesto toga, sigurnost bi se konfigurirala na internoj mreži u skladu s njezinim sigurnosnim potrebama, a ne oslanjanjem na javnu krajnju točku i ključ API-ja.

## Upotrijebite svoj IoT Edge uređaj

Sada kada je klasifikator slika implementiran na IoT Edge uređaj, možete ga upotrebljavati sa svog IoT uređaja.

### Zadatak – upotrijebite svoj IoT Edge uređaj

Slijedite odgovarajući vodič za klasifikaciju slika pomoću klasifikatora IoT Edge:

* [Arduino – Wio Terminal](wio-terminal.md)
* [Jednoplatično računalo – Raspberry Pi/Virtualni IoT uređaj](single-board-computer.md)

### Ponovno treniranje modela

Jedan od nedostataka pokretanja klasifikatora slika na IoT Edgeu jest to što nisu povezani s vašim projektom u servisu Custom Vision. Ako pogledate karticu **Predviđanja** u servisu Custom Vision, nećete vidjeti slike klasificirane pomoću klasifikatora koji se izvodi na rubnom uređaju.

Takvo se ponašanje očekuje – slike se ne šalju u oblak radi klasifikacije, pa ondje neće biti dostupne. Jedna od prednosti upotrebe IoT Edgea jest privatnost jer slike ne napuštaju vašu mrežu; druga je mogućnost rada izvan mreže, pa ne morate slati slike kada uređaj nema internetsku vezu. Nedostatak se odnosi na poboljšavanje modela – morali biste osmisliti drugi način pohrane slika kako bi se one mogle ručno ponovno klasificirati radi poboljšanja i ponovnog treniranja klasifikatora slika.

✅ Razmislite o načinima prijenosa slika radi ponovnog treniranja klasifikatora.

---

## 🚀 Izazov

Pokretanje modela umjetne inteligencije na rubnim uređajima može biti brže nego u oblaku – mrežna udaljenost je manja. Može biti i sporije jer hardver na kojem se model izvodi možda nije jednako snažan kao oblak.

Izmjerite vrijeme i usporedite je li poziv vašem rubnom uređaju brži ili sporiji od poziva oblaku. Razmislite o razlozima koji objašnjavaju razliku ili njezin izostanak. Istražite načine ubrzavanja modela umjetne inteligencije na rubu pomoću specijaliziranog hardvera.

## Kviz nakon predavanja

[Kviz nakon predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## Ponavljanje i samostalno učenje

* Pročitajte više o spremnicima na stranici [virtualizacije na razini operacijskog sustava na Wikipediji](https://wikipedia.org/wiki/OS-level_virtualization)
* Pročitajte više o rubnom računarstvu, osobito o tome kako 5G može pomoći u njegovu širenju, u članku [Što je rubno računarstvo i zašto je važno? na NetworkWorldu](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* Saznajte više o pokretanju usluga umjetne inteligencije u IoT Edgeu gledajući epizodu [Naučite upotrebljavati Azure IoT Edge s unaprijed izgrađenom uslugom umjetne inteligencije na rubu za prepoznavanje jezika](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## Zadatak

[Pokrenite druge usluge na rubu](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->