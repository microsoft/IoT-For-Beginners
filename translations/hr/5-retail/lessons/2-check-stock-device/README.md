# Provjera zaliha s IoT uređaja

![Pregled ove lekcije u obliku sketchnotea](../../../../../translated_images/hr/lesson-20.0211df9551a8abb3.webp)

> Sketchnote izradio/la [Nitya Narasimhan](https://github.com/nitya). Kliknite sliku za prikaz veće verzije.

## Kviz prije predavanja

[Kviz prije predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/39)

## Uvod

U prethodnoj ste lekciji naučili o različitim primjenama otkrivanja objekata u maloprodaji. Naučili ste i kako istrenirati detektor objekata za prepoznavanje zaliha. U ovoj ćete lekciji naučiti kako pomoću detektora objekata s IoT uređaja brojiti zalihe.

U ovoj ćemo lekciji obraditi sljedeće teme:

* [Brojanje zaliha](#stock-counting)
* [Pozivanje detektora objekata s IoT uređaja](#call-your-object-detector-from-your-iot-device)
* [Granični okviri](#bounding-boxes)
* [Ponovno treniranje modela](#retrain-the-model)
* [Brojanje zaliha](#count-stock)

> 🗑 Ovo je posljednja lekcija u ovom projektu, stoga nakon dovršetka lekcije i zadatka nemojte zaboraviti očistiti svoje usluge u oblaku. Te će vam usluge trebati za dovršetak zadatka, pa ga najprije dovršite.
>
> Po potrebi pogledajte vodič [za čišćenje projekta](../../../clean-up.md) s uputama o tome kako to učiniti.

## Brojanje zaliha

Detektori objekata mogu se upotrebljavati za provjeru zaliha, bilo brojenjem zaliha ili provjerom nalaze li se zalihe na predviđenome mjestu. IoT uređaji s kamerama mogu se postaviti po cijeloj trgovini radi praćenja zaliha, počevši od područja na kojima je važno nadopunjavati artikle, primjerice mjesta na kojima se nalaze male količine artikala visoke vrijednosti.

Primjerice, ako je kamera usmjerena prema nizu polica na koje stane 8 limenki koncentrata rajčice, a detektor objekata prepozna samo 7 limenki, jedna nedostaje i potrebno ju je nadopuniti.

![7 limenki koncentrata rajčice na polici, 4 u gornjem redu, 3 na vrhu](../../../../../translated_images/hr/stock-7-cans-tomato-paste.f86059cc573d7bec.webp)

Na gornjoj slici detektor objekata prepoznao je 7 limenki koncentrata rajčice na polici na koju stane 8 limenki. IoT uređaj može poslati obavijest o potrebi za nadopunom zaliha, ali može čak naznačiti i mjesto na kojem nedostaje artikl — važan podatak ako za nadopunjavanje polica upotrebljavate robote.

> 💁 Ovisno o trgovini i popularnosti artikla, vjerojatno ne bi bilo potrebno nadopunjavati zalihe ako nedostaje samo 1 limenka. Trebali biste izraditi algoritam koji određuje kada treba nadopuniti zalihe na temelju vaših proizvoda, kupaca i drugih kriterija.

✅ U kojim biste još scenarijima mogli kombinirati otkrivanje objekata i robote?

Ponekad se na policama mogu naći pogrešni artikli. To se može dogoditi zbog ljudske pogreške pri nadopunjavanju zaliha ili zato što se kupac predomislio i vratio artikl na prvo slobodno mjesto. Ako je riječ o trajnom proizvodu, primjerice konzerviranoj hrani, to je samo neugodnost. No ako je riječ o kvarljivom proizvodu, primjerice smrznutoj ili rashlađenoj robi, proizvod se možda više neće moći prodati jer možda neće biti moguće utvrditi koliko je dugo bio izvan zamrzivača.

Otkrivanje objekata može se upotrijebiti za prepoznavanje neočekivanih artikala te ponovno upozoriti osobu ili robota da vrati artikl čim ga otkrije.

![Zalutala limenka kukuruza šećerca na polici s koncentratom rajčice](../../../../../translated_images/hr/stock-rogue-corn.be1f3ada8c457854.webp)

Na gornjoj slici limenka kukuruza šećerca stavljena je na policu pokraj koncentrata rajčice. Detektor objekata to je prepoznao, pa IoT uređaj može obavijestiti osobu ili robota da vrati limenku na njezino ispravno mjesto.

## Pozivanje detektora objekata s IoT uređaja

Detektor objekata koji ste istrenirali u prethodnoj lekciji može se pozvati s vašeg IoT uređaja.

### Zadatak – objavite iteraciju detektora objekata

Iteracije se objavljuju na portalu Custom Vision.

1. Otvorite portal Custom Vision na adresi [CustomVision.ai](https://customvision.ai) i prijavite se ako već niste prijavljeni. Zatim otvorite svoj `stock-detector` projekt.

1. Odaberite karticu **Učinkovitost** među mogućnostima pri vrhu

1. Odaberite najnoviju iteraciju s popisa *Iteracije* sa strane

1. Odaberite gumb **Objavi** za iteraciju

    ![Gumb Objavi](../../../../../translated_images/hr/custom-vision-object-detector-publish-button.34ee379fc650ccb9.webp)

1. U dijaloškom okviru *Objavi model* postavite *Resurs za predviđanje* na `stock-detector-prediction` resurs koji ste izradili u prethodnoj lekciji. Ostavite naziv nepromijenjen `Iteration2`, a zatim odaberite gumb **Objavi** .

1. Nakon objave odaberite gumb **URL predviđanja** . Prikazat će se pojedinosti API-ja za predviđanje, koje će vam trebati da biste pozvali model s IoT uređaja. Donji je odjeljak označen kao *Ako imate slikovnu datoteku*, i to su pojedinosti koje želite. Kopirajte prikazani URL, koji će izgledati otprilike ovako:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/detect/iterations/Iteration2/image
    ```

    Pri čemu će `<location>` biti lokacija koju ste odabrali prilikom stvaranja resursa Custom Vision, a `<id>` će biti dugi ID sastavljen od slova i brojeva.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/hr/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Kada objavite novu iteraciju, ona će imati drukčiji naziv. Kako biste, po vašem mišljenju, promijenili iteraciju koju upotrebljava IoT uređaj?

### Zadatak – pozovite detektor objekata s IoT uređaja

Slijedite odgovarajući vodič u nastavku da biste upotrijebili detektor objekata s IoT uređaja:

* [Arduino – Wio Terminal](wio-terminal-object-detector.md)
* [Jednoplčano računalo – Raspberry Pi/Virtualni uređaj](single-board-computer-object-detector.md)

## Granični okviri

Kada upotrebljavate detektor objekata, dobivate prepoznate objekte s njihovim oznakama i vjerojatnostima, ali i granične okvire objekata. Oni određuju gdje je detektor objekata prepoznao objekt uz navedenu vjerojatnost.

> 💁 Granični okvir jest okvir koji određuje područje koje sadrži prepoznati objekt, odnosno granice objekta.

Rezultati predviđanja na kartici **Predviđanja** u aplikaciji Custom Vision prikazuju granične okvire nacrtane na slici koja je poslana na predviđanje.

![4 limenke koncentrata rajčice na polici, s predviđanjima za 4 prepoznavanja: 35,8 %, 33,5 %, 25,7 % i 16,6 %](../../../../../translated_images/hr/custom-vision-stock-prediction.942266ab1bcca341.webp)

Na gornjoj slici prepoznate su 4 limenke koncentrata rajčice. U rezultatima je preko svakog prepoznatog objekta iscrtan crveni kvadrat koji označava granični okvir objekta na slici.

✅ Otvorite predviđanja u aplikaciji Custom Vision i pregledajte granične okvire.

Granični okviri određeni su s pomoću 4 vrijednosti – vrha, lijeve strane, visine i širine. Te su vrijednosti na ljestvici od 0 do 1 i predstavljaju položaje kao postotak veličine slike. Ishodište (položaj 0,0) nalazi se u gornjem lijevom kutu slike, pa vrijednost za vrh označava udaljenost od vrha, a donji rub graničnog okvira nalazi se na vrijednosti vrha uvećanoj za visinu.

![Granični okvir oko limenke koncentrata rajčice](../../../../../translated_images/hr/bounding-box.1420a7ea0d3d15f7.webp)

Gornja je slika široka 600 piksela i visoka 800 piksela. Granični okvir počinje 320 piksela od vrha, što daje koordinatu vrha 0,4 (800 x 0,4 = 320). Slijeva granični okvir počinje 240 piksela od ruba, što daje koordinatu lijeve strane 0,4 (600 x 0,4 = 240). Visina graničnog okvira iznosi 240 piksela, što daje vrijednost visine 0,3 (800 x 0,3 = 240). Širina graničnog okvira iznosi 120 piksela, što daje vrijednost širine 0,2 (600 x 0,2 = 120).

| Koordinata | Vrijednost |
| ---------- | ----: |
| Vrh        | 0.4   |
| Lijeva strana       | 0.4   |
| Visina     | 0.3   |
| Širina      | 0.2   |

Upotreba postotnih vrijednosti od 0 do 1 znači da granični okvir počinje na 0,4 širine i 0,4 visine slike, bez obzira na njezinu veličinu, a zauzima 0,3 njezine visine i 0,2 njezine širine.

Granične okvire možete kombinirati s vjerojatnostima kako biste procijenili točnost prepoznavanja. Detektor objekata može, primjerice, prepoznati više preklapajućih objekata, kao kad prepozna jednu limenku unutar druge. Vaš bi kod mogao pregledati granične okvire, utvrditi da je to nemoguće i zanemariti objekte koji se znatno preklapaju s drugima.

![Dva granična okvira koja se preklapaju preko limenke koncentrata rajčice](../../../../../translated_images/hr/overlap-object-detection.d431e03cae75072a.webp)

U gornjem primjeru jedan granični okvir označava predviđenu limenku koncentrata rajčice s vjerojatnošću od 78,3 %. Drugi je granični okvir nešto manji i nalazi se unutar prvog, a vjerojatnost mu je 64,3 %. Vaš kod može provjeriti granične okvire, utvrditi da se potpuno preklapaju i zanemariti okvir s manjom vjerojatnošću jer jedna limenka ne može biti unutar druge.

✅ Možete li se sjetiti situacije u kojoj je opravdano prepoznati jedan objekt unutar drugoga?

## Ponovno treniranje modela

Kao i kod klasifikatora slika, model možete ponovno trenirati pomoću podataka prikupljenih IoT uređajem. Upotreba tih podataka iz stvarnog svijeta osigurat će da model dobro radi na vašem IoT uređaju.

Za razliku od klasifikatora slika, ne možete samo označiti sliku. Umjesto toga, trebate pregledati svaki granični okvir koji je model prepoznao. Ako okvir obuhvaća pogrešan objekt, treba ga izbrisati; ako je na pogrešnome mjestu, treba ga prilagoditi.

### Zadatak – ponovno istrenirajte model

1. Provjerite jeste li IoT uređajem snimili raznovrsne slike.

1. Na kartici **Predviđanja** odaberite sliku. Vidjet ćete crvene okvire koji označavaju granične okvire prepoznatih objekata.

1. Pregledajte svaki granični okvir. Najprije ga odaberite i prikazat će se skočni prozor s oznakom. Po potrebi prilagodite veličinu pomoću ručica na kutovima graničnog okvira. Ako je oznaka pogrešna, uklonite je gumbom **X** i dodajte ispravnu oznaku. Ako granični okvir ne sadrži objekt, izbrišite ga gumbom koša za smeće.

1. Kada završite, zatvorite uređivač i slika će se premjestiti s kartice **Predviđanja** na karticu **Slike za treniranje** . Ponovite postupak za sva predviđanja.

1. Gumbom **Treniraj** ponovno istrenirajte model. Nakon treniranja objavite iteraciju i ažurirajte IoT uređaj tako da upotrebljava URL nove iteracije.

1. Ponovno implementirajte kod i testirajte IoT uređaj.

## Brojanje zaliha

Kombinacijom broja prepoznatih objekata i graničnih okvira možete brojiti zalihe na polici.

### Zadatak – brojanje zaliha

Slijedite odgovarajući vodič u nastavku kako biste brojali zalihe pomoću rezultata detektora objekata s IoT uređaja:

* [Arduino – Wio Terminal](wio-terminal-count-stock.md)
* [Jednoplčano računalo – Raspberry Pi/Virtualni uređaj](single-board-computer-count-stock.md)

---

## 🚀 Izazov

Možete li prepoznati pogrešne zalihe? Istrenirajte model na više objekata, a zatim ažurirajte aplikaciju tako da vas upozori ako prepozna pogrešnu zalihu.

Možete otići i korak dalje te prepoznavati zalihe smještene jedna pokraj druge na istoj polici i utvrditi je li nešto stavljeno na pogrešno mjesto tako da definirate granice za granične okvire.

## Kviz nakon predavanja

[Kviz nakon predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/40)

## Pregled i samostalno učenje

* Saznajte više o arhitekturi cjelovitog sustava za otkrivanje zaliha u vodiču za obrazac [Otkrivanje nedostupnih zaliha na rubu mreže na Microsoftovim dokumentima](https://docs.microsoft.com/hybrid/app-solutions/pattern-out-of-stock-at-edge?WT.mc_id=academic-17441-jabenn)
* Pogledajte i druge načine izrade cjelovitih maloprodajnih rješenja kombiniranjem raznih IoT usluga i usluga u oblaku u ovom [Maloprodajno rješenje iznutra – praktični prikaz! videozapisu na YouTubeu](https://www.youtube.com/watch?v=m3Pc300x2Mw).

## Zadatak

[Upotrijebite detektor objekata na rubu mreže](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->