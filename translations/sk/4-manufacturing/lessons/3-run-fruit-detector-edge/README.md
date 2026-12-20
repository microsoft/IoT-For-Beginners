# Spustite detektor ovocia na okrajovom zariadení

![Prehľad tejto lekcie vo forme sketchnotu](../../../../../translated_images/sk/lesson-17.bc333c3c35ba8e42.webp)

> Sketchnot vytvorila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázok zobrazíte jeho väčšiu verziu.

Toto video poskytuje prehľad spúšťania klasifikátorov obrázkov na zariadeniach IoT; tejto téme sa venuje táto lekcia.

[![Custom Vision AI na Azure IoT Edge](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## Kvíz pred lekciou

[Kvíz pred lekciou](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## Úvod

V predchádzajúcej lekcii ste pomocou klasifikátora obrázkov rozlišovali zrelé a nezrelé ovocie. Obrázok zachytený kamerou v zariadení IoT ste pritom cez internet odoslali do cloudovej služby. Takéto volania zaberajú čas, stoja peniaze a v závislosti od typu používaných obrazových údajov môžu mať vplyv aj na ochranu súkromia.

V tejto lekcii sa dozviete, ako spúšťať modely strojového učenia (ML) na okraji siete – v zariadeniach IoT pripojených k vašej vlastnej sieti, a nie v cloude. Dozviete sa o výhodách a nevýhodách výpočtov na okraji siete v porovnaní s cloudovými výpočtami, o nasadení modelu AI na okrajové zariadenie a o tom, ako k nemu pristupovať zo zariadenia IoT.

V tejto lekcii sa budeme venovať týmto témam:

* [Výpočty na okraji siete](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [Registrácia zariadenia IoT Edge](#register-an-iot-edge-device)
* [Nastavenie zariadenia IoT Edge](#set-up-an-iot-edge-device)
* [Export modelu](#export-your-model)
* [Príprava kontajnera na nasadenie](#prepare-your-container-for-deployment)
* [Nasadenie kontajnera](#deploy-your-container)
* [Používanie zariadenia IoT Edge](#use-your-iot-edge-device)

## Výpočty na okraji siete

Výpočty na okraji siete znamenajú spracúvanie údajov IoT na počítačoch, ktoré sa nachádzajú čo najbližšie k miestu ich vzniku. Namiesto spracovania v cloude sa úlohy presúvajú na okraj cloudu – do vašej internej siete.

![Diagram architektúry znázorňujúci internetové služby v cloude a zariadenia IoT v lokálnej sieti](../../../../../translated_images/sk/cloud-without-edge.b4da641f6022c95e.webp)

V doterajších lekciách zariadenia zhromažďovali údaje a odosielali ich do cloudu na analýzu, spúšťanie funkcií bez servera alebo modelov AI.

![Diagram architektúry znázorňujúci zariadenia IoT v lokálnej sieti pripojené k okrajovým zariadeniam, ktoré sa následne pripájajú ku cloudu](../../../../../translated_images/sk/cloud-with-edge.1e26462c62c126fe.webp)

Výpočty na okraji siete spočívajú v presunutí niektorých cloudových služieb z cloudu do počítačov v rovnakej sieti ako zariadenia IoT. S cloudom komunikujú iba v prípade potreby. Na okrajových zariadeniach môžete napríklad spúšťať modely AI, ktoré analyzujú zrelosť ovocia, a do cloudu odosielať iba analytické údaje, napríklad počet zrelých a nezrelých kusov ovocia.

✅ Zamyslite sa nad aplikáciami IoT, ktoré ste doteraz vytvorili. Ktoré ich časti by sa dali presunúť na okraj siete?

### Výhody

Výhody výpočtov na okraji siete sú:

1. **Rýchlosť** – výpočty na okraji siete sú ideálne pre časovo citlivé údaje, pretože akcie sa vykonávajú v rovnakej sieti ako zariadenie, namiesto odosielania požiadaviek cez internet. Vďaka tomu možno dosiahnuť vyššiu rýchlosť, keďže interné siete môžu byť výrazne rýchlejšie než internetové pripojenia a údaje musia prejsť oveľa kratšiu vzdialenosť.

    > 💁 Hoci optické káble používané na internetové pripojenie umožňujú prenos údajov rýchlosťou svetla, ich cesta k poskytovateľom cloudových služieb môže trvať dlho. Ak napríklad odosielate údaje z Európy do cloudových služieb v USA, cesta cez Atlantik v optickom kábli trvá najmenej 28 ms. A to nezahŕňa čas potrebný na dopravu údajov k transatlantickému káblu, prevod elektrických signálov na svetelné a späť na druhej strane ani cestu z optického kábla k poskytovateľovi cloudu.

    Pri výpočtoch na okraji siete sa tiež prenáša menej údajov, čím sa znižuje riziko spomalenia prenosu v dôsledku preťaženia obmedzenej šírky pásma internetového pripojenia.

1. **Vzdialená dostupnosť** – výpočty na okraji siete fungujú aj pri obmedzenom alebo žiadnom pripojení, prípadne keď je nepretržité pripojenie príliš drahé. Môže to byť napríklad pri práci v oblastiach humanitárnych katastrof s obmedzenou infraštruktúrou alebo v rozvojových krajinách.

1. **Nižšie náklady** – zhromažďovanie a ukladanie údajov, ich analýza a spúšťanie akcií na okrajovom zariadení znižujú využívanie cloudových služieb, a tým aj celkové náklady na aplikáciu IoT. V poslednom čase pribúdajú zariadenia určené na výpočty na okraji siete, napríklad akcelerátory AI, ako je [Jetson Nano od spoločnosti NVIDIA](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), ktoré dokážu spúšťať úlohy AI pomocou hardvéru založeného na GPU v zariadeniach, ktorých cena je nižšia ako 100 USD.$100.

1. **Ochrana súkromia a zabezpečenie** – pri výpočtoch na okraji siete zostávajú údaje vo vašej sieti a neodosielajú sa do cloudu. Často sa to uprednostňuje pri citlivých a osobne identifikovateľných údajoch, najmä preto, že po analýze ich netreba uchovávať, čo výrazne znižuje riziko úniku údajov. Príkladmi sú zdravotné údaje a záznamy z bezpečnostných kamier.

1. **Spracovanie nezabezpečených zariadení** – ak máte zariadenia so známymi bezpečnostnými nedostatkami, ktoré nechcete pripájať priamo k svojej sieti alebo internetu, môžete ich pripojiť k samostatnej sieti spolu so zariadením brány IoT Edge. Toto okrajové zariadenie môže byť zároveň pripojené k širšej sieti alebo internetu a spravovať tok údajov oboma smermi.

1. **Podpora nekompatibilných zariadení** – ak máte zariadenia, ktoré sa nedokážu pripojiť k IoT Hub, napríklad zariadenia, ktoré podporujú iba pripojenie cez HTTP alebo na pripojenie využívajú iba Bluetooth, môžete ako bránu použiť zariadenie IoT Edge, ktoré bude preposielať správy do IoT Hub.

✅ Urobte si prieskum: Aké ďalšie výhody môžu prinášať výpočty na okraji siete?

### Nevýhody

Výpočty na okraji siete majú aj nevýhody; v niektorých prípadoch môže byť vhodnejší cloud:

1. **Škálovanie a flexibilita** – cloudové výpočty sa dokážu v reálnom čase prispôsobiť potrebám siete a údajov pridaním alebo odobratím serverov a ďalších zdrojov. Ak chcete pridať ďalšie okrajové počítače, musíte manuálne pridať ďalšie zariadenia.

1. **Spoľahlivosť a odolnosť** – cloudové výpočty poskytujú viacero serverov, často na viacerých miestach, ktoré zabezpečujú redundanciu a obnovu po havárii. Dosiahnutie rovnakej úrovne redundancie na okraji siete si vyžaduje veľké investície a množstvo konfiguračných prác.

1. **Údržba** – poskytovatelia cloudových služieb zabezpečujú údržbu a aktualizácie systému.

✅ Urobte si prieskum: Aké ďalšie nevýhody môžu mať výpočty na okraji siete?

Nevýhody sú v podstate opakom výhod využívania cloudu – tieto zariadenia musíte sami vytvárať a spravovať namiesto toho, aby ste sa spoliehali na skúsenosti a rozsah cloudových poskytovateľov.

Niektoré riziká zmierňuje samotná podstata výpočtov na okraji siete. Ak napríklad okrajové zariadenie vo výrobnej hale zhromažďuje údaje zo strojov, nemusíte riešiť niektoré scenáre obnovy po havárii. Ak vo výrobnej hale vypadne prúd, záložné okrajové zariadenie nepotrebujete, pretože aj stroje, ktoré vytvárajú spracúvané údaje, zostanú bez napájania.

V systémoch IoT budete často chcieť kombinovať cloudové výpočty s výpočtami na okraji siete a využívať jednotlivé služby podľa potrieb systému, jeho zákazníkov a správcov.

## Azure IoT Edge

![Logo Azure IoT Edge](../../../../../translated_images/sk/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge je služba, ktorá vám môže pomôcť presunúť úlohy z cloudu na okraj siete. Zariadenie nastavíte ako okrajové a z cloudu doň môžete nasadiť kód. Môžete tak skombinovať možnosti cloudu a okrajových zariadení.

> 🎓 *Úlohy* je označenie pre každú službu, ktorá vykonáva nejakú činnosť, napríklad modely AI, aplikácie alebo funkcie bez servera.

Môžete napríklad v cloude natrénovať klasifikátor obrázkov a potom ho z cloudu nasadiť do okrajového zariadenia. Zariadenie IoT potom odosiela obrázky na klasifikáciu tomuto okrajovému zariadeniu namiesto toho, aby ich posielalo cez internet. Ak potrebujete nasadiť novú verziu modelu, môžete ho natrénovať v cloude a pomocou IoT Edge aktualizovať model na okrajovom zariadení.

> 🎓 Softvér nasadený do IoT Edge sa nazýva *moduly*. IoT Edge predvolene spúšťa moduly, ktoré komunikujú s IoT Hub, napríklad moduly `edgeAgent` a `edgeHub` . Pri nasadení klasifikátora obrázkov sa nasadí ako ďalší modul.

IoT Edge je súčasťou IoT Hub, takže okrajové zariadenia môžete spravovať pomocou tej istej služby, ktorú používate na správu zariadení IoT, a s rovnakou úrovňou zabezpečenia.

IoT Edge spúšťa kód z *kontajnerov* – samostatných aplikácií spúšťaných oddelene od ostatných aplikácií v počítači. Kontajner funguje ako samostatný počítač vnútri vášho počítača, s vlastným softvérom, službami a aplikáciami. Väčšinou nemá prístup k ničomu vo vašom počítači, pokiaľ mu nezdieľate napríklad priečinok. Kontajner potom sprístupňuje služby cez otvorený port, ku ktorému sa môžete pripojiť alebo ho sprístupniť vo svojej sieti.

![Webová požiadavka presmerovaná do kontajnera](../../../../../translated_images/sk/container-web-browser.4ee81dd4f0d8838c.webp)

Môžete mať napríklad kontajner s webovou stránkou spustenou na porte 80, čo je predvolený port HTTP. Potom ju môžete sprístupniť aj z počítača na porte 80.

✅ Urobte si prieskum: Zistite viac o kontajneroch a službách, ako sú Docker alebo Moby.

Pomocou Custom Vision môžete stiahnuť klasifikátory obrázkov a nasadiť ich ako kontajnery, ktoré sa spúšťajú priamo v zariadení alebo sa nasadzujú prostredníctvom IoT Edge. Po spustení v kontajneri sú dostupné cez rovnaké rozhranie REST API ako cloudová verzia; koncový bod však ukazuje na okrajové zariadenie, na ktorom kontajner beží.

## Registrácia zariadenia IoT Edge

Ak chcete používať zariadenie IoT Edge, musíte ho zaregistrovať v IoT Hub.

### Úloha – registrácia zariadenia IoT Edge

1. Vytvorte IoT Hub v skupine prostriedkov `fruit-quality-detector` a pomenujte ho jedinečným názvom založeným na `fruit-quality-detector`.

1. Zaregistrujte v IoT Hub zariadenie IoT Edge s názvom `fruit-quality-detector-edge` Príkaz na jeho registráciu je podobný príkazu na registráciu zariadenia, ktoré nie je okrajové; treba však pridať príznak `--edge-enabled` .

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    Nahraďte `<hub_name>` názvom svojho IoT Hub.

1. Pripojovací reťazec zariadenia získate pomocou nasledujúceho príkazu:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Nahraďte `<hub_name>` názvom svojho IoT Hub.

    Take a copy of the connection string that is shown in the output.

## Nastavenie zariadenia IoT Edge

Po vytvorení registrácie okrajového zariadenia v IoT Hub môžete zariadenie nastaviť.

### Úloha – inštalácia a spustenie prostredia IoT Edge Runtime

**Prostredie IoT Edge Runtime spúšťa iba kontajnery Linux.** Možno ho spustiť v systéme Linux alebo v systéme Windows pomocou virtuálnych počítačov so systémom Linux.

* Ak ako zariadenie IoT používate Raspberry Pi, beží na podporovanej verzii systému Linux a môže hostiť prostredie IoT Edge Runtime. Postupujte podľa návodu [Inštalácia Azure IoT Edge pre Linux v dokumentácii Microsoftu](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) a nainštalujte IoT Edge a nastavte pripojovací reťazec.

    > 💁 Nezabudnite, že Raspberry Pi OS je variant systému Debian Linux.

* Ak nepoužívate Raspberry Pi, ale máte počítač so systémom Linux, môžete spustiť prostredie IoT Edge Runtime. Postupujte podľa návodu [Inštalácia Azure IoT Edge pre Linux v dokumentácii Microsoftu](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) a nainštalujte IoT Edge a nastavte pripojovací reťazec.

* Ak používate systém Windows, môžete prostredie IoT Edge Runtime nainštalovať do virtuálneho počítača so systémom Linux podľa časti [Inštalácia a spustenie prostredia IoT Edge Runtime v stručnom návode Nasadenie prvého modulu IoT Edge do zariadenia so systémom Windows v dokumentácii Microsoftu](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). Zastaviť môžete, keď sa dostanete k časti *Nasadenie modulu* .

* Ak používate macOS, môžete si v cloude vytvoriť virtuálny počítač (VM) na používanie ako zariadenie IoT Edge. Ide o počítače, ktoré môžete vytvoriť v cloude a pristupovať k nim cez internet. Môžete vytvoriť virtuálny počítač so systémom Linux, v ktorom je nainštalovaný IoT Edge. Postupujte podľa návodu [Vytvorenie virtuálneho počítača so spusteným IoT Edge](vm-iotedge.md) kde nájdete pokyny.

## Export modelu

Ak chcete spúšťať klasifikátor na okraji siete, musíte ho exportovať z Custom Vision. Custom Vision dokáže vytvárať dva typy modelov – štandardné a kompaktné. Kompaktné modely využívajú rôzne techniky na zmenšenie veľkosti, aby sa dali stiahnuť a nasadiť do zariadení IoT.

Pri vytváraní klasifikátora obrázkov ste použili doménu *Food* , čo je verzia modelu optimalizovaná na trénovanie s obrázkami jedla. V Custom Vision môžete zmeniť doménu projektu a pomocou trénovacích údajov natrénovať nový model s novou doménou. Všetky domény podporované službou Custom Vision sú dostupné v štandardnej aj kompaktnej verzii.

### Úloha – trénovanie modelu pomocou kompaktnej domény Food (kompaktnej) domény

1. Otvorte portál Custom Vision na adrese [CustomVision.ai](https://customvision.ai) a prihláste sa, ak ešte nie ste prihlásení. Potom otvorte svoj `fruit-quality-detector` projekt.

1. Vyberte tlačidlo **Nastavenia** – (ikonu ⚙)

1. V zozname *Domény* vyberte *Food (kompakt.)*

1. V časti *Možnosti exportu*, skontrolujte, či je *Základné platformy (Tensorflow, CoreML, ONNX, ...)* vybraté.

1. V dolnej časti stránky Nastavenia vyberte **Uložiť zmeny**.

1. Znova natrénujte model pomocou tlačidla **Trénovať** a vyberte možnosť *Rýchle trénovanie*.

### Úloha – export modelu

Po natrénovaní modelu ho treba exportovať ako kontajner.

1. Vyberte kartu **Výkon** a nájdite svoju najnovšiu iteráciu natrénovanú pomocou kompaktnej domény.

1. Vyberte tlačidlo **Exportovať** v hornej časti.

1. Vyberte možnosť **DockerFile**, a potom vyberte verziu, ktorá zodpovedá vášmu okrajovému zariadeniu:

    * Ak používate IoT Edge na počítači so systémom Linux alebo Windows, prípadne na virtuálnom počítači, vyberte verziu *Linux* .
    * Ak používate IoT Edge na zariadení Raspberry Pi, vyberte verziu *ARM (Raspberry Pi 3)* .

    > 🎓 Docker je jeden z najobľúbenejších nástrojov na správu kontajnerov a súbor DockerFile obsahuje pokyny na nastavenie kontajnera.

1. Vyberte **Exportovať** a nechajte Custom Vision vytvoriť príslušné súbory. Potom ich **stiahnite** ako súbor ZIP.

1. Uložte súbory do počítača a potom rozbaľte priečinok.

## Príprava kontajnera na nasadenie

![Kontajnery sa zostavia a odošlú do registra kontajnerov. Odtiaľ sa nasadia do okrajového zariadenia pomocou IoT Edge](../../../../../translated_images/sk/container-edge-flow.c246050dd60ceefd.webp)

Po stiahnutí modelu ho treba zostaviť do kontajnera a potom odoslať do registra kontajnerov – online umiestnenia, kde môžete ukladať kontajnery. IoT Edge potom môže stiahnuť kontajner z registra a odoslať ho do vášho zariadenia.

![Logo služby Azure Container Registry](../../../../../translated_images/sk/azure-container-registry-logo.09494206991d4b29.webp)

Registrom kontajnerov, ktorý použijete v tejto lekcii, je Azure Container Registry. Táto služba nie je bezplatná, preto v záujme úspory peňazí nezabudnite [vyčistiť svoj projekt](../../../clean-up.md) po dokončení.

> 💁 Náklady na používanie služby Azure Container Registry nájdete na stránke [Ceny služby Azure Container Registry](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### Úloha – inštalácia Dockeru

Ak chcete zostaviť a nasadiť klasifikátor, možno bude potrebné nainštalovať [Docker](https://www.docker.com/).

Tento krok budete potrebovať iba vtedy, ak plánujete zostaviť kontajner na inom zariadení, než na ktorom ste nainštalovali IoT Edge. Pri inštalácii IoT Edge sa totiž nainštaluje aj Docker.

1. Ak zostavujete kontajner Docker na inom zariadení, než na ktorom používate IoT Edge, nainštalujte Docker podľa pokynov na stránke [Inštalácia Dockeru](https://www.docker.com/products/docker-desktop) a nainštalujte Docker Desktop alebo Docker Engine. Po inštalácii skontrolujte, či je spustený.

### Úloha – vytvorenie prostriedku registra kontajnerov

1. Ak chcete vytvoriť prostriedok Azure Container Registry, spustite v termináli alebo príkazovom riadku tento príkaz:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    Nahraďte `<Container registry name>` jedinečným názvom registra kontajnerov, ktorý obsahuje iba písmená a číslice. Ako základ použite `fruitqualitydetector`. Tento názov bude súčasťou adresy URL na prístup k registru kontajnerov, preto musí byť jedinečný na celom svete.

1. Pomocou nasledujúceho príkazu sa prihláste do služby Azure Container Registry:

    ```sh
    az acr login --name <Container registry name>
    ```

    Nahraďte `<Container registry name>` názvom, ktorý ste použili pre svoj register kontajnerov.

1. Pomocou nasledujúceho príkazu nastavte register kontajnerov do režimu správcu, aby ste mohli vygenerovať heslo:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    Nahraďte `<Container registry name>` názvom, ktorý ste použili pre svoj register kontajnerov.

1. Pomocou nasledujúceho príkazu vygenerujte heslá pre svoj register kontajnerov:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    Nahraďte `<Container registry name>` názvom, ktorý ste použili pre svoj register kontajnerov.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### Úloha – zostavenie kontajnera

To, čo ste stiahli zo služby Custom Vision, bol súbor DockerFile s pokynmi na zostavenie kontajnera a kódom aplikácie, ktorý sa v kontajneri spustí na hosťovanie vlastného modelu Custom Vision a poskytovanie rozhrania REST API na jeho volanie. Pomocou Dockeru môžete zo súboru DockerFile zostaviť označený kontajner a potom ho odoslať do svojho registra kontajnerov.

> 🎓 Kontajnerom sa priraďuje značka, ktorá určuje ich názov a verziu. Ak potrebujete aktualizovať kontajner, môžete ho zostaviť s rovnakou značkou, ale s novšou verziou.

1. Otvorte terminál alebo príkazový riadok a prejdite do rozbaleného priečinka modelu, ktorý ste stiahli zo služby Custom Vision.

1. Pomocou nasledujúceho príkazu zostavte a označte obraz:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    Nahraďte `<platform>` platformou, na ktorej bude tento kontajner spustený. Ak používate IoT Edge na zariadení Raspberry Pi, nastavte hodnotu na `linux/armhf`, v opačnom prípade ju nastavte na `linux/amd64`.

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

### Úloha – odoslanie kontajnera do registra kontajnerov

1. Pomocou nasledujúceho príkazu odošlite kontajner do svojho registra kontajnerov:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    Nahraďte `<Container registry name>` názvom, ktorý ste použili pre svoj register kontajnerov.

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

1. Odoslanie môžete overiť tak, že pomocou nasledujúceho príkazu zobrazíte zoznam kontajnerov v registri:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    Nahraďte `<Container registry name>` názvom, ktorý ste použili pre svoj register kontajnerov.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    Vo výstupe sa zobrazí váš klasifikátor.

## Nasadenie kontajnera

Kontajner teraz môžete nasadiť do zariadenia IoT Edge. Na nasadenie treba definovať manifest nasadenia – dokument JSON so zoznamom modulov, ktoré sa nasadia do okrajového zariadenia.

### Úloha – vytvorenie manifestu nasadenia

1. Vytvorte nový súbor s názvom `deployment.json` niekde v počítači.

1. Do tohto súboru pridajte nasledujúci obsah:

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

    > 💁 Tento súbor nájdete v priečinku [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) .

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. V priečinku obsahujúcom manifest nasadenia spustite nasledujúci príkaz:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    Nahraďte `<hub_name>` názvom svojho centra IoT.

    The image classifier module will be deployed to your edge device.

### Úloha – overenie, či je klasifikátor spustený

1. Pripojte sa k zariadeniu IoT Edge:

    * Ak na spustenie IoT Edge používate Raspberry Pi, pripojte sa cez SSH z terminálu alebo prostredníctvom vzdialenej relácie SSH vo VS Code
    * Ak používate IoT Edge v kontajneri Linuxu v systéme Windows, postupujte podľa krokov v príručke [Overenie úspešnej konfigurácie](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) a pripojte sa k zariadeniu IoT Edge.
    * Ak používate IoT Edge na virtuálnom počítači, môžete sa k nemu pripojiť cez SSH pomocou `adminUsername` a `password` ktoré ste nastavili pri vytváraní virtuálneho počítača, a pomocou jeho adresy IP alebo názvu DNS:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        Alebo:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        Po zobrazení výzvy zadajte heslo

1. Po pripojení spustite nasledujúci príkaz a zobrazte zoznam modulov IoT Edge:

    ```sh
    iotedge list
    ```

    > 💁 Možno bude potrebné spustiť tento príkaz pomocou `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. Pomocou nasledujúceho príkazu skontrolujte denníky modulu klasifikátora obrázkov:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 Možno bude potrebné spustiť tento príkaz pomocou `sudo`.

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

### Úloha – testovanie klasifikátora obrázkov

1. Klasifikátor obrázkov môžete otestovať pomocou CURL a adresy IP alebo názvu hostiteľa počítača, na ktorom je spustený agent IoT Edge. Zistite adresu IP:

    * Ak používate ten istý počítač, na ktorom je spustený IoT Edge, môžete ako názov hostiteľa použiť `localhost` .
    * Ak používate virtuálny počítač, môžete použiť jeho adresu IP alebo názov DNS
    * V opačnom prípade môžete zistiť adresu IP počítača, na ktorom je spustený IoT Edge:
      * V systéme Windows 10 postupujte podľa príručky [Zistenie adresy IP](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * V systéme macOS postupujte podľa príručky [Ako zistiť adresu IP v počítači Mac](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * V systéme Linux si v príručke [Ako zistiť adresu IP v systéme Linux](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. pozrite časť o zisťovaní súkromnej adresy IP

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    Kontajner môžete otestovať pomocou lokálneho súboru spustením nasledujúceho príkazu curl: `<IP address or name>` Nahraďte `<file_Name>` adresou IP alebo názvom hostiteľa počítača, na ktorom je spustený IoT Edge. Nahraďte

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

    > názvom súboru, ktorý chcete otestovať.

## 💁 Tu nie je potrebné zadávať predikčný kľúč, pretože sa nepoužíva prostriedok Azure. Namiesto toho by sa zabezpečenie nastavilo v internej sieti podľa jej bezpečnostných požiadaviek, nie na základe verejného koncového bodu a kľúča API.

Používanie zariadenia IoT Edge

### Keďže váš klasifikátor obrázkov je teraz nasadený v zariadení IoT Edge, môžete ho používať zo svojho zariadenia IoT.

Úloha – používanie zariadenia IoT Edge

* [Arduino – Wio Terminal](wio-terminal.md)
* [Jednodoskový počítač – Raspberry Pi/Virtuálne zariadenie IoT](single-board-computer.md)

### Opätovné trénovanie modelu

Jednou z nevýhod spúšťania klasifikátorov obrázkov v IoT Edge je, že nie sú prepojené s vaším projektom Custom Vision. Ak sa pozriete na kartu **Predikcie** v službe Custom Vision, neuvidíte obrázky klasifikované pomocou klasifikátora spusteného na okrajovom zariadení.

Je to očakávané správanie – obrázky sa na klasifikáciu neposielajú do cloudu, takže tam nebudú dostupné. Jednou z výhod používania IoT Edge je ochrana súkromia, pretože obrázky neopúšťajú vašu sieť. Ďalšou výhodou je možnosť pracovať offline bez nahrávania obrázkov, keď zariadenie nemá pripojenie na internet. Nevýhodou je zlepšovanie modelu – budete musieť zaviesť iný spôsob ukladania obrázkov, aby ich bolo možné manuálne znova klasifikovať a klasifikátor obrázkov tak zlepšovať a opätovne trénovať.

✅ Zamyslite sa nad spôsobmi nahrávania obrázkov na opätovné trénovanie klasifikátora.

---

## 🚀 Výzva

Spúšťanie modelov umelej inteligencie na okrajových zariadeniach môže byť rýchlejšie než v cloude – sieťová cesta je kratšia. Môže však byť aj pomalšie, pretože hardvér, na ktorom model beží, nemusí byť taký výkonný ako cloud.

Zmerajte časy a porovnajte, či je volanie vášho okrajového zariadenia rýchlejšie alebo pomalšie než volanie cloudu. Zamyslite sa nad dôvodmi, ktoré by mohli tento rozdiel alebo jeho neprítomnosť vysvetliť. Preskúmajte spôsoby, ako pomocou špecializovaného hardvéru zrýchliť beh modelov umelej inteligencie na okrajových zariadeniach.

## Kvíz po prednáške

[Kvíz po prednáške](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## Zopakovanie a samoštúdium

* Viac informácií o kontajneroch nájdete na stránke Wikipédie o [virtualizácii na úrovni operačného systému](https://wikipedia.org/wiki/OS-level_virtualization)
* Viac informácií o okrajových výpočtoch s dôrazom na to, ako môže 5G prispieť k ich rozšíreniu, nájdete v článku [Čo sú okrajové výpočty a prečo sú dôležité?](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* Viac informácií o spúšťaní služieb umelej inteligencie v IoT Edge sa dozviete vo videu [Naučte sa používať Azure IoT Edge s vopred vytvorenou službou umelej inteligencie na okrajovom zariadení na rozpoznávanie jazyka – epizóda relácie Learn Live na Microsoft Channel9](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## Zadanie

[Spúšťanie ďalších služieb na okrajovom zariadení](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->