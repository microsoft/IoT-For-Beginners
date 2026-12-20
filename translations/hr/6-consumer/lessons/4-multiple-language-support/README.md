# Podrška za više jezika

![Pregled ove lekcije u obliku sketchnotea](../../../../../translated_images/hr/lesson-24.4246968ed058510a.webp)

> Sketchnote autorice [Nitya Narasimhan](https://github.com/nitya). Kliknite sliku za prikaz veće verzije.

Ovaj video donosi pregled govornih usluga Azurea: pretvorbe govora u tekst i teksta u govor iz prethodnih lekcija, kao i prijevoda govora, teme obrađene u ovoj lekciji:

[![Prepoznavanje govora pomoću nekoliko redaka Pythona na Microsoft Buildu 2020.](https://img.youtube.com/vi/h6xbpMPSGEA/0.jpg)](https://www.youtube.com/watch?v=h6xbpMPSGEA)

> 🎥 Kliknite gornju sliku da biste pogledali videozapis

## Kviz prije predavanja

[Kviz prije predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/47)

## Uvod

U posljednje 3 lekcije naučili ste pretvarati govor u tekst, razumijevati jezik i pretvarati tekst u govor, a sve to pokreće umjetna inteligencija. Još jedno područje ljudske komunikacije u kojem umjetna inteligencija može pomoći jest prevođenje jezika – pretvaranje jednog jezika u drugi, primjerice engleskog u francuski.

U ovoj ćete lekciji naučiti kako pomoću umjetne inteligencije prevoditi tekst, što će vašem pametnom mjeraču vremena omogućiti interakciju s korisnicima na više jezika.

U ovoj ćemo lekciji obraditi:

* [Prevođenje teksta](#translate-text)
* [Usluge prevođenja](#translation-services)
* [Stvaranje resursa za prevoditelj](#create-a-translator-resource)
* [Podrška za više jezika u aplikacijama pomoću prijevoda](#support-multiple-languages-in-applications-with-translations)
* [Prevođenje teksta pomoću usluge umjetne inteligencije](#translate-text-using-an-ai-service)

> 🗑 Ovo je posljednja lekcija u ovom projektu pa nakon što završite ovu lekciju i zadatak, ne zaboravite ukloniti svoje usluge u oblaku. Te će vam usluge trebati za dovršetak zadatka, stoga ga najprije svakako dovršite.
>
> Ako su vam potrebne upute za to, pogledajte [vodič za čišćenje projekta](../../../clean-up.md) .

## Prevođenje teksta

Prevođenje teksta računalno je znanstveni problem koji se istražuje već više od 70 godina. Zahvaljujući napretku umjetne inteligencije i računalne snage, tek mu se sada približavamo rješenju koje je gotovo jednako dobro kao ljudski prevoditelji.

> 💁 Korijeni sežu još dalje u prošlost, do [Al-Kindija](https://wikipedia.org/wiki/Al-Kindi), arapskog kriptografa iz 9. stoljeća koji je razvio tehnike za prevođenje jezika

### Strojno prevođenje

Prevođenje teksta započelo je kao tehnologija poznata pod nazivom strojno prevođenje (MT), koja može prevoditi između različitih jezičnih parova. MT funkcionira tako da riječi na jednom jeziku zamjenjuje riječima na drugom te dodaje tehnike za odabir ispravnog načina prevođenja izraza ili dijelova rečenica kad doslovni prijevod riječ po riječ nema smisla.

> 🎓 Prevoditelji koji omogućuju prevođenje s jednog jezika na drugi podržavaju takozvane *jezične parove*. Različiti alati podržavaju različite jezične parove, a podrška možda nije potpuna. Primjerice, prevoditelj može podržavati englesko-španjolski i španjolsko-talijanski jezični par, ali ne i englesko-talijanski.

Primjerice, izraz „Hello world” može se s engleskog prevesti na francuski zamjenom riječi: „Bonjour” za „Hello” i „le monde” za „world”, čime se dobiva ispravan prijevod „Bonjour le monde”.

Zamjene ne funkcioniraju kad se u različitim jezicima ista stvar izražava na različite načine. Primjerice, engleska rečenica „My name is Jim” na francuski se prevodi kao „Je m'appelle Jim”, što doslovno znači „Zovem se Jim”. „Je” je francuski za „ja”, „moi” znači „mene”, no spaja se s glagolom jer on počinje samoglasnikom pa postaje „m'”. „Appelle” znači „zvati”, a „Jim” se ne prevodi jer je to ime, a ne riječ koja se može prevesti. Problem je i redoslijed riječi: jednostavnom zamjenom riječi u izrazu „Je m'appelle Jim” dobili bismo „Ja sebe zovem Jim”, s drukčijim redoslijedom riječi nego u engleskom.

> 💁 Neke se riječi nikad ne prevode – moje ime je Jim bez obzira na to kojim se jezikom netko služi da bi me predstavio. Pri prevođenju na jezike koji upotrebljavaju drukčija pisma ili različita slova za iste glasove, riječi se mogu *transliterirati*, odnosno mogu se odabrati slova ili znakovi koji daju odgovarajući glas kako bi zvučali jednako kao zadana riječ.

Idiomi također predstavljaju problem pri prevođenju. Riječ je o izrazima čije se značenje razlikuje od doslovnog tumačenja riječi. Primjerice, engleski idiom „I've got ants in my pants” doslovno ne znači da netko ima mrave u odjeći, nego da je nemiran. Kad biste ga preveli na njemački, zbunili biste slušatelja jer njemačka inačica glasi „Imam bumbare u stražnjici”.

> 💁 Različite regije donose dodatne složenosti. U idiomu „ants in your pants” riječ „pants” u američkom engleskom znači hlače, a u britanskom engleskom donje rublje.

✅ Ako govorite više jezika, pokušajte se sjetiti izraza koji se ne mogu izravno prevesti

Sustavi strojnog prevođenja oslanjaju se na velike baze pravila koja opisuju kako prevesti određene izraze i idiome te na statističke metode za odabir odgovarajućih prijevoda među mogućim opcijama. Te statističke metode koriste goleme baze tekstova koje su ljudi preveli na više jezika kako bi odabrale najvjerojatniji prijevod. Ta se tehnika naziva *statističko strojno prevođenje*. Neki od tih sustava koriste posredni prikaz jezika, pa se jedan jezik najprije prevodi na posredni jezik, a zatim s njega na drugi jezik. Tako dodavanje novih jezika zahtijeva prijevode na posredni jezik i s njega, a ne na sve ostale jezike i s njih.

### Neuronsko prevođenje

Neuronsko prevođenje koristi snagu umjetne inteligencije za prevođenje, pri čemu se cijele rečenice obično prevode pomoću jednog modela. Ti se modeli treniraju na golemim skupovima podataka koje su preveli ljudi, kao što su web-stranice, knjige i dokumentacija Ujedinjenih naroda.

Modeli neuronskog prevođenja obično su manji od modela strojnog prevođenja jer im nisu potrebne goleme baze izraza i idioma. Suvremene usluge umjetne inteligencije koje omogućuju prevođenje često kombiniraju više tehnika, odnosno statističko strojno i neuronsko prevođenje

Ne postoji prijevod jedan-na-jedan ni za jedan jezični par. Različiti modeli prevođenja daju neznatno drukčije rezultate, ovisno o podacima na kojima su trenirani. Prijevodi nisu uvijek simetrični: ako rečenicu prevedete s jednog jezika na drugi, a zatim je vratite na prvi jezik, rezultat može biti malo drukčija rečenica.

✅ Isprobajte različite mrežne prevoditelje, kao što su [Bing Translate](https://www.bing.com/translator), [Google Translate](https://translate.google.com), ili aplikaciju Apple Translate. Usporedite prijevode nekoliko rečenica. Pokušajte i prevesti tekst na jedan jezik, a zatim ga drugim prevoditeljem prevesti natrag.

## Usluge prevođenja

Postoji niz usluga umjetne inteligencije koje aplikacije mogu koristiti za prevođenje govora i teksta.

### Govorna usluga Cognitive Services

![Logotip govorne usluge](../../../../../translated_images/hr/azure-speech-logo.a1f08c4befb0159f.webp)

Govorna usluga koju upotrebljavate posljednjih nekoliko lekcija može prevoditi prepoznati govor. Pri prepoznavanju govora možete zatražiti ne samo tekst izgovoren na istom jeziku nego i njegov prijevod na druge jezike.

> 💁 To je dostupno samo putem SDK-a za govor; REST API nema ugrađene mogućnosti prevođenja.

### Usluga Translator u sklopu Cognitive Services

![Logotip usluge Translator](../../../../../translated_images/hr/azure-translator-logo.c6ed3a4a433edfd2.webp)

Usluga Translator namjenska je usluga za prevođenje teksta s jednog jezika na jedan ciljni jezik ili više njih. Osim prevođenja, podržava i širok raspon dodatnih značajki, uključujući prikrivanje vulgarnih izraza. Omogućuje vam i zadavanje određenog prijevoda za pojedinu riječ ili rečenicu, rad s pojmovima koje ne želite prevesti ili uporabu određenog dobro poznatog prijevoda.

Primjerice, pri prevođenju rečenice „I have a Raspberry Pi” na drugi jezik, primjerice francuski, naziv „Raspberry Pi” (koji se odnosi na jednopločno računalo) treba ostati nepromijenjen, a ne prevesti se. Tako se dobiva „J’ai un Raspberry Pi”, a ne „J’ai une pi aux framboises”.

## Stvaranje resursa za Translator

Za ovu ćete lekciju trebati resurs za Translator. Za prevođenje teksta upotrijebit ćete REST API.

### Zadatak – stvorite resurs za Translator

1. U terminalu ili naredbenom retku pokrenite sljedeću naredbu da biste stvorili resurs za Translator u svojoj `smart-timer` grupi resursa.

    ```sh
    az cognitiveservices account create --name smart-timer-translator \
                                        --resource-group smart-timer \
                                        --kind TextTranslation \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Zamijenite `<location>` lokacijom koju ste upotrijebili prilikom stvaranja grupe resursa.

1. Dohvatite ključ za uslugu Translator:

    ```sh
    az cognitiveservices account keys list --name smart-timer-translator \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Kopirajte jedan od ključeva.

## Podrška za više jezika u aplikacijama pomoću prijevoda

U idealnom bi svijetu vaša aplikacija trebala razumjeti što više različitih jezika – od prepoznavanja govora i razumijevanja jezika do odgovaranja govorom. Za to je potrebno mnogo rada, pa usluge prevođenja mogu skratiti vrijeme potrebno za isporuku aplikacije.

![Arhitektura pametnog mjerača vremena koji prevodi s japanskog na engleski, obrađuje tekst na engleskom pa ga prevodi natrag na japanski](../../../../../translated_images/hr/translated-smart-timer.08ac20057fdc5c37.webp)

Zamislite da izrađujete pametni mjerač vremena koji u cijelom procesu upotrebljava engleski: razumije izgovoreni engleski i pretvara ga u tekst, razumijevanje jezika obavlja na engleskom, sastavlja odgovore na engleskom i odgovara govorom na engleskom. Ako želite dodati podršku za japanski, možete početi prevođenjem izgovorenog japanskog u engleski tekst, a zatim zadržati ostatak aplikacije nepromijenjenim i prevesti tekst odgovora na japanski prije nego što ga izgovorite. Tako možete brzo dodati podršku za japanski, a poslije proširiti aplikaciju na potpunu podršku za japanski od početka do kraja.

> 💁 Nedostatak oslanjanja na strojno prevođenje jest to što se jezici i kulture razlikuju u načinu izražavanja istih stvari, pa prijevod možda neće odgovarati izrazu koji očekujete.

Strojno prevođenje otvara i nove mogućnosti za aplikacije i uređaje koji mogu prevoditi sadržaj koji stvaraju korisnici čim ga oni stvore. U znanstvenoj fantastici često se pojavljuju „univerzalni prevoditelji”, uređaji koji mogu prevoditi s vanzemaljskih jezika (na uobičajeni) američki engleski. Ti su uređaji više znanstvena činjenica nego znanstvena fantastika, ako zanemarimo vanzemaljski dio. Već postoje aplikacije i uređaji koji omogućuju prevođenje govora i pisanog teksta u stvarnom vremenu kombinacijom govornih usluga i usluga prevođenja.

Jedan je primjer aplikacija za mobitel [Microsoft Translator](https://www.microsoft.com/translator/apps/?WT.mc_id=academic-17441-jabenn) , prikazana u ovom videozapisu:

[![Prikaz rada značajke Microsoft Translator Live](https://img.youtube.com/vi/16yAGeP2FuM/0.jpg)](https://www.youtube.com/watch?v=16yAGeP2FuM)

> 🎥 Kliknite gornju sliku da biste pogledali videozapis

Zamislite da vam je takav uređaj dostupan, osobito tijekom putovanja ili u razgovoru s ljudima čiji jezik ne poznajete. Automatski uređaji za prevođenje u zračnim lukama ili bolnicama znatno bi poboljšali pristupačnost.

✅ Istražite: Postoje li komercijalno dostupni IoT uređaji za prevođenje? A što je s mogućnostima prevođenja ugrađenima u pametne uređaje?

> 👽 Iako ne postoje pravi univerzalni prevoditelji koji nam omogućuju razgovor s vanzemaljcima, [Microsoft Translator podržava klingonski](https://www.microsoft.com/translator/blog/2013/05/14/announcing-klingon-for-bing-translator/?WT.mc_id=academic-17441-jabenn). Qapla’!

## Prevođenje teksta pomoću usluge umjetne inteligencije

Uslugu umjetne inteligencije možete upotrijebiti za dodavanje mogućnosti prevođenja svom pametnom mjeraču vremena.

### Zadatak – prevedite tekst pomoću usluge umjetne inteligencije

Pratite odgovarajući vodič za prevođenje teksta na svom IoT uređaju:

* [Arduino – Wio Terminal](wio-terminal-translate-speech.md)
* [Jednopločno računalo – Raspberry Pi](pi-translate-speech.md)
* [Jednopločno računalo – virtualni uređaj](virtual-device-translate-speech.md)

---

## 🚀 Izazov

Kako strojno prevođenje može koristiti drugim IoT aplikacijama, a ne samo pametnim uređajima? Razmislite o različitim načinima na koje prijevodi mogu pomoći, ne samo pri prevođenju govora nego i teksta.

## Kviz nakon predavanja

[Kviz nakon predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/48)

## Ponavljanje i samostalno učenje

* Pročitajte više o strojnom prevođenju na stranici [o strojnom prevođenju na Wikipediji](https://wikipedia.org/wiki/Machine_translation)
* Pročitajte više o neuronskom strojnom prevođenju na stranici [o neuronskom strojnom prevođenju na Wikipediji](https://wikipedia.org/wiki/Neural_machine_translation)
* Popis podržanih jezika govornih usluga Microsofta potražite u dokumentaciji [o jezičnoj i glasovnoj podršci govorne usluge na Microsoft Docsu](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn)

## Zadatak

[Izradite univerzalni prevoditelj](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->