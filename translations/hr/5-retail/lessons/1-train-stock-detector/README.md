# Izradite detektor zaliha

![Sketchnote s pregledom ove lekcije](../../../../../translated_images/hr/lesson-19.cf6973cecadf080c.webp)

> Sketchnote izradio/la [Nitya Narasimhan](https://github.com/nitya). Kliknite sliku za veći prikaz.

Ovaj video donosi pregled usluge Object Detection u Azure Custom Visionu, koja će biti obrađena u ovoj lekciji.

[![Custom Vision 2 – jednostavno otkrivanje objekata | The Xamarin Show](https://img.youtube.com/vi/wtTYSyBUpFc/0.jpg)](https://www.youtube.com/watch?v=wtTYSyBUpFc)

> 🎥 Kliknite sliku iznad da biste pogledali videozapis

## Kviz prije predavanja

[Kviz prije predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/37)

## Uvod

U prethodnom projektu upotrijebili ste umjetnu inteligenciju za treniranje klasifikatora slika – modela koji može odrediti sadrži li slika nešto, primjerice zrelo ili nezrelo voće. Druga vrsta modela umjetne inteligencije koja se može upotrebljavati sa slikama jest detekcija objekata. Ti modeli ne klasificiraju sliku prema oznakama, nego se treniraju za prepoznavanje objekata i njihovo pronalaženje na slikama. Ne otkrivaju samo je li objekt prisutan na slici, već i gdje se nalazi. To vam omogućuje brojanje objekata na slikama.

U ovoj ćete lekciji naučiti o detekciji objekata, uključujući načine njezine primjene u maloprodaji. Naučit ćete i kako trenirati detektor objekata u oblaku.

U ovoj ćemo lekciji obraditi:

* [Detekciju objekata](#object-detection)
* [Primjenu detekcije objekata u maloprodaji](#use-object-detection-in-retail)
* [Treniranje detektora objekata](#train-an-object-detector)
* [Testiranje detektora objekata](#test-your-object-detector)
* [Ponovno treniranje detektora objekata](#retrain-your-object-detector)

## Detekcija objekata

Detekcija objekata podrazumijeva otkrivanje objekata na slikama pomoću umjetne inteligencije. Za razliku od klasifikatora slika koji ste trenirali u prethodnom projektu, detekcija objekata ne predviđa najbolju oznaku za sliku u cjelini, nego pronalazi jedan objekt ili više njih na slici.

### Detekcija objekata i klasifikacija slika

Klasifikacija slika podrazumijeva klasificiranje slike u cjelini – odnosno procjenu vjerojatnosti da cijela slika odgovara svakoj od oznaka. Dobivate vjerojatnosti za svaku oznaku upotrijebljenu za treniranje modela.

![Klasifikacija slika indijskih oraščića i pirea od rajčice](../../../../../translated_images/hr/image-classifier-cashews-tomato.bc2e16ab8f05cf9a.webp)

U prethodnom primjeru dvije su slike klasificirane pomoću modela treniranog za klasificiranje posuda indijskih oraščića ili konzervi pirea od rajčice. Na prvoj je slici posuda indijskih oraščića, a klasifikator slika dao je dva rezultata:

| Oznaka            | Vjerojatnost |
| -------------- | ----------: |
| `cashew nuts`  | 98.4%       |
| `tomato paste` | 1.6%        |

Na drugoj je slici konzerva pirea od rajčice, a rezultati su:

| Oznaka            | Vjerojatnost |
| -------------- | ----------: |
| `cashew nuts`  | 0.7%        |
| `tomato paste` | 99.3%       |

Te biste vrijednosti mogli upotrijebiti s postotnim pragom za predviđanje sadržaja slike. No što ako slika sadrži više konzervi pirea od rajčice ili i indijske oraščiće i pire od rajčice? Rezultati vam vjerojatno ne bi dali ono što želite. Tu na scenu stupa detekcija objekata.

Detekcija objekata podrazumijeva treniranje modela za prepoznavanje objekata. Umjesto da mu dajete slike s objektom i govorite da svaka slika pripada jednoj ili drugoj oznaci, označite dio slike koji sadrži određeni objekt i dodijelite mu oznaku. Na slici možete označiti jedan ili više objekata. Tako model uči kako sam objekt izgleda, a ne samo kako izgledaju slike koje ga sadrže.

Kad ga zatim upotrijebite za predviđanje na slikama, umjesto popisa oznaka i postotaka dobit ćete popis otkrivenih objekata s njihovim graničnim okvirima i vjerojatnošću da objekt odgovara dodijeljenoj oznaci.

> 🎓 *Granični okviri* okviri su oko objekta.

![Detekcija indijskih oraščića i pirea od rajčice](../../../../../translated_images/hr/object-detector-cashews-tomato.1af7c26686b4db0e.webp)

Slika iznad sadrži i posudu indijskih oraščića i tri konzerve pirea od rajčice. Detektor objekata otkrio je indijske oraščiće te vratio granični okvir koji ih obuhvaća i postotnu vjerojatnost da granični okvir sadrži taj objekt, koja u ovom slučaju iznosi 97,6 %. Detektor objekata otkrio je i tri konzerve pirea od rajčice te prikazuje tri zasebna granična okvira, po jedan za svaku otkrivenu konzervu. Za svaki od njih prikazuje se postotna vjerojatnost da granični okvir sadrži konzervu pirea od rajčice.

✅ Razmislite o nekoliko različitih situacija u kojima biste mogli upotrijebiti modele umjetne inteligencije za rad sa slikama. Za koje bi bila potrebna klasifikacija, a za koje detekcija objekata?

### Kako funkcionira detekcija objekata

Detekcija objekata upotrebljava složene modele strojnog učenja. Ti modeli dijele sliku na više ćelija, a zatim provjeravaju nalazi li se središte graničnog okvira u središtu slike koja odgovara nekoj od slika upotrijebljenih za treniranje modela. To možete zamisliti kao pokretanje klasifikatora slika na različitim dijelovima slike radi traženja podudaranja.

> 💁 Ovo je veliko pojednostavljenje. Postoji mnogo tehnika za detekciju objekata, a više o njima možete pročitati na stranici [Detekcija objekata na Wikipediji](https://wikipedia.org/wiki/Object_detection).

Postoji niz različitih modela koji mogu obavljati detekciju objekata. Jedan posebno poznat model je [YOLO (You only look once)](https://pjreddie.com/darknet/yolo/), koji je iznimno brz i može otkriti 20 različitih klasa objekata, primjerice ljude, pse, boce i automobile.

✅ Pročitajte više o modelu YOLO na stranici [pjreddie.com/darknet/yolo/](https://pjreddie.com/darknet/yolo/)

Modeli za detekciju objekata mogu se ponovno trenirati pomoću prijenosnog učenja kako bi otkrivali prilagođene objekte.

## Primjena detekcije objekata u maloprodaji

Detekcija objekata ima brojne primjene u maloprodaji. Neke od njih su:

* **Provjera i brojanje zaliha** – prepoznavanje kad na policama ponestaje zaliha. Ako je zaliha premalo, osoblju ili robotima mogu se poslati obavijesti da nadopune police.
* **otkrivanje maski** – u trgovinama u kojima se tijekom javnozdravstvenih događaja primjenjuju pravila o nošenju maski, detekcija objekata može prepoznati osobe s maskama i bez njih.
* **Automatizirana naplata** – otkrivanje artikala koje kupci uzimaju s polica u automatiziranim trgovinama i odgovarajuća naplata.
* **Otkrivanje opasnosti** – prepoznavanje razbijenih predmeta na podu ili prolivenih tekućina te obavještavanje ekipa za čišćenje.

✅ Istražite: Koje se još mogućnosti primjene detekcije objekata mogu koristiti u maloprodaji?

## Treniranje detektora objekata

Detektor objekata možete trenirati pomoću usluge Custom Vision, na sličan način na koji ste trenirali klasifikator slika.

### Zadatak – izradite detektor objekata

1. Izradite grupu resursa za ovaj projekt pod nazivom `stock-detector`

1. Izradite besplatan resurs za treniranje u Custom Visionu i besplatan resurs za predviđanje u Custom Visionu u `stock-detector` grupi resursa. Nazovite ih `stock-detector-training` i `stock-detector-prediction`.

    > 💁 Možete imati samo po jedan besplatan resurs za treniranje i predviđanje, stoga očistite projekt iz prethodnih lekcija.

    > ⚠️ Ako je potrebno, pogledajte [upute za izradu resursa za treniranje i predviđanje iz projekta 4, lekcije 1](../../../4-manufacturing/lessons/1-train-fruit-detector/README.md#task---create-a-cognitive-services-resource).

1. Otvorite portal Custom Vision na adresi [CustomVision.ai](https://customvision.ai)i prijavite se Microsoftovim računom koji ste upotrijebili za svoj račun za Azure.

1. Slijedite odjeljak [Create a new Project u vodiču za brzi početak rada Build an object detector u dokumentaciji Microsofta](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#create-a-new-project) kako biste izradili novi projekt u Custom Visionu. Korisničko sučelje može se promijeniti, a ova je dokumentacija uvijek najnoviji referentni izvor.

    Nazovite projekt `stock-detector`.

    Prilikom izrade projekta obavezno upotrijebite `stock-detector-training` resurs koji ste prethodno izradili. Odaberite vrstu projekta *Object Detection* i domenu *Products on Shelves* .

    ![Postavke projekta Custom Vision s nazivom fruit-quality-detector, bez opisa, s resursom fruit-quality-detector-training, vrstom projekta classification, vrstom klasifikacije multi class i domenom food](../../../../../translated_images/hr/custom-vision-create-object-detector-project.32d4fb9aa8e7e737.webp)

    ✅ Domena products on shelves posebno je namijenjena otkrivanju zaliha na policama trgovina. Više o različitim domenama pročitajte u dokumentaciji [Select a domain u dokumentaciji Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/select-domain?WT.mc_id=academic-17441-jabenn#object-detection)

✅ Istražite korisničko sučelje Custom Visiona za svoj detektor objekata.

### Zadatak – trenirajte detektor objekata

Za treniranje modela trebat će vam skup slika koje sadrže objekte koje želite otkrivati.

1. Prikupite slike koje sadrže objekt koji želite otkrivati. Trebat će vam najmanje 15 slika svakog objekta snimljenih iz različitih kutova i pri različitim uvjetima osvjetljenja, no što ih je više, to bolje. Ovaj detektor objekata upotrebljava domenu *Products on shelves* , stoga objekte pokušajte postaviti kao da se nalaze na polici u trgovini. Trebat će vam i nekoliko slika za testiranje modela. Ako otkrivate više od jednog objekta, pripremite slike za testiranje koje sadrže sve te objekte.

    > 💁 Slike s više različitih objekata ubrajaju se u minimalnih 15 slika za svaki objekt koji se na njima nalazi.

    Slike trebaju biti u formatu PNG ili JPEG i manje od 6 MB. Ako ih, primjerice, snimite iPhoneom, možda će biti u formatu HEIC visoke razlučivosti pa ćete ih morati pretvoriti i možda smanjiti. Što više slika, to bolje. Trebali biste imati sličan broj zrelih i nezrelih plodova.

    Model je namijenjen proizvodima na policama, stoga pokušajte snimati objekte na policama.

    Primjere slika koje možete upotrijebiti pronaći ćete u mapi [images](../../../../../5-retail/lessons/1-train-stock-detector/images) s indijskim oraščićima i pireom od rajčice.

1. Slijedite odjeljak [Upload and tag images u vodiču za brzi početak rada Build an object detector u dokumentaciji Microsofta](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) kako biste prenijeli slike za treniranje. Izradite odgovarajuće oznake ovisno o vrstama objekata koje želite otkrivati.

    ![Dijaloški okviri za prijenos slika zrelih i nezrelih banana](../../../../../translated_images/hr/image-upload-object-detector.77c7892c3093cb59.webp)

    Pri crtanju graničnih okvira oko objekata neka budu što uže priljubljeni uz objekt. Ocrtavanje svih slika može potrajati, no alat će prepoznati gdje se, po njegovu mišljenju, nalaze granični okviri i tako ubrzati postupak.

    ![Označavanje pirea od rajčice](../../../../../translated_images/hr/object-detector-tag-tomato-paste.f47c362fb0f0eb58.webp)

    > 💁 Ako za svaki objekt imate više od 15 slika, nakon prvih 15 možete trenirati model, a zatim upotrijebiti značajku **Suggested tags** Ona će upotrijebiti istrenirani model za otkrivanje objekata na neoznačenim slikama. Zatim možete potvrditi otkrivene objekte ili ih odbaciti i ponovno nacrtati granične okvire. To vam može uštedjeti *mnogo* vremena.

1. Slijedite odjeljak [Train the detector u vodiču za brzi početak rada Build an object detector u dokumentaciji Microsofta](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#train-the-detector) kako biste trenirali detektor objekata na označenim slikama.

    Moći ćete odabrati vrstu treniranja. Odaberite **Quick Training**.

Detektor objekata zatim će se trenirati. Dovršetak treniranja potrajat će nekoliko minuta.

## Testiranje detektora objekata

Nakon što se detektor objekata istrenira, možete ga testirati tako da mu zadate nove slike na kojima će tražiti objekte.

### Zadatak – testirajte detektor objekata

1. Upotrijebite gumb **Quick Test** za prijenos slika za testiranje i provjeru jesu li objekti otkriveni. Upotrijebite slike za testiranje koje ste prethodno izradili, a ne one koje ste upotrijebili za treniranje.

    ![Otkrivene su 3 konzerve pirea od rajčice s vjerojatnostima od 38 %, 35,5 % i 34,6 %](../../../../../translated_images/hr/object-detector-detected-tomato-paste.52656fe87af4c37b.webp)

1. Isprobajte sve dostupne slike za testiranje i promatrajte vjerojatnosti.

## Ponovno treniranje detektora objekata

Pri testiranju detektor objekata možda neće dati očekivane rezultate, baš kao ni klasifikatori slika u prethodnom projektu. Detektor objekata možete poboljšati ponovnim treniranjem na slikama na kojima griješi.

Svaki put kad predviđate pomoću mogućnosti brzog testiranja, slika i rezultati pohranjuju se. Te slike možete upotrijebiti za ponovno treniranje modela.

1. Upotrijebite karticu **Predictions** kako biste pronašli slike koje ste upotrijebili za testiranje

1. Potvrdite točne detekcije, izbrišite netočne i dodajte sve objekte koji nedostaju.

1. Ponovno istrenirajte i testirajte model.

---

## 🚀 Izazov

Što bi se dogodilo kad biste upotrijebili detektor objekata na artiklima sličnog izgleda, primjerice konzervama pirea od rajčice i sjeckanih rajčica iste robne marke?

Ako imate artikle sličnog izgleda, isprobajte to tako da u detektor objekata dodate njihove slike.

## Kviz nakon predavanja

[Kviz nakon predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/38)

## Ponavljanje i samostalno učenje

* Tijekom treniranja detektora objekata vidjeli ste vrijednosti za *Preciznost*, *Odziv*, i *mAP* koje ocjenjuju izrađeni model. Saznajte više o tim vrijednostima u odjeljku [Evaluate the detector u vodiču za brzi početak rada Build an object detector u dokumentaciji Microsofta](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#evaluate-the-detector)
* Više o detekciji objekata pročitajte na stranici [Detekcija objekata na Wikipediji](https://wikipedia.org/wiki/Object_detection)

## Zadatak

[Usporedite domene](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->