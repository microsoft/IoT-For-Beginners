# Přeneste svou rostlinu do cloudu

![Přehled této lekce ve formě sketchnote](../../../../../translated_images/cs/lesson-8.3f21f3c11159e6a0.webp)

> Sketchnote vytvořila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázek zobrazíte větší verzi.

Tato lekce byla vyučována jako součást série [Projektu 2 – Digitální zemědělství v kurzu IoT pro začátečníky](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) od [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Připojte své zařízení ke cloudu pomocí Azure IoT Hub](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## Kvíz před lekcí

[Kvíz před lekcí](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## Úvod

V minulé lekci jste se naučili připojit rostlinu k brokeru MQTT a ovládat relé pomocí kódu serveru spuštěného lokálně. To je základem automatizovaného zavlažovacího systému připojeného k internetu, který se používá pro jednotlivé rostliny doma i na komerčních farmách.

Zařízení IoT komunikovalo s veřejným brokerem MQTT, aby předvedlo základní principy, ale nejde o nejspolehlivější ani nejbezpečnější způsob. V této lekci se dozvíte o cloudu a možnostech IoT, které poskytují veřejné cloudové služby. Naučíte se také, jak svou rostlinu přesunout z veřejného brokeru MQTT do jedné z těchto cloudových služeb.

V této lekci probereme:

* [Co je cloud?](#what-is-the-cloud)
* [Vytvoření cloudového předplatného](#create-a-cloud-subscription)
* [Cloudové služby IoT](#cloud-iot-services)
* [Vytvoření cloudové služby IoT](#create-an-iot-service-in-the-cloud)
* [Komunikace s IoT Hub](#communicate-with-iot-hub)
* [Připojení zařízení ke službě IoT](#connect-your-device-to-the-iot-service)

## Co je cloud?

Než vznikl cloud, společnosti, které chtěly poskytovat služby svým zaměstnancům (například databáze nebo úložiště souborů), případně veřejnosti (například webové stránky), budovaly a provozovaly vlastní datová centra. Mohlo jít o místnost s několika počítači nebo o budovu plnou počítačů. Společnost spravovala vše, včetně:

* Nákupu počítačů
* Údržby hardwaru
* Napájení a chlazení
* Síťového připojení
* Zabezpečení, včetně zabezpečení budovy a softwaru v počítačích
* Instalace a aktualizací softwaru

To mohlo být velmi nákladné, vyžadovat zaměstnance s širokou škálou odborných znalostí a značně zpomalovat potřebné změny. Pokud například internetový obchod potřeboval počítat s rušnou vánoční sezónou, musel s několikaměsíčním předstihem naplánovat nákup dalšího hardwaru, jeho konfiguraci a instalaci a také instalaci softwaru pro zpracování objednávek. Po skončení sváteční sezóny a poklesu prodeje by mu zůstaly počítače, za které zaplatil, ale které by až do další rušné sezóny nevyužíval.

✅ Myslíte, že by to společnostem umožňovalo rychle reagovat? Kdyby internetový obchod s oblečením náhle získal popularitu poté, co se v jeho oblečení ukázala nějaká celebrita, dokázal by dostatečně rychle zvýšit svůj výpočetní výkon, aby zvládl náhlý příliv objednávek?

### Počítač někoho jiného

Cloudu se často žertem říká „počítač někoho jiného“. Původní myšlenka byla jednoduchá – místo nákupu počítačů si pronajmete počítač někoho jiného. Někdo jiný, poskytovatel cloudových služeb, spravuje obrovská datová centra. Zodpovídá za nákup a instalaci hardwaru, napájení a chlazení, síťové připojení, zabezpečení budov, aktualizace hardwaru i softwaru – zkrátka za všechno. Jako zákazník si pronajmete potřebné počítače, při zvýšení poptávky si jich pronajmete více a při jejím poklesu jejich počet snížíte. Tato cloudová datová centra se nacházejí po celém světě.

![Datové centrum Microsoftu v cloudu](../../../../../translated_images/cs/azure-region-existing.73f704604f2aa6cb.webp)
![Plánované rozšíření cloudového datového centra Microsoftu](../../../../../translated_images/cs/azure-region-planned-expansion.a5074a1e8af74f15.webp)

Tato datová centra mohou zabírat plochu několika čtverečních kilometrů. Výše uvedené snímky byly pořízeny před několika lety v cloudovém datovém centru Microsoftu a zachycují jeho původní rozlohu i plánované rozšíření. Plocha připravená pro rozšíření má rozlohu přes 5 čtverečních kilometrů.

> 💁 Tato datová centra spotřebovávají tolik energie, že některá mají vlastní elektrárny. Vzhledem k jejich velikosti a investicím poskytovatelů cloudu jsou obvykle velmi šetrná k životnímu prostředí. Jsou účinnější než velké množství malých datových center, většinou využívají obnovitelné zdroje energie a poskytovatelé cloudu usilují o omezení odpadu a spotřeby vody a vysazují nové lesy jako náhradu za ty, které musely ustoupit výstavbě datových center. Více o tom, jak jeden z poskytovatelů cloudu přistupuje k udržitelnosti, se dozvíte na stránkách [Azure věnovaných udržitelnosti](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ Proveďte průzkum: Přečtěte si o hlavních cloudových platformách, například [Azure od Microsoftu](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) nebo [GCP od Googlu](https://cloud.google.com). Kolik mají datových center a kde se nacházejí?

Využívání cloudu pomáhá společnostem snižovat náklady a umožňuje jim soustředit se na to, co umějí nejlépe, zatímco správu cloudových technologií přenechávají poskytovateli. Společnosti už nemusejí pronajímat ani kupovat prostor pro datová centra, platit různým poskytovatelům za připojení a energii ani zaměstnávat odborníky. Místo toho mohou poskytovateli cloudu platit jediný měsíční účet za všechny služby.

Poskytovatel cloudu pak může využít úspory z rozsahu ke snížení nákladů: nakupovat počítače ve velkém za nižší ceny, investovat do nástrojů, které omezí náročnost údržby, a dokonce navrhovat a vyrábět vlastní hardware, aby své cloudové služby vylepšil.

### Microsoft Azure

Azure je vývojářský cloud od Microsoftu a právě tento cloud budete v těchto lekcích používat. Video níže nabízí stručný přehled Azure:

[![Video s přehledem Azure](../../../../../translated_images/cs/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## Vytvoření cloudového předplatného

Abyste mohli využívat cloudové služby, musíte si u poskytovatele cloudu zřídit předplatné. V této lekci si zřídíte předplatné Microsoft Azure. Pokud už předplatné Azure máte, můžete tento úkol přeskočit. Podrobnosti o předplatném uvedené zde odpovídají stavu v době psaní, ale mohou se změnit.

> 💁 Pokud tyto lekce absolvujete prostřednictvím školy, možná už máte předplatné Azure k dispozici. Ověřte si to u svého učitele.

Můžete si zřídit dva různé typy bezplatného předplatného Azure:

* **Azure pro studenty** – Toto předplatné je určeno studentům starším 18 let. K registraci nepotřebujete platební kartu a svůj status studenta ověříte pomocí školní e-mailové adresy. Po registraci získáte$100 USD na cloudové prostředky a také bezplatné služby, včetně bezplatné verze služby IoT. Předplatné platí 12 měsíců a můžete ho každý rok obnovit, dokud budete studentem.

* **Bezplatné předplatné Azure** – Toto předplatné je určeno všem, kteří nejsou studenty. K registraci budete potřebovat platební kartu, ale nebude vám z ní nic účtováno. Slouží pouze k ověření, že jste skutečný člověk, nikoli robot. Získáte $200 USD kreditu, který můžete během prvních 30 dní použít na libovolnou službu, a také bezplatné tarify služeb Azure. Po vyčerpání kreditu vám z karty nebudou účtovány žádné poplatky, pokud nepřejdete na předplatné s průběžnými platbami.

> 💁 Microsoft nabízí také předplatné Azure for Students Starter pro studenty mladší 18 let, ale v době psaní této lekce nepodporovalo žádné služby IoT.

### Úkol – registrace bezplatného cloudového předplatného

Pokud je vám alespoň 18 let a jste studentem, můžete si zřídit předplatné Azure pro studenty. Budete muset ověřit svůj status pomocí školní e-mailové adresy. Můžete to udělat dvěma způsoby:

* Zaregistrujte se do studentského balíčku GitHub Student Developer Pack na adrese [education.github.com/pack](https://education.github.com/pack). Získáte tak přístup k řadě nástrojů a nabídek, včetně GitHubu a Microsoft Azure. Po registraci do balíčku pro vývojáře můžete aktivovat nabídku Azure pro studenty.

* Zaregistrujte si účet Azure pro studenty přímo na adrese [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ Pokud vaše školní e-mailová adresa není rozpoznána, vytvořte [issue v tomto repozitáři](https://github.com/Microsoft/IoT-For-Beginners/issues) a pokusíme se ji přidat na seznam povolených adres Azure pro studenty.

Pokud nejste studentem nebo nemáte platnou školní e-mailovou adresu, můžete si zřídit bezplatné předplatné Azure.

* Zaregistrujte se k bezplatnému předplatnému Azure na adrese [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## Cloudové služby IoT

Veřejný testovací broker MQTT, který jste používali, je skvělým nástrojem k učení, ale pro komerční použití má řadu nevýhod:

* Spolehlivost – jde o bezplatnou službu bez záruk, kterou lze kdykoli vypnout
* Zabezpečení – služba je veřejná, takže kdokoli může poslouchat vaši telemetrii nebo posílat příkazy k ovládání hardwaru
* Výkon – služba je určena jen pro několik testovacích zpráv, takže by nezvládla velké množství odesílaných zpráv
* Zjišťování – nelze zjistit, která zařízení jsou připojena

Cloudové služby IoT tyto problémy řeší. Spravují je velcí poskytovatelé cloudu, kteří výrazně investují do spolehlivosti a mohou rychle řešit případné problémy. Mají zabudované zabezpečení, které brání hackerům číst vaše data nebo odesílat neautorizované příkazy. Nabízejí také vysoký výkon a zvládnou zpracovat mnoho milionů zpráv denně; podle potřeby přitom využívají možnosti cloudu a přizpůsobují svou kapacitu.

> 💁 Za tyto výhody sice platíte měsíční poplatek, většina poskytovatelů cloudu ale nabízí bezplatnou verzi své služby IoT s omezeným počtem zpráv za den nebo připojitelných zařízení. Tato bezplatná verze obvykle vývojářům k seznámení se službou více než stačí. V této lekci budete používat bezplatnou verzi.

Zařízení IoT se ke cloudové službě připojují buď pomocí SDK zařízení, (tedy knihovny s kódem pro práci s funkcemi služby,)nebo přímo prostřednictvím komunikačního protokolu, jako je MQTT či HTTP. Nejjednodušší bývá použití SDK zařízení, protože se postará o vše potřebné – například o to, jaká témata publikovat či odebírat a jak zajistit zabezpečení.

![Zařízení se ke službě připojují pomocí SDK zařízení. Kód serveru se ke službě připojuje také prostřednictvím SDK](../../../../../translated_images/cs/iot-service-connectivity.7e873847921a5d6f.webp)

Zařízení pak prostřednictvím této služby komunikuje s ostatními částmi aplikace – podobně jako jste přes MQTT odesílali telemetrii a přijímali příkazy. Obvykle se k tomu používá SDK služby nebo podobná knihovna. Zprávy putují ze zařízení do služby, odkud je mohou číst ostatní komponenty aplikace; zprávy lze také odesílat zpět do zařízení.

![Zařízení bez platného tajného klíče se ke službě IoT nemohou připojit](../../../../../translated_images/cs/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

Tyto služby zajišťují zabezpečení tím, že znají všechna zařízení, která se mohou připojit a odesílat data. Zařízení mohou být ve službě předem zaregistrována, případně jim lze předat tajné klíče nebo certifikáty, pomocí nichž se při prvním připojení zaregistrují. Neznámá zařízení se připojit nemohou: služba jejich připojení odmítne a zprávy od nich ignoruje.

✅ Proveďte průzkum: Jaká je nevýhoda otevřené služby IoT, ke které se může připojit libovolné zařízení nebo kód? Najdete konkrétní příklady hackerů, kteří toho zneužili?

K službě IoT se mohou připojit i další komponenty vaší aplikace, zjistit, která zařízení jsou připojena nebo zaregistrována, a komunikovat s nimi přímo, hromadně i jednotlivě.

> 💁 Služby IoT nabízejí také další funkce a poskytovatelé cloudu mají další služby a aplikace, které lze k této službě připojit. Pokud například chcete ukládat všechny telemetrické zprávy odeslané všemi zařízeními do databáze, obvykle stačí několik kliknutí v konfiguračním nástroji poskytovatele cloudu, abyste službu připojili k databázi a začali do ní data streamovat.

## Vytvoření cloudové služby IoT

Nyní, když máte předplatné Azure, si můžete zřídit službu IoT. Služba IoT od Microsoftu se jmenuje Azure IoT Hub.

![Logo Azure IoT Hub](../../../../../translated_images/cs/azure-iot-hub-logo.28a19de76d0a1932.webp)

Video níže nabízí stručný přehled Azure IoT Hub:

[![Video s přehledem Azure IoT Hub](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 Kliknutím na obrázek výše spustíte video

✅ Věnujte chvíli průzkumu a přečtěte si přehled IoT Hub v dokumentaci [Microsoft IoT Hub](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

Cloudové služby dostupné v Azure lze konfigurovat prostřednictvím webového portálu nebo pomocí rozhraní příkazového řádku (CLI). V tomto úkolu použijete CLI.

### Úkol – instalace Azure CLI

Abyste mohli používat Azure CLI, musíte ho nejprve nainstalovat do počítače PC nebo Mac.

1. Při instalaci CLI postupujte podle pokynů v [dokumentaci k Azure CLI](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) .

1. Azure CLI podporuje řadu rozšíření, která přidávají možnosti správy mnoha různých služeb Azure. Nainstalujte rozšíření IoT spuštěním následujícího příkazu v příkazovém řádku nebo terminálu:

    ```sh
    az extension add --name azure-iot
    ```

1. V příkazovém řádku nebo terminálu spusťte následující příkaz a přihlaste se z Azure CLI ke svému předplatnému Azure.

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. Pokud máte více předplatných Azure, například předplatné poskytnuté školou a vlastní předplatné Azure for Students, budete muset vybrat to, které chcete používat. Následujícím příkazem vypíšete všechna předplatná, ke kterým máte přístup:

    ```sh
    az account list --output table
    ```

    Ve výstupu uvidíte název každého předplatného spolu s jeho `SubscriptionId`.

    ```output
    ➜  ~ az account list --output table
    Name                    CloudName    SubscriptionId                        State    IsDefault
    ----------------------  -----------  ------------------------------------  -------  -----------
    School-subscription     AzureCloud   cb30cde9-814a-42f0-a111-754cb788e4e1  Enabled  True
    Azure for Students      AzureCloud   fa51c31b-162c-4599-add6-781def2e1fbf  Enabled  False
    ```

    Předplatné, které chcete používat, vyberete následujícím příkazem:

    ```sh
    az account set --subscription <SubscriptionId>
    ```

    Nahraďte `<SubscriptionId>` ID předplatného, které chcete používat. Po spuštění tohoto příkazu znovu spusťte příkaz pro výpis svých účtů. Uvidíte, že sloupec `IsDefault` bude u právě vybraného předplatného označen jako `True` .

### Úkol – vytvoření skupiny prostředků

Služby Azure, jako jsou instance IoT Hubu, virtuální počítače, databáze nebo služby AI, se označují jako **prostředky**. Každý prostředek musí být součástí **skupiny prostředků**, , což je logické seskupení jednoho nebo více prostředků.

> 💁 Díky skupinám prostředků můžete spravovat více služeb najednou. Jakmile například dokončíte všechny lekce tohoto projektu, můžete skupinu prostředků odstranit a všechny prostředky v ní se automaticky odstraní.

1. Po celém světě se nachází několik datacenter Azure, rozdělených do oblastí. Při vytváření prostředku nebo skupiny prostředků Azure musíte určit, kde se má vytvořit. Seznam umístění získáte spuštěním následujícího příkazu:

    ```sh
    az account list-locations --output table
    ```

    Zobrazí se dlouhý seznam umístění.

    > 💁 At the time of writing, there are 65 locations you can deploy to.

    ```output
        ➜  ~ az account list-locations --output table
    DisplayName               Name                 RegionalDisplayName
    ------------------------  -------------------  -------------------------------------
    East US                   eastus               (US) East US
    East US 2                 eastus2              (US) East US 2
    South Central US          southcentralus       (US) South Central US
    ...
    ```

    Poznamenejte si hodnotu ve sloupci `Name` pro oblast, která je vám nejblíže. Oblasti najdete na mapě na stránce [Geografie Azure](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. Následujícím příkazem vytvořte skupinu prostředků s názvem `soil-moisture-sensor`. Názvy skupin prostředků musí být v rámci vašeho předplatného jedinečné.

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    Nahraďte `<location>` umístěním, které jste vybrali v předchozím kroku.

### Úkol – vytvoření služby IoT Hub

Nyní můžete ve své skupině prostředků vytvořit prostředek IoT Hub.

1. Prostředek IoT Hub vytvoříte následujícím příkazem:

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    Nahraďte `<hub_name>` názvem svého centra. Tento název musí být globálně jedinečný – nikdo jiný nesmí vytvořit IoT Hub se stejným názvem. Název se používá v adrese URL odkazující na centrum, proto musí být jedinečný. Použijte například název `soil-moisture-sensor-` a na konec přidejte jedinečný identifikátor, například několik náhodných slov nebo své jméno.

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

Služba IoT Hub se vytvoří. Dokončení může trvat přibližně minutu.

## Komunikace se službou IoT Hub

V předchozí lekci jste používali MQTT a posílali zprávy tam i zpět na různá témata, z nichž každé mělo jiný účel. Místo posílání zpráv přes různá témata nabízí IoT Hub několik definovaných způsobů, jak může zařízení komunikovat se službou Hub nebo jak může Hub komunikovat se zařízením.

> 💁 Tato komunikace mezi IoT Hubem a vaším zařízením může na pozadí využívat MQTT, HTTPS nebo AMQP.

* Ze zařízení do cloudu (D2C) zprávy – jde o zprávy odesílané ze zařízení do služby IoT Hub, například telemetrická data. Vaše aplikační kód je pak může ze služby IoT Hub číst.

    > 🎓 Na pozadí IoT Hub využívá službu Azure s názvem [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn). Zprávám odeslaným do služby Hub se často říká události, když píšete kód pro jejich čtení.

* Z cloudu do zařízení (C2D) zprávy – jde o zprávy odesílané z aplikačního kódu přes IoT Hub do zařízení IoT

* Požadavky na přímou metodu – jde o zprávy odesílané z aplikačního kódu přes IoT Hub do zařízení IoT se žádostí, aby zařízení něco provedlo, například ovládalo akční člen. Tyto zprávy vyžadují odpověď, aby váš aplikační kód mohl zjistit, zda byly úspěšně zpracovány.

* Dvojčata zařízení – jde o dokumenty JSON, které jsou synchronizovány mezi zařízením a službou IoT Hub. Slouží k ukládání nastavení nebo jiných vlastností, které zařízení buď nahlásilo, nebo které má služba IoT Hub na zařízení nastavit (označovaných jako požadované) službou IoT Hub.

IoT Hub může zprávy a požadavky na přímé metody uchovávat po konfigurovatelnou dobu (která je ve výchozím nastavení jeden den), takže pokud zařízení nebo aplikační kód ztratí připojení, po jeho obnovení může stále získat zprávy odeslané v době, kdy bylo offline. Dvojčata zařízení se ve službě IoT Hub uchovávají trvale, takže se zařízení může kdykoli znovu připojit a získat nejnovější dvojče zařízení.

✅ Zjistěte více: Přečtěte si o těchto typech zpráv v dokumentech [Pokyny ke komunikaci ze zařízení do cloudu](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn)a [Pokyny ke komunikaci z cloudu do zařízení](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) pro službu IoT Hub.

## Připojení zařízení ke službě IoT

Po vytvoření služby Hub se k ní může připojit vaše zařízení IoT. Ke službě se mohou připojovat pouze zaregistrovaná zařízení, takže nejprve musíte své zařízení zaregistrovat. Při registraci získáte připojovací řetězec, pomocí kterého se zařízení může připojit. Tento připojovací řetězec je specifický pro dané zařízení a obsahuje informace o službě IoT Hub, zařízení a tajný klíč, který tomuto zařízení umožní připojení.

> 🎓 Připojovací řetězec je obecné označení pro text obsahující údaje potřebné k připojení. Používá se při připojování ke službám IoT Hub, databázím a mnoha dalším službám. Obvykle obsahuje identifikátor služby, například adresu URL, a bezpečnostní informace, například tajný klíč. Tyto údaje se předávají sadám SDK, aby se mohly ke službě připojit.

> ⚠️ Připojovací řetězce uchovávejte v bezpečí! Zabezpečení se podrobněji probere v některé z příštích lekcí.

### Úkol – registrace zařízení IoT

Zařízení IoT lze zaregistrovat ve službě IoT Hub pomocí Azure CLI.

1. Zařízení zaregistrujete spuštěním následujícího příkazu:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    Nahraďte `<hub_name>` názvem, který jste použili pro svou službu IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor`.

1. Když se vaše zařízení IoT připojí ke službě IoT Hub pomocí sady SDK, musí použít připojovací řetězec obsahující adresu URL služby Hub a tajný klíč. Připojovací řetězec získáte spuštěním následujícího příkazu:

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Nahraďte `<hub_name>` názvem, který jste použili pro svou službu IoT Hub.

1. Uložte si připojovací řetězec zobrazený ve výstupu, protože ho budete později potřebovat.

### Úkol – připojení zařízení IoT ke cloudu

Připojte zařízení IoT ke cloudu podle příslušného návodu:

* [Arduino – Wio Terminal](wio-terminal-connect-hub.md)
* [Jednodeskový počítač – Raspberry Pi/Virtuální zařízení IoT](single-board-computer-connect-hub.md)

### Úkol – sledování událostí

Prozatím nebudete upravovat kód serveru. Místo toho můžete pomocí Azure CLI sledovat události ze svého zařízení IoT.

1. Zkontrolujte, že zařízení IoT běží a odesílá telemetrické hodnoty vlhkosti půdy

1. Zprávy odesílané do služby IoT Hub můžete sledovat spuštěním následujícího příkazu v příkazovém řádku nebo terminálu:

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    Nahraďte `<hub_name>` názvem, který jste použili pro svou službu IoT Hub.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 376}"
        }
    },
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    Obsah `payload` bude odpovídat zprávě odeslané vaším zařízením IoT.

    > At the time of writing, the `az iot` extension is not fully working on Apple Silicon. If you are using an Apple Silicon device, you will need to monitor the messages a different way, such as using the [Azure IoT Tools for Visual Studio Code](https://docs.microsoft.com/en-us/azure/iot-hub/iot-hub-vscode-iot-toolkit-cloud-device-messaging).

1. K těmto zprávám se automaticky připojuje řada vlastností, například časové razítko jejich odeslání. Tyto vlastnosti se nazývají *anotace*. Všechny anotace zprávy zobrazíte následujícím příkazem:

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    Nahraďte `<hub_name>` názvem, který jste použili pro svou službu IoT Hub.

    You will see messages appear in the console output as they are sent by your IoT device.

    ```output
    Starting event monitor, use ctrl-c to stop...
    {
        "event": {
            "origin": "soil-moisture-sensor",
            "module": "",
            "interface": "",
            "component": "",
            "properties": {},
            "annotations": {
                "iothub-connection-device-id": "soil-moisture-sensor",
                "iothub-connection-auth-method": "{\"scope\":\"device\",\"type\":\"sas\",\"issuer\":\"iothub\",\"acceptingIpFilterRule\":null}",
                "iothub-connection-auth-generation-id": "637553997165220462",
                "iothub-enqueuedtime": 1619976150288,
                "iothub-message-source": "Telemetry",
                "x-opt-sequence-number": 1379,
                "x-opt-offset": "550576",
                "x-opt-enqueued-time": 1619976150277
            },
            "payload": "{\"soil_moisture\": 381}"
        }
    }
    ```

    Časové údaje v anotacích jsou ve formátu [času UNIX](https://wikipedia.org/wiki/Unix_time), který udává počet sekund od půlnoci 1.<sup>ledna</sup> 1970.

    Exit the event monitor when you are done.

### Úkol – ovládání zařízení IoT

Pomocí Azure CLI můžete také volat přímé metody na svém zařízení IoT.

1. Následujícím příkazem z příkazového řádku nebo terminálu vyvolejte metodu `relay_on` na zařízení IoT:

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    Nahraďte `<hub_name>` názvem, který jste použili pro svou službu IoT Hub.

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. Zopakujte předchozí krok, ale nastavte `--method-name` na hodnotu `relay_off`. Uvidíte, jak se relé vypne, a odpovídající výstup ze zařízení IoT.

---

## 🚀 Výzva

Bezplatná úroveň služby IoT Hub umožňuje 8 000 zpráv denně. Kód, který jste napsali, odesílá telemetrické zprávy každých 10 sekund. Kolik zpráv za den představuje odeslání jedné zprávy každých 10 sekund?

Zamyslete se nad tím, jak často by se měla odesílat měření vlhkosti půdy. Jak můžete upravit svůj kód, abyste nepřekročili limity bezplatné úrovně a kontrolovali vlhkost tak často, jak je potřeba, ale ne příliš často? Co kdybyste chtěli přidat druhé zařízení?

## Kvíz po lekci

[Kvíz po lekci](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## Opakování a samostudium

Sady SDK pro IoT Hub jsou pro Arduino i Python open source. V repozitářích kódu na GitHubu najdete řadu ukázek, které předvádějí práci s různými funkcemi služby IoT Hub.

* Pokud používáte Wio Terminal, podívejte se na [ukázky pro Arduino na GitHubu](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* Pokud používáte Raspberry Pi nebo virtuální zařízení, podívejte se na [ukázky pro Python na GitHubu](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## Zadání

[Zjistěte více o cloudových službách](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->