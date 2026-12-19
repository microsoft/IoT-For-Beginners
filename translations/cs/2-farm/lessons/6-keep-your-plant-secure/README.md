# Zabezpečte svou rostlinu

![Přehled lekce ve formě sketchnote](../../../../../translated_images/cs/lesson-10.829c86b80b9403bb.webp)

> Sketchnote vytvořila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázek zobrazíte větší verzi.

## Kvíz před lekcí

[Kvíz před lekcí](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/19)

## Úvod

V několika posledních lekcích jste vytvořili zařízení IoT pro monitorování půdy a připojili ho ke cloudu. Co kdyby se ale hackerům pracujícím pro konkurenčního farmáře podařilo převzít kontrolu nad vašimi zařízeními IoT? Co kdyby odesílali vysoké hodnoty vlhkosti půdy, aby se rostliny nikdy nezalévaly, nebo zapnuli zavlažovací systém, který by běžel nepřetržitě, rostliny zničil přelitím a stál vás malé jmění za vodu?

V této lekci se naučíte zabezpečovat zařízení IoT. Protože jde o poslední lekci tohoto projektu, naučíte se také odstranit cloudové prostředky a snížit tak případné náklady.

V této lekci se budeme věnovat těmto tématům:

* [Proč je třeba zabezpečit zařízení IoT?](#why-do-you-need-to-secure-iot-devices)
* [Kryptografie](#cryptography)
* [Zabezpečení zařízení IoT](#secure-your-iot-devices)
* [Vytvoření a použití certifikátu X.509](#generate-and-use-an-x.509-certificates)

> 🗑 Toto je poslední lekce projektu, takže po jejím dokončení a vypracování zadání nezapomeňte vyčistit cloudové služby. K dokončení zadání je budete potřebovat, proto ho nejprve dokončete.
>
> V případě potřeby najdete pokyny v příručce [k vyčištění projektu](../../../clean-up.md) .

## Proč je třeba zabezpečit zařízení IoT?

Zabezpečení IoT zajišťuje, že se ke cloudové službě IoT mohou připojit a odesílat jí telemetrická data pouze očekávaná zařízení a že příkazy zařízením může odesílat pouze vaše cloudová služba. Data IoT mohou být také osobní, například zdravotní nebo intimní, takže při návrhu celé aplikace je třeba myslet na zabezpečení, aby nedošlo k úniku těchto dat.

Pokud vaše aplikace IoT není zabezpečená, hrozí řada rizik:

* Falešné zařízení by mohlo odesílat nesprávná data, a způsobit tak nesprávnou reakci aplikace. Mohlo by například neustále odesílat vysoké hodnoty vlhkosti půdy, takže by se zavlažovací systém nikdy nezapnul a rostliny by uhynuly kvůli nedostatku vody
* Neoprávnění uživatelé by mohli číst data ze zařízení IoT, včetně osobních nebo důležitých firemních údajů
* Hackeři by mohli odesílat příkazy k ovládání zařízení způsobem, který by poškodil zařízení nebo připojený hardware
* Připojením k zařízení IoT mohou hackeři získat přístup k dalším sítím, a tím i k soukromým systémům
* Škodliví uživatelé by mohli získat přístup k osobním údajům a využít je k vydírání

Nejde o smyšlené případy, stávají se pořád. Několik příkladů jsme uvedli v předchozích lekcích, zde jsou další:

* V roce 2018 hackeři využili otevřený přístupový bod Wi-Fi na termostatu akvária a získali přístup do sítě kasina, aby ukradli data. [The Hacker News – Kasino napadeno přes teploměr akvária připojený k internetu](https://thehackernews.com/2018/04/iot-hacking-thermometer.html)
* V roce 2016 provedl botnet Mirai útok typu odepření služby na poskytovatele internetových služeb Dyn, čímž vyřadil z provozu velkou část internetu. Tento botnet pomocí malwaru napadal zařízení IoT, například DVR a kamery, která používala výchozí uživatelská jména a hesla, a následně z nich útok spustil. [The Guardian – Útok DDoS, který narušil internet, byl podle odborníků největší svého druhu v historii](https://www.theguardian.com/technology/2016/oct/26/ddos-attack-dyn-mirai-botnet)
* Společnost Spiral Toys měla veřejně dostupnou databázi uživatelů svých připojených hraček CloudPets. [Troy Hunt – Unikla data z připojených medvídků CloudPets a útočníci požadovali výkupné, zveřejnili hlasové zprávy dětí](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/).
* Strava označovala běžce, kolem kterých jste proběhli, a zobrazovala jejich trasy, takže cizí lidé mohli snadno zjistit, kde bydlíte. [Kim Komndo – Fitness aplikace může cizího člověka dovést přímo k vašemu domu – změňte toto nastavení](https://www.komando.com/security-privacy/strava-fitness-app-privacy/755349/).

✅ Udělejte si průzkum: Vyhledejte další příklady hackerských útoků na IoT a úniků dat z IoT, zejména v případě osobních předmětů, jako jsou zubní kartáčky nebo váhy připojené k internetu. Zamyslete se nad tím, jaký dopad mohou mít tyto útoky na oběti nebo zákazníky.

> 💁 Zabezpečení je rozsáhlé téma a tato lekce se dotkne jen některých základů připojování zařízení ke cloudu. Nebudeme se věnovat dalším tématům, například sledování změn dat při přenosu, přímému napadání zařízení nebo změnám konfigurace zařízení. Hackování IoT představuje takovou hrozbu, že vznikly nástroje, jako je [Azure Defender for IoT](https://azure.microsoft.com/services/azure-defender-for-iot/?WT.mc_id=academic-17441-jabenn) . Tyto nástroje jsou podobné antivirovým a bezpečnostním nástrojům, které můžete mít v počítači, ale jsou navržené pro malá zařízení IoT s nízkým příkonem.

## Kryptografie

Když se zařízení připojuje ke službě IoT, používá k identifikaci své ID. Problém je, že toto ID lze zkopírovat – hacker může nastavit škodlivé zařízení, které používá stejné ID jako skutečné zařízení, ale odesílá falešná data.

![Platná i škodlivá zařízení mohou k odesílání telemetrie používat stejné ID](../../../../../translated_images/cs/iot-device-and-hacked-device-connecting.e0671675df74d6d9.webp)

Řešením je převést odesílaná data do zašifrované podoby pomocí určité hodnoty, kterou znají pouze zařízení a cloud. Tento proces se nazývá *šifrování*, a hodnota použitá k zašifrování dat se nazývá *šifrovací klíč*.

![Pokud se používá šifrování, přijímají se pouze zašifrované zprávy a ostatní se odmítají](../../../../../translated_images/cs/iot-device-and-hacked-device-connecting-encryption.5941aff601fc978f.webp)

Cloudová služba pak může data převést zpět do čitelné podoby pomocí procesu nazývaného *dešifrování*, a to buď pomocí stejného šifrovacího klíče, nebo pomocí *dešifrovacího klíče*. Pokud zprávu nelze pomocí klíče dešifrovat, znamená to, že zařízení bylo napadeno, a zpráva se odmítne.

Technika používaná k šifrování a dešifrování se nazývá *kryptografie*.

### Rané kryptografické metody

Nejstarší typy kryptografie byly substituční šifry, jejichž historie sahá 3 500 let do minulosti. Substituční šifra nahrazuje jedno písmeno jiným. Například [Caesarova šifra](https://wikipedia.org/wiki/Caesar_cipher) posouvá abecedu o určený počet míst; pouze odesílatel zašifrované zprávy a její zamýšlený příjemce vědí, o kolik písmen se má posunout.

Šifra [Vigenèrova šifra](https://wikipedia.org/wiki/Vigenère_cipher) šla ještě dál a k šifrování textu používala slova, takže každé písmeno původního textu bylo posunuto o jiný počet míst, namísto toho, aby se vždy posouvalo o stejný počet písmen.

Kryptografie se používala k nejrůznějším účelům, například k ochraně receptu na keramickou glazuru ve starověké Mezopotámii, k psaní tajných milostných dopisů v Indii nebo k utajování staroegyptských magických zaklínadel.

### Moderní kryptografie

Moderní kryptografie je mnohem pokročilejší, a proto je její prolomení obtížnější než u starších metod. K šifrování dat používá složitou matematiku a tolik možných klíčů, že útoky hrubou silou nejsou proveditelné.

Kryptografie se používá mnoha různými způsoby k zabezpečení komunikace. Pokud tuto stránku čtete na GitHubu, možná jste si všimli, že adresa webu začíná na *HTTPS*, , což znamená, že komunikace mezi vaším prohlížečem a webovými servery GitHubu je šifrovaná. Kdyby někdo dokázal číst internetový provoz mezi vaším prohlížečem a GitHubem, data by přečíst nemohl, protože jsou zašifrovaná. Počítač může dokonce šifrovat všechna data na pevném disku, takže pokud vám ho někdo ukradne, bez hesla vaše data nepřečte.

> 🎓 HTTPS je zkratka pro HyperText Transfer Protocol **Secure**

Bohužel ne všechno je zabezpečené. Některá zařízení nemají žádné zabezpečení, jiná používají snadno prolomitelné klíče a někdy mají všechna zařízení stejného typu stejný klíč. Byly zaznamenány případy velmi osobních zařízení IoT, která měla pro připojení přes Wi-Fi nebo Bluetooth stejná hesla. Pokud se dokážete připojit ke svému zařízení, můžete se připojit i k zařízení někoho jiného. Po připojení byste mohli získat přístup k velmi soukromým údajům nebo zařízení ovládat.

> 💁 Navzdory složitosti moderní kryptografie a tvrzením, že prolomení šifrování může trvat miliardy let, přinesl rozvoj kvantových počítačů možnost prolomit veškeré známé šifrování ve velmi krátké době!

### Symetrické a asymetrické klíče

Existují dva typy šifrování – symetrické a asymetrické.

**Symetrické** šifrování používá stejný klíč k zašifrování i dešifrování dat. Odesílatel i příjemce musí znát stejný klíč. Jde o nejméně bezpečný typ, protože klíč je nutné nějakým způsobem sdílet. Odesílatel možná bude muset příjemci nejprve poslat klíč, aby mu mohl odeslat zašifrovanou zprávu.

![Symetrické šifrování klíčem používá stejný klíč k zašifrování i dešifrování zprávy](../../../../../translated_images/cs/send-message-symmetric-key.a2e8ad0d495896ff.webp)

Pokud je klíč během přenosu odcizen nebo pokud hackeři napadnou odesílatele či příjemce a klíč najdou, lze šifrování prolomit.

![Symetrické šifrování klíčem je bezpečné pouze tehdy, pokud se hacker nedostane ke klíči – jinak může zprávu zachytit a dešifrovat](../../../../../translated_images/cs/send-message-symmetric-key-hacker.e7cb53db1707adfb.webp)

**Asymetrické** šifrování používá dva klíče – šifrovací a dešifrovací, označované jako veřejný a/soukromý klíč. Veřejný klíč slouží k zašifrování zprávy, ale nelze jím zprávu dešifrovat. Soukromý klíč slouží k dešifrování zprávy, ale nelze jím zprávu zašifrovat.

![Asymetrické šifrování používá k zašifrování a dešifrování různé klíče. Šifrovací klíč se odešle všem odesílatelům zpráv, aby mohli zprávu zašifrovat před odesláním příjemci, který vlastní oba klíče](../../../../../translated_images/cs/send-message-asymmetric.7abe327c62615b8c.webp)

Příjemce sdílí svůj veřejný klíč a odesílatel jím zprávu zašifruje. Po odeslání zprávy ji příjemce dešifruje svým soukromým klíčem. Asymetrické šifrování je bezpečnější, protože příjemce svůj soukromý klíč uchovává v tajnosti a nikdy ho nesdílí. Veřejný klíč může mít kdokoli, protože se dá použít pouze k šifrování zpráv.

Symetrické šifrování je rychlejší než asymetrické, zatímco asymetrické je bezpečnější. Některé systémy používají obojí – asymetrickým šifrováním zašifrují a předají symetrický klíč a poté symetrickým klíčem šifrují všechna data. Díky tomu je sdílení symetrického klíče mezi odesílatelem a příjemcem bezpečnější a šifrování i dešifrování dat rychlejší.

## Zabezpečení zařízení IoT

Zařízení IoT lze zabezpečit symetrickým nebo asymetrickým šifrováním. Symetrické šifrování je jednodušší, ale méně bezpečné.

### Symetrické klíče

Když jste nastavovali zařízení IoT pro komunikaci s IoT Hubem, použili jste připojovací řetězec. Příklad připojovacího řetězce:

```output
HostName=soil-moisture-sensor.azure-devices.net;DeviceId=soil-moisture-sensor;SharedAccessKey=Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=
```

Tento připojovací řetězec se skládá ze tří částí oddělených středníky; každá část obsahuje klíč a hodnotu:

| Klíč | Hodnota | Popis |
| --- | ----- | ----------- |
| HostName | `soil-moisture-sensor.azure-devices.net` | Adresa URL IoT Hubu |
| DeviceId | `soil-moisture-sensor` | Jedinečné ID zařízení |
| SharedAccessKey | `Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=` | Symetrický klíč, který znají zařízení i IoT Hub |

Poslední část tohoto připojovacího řetězce, `SharedAccessKey`, je symetrický klíč, který znají zařízení i IoT Hub. Tento klíč se nikdy neposílá ze zařízení do cloudu ani z cloudu do zařízení. Místo toho se používá k šifrování odesílaných nebo přijímaných dat.

✅ Proveďte experiment. Co myslíte, že se stane, když při připojování zařízení IoT změníte část `SharedAccessKey` připojovacího řetězce? Vyzkoušejte to.

Při prvním pokusu o připojení zařízení odešle sdílenou přístupovou signaturu (SAS) – token obsahující adresu URL IoT Hubu, časové razítko, které určuje, kdy platnost přístupové signatury vyprší, (obvykle 1 den od aktuálního času), a signaturu. Tato signatura obsahuje adresu URL a dobu platnosti zašifrované pomocí sdíleného přístupového klíče z připojovacího řetězce.

IoT Hub tuto signaturu dešifruje pomocí sdíleného přístupového klíče. Pokud se dešifrovaná hodnota shoduje s adresou URL a dobou platnosti, zařízení se může připojit. Ověří také, že aktuální čas je před uplynutím doby platnosti, aby škodlivé zařízení nemohlo zachytit token SAS skutečného zařízení a použít ho.

Jde o elegantní způsob, jak ověřit, že odesílatelem je správné zařízení. Když se odešlou určitá známá data v zašifrované i dešifrované podobě, server může zařízení ověřit tak, že zkontroluje, zda výsledek dešifrování odpovídá odeslané dešifrované verzi. Pokud se shodují, odesílatel i příjemce mají stejný symetrický šifrovací klíč.

> 💁 Kvůli době platnosti musí vaše zařízení IoT znát přesný čas, který obvykle získává ze serveru [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) . Pokud čas není přesný, připojení selže.

Po navázání připojení se všechna data odeslaná ze zařízení do IoT Hubu nebo z IoT Hubu do zařízení zašifrují sdíleným přístupovým klíčem.

✅ Co myslíte, že se stane, pokud bude připojovací řetězec sdílet více zařízení?

> 💁 Ukládat tento klíč v kódu je z hlediska bezpečnosti špatný postup. Pokud se hacker dostane k vašemu zdrojovému kódu, může získat i váš klíč. Je to také obtížnější při vydávání kódu, protože pro každé zařízení byste museli znovu zkompilovat kód s aktualizovaným klíčem. Lepší je načítat tento klíč z hardwarového bezpečnostního modulu – čipu v zařízení IoT, který ukládá zašifrované hodnoty, jež může váš kód číst.
>
> Při seznamování s IoT je často jednodušší vložit klíč do kódu, jak jste to udělali v předchozí lekci, ale musíte zajistit, aby tento klíč nebyl uložen ve veřejném systému správy zdrojového kódu.

Zařízení mají 2 klíče a 2 odpovídající připojovací řetězce. Díky tomu můžete klíče obměňovat – tedy přejít z jednoho klíče na druhý, pokud dojde ke kompromitaci prvního, a znovu vygenerovat první klíč.

### Certifikáty X.509

Při použití asymetrického šifrování s veřejným/a soukromým párem klíčů musíte svůj veřejný klíč poskytnout každému, kdo vám chce poslat data. Problém je v tom, jak si může příjemce vašeho klíče být jistý, že jde skutečně o váš veřejný klíč, a ne o klíč někoho jiného, kdo se za vás vydává? Místo poskytnutí klíče můžete poskytnout svůj veřejný klíč v certifikátu ověřeném důvěryhodnou třetí stranou, který se nazývá certifikát X.509.

Certifikáty X.509 jsou digitální dokumenty obsahující veřejnou část veřejného/a soukromého páru klíčů. Obvykle je vydává některá z řady důvěryhodných organizací nazývaných [certifikační autority](https://wikipedia.org/wiki/Certificate_authority) (CA), které certifikát digitálně podepisují, aby potvrdily, že je klíč platný a pochází od vás. Certifikátu důvěřujete a věříte, že veřejný klíč patří tomu, od koho podle certifikátu pochází, protože důvěřujete certifikační autoritě – podobně jako důvěřujete pasu nebo řidičskému průkazu, protože důvěřujete zemi, která je vydala. Certifikáty jsou placené, takže pro testovací účely můžete také vytvořit certifikát sami a podepsat ho vlastním podpisem.

> 💁 Pro produkční vydání nikdy nepoužívejte certifikát podepsaný sebou samým.

Tyto certifikáty obsahují řadu polí, včetně informace o tom, komu patří veřejný klíč, údajů o certifikační autoritě, která jej vydala, doby platnosti a samotného veřejného klíče. Před použitím certifikátu je dobrým zvykem ověřit, zda jej podepsala původní certifikační autorita.

✅ Úplný seznam polí v certifikátu najdete v tomto návodu: [Návod Microsoftu k porozumění certifikátům veřejných klíčů X.509](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-certificates?WT.mc_id=academic-17441-jabenn#certificate-fields)

Při použití certifikátů X.509 mají odesílatel i příjemce vlastní veřejné a soukromé klíče a oba také vlastní certifikáty X.509 obsahující veřejný klíč. Poté si nějakým způsobem vymění certifikáty X.509 a k šifrování odesílaných dat použijí veřejné klíče druhé strany, zatímco k dešifrování přijatých dat použijí vlastní soukromý klíč.

![Místo sdílení veřejného klíče můžete sdílet certifikát. Uživatel certifikátu může ověřit, že pochází od vás, tím, že se obrátí na certifikační autoritu, která jej podepsala.](../../../../../translated_images/cs/send-message-certificate.9cc576ac1e46b76e.webp)

Velkou výhodou certifikátů X.509 je, že je lze sdílet mezi zařízeními. Můžete vytvořit jeden certifikát, nahrát ho do IoT Hubu a používat ho pro všechna svá zařízení. Každé zařízení pak potřebuje znát pouze soukromý klíč, aby mohlo dešifrovat zprávy přijaté z IoT Hubu.

Certifikát, který vaše zařízení používá k šifrování zpráv odesílaných do IoT Hubu, vydává Microsoft. Jde o stejný certifikát, který používá mnoho služeb Azure a který je někdy zabudován do sad SDK

> 💁 Nezapomeňte, veřejný klíč je skutečně veřejný. Veřejný klíč Azure lze použít pouze k šifrování dat odesílaných do Azure, nikoli k jejich dešifrování, takže jej lze sdílet všude, včetně zdrojového kódu. Najdete ho například ve [zdrojovém kódu Azure IoT C SDK](https://github.com/Azure/azure-iot-sdk-c/blob/master/certs/certs.c).

✅ V souvislosti s certifikáty X.509 se používá spousta odborných výrazů. Definice některých pojmů, na které můžete narazit, najdete v [Průvodci odbornými výrazy v certifikátech X.509 pro laiky](https://techcommunity.microsoft.com/t5/internet-of-things/the-layman-s-guide-to-x-509-certificate-jargon/ba-p/2203540?WT.mc_id=academic-17441-jabenn)

## Vytvoření a použití certifikátu X.509

Postup vytvoření certifikátu X.509:

1. Vytvořte pár veřejného/a soukromého klíče. Jedním z nejpoužívanějších algoritmů pro generování páru veřejného/a soukromého klíče je algoritmus nazývaný [Rivest–Shamir–Adleman](https://wikipedia.org/wiki/RSA_(cryptosystem))(RSA).

1. Odešlete veřejný klíč s přidruženými údaji k podpisu, a to buď certifikační autoritě, nebo jej podepište sami

Azure CLI obsahuje příkazy pro vytvoření nové identity zařízení v IoT Hubu, automatické vygenerování páru veřejného/a soukromého klíče a vytvoření certifikátu podepsaného sebou samým.

> 💁 Pokud si chcete podrobně prohlédnout jednotlivé kroky místo použití Azure CLI, najdete je v návodu [Použití OpenSSL k vytvoření certifikátů podepsaných sebou samým v dokumentaci Microsoft IoT Hub](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-self-sign?WT.mc_id=academic-17441-jabenn)

### Úkol – vytvoření identity zařízení pomocí certifikátu X.509

1. Novou identitu zařízení zaregistrujete spuštěním následujícího příkazu, který automaticky vygeneruje klíče a certifikáty:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor-x509 \
                                      --am x509_thumbprint \
                                      --output-dir . \
                                      --hub-name <hub_name>
    ```

    Nahraďte `<hub_name>` názvem, který jste použili pro svůj IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor-x509` to distinguish from the device identity you created in the last lesson. This command will also create 2 files in the current directory:

    * `soil-moisture-sensor-x509-key.pem` - this file contains the private key for the device.
    * `soil-moisture-sensor-x509-cert.pem` - this is the X.509 certificate file for the device.

    Keep these files safe! The private key file should not be checked into public source code control.

### Úkol – použití certifikátu X.509 v kódu zařízení

Postupujte podle příslušného návodu k připojení zařízení IoT ke cloudu pomocí certifikátu X.509:

* [Arduino – Wio Terminal](wio-terminal-x509.md)
* [Jednodeskový počítač – Raspberry Pi/Virtuální zařízení IoT](single-board-computer-x509.md)

---

## 🚀 Výzva

Existuje několik způsobů, jak vytvářet, spravovat a odstraňovat služby Azure, jako jsou skupiny prostředků a IoT Huby. Jedním ze způsobů je [Azure Portal](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) – webové rozhraní s grafickým uživatelským prostředím pro správu služeb Azure.

Přejděte na [portal.azure.com](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) a prozkoumejte portál. Zkuste na něm vytvořit IoT Hub a poté ho odstranit.

**Nápověda** – při vytváření služeb prostřednictvím portálu nemusíte předem vytvářet skupinu prostředků; lze ji vytvořit při vytváření služby. Po dokončení ji nezapomeňte odstranit!

Spoustu dokumentace, výukových materiálů a návodů k Azure Portal najdete v [dokumentaci k Azure Portal](https://docs.microsoft.com/azure/azure-portal/?WT.mc_id=academic-17441-jabenn).

## Kvíz po lekci

[Kvíz po lekci](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/20)

## Opakování a samostudium

* Přečtěte si o historii kryptografie na stránce [Historie kryptografie na Wikipedii](https://wikipedia.org/wiki/History_of_cryptography).
* Přečtěte si o certifikátech X.509 na stránce [X.509 na Wikipedii](https://wikipedia.org/wiki/X.509).

## Zadání

[Sestavte nové zařízení IoT](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->