# Uvježbajte detektor kvalitete voća

![Pregled ove lekcije u obliku sketchnotea](../../../../../translated_images/hr/lesson-15.843d21afdc6fb2bb.webp)

> Sketchnote izradio/la [Nitya Narasimhan](https://github.com/nitya). Kliknite sliku za prikaz veće verzije.

Ovaj video daje pregled usluge Azure Custom Vision, o kojoj će biti riječi u ovoj lekciji.

[![Custom Vision – strojno učenje na jednostavan način | Emisija Xamarin](https://img.youtube.com/vi/TETcDLJlWR4/0.jpg)](https://www.youtube.com/watch?v=TETcDLJlWR4)

> 🎥 Kliknite sliku iznad da biste pogledali videozapis

## Kviz prije lekcije

[Kviz prije lekcije](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/29)

## Uvod

Nedavni uspon umjetne inteligencije (UI) i strojnog učenja (SU) današnjim razvojnim inženjerima pruža širok raspon mogućnosti. Modele strojnog učenja moguće je uvježbati za prepoznavanje različitih stvari na slikama, uključujući nezrelo voće, a to se može upotrijebiti u IoT uređajima za razvrstavanje plodova tijekom berbe ili njihove obrade u tvornicama i skladištima.

U ovoj ćete lekciji učiti o klasifikaciji slika – upotrebi modela strojnog učenja za razlikovanje slika različitih stvari. Naučit ćete uvježbati klasifikator slika za razlikovanje dobrog i lošeg voća, bilo da je ono nedozrelo, prezrelo, natučeno ili pokvareno.

U ovoj ćemo lekciji obraditi:

* [Razvrstavanje hrane pomoću UI-ja i strojnog učenja](#using-ai-and-ml-to-sort-food)
* [Klasifikaciju slika pomoću strojnog učenja](#image-classification-via-machine-learning)
* [Uvježbavanje klasifikatora slika](#train-an-image-classifier)
* [Testiranje klasifikatora slika](#test-your-image-classifier)
* [Ponovno uvježbavanje klasifikatora slika](#retrain-your-image-classifier)

## Razvrstavanje hrane pomoću UI-ja i strojnog učenja

Prehranjivanje svjetskog stanovništva teško je, osobito po cijeni koja hranu čini pristupačnom svima. Jedan od najvećih troškova jest radna snaga, pa se poljoprivrednici sve više okreću automatizaciji i alatima kao što je IoT kako bi smanjili troškove rada. Ručna berba zahtijeva mnogo rada (i često je iznimno naporna), pa je zamjenjuju strojevi, osobito u bogatijim zemljama. Iako se strojnom berbom štedi novac, postoji i nedostatak – hranu je teže razvrstavati tijekom berbe.

Ne dozrijevaju svi usjevi ravnomjerno. Rajčice, primjerice, na biljci mogu imati još zelenih plodova kada je većina spremna za berbu. Iako je šteta ubrati ih prerano, poljoprivredniku je jeftinije i jednostavnije strojno ubrati sve plodove, a nezrele potom odbaciti.

✅ Pogledajte različito voće ili povrće koje raste na obližnjim poljima ili u vašem vrtu, ili ono u trgovinama. Jesu li svi plodovi jednako zreli ili primjećujete razlike?

Razvoj automatizirane berbe premjestio je razvrstavanje plodova s mjesta berbe u tvornice. Hrana bi putovala dugim pokretnim trakama, a timovi bi ljudi pregledavali plodove i uklanjali sve što ne zadovoljava tražene standarde kvalitete. Zahvaljujući strojevima berba je bila jeftinija, ali ručno razvrstavanje hrane i dalje je stvaralo trošak.

![Ako se prepozna crvena rajčica, nastavlja put bez zastoja. Ako se prepozna zelena rajčica, poluga je odbacuje u kantu za otpad](../../../../../translated_images/hr/optical-tomato-sorting.61aa134bdda4e5b1.webp)

Sljedeći je korak bio upotrijebiti strojeve za razvrstavanje, ugrađene u kombajn ili smještene u pogonima za preradu. Prva generacija tih strojeva upotrebljavala je optičke senzore za prepoznavanje boja i upravljala aktuatorima koji su polugama ili mlazovima zraka gurali zelene rajčice u kantu za otpad, dok su crvene nastavljale put mrežom pokretnih traka.

U ovom videozapisu, dok rajčice padaju s jedne pokretne trake na drugu, zelene se prepoznaju i polugama odbacuju u spremnik.

✅ Koji bi uvjeti morali biti ispunjeni u tvornici ili na polju da bi ti optički senzori ispravno radili?

Najnoviji razvoj tih strojeva za razvrstavanje koristi umjetnu inteligenciju i strojno učenje te modele uvježbane za razlikovanje dobrih plodova od loših, i to ne samo na temelju očitih razlika u boji, poput zelenih i crvenih rajčica, nego i na temelju suptilnijih razlika u izgledu koje mogu upućivati na bolest ili natučenost.

## Klasifikacija slika pomoću strojnog učenja

Tradicionalno programiranje podrazumijeva da uzmete podatke, primijenite algoritam na njih i dobijete rezultat. Primjerice, u prošlom ste projektu uzeli GPS koordinate i geogradu, primijenili algoritam koji je pružio Azure Maps i dobili rezultat koji pokazuje je li točka unutar geograde ili izvan nje. Unesete više podataka i dobijete više rezultata.

![Tradicionalni razvoj prima ulazne podatke i algoritam te daje izlazne podatke. Strojno učenje koristi ulazne i izlazne podatke za uvježbavanje modela, koji zatim može upotrijebiti nove ulazne podatke za stvaranje novih izlaznih podataka](../../../../../translated_images/hr/traditional-vs-ml.5c20c169621fa539.webp)

Strojno učenje obrće taj postupak – počinjete s podacima i poznatim rezultatima, a algoritam strojnog učenja uči iz podataka. Zatim možete uzeti taj uvježbani algoritam, koji se naziva *modelom strojnog učenja* ili *modelom*, te unijeti nove podatke i dobiti novi rezultat.

> 🎓 Postupak u kojem algoritam strojnog učenja uči iz podataka naziva se *uvježbavanje*. Ulazni podaci i poznati rezultati nazivaju se *podaci za uvježbavanje*.

Primjerice, modelu možete kao ulazne podatke za uvježbavanje dati milijune slika nezrelih banana, a kao izlazni rezultat uvježbavanja postaviti `unripe`, a zatim mu dati milijune slika zrelih banana kao podatke za uvježbavanje i kao izlazni rezultat postaviti `ripe`. Algoritam strojnog učenja zatim će izraditi model na temelju tih podataka. Potom modelu date novu sliku banane, a on će predvidjeti je li banana na slici zrela ili nezrela.

> 🎓 Rezultati modela strojnog učenja nazivaju se *predviđanja*

![Dvije banane: jedna zrela, za koju je predviđeno 99,7 % vjerojatnosti da je zrela i 0,3 % da je nezrela, te jedna nezrela, za koju je predviđeno 1,4 % vjerojatnosti da je zrela i 98,6 % da je nezrela](../../../../../translated_images/hr/bananas-ripe-vs-unripe-predictions.8d0e2034014aa50e.webp)

Modeli strojnog učenja ne daju binarni odgovor, nego vjerojatnosti. Primjerice, modelu se može dati slika banane, a on može predvidjeti `ripe` s vjerojatnošću od 99,7 %, a `unripe` s vjerojatnošću od 0,3 %. Vaš bi kod zatim odabrao najvjerojatnije predviđanje i zaključio da je banana zrela.

Model strojnog učenja koji se upotrebljava za prepoznavanje ovakvih slika naziva se *klasifikator slika* – daje mu se skup označenih slika, a zatim klasificira nove slike na temelju tih oznaka.

> 💁 Ovo je pojednostavljeno objašnjenje; postoje i mnogi drugi načini uvježbavanja modela za koje nisu uvijek potrebni označeni izlazni podaci, primjerice nenadzirano učenje. Ako želite saznati više o strojnom učenju, pogledajte [Strojno učenje za početnike, nastavni program od 24 lekcije o strojnom učenju](https://aka.ms/ML-beginners).

## Uvježbavanje klasifikatora slika

Za uspješno uvježbavanje klasifikatora slika potrebni su milijuni slika. No pokazalo se da, nakon što uvježbate klasifikator slika na milijunima ili milijardama raznovrsnih slika, možete ga ponovno upotrijebiti i dodatno uvježbati na manjem skupu slika te dobiti odlične rezultate. Taj se postupak naziva *prijenosno učenje*.

> 🎓 Prijenosno učenje podrazumijeva prijenos znanja iz postojećeg modela strojnog učenja u novi model, na temelju novih podataka.

Nakon što se klasifikator slika uvježba na velikom broju različitih slika, njegove su unutarnje značajke izvrsne za prepoznavanje oblika, boja i uzoraka. Prijenosno učenje omogućuje modelu da iskoristi ono što je već naučio o prepoznavanju dijelova slike i primijeni to na prepoznavanje novih slika.

![Kad prepoznate oblike, možete ih složiti na različite načine i dobiti brod ili mačku](../../../../../translated_images/hr/shapes-to-images.1a309f0ea88dd66f.webp)

To možete zamisliti kao slikovnice s oblicima za djecu: kad naučite prepoznati polukrug, pravokutnik i trokut, možete prepoznati jedrilicu ili mačku, ovisno o rasporedu tih oblika. Klasifikator slika može prepoznati oblike, a prijenosno učenje uči ga koje kombinacije čine brod ili mačku – ili zrelu bananu.

Postoji širok raspon alata koji vam mogu pomoći u tome, uključujući usluge u oblaku koje vam mogu pomoći uvježbati model, a zatim ga upotrebljavati putem web-API-ja.

> 💁 Uvježbavanje tih modela zahtijeva mnogo računalne snage, koju obično pružaju grafičke procesorske jedinice (GPU-ovi). Isti specijalizirani hardver zbog kojeg igre na vašem Xboxu izgledaju sjajno može se upotrijebiti i za uvježbavanje modela strojnog učenja. Usluge u oblaku omogućuju vam da unajmite vrijeme na snažnim računalima s GPU-ovima i uvježbavate te modele, uz pristup potrebnoj računalnoj snazi samo onoliko dugo koliko vam je potrebna.

## Custom Vision

Custom Vision je alat u oblaku za uvježbavanje klasifikatora slika. Omogućuje vam uvježbavanje klasifikatora uz samo malen broj slika. Slike možete prenijeti putem web-portala, web-API-ja ili SDK-a te svakoj slici dodijeliti *oznaku* koja određuje klasifikaciju te slike. Zatim uvježbate model i testirate njegovu učinkovitost. Kad budete zadovoljni modelom, možete objaviti njegove verzije kojima se može pristupiti putem web-API-ja ili SDK-a.

![Logotip usluge Azure Custom Vision](../../../../../translated_images/hr/custom-vision-logo.d3d4e7c8a87ec9da.webp)

> 💁 Model Custom Vision možete uvježbati sa samo 5 slika po klasifikaciji, ali više slika daje bolje rezultate. Najmanje 30 slika može vam donijeti bolje rezultate.

Custom Vision dio je skupa Microsoftovih alata za umjetnu inteligenciju pod nazivom Cognitive Services. To su alati UI-ja koji se mogu upotrebljavati bez ikakvog uvježbavanja ili uz malo uvježbavanja. Uključuju prepoznavanje govora i prijevod, razumijevanje jezika i analizu slika. Dostupni su kao usluge u Azureu, uz besplatnu razinu.

> 💁 Besplatna je razina više nego dovoljna za izradu modela, njegovo uvježbavanje i upotrebu u razvojnom radu. Ograničenja besplatne razine možete pročitati na stranici [Ograničenja i kvote za Custom Vision u Microsoftovoj dokumentaciji](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/limits-and-quotas?WT.mc_id=academic-17441-jabenn).

### Zadatak – stvorite resurs Cognitive Services

Da biste koristili Custom Vision, najprije morate stvoriti dva resursa Cognitive Services u Azureu putem Azure CLI-ja: jedan za uvježbavanje u Custom Visionu, a drugi za predviđanje u Custom Visionu.

1. Stvorite grupu resursa za ovaj projekt pod nazivom `fruit-quality-detector`

1. Sljedećom naredbom stvorite besplatan resurs za uvježbavanje u Custom Visionu:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-training \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Training \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Zamijenite `<location>` lokacijom koju ste upotrijebili pri stvaranju grupe resursa.

    This will create a Custom Vision training resource in your Resource Group. It will be called `fruit-quality-detector-training` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

> 💁 Upotrijebite `S0` sku ako već imate besplatan račun za bilo koju uslugu Cognitive Services.

1. Sljedećom naredbom stvorite besplatan resurs za predviđanje u Custom Visionu:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-prediction \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Prediction \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Zamijenite `<location>` lokacijom koju ste upotrijebili pri stvaranju grupe resursa.

    This will create a Custom Vision prediction resource in your Resource Group. It will be called `fruit-quality-detector-prediction` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

### Zadatak – stvorite projekt klasifikatora slika

1. Otvorite portal Custom Vision na adresi [CustomVision.ai](https://customvision.ai)i prijavite se Microsoftovim računom koji ste upotrijebili za svoj račun za Azure.

1. Slijedite odjeljak [Stvaranje novog projekta u vodiču za brzi početak rada na izradi klasifikatora u Microsoftovoj dokumentaciji](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#create-a-new-project) kako biste stvorili novi projekt Custom Vision. Korisničko sučelje može se promijeniti, a ta je dokumentacija uvijek najnoviji izvor informacija.

    Nazovite svoj projekt `fruit-quality-detector`.

    Pri stvaranju projekta obavezno upotrijebite `fruit-quality-detector-training` resurs koji ste ranije stvorili. Odaberite *klasifikaciju* kao vrstu projekta, *višeklasnu* kao vrstu klasifikacije i *hranu* kao domenu.

    ![Postavke projekta Custom Vision pod nazivom fruit-quality-detector: bez opisa, resurs fruit-quality-detector-training, vrsta projekta classification, vrsta klasifikacije multi class, domena food](../../../../../translated_images/hr/custom-vision-create-project.cf46325b92d8b131.webp)

✅ Odvojite malo vremena i istražite korisničko sučelje Custom Vision za svoj klasifikator slika.

### Zadatak – uvježbajte projekt klasifikatora slika

Da biste uvježbali klasifikator slika, trebat će vam više slika voća, dobre i loše kvalitete, koje ćete označiti kao dobre i loše; primjerice, slika zrele i slika prezrele banane.

> 💁 Ti klasifikatori mogu klasificirati slike bilo čega, pa ako nemate pri ruci voće različite kvalitete, možete upotrijebiti dvije različite vrste voća ili mačke i pse!

U idealnom slučaju na svakoj bi slici trebalo biti samo voće, uz jednoliku pozadinu ili velik izbor različitih pozadina. Pazite da u pozadini nema ničega što je specifično za zrelo ili nezrelo voće.

> 💁 Važno je izbjegavati specifične pozadine ili predmete koji nisu povezani s onim što se klasificira za svaku oznaku; u suprotnom bi klasifikator mogao klasificirati na temelju pozadine. Jedan klasifikator za otkrivanje raka kože uvježbavan je na madežima, i normalnim i zloćudnim, a uz sve zloćudne madeže nalazila su se ravnala za mjerenje njihove veličine. Ispostavilo se da je klasifikator s gotovo 100-postotnom točnošću prepoznavao ravnala na slikama, a ne zloćudne madeže.

Klasifikatori slika rade pri vrlo niskoj razlučivosti. Primjerice, Custom Vision može prihvatiti slike za treniranje i predviđanje razlučivosti do 10240x10240, ali model trenira i pokreće na slikama razlučivosti 227x227. Veće se slike smanjuju na tu veličinu, stoga pripazite da objekt koji klasificirate zauzima velik dio slike. U protivnom bi mogao biti premalen na manjoj slici koju upotrebljava klasifikator.

1. Prikupite slike za svoj klasifikator. Za treniranje klasifikatora trebat će vam najmanje 5 slika za svaku oznaku, ali što više, to bolje. Trebat će vam i nekoliko dodatnih slika za testiranje klasifikatora. Sve bi te slike trebale prikazivati isti objekt, ali biti različite. Primjerice:

    * Snimite nekoliko fotografija svake od 2 zrele banane iz nekoliko različitih kutova, najmanje 7 fotografija (5 za treniranje, 2 za testiranje), no idealno i više.

        ![Fotografije 2 različite banane](../../../../../translated_images/hr/banana-training-images.530eb203346d73bc.webp)

    * Ponovite isti postupak s 2 nezrele banane

    Trebali biste imati najmanje 10 slika za treniranje, od čega najmanje 5 zrelih i 5 nezrelih banana, te 4 slike za testiranje, 2 zrele i 2 nezrele. Slike bi trebale biti u formatu PNG ili JPEG i manje od 6 MB. Ako ih, primjerice, snimite iPhoneom, možda će biti riječ o slikama visoke razlučivosti u formatu HEIC koje ćete morati pretvoriti i možda smanjiti. Što više slika, to bolje, a trebali biste imati podjednak broj zrelih i nezrelih banana.

    Ako nemate i zrelo i nezrelo voće, možete upotrijebiti različite vrste voća ili bilo koja dva predmeta koja vam stoje na raspolaganju. Neke ogledne slike možete pronaći i u mapi [images](../../../../../4-manufacturing/lessons/1-train-fruit-detector/images) sa zrelim i nezrelim bananama koje možete upotrijebiti.

1. Slijedite upute u odjeljku [Prijenos i označavanje slika u vodiču za brzi početak izrade klasifikatora na Microsoftovoj dokumentaciji](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) da biste prenijeli slike za treniranje. Zrelo voće označite kao `ripe`, a nezrelo voće kao `unripe`.

    ![Dijaloški okviri za prijenos koji prikazuju prijenos fotografija zrelih i nezrelih banana](../../../../../translated_images/hr/image-upload-bananas.0751639f3815e0ec.webp)

1. Slijedite upute u odjeljku [Treniranje klasifikatora u vodiču za brzi početak izrade klasifikatora na Microsoftovoj dokumentaciji](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#train-the-classifier) da biste istrenirali klasifikator slika pomoću prenesenih slika.

    Moći ćete odabrati vrstu treniranja. Odaberite **Quick Training**.

Klasifikator će se zatim istrenirati. Treniranje će trajati nekoliko minuta.

> 🍌 Ako odlučite pojesti voće dok se klasifikator trenira, prvo provjerite imate li dovoljno slika za testiranje!

## Testiranje klasifikatora slika

Nakon što se klasifikator istrenira, možete ga testirati tako da mu zadate novu sliku za klasifikaciju.

### Zadatak – testirajte klasifikator slika

1. Slijedite upute u [dokumentaciji za testiranje modela na Microsoftovoj dokumentaciji](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#test-your-model) da biste testirali klasifikator slika. Upotrijebite slike za testiranje koje ste ranije izradili, a ne one koje ste upotrijebili za treniranje.

    ![Nezrela banana prepoznata kao nezrela s vjerojatnošću od 98,9 %, a kao zrela s vjerojatnošću od 1,1 %](../../../../../translated_images/hr/banana-unripe-quick-test-prediction.dae9b5e1c4ef7c64.webp)

1. Isprobajte sve slike za testiranje koje su vam dostupne i proučite vjerojatnosti.

## Ponovno istrenirajte klasifikator slika

Kad testirate klasifikator, rezultati možda neće biti onakvi kakve očekujete. Klasifikatori slika služe se strojnim učenjem kako bi predvidjeli što se nalazi na slici, na temelju vjerojatnosti da određena obilježja slike odgovaraju određenoj oznaci. Klasifikator ne razumije što se nalazi na slici – ne zna što je banana niti razumije po čemu se banana razlikuje od broda. Klasifikator možete poboljšati tako da ga ponovno istrenirate pomoću slika koje pogrešno klasificira.

Svaki put kad predviđanje izvršite pomoću mogućnosti brzog testiranja, slika i rezultati pohranjuju se. Te slike možete upotrijebiti za ponovno treniranje modela.

### Zadatak – ponovno istrenirajte klasifikator slika

1. Slijedite upute u [dokumentaciji za upotrebu predviđene slike za treniranje na Microsoftovoj dokumentaciji](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#use-the-predicted-image-for-training) da biste ponovno istrenirali model i dodijelili svakoj slici ispravnu oznaku.

1. Nakon ponovnog treniranja modela testirajte ga pomoću novih slika.

---

## 🚀 Izazov

Što mislite, što bi se dogodilo kad biste upotrijebili sliku jagode s modelom istreniranim na bananama, sliku balona u obliku banane, osobu u kostimu banane ili čak žutog crtanog lika, poput nekog lika iz Simpsona?

Isprobajte i pogledajte kakva će biti predviđanja. Slike za isprobavanje možete pronaći pomoću [Bing pretraživanja slika](https://www.bing.com/images/trending).

## Kviz nakon predavanja

[Kviz nakon predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/30)

## Pregled i samostalno učenje

* Tijekom treniranja klasifikatora vidjeli ste vrijednosti za *preciznost*, *odziv*, i *AP* koje ocjenjuju stvoreni model. Više o tim vrijednostima pročitajte u odjeljku [Evaluacija klasifikatora u vodiču za brzi početak izrade klasifikatora na Microsoftovoj dokumentaciji](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#evaluate-the-classifier)
* Pročitajte kako poboljšati klasifikator u članku [Kako poboljšati model Custom Vision na Microsoftovoj dokumentaciji](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-improving-your-classifier?WT.mc_id=academic-17441-jabenn)

## Zadatak

[Istrenirajte klasifikator za više vrsta voća i povrća](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->