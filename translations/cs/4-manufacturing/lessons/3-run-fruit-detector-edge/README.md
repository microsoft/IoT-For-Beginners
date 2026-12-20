# Spusťte detektor ovoce na okrajovém zařízení

![Přehled této lekce ve formě sketchnote](../../../../../translated_images/cs/lesson-17.bc333c3c35ba8e42.webp)

> Sketchnote od [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázek zobrazíte větší verzi.

Toto video přináší přehled spouštění klasifikátorů obrázků na zařízeních IoT, což je tématem této lekce.

[![Custom Vision AI na Azure IoT Edge](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## Kvíz před lekcí

[Kvíz před lekcí](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## Úvod

V minulé lekci jste pomocí klasifikátoru obrázků rozlišovali zralé a nezralé ovoce. Obrázek pořízený kamerou zařízení IoT jste přitom přes internet odesílali do cloudové služby. Tato volání zaberou čas, stojí peníze a v závislosti na druhu používaných obrazových dat mohou mít dopad na ochranu soukromí.

V této lekci se dozvíte, jak spouštět modely strojového učení (ML) na okraji sítě – na zařízeních IoT ve vlastní síti, nikoli v cloudu. Dozvíte se o výhodách a nevýhodách edge computingu oproti cloud computingu, o nasazení modelu AI na okrajové zařízení a o přístupu k němu ze zařízení IoT.

V této lekci se budeme věnovat těmto tématům:

* [Edge computing](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [Registrace zařízení IoT Edge](#register-an-iot-edge-device)
* [Nastavení zařízení IoT Edge](#set-up-an-iot-edge-device)
* [Export modelu](#export-your-model)
* [Příprava kontejneru k nasazení](#prepare-your-container-for-deployment)
* [Nasazení kontejneru](#deploy-your-container)
* [Použití zařízení IoT Edge](#use-your-iot-edge-device)

## Edge computing

Edge computing znamená zpracování dat IoT na počítačích co nejblíže místu, kde se data vytvářejí. Toto zpracování se namísto cloudu přesouvá na okraj cloudové sítě – do vaší interní sítě.

![Diagram architektury zobrazující internetové služby v cloudu a zařízení IoT v místní síti](../../../../../translated_images/cs/cloud-without-edge.b4da641f6022c95e.webp)

V předchozích lekcích jste měli zařízení, která shromažďovala data a odesílala je do cloudu k analýze, kde se spouštěly funkce bez serveru nebo modely AI.

![Diagram architektury zobrazující zařízení IoT v místní síti, která se připojují k okrajovým zařízením, jež jsou připojena ke cloudu](../../../../../translated_images/cs/cloud-with-edge.1e26462c62c126fe.webp)

Edge computing spočívá v přesunu některých cloudových služeb z cloudu do počítačů ve stejné síti jako zařízení IoT. S cloudem komunikují pouze v případě potřeby. Na okrajových zařízeních můžete například spouštět modely AI, které vyhodnocují zralost ovoce, a do cloudu odesílat pouze analytické údaje, například počet zralých a nezralých kusů ovoce.

✅ Zamyslete se nad aplikacemi IoT, které jste dosud vytvořili. Které jejich části by bylo možné přesunout na okraj sítě?

### Výhody

Výhody edge computingu jsou:

1. **Rychlost** – edge computing je ideální pro časově citlivá data, protože se akce provádějí ve stejné síti jako zařízení, místo aby bylo nutné volat přes internet. Díky tomu lze dosáhnout vyšší rychlosti, protože interní sítě mohou být podstatně rychlejší než internetová připojení a data urazí mnohem kratší vzdálenost.

    > 💁 Přestože optické kabely používané pro internetové připojení umožňují přenos dat rychlostí světla, cesta dat ke cloudovým poskytovatelům může trvat dlouho. Například při odesílání dat z Evropy do cloudových služeb v USA trvá datům nejméně 28 ms, než překonají Atlantik optickým kabelem. To navíc nezahrnuje dobu potřebnou k dopravení dat k transatlantickému kabelu, převod elektrických signálů na světelné a zpět na druhé straně ani cestu z optického kabelu ke cloudovému poskytovateli.

    Edge computing také vyžaduje menší síťový provoz, čímž snižuje riziko zpomalení dat kvůli zahlcení omezené šířky pásma internetového připojení.

1. **Vzdálená dostupnost** – edge computing funguje i při omezeném nebo žádném připojení, případně když je průběžné připojení příliš drahé. Například při práci v oblastech zasažených humanitární katastrofou, kde je infrastruktura omezená, nebo v rozvojových zemích.

1. **Nižší náklady** – shromažďování a ukládání dat, jejich analýza i spouštění akcí na okrajovém zařízení snižují využívání cloudových služeb, což může snížit celkové náklady na vaši aplikaci IoT. V poslední době přibývá zařízení určených pro edge computing, například desek s akcelerátory AI, jako je [Jetson Nano od NVIDIA](https://developer.nvidia.com/embedded/jetson-nano-developer-kit), které mohou spouštět úlohy AI pomocí hardwaru založeného na GPU v zařízeních, jež stojí méně než$100.

1. **Ochrana soukromí a zabezpečení** – při edge computingu zůstávají data ve vaší síti a nenahrávají se do cloudu. To se často upřednostňuje u citlivých osobních údajů, zejména proto, že po analýze není nutné data dále ukládat, což výrazně snižuje riziko úniku dat. Patří sem například zdravotní údaje a záznamy z bezpečnostních kamer.

1. **Zabezpečení nezabezpečených zařízení** – pokud máte zařízení se známými bezpečnostními nedostatky, která nechcete připojovat přímo k síti nebo internetu, můžete je připojit k oddělené síti s bránovým zařízením IoT Edge. Toto okrajové zařízení pak může být připojeno i k vaší širší síti nebo internetu a spravovat přenos dat oběma směry.

1. **Podpora nekompatibilních zařízení** – pokud máte zařízení, která se nemohou připojit ke službě IoT Hub, například zařízení podporující pouze připojení HTTP nebo zařízení s možností připojení pouze přes Bluetooth, můžete jako bránu použít zařízení IoT Edge a přeposílat přes něj zprávy do služby IoT Hub.

✅ Proveďte průzkum: Jaké další výhody může edge computing mít?

### Nevýhody

Edge computing má také nevýhody; v některých případech může být vhodnější cloud:

1. **Škálovatelnost a flexibilita** – cloud computing dokáže v reálném čase reagovat na potřeby sítě a dat přidáváním nebo odebíráním serverů a dalších prostředků. Přidání dalších okrajových počítačů vyžaduje ruční instalaci dalších zařízení.

1. **Spolehlivost a odolnost** – cloud computing poskytuje více serverů, často na různých místech, kvůli redundanci a obnově po havárii. Stejná úroveň redundance na okraji sítě vyžaduje značné investice a mnoho konfigurační práce.

1. **Údržba** – poskytovatelé cloudových služeb zajišťují údržbu a aktualizace systémů.

✅ Proveďte průzkum: Jaké další nevýhody může edge computing mít?

Nevýhody jsou v podstatě opakem výhod cloudu – tato zařízení musíte sami vytvářet a spravovat, namísto toho, abyste se spoléhali na zkušenosti a rozsah cloudových poskytovatelů.

Některá rizika zmírňuje samotná povaha edge computingu. Pokud například okrajové zařízení ve výrobním závodě shromažďuje data ze strojů, nemusíte řešit některé scénáře obnovy po havárii. Když vypadne proud v závodě, nepotřebujete záložní okrajové zařízení, protože bez napájení budou i stroje, které vytvářejí data zpracovávaná tímto zařízením.

V systémech IoT se často hodí kombinovat cloud computing a edge computing a využívat jednotlivé služby podle potřeb systému, jeho zákazníků a správců.

## Azure IoT Edge

![Logo Azure IoT Edge](../../../../../translated_images/cs/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge je služba, která vám pomůže přesunout úlohy z cloudu na okraj sítě. Zařízení nastavíte jako okrajové a z cloudu do něj můžete nasazovat kód. Díky tomu můžete kombinovat možnosti cloudu a okrajové sítě.

> 🎓 *Úlohy* je označení pro jakoukoli službu, která vykonává určitou práci, například modely AI, aplikace nebo funkce bez serveru.

Můžete například natrénovat klasifikátor obrázků v cloudu a pak jej z cloudu nasadit na okrajové zařízení. Zařízení IoT pak místo odesílání obrázků přes internet posílá obrázky k roztřídění okrajovému zařízení. Pokud potřebujete nasadit novou verzi modelu, můžete ji natrénovat v cloudu a pomocí IoT Edge aktualizovat model na okrajovém zařízení.

> 🎓 Software nasazený do IoT Edge se označuje jako *moduly*. IoT Edge ve výchozím nastavení spouští moduly, které komunikují se službou IoT Hub, například `edgeAgent` a `edgeHub` moduly. Při nasazení klasifikátoru obrázků se nasadí jako další modul.

IoT Edge je součástí IoT Hub, takže okrajová zařízení můžete spravovat pomocí stejné služby jako zařízení IoT a se stejnou úrovní zabezpečení.

IoT Edge spouští kód z *kontejnerů* – samostatných aplikací, které se spouštějí odděleně od ostatních aplikací v počítači. Když spustíte kontejner, chová se jako samostatný počítač běžící uvnitř vašeho počítače, s vlastním softwarem, službami a aplikacemi. Kontejnery většinou nemají přístup k ničemu ve vašem počítači, pokud jim nesdílíte například složku. Kontejner pak zpřístupňuje služby prostřednictvím otevřeného portu, ke kterému se můžete připojit nebo jej zpřístupnit ve své síti.

![Webový požadavek přesměrovaný do kontejneru](../../../../../translated_images/cs/container-web-browser.4ee81dd4f0d8838c.webp)

Můžete například mít kontejner s webovou stránkou spuštěnou na portu 80, což je výchozí port HTTP, a zpřístupnit ji z počítače také na portu 80.

✅ Proveďte průzkum: Přečtěte si o kontejnerech a službách, jako jsou Docker nebo Moby.

Pomocí Custom Vision můžete stáhnout klasifikátory obrázků a nasadit je jako kontejnery, které lze spouštět přímo na zařízení nebo nasadit prostřednictvím IoT Edge. Jakmile běží v kontejneru, lze k nim přistupovat pomocí stejného rozhraní REST API jako ke cloudové verzi, pouze koncový bod bude směřovat na okrajové zařízení, na kterém kontejner běží.

## Registrace zařízení IoT Edge

Chcete-li používat zařízení IoT Edge, je třeba ho zaregistrovat v IoT Hub.

### Úkol – registrace zařízení IoT Edge

1. Vytvořte IoT Hub ve skupině prostředků `fruit-quality-detector` . Zvolte jedinečný název založený na `fruit-quality-detector`.

1. Zaregistrujte ve službě IoT Hub zařízení IoT Edge s názvem `fruit-quality-detector-edge` . Příkaz pro registraci je podobný příkazu použitému k registraci běžného zařízení, ale předáte mu příznak `--edge-enabled` .

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    Nahraďte `<hub_name>` názvem vašeho IoT Hub.

1. Získejte připojovací řetězec pro zařízení pomocí následujícího příkazu:

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Nahraďte `<hub_name>` názvem vašeho IoT Hub.

    Take a copy of the connection string that is shown in the output.

## Nastavení zařízení IoT Edge

Po vytvoření registrace okrajového zařízení ve službě IoT Hub můžete okrajové zařízení nastavit.

### Úkol – instalace a spuštění modulu runtime IoT Edge

**Modul runtime IoT Edge spouští pouze kontejnery Linux.** Lze ho spustit v systému Linux nebo ve Windows pomocí virtuálních počítačů se systémem Linux.

* Pokud jako zařízení IoT používáte Raspberry Pi, běží na něm podporovaná verze systému Linux a může hostovat modul runtime IoT Edge. Postupujte podle průvodce [Instalace Azure IoT Edge pro Linux v dokumentaci Microsoftu](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) a nainstalujte IoT Edge a nastavte připojovací řetězec.

    > 💁 Nezapomeňte, že Raspberry Pi OS je variantou systému Debian Linux.

* Pokud nepoužíváte Raspberry Pi, ale máte počítač se systémem Linux, můžete na něm spustit modul runtime IoT Edge. Postupujte podle průvodce [Instalace Azure IoT Edge pro Linux v dokumentaci Microsoftu](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) a nainstalujte IoT Edge a nastavte připojovací řetězec.

* Pokud používáte Windows, můžete modul runtime IoT Edge nainstalovat do virtuálního počítače se systémem Linux podle pokynů v části [Instalace a spuštění modulu runtime IoT Edge v rychlém startu Nasazení prvního modulu IoT Edge do zařízení s Windows v dokumentaci Microsoftu](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime). Zastavte se, až se dostanete k části *Nasazení modulu* .

* Pokud používáte macOS, můžete vytvořit virtuální počítač (VM) v cloudu, který použijete jako zařízení IoT Edge. Jde o počítače, které můžete vytvořit v cloudu a přistupovat k nim přes internet. Můžete vytvořit virtuální počítač se systémem Linux, na kterém je nainstalovaný IoT Edge. Postupujte podle průvodce [Vytvoření virtuálního počítače se spuštěným IoT Edge](vm-iotedge.md) s pokyny, jak na to.

## Export modelu

Chcete-li klasifikátor spouštět na okraji sítě, je třeba ho exportovat z Custom Vision. Custom Vision může vytvořit dva typy modelů – standardní a kompaktní. Kompaktní modely využívají různé techniky ke zmenšení velikosti modelu, aby byl dostatečně malý pro stažení a nasazení na zařízeních IoT.

Při vytváření klasifikátoru obrázků jste použili doménu *Food* , tedy verzi modelu optimalizovanou pro trénování na obrázcích jídla. V Custom Vision můžete změnit doménu projektu a pomocí trénovacích dat natrénovat nový model s novou doménou. Všechny domény podporované službou Custom Vision jsou dostupné ve standardní i kompaktní variantě.

### Úkol – natrénování modelu pomocí kompaktní domény (kompaktní) Food

1. Otevřete portál Custom Vision na adrese [CustomVision.ai](https://customvision.ai) a přihlaste se, pokud už nejste přihlášeni. Poté otevřete svůj `fruit-quality-detector` projekt.

1. Vyberte tlačítko **Nastavení** – (ikonu ⚙)

1. V seznamu *Domény* vyberte *Food (kompaktní)*

1. V části *Možnosti exportu*, zkontrolujte, zda je vybrána možnost *Základní platformy (TensorFlow, CoreML, ONNX, ...)* .

1. V dolní části stránky Nastavení vyberte **Uložit změny**.

1. Znovu natrénujte model pomocí tlačítka **Trénovat** a vyberte možnost *Rychlý trénink*.

### Úkol – export modelu

Po natrénování je třeba model exportovat jako kontejner.

1. Vyberte kartu **Výkon** a najděte svou nejnovější iteraci natrénovanou pomocí kompaktní domény.

1. Vyberte tlačítko **Exportovat** v horní části.

1. Vyberte možnost **DockerFile**, a pak zvolte verzi odpovídající vašemu zařízení na okraji sítě:

    * Pokud používáte IoT Edge na počítači se systémem Linux, Windows nebo na virtuálním počítači, vyberte verzi *Linux* .
    * Pokud používáte IoT Edge na zařízení Raspberry Pi, vyberte verzi *ARM (Raspberry Pi 3)* .

    > 🎓 Docker je jedním z nejoblíbenějších nástrojů pro správu kontejnerů a soubor DockerFile obsahuje pokyny, jak kontejner nastavit.

1. Vyberte **Exportovat** a nechte službu Custom Vision vytvořit příslušné soubory. Poté vyberte možnost **Stáhnout** a stáhněte je v souboru ZIP.

1. Uložte soubory do počítače a rozbalte složku.

## Příprava kontejneru k nasazení

![Kontejnery se sestaví, nahrají do registru kontejnerů a odtud se pomocí IoT Edge nasadí do zařízení na okraji sítě](../../../../../translated_images/cs/container-edge-flow.c246050dd60ceefd.webp)

Po stažení modelu je třeba z něj sestavit kontejner a nahrát ho do registru kontejnerů – online umístění, kde můžete kontejnery ukládat. IoT Edge pak může kontejner stáhnout z registru a nahrát ho do vašeho zařízení.

![Logo Azure Container Registry](../../../../../translated_images/cs/azure-container-registry-logo.09494206991d4b29.webp)

Pro tuto lekci použijete Azure Container Registry. Tato služba není bezplatná, a proto nezapomeňte ušetřit peníze a [odstranit prostředky projektu](../../../clean-up.md) po dokončení.

> 💁 Náklady na používání služby Azure Container Registry najdete na stránce [Ceny služby Azure Container Registry](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### Úkol – instalace Dockeru

Abyste mohli sestavit a nasadit klasifikátor, možná budete muset nainstalovat [Docker](https://www.docker.com/).

To bude potřeba pouze v případě, že plánujete sestavit kontejner na jiném zařízení, než na kterém jste nainstalovali IoT Edge. Při instalaci IoT Edge se totiž Docker nainstaluje automaticky.

1. Pokud sestavujete kontejner Docker na jiném zařízení, než je zařízení IoT Edge, nainstalujte Docker podle pokynů na stránce [Instalace Dockeru](https://www.docker.com/products/docker-desktop) a nainstalujte Docker Desktop nebo modul Docker. Po instalaci zkontrolujte, zda je spuštěný.

### Úkol – vytvoření prostředku registru kontejnerů

1. V terminálu nebo příkazovém řádku spusťte následující příkaz a vytvořte prostředek Azure Container Registry:

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    Nahraďte `<Container registry name>` jedinečným názvem registru kontejnerů, který bude obsahovat pouze písmena a číslice. Odvoďte ho od `fruitqualitydetector`. Tento název bude součástí adresy URL pro přístup k registru kontejnerů, takže musí být celosvětově jedinečný.

1. Přihlaste se k Azure Container Registry pomocí následujícího příkazu:

    ```sh
    az acr login --name <Container registry name>
    ```

    Nahraďte `<Container registry name>` názvem, který jste použili pro registr kontejnerů.

1. Nastavte registr kontejnerů do režimu správce, abyste mohli vygenerovat heslo. Použijte následující příkaz:

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    Nahraďte `<Container registry name>` názvem, který jste použili pro registr kontejnerů.

1. Pomocí následujícího příkazu vygenerujte hesla pro registr kontejnerů:

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    Nahraďte `<Container registry name>` názvem, který jste použili pro registr kontejnerů.

    Take a copy of the value of `PASSWORD`, as you will need this later.

### Úkol – sestavení kontejneru

Stažený soubor ze služby Custom Vision byl soubor DockerFile s pokyny k sestavení kontejneru a kódem aplikace, která se v kontejneru spustí a bude hostovat váš vlastní model Custom Vision a rozhraní REST API pro jeho volání. Pomocí Dockeru můžete ze souboru DockerFile sestavit označený kontejner a pak ho nahrát do registru kontejnerů.

> 🎓 Kontejnery mají značku, která určuje jejich název a verzi. Pokud potřebujete kontejner aktualizovat, můžete ho sestavit se stejnou značkou, ale s novější verzí.

1. Otevřete terminál nebo příkazový řádek a přejděte do složky s rozbaleným modelem, který jste stáhli ze služby Custom Vision.

1. Spuštěním následujícího příkazu sestavte a označte image:

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    Nahraďte `<platform>` platformou, na které tento kontejner poběží. Pokud používáte IoT Edge na zařízení Raspberry Pi, nastavte tuto hodnotu na `linux/armhf`, jinak ji nastavte na `linux/amd64`.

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

### Úkol – nahrání kontejneru do registru kontejnerů

1. Pomocí následujícího příkazu nahrajte kontejner do registru kontejnerů:

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    Nahraďte `<Container registry name>` názvem, který jste použili pro registr kontejnerů.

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

1. Nahrání můžete ověřit výpisem kontejnerů v registru pomocí následujícího příkazu:

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    Nahraďte `<Container registry name>` názvem, který jste použili pro registr kontejnerů.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    Ve výstupu se zobrazí váš klasifikátor.

## Nasazení kontejneru

Kontejner nyní můžete nasadit do zařízení IoT Edge. K nasazení je třeba definovat manifest nasazení – dokument JSON se seznamem modulů, které se nasadí do zařízení na okraji sítě.

### Úkol – vytvoření manifestu nasazení

1. Vytvořte nový soubor s názvem `deployment.json` někde v počítači.

1. Přidejte do tohoto souboru následující obsah:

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

    > 💁 Tento soubor najdete ve složce [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) .

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. Ve složce obsahující manifest nasazení spusťte následující příkaz:

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    Nahraďte `<hub_name>` názvem svého centra IoT.

    The image classifier module will be deployed to your edge device.

### Úkol – ověření spuštění klasifikátoru

1. Připojte se k zařízení IoT Edge:

    * Pokud ke spuštění IoT Edge používáte zařízení Raspberry Pi, připojte se přes SSH z terminálu nebo prostřednictvím vzdálené relace SSH ve VS Code.
    * Pokud používáte IoT Edge v kontejneru Linuxu v systému Windows, postupujte podle pokynů v průvodci [ověření úspěšné konfigurace](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) a připojte se k zařízení IoT Edge.
    * Pokud používáte IoT Edge na virtuálním počítači, můžete se k němu připojit přes SSH pomocí `adminUsername` a `password` které jste nastavili při vytváření virtuálního počítače, a to buď pomocí IP adresy, nebo názvu DNS:

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        Nebo:

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        Po vyzvání zadejte heslo

1. Po připojení spusťte následující příkaz a zobrazte seznam modulů IoT Edge:

    ```sh
    iotedge list
    ```

    > 💁 Možná budete muset tento příkaz spustit pomocí `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. Pomocí následujícího příkazu zkontrolujte protokoly modulu klasifikátoru obrázků:

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 Možná budete muset tento příkaz spustit pomocí `sudo`.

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

### Úkol – otestování klasifikátoru obrázků

1. K otestování klasifikátoru obrázků můžete použít CURL a IP adresu nebo název hostitele počítače, na kterém běží agent IoT Edge. Zjistěte IP adresu:

    * Pokud používáte stejný počítač, na kterém běží IoT Edge, můžete jako název hostitele použít `localhost` .
    * Pokud používáte virtuální počítač, můžete použít jeho IP adresu nebo název DNS.
    * Jinak můžete zjistit IP adresu počítače se spuštěným IoT Edge:
      * V systému Windows 10 postupujte podle průvodce [zjištění IP adresy](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * V systému macOS postupujte podle průvodce [jak zjistit IP adresu na Macu](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * V systému Linux si v průvodci [jak zjistit IP adresu v Linuxu](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. přečtěte část o zjištění soukromé IP adresy.

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    Kontejner můžete otestovat pomocí místního souboru spuštěním následujícího příkazu curl: `<IP address or name>` Nahraďte `<file_Name>` IP adresou nebo názvem hostitele počítače, na kterém běží IoT Edge. Nahraďte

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

    > názvem souboru, který chcete otestovat.

## 💁 Zde není třeba zadávat predikční klíč, protože se nepoužívá prostředek Azure. Zabezpečení by se místo toho nastavilo v interní síti podle jejích bezpečnostních požadavků, nikoli pomocí veřejného koncového bodu a klíče rozhraní API.

Použití zařízení IoT Edge

### Nyní, když je klasifikátor obrázků nasazený do zařízení IoT Edge, můžete ho používat ze svého zařízení IoT.

Úkol – použití zařízení IoT Edge

* [Pro klasifikaci obrázků pomocí klasifikátoru IoT Edge postupujte podle příslušného průvodce:](wio-terminal.md)
* [Arduino – Wio Terminal/Jednodeskový počítač – Raspberry Pi](single-board-computer.md)

### Virtuální zařízení IoT

Opětovné trénování modelu **Jednou z nevýhod provozování klasifikátorů obrázků v IoT Edge je, že nejsou propojené s vaším projektem Custom Vision. Pokud se podíváte na kartu** Predikce

ve službě Custom Vision, neuvidíte obrázky klasifikované pomocí klasifikátoru na zařízení Edge.

Toto chování je očekávané – obrázky se neposílají do cloudu ke klasifikaci, takže tam nebudou k dispozici. Jednou z výhod používání IoT Edge je ochrana soukromí, protože obrázky neopouštějí vaši síť. Další výhodou je možnost pracovat offline, takže není nutné nahrávat obrázky, když zařízení nemá připojení k internetu. Nevýhodou je vylepšování modelu – budete muset zavést jiný způsob ukládání obrázků, aby je bylo možné ručně znovu klasifikovat a klasifikátor obrázků vylepšovat a znovu trénovat.

---

## ✅ Zamyslete se nad způsoby, jak nahrávat obrázky pro opětovné trénování klasifikátoru.

🚀 Výzva

Spouštění modelů umělé inteligence na zařízeních na okraji sítě může být rychlejší než v cloudu – síťová trasa je kratší. Může však být i pomalejší, protože hardware, na kterém model běží, nemusí být tak výkonný jako cloud.

## Změřte časy a porovnejte, zda je volání zařízení na okraji sítě rychlejší, nebo pomalejší než volání cloudu. Zamyslete se nad důvody, které by rozdíl nebo jeho absenci mohly vysvětlit. Prozkoumejte způsoby, jak pomocí specializovaného hardwaru zrychlit běh modelů umělé inteligence na okraji sítě.

[Kvíz po přednášce](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## Kvíz po přednášce

* Opakování a samostudium [Více informací o kontejnerech najdete na stránce](https://wikipedia.org/wiki/OS-level_virtualization)
* Virtualizace na úrovni operačního systému na Wikipedii [Další informace o edge computingu, zejména o tom, jak může 5G pomoci jeho rozšíření, najdete v článku](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* Co je edge computing a proč je důležitý? na webu NetworkWorld [Více informací o spouštění služeb umělé inteligence v IoT Edge najdete v epizodě Learn Live na Microsoft Channel9](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## Zadání

[Spouštění dalších služeb na okraji sítě](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->