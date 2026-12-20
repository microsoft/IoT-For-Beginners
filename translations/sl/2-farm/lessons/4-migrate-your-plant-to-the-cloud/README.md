# Preselite svojo rastlino v oblak

![Pregled lekcije v obliki skice zapiskov](../../../../../translated_images/sl/lesson-8.3f21f3c11159e6a0.webp)

> Skico zapiskov je pripravila [Nitya Narasimhan](https://github.com/nitya). Kliknite sliko za večjo različico.

Ta lekcija je bila izvedena v okviru serije [Projekt 2 – Digitalno kmetijstvo iz tečaja IoT za začetnike](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) pri [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![Povežite svojo napravo z oblakom prek storitve Azure IoT Hub](https://img.youtube.com/vi/bNxjopXkhvk/0.jpg)](https://youtu.be/bNxjopXkhvk)

## Kviz pred predavanjem

[Kviz pred predavanjem](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/15)

## Uvod

V prejšnji lekciji ste se naučili povezati svojo rastlino z posrednikom MQTT in upravljati rele s strežniško kodo, ki se je izvajala lokalno. To je osnova za vrsto avtomatiziranega sistema za zalivanje, povezanega z internetom, ki se uporablja tako za posamezne rastline doma kot tudi na komercialnih kmetijah.

Naprava IoT je za prikaz načel komunicirala z javnim posrednikom MQTT, vendar to ni najzanesljivejši ali najvarnejši način. V tej lekciji boste spoznali oblak in zmogljivosti za IoT, ki jih ponujajo javne storitve v oblaku. Naučili se boste tudi, kako svojo rastlino z javnega posrednika MQTT preseliti v eno od teh storitev v oblaku.

V tej lekciji bomo obravnavali:

* [Kaj je oblak?](#what-is-the-cloud)
* [Ustvarjanje naročnine na oblak](#create-a-cloud-subscription)
* [Storitve IoT v oblaku](#cloud-iot-services)
* [Ustvarjanje storitve IoT v oblaku](#create-an-iot-service-in-the-cloud)
* [Komunikacija s storitvijo IoT Hub](#communicate-with-iot-hub)
* [Povezovanje naprave s storitvijo IoT](#connect-your-device-to-the-iot-service)

## Kaj je oblak?

Pred pojavom oblaka je moralo podjetje, ki je želelo zaposlenim ponujati storitve, (kot so zbirke podatkov ali shramba datotek), ali javnosti, (kot so spletna mesta), zgraditi in upravljati podatkovni center. Ta je lahko obsegal sobo z nekaj računalniki ali pa stavbo z mnogimi računalniki. Podjetje je moralo upravljati vse, med drugim:

* Nakup računalnikov
* Vzdrževanje strojne opreme
* Napajanje in hlajenje
* Omrežje
* Varnost, vključno z varovanjem stavbe in programske opreme v računalnikih
* Nameščanje in posodabljanje programske opreme

To je lahko bilo zelo drago, zahtevalo širok nabor usposobljenih zaposlenih in se je po potrebi zelo počasi spreminjalo. Če bi na primer spletna trgovina morala načrtovati obdobje praznične nakupovalne mrzlice, bi morala več mesecev vnaprej načrtovati nakup dodatne strojne opreme, jo konfigurirati, namestiti in namestiti programsko opremo za izvajanje prodaje. Ko bi bilo praznično obdobje mimo in bi se prodaja znova zmanjšala, bi jim ostali računalniki, za katere so plačali, a bi do naslednje nakupovalne mrzlice mirovali.

✅ Ali menite, da bi to podjetjem omogočilo hitro ukrepanje? Če bi spletni trgovec z oblačili nenadoma postal priljubljen, ker bi znano osebnost opazili v njegovih oblačilih, ali bi lahko dovolj hitro povečal svojo računsko zmogljivost, da bi obvladal nenaden porast naročil?

### Računalnik nekoga drugega

Oblak v šali pogosto opisujejo kot »računalnik nekoga drugega«. Začetna zamisel je bila preprosta: namesto da bi računalnike kupovali, si jih izposodite od nekoga drugega. Nekdo drug, ponudnik računalništva v oblaku, bi upravljal ogromne podatkovne centre. Odgovoren bi bil za nakup in namestitev strojne opreme, upravljanje napajanja in hlajenja, omrežja, varnost stavb ter posodobitve strojne in programske opreme – za vse. Kot stranka bi si izposodili računalnike, ki jih potrebujete, ob povečanju povpraševanja bi jih najeli več, ob zmanjšanju povpraševanja pa bi zmanjšali njihovo število. Ti podatkovni centri v oblaku so razpršeni po vsem svetu.

![Microsoftov podatkovni center v oblaku](../../../../../translated_images/sl/azure-region-existing.73f704604f2aa6cb.webp)
![Načrtovana širitev Microsoftovega podatkovnega centra v oblaku](../../../../../translated_images/sl/azure-region-planned-expansion.a5074a1e8af74f15.webp)

Ti podatkovni centri lahko obsegajo več kvadratnih kilometrov. Zgornji sliki sta bili posneti pred nekaj leti v Microsoftovem podatkovnem centru v oblaku in prikazujeta njegovo začetno velikost ter načrtovano širitev. Območje, pripravljeno za širitev, obsega več kot 5 kvadratnih kilometrov.

> 💁 Ti podatkovni centri porabijo toliko električne energije, da imajo nekateri lastne elektrarne. Zaradi svoje velikosti in obsega naložb ponudnikov storitev v oblaku so običajno zelo prijazni do okolja. Učinkovitejši so od velikega števila manjših podatkovnih centrov, večinoma uporabljajo obnovljivo energijo, ponudniki storitev v oblaku pa si prizadevajo zmanjševati količino odpadkov in porabo vode ter ponovno pogozdovati območja, izkrčena za gradnjo podatkovnih centrov. Več o trajnostnih prizadevanjih enega od ponudnikov storitev v oblaku lahko preberete na strani [Azure o trajnosti](https://azure.microsoft.com/global-infrastructure/sustainability/?WT.mc_id=academic-17441-jabenn).

✅ Raziščite: Preberite več o večjih oblakih, kot sta [Microsoftov Azure](https://azure.microsoft.com/?WT.mc_id=academic-17441-jabenn) in [Googlov GCP](https://cloud.google.com). Koliko podatkovnih centrov imajo in kje po svetu se nahajajo?

Uporaba oblaka podjetjem omogoča znižanje stroškov in osredotočanje na tisto, kar znajo najbolje, medtem ko strokovno znanje o računalništvu v oblaku prepustijo ponudniku. Podjetjem ni več treba najemati ali kupovati prostorov za podatkovne centre, plačevati različnim ponudnikom za povezljivost in električno energijo ali zaposlovati strokovnjakov. Namesto tega lahko ponudniku storitev v oblaku plačujejo en sam mesečni račun, ki krije vse.

Ponudnik storitev v oblaku lahko nato izkoristi ekonomijo obsega za znižanje stroškov: računalnike kupuje na veliko po nižjih cenah, vlaga v orodja za zmanjšanje obsega vzdrževalnih del ter celo načrtuje in izdeluje lastno strojno opremo, da izboljša svojo ponudbo storitev v oblaku.

### Microsoft Azure

Azure je Microsoftov oblak za razvijalce in oblak, ki ga boste uporabljali pri teh lekcijah. Spodnji videoposnetek na kratko predstavi Azure:

[![Videoposnetek s pregledom storitve Azure](../../../../../translated_images/sl/what-is-azure-video-thumbnail.20174db09e03bbb8.webp)](https://www.microsoft.com/videoplayer/embed/RE4Ibng?WT.mc_id=academic-17441-jabenn)

## Ustvarjanje naročnine na oblak

Če želite uporabljati storitve v oblaku, se morate naročiti pri ponudniku storitev v oblaku. V tej lekciji se boste naročili na Microsoft Azure. Če že imate naročnino na Azure, lahko to opravilo preskočite. Podrobnosti o naročninah, opisane tukaj, so bile pravilne v času pisanja, vendar se lahko spremenijo.

> 💁 Če do teh lekcij dostopate prek svoje šole, imate morda že na voljo naročnino na Azure. Preverite pri učitelju.

Na voljo sta dve različni vrsti brezplačne naročnine na Azure:

* **Azure za študente** – Ta naročnina je namenjena študentom, starim 18 let ali več. Za prijavo ne potrebujete kreditne kartice, status študenta pa potrdite z e-poštnim naslovom svoje šole. Ob prijavi prejmete$100 USD za porabo v oblaku in dostop do brezplačnih storitev, vključno z brezplačno različico storitve IoT. Naročnina velja 12 mesecev, vsako leto, ko ostanete študent, pa jo lahko obnovite.

* **Brezplačna naročnina Azure** – Ta naročnina je namenjena vsem, ki niso študenti. Za prijavo na naročnino potrebujete kreditno kartico, vendar vam znesek ne bo zaračunan; kartica služi samo za preverjanje, da ste resnična oseba in ne robot. Prejmete $200 USD dobroimetja, ki ga lahko v prvih 30 dneh porabite za katero koli storitev, poleg tega pa so na voljo brezplačne ravni storitev Azure. Ko porabite dobroimetje, vam stroški ne bodo zaračunani, razen če preklopite na naročnino s sprotnim plačevanjem.

> 💁 Microsoft ponuja tudi naročnino Azure for Students Starter za študente, mlajše od 18 let, vendar ta v času pisanja ne podpira storitev IoT.

### Opravilo – prijava na brezplačno naročnino na oblak

Če ste študent, star 18 let ali več, se lahko prijavite na naročnino Azure for Students. Status boste morali potrditi z e-poštnim naslovom šole. To lahko storite na enega od dveh načinov:

* Prijavite se za paket GitHub Student Developer Pack na strani [education.github.com/pack](https://education.github.com/pack). Tako dobite dostop do številnih orodij in ponudb, vključno z GitHubom in Microsoft Azure. Ko se prijavite za paket za razvijalce, lahko aktivirate ponudbo Azure for Students.

* Prijavite se neposredno za račun Azure for Students na strani [azure.microsoft.com/free/students](https://azure.microsoft.com/free/students/?WT.mc_id=academic-17441-jabenn).

> ⚠️ Če vaš šolski e-poštni naslov ni prepoznan, ustvarite [zahtevek v tem repozitoriju](https://github.com/Microsoft/IoT-For-Beginners/issues) in preverili bomo, ali ga lahko dodamo na seznam dovoljenih naslovov za Azure for Students.

Če niste študent ali nimate veljavnega šolskega e-poštnega naslova, se lahko prijavite na brezplačno naročnino Azure.

* Prijavite se za brezplačno naročnino Azure na strani [azure.microsoft.com/free](https://azure.microsoft.com/free/?WT.mc_id=academic-17441-jabenn)

## Storitve IoT v oblaku

Javni testni posrednik MQTT, ki ste ga uporabljali, je odlično orodje za učenje, vendar ima za komercialno uporabo več pomanjkljivosti:

* Zanesljivost – gre za brezplačno storitev brez jamstev, ki jo lahko kadar koli izklopijo
* Varnost – storitev je javna, zato lahko vsakdo spremlja vaše telemetrične podatke ali pošilja ukaze za upravljanje strojne opreme
* Zmogljivost – zasnovana je le za nekaj testnih sporočil, zato ne bi zmogla obdelati velikega števila poslanih sporočil
* Pregled nad napravami – ni načina, da bi ugotovili, katere naprave so povezane

Storitve IoT v oblaku odpravljajo te težave. Vzdržujejo jih veliki ponudniki storitev v oblaku, ki veliko vlagajo v zanesljivost in so pripravljeni hitro odpraviti morebitne težave. Varnost je vgrajena, da hekerjem preprečuje branje vaših podatkov ali pošiljanje nepooblaščenih ukazov. Storitve so tudi zelo zmogljive, saj lahko vsak dan obdelajo več milijonov sporočil, z izkoriščanjem oblaka pa po potrebi prilagajajo zmogljivost.

> 💁 Za te prednosti sicer plačujete mesečno naročnino, vendar večina ponudnikov storitev v oblaku ponuja brezplačno različico svoje storitve IoT z omejenim številom sporočil na dan ali omejenim številom povezanih naprav. Ta brezplačna različica običajno povsem zadošča, da se razvijalec seznani s storitvijo. V tej lekciji boste uporabljali brezplačno različico.

Naprave IoT se s storitvijo v oblaku povežejo bodisi s kompletom za razvoj programske opreme za naprave (knjižnico, ki vsebuje kodo za uporabo funkcij storitve), bodisi neposredno prek komunikacijskega protokola, kot sta MQTT ali HTTP. Komplet za razvoj programske opreme za naprave je običajno najpreprostejša možnost, saj vse uredi namesto vas, na primer določi teme za objavljanje ali naročanje in poskrbi za varnost.

![Naprave se s storitvijo povezujejo prek kompleta za razvoj programske opreme za naprave. Tudi strežniška koda se s storitvijo povezuje prek kompleta za razvoj programske opreme](../../../../../translated_images/sl/iot-service-connectivity.7e873847921a5d6f.webp)

Naprava nato prek te storitve komunicira z drugimi deli vaše aplikacije – podobno kot ste prek MQTT pošiljali telemetrične podatke in prejemali ukaze. Običajno se za to uporablja komplet za razvoj programske opreme storitve ali podobna knjižnica. Sporočila z vaše naprave prispejo do storitve, kjer jih lahko preberejo drugi deli aplikacije; sporočila pa je mogoče poslati tudi nazaj v napravo.

![Naprave brez veljavnega skrivnega ključa se ne morejo povezati s storitvijo IoT](../../../../../translated_images/sl/iot-service-allowed-denied-connection.818b0063ac213fb8.webp)

Te storitve zagotavljajo varnost tako, da poznajo vse naprave, ki se lahko povežejo in pošiljajo podatke. Naprave so lahko vnaprej registrirane v storitvi, lahko pa dobijo skrivne ključe ali potrdila, s katerimi se ob prvi povezavi registrirajo same. Neznane naprave se ne morejo povezati; če to poskusijo, storitev zavrne povezavo in prezre sporočila, ki jih pošljejo.

✅ Raziščite: Kaj je slabost odprte storitve IoT, s katero se lahko poveže katera koli naprava ali koda? Ali lahko najdete konkretne primere hekerjev, ki so to izkoristili?

Z drugimi komponentami vaše aplikacije se lahko povežete s storitvijo IoT, pridobite informacije o vseh povezanih ali registriranih napravah ter z njimi komunicirate neposredno, množično ali posamično.

> 💁 Storitve IoT ponujajo tudi dodatne zmogljivosti, ponudniki storitev v oblaku pa dodatne storitve in aplikacije, ki jih je mogoče povezati s storitvijo. Če želite na primer shraniti vsa telemetrična sporočila, ki jih pošljejo vse naprave, je običajno dovolj nekaj klikov v konfiguracijskem orodju ponudnika storitev v oblaku, da storitev povežete z zbirko podatkov in vanjo pretakate podatke.

## Ustvarjanje storitve IoT v oblaku

Zdaj, ko imate naročnino na Azure, se lahko prijavite na storitev IoT. Microsoftova storitev IoT se imenuje Azure IoT Hub.

![Logotip storitve Azure IoT Hub](../../../../../translated_images/sl/azure-iot-hub-logo.28a19de76d0a1932.webp)

Spodnji videoposnetek na kratko predstavi Azure IoT Hub:

[![Videoposnetek s pregledom storitve Azure IoT Hub](https://img.youtube.com/vi/smuZaZZXKsU/0.jpg)](https://www.youtube.com/watch?v=smuZaZZXKsU)

> 🎥 Kliknite zgornjo sliko za ogled videoposnetka

✅ Vzemite si trenutek za raziskovanje in preberite pregled storitve IoT Hub v [dokumentaciji za Microsoft IoT Hub](https://docs.microsoft.com/azure/iot-hub/about-iot-hub?WT.mc_id=academic-17441-jabenn).

Storitve Azure v oblaku lahko konfigurirate prek spletnega portala ali vmesnika ukazne vrstice (CLI). Pri tem opravilu boste uporabili CLI.

### Opravilo – namestitev Azure CLI

Če želite uporabljati Azure CLI, ga morate najprej namestiti v računalnik PC ali Mac.

1. Upoštevajte navodila v [dokumentaciji za Azure CLI](https://docs.microsoft.com/cli/azure/install-azure-cli?WT.mc_id=academic-17441-jabenn) za namestitev CLI.

1. Azure CLI podpira številne razširitve, ki dodajajo možnosti za upravljanje številnih storitev Azure. Namestite razširitev IoT tako, da v ukazni vrstici ali terminalu zaženete naslednji ukaz:

    ```sh
    az extension add --name azure-iot
    ```

1. V ukazni vrstici ali terminalu zaženite naslednji ukaz, da se prek Azure CLI prijavite v svojo naročnino Azure.

    ```sh
    az login
    ```

    A web page will be launched in your default browser. Log in using the account you used to sign up for your Azure subscription. Once you are logged in, you can close the browser tab.

1. Če imate več naročnin Azure, na primer naročnino, ki vam jo je zagotovila šola, in svojo naročnino Azure for Students, morate izbrati tisto, ki jo želite uporabiti. Zaženite naslednji ukaz, da prikažete vse naročnine, do katerih imate dostop:

    ```sh
    az account list --output table
    ```

    V izpisu boste videli ime vsake naročnine in njen `SubscriptionId`.

    ```output
    ➜  ~ az account list --output table
    Name                    CloudName    SubscriptionId                        State    IsDefault
    ----------------------  -----------  ------------------------------------  -------  -----------
    School-subscription     AzureCloud   cb30cde9-814a-42f0-a111-754cb788e4e1  Enabled  True
    Azure for Students      AzureCloud   fa51c31b-162c-4599-add6-781def2e1fbf  Enabled  False
    ```

    Če želite izbrati naročnino, ki jo želite uporabiti, zaženite naslednji ukaz:

    ```sh
    az account set --subscription <SubscriptionId>
    ```

    Zamenjajte `<SubscriptionId>` z ID-jem naročnine, ki jo želite uporabiti. Ko zaženete ta ukaz, znova zaženite ukaz za prikaz svojih računov. Videli boste, da je stolpec `IsDefault` označen kot `True` za naročnino, ki ste jo pravkar nastavili.

### Naloga – ustvarite skupino virov

Storitve Azure, kot so primerki storitve IoT Hub, navidezni računalniki, zbirke podatkov ali storitve umetne inteligence, imenujemo **viri**. Vsak vir mora biti del **skupine virov**, ki je logično združenje enega ali več virov.

> 💁 S skupinami virov lahko hkrati upravljate več storitev. Ko na primer končate vse lekcije v tem projektu, lahko izbrišete skupino virov, s čimer bodo samodejno izbrisani tudi vsi viri v njej.

1. Po svetu je več podatkovnih središč Azure, razdeljenih na regije. Ko ustvarite vir ali skupino virov Azure, morate določiti, kje naj bo ustvarjena. Zaženite naslednji ukaz, da prikažete seznam lokacij:

    ```sh
    az account list-locations --output table
    ```

    Prikazal se bo seznam lokacij. Seznam bo dolg.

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

    Zabeležite si vrednost iz stolpca `Name` regije, ki vam je najbližja. Regije si lahko ogledate na zemljevidu na strani [Geografska območja Azure](https://azure.microsoft.com/global-infrastructure/geographies/?WT.mc_id=academic-17441-jabenn).

1. Zaženite naslednji ukaz, da ustvarite skupino virov z imenom `soil-moisture-sensor`. Imena skupin virov morajo biti v vaši naročnini enolična.

    ```sh
    az group create --name soil-moisture-sensor \
                    --location <location>
    ```

    Zamenjajte `<location>` z lokacijo, ki ste jo izbrali v prejšnjem koraku.

### Naloga – ustvarite IoT Hub

Zdaj lahko v svoji skupini virov ustvarite vir IoT Hub.

1. Zaženite naslednji ukaz, da ustvarite vir IoT Hub:

    ```sh
    az iot hub create --resource-group soil-moisture-sensor \
                      --sku F1 \
                      --partition-count 2 \
                      --name <hub_name>
    ```

    Zamenjajte `<hub_name>` z imenom za svoj IoT Hub. To ime mora biti globalno enolično – noben drug IoT Hub, ki ga je ustvaril kdorkoli, ne sme imeti enakega imena. Ime se uporablja v URL-ju, ki kaže na IoT Hub, zato mora biti enolično. Uporabite na primer nekaj takega kot `soil-moisture-sensor-` in na konec dodajte enolični identifikator, na primer nekaj naključnih besed ali svoje ime.

    The `--sku F1` option tells it to use a free tier. The free tier supports 8,000 messages a day along with most of the features of the full-price tiers.

    > 🎓 Different pricing levels of Azure services are referred to as tiers. Each tier has a different cost and provides different features or data volumes.

    > 💁 If you want to learn more about pricing, you can check out the [Azure IoT Hub pricing guide](https://azure.microsoft.com/pricing/details/iot-hub/?WT.mc_id=academic-17441-jabenn).

    The `--partition-count 2` option defines how many streams of data the IoT Hub supports, more partitions reduce data blocking when multiple things read and write from the IoT Hub. Partitions are outside the scope of these lessons, but this value needs to be set to create a free tier IoT Hub.

    > 💁 You can only have one free tier IoT Hub per subscription.

IoT Hub bo ustvarjen. To lahko traja približno minuto.

## Komuniciranje s storitvijo IoT Hub

V prejšnji lekciji ste uporabili MQTT in si izmenjevali sporočila na različnih temah, pri čemer so imele različne teme različne namene. Namesto pošiljanja sporočil po različnih temah ima IoT Hub več določenih načinov, kako lahko naprava komunicira s središčem Hub oziroma kako lahko središče Hub komunicira z napravo.

> 💁 V ozadju lahko ta komunikacija med IoT Hub in vašo napravo uporablja MQTT, HTTPS ali AMQP.

* Od naprave do oblaka (D2C) sporočila – to so sporočila, poslana iz naprave v IoT Hub, na primer telemetrija. Vaša aplikacijska koda jih lahko nato prebere iz IoT Hub.

    > 🎓 V ozadju IoT Hub uporablja storitev Azure, imenovano [Event Hubs](https://docs.microsoft.com/azure/event-hubs/?WT.mc_id=academic-17441-jabenn). Ko napišete kodo za branje sporočil, poslanih v središče Hub, jih pogosto imenujemo dogodki.

* Iz oblaka v napravo (C2D) sporočila – to so sporočila, poslana iz aplikacijske kode prek IoT Hub v napravo IoT

* Zahteve za neposredno metodo – to so sporočila, poslana iz aplikacijske kode prek IoT Hub v napravo IoT z zahtevo, naj naprava nekaj naredi, na primer upravlja aktuator. Ta sporočila zahtevajo odgovor, da lahko aplikacijska koda ugotovi, ali je bila zahteva uspešno obdelana.

* Dvojčki naprav – to so dokumenti JSON, ki se sinhronizirajo med napravo in IoT Hub ter se uporabljajo za shranjevanje nastavitev ali drugih lastnosti, ki jih sporoči naprava ali jih je treba nastaviti v napravi (imenovane zaželene) v IoT Hub.

IoT Hub lahko sporočila in zahteve za neposredne metode hrani nastavljivo dolgo (privzeto en dan), zato lahko naprava ali aplikacijska koda, ki izgubi povezavo, po ponovni vzpostavitvi povezave še vedno pridobi sporočila, poslana med njeno nedosegljivostjo. Dvojčki naprav so v IoT Hub shranjeni trajno, zato se lahko naprava kadar koli znova poveže in pridobi najnovejši dvojček naprave.

✅ Raziščite: Več o teh vrstah sporočil preberite v dokumentih [navodilih za komunikacijo od naprave do oblaka](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-d2c-guidance?WT.mc_id=academic-17441-jabenn)in [navodilih za komunikacijo iz oblaka v napravo](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-c2d-guidance?WT.mc_id=academic-17441-jabenn) za IoT Hub.

## Povežite napravo s storitvijo IoT

Ko je središče Hub ustvarjeno, se lahko vaša naprava IoT poveže z njim. S storitvijo se lahko povežejo samo registrirane naprave, zato morate napravo najprej registrirati. Ob registraciji lahko pridobite povezovalni niz, ki ga naprava uporabi za povezavo. Ta povezovalni niz je specifičen za napravo in vsebuje podatke o IoT Hub, napravi ter skrivni ključ, ki tej napravi omogoča povezavo.

> 🎓 Povezovalni niz je splošen izraz za besedilo, ki vsebuje podrobnosti o povezavi. Uporablja se pri povezovanju s storitvami IoT Hub, zbirkami podatkov in številnimi drugimi storitvami. Običajno vsebuje identifikator storitve, na primer URL, in varnostne podatke, kot je skrivni ključ. Ti podatki se posredujejo kompletom SDK za povezavo s storitvijo.

> ⚠️ Povezovalne nize hranite na varnem! Varnost bo podrobneje obravnavana v eni od prihodnjih lekcij.

### Naloga – registrirajte napravo IoT

Napravo IoT lahko registrirate v storitvi IoT Hub z Azure CLI.

1. Zaženite naslednji ukaz, da registrirate napravo:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor \
                                      --hub-name <hub_name>
    ```

    Zamenjajte `<hub_name>` z imenom, ki ste ga uporabili za svoj IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor`.

1. Ko se naprava IoT poveže z IoT Hub s kompletom SDK, mora uporabiti povezovalni niz, ki vsebuje URL središča Hub in skrivni ključ. Zaženite naslednji ukaz, da pridobite povezovalni niz:

    ```sh
    az iot hub device-identity connection-string show --device-id soil-moisture-sensor \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    Zamenjajte `<hub_name>` z imenom, ki ste ga uporabili za svoj IoT Hub.

1. Shranite povezovalni niz, prikazan v izpisu, saj ga boste potrebovali pozneje.

### Naloga – povežite napravo IoT z oblakom

Upoštevajte ustrezna navodila za povezavo naprave IoT z oblakom:

* [Arduino – Wio Terminal](wio-terminal-connect-hub.md)
* [Enoploščni računalnik – Raspberry Pi/Navidezna naprava IoT](single-board-computer-connect-hub.md)

### Naloga – spremljajte dogodke

Za zdaj ne boste posodabljali kode strežnika. Namesto tega lahko z Azure CLI spremljate dogodke iz naprave IoT.

1. Prepričajte se, da naprava IoT deluje in pošilja vrednosti telemetrije vlažnosti tal

1. V ukazni poziv ali terminal zaženite naslednji ukaz, da spremljate sporočila, poslana v IoT Hub:

    ```sh
    az iot hub monitor-events --hub-name <hub_name>
    ```

    Zamenjajte `<hub_name>` z imenom, ki ste ga uporabili za svoj IoT Hub.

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

    Vsebina možnosti `payload` se bo ujemala s sporočilom, ki ga je poslala vaša naprava IoT.

    > At the time of writing, the `az iot` extension is not fully working on Apple Silicon. If you are using an Apple Silicon device, you will need to monitor the messages a different way, such as using the [Azure IoT Tools for Visual Studio Code](https://docs.microsoft.com/en-us/azure/iot-hub/iot-hub-vscode-iot-toolkit-cloud-device-messaging).

1. Tem sporočilom se samodejno doda več lastnosti, na primer časovni žig pošiljanja. Te lastnosti imenujemo *opombe*. Za prikaz vseh opomb sporočila zaženite naslednji ukaz:

    ```sh
    az iot hub monitor-events --properties anno --hub-name <hub_name>
    ```

    Zamenjajte `<hub_name>` z imenom, ki ste ga uporabili za svoj IoT Hub.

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

    Časovne vrednosti v opombah so zapisane kot [čas Unix](https://wikipedia.org/wiki/Unix_time), ki predstavlja število sekund od polnoči<sup>1.</sup> januarja 1970.

    Exit the event monitor when you are done.

### Naloga – upravljajte napravo IoT

Z Azure CLI lahko pokličete tudi neposredne metode v napravi IoT.

1. V ukazni poziv ali terminal zaženite naslednji ukaz, da pokličete metodo `relay_on` v napravi IoT:

    ```sh
    az iot hub invoke-device-method --device-id soil-moisture-sensor \
                                    --method-name relay_on \
                                    --method-payload '{}' \
                                    --hub-name <hub_name>
    ```

    Zamenjajte `<hub_name>` z imenom, ki ste ga uporabili za svoj IoT Hub.

    This sends a direct method request for the method specified by `method-name`. Direct methods can take a payload containing data for the method, and this can be specified in the `method-payload` parameter as JSON.

    You will see the relay turn on, and the corresponding output from your IoT device:

    ```output
    Direct method received -  relay_on
    ```

1. Ponovite prejšnji korak, vendar nastavite možnost `--method-name` na `relay_off`. Videli boste, da se rele izklopi, in ustrezen izpis iz naprave IoT.

---

## 🚀 Izziv

Brezplačna raven storitve IoT Hub omogoča 8.000 sporočil na dan. Koda, ki ste jo napisali, pošilja telemetrijska sporočila vsakih 10 sekund. Koliko sporočil na dan je to, če pošljete eno sporočilo vsakih 10 sekund?

Premislite, kako pogosto je treba pošiljati meritve vlažnosti tal. Kako lahko spremenite svojo kodo, da ostanete znotraj brezplačne ravni in merite tako pogosto, kot je potrebno, vendar ne prepogosto? Kaj pa, če bi želeli dodati drugo napravo?

## Preizkus po predavanju

[Preizkus po predavanju](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/16)

## Pregled in samostojno učenje

Komplet SDK za IoT Hub je odprtokoden za Arduino in Python. V repozitorijih kode na GitHubu je več primerov, ki prikazujejo, kako uporabljati različne funkcije IoT Hub.

* Če uporabljate Wio Terminal, si oglejte [primere za Arduino na GitHubu](https://github.com/Azure/azure-iot-pal-arduino/tree/master/pal/samples)
* Če uporabljate Raspberry Pi ali navidezno napravo, si oglejte [primere za Python na GitHubu](https://github.com/Azure/azure-iot-sdk-python/tree/master/azure-iot-hub/samples)

## Naloga

[Spoznajte storitve v oblaku](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->