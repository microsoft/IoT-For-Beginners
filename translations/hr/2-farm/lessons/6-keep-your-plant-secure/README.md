# Zaštitite svoju biljku

![Pregled ove lekcije u obliku sketchnotea](../../../../../translated_images/hr/lesson-10.829c86b80b9403bb.webp)

> Sketchnote izradila [Nitya Narasimhan](https://github.com/nitya). Kliknite sliku za veći prikaz.

## Kviz prije predavanja

[Kviz prije predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/19)

## Uvod

U posljednjih nekoliko lekcija izradili ste IoT uređaj za praćenje tla i povezali ga s oblakom. No što ako hakeri koji rade za konkurentskog poljoprivrednika uspiju preuzeti kontrolu nad vašim IoT uređajima? Što ako pošalju visoka očitanja vlažnosti tla kako se vaše biljke nikad ne bi zalijevale ili uključe sustav za zalijevanje tako da stalno radi, uslijed čega vam biljke uginu od prekomjernog zalijevanja, a vi potrošite pravo malo bogatstvo na vodu?

U ovoj ćete lekciji naučiti kako zaštititi IoT uređaje. Budući da je ovo posljednja lekcija u ovom projektu, naučit ćete i kako očistiti resurse u oblaku te smanjiti moguće troškove.

U ovoj ćemo lekciji obraditi:

* [Zašto trebate zaštititi IoT uređaje?](#why-do-you-need-to-secure-iot-devices)
* [Kriptografija](#cryptography)
* [Zaštitite svoje IoT uređaje](#secure-your-iot-devices)
* [Izradite i upotrijebite X.509 certifikat](#generate-and-use-an-x.509-certificates)

> 🗑 Ovo je posljednja lekcija u ovom projektu, stoga nakon što dovršite ovu lekciju i zadatak nemojte zaboraviti očistiti svoje usluge u oblaku. Te će vam usluge trebati za dovršetak zadatka, pa ga svakako prvo dovršite.
>
> Pogledajte [vodič za čišćenje projekta](../../../clean-up.md) ako su vam potrebne upute za to.

## Zašto trebate zaštititi IoT uređaje?

Sigurnost IoT-a podrazumijeva osiguravanje da se samo očekivani uređaji mogu povezati s vašom IoT uslugom u oblaku i slati joj telemetrijske podatke te da samo vaša usluga u oblaku može slati naredbe vašim uređajima. IoT podaci mogu biti i osobni, uključujući medicinske ili intimne podatke, pa sigurnost treba uzeti u obzir u cijeloj aplikaciji kako bi se spriječilo njihovo otkrivanje.

Ako vaša IoT aplikacija nije sigurna, izlažete se brojnim rizicima:

* Lažni uređaj mogao bi slati netočne podatke i navesti vašu aplikaciju na pogrešnu reakciju. Primjerice, mogao bi stalno slati visoka očitanja vlažnosti tla, zbog čega se vaš sustav za navodnjavanje nikad ne bi uključio, a biljke bi uginule zbog nedostatka vode
* Neovlašteni korisnici mogli bi čitati podatke s IoT uređaja, uključujući osobne podatke ili podatke ključne za poslovanje
* Hakeri bi mogli slati naredbe za upravljanje uređajem na način koji bi mogao oštetiti uređaj ili povezani hardver
* Povezivanjem s IoT uređajem hakeri bi mogli pristupiti dodatnim mrežama i tako doći do privatnih sustava
* Zlonamjerni korisnici mogli bi pristupiti osobnim podacima i ucjenjivati vas njima

To su stvarni scenariji koji se događaju cijelo vrijeme. Neki su primjeri navedeni u ranijim lekcijama, a evo još nekoliko:

* Godine 2018. hakeri su iskoristili otvorenu Wi-Fi pristupnu točku na termostatu akvarija kako bi pristupili mreži kasina i ukrali podatke. [The Hacker News – Kasino hakiran putem internetski povezanog termometra u akvariju](https://thehackernews.com/2018/04/iot-hacking-thermometer.html)
* Godine 2016. botnet Mirai pokrenuo je napad uskraćivanjem usluge na Dyn, pružatelja internetskih usluga, čime su veliki dijelovi interneta ostali nedostupni. Ovaj botnet upotrijebio je zlonamjerni softver za povezivanje s IoT uređajima, kao što su DVR uređaji i kamere, koji su koristili zadana korisnička imena i lozinke, a zatim je s njih pokrenuo napad. [The Guardian – Stručnjaci kažu da je DDoS napad koji je poremetio internet bio najveći takve vrste u povijesti](https://www.theguardian.com/technology/2016/oct/26/ddos-attack-dyn-mirai-botnet)
* Spiral Toys javno je objavio bazu podataka korisnika svojih povezanih igračaka CloudPets na internetu. [Troy Hunt – Podaci s povezanih plišanih medvjedića CloudPets procurili su i napadači su tražili otkupninu, čime su otkrivene glasovne poruke djece](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/).
* Strava je označavala trkače pokraj kojih ste trčali i prikazivala njihove rute, što je neznancima omogućilo da učinkovito vide gdje živite. [Kim Komando – Aplikacija za fitness mogla bi neznanca odvesti ravno do vašeg doma — promijenite ovu postavku](https://www.komando.com/security-privacy/strava-fitness-app-privacy/755349/).

✅ Istražite: potražite još primjera hakiranja IoT uređaja i narušavanja sigurnosti IoT podataka, osobito onih s osobnih uređaja kao što su četkice za zube ili vage povezane s internetom. Razmislite o posljedicama koje bi takvi napadi mogli imati za žrtve ili korisnike.

> 💁 Sigurnost je vrlo opsežna tema, a ova će se lekcija dotaknuti samo nekih osnova povezivanja uređaja s oblakom. Nećemo obrađivati druge teme, primjerice nadzor promjena podataka tijekom prijenosa, izravno hakiranje uređaja ili promjene konfiguracija uređaja. Hakiranje IoT uređaja toliko je velika prijetnja da su razvijeni alati poput [Azure Defender for IoT](https://azure.microsoft.com/services/azure-defender-for-iot/?WT.mc_id=academic-17441-jabenn) Ti su alati slični antivirusnim i sigurnosnim alatima koje možda imate na računalu, ali su namijenjeni malim IoT uređajima male potrošnje.

## Kriptografija

Kad se uređaj poveže s IoT uslugom, koristi ID kako bi se identificirao. Problem je u tome što se taj ID može klonirati — haker bi mogao postaviti zlonamjerni uređaj koji koristi isti ID kao pravi uređaj, ali šalje lažne podatke.

![Valjani i zlonamjerni uređaji mogli bi koristiti isti ID za slanje telemetrijskih podataka](../../../../../translated_images/hr/iot-device-and-hacked-device-connecting.e0671675df74d6d9.webp)

Rješenje je pretvoriti podatke koji se šalju u šifrirani oblik, koristeći neku vrijednost za šifriranje podataka koju poznaju samo uređaj i oblak. Taj se postupak naziva *šifriranje*, a vrijednost koja se koristi za šifriranje podataka naziva se *ključ za šifriranje*.

![Ako se koristi šifriranje, prihvaćaju se samo šifrirane poruke, a ostale se odbacuju](../../../../../translated_images/hr/iot-device-and-hacked-device-connecting-encryption.5941aff601fc978f.webp)

Usluga u oblaku zatim može vratiti podatke u čitljiv oblik postupkom koji se naziva *dešifriranje*, pri čemu se koristi isti ključ za šifriranje ili *ključ za dešifriranje*. Ako se poruka ne može dešifrirati ključem, uređaj je hakiran i poruka se odbacuje.

Tehnika šifriranja i dešifriranja naziva se *kriptografija*.

### Rana kriptografija

Najranije vrste kriptografije bili su supstitucijski šifrati, koji potječu od prije 3500 godina. Supstitucijski šifrati zamjenjuju jedno slovo drugim. Primjerice, [Cezarova šifra](https://wikipedia.org/wiki/Caesar_cipher) podrazumijeva pomicanje abecede za određeni broj mjesta, pri čemu samo pošiljatelj šifrirane poruke i njezin predviđeni primatelj znaju za koliko slova treba pomaknuti abecedu.

Šifra [Vigenèreova](https://wikipedia.org/wiki/Vigenère_cipher) otišla je korak dalje i koristila riječi za šifriranje teksta, pa se svako slovo izvornog teksta pomicalo za drukčiji broj mjesta, umjesto da se sva slova pomiču za jednak broj mjesta.

Kriptografija se koristila u razne svrhe, primjerice za zaštitu recepta za lončarsku glazuru u drevnoj Mezopotamiji, pisanje tajnih ljubavnih poruka u Indiji ili čuvanje tajnosti drevnih egipatskih čarolija.

### Moderna kriptografija

Moderna kriptografija znatno je naprednija, pa ju je teže probiti nego ranije metode. Koristi složenu matematiku za šifriranje podataka i toliko mnogo mogućih ključeva da napadi grubom silom nisu izvedivi.

Kriptografija se na razne načine koristi za sigurnu komunikaciju. Ako ovu stranicu čitate na GitHubu, možda ćete primijetiti da adresa web-mjesta počinje s *HTTPS*, što znači da je komunikacija između vašeg preglednika i GitHubovih web-poslužitelja šifrirana. Kad bi netko mogao čitati internetski promet između vašeg preglednika i GitHuba, ne bi mogao pročitati podatke jer su šifrirani. Računalo može čak šifrirati sve podatke na tvrdom disku, pa ih osoba koja ga ukrade neće moći pročitati bez vaše lozinke.

> 🎓 HTTPS je kratica za HyperText Transfer Protocol **Secure**

Nažalost, nije sve sigurno. Neki uređaji uopće nemaju zaštitu, drugi su zaštićeni ključevima koje je lako probiti, a ponekad svi uređaji iste vrste koriste isti ključ. Zabilježeni su slučajevi vrlo osobnih IoT uređaja koji svi koriste istu lozinku za povezivanje putem Wi-Fi mreže ili Bluetootha. Ako se možete povezati sa svojim uređajem, možete se povezati i s tuđim. Kad se povežete, mogli biste pristupiti vrlo privatnim podacima ili preuzeti kontrolu nad tuđim uređajem.

> 💁 Unatoč složenosti moderne kriptografije i tvrdnjama da bi probijanje šifriranja moglo trajati milijardama godina, razvoj kvantnog računalstva otvorio je mogućnost da se svo poznato šifriranje probije u vrlo kratkom vremenu!

### Simetrični i asimetrični ključevi

Postoje dvije vrste šifriranja — simetrično i asimetrično.

**Simetrično** šifriranje koristi isti ključ za šifriranje i dešifriranje podataka. Pošiljatelj i primatelj moraju znati isti ključ. To je najmanje sigurna vrsta jer ključ treba nekako podijeliti. Da bi pošiljatelj primatelju poslao šifriranu poruku, možda će mu najprije morati poslati ključ.

![Pri simetričnom šifriranju za šifriranje i dešifriranje poruke koristi se isti ključ](../../../../../translated_images/hr/send-message-symmetric-key.a2e8ad0d495896ff.webp)

Ako se ključ ukrade tijekom prijenosa ili ako haker uđe u sustav pošiljatelja ili primatelja i pronađe ključ, šifriranje se može probiti.

![Simetrično šifriranje sigurno je samo ako haker ne dođe do ključa — ako ga se domogne, može presresti i dešifrirati poruku](../../../../../translated_images/hr/send-message-symmetric-key-hacker.e7cb53db1707adfb.webp)

**Asimetrično** šifriranje koristi dva ključa — ključ za šifriranje i ključ za dešifriranje, koji se nazivaju javni i/privatni ključ. Javni ključ koristi se za šifriranje poruke, ali ne može se koristiti za njezino dešifriranje. Privatni ključ koristi se za dešifriranje poruke, ali ne može se koristiti za njezino šifriranje.

![Asimetrično šifriranje koristi različite ključeve za šifriranje i dešifriranje. Ključ za šifriranje šalje se pošiljateljima poruka kako bi mogli šifrirati poruku prije nego što je pošalju primatelju koji posjeduje ključeve](../../../../../translated_images/hr/send-message-asymmetric.7abe327c62615b8c.webp)

Primatelj dijeli svoj javni ključ, a pošiljatelj ga koristi za šifriranje poruke. Nakon slanja poruke, primatelj je dešifrira svojim privatnim ključem. Asimetrično je šifriranje sigurnije jer primatelj čuva privatni ključ i nikad ga ne dijeli. Svatko može imati javni ključ jer se on može koristiti samo za šifriranje poruka.

Simetrično je šifriranje brže od asimetričnog, a asimetrično je sigurnije. Neki sustavi koriste oba: asimetričnim šifriranjem šifriraju i dijele simetrični ključ, a zatim simetričnim ključem šifriraju sve podatke. Tako je dijeljenje simetričnog ključa između pošiljatelja i primatelja sigurnije, a šifriranje i dešifriranje podataka brže.

## Zaštitite svoje IoT uređaje

IoT uređaji mogu se zaštititi simetričnim ili asimetričnim šifriranjem. Simetrično je jednostavnije, ali manje sigurno.

### Simetrični ključevi

Kad ste postavili IoT uređaj za komunikaciju s IoT Hubom, koristili ste niz za povezivanje. Primjer niza za povezivanje:

```output
HostName=soil-moisture-sensor.azure-devices.net;DeviceId=soil-moisture-sensor;SharedAccessKey=Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=
```

Ovaj niz za povezivanje sastoji se od tri dijela odvojena točka-zarezima, a svaki dio čine ključ i vrijednost:

| Ključ | Vrijednost | Opis |
| --- | ----- | ----------- |
| HostName | `soil-moisture-sensor.azure-devices.net` | URL adresa IoT Huba |
| DeviceId | `soil-moisture-sensor` | Jedinstveni ID uređaja |
| SharedAccessKey | `Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=` | Simetrični ključ koji poznaju uređaj i IoT Hub |

Posljednji dio ovog niza za povezivanje, `SharedAccessKey`, jest simetrični ključ koji poznaju i uređaj i IoT Hub. Taj se ključ nikad ne šalje s uređaja u oblak ni iz oblaka na uređaj. Umjesto toga koristi se za šifriranje podataka koji se šalju ili primaju.

✅ Provedite pokus. Što mislite, što će se dogoditi ako promijenite `SharedAccessKey` dio niza za povezivanje prilikom povezivanja IoT uređaja? Isprobajte.

Kad se uređaj prvi put pokuša povezati, šalje potpis dijeljenog pristupa (SAS) token koji sadržava URL adresu IoT Huba i vremensku oznaku isteka potpisa pristupa (obično 1 dan od trenutačnog vremena), kao i potpis. Taj potpis sadržava URL adresu i vrijeme isteka šifrirane dijeljenim ključem za pristup iz niza za povezivanje.

IoT Hub dešifrira taj potpis dijeljenim ključem za pristup i dopušta povezivanje uređaju ako se dešifrirana vrijednost podudara s URL adresom i vremenom isteka. Također provjerava je li trenutačno vrijeme prije isteka kako bi spriječio zlonamjerni uređaj da uhvati SAS token pravog uređaja i iskoristi ga.

To je elegantan način provjere je li pošiljatelj pravi uređaj. Slanjem poznatih podataka u dešifriranom i šifriranom obliku poslužitelj može provjeriti uređaj tako da dešifrira šifrirane podatke i utvrdi podudara li se rezultat s poslanom dešifriranom verzijom. Ako se podudaraju, pošiljatelj i primatelj imaju isti simetrični ključ za šifriranje.

> 💁 Zbog vremena isteka vaš IoT uređaj mora znati točno vrijeme, koje se obično dohvaća s [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) poslužitelja. Ako vrijeme nije točno, povezivanje neće uspjeti.

Nakon povezivanja svi se podaci koje uređaj šalje IoT Hubu ili IoT Hub uređaju šifriraju dijeljenim ključem za pristup.

✅ Što mislite, što će se dogoditi ako više uređaja koristi isti niz za povezivanje?

> 💁 Pohranjivanje ovog ključa u kodu smatra se lošom sigurnosnom praksom. Ako haker dođe do vašeg izvornog koda, može doći i do vašeg ključa. To otežava i objavljivanje koda jer biste morali ponovno prevesti program s ažuriranim ključem za svaki uređaj. Bolje je učitati taj ključ iz hardverskog sigurnosnog modula — čipa u IoT uređaju koji pohranjuje šifrirane vrijednosti koje vaš kod može očitati.
>
> Pri učenju o IoT-u često je jednostavnije staviti ključ u kod, kao što ste učinili u prethodnoj lekciji, ali morate paziti da taj ključ ne pohranite u javni sustav za upravljanje izvornim kodom.

Uređaji imaju 2 ključa i 2 odgovarajuća niza za povezivanje. To vam omogućuje rotiranje ključeva — odnosno prebacivanje s jednog ključa na drugi ako je prvi ugrožen te ponovno generiranje prvog ključa.

### X.509 certifikati

Kada upotrebljavate asimetrično šifriranje s parom javnog/i privatnog ključa, svoj javni ključ morate dati svima koji vam žele poslati podatke. Problem je u tome kako primatelj vašeg ključa može biti siguran da je to doista vaš javni ključ, a ne ključ nekoga tko se lažno predstavlja kao vi. Umjesto da date ključ, možete dati svoj javni ključ u certifikatu koji je ovjerila pouzdana treća strana, a koji se naziva X.509 certifikat.

X.509 certifikati digitalni su dokumenti koji sadrže javni dio para javnog/i privatnog ključa. Obično ih izdaje jedna od brojnih pouzdanih organizacija koje se nazivaju [certifikacijska tijela](https://wikipedia.org/wiki/Certificate_authority) (CA-ovi), a certifikacijsko tijelo digitalno ih potpisuje kako bi potvrdilo da je ključ valjan i da pripada vama. Vjerujete certifikatu i tome da javni ključ pripada osobi za koju certifikat tvrdi da joj pripada jer vjerujete certifikacijskom tijelu, slično kao što biste vjerovali putovnici ili vozačkoj dozvoli jer vjerujete državi koja ih je izdala. Certifikati se naplaćuju, pa možete i sami izraditi certifikat i potpisati ga, primjerice u svrhu testiranja.

> 💁 Nikada nemojte upotrebljavati samopotpisani certifikat za izdanje namijenjeno produkciji.

Ti certifikati sadrže više polja, među kojima su podaci o tome kome pripada javni ključ, podaci o certifikacijskom tijelu koje ga je izdalo, razdoblje valjanosti i sam javni ključ. Prije upotrebe certifikata dobro je provjeriti je li ga potpisalo izvorno certifikacijsko tijelo.

✅ Potpuni popis polja certifikata možete pročitati u vodiču [Microsoftov vodič Understanding X.509 Public Key Certificates](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-certificates?WT.mc_id=academic-17441-jabenn#certificate-fields)

Pri upotrebi X.509 certifikata i pošiljatelj i primatelj imaju vlastite javne i privatne ključeve, kao i X.509 certifikate koji sadrže javni ključ. Zatim na neki način razmjenjuju X.509 certifikate, koristeći javne ključeve jedno drugoga za šifriranje podataka koje šalju, a vlastiti privatni ključ za dešifriranje primljenih podataka.

![Umjesto dijeljenja javnog ključa možete podijeliti certifikat. Korisnik certifikata može provjeriti potječe li on od vas tako da se obrati certifikacijskom tijelu koje ga je potpisalo.](../../../../../translated_images/hr/send-message-certificate.9cc576ac1e46b76e.webp)

Jedna od velikih prednosti X.509 certifikata jest to što ih je moguće dijeliti među uređajima. Možete izraditi jedan certifikat, prenijeti ga u IoT Hub i upotrebljavati ga za sve svoje uređaje. Tada svaki uređaj treba znati samo privatni ključ za dešifriranje poruka koje prima iz usluge IoT Hub.

Certifikat koji vaš uređaj upotrebljava za šifriranje poruka koje šalje usluzi IoT Hub objavljuje Microsoft. To je isti certifikat koji upotrebljavaju mnoge usluge Azure, a ponekad je ugrađen i u SDK-ove

> 💁 Ne zaboravite, javni ključ je upravo to — javan. Javni ključ Azurea može se upotrijebiti samo za šifriranje podataka koji se šalju u Azure, a ne za njihovo dešifriranje, pa se može dijeliti svugdje, pa i u izvornom kodu. Primjerice, možete ga pronaći u [izvornom kodu Azure IoT C SDK-a](https://github.com/Azure/azure-iot-sdk-c/blob/master/certs/certs.c).

✅ Uz X.509 certifikate povezan je velik broj stručnih izraza. Definicije nekih izraza na koje biste mogli naići pročitajte u vodiču [Laicima razumljiv vodič kroz stručne izraze za X.509 certifikate](https://techcommunity.microsoft.com/t5/internet-of-things/the-layman-s-guide-to-x-509-certificate-jargon/ba-p/2203540?WT.mc_id=academic-17441-jabenn)

## Generiranje i upotreba X.509 certifikata

Koraci za generiranje X.509 certifikata su sljedeći:

1. Izradite par javnog/i privatnog ključa. Jedan od najčešće upotrebljavanih algoritama za generiranje para javnog/i privatnog ključa naziva se [Rivest–Shamir–Adleman](https://wikipedia.org/wiki/RSA_(cryptosystem))(RSA).

1. Pošaljite javni ključ s pripadajućim podacima na potpisivanje certifikacijskom tijelu ili ga sami potpišite

Azure CLI sadrži naredbe za stvaranje novog identiteta uređaja u usluzi IoT Hub te automatsko generiranje para javnog/i privatnog ključa i stvaranje samopotpisanog certifikata.

> 💁 Ako želite detaljno vidjeti korake umjesto upotrebe Azure CLI-ja, pronaći ćete ih u vodiču [Upotreba OpenSSL-a za stvaranje samopotpisanih certifikata u Microsoftovoj dokumentaciji za IoT Hub](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-self-sign?WT.mc_id=academic-17441-jabenn)

### Zadatak — stvorite identitet uređaja pomoću X.509 certifikata

1. Pokrenite sljedeću naredbu da biste registrirali novi identitet uređaja te automatski generirali ključeve i certifikate:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor-x509 \
                                      --am x509_thumbprint \
                                      --output-dir . \
                                      --hub-name <hub_name>
    ```

    Zamijenite `<hub_name>` nazivom koji ste upotrijebili za svoj IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor-x509` to distinguish from the device identity you created in the last lesson. This command will also create 2 files in the current directory:

    * `soil-moisture-sensor-x509-key.pem` - this file contains the private key for the device.
    * `soil-moisture-sensor-x509-cert.pem` - this is the X.509 certificate file for the device.

    Keep these files safe! The private key file should not be checked into public source code control.

### Zadatak — upotrijebite X.509 certifikat u kodu uređaja

Slijedite odgovarajući vodič za povezivanje IoT uređaja s oblakom pomoću X.509 certifikata:

* [Arduino — Wio Terminal](wio-terminal-x509.md)
* [Računalo s jednom pločicom — Raspberry Pi/Virtualni IoT uređaj](single-board-computer-x509.md)

---

## 🚀 Izazov

Postoji više načina za stvaranje, upravljanje i brisanje usluga Azure, kao što su grupe resursa i IoT Hubovi. Jedan je od načina [Azure Portal](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) — web-sučelje s grafičkim korisničkim sučeljem za upravljanje uslugama Azure.

Posjetite [portal.azure.com](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) i istražite portal. Pokušajte na portalu stvoriti IoT Hub, a zatim ga izbrisati.

**Savjet** — pri stvaranju usluga putem portala ne morate unaprijed stvoriti grupu resursa; možete je stvoriti prilikom stvaranja usluge. Obavezno je izbrišite kada završite.!

Mnogo dokumentacije, vodiča i uputa o usluzi Azure Portal možete pronaći u [dokumentaciji za Azure Portal](https://docs.microsoft.com/azure/azure-portal/?WT.mc_id=academic-17441-jabenn).

## Kviz nakon predavanja

[Kviz nakon predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/20)

## Ponavljanje i samostalno učenje

* Pročitajte o povijesti kriptografije na stranici [Povijest kriptografije na Wikipediji](https://wikipedia.org/wiki/History_of_cryptography).
* Pročitajte o X.509 certifikatima na stranici [X.509 na Wikipediji](https://wikipedia.org/wiki/X.509).

## Zadatak

[Izradite novi IoT uređaj](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->