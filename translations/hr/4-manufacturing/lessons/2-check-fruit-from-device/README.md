# Provjerite kvalitetu voća s IoT uređaja

![Pregled ove lekcije u obliku sketchnotea](../../../../../translated_images/hr/lesson-16.215daf18b00631fb.webp)

> Sketchnote izradio/la [Nitya Narasimhan](https://github.com/nitya). Kliknite sliku za prikaz veće verzije.

## Kviz prije predavanja

[Kviz prije predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/31)

## Uvod

U prethodnoj ste lekciji naučili o klasifikatorima slika i kako ih istrenirati da prepoznaju dobro i loše voće. Da biste ovaj klasifikator slika upotrijebili u IoT aplikaciji, morate moći snimiti sliku nekom vrstom kamere i poslati je u oblak na klasifikaciju.

U ovoj ćete lekciji naučiti o senzorima kamere i kako ih upotrebljavati s IoT uređajem za snimanje slike. Naučit ćete i kako pozvati klasifikator slika sa svojeg IoT uređaja.

U ovoj ćemo lekciji obraditi:

* [Senzori kamere](#camera-sensors)
* [Snimanje slike pomoću IoT uređaja](#capture-an-image-using-an-iot-device)
* [Objavljivanje klasifikatora slika](#publish-your-image-classifier)
* [Klasifikacija slika s IoT uređaja](#classify-images-from-your-iot-device)
* [Poboljšanje modela](#Improve-the-model)

## Senzori kamere

Senzori kamere, kao što im i naziv govori, kamere su koje možete povezati sa svojim IoT uređajem. Mogu snimati fotografije ili videozapis. Neki vraćaju neobrađene slikovne podatke, dok drugi komprimiraju slikovne podatke u slikovnu datoteku, primjerice JPEG ili PNG. Kamere koje rade s IoT uređajima obično su mnogo manje i imaju nižu razlučivost od onih na koje ste možda navikli, no možete nabaviti kamere visoke razlučivosti koje mogu konkurirati vrhunskim telefonima. Dostupne su razne izmjenjive leće, sustavi s više kamera, infracrvene termalne kamere i UV kamere.

![Svjetlost iz prizora prolazi kroz leću i fokusira se na CMOS senzor](../../../../../translated_images/hr/cmos-sensor.75f9cd74decb1371.webp)

Većina senzora kamere upotrebljava slikovne senzore kod kojih je svaki piksel fotodioda. Leća fokusira sliku na slikovni senzor, a tisuće ili milijuni fotodioda detektiraju svjetlost koja pada na svaku od njih i bilježe je kao podatke o pikselima.

> 💁 Leće obrću slike, a senzor kamere zatim ih okreće u ispravan položaj. Isto se događa i s vašim očima – ono što vidite detektira se naopako na stražnjem dijelu oka, a mozak to ispravlja.

> 🎓 Slikovni senzor poznat je kao senzor aktivnih piksela (APS), a najpopularnija vrsta senzora APS jest senzor komplementarnog metal-oksidnog poluvodiča, odnosno CMOS. Možda ste čuli da se izraz CMOS senzor upotrebljava za senzore kamere.

Senzori kamere digitalni su senzori koji šalju slikovne podatke u digitalnom obliku, obično uz pomoć biblioteke koja omogućuje komunikaciju. Kamere se povezuju protokolima kao što je SPI kako bi mogle slati velike količine podataka – slike su znatno veće od pojedinačnih vrijednosti sa senzora poput temperaturnog senzora.

✅ Koja su ograničenja veličine slike na IoT uređajima? Razmislite osobito o ograničenjima hardvera mikrokontrolera.

## Snimanje slike pomoću IoT uređaja

Svojim IoT uređajem možete snimiti sliku koju ćete klasificirati.

### Zadatak – snimite sliku pomoću IoT uređaja

Slijedite odgovarajući vodič za snimanje slike pomoću svojeg IoT uređaja:

* [Arduino – Wio Terminal](wio-terminal-camera.md)
* [Računalo s jednom pločom – Raspberry Pi](pi-camera.md)
* [Računalo s jednom pločom – virtualni uređaj](virtual-device-camera.md)

## Objavljivanje klasifikatora slika

U prethodnoj ste lekciji istrenirali klasifikator slika. Prije nego što ga upotrijebite sa svojim IoT uređajem, morate objaviti model.

### Iteracije modela

Dok se vaš model trenirao u prethodnoj lekciji, možda ste primijetili da kartica **Učinkovitost** prikazuje iteracije sa strane. Kada ste prvi put istrenirali model, u treniranju ste vidjeli *1. iteraciju* . Kada ste poboljšali model pomoću prediktivnih slika, u treniranju ste vidjeli *2. iteraciju* .

Svaki put kada istrenirate model, dobivate novu iteraciju. Tako možete pratiti različite verzije modela istrenirane na različitim skupovima podataka. Kada odaberete **Brzi test**, , moći ćete s padajućeg izbornika odabrati iteraciju i usporediti rezultate više iteracija.

Kada budete zadovoljni iteracijom, možete je objaviti kako bi je mogle upotrebljavati vanjske aplikacije. Tako možete imati objavljenu verziju koju upotrebljavaju vaši uređaji, zatim raditi na novoj verziji kroz više iteracija i objaviti je kada budete zadovoljni.

### Zadatak – objavite iteraciju

Iteracije se objavljuju na portalu Custom Vision.

1. Otvorite portal Custom Vision na adresi [CustomVision.ai](https://customvision.ai) i prijavite se ako već niste prijavljeni. Zatim otvorite svoj `fruit-quality-detector` projekt.

1. Odaberite karticu **Učinkovitost** među opcijama pri vrhu

1. Odaberite najnoviju iteraciju s popisa *Iteracije* sa strane

1. Odaberite gumb **Objavi** za tu iteraciju

    ![Gumb za objavljivanje](../../../../../translated_images/hr/custom-vision-publish-button.b7174e1977b0c33b.webp)

1. U dijaloškom okviru *Objavi model* postavite vrijednost *Resurs za predviđanje* na `fruit-quality-detector-prediction` resurs koji ste stvorili u prethodnoj lekciji. Ostavite naziv nepromijenjen `Iteration2`, a zatim odaberite gumb **Objavi** .

1. Nakon objavljivanja odaberite gumb **URL predviđanja** . Prikazat će se pojedinosti API-ja za predviđanje koje će vam trebati da biste pozvali model sa svojeg IoT uređaja. Donji je odjeljak označen kao *Ako imate slikovnu datoteku*, i to su pojedinosti koje vam trebaju. Kopirajte prikazani URL, koji će izgledati otprilike ovako:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/classify/iterations/Iteration2/image
    ```

    Pri čemu je `<location>` lokacija koju ste odabrali prilikom stvaranja resursa Custom Vision, a `<id>` dugi ID sastavljen od slova i brojeva.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/hr/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Kada objavite novu iteraciju, ona će imati drukčiji naziv. Kako biste promijenili iteraciju koju upotrebljava IoT uređaj?

## Klasifikacija slika s IoT uređaja

Sada možete upotrijebiti ove podatke za povezivanje kako biste pozvali klasifikator slika sa svojeg IoT uređaja.

### Zadatak – klasificirajte slike s IoT uređaja

Slijedite odgovarajući vodič za klasifikaciju slika pomoću svojeg IoT uređaja:

* [Arduino – Wio Terminal](wio-terminal-classify-image.md)
* [Računalo s jednom pločom – Raspberry Pi/Virtualni IoT uređaj](single-board-computer-classify-image.md)

## Poboljšanje modela

Možda ćete otkriti da se rezultati koje dobivate pomoću kamere povezane s IoT uređajem ne podudaraju s očekivanjima. Predviđanja nisu uvijek toliko točna kao kada prenosite slike s računala. Razlog je to što je model istreniran na drukčijim podacima od onih koji se upotrebljavaju za predviđanja.

Da biste postigli najbolje rezultate s klasifikatorom slika, trebali biste istrenirati model slikama koje su što sličnije slikama koje se upotrebljavaju za predviđanja. Primjerice, ako ste za treniranje upotrebljavali kameru telefona, kvaliteta slike, oštrina i boje razlikovat će se od onih na slikama snimljenima kamerom povezanom s IoT uređajem.

![Dvije fotografije banane: fotografija niske razlučivosti i lošeg osvjetljenja s IoT uređaja te fotografija visoke razlučivosti i dobrog osvjetljenja s telefona](../../../../../translated_images/hr/banana-picture-compare.174df164dc326a42.webp)

Na gornjoj slici banana slijeva snimljena je kamerom Raspberry Pi, a ona zdesna prikazuje istu bananu na istom mjestu, ali snimljenu iPhoneom. Razlika u kvaliteti je očita – fotografija s iPhonea oštrija je, boje su življe, a kontrast veći.

✅ Što bi još moglo uzrokovati netočna predviđanja na slikama snimljenima IoT uređajem? Razmislite o okruženju u kojem bi se IoT uređaj mogao upotrebljavati i o čimbenicima koji mogu utjecati na snimljenu sliku.

Da biste poboljšali model, možete ga ponovno istrenirati pomoću slika snimljenih IoT uređajem.

### Zadatak – poboljšajte model

1. Pomoću IoT uređaja klasificirajte više slika zrelog i nezrelog voća.

1. Na portalu Custom Vision ponovno istrenirajte model pomoću slika na kartici *Predviđanja* .

    > ⚠️ Ako je potrebno, pogledajte [upute za ponovno treniranje klasifikatora u 1. lekciji](../1-train-fruit-detector/README.md#retrain-your-image-classifier).

1. Ako se vaše slike jako razlikuju od izvornih slika upotrijebljenih za treniranje, možete izbrisati sve izvorne slike tako da ih odaberete na kartici *Slike za treniranje* i odaberete gumb **Izbriši** . Da biste odabrali sliku, prijeđite pokazivačem preko nje; pojavit će se kvačica. Kliknite je da biste odabrali ili poništili odabir slike.

1. Istrenirajte novu iteraciju modela i objavite je prema gore navedenim koracima.

1. Ažurirajte URL krajnje točke u svojem kodu i ponovno pokrenite aplikaciju.

1. Ponavljajte ove korake dok ne budete zadovoljni rezultatima predviđanja.

---

## 🚀 Izazov

Koliko razlučivost slike ili osvjetljenje utječu na predviđanje?

Pokušajte u kodu uređaja promijeniti razlučivost slika i provjerite utječe li to na njihovu kvalitetu. Pokušajte promijeniti i osvjetljenje.

Kad biste izrađivali uređaj za prodaju farmama ili tvornicama, kako biste osigurali da uvijek daje dosljedne rezultate?

## Kviz nakon predavanja

[Kviz nakon predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/32)

## Ponavljanje i samostalno učenje

Istrenirali ste prilagođeni model Custom Vision pomoću portala. To zahtijeva da imate dostupne slike, a u stvarnom svijetu možda nećete moći nabaviti podatke za treniranje koji odgovaraju onome što snima kamera vašeg uređaja. To možete zaobići tako da model istrenirate izravno s uređaja pomoću API-ja za treniranje, koristeći slike snimljene IoT uređajem.

* Pročitajte o API-ju za treniranje u vodiču [za brzi početak rada sa SDK-om Custom Vision](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/quickstarts/image-classification?WT.mc_id=academic-17441-jabenn&tabs=visual-studio&pivots=programming-language-python)

## Zadatak

[Odgovorite na rezultate klasifikacije](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Napomena**:
Ovaj dokument je preveden korištenjem AI prevoditeljskog servisa [Co-op Translator](https://github.com/Azure/co-op-translator). Iako težimo točnosti, imajte na umu da automatski prijevodi mogu sadržavati greške ili netočnosti. Izvorni dokument na izvornom jeziku treba smatrati autoritativnim izvorom. Za važne informacije preporuča se profesionalni ljudski prijevod. Nismo odgovorni za bilo kakva nesporazumevanja ili pogrešne interpretacije koje proizlaze iz korištenja ovog prijevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->