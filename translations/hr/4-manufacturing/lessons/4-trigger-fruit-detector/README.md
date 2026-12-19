# Pokretanje otkrivanja kvalitete voća pomoću senzora

![Pregled ove lekcije u obliku sketchnotea](../../../../../translated_images/hr/lesson-18.92c32ed1d354caa5.webp)

> Sketchnote izradio/la [Nitya Narasimhan](https://github.com/nitya). Kliknite sliku za prikaz veće verzije.

## Kviz prije lekcije

[Kviz prije lekcije](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/35)

## Uvod

IoT aplikacija nije samo jedan uređaj koji prikuplja podatke i šalje ih u oblak; najčešće se sastoji od više uređaja koji zajedno prikupljaju podatke iz fizičkog svijeta pomoću senzora, donose odluke na temelju tih podataka i djeluju na fizički svijet putem aktuatora ili vizualizacija.

U ovoj ćete lekciji naučiti više o projektiranju složenih IoT aplikacija koje obuhvaćaju više senzora i više usluga u oblaku za analizu i pohranu podataka te prikaz odgovora putem aktuatora. Naučit ćete projektirati prototip sustava za kontrolu kvalitete voća, uključujući upotrebu senzora blizine za pokretanje IoT aplikacije i izgled arhitekture tog prototipa.

U ovoj ćemo lekciji obraditi sljedeće:

* [Projektiranje složenih IoT aplikacija](#architect-complex-iot-applications)
* [Projektiranje sustava za kontrolu kvalitete voća](#design-a-fruit-quality-control-system)
* [Pokretanje provjere kvalitete voća pomoću senzora](#trigger-fruit-quality-checking-from-a-sensor)
* [Podaci za detektor kvalitete voća](#data-used-for-a-fruit-quality-detector)
* [Upotreba razvojnih uređaja za simulaciju više IoT uređaja](#using-developer-devices-to-simulate-multiple-iot-devices)
* [Prijelaz u produkciju](#moving-to-production)

> 🗑 Ovo je posljednja lekcija u ovom projektu, stoga nakon što dovršite ovu lekciju i zadatak ne zaboravite očistiti svoje usluge u oblaku. Te će vam usluge trebati za dovršetak zadatka, pa ga svakako prvo dovršite.
>
> Po potrebi pogledajte [vodič za čišćenje projekta](../../../clean-up.md) s uputama za to.

## Projektiranje složenih IoT aplikacija

IoT aplikacije sastoje se od mnogih komponenti. One obuhvaćaju razne stvari i razne internetske usluge.

IoT aplikacije mogu se opisati kao *stvari* (uređaji) koji šalju podatke iz kojih nastaju *uvidi*. Ti *uvidi* pokreću *radnje* za poboljšanje poslovanja ili procesa. Primjer je motor (stvar) koji šalje podatke o temperaturi. Ti se podaci upotrebljavaju za procjenu radi li motor kako se očekuje (uvid). Uvid se upotrebljava za proaktivno određivanje prioriteta rasporeda održavanja motora (radnja).

* Različite stvari prikupljaju različite podatke.
* IoT usluge pružaju uvide na temelju tih podataka, a ponekad ih nadopunjuju podacima iz dodatnih izvora.
* Ti uvidi pokreću radnje, uključujući upravljanje aktuatorima u uređajima ili vizualizaciju podataka.

### Referentna IoT arhitektura

![Referentna IoT arhitektura](../../../../../translated_images/hr/iot-reference-architecture.2278b98b55c6d4e8.webp)

Gornji dijagram prikazuje referentnu IoT arhitekturu.

> 🎓 *Referentna arhitektura* primjer je arhitekture koji možete upotrijebiti kao referencu pri projektiranju novih sustava. U ovom slučaju, ako biste izrađivali novi IoT sustav, možete slijediti referentnu arhitekturu i prema potrebi zamijeniti uređaje i usluge vlastitima.

* **Stvari** su uređaji koji prikupljaju podatke sa senzora, a možda i komuniciraju s rubnim uslugama radi tumačenja tih podataka, primjerice s klasifikatorima slika za tumačenje slikovnih podataka. Podaci s uređaja šalju se IoT usluzi.
* **Uvidi** proizlaze iz aplikacija bez poslužitelja ili iz analitike koja se provodi nad pohranjenim podacima.
* **Radnje** mogu biti naredbe poslane uređajima ili vizualizacija podataka koja ljudima omogućuje donošenje odluka.

![Referentna IoT arhitektura](../../../../../translated_images/hr/iot-reference-architecture-azure.0b8d2161af924cb1.webp)

Gornji dijagram prikazuje neke od komponenti i usluga obuhvaćenih dosadašnjim lekcijama te način na koji se povezuju u referentnoj IoT arhitekturi.

* **Stvari** – napisali ste kod uređaja za prikupljanje podataka sa senzora i analizu slika pomoću usluge Custom Vision, koja se izvodi i u oblaku i na rubnom uređaju. Ti su podaci poslani u IoT Hub.
* **Uvidi** – upotrijebili ste Azure Functions za odgovor na poruke poslane u IoT Hub i pohranili podatke za kasniju analizu u Azure Storage.
* **Radnje** – upravljali ste aktuatorima na temelju odluka donesenih u oblaku i naredbi poslanih uređajima te vizualizirali podatke pomoću Azure Maps.


✅ Razmislite o drugim IoT uređajima koje ste upotrebljavali, primjerice pametnim kućanskim uređajima. Koje su stvari, uvidi i radnje povezani s tim uređajem i njegovim softverom?

Ovaj se obrazac može proširiti do željene veličine, dodavanjem većeg broja uređaja i usluga.

### Podaci i sigurnost

Dok definirate arhitekturu svojeg sustava, morate stalno razmatrati podatke i sigurnost.

* Koje podatke vaš uređaj šalje i prima?
* Kako te podatke treba zaštititi i osigurati?
* Kako treba kontrolirati pristup uređaju i usluzi u oblaku?

✅ Razmislite o sigurnosti podataka na IoT uređajima koje posjedujete. Koliko je tih podataka osobno i treba li ih čuvati kao privatne, i tijekom prijenosa i tijekom pohrane? Koje podatke ne bi trebalo pohranjivati?

## Projektiranje sustava za kontrolu kvalitete voća

Sada ćemo primijeniti ideju stvari, uvida i radnji na naš detektor kvalitete voća kako bismo projektirali cjelovitiju aplikaciju od početka do kraja.

Zamislite da ste dobili zadatak izraditi detektor kvalitete voća za upotrebu u pogonu za preradu. Voće se kreće sustavom pokretnih traka, a zaposlenici trenutačno ručno pregledavaju voće i uklanjaju nezrele plodove kad naiđu. Vlasnik pogona želi automatizirani sustav kako bi smanjio troškove.

✅ Jedan od trendova povezanih s porastom upotrebe IoT-a (i tehnologije općenito) jest zamjena ručnih poslova strojevima. Istražite: Koliko će se radnih mjesta, prema procjenama, izgubiti zbog IoT-a? Koliko će se novih radnih mjesta otvoriti u izradi IoT uređaja?

Trebate izraditi sustav koji otkriva voće kad stigne na pokretnu traku, fotografira ga i provjerava pomoću modela umjetne inteligencije koji se izvodi na rubnom uređaju. Rezultati se zatim šalju u oblak na pohranu, a ako je voće nezrelo, šalje se obavijest kako bi se nezreli plod mogao ukloniti.

|   |   |
| - | - |
| **Stvari** | Detektor za voće koje stiže na pokretnu traku<br>Kamera za fotografiranje i klasifikaciju voća<br>Rubni uređaj na kojem se izvodi klasifikator<br>Uređaj za obavještavanje o nezrelom voću |
| **Uvidi** | Odlučiti provjeriti zrelost voća<br>Pohraniti rezultate klasifikacije zrelosti<br>Utvrd to treba li upozoriti na nezrelo voće |
| **Radnje** | Poslati naredbu uređaju da fotografira voće i provjeri ga pomoću klasifikatora slika<br>Poslati naredbu uređaju da upozori kako je voće nezrelo |

### Izrada prototipa aplikacije

![Referentna IoT arhitektura za provjeru kvalitete voća](../../../../../translated_images/hr/iot-reference-architecture-fruit-quality.cc705f121c3b6fa7.webp)

Gornji dijagram prikazuje referentnu arhitekturu za ovu prototipnu aplikaciju.

* IoT uređaj sa senzorom blizine otkriva dolazak voća. Zatim šalje poruku u oblak kako bi javio da je voće otkriveno.
* Aplikacija bez poslužitelja u oblaku šalje naredbu drugom uređaju da fotografira i klasificira sliku.
* IoT uređaj s kamerom snima fotografiju i šalje je klasifikatoru slika koji se izvodi na rubnom uređaju. Rezultati se zatim šalju u oblak.
* Aplikacija bez poslužitelja u oblaku pohranjuje te podatke kako bi se poslije analizirali i utvrdilo koji je postotak voća nezreo. Ako je voće nezrelo, šalje naredbu drugom IoT uređaju da putem LED-a upozori radnike u tvornici na nezrelo voće.

> 💁 Cijelu ovu IoT aplikaciju moguće je implementirati kao jedan uređaj, s ugrađenom svom logikom za pokretanje klasifikacije slika i upravljanje LED-om. IoT Hub mogao bi služiti samo za praćenje broja otkrivenih nezrelih plodova i konfiguriranje uređaja. U ovoj je lekciji aplikacija proširena radi prikaza koncepata IoT aplikacija velikih razmjera.

Za prototip ćete sve to implementirati na jednom uređaju. Ako upotrebljavate mikrokontroler, za izvođenje klasifikatora slika upotrijebit ćete zaseban rubni uređaj. Već ste naučili većinu onoga što će vam trebati za izradu ovog sustava.

## Pokretanje provjere kvalitete voća pomoću senzora

IoT uređaju potreban je neki okidač koji označava da je voće spremno za klasifikaciju. Jedan od načina pokretanja jest mjerenje udaljenosti do senzora kako bi se utvrdilo nalazi li se voće na odgovarajućem mjestu na pokretnoj traci.

![Senzori blizine šalju laserske zrake prema predmetima, primjerice bananama, i mjere koliko treba da se zraka odbije natrag](../../../../../translated_images/hr/proximity-sensor.f5cd752c77fb62fe.webp)

Senzori blizine mogu se upotrebljavati za mjerenje udaljenosti između senzora i predmeta. Obično odašilju snop elektromagnetskog zračenja, primjerice lasersku zraku ili infracrveno svjetlo, a zatim otkrivaju zračenje koje se odbija od predmeta. Vrijeme između odašiljanja laserske zrake i povratka signala može se upotrijebiti za izračun udaljenosti do senzora.

> 💁 Vjerojatno ste upotrebljavali senzore blizine, a da toga niste ni bili svjesni. Većina pametnih telefona isključuje zaslon kad ih prislonite uz uho kako slučajno ne biste prekinuli poziv ušnom resicom. To radi senzor blizine, koji tijekom poziva otkriva predmet blizu zaslona i onemogućuje dodir dok se telefon ne odmakne na određenu udaljenost.

### Zadatak – pokretanje otkrivanja kvalitete voća pomoću senzora udaljenosti

Prođite kroz odgovarajući vodič kako biste pomoću senzora blizine otkrili predmet svojim IoT uređajem:

* [Arduino – Wio Terminal](wio-terminal-proximity.md)
* [Jednoplatično računalo – Raspberry Pi](pi-proximity.md)
* [Jednoplatično računalo – virtualni uređaj](virtual-device-proximity.md)

## Podaci za detektor kvalitete voća

Prototipni detektor voća sastoji se od više komponenti koje međusobno komuniciraju.

![Komponente koje međusobno komuniciraju](../../../../../translated_images/hr/fruit-quality-detector-message-flow.adf2a65da8fd8741.webp)

* Senzor blizine mjeri udaljenost do komada voća i šalje podatak u IoT Hub
* Naredba za upravljanje kamerom šalje se iz IoT Huba uređaju s kamerom
* Rezultati klasifikacije slike šalju se u IoT Hub
* Naredba za upravljanje LED-om, koja upozorava na nezrelo voće, šalje se iz IoT Huba uređaju s LED-om

Dobro je unaprijed definirati strukturu tih poruka, prije nego što počnete izrađivati aplikaciju.

> 💁 Gotovo svaki iskusan razvojni inženjer tijekom karijere proveo je sate, dane ili čak tjedne tražeći programske pogreške uzrokovane razlikama između poslanih podataka i očekivanih podataka.

Na primjer, ako šaljete podatke o temperaturi, kako biste definirali JSON? Mogli biste imati polje naziva `temperature`, ili biste mogli upotrijebiti uobičajenu kraticu `temp`.

```json
{
    "temperature": 20.7
}
```

u usporedbi s:

```json
{
    "temp": 20.7
}
```

Također trebate uzeti u obzir mjerne jedinice – je li temperatura izražena u °C ili °F? Ako temperaturu mjerite potrošačkim uređajem i promijenite mjerne jedinice na zaslonu, morate osigurati da jedinice poslane u oblak ostanu dosljedne.

✅ Istražite: Kako su problemi s mjernim jedinicama doveli do pada letjelice $Mars Climate Orbiter vrijedne 125 milijuna dolara?

Razmislite o podacima koji se šalju detektoru kvalitete voća. Kako biste definirali svaku poruku? Gdje biste analizirali podatke i odlučivali koje podatke treba poslati?

Primjerice, pokretanje klasifikacije slike pomoću senzora blizine. IoT uređaj mjeri udaljenost, no gdje se donosi odluka? Odlučuje li uređaj da je voće dovoljno blizu i šalje poruku kojom nalaže IoT Hubu da pokrene klasifikaciju? Ili šalje mjerenja udaljenosti i prepušta IoT Hubu da odluči?

Odgovor na ovakva pitanja glasi: ovisi. Svaki je slučaj upotrebe drukčiji, stoga vi, kao IoT razvojni inženjer, morate razumjeti sustav koji izrađujete, način na koji se upotrebljava i podatke koje otkriva.

* Ako odluku donosi IoT Hub, morate poslati više mjerenja udaljenosti.
* Ako šaljete previše poruka, povećavaju se troškovi IoT Huba i potrebna propusnost za vaše IoT uređaje (osobito u tvornici s milijunima uređaja). To može i usporiti vaš uređaj.
* Ako odluku donosite na uređaju, morat ćete omogućiti njegovu konfiguraciju kako biste mogli precizno podesiti stroj.

## Upotreba razvojnih uređaja za simulaciju više IoT uređaja

Za izradu prototipa trebat će vam vaš IoT razvojni komplet koji će se ponašati kao više uređaja, slati telemetrijske podatke i odgovarati na naredbe.

### Simulacija više IoT uređaja na uređaju Raspberry Pi ili virtualnom IoT hardveru

Kada upotrebljavate jednoplatično računalo poput uređaja Raspberry Pi, možete istodobno pokretati više aplikacija. To znači da možete simulirati više IoT uređaja tako da izradite više aplikacija, po jednu za svaki IoT uređaj. Svaki uređaj možete implementirati kao zasebnu Python datoteku i pokrenuti ih u različitim terminalskim sesijama.

> 💁 Imajte na umu da neki hardver neće raditi ako mu istodobno pristupa više aplikacija.

### Simulacija više uređaja na mikrokontroleru

Simulacija više uređaja na mikrokontrolerima složenija je. Za razliku od jednoplatičnih računala, ne možete istodobno pokretati više aplikacija; svu logiku za zasebne IoT uređaje morate uključiti u jednu aplikaciju.

Evo nekoliko prijedloga za lakše provođenje tog postupka:

* Stvorite jednu ili više klasa za svaki IoT uređaj – na primjer, klase nazvane `DistanceSensor`, `ClassifierCamera`, `LEDController`. Svaka može imati vlastite `setup` i `loop` metode koje poziva glavna `setup` i `loop` funkcije.
* Obradite naredbe na jednom mjestu i prema potrebi ih usmjerite odgovarajućoj klasi uređaja.
* U glavnoj `loop` funkciji morat ćete uzeti u obzir vremenski raspored svakog uređaja. Na primjer, ako imate jednu klasu uređaja koju treba obraditi svakih 10 sekundi i drugu koju treba obraditi svake sekunde, tada u glavnoj `loop` funkciji upotrijebite odgodu od jedne sekunde. Svaki `loop` poziv pokreće odgovarajući kod za uređaj koji treba obraditi svake sekunde. Upotrijebite brojač za brojanje svakog prolaza petlje i obradite drugi uređaj kada brojač dosegne 10 (a zatim ponovno postavite brojač).

## Prijelaz u proizvodnju

Prototip će poslužiti kao osnova za konačni proizvodni sustav. Neke od razlika pri prijelazu u proizvodnju bile bi:

* Robusne komponente – korištenje hardvera osmišljenog da izdrži smetnje, toplinu, vibracije i opterećenja u tvornici.
* Korištenje interne komunikacije – neke bi komponente komunicirale izravno, čime bi se izbjeglo usmjeravanje preko oblaka, a u oblak bi slale samo podatke radi pohrane. Način izvedbe ovisi o konfiguraciji tvornice: može se koristiti izravna komunikacija ili se dio IoT usluge može pokretati na rubu mreže pomoću pristupnog uređaja.
* Mogućnosti konfiguracije – svaka je tvornica i svaki slučaj upotrebe drukčiji, stoga bi se hardver morao moći konfigurirati. Na primjer, senzor blizine možda će morati detektirati različite vrste voća na različitim udaljenostima. Umjesto da se udaljenost za pokretanje klasifikacije definira u kodu, trebali biste omogućiti njezinu konfiguraciju putem oblaka, primjerice pomoću blizanca uređaja
* Automatizirano uklanjanje voća – umjesto LED diode koja upozorava da je voće nezrelo, automatizirani uređaji uklanjali bi ga.

✅ Istražite: Na koje bi se još načine proizvodni uređaji razlikovali od razvojnih kompleta?

---

## 🚀 Izazov

U ovoj ste lekciji naučili neke od koncepata potrebnih za osmišljavanje arhitekture IoT sustava. Prisjetite se prethodnih projekata. Kako bi se oni uklopili u prethodno prikazanu referentnu arhitekturu?

Odaberite jedan od dosadašnjih projekata i razmislite o osmišljavanju složenijeg rješenja koje objedinjuje više mogućnosti od onih obuhvaćenih projektima. Nacrtajte arhitekturu i razmislite o svim uređajima i uslugama koje bi vam bile potrebne.

Primjerice, uređaj za praćenje vozila koji objedinjuje GPS i senzore za praćenje temperature u rashladnom kamionu, vremena rada i mirovanja motora te identiteta vozača. Koji su uređaji uključeni, koje su usluge uključene, koji se podaci prenose te koja su sigurnosna pitanja i pitanja privatnosti?

## Kviz nakon predavanja

[Kviz nakon predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/36)

## Pregled i samostalno učenje

* Pročitajte više o IoT arhitekturi u dokumentaciji [referentne arhitekture za Azure IoT na Microsoftovoj dokumentaciji](https://docs.microsoft.com/azure/architecture/reference-architectures/iot?WT.mc_id=academic-17441-jabenn)
* Pročitajte više o blizancima uređaja u dokumentaciji [razumijevanja i korištenja blizanaca uređaja u IoT Hubu na Microsoftovoj dokumentaciji](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-device-twins?WT.mc_id=academic-17441-jabenn)
* Pročitajte o OPC-UA-u, komunikacijskom protokolu za komunikaciju između strojeva koji se koristi u industrijskoj automatizaciji, na stranici [o OPC-UA-u na Wikipediji](https://wikipedia.org/wiki/OPC_Unified_Architecture)

## Zadatak

[Izradite detektor kvalitete voća](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->