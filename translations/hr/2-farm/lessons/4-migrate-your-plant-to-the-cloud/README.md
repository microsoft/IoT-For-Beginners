# Migrirajte svoju biljku u oblak

![Pregled ove lekcije u obliku ilustrirane bilješke](../../../../../translated_images/hr/lesson-8.3f21f3c11159e6a0.webp)

> Ilustracija: [Nitya Narasimhan](https://github.com/nitya). Kliknite sliku za veću verziju.

Ova se lekcija održava u sklopu serije [IoT za početnike, projekt 2 – digitalna poljoprivreda](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) u organizaciji [Microsoft Reactora](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Povežite svoj uređaj s oblakom putem Azure IoT Huba](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## Kviz prije predavanja

[Kviz prije predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## Uvod

U prethodnoj ste lekciji naučili kako povezati svoju biljku s MQTT posrednikom i upravljati relejem pomoću poslužiteljskog koda koji se izvodi lokalno. To čini jezgru vrste automatiziranog sustava za zalijevanje povezanog s internetom koji se upotrebljava za sve, od pojedinačnih biljaka kod kuće do komercijalnih farmi.

IoT uređaj komunicirao je s javnim MQTT posrednikom kako bi se prikazala načela rada, no to nije najpouzdaniji ni najsigurniji način. U ovoj ćete lekciji učiti o oblaku i IoT mogućnostima koje pružaju javne usluge u oblaku. Naučit ćete i kako svoju biljku migrirati s javnog MQTT posrednika na jednu od tih usluga u oblaku.

U ovoj ćemo lekciji obraditi:

* [Što je oblak?](#what-is-the-cloud)
* [Izrada pretplate na oblak](#create-a-cloud-subscription)
* [IoT usluge u oblaku](#cloud-iot-services)
* [Izrada IoT usluge u oblaku](#create-an-iot-service-in-the-cloud)
* [Komunikacija s IoT Hubom](#communicate-with-iot-hub)
* [Povezivanje uređaja s IoT uslugom](#connect-your-device-to-the-iot-service)

## Što je oblak?

Prije pojave oblaka, tvrtka koja je željela pružati usluge svojim zaposlenicima (kao što su baze podataka ili pohrana datoteka), ili javnosti (kao što su web-mjesta), izgradila bi podatkovni centar i upravljala njime. To je mogla biti prostorija s nekoliko računala ili zgrada s mnogo računala. Tvrtka bi upravljala svime, uključujući:

* Kupnju računala
* Održavanje hardvera
* Napajanje i hlađenje
* Umrežavanje
* Sigurnost, uključujući osiguravanje zgrade i softvera na računalima
* Instalaciju i ažuriranje softvera

To je moglo biti vrlo skupo, zahtijevati širok raspon kvalificiranih zaposlenika i otežavati brze promjene po potrebi. Primjerice, ako je internetska trgovina trebala planirati užurbano blagdansko razdoblje, morala bi mjesecima unaprijed planirati kupnju dodatnog hardvera, njegovu konfiguraciju i instalaciju te instalaciju softvera za obradu prodaje. Kad bi blagdansko razdoblje završilo i prodaja ponovno pala, ostala bi joj plaćena računala koja bi mirovala sve do sljedeće užurbane sezone.

✅ Mislite li da bi to tvrtkama omogućilo brzo djelovanje? Kad bi internetska trgovina odjećom iznenada postala popularna zato što je neka slavna osoba viđena u njezinoj odjeći, bi li mogla dovoljno brzo povećati svoju računalnu snagu da obradi iznenadan porast narudžbi?

### Računalo nekog drugog

Oblak se često u šali naziva „računalom nekog drugog”. Početna je zamisao bila jednostavna – umjesto kupnje računala, unajmite računalo nekog drugog. Netko drugi, odnosno pružatelj usluga računalstva u oblaku, upravljao bi golemim podatkovnim centrima. Bio bi odgovoran za kupnju i instalaciju hardvera, upravljanje napajanjem i hlađenjem, umrežavanje, sigurnost zgrade te ažuriranje hardvera i softvera – za sve. Kao korisnik unajmljivali biste računala koja su vam potrebna, povećavali njihov broj kad bi potražnja porasla, a smanjivali ga kad bi potražnja pala. Ti se podatkovni centri u oblaku nalaze diljem svijeta.

![Microsoftov podatkovni centar u oblaku](../../../../../translated_images/hr/azure-region-existing.73f704604f2aa6cb.webp)
![Planirano proširenje Microsoftova podatkovnog centra u oblaku](../../../../../translated_images/hr/azure-region-planned-expansion.a5074a1e8af74f15.webp)

Ti podatkovni centri mogu se prostirati na nekoliko četvornih kilometara. Gornje su slike snimljene prije nekoliko godina u Microsoftovu podatkovnom centru u oblaku i prikazuju početnu veličinu te planirano proširenje. Površina očišćena za proširenje veća je od 5 četvornih kilometara.

> 💁 Ovi podatkovni centri zahtijevaju toliko energije da neki imaju vlastite elektrane. Zbog njihove veličine i razine ulaganja pružatelja usluga u oblaku obično su vrlo prihvatljivi za okoliš. Učinkovitiji su od velikog broja malih podatkovnih centara, većinom se napajaju obnovljivom energijom, a pružatelji usluga u oblaku marljivo rade na smanjenju otpada i potrošnje vode te ponovnoj sadnji šuma kako bi nadoknadili one koje su iskrčili radi izgradnje podatkovnih centara. Više o tome kako jedan pružatelj usluga u oblaku radi na održivosti možete pročitati na [Azureovoj stranici o održivosti](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ Istražite: pročitajte o glavnim uslugama u oblaku kao što su [Azure tvrtke Microsoft](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) ili [GCP tvrtke Google](https://cloud.google.com). Koliko podatkovnih centara imaju i gdje se nalaze u svijetu?

Upotreba oblaka smanjuje troškove tvrtkama i omogućuje im da se usredotoče na ono u čemu su najbolje, dok stručnost u računalstvu u oblaku prepuštaju pružatelju usluga. Tvrtke više ne moraju unajmljivati ni kupovati prostor u podatkovnim centrima, plaćati povezivost i napajanje različitim pružateljima usluga ni zapošljavati stručnjake. Umjesto toga, mogu plaćati jedan mjesečni račun pružatelju usluga u oblaku koji će se pobrinuti za sve.

Pružatelj usluga u oblaku zatim može iskoristiti ekonomiju razmjera za smanjenje troškova: kupovati računala u velikim količinama po nižim cijenama, ulagati u alate koji smanjuju opseg posla oko održavanja, pa čak i osmišljavati i izrađivati vlastiti hardver kako bi poboljšao svoju ponudu usluga u oblaku.

### Microsoft Azure

Azure je Microsoftov oblak za razvojne inženjere i oblak koji ćete koristiti u ovim lekcijama. Videozapis u nastavku donosi kratak pregled Azurea:

[![Videozapis s pregledom Azurea](../../../../../translated_images/hr/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## Izrada pretplate na oblak

Da biste se koristili uslugama u oblaku, morat ćete se prijaviti za pretplatu kod pružatelja usluga u oblaku. Za ovu ćete se lekciju prijaviti za pretplatu na Microsoft Azure. Ako već imate pretplatu na Azure, ovaj zadatak možete preskočiti. Ovdje opisani podaci o pretplati točni su u vrijeme pisanja, no mogu se promijeniti.

> 💁 Ako ovim lekcijama pristupate preko svoje škole, možda već imate dostupnu pretplatu na Azure. Provjerite s nastavnikom.

Možete se prijaviti za dvije različite vrste besplatne pretplate na Azure:

* **Azure for Students** – Ova je pretplata namijenjena studentima starijima od 18 godina. Za prijavu vam nije potrebna kreditna kartica, a studentski status potvrđujete adresom e-pošte svoje škole. Prijavom dobivate 100 USD za trošenje na resurse u oblaku,$kao i besplatne usluge, uključujući besplatnu verziju IoT usluge. Pretplata traje 12 mjeseci i možete je obnavljati svake godine dok ste student.

* **Besplatna pretplata na Azure** – Ova je pretplata namijenjena svima koji nisu studenti. Za prijavu na pretplatu trebat će vam kreditna kartica, no neće vam se ništa naplatiti; kartica služi samo za potvrdu da ste stvarna osoba, a ne bot. Dobivate 200 USD $kredita koji možete potrošiti na bilo koju uslugu tijekom prvih 30 dana, kao i pristup besplatnim razinama Azureovih usluga. Nakon što potrošite kredit, kartica vam neće biti terećena osim ako ne prijeđete na pretplatu s plaćanjem prema potrošnji.

> 💁 Microsoft nudi i pretplatu Azure for Students Starter za studente mlađe od 18 godina, no u vrijeme pisanja ne podržava IoT usluge.

### Zadatak – prijavite se za besplatnu pretplatu na oblak

Ako ste student stariji od 18 godina, možete se prijaviti za pretplatu Azure for Students. Morat ćete potvrditi svoj status adresom e-pošte škole. To možete učiniti na jedan od dva načina:

* Prijavite se za GitHubov studentski razvojni paket na [education.github.com/pack](https://education.github.com/pack). Tako ćete dobiti pristup nizu alata i ponuda, uključujući GitHub i Microsoft Azure. Nakon prijave za razvojni paket možete aktivirati ponudu Azure for Students.

* Prijavite se izravno za račun Azure for Students na [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ Ako vaša školska adresa e-pošte nije prepoznata, otvorite [zahtjev u ovom repozitoriju](https://github.com/Microsoft/IoT-For-Beginners/issues) pa ćemo vidjeti može li se dodati na popis dopuštenih za Azure for Students.

Ako niste student ili nemate valjanu školsku adresu e-pošte, možete se prijaviti za besplatnu pretplatu na Azure.

* Prijavite se za besplatnu pretplatu na Azure na [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## IoT usluge u oblaku

Javni MQTT posrednik za testiranje koji ste koristili izvrstan je alat za učenje, no ima nekoliko nedostataka za komercijalnu upotrebu:

* Pouzdanost – riječ je o besplatnoj usluzi bez ikakvih jamstava koja se može isključiti u bilo kojem trenutku
* Sigurnost – usluga je javna pa svatko može slušati vaše telemetrijske podatke ili slati naredbe za upravljanje vašim hardverom
* Performanse – osmišljena je za samo nekoliko testnih poruka pa ne bi mogla podnijeti velik broj poslanih poruka
* Otkrivanje – ne postoji način da saznate koji su uređaji povezani

IoT usluge u oblaku rješavaju te probleme. Održavaju ih veliki pružatelji usluga u oblaku koji mnogo ulažu u pouzdanost i spremni su otkloniti sve probleme koji bi se mogli pojaviti. Sigurnost im je ugrađena kako bi spriječila hakere da čitaju vaše podatke ili šalju zlonamjerne naredbe. Uz to nude visoke performanse i mogu obraditi mnogo milijuna poruka dnevno, koristeći oblak za prilagodbu opsega prema potrebi.

> 💁 Iako te prednosti plaćate mjesečnom naknadom, većina pružatelja usluga u oblaku nudi besplatnu verziju svoje IoT usluge s ograničenim brojem poruka dnevno ili uređaja koji se mogu povezati. Ta je besplatna verzija obično više nego dovoljna da razvojni inženjer upozna uslugu. U ovoj ćete lekciji koristiti besplatnu verziju.

IoT uređaji povezuju se s uslugom u oblaku pomoću SDK-a za uređaje (biblioteke koja sadrži kod za rad sa značajkama usluge), ili izravno putem komunikacijskog protokola kao što su MQTT ili HTTP. SDK za uređaje obično je najjednostavniji način jer se brine za sve, primjerice za određivanje tema za objavljivanje ili pretplatu te za način obrade sigurnosti.

![Uređaji se povezuju s uslugom pomoću SDK-a za uređaje. Poslužiteljski kod također se povezuje s uslugom putem SDK-a](../../../../../translated_images/hr/iot-service-connectivity.7e873847921a5d6f.webp)

Vaš uređaj zatim putem te usluge komunicira s drugim dijelovima vaše aplikacije – slično kao kad ste putem MQTT-a slali telemetrijske podatke i primali naredbe. To se obično radi pomoću SDK-a za uslugu ili slične biblioteke. Poruke s vašeg uređaja stižu u uslugu, gdje ih drugi dijelovi aplikacije mogu pročitati, a zatim se poruke mogu poslati natrag na vaš uređaj.

![Uređaji bez valjanog tajnog ključa ne mogu se povezati s IoT uslugom](../../../../../translated_images/hr/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

Te usluge provode sigurnosne mjere tako što poznaju sve uređaje koji se mogu povezati i slati podatke. Uređaji se mogu unaprijed registrirati u uslugu, a mogu im se dodijeliti i tajni ključevi ili certifikati kojima se registriraju pri prvom povezivanju. Nepoznati uređaji ne mogu se povezati; ako pokušaju, usluga odbija vezu i zanemaruje poruke koje šalju.

✅ Istražite: koji je nedostatak otvorene IoT usluge na koju se može povezati bilo koji uređaj ili kod? Možete li pronaći konkretne primjere hakera koji su to iskoristili?

Drugi dijelovi vaše aplikacije mogu se povezati s IoT uslugom i saznati koji su uređaji povezani ili registrirani te komunicirati s njima izravno, skupno ili pojedinačno.

> 💁 IoT usluge pružaju i dodatne mogućnosti, a pružatelji usluga u oblaku nude i dodatne usluge i aplikacije koje se mogu povezati s tom uslugom. Primjerice, ako želite pohraniti sve telemetrijske poruke koje šalju svi uređaji u bazu podataka, obično je potrebno samo nekoliko klikova u alatu za konfiguraciju pružatelja usluga u oblaku da biste uslugu povezali s bazom podataka i usmjerili podatke u nju.

## Izrada IoT usluge u oblaku

Sada kada imate pretplatu na Azure, možete se prijaviti za IoT uslugu. Microsoftova IoT usluga zove se Azure IoT Hub.

![Logotip Azure IoT Huba](../../../../../translated_images/hr/azure-iot-hub-logo.28a19de76d0a1932.webp)

Videozapis u nastavku donosi kratak pregled Azure IoT Huba:

[![Videozapis s pregledom Azure IoT Huba](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 Kliknite gornju sliku da biste pogledali videozapis

✅ Odvojite trenutak za istraživanje i pročitajte pregled IoT Huba u [dokumentaciji za Microsoft IoT Hub](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

Usluge u oblaku dostupne na Azureu možete konfigurirati putem web-portala ili sučelja naredbenog retka (CLI). Za ovaj ćete zadatak koristiti CLI.

### Zadatak – instalacija Azure CLI-ja

Da biste koristili Azure CLI, najprije ga morate instalirati na svoje računalo ili Mac.

1. Slijedite upute u [dokumentaciji za Azure CLI](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) da biste instalirali CLI.

1. Azure CLI podržava niz proširenja koja dodaju mogućnosti za upravljanje širokim rasponom Azureovih usluga. Instalirajte proširenje za IoT tako da u naredbeni redak ili terminal upišete sljedeću naredbu:

    ```sh
    az extension add --name azure-iot
    ```

1. U naredbeni redak ili terminal upišite sljedeću naredbu da biste se putem Azure CLI-ja prijavili na svoju pretplatu na Azure.

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. Ako imate više pretplata za Azure, primjerice onu koju vam je omogućila škola i vlastitu pretplatu Azure for Students, morat ćete odabrati onu koju želite koristiti. Pokrenite sljedeću naredbu da biste prikazali sve pretplate kojima imate pristup:

    ```sh
    az account list --output table
    ```

    U izlazu ćete vidjeti naziv svake pretplate i njezin `SubscriptionId`.

    ```output
    ➜  ~ az account list --output table
    Name                    CloudName    SubscriptionId                        State    IsDefault
    ----------------------  -----------  ------------------------------------  -------  -----------
    School-subscription     AzureCloud   cb30cde9-814a-42f0-a111-754cb788e4e1  Enabled  True
    Azure for Students      AzureCloud   fa51c31b-162c-4599-add6-781def2e1fbf  Enabled  False
    ```

    Da biste odabrali pretplatu koju želite koristiti, upotrijebite sljedeću naredbu:

    ```sh
    az account set --subscription <SubscriptionId>
    ```

    Zamijenite `<SubscriptionId>` ID-jem pretplate koju želite koristiti. Nakon pokretanja ove naredbe ponovno pokrenite naredbu za prikaz svojih računa. Vidjet ćete da će stupac `IsDefault` biti označen kao `True` za upravo odabranu pretplatu.

### Zadatak – stvaranje grupe resursa

Azureove usluge, kao što su instance servisa IoT Hub, virtualni strojevi, baze podataka ili usluge umjetne inteligencije, nazivaju se **resursima**. Svaki resurs mora se nalaziti unutar **grupe resursa**, logičkog grupiranja jednog ili više resursa.

> 💁 Grupe resursa omogućuju vam upravljanje većim brojem usluga odjednom. Primjerice, nakon što dovršite sve lekcije u ovom projektu, možete izbrisati grupu resursa, čime će se automatski izbrisati svi resursi u njoj.

1. Diljem svijeta nalazi se više Azureovih podatkovnih centara, podijeljenih na regije. Prilikom stvaranja Azureova resursa ili grupe resursa morate odrediti gdje želite da se stvori. Pokrenite sljedeću naredbu da biste dobili popis lokacija:

    ```sh
    az account list-locations --output table
    ```

    Prikazat će vam se popis lokacija. Taj će popis biti dugačak.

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

    Zabilježite vrijednost iz stupca `Name` za regiju koja vam je najbliža. Regije možete pronaći na karti na stranici [Azureove zemljopisne regije](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. Pokrenite sljedeću naredbu da biste stvorili grupu resursa pod nazivom `soil-moisture-sensor`. Nazivi grupa resursa moraju biti jedinstveni unutar vaše pretplate.

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    Zamijenite `<location>` lokacijom koju ste odabrali u prethodnom koraku.

### Zadatak – stvaranje servisa IoT Hub

Sada možete stvoriti resurs servisa IoT Hub u svojoj grupi resursa.

1. Upotrijebite sljedeću naredbu da biste stvorili resurs servisa IoT Hub:

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    Zamijenite `<hub_name>` nazivom za svoj servis Hub. Taj naziv mora biti jedinstven na globalnoj razini, odnosno nijedan drugi servis IoT Hub koji je stvorila bilo koja osoba ne smije imati isti naziv. Taj se naziv upotrebljava u URL-u koji upućuje na servis Hub, pa mora biti jedinstven. Upotrijebite nešto poput `soil-moisture-sensor-` i na kraj dodajte jedinstveni identifikator, primjerice nasumične riječi ili svoje ime.

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

Stvorit će se servis IoT Hub. Dovršetak može potrajati otprilike minutu.

## Komunikacija sa servisom IoT Hub

U prethodnoj ste lekciji upotrebljavali MQTT i slali poruke naprijed-natrag na različitim temama, pri čemu su različite teme imale različite namjene. Umjesto slanja poruka na različitim temama, servis IoT Hub ima nekoliko unaprijed definiranih načina komunikacije uređaja sa servisom Hub ili servisa Hub s uređajem.

> 💁 Ispod haube se za komunikaciju između servisa IoT Hub i vašeg uređaja mogu upotrebljavati MQTT, HTTPS ili AMQP.

* Od uređaja prema oblaku (D2C) poruke – to su poruke koje se šalju s uređaja servisu IoT Hub, primjerice telemetrijski podaci. Vaš ih aplikacijski kod zatim može čitati iz servisa IoT Hub.

    > 🎓 Ispod haube servis IoT Hub upotrebljava Azureovu uslugu koja se zove [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn). Kada pišete kod za čitanje poruka poslanih servisu Hub, one se često nazivaju događajima.

* Od oblaka prema uređaju (C2D) poruke – to su poruke koje aplikacijski kod šalje uređaju IoT putem servisa IoT Hub

* Zahtjevi za izravne metode – to su poruke koje aplikacijski kod šalje uređaju IoT putem servisa IoT Hub kako bi zatražio da uređaj nešto učini, primjerice upravlja aktuatorom. Za te su poruke potrebni odgovori kako bi vaš aplikacijski kod mogao utvrditi jesu li uspješno obrađene.

* Blizanci uređaja – to su JSON dokumenti koji se sinkroniziraju između uređaja i servisa IoT Hub, a služe za pohranu postavki ili drugih svojstava koja uređaj prijavljuje ili koja treba postaviti na uređaju (poznatih kao željenih) u servisu IoT Hub.

IoT Hub može pohranjivati poruke i zahtjeve za izravne metode tijekom podesivog razdoblja (koje prema zadanim postavkama iznosi jedan dan), pa ako uređaj ili aplikacijski kod izgubi vezu, nakon ponovnog povezivanja i dalje može dohvatiti poruke poslane dok nije bio povezan. Blizanci uređaja trajno se pohranjuju u servisu IoT Hub, pa se uređaj u bilo kojem trenutku može ponovno povezati i dohvatiti najnoviji blizanac uređaja.

✅ Istražite: Više o ovim vrstama poruka pročitajte u vodičima [Komunikacija od uređaja prema oblaku](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn)i [Komunikacija od oblaka prema uređaju](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) u dokumentaciji za IoT Hub.

## Povezivanje uređaja s uslugom IoT

Nakon stvaranja servisa Hub vaš se IoT uređaj može povezati s njim. S uslugom se mogu povezati samo registrirani uređaji, stoga ćete najprije morati registrirati svoj uređaj. Registracijom ćete dobiti niz za povezivanje koji uređaj može upotrijebiti za povezivanje. Taj je niz specifičan za uređaj i sadrži informacije o servisu IoT Hub, uređaju i tajni ključ koji omogućuje povezivanje tog uređaja.

> 🎓 Niz za povezivanje opći je naziv za tekst koji sadrži pojedinosti o povezivanju. Takvi se nizovi upotrebljavaju pri povezivanju sa servisima IoT Hub, bazama podataka i mnogim drugim uslugama. Obično se sastoje od identifikatora usluge, primjerice URL-a, i sigurnosnih podataka, kao što je tajni ključ. Prosljeđuju se SDK-ovima za povezivanje s uslugom.

> ⚠️ Nizove za povezivanje treba čuvati na sigurnom! O sigurnosti će se detaljnije govoriti u budućoj lekciji.

### Zadatak – registracija IoT uređaja

IoT uređaj možete registrirati u servisu IoT Hub pomoću Azure CLI-ja.

1. Pokrenite sljedeću naredbu da biste registrirali uređaj:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    Zamijenite `<hub_name>` nazivom koji ste upotrijebili za svoj servis IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor`.

1. Kada se vaš IoT uređaj povezuje sa servisom IoT Hub pomoću SDK-a, mora upotrijebiti niz za povezivanje koji sadrži URL servisa Hub i tajni ključ. Pokrenite sljedeću naredbu da biste dohvatili niz za povezivanje:

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Zamijenite `<hub_name>` nazivom koji ste upotrijebili za svoj servis IoT Hub.

1. Pohranite niz za povezivanje prikazan u izlazu jer će vam poslije trebati.

### Zadatak – povezivanje IoT uređaja s oblakom

Slijedite odgovarajući vodič za povezivanje IoT uređaja s oblakom:

* [Arduino – Wio Terminal](wio-terminal-connect-hub.md)
* [Jednoplčano računalo – Raspberry Pi/Virtualni IoT uređaj](single-board-computer-connect-hub.md)

### Zadatak – praćenje događaja

Za sada nećete ažurirati kod poslužitelja. Umjesto toga, pomoću Azure CLI-ja možete pratiti događaje s IoT uređaja.

1. Provjerite je li vaš IoT uređaj pokrenut i šalje li telemetrijske vrijednosti vlažnosti tla

1. Pokrenite sljedeću naredbu u naredbenom retku ili terminalu da biste pratili poruke poslane vašem servisu IoT Hub:

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    Zamijenite `<hub_name>` nazivom koji ste upotrijebili za svoj servis IoT Hub.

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

    Sadržaj stavke `payload` odgovarat će poruci koju je poslao vaš IoT uređaj.

    > At the time of writing, the `az iot` extension is not fully working on Apple Silicon. If you are using an Apple Silicon device, you will need to monitor the messages a different way, such as using the [Azure IoT Tools for Visual Studio Code](https://docs.microsoft.com/en-us/azure/iot-hub/iot-hub-vscode-iot-toolkit-cloud-device-messaging).

1. Tim se porukama automatski pridružuje više svojstava, primjerice vremenska oznaka slanja. Ona se nazivaju *anotacijama*. Da biste vidjeli sve anotacije poruke, upotrijebite sljedeću naredbu:

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    Zamijenite `<hub_name>` nazivom koji ste upotrijebili za svoj servis IoT Hub.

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

    Vrijednosti vremena u anotacijama izražene su u [vremenu UNIX](https://wikipedia.org/wiki/Unix_time), koje predstavlja broj sekundi od ponoći 1.<sup>siječnja</sup> 1970.

    Exit the event monitor when you are done.

### Zadatak – upravljanje IoT uređajem

Azure CLI možete upotrijebiti i za pozivanje izravnih metoda na IoT uređaju.

1. Pokrenite sljedeću naredbu u naredbenom retku ili terminalu da biste pozvali metodu `relay_on` na IoT uređaju:

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    Zamijenite `<hub_name>` nazivom koji ste upotrijebili za svoj servis IoT Hub.

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. Ponovite prethodni korak, ali postavite vrijednost `--method-name` na `relay_off`. Vidjet ćete kako se relej isključuje te odgovarajući izlaz s IoT uređaja.

---

## 🚀 Izazov

Besplatna razina servisa IoT Hub omogućuje 8 000 poruka dnevno. Kod koji ste napisali šalje telemetrijske poruke svakih 10 sekundi. Koliko poruka dnevno predstavlja slanje jedne poruke svakih 10 sekundi?

Razmislite o tome koliko često treba slati mjerenja vlažnosti tla. Kako možete promijeniti kod tako da ostanete unutar besplatne razine i provjeravate onoliko često koliko je potrebno, ali ne prečesto? Što ako želite dodati drugi uređaj?

## Kviz nakon predavanja

[Kviz nakon predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## Ponavljanje i samostalno učenje

SDK za IoT Hub otvorenog je koda za Arduino i Python. U repozitorijima koda na GitHubu nalazi se više primjera koji prikazuju rad s različitim značajkama servisa IoT Hub.

* Ako upotrebljavate Wio Terminal, pogledajte [primjere za Arduino na GitHubu](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* Ako upotrebljavate Raspberry Pi ili virtualni uređaj, pogledajte [primjere za Python na GitHubu](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## Zadatak

[Saznajte više o uslugama u oblaku](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->