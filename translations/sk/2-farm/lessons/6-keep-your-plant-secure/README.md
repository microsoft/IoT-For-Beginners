# Zabezpečte svoju rastlinu

![Prehľad tejto lekcie vo forme sketchnotu](../../../../../translated_images/sk/lesson-10.829c86b80b9403bb.webp)

> Sketchnot vytvorila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázok zobrazíte jeho väčšiu verziu.

## Kvíz pred lekciou

[Kvíz pred lekciou](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/19)

## Úvod

V posledných lekciách ste vytvorili zariadenie IoT na monitorovanie pôdy a pripojili ho ku cloudu. Čo ak sa však hackerom pracujúcim pre konkurenčného farmára podarí prevziať kontrolu nad vašimi zariadeniami IoT? Čo ak odošlú vysoké hodnoty vlhkosti pôdy, aby sa vaše rastliny nikdy nezavlažovali, alebo zapnú zavlažovací systém a nechajú ho bežať neustále, čím rastliny utopia a spôsobia vám nemalé náklady za vodu?

V tejto lekcii sa dozviete, ako zabezpečiť zariadenia IoT. Keďže ide o poslednú lekciu tohto projektu, naučíte sa tiež, ako odstrániť cloudové zdroje a znížiť prípadné náklady.

V tejto lekcii sa budeme venovať týmto témam:

* [Prečo je potrebné zabezpečiť zariadenia IoT?](#why-do-you-need-to-secure-iot-devices)
* [Kryptografia](#cryptography)
* [Zabezpečenie zariadení IoT](#secure-your-iot-devices)
* [Vygenerovanie a použitie certifikátu X.509](#generate-and-use-an-x.509-certificates)

> 🗑 Toto je posledná lekcia tohto projektu, preto po jej dokončení a vypracovaní zadania nezabudnite odstrániť svoje cloudové služby. Na vypracovanie zadania budete tieto služby potrebovať, preto ho najskôr dokončite.
>
> V prípade potreby si pozrite [príručku na vyčistenie projektu](../../../clean-up.md) s pokynmi, ako to urobiť.

## Prečo je potrebné zabezpečiť zariadenia IoT?

Zabezpečenie IoT zahŕňa zaistenie toho, aby sa ku cloudovej službe IoT mohli pripojiť a odosielať jej telemetrické údaje iba očakávané zariadenia a aby príkazy zariadeniam mohla odosielať iba vaša cloudová služba. Údaje IoT môžu byť aj osobné vrátane zdravotných či intímnych údajov, preto musí celá vaša aplikácia zohľadňovať bezpečnosť, aby nedošlo k úniku týchto údajov.

Ak vaša aplikácia IoT nie je zabezpečená, hrozí niekoľko rizík:

* Falošné zariadenie môže odosielať nesprávne údaje, čo spôsobí, že aplikácia zareaguje nesprávne. Môže napríklad neustále odosielať vysoké hodnoty vlhkosti pôdy, takže sa zavlažovací systém nikdy nezapne a rastliny zahynú pre nedostatok vody
* Neoprávnení používatelia môžu čítať údaje zo zariadení IoT vrátane osobných alebo kriticky dôležitých firemných údajov
* Hackeri môžu odosielať príkazy na ovládanie zariadenia spôsobom, ktorý by mohol poškodiť zariadenie alebo pripojený hardvér
* Po pripojení k zariadeniu IoT môžu hackeri toto pripojenie využiť na prístup k ďalším sieťam a súkromným systémom
* Zlomyseľní používatelia môžu získať prístup k osobným údajom a použiť ich na vydieranie

Ide o skutočné situácie, ku ktorým dochádza neustále. Niekoľko príkladov sme uviedli v predchádzajúcich lekciách, tu sú ďalšie:

* V roku 2018 hackeri využili otvorený prístupový bod Wi-Fi na termostate akvária a získali prístup do siete kasína, aby ukradli údaje. [The Hacker News – Kasíno napadnuté cez teplomer akvária pripojený k internetu](https://thehackernews.com/2018/04/iot-hacking-thermometer.html)
* V roku 2016 spustil botnet Mirai útok typu odmietnutie služby na poskytovateľa internetových služieb Dyn, čím vyradil veľkú časť internetu. Tento botnet používal malvér na pripájanie sa k zariadeniam IoT, ako sú digitálne videorekordéry a kamery, ktoré používali predvolené používateľské mená a heslá, a následne z nich spustil útok. [The Guardian – Útok DDoS, ktorý narušil fungovanie internetu, bol podľa odborníkov najväčším svojho druhu v histórii](https://www.theguardian.com/technology/2016/oct/26/ddos-attack-dyn-mirai-botnet)
* Spoločnosť Spiral Toys mala databázu používateľov svojich pripojených hračiek CloudPets verejne dostupnú cez internet. [Troy Hunt – Údaje z pripojených plyšových medvedíkov CloudPets unikli a útočníci za ne žiadali výkupné, pričom odhalili hlasové správy detí](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/).
* Strava označovala bežcov, okolo ktorých ste prebehli, a zobrazovala ich trasy, takže neznámi ľudia mohli v podstate zistiť, kde bývate. [Kim Komndo – Fitness aplikácia môže doviesť neznámeho človeka až k vám domov — zmeňte toto nastavenie](https://www.komando.com/security-privacy/strava-fitness-app-privacy/755349/).

✅ Preskúmajte túto tému: Vyhľadajte ďalšie príklady hackerských útokov na IoT a únikov údajov z IoT, najmä v prípade osobných predmetov, ako sú zubné kefky alebo váhy pripojené k internetu. Zamyslite sa nad tým, aký dosah môžu mať tieto útoky na obete alebo zákazníkov.

> 💁 Bezpečnosť je rozsiahla téma a táto lekcia sa dotkne iba niektorých základov pripájania zariadenia ku cloudu. Nebudeme sa venovať ďalším témam, ako je sledovanie zmien údajov počas prenosu, priame napádanie zariadení ani zmeny konfigurácie zariadení. Hackovanie IoT predstavuje takú hrozbu, že boli vyvinuté nástroje, ako je [Azure Defender for IoT](https://azure.microsoft.com/services/azure-defender-for-iot/?WT.mc_id=academic-17441-jabenn) Tieto nástroje sú podobné antivírusovým a bezpečnostným nástrojom, ktoré môžete mať v počítači, ale sú určené pre malé zariadenia IoT s nízkou spotrebou energie.

## Kryptografia

Keď sa zariadenie pripája k službe IoT, používa ID, ktorým sa identifikuje. Problémom je, že toto ID možno skopírovať – hacker môže nastaviť škodlivé zariadenie, ktoré používa rovnaké ID ako skutočné zariadenie, ale odosiela falošné údaje.

![Platné aj škodlivé zariadenia môžu na odosielanie telemetrie používať rovnaké ID](../../../../../translated_images/sk/iot-device-and-hacked-device-connecting.e0671675df74d6d9.webp)

Riešením je previesť odosielané údaje do zakódovanej podoby pomocou nejakej hodnoty, ktorú pozná iba zariadenie a cloud. Tento proces sa nazýva *šifrovanie*, a hodnota použitá na zašifrovanie údajov sa nazýva *šifrovací kľúč*.

![Ak sa používa šifrovanie, prijímajú sa iba zašifrované správy a ostatné sa odmietnu](../../../../../translated_images/sk/iot-device-and-hacked-device-connecting-encryption.5941aff601fc978f.webp)

Cloudová služba potom môže previesť údaje späť do čitateľnej podoby pomocou procesu nazývaného *dešifrovanie*, pomocou toho istého šifrovacieho kľúča alebo *dešifrovacieho kľúča*. Ak správu nemožno pomocou kľúča dešifrovať, zariadenie bolo napadnuté a správa sa odmietne.

Postup používaný na šifrovanie a dešifrovanie sa nazýva *kryptografia*.

### Raná kryptografia

Najstaršie druhy kryptografie boli substitučné šifry, ktoré sa používajú už 3 500 rokov. Pri substitučných šifrách sa jedno písmeno nahrádza iným. Napríklad [Caesarova šifra](https://wikipedia.org/wiki/Caesar_cipher) spočíva v posunutí abecedy o stanovený počet miest; iba odosielateľ zašifrovanej správy a jej zamýšľaný príjemca vedia, o koľko písmen ju treba posunúť.

Šifra [Vigenèrova šifra](https://wikipedia.org/wiki/Vigenère_cipher) zašla ešte ďalej a na šifrovanie textu používala slová, takže každé písmeno pôvodného textu sa posunulo o iný počet miest, namiesto toho, aby sa vždy posúvalo o rovnaký počet písmen.

Kryptografia sa používala na rôzne účely, napríklad na ochranu receptu na hrnčiarsku glazúru v starovekej Mezopotámii, na písanie tajných milostných odkazov v Indii alebo na utajovanie staroegyptských magických zaklínadiel.

### Moderná kryptografia

Moderná kryptografia je oveľa pokročilejšia, a preto sa prelomiť ťažšie než skoršie metódy. Na šifrovanie údajov využíva zložitú matematiku a taký veľký počet možných kľúčov, že útoky hrubou silou nie sú uskutočniteľné.

Kryptografia sa používa mnohými rôznymi spôsobmi na zabezpečenie komunikácie. Ak čítate túto stránku na GitHube, možno ste si všimli, že adresa webovej stránky sa začína na *HTTPS*, čo znamená, že komunikácia medzi vaším prehliadačom a webovými servermi GitHubu je šifrovaná. Ak by niekto dokázal čítať internetovú komunikáciu medzi vaším prehliadačom a GitHubom, údaje by nevedel prečítať, pretože sú šifrované. Počítač môže dokonca zašifrovať všetky údaje na pevnom disku, takže ak vám ho niekto ukradne, bez vášho hesla si ich nebude môcť prečítať.

> 🎓 HTTPS je skratka pre HyperText Transfer Protocol **Secure**

Žiaľ, nie všetko je zabezpečené. Niektoré zariadenia nemajú žiadne zabezpečenie, iné používajú ľahko prelomiteľné kľúče a niekedy dokonca všetky zariadenia rovnakého typu používajú ten istý kľúč. Objavili sa prípady veľmi osobných zariadení IoT, ktoré mali všetky rovnaké heslo na pripojenie cez Wi-Fi alebo Bluetooth. Ak sa dokážete pripojiť k vlastnému zariadeniu, môžete sa pripojiť aj k zariadeniu niekoho iného. Po pripojení by ste mohli získať prístup k veľmi súkromným údajom alebo ovládať jeho zariadenie.

> 💁 Napriek zložitosti modernej kryptografie a tvrdeniam, že prelomenie šifrovania môže trvať miliardy rokov, rozvoj kvantových počítačov priniesol možnosť prelomiť všetky známe šifry vo veľmi krátkom čase!

### Symetrické a asymetrické kľúče

Existujú dva typy šifrovania – symetrické a asymetrické.

**Symetrické** šifrovanie používa na zašifrovanie aj dešifrovanie údajov ten istý kľúč. Odosielateľ aj príjemca musia poznať rovnaký kľúč. Ide o najmenej bezpečný typ, pretože kľúč treba nejako zdieľať. Aby odosielateľ mohol poslať príjemcovi zašifrovanú správu, možno mu bude musieť najprv poslať kľúč.

![Pri šifrovaní symetrickým kľúčom sa na zašifrovanie aj dešifrovanie správy používa ten istý kľúč](../../../../../translated_images/sk/send-message-symmetric-key.a2e8ad0d495896ff.webp)

Ak sa kľúč počas prenosu ukradne alebo sa niekto nabúra do zariadenia odosielateľa či príjemcu a kľúč nájde, šifrovanie možno prelomiť.

![Šifrovanie symetrickým kľúčom je bezpečné iba vtedy, ak sa hacker nedostane ku kľúču – inak môže správu zachytiť a dešifrovať](../../../../../translated_images/sk/send-message-symmetric-key-hacker.e7cb53db1707adfb.webp)

**Asymetrické** šifrovanie používa dva kľúče – šifrovací a dešifrovací, ktoré sa označujú ako verejný/a súkromný pár kľúčov. Verejný kľúč sa používa na zašifrovanie správy, ale nemožno ho použiť na jej dešifrovanie. Súkromný kľúč sa používa na dešifrovanie správy, ale nemožno ho použiť na jej zašifrovanie.

![Pri asymetrickom šifrovaní sa na zašifrovanie a dešifrovanie používajú rôzne kľúče. Šifrovací kľúč sa odošle všetkým odosielateľom správ, aby správu pred odoslaním príjemcovi, ktorý vlastní príslušné kľúče, mohli zašifrovať](../../../../../translated_images/sk/send-message-asymmetric.7abe327c62615b8c.webp)

Príjemca zdieľa svoj verejný kľúč a odosielateľ ho použije na zašifrovanie správy. Po odoslaní správy ju príjemca dešifruje svojím súkromným kľúčom. Asymetrické šifrovanie je bezpečnejšie, pretože príjemca si súkromný kľúč ponecháva v tajnosti a nikdy ho nezdieľa. Verejný kľúč môže mať ktokoľvek, pretože sa dá použiť iba na šifrovanie správ.

Symetrické šifrovanie je rýchlejšie než asymetrické, zatiaľ čo asymetrické je bezpečnejšie. Niektoré systémy používajú oba typy – asymetrickým šifrovaním zašifrujú a zdieľajú symetrický kľúč a potom symetrickým kľúčom šifrujú všetky údaje. Vďaka tomu je zdieľanie symetrického kľúča medzi odosielateľom a príjemcom bezpečnejšie a šifrovanie aj dešifrovanie údajov rýchlejšie.

## Zabezpečenie zariadení IoT

Zariadenia IoT možno zabezpečiť symetrickým alebo asymetrickým šifrovaním. Symetrické šifrovanie je jednoduchšie, ale menej bezpečné.

### Symetrické kľúče

Pri nastavovaní zariadenia IoT na komunikáciu so službou IoT Hub ste použili pripájací reťazec. Príklad pripájacieho reťazca:

```output
HostName=soil-moisture-sensor.azure-devices.net;DeviceId=soil-moisture-sensor;SharedAccessKey=Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=
```

Tento pripájací reťazec sa skladá z troch častí oddelených bodkočiarkami. Každá časť obsahuje kľúč a hodnotu:

| Kľúč | Hodnota | Popis |
| --- | ----- | ----------- |
| HostName | `soil-moisture-sensor.azure-devices.net` | Adresa URL služby IoT Hub |
| DeviceId | `soil-moisture-sensor` | Jedinečné ID zariadenia |
| SharedAccessKey | `Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=` | Symetrický kľúč, ktorý pozná zariadenie aj služba IoT Hub |

Posledná časť tohto pripájacieho reťazca, `SharedAccessKey`, je symetrický kľúč, ktorý poznajú zariadenie aj služba IoT Hub. Tento kľúč sa nikdy neposiela zo zariadenia do cloudu ani z cloudu do zariadenia. Namiesto toho sa používa na šifrovanie odosielaných alebo prijímaných údajov.

✅ Vyskúšajte si to. Čo si myslíte, že sa stane, ak pri pripájaní zariadenia IoT zmeníte časť `SharedAccessKey` pripájacieho reťazca? Vyskúšajte to.

Pri prvom pokuse o pripojenie zariadenie odošle zdieľaný prístupový podpis (SAS) token, ktorý pozostáva z adresy URL služby IoT Hub, časovej značky označujúcej, kedy platnosť prístupového podpisu vyprší (zvyčajne jeden deň od aktuálneho času)a podpisu. Tento podpis pozostáva z adresy URL a času vypršania platnosti zašifrovaných zdieľaným prístupovým kľúčom z pripájacieho reťazca.

Služba IoT Hub dešifruje tento podpis pomocou zdieľaného prístupového kľúča. Ak sa dešifrovaná hodnota zhoduje s adresou URL a časom vypršania platnosti, zariadenie sa môže pripojiť. Služba tiež overí, že aktuálny čas ešte neprekročil čas vypršania platnosti, aby zabránila škodlivému zariadeniu zachytiť token SAS skutočného zariadenia a použiť ho.

Ide o elegantný spôsob, ako overiť, že odosielateľ je správne zariadenie. Ak sa odošlú známe údaje v dešifrovanej aj zašifrovanej podobe, server môže zariadenie overiť tak, že skontroluje, či sa výsledok dešifrovania zašifrovaných údajov zhoduje s odoslanou dešifrovanou verziou. Ak sa zhodujú, odosielateľ aj príjemca majú rovnaký symetrický šifrovací kľúč.

> 💁 Vzhľadom na čas vypršania platnosti musí vaše zariadenie IoT poznať presný čas, ktorý sa zvyčajne získava zo servera [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) . Ak čas nie je presný, pripojenie zlyhá.

Po pripojení sa všetky údaje odoslané zo zariadenia do služby IoT Hub alebo zo služby IoT Hub do zariadenia zašifrujú zdieľaným prístupovým kľúčom.

✅ Čo si myslíte, že sa stane, ak bude rovnaký pripájací reťazec zdieľať viacero zariadení?

> 💁 Ukladanie tohto kľúča v kóde je zlou bezpečnostnou praxou. Ak sa hacker dostane k vášmu zdrojovému kódu, môže získať aj váš kľúč. Pri vydávaní kódu je to tiež zložitejšie, pretože by ste museli pre každé zariadenie znova skompilovať kód s aktualizovaným kľúčom. Lepšie je načítať tento kľúč z hardvérového bezpečnostného modulu – čipu v zariadení IoT, ktorý uchováva zašifrované hodnoty, ktoré môže čítať váš kód.
>
> Pri učení sa o IoT je často jednoduchšie vložiť kľúč do kódu, ako ste to urobili v predchádzajúcej lekcii, ale musíte zabezpečiť, aby sa tento kľúč nedostal do verejného systému správy zdrojového kódu.

Zariadenia majú 2 kľúče a 2 zodpovedajúce pripájacie reťazce. Vďaka tomu môžete kľúče striedať – teda prejsť z jedného kľúča na druhý, ak dôjde ku kompromitácii prvého, a prvý kľúč znova vygenerovať.

### Certifikáty X.509

Keď používate asymetrické šifrovanie s verejným/a súkromným párom kľúčov, musíte svoj verejný kľúč poskytnúť každému, kto vám chce poslať údaje. Problém je v tom, ako si môže príjemca vášho kľúča overiť, že ide skutočne o váš verejný kľúč, a nie o kľúč niekoho iného, kto sa za vás vydáva? Namiesto poskytnutia samotného kľúča môžete poskytnúť svoj verejný kľúč v certifikáte, ktorý overila dôveryhodná tretia strana. Takýto certifikát sa nazýva certifikát X.509.

Certifikáty X.509 sú digitálne dokumenty, ktoré obsahujú časť verejného kľúča z páru verejného/a súkromného kľúča. Zvyčajne ich vydáva jedna z viacerých dôveryhodných organizácií nazývaných [certifikačné autority](https://wikipedia.org/wiki/Certificate_authority) (CA), ktoré ich digitálne podpisujú, aby potvrdili, že kľúč je platný a patrí vám. Certifikátu dôverujete a veríte, že verejný kľúč patrí tomu, komu podľa certifikátu patrí, pretože dôverujete certifikačnej autorite – podobne ako dôverujete pasu alebo vodičskému preukazu, pretože dôverujete krajine, ktorá ho vydala. Certifikáty sú spoplatnené, preto si na účely testovania môžete certifikát aj sami podpísať, teda si ho vytvoriť a podpísať.

> 💁 Na produkčné vydanie nikdy nepoužívajte certifikát podpísaný vlastným podpisom.

Tieto certifikáty obsahujú viacero polí vrátane informácie o tom, komu patrí verejný kľúč, údajov o certifikačnej autorite, ktorá ho vydala, doby jeho platnosti a samotného verejného kľúča. Pred použitím certifikátu sa odporúča overiť ho kontrolou, či ho podpísala pôvodná certifikačná autorita.

✅ Úplný zoznam polí v certifikáte nájdete v návode [Microsoft Understanding X.509 Public Key Certificates](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-certificates?WT.mc_id=academic-17441-jabenn#certificate-fields)

Pri používaní certifikátov X.509 majú odosielateľ aj príjemca vlastné verejné a súkromné kľúče a obaja majú aj certifikáty X.509 obsahujúce verejný kľúč. Certifikáty X.509 si potom nejakým spôsobom vymenia, na šifrovanie odosielaných údajov používajú verejné kľúče druhej strany a na dešifrovanie prijatých údajov vlastný súkromný kľúč.

![Namiesto zdieľania verejného kľúča môžete zdieľať certifikát. Používateľ certifikátu si môže overiť, že pochádza od vás, a to overením u certifikačnej autority, ktorá ho podpísala.](../../../../../translated_images/sk/send-message-certificate.9cc576ac1e46b76e.webp)

Veľkou výhodou certifikátov X.509 je, že ich možno zdieľať medzi zariadeniami. Môžete vytvoriť jeden certifikát, nahrať ho do IoT Hubu a používať ho pre všetky svoje zariadenia. Každé zariadenie potom potrebuje poznať iba súkromný kľúč na dešifrovanie správ, ktoré prijíma z IoT Hubu.

Certifikát, ktorý vaše zariadenie používa na šifrovanie správ odosielaných do IoT Hubu, vydáva spoločnosť Microsoft. Ide o ten istý certifikát, ktorý používajú mnohé služby Azure a ktorý je niekedy súčasťou súprav SDK.

> 💁 Nezabudnite, že verejný kľúč je jednoducho verejný. Verejný kľúč Azure možno použiť iba na šifrovanie údajov odosielaných do Azure, nie na ich dešifrovanie, takže ho možno zdieľať všade vrátane zdrojového kódu. Nájdete ho napríklad v zdrojovom kóde [Azure IoT C SDK](https://github.com/Azure/azure-iot-sdk-c/blob/master/certs/certs.c).

✅ V súvislosti s certifikátmi X.509 sa používa veľa odborných výrazov. Definície niektorých pojmov, s ktorými sa môžete stretnúť, nájdete v [Laickom sprievodcovi odbornými výrazmi týkajúcimi sa certifikátov X.509](https://techcommunity.microsoft.com/t5/internet-of-things/the-layman-s-guide-to-x-509-certificate-jargon/ba-p/2203540?WT.mc_id=academic-17441-jabenn)

## Vygenerovanie a používanie certifikátu X.509

Postup generovania certifikátu X.509:

1. Vytvorte pár verejného/a súkromného kľúča. Jeden z najpoužívanejších algoritmov na generovanie páru verejného/a súkromného kľúča sa nazýva [Rivest–Shamir–Adleman](https://wikipedia.org/wiki/RSA_(cryptosystem))(RSA).

1. Odošlite verejný kľúč so súvisiacimi údajmi na podpis, ktorý vykoná certifikačná autorita, alebo ho podpíšte sami.

Azure CLI obsahuje príkazy na vytvorenie novej identity zariadenia v IoT Hub a automatické vygenerovanie páru verejného/a súkromného kľúča a vytvorenie certifikátu podpísaného vlastným podpisom.

> 💁 Ak si chcete pozrieť podrobný postup namiesto použitia Azure CLI, nájdete ho v návode [Používanie OpenSSL na vytváranie certifikátov podpísaných vlastným podpisom v dokumentácii Microsoft IoT Hub](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-self-sign?WT.mc_id=academic-17441-jabenn)

### Úloha – vytvorenie identity zariadenia pomocou certifikátu X.509

1. Spustením nasledujúceho príkazu zaregistrujete novú identitu zariadenia a automaticky vygenerujete kľúče a certifikáty:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor-x509 \
                                      --am x509_thumbprint \
                                      --output-dir . \
                                      --hub-name <hub_name>
    ```

    Nahraďte `<hub_name>` názvom, ktorý ste použili pre svoj IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor-x509` to distinguish from the device identity you created in the last lesson. This command will also create 2 files in the current directory:

    * `soil-moisture-sensor-x509-key.pem` - this file contains the private key for the device.
    * `soil-moisture-sensor-x509-cert.pem` - this is the X.509 certificate file for the device.

    Keep these files safe! The private key file should not be checked into public source code control.

### Úloha – použitie certifikátu X.509 v kóde zariadenia

Podľa príslušného návodu pripojte zariadenie IoT ku cloudu pomocou certifikátu X.509:

* [Arduino – Wio Terminal](wio-terminal-x509.md)
* [Jednodoskový počítač – Raspberry Pi/Virtuálne zariadenie IoT](single-board-computer-x509.md)

---

## 🚀 Výzva

Existuje viacero spôsobov, ako vytvárať, spravovať a odstraňovať služby Azure, napríklad skupiny prostriedkov a IoT Huby. Jedným zo spôsobov je [Azure Portal](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) – webové rozhranie s grafickým používateľským rozhraním na správu služieb Azure.

Prejdite na stránku [portal.azure.com](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) a preskúmajte portál. Skúste pomocou neho vytvoriť IoT Hub a potom ho odstrániť.

**Tip** – pri vytváraní služieb cez portál nemusíte vopred vytvoriť skupinu prostriedkov; môžete ju vytvoriť počas vytvárania služby. Po dokončení ju nezabudnite odstrániť.!

Množstvo dokumentácie, návodov a príručiek k Azure Portal nájdete v [dokumentácii k Azure Portal](https://docs.microsoft.com/azure/azure-portal/?WT.mc_id=academic-17441-jabenn).

## Kvíz po lekcii

[Kvíz po lekcii](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/20)

## Opakovanie a samostatné štúdium

* Prečítajte si o histórii kryptografie na stránke [Dejiny kryptografie na Wikipédii](https://wikipedia.org/wiki/History_of_cryptography).
* Prečítajte si o certifikátoch X.509 na stránke [X.509 na Wikipédii](https://wikipedia.org/wiki/X.509).

## Zadanie

[Vytvorte nové zariadenie IoT](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->