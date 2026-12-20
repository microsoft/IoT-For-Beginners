# Provera kvaliteta voća pomoću IoT uređaja

![Ilustrovani pregled ove lekcije](../../../../../translated_images/sr/lesson-16.215daf18b00631fb.webp)

> Ilustracija: [Nitya Narasimhan](https://github.com/nitya). Kliknite na sliku da biste je videli u većoj veličini.

## Kviz pre predavanja

[Kviz pre predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/31)

## Uvod

U prethodnoj lekciji naučili ste o klasifikatorima slika i o tome kako da ih obučite da prepoznaju dobro i loše voće. Da biste koristili ovaj klasifikator slika u IoT aplikaciji, morate da snimite sliku nekom vrstom kamere i pošaljete je u oblak radi klasifikacije.

U ovoj lekciji ćete učiti o senzorima kamere i o tome kako da ih koristite sa IoT uređajem za snimanje slike. Naučićete i kako da pozovete klasifikator slika sa svog IoT uređaja.

U ovoj lekciji obradićemo:

* [Senzori kamere](#camera-sensors)
* [Snimanje slike pomoću IoT uređaja](#capture-an-image-using-an-iot-device)
* [Objavljivanje klasifikatora slika](#publish-your-image-classifier)
* [Klasifikovanje slika sa IoT uređaja](#classify-images-from-your-iot-device)
* [Poboljšavanje modela](#Improve-the-model)

## Senzori kamere

Senzori kamere su, kao što im naziv govori, kamere koje možete da povežete sa IoT uređajem. Mogu da snimaju fotografije ili video-zapis. Neki vraćaju neobrađene podatke slike, dok drugi komprimuju podatke u datoteku slike, kao što su JPEG ili PNG. Kamere koje rade sa IoT uređajima obično su mnogo manje i imaju nižu rezoluciju od onih na koje ste možda navikli, ali dostupne su i kamere visoke rezolucije koje mogu da pariraju najboljim telefonima. Postoje različiti izmenljivi objektivi, višekamerne postavke, infracrvene termalne kamere i UV kamere.

![Svetlost iz prizora prolazi kroz objektiv i fokusira se na CMOS senzor](../../../../../translated_images/sr/cmos-sensor.75f9cd74decb1371.webp)

Većina senzora kamere koristi senzore slike kod kojih je svaki piksel fotodioda. Objektiv fokusira sliku na senzor slike, a hiljade ili milioni fotodioda detektuju svetlost koja pada na svaku od njih i beleže je kao podatke o pikselima.

> 💁 Objektivi obrću slike, a senzor kamere zatim ih preokreće nazad u ispravan položaj. Tako je i sa vašim očima — ono što vidite detektuje se naopako na zadnjem delu oka, a mozak to ispravlja.

> 🎓 Senzor slike poznat je kao senzor sa aktivnim pikselima (APS), a najpopularnija vrsta APS-a je senzor sa komplementarnim metal-oksidnim poluprovodnikom, odnosno CMOS. Možda ste čuli da se izraz CMOS senzor koristi za senzore kamera.

Senzori kamere su digitalni senzori koji šalju podatke o slici u digitalnom obliku, obično uz pomoć biblioteke koja omogućava komunikaciju. Kamere se povezuju protokolima kao što je SPI, koji im omogućavaju slanje velike količine podataka — slike su znatno veće od pojedinačnih vrednosti sa senzora, kao što je senzor temperature.

✅ Koja ograničenja u pogledu veličine slike postoje kod IoT uređaja? Razmislite naročito o ograničenjima hardvera mikrokontrolera.

## Snimanje slike pomoću IoT uređaja

Možete da koristite IoT uređaj za snimanje slike koju ćete klasifikovati.

### Zadatak — snimite sliku pomoću IoT uređaja

Pratite odgovarajuće uputstvo za snimanje slike pomoću IoT uređaja:

* [Arduino — Wio Terminal](wio-terminal-camera.md)
* [Jednopl računarski uređaj — Raspberry Pi](pi-camera.md)
* [Jednopl računarski uređaj — virtuelni uređaj](virtual-device-camera.md)

## Objavljivanje klasifikatora slika

U prethodnoj lekciji obučili ste klasifikator slika. Pre nego što budete mogli da ga koristite sa IoT uređaja, morate da objavite model.

### Iteracije modela

Kada se vaš model obučavao u prethodnoj lekciji, možda ste primetili da **Performanse** kartica sa strane prikazuje iteracije. Kada ste prvi put obučili model, videćete *Iteracija 1* u obuci. Kada ste poboljšali model pomoću slika za predviđanje, videćete *Iteracija 2* u obuci.

Svaki put kada obučite model, dobijate novu iteraciju. Tako možete da pratite različite verzije modela obučenog na različitim skupovima podataka. Kada izvršite **Brzi test**, možete da izaberete iteraciju sa padajuće liste i uporedite rezultate više iteracija.

Kada budete zadovoljni nekom iteracijom, možete da je objavite kako bi bila dostupna za korišćenje u spoljnim aplikacijama. Tako možete da imate objavljenu verziju koju koriste vaši uređaji, a zatim da radite na novoj verziji kroz više iteracija i objavite je kada budete zadovoljni njome.

### Zadatak — objavite iteraciju

Iteracije se objavljuju na portalu Custom Vision.

1. Otvorite portal Custom Vision na adresi [CustomVision.ai](https://customvision.ai) i prijavite se ako već niste prijavljeni. Zatim otvorite svoj `fruit-quality-detector` projekat.

1. Izaberite karticu **Performanse** među opcijama na vrhu

1. Sa bočne strane, na listi *Iteracije* izaberite najnoviju iteraciju

1. Izaberite dugme **Objavi** za tu iteraciju

    ![Dugme za objavljivanje](../../../../../translated_images/sr/custom-vision-publish-button.b7174e1977b0c33b.webp)

1. U dijalogu *Objavi model* podesite *resurs za predviđanje* na `fruit-quality-detector-prediction` resurs koji ste napravili u prethodnoj lekciji. Ostavite naziv nepromenjen `Iteration2`, a zatim izaberite dugme **Objavi** .

1. Kada objavite model, izaberite dugme **URL adresa za predviđanje** . Prikazaće se detalji API-ja za predviđanje, koji su vam potrebni da biste pozvali model sa IoT uređaja. Donji odeljak nosi naziv *Ako imate datoteku slike*, i to su detalji koji su vam potrebni. Sačuvajte prikazanu URL adresu, koja će izgledati otprilike ovako:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/classify/iterations/Iteration2/image
    ```

    Gde `<location>` će biti lokacija koju ste koristili prilikom pravljenja Custom Vision resursa, a `<id>` će biti dugačak ID sastavljen od slova i brojeva.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/sr/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Kada se objavi nova iteracija, imaće drugačije ime. Kako biste, po vašem mišljenju, promenili iteraciju koju koristi IoT uređaj?

## Klasifikovanje slika sa IoT uređaja

Sada možete da koristite ove podatke za povezivanje i da pozovete klasifikator slika sa svog IoT uređaja.

### Zadatak — klasifikujte slike sa IoT uređaja

Pratite odgovarajuće uputstvo za klasifikovanje slika pomoću IoT uređaja:

* [Arduino — Wio Terminal](wio-terminal-classify-image.md)
* [Jednoplочни рачунар — Raspberry Pi/Virtuelni IoT uređaj](single-board-computer-classify-image.md)

## Poboljšavanje modela

Možda ćete primetiti da se rezultati dobijeni kamerom povezanom sa IoT uređajem ne podudaraju sa očekivanjima. Predviđanja nisu uvek tako precizna kao kada otpremite slike sa računara. To je zato što je model obučen na podacima koji se razlikuju od onih koji se koriste za predviđanja.

Da biste postigli najbolje rezultate klasifikatora slika, obučite model slikama koje su što sličnije slikama koje će se koristiti za predviđanja. Na primer, ako ste za obuku snimali slike kamerom telefona, kvalitet, oštrina i boje slike razlikovaće se od onih sa kamere povezane sa IoT uređajem.

![Dve slike banana: jedna niske rezolucije i loše osvetljena, snimljena IoT uređajem, i jedna visoke rezolucije i dobro osvetljena, snimljena telefonom](../../../../../translated_images/sr/banana-picture-compare.174df164dc326a42.webp)

Na slici iznad, banana sa leve strane snimljena je kamerom Raspberry Pi, a ona sa desne strane snimljena je iPhone-om, na istom mestu i u isto vreme. Razlika u kvalitetu je primetna — slika sa iPhone-a je oštrija, sa svetlijim bojama i većim kontrastom.

✅ Šta bi još moglo da uzrokuje netačna predviđanja na slikama snimljenim IoT uređajem? Razmislite o okruženju u kom bi se IoT uređaj mogao koristiti i o faktorima koji mogu da utiču na snimljenu sliku.

Da biste poboljšali model, možete ponovo da ga obučite pomoću slika snimljenih IoT uređajem.

### Zadatak — poboljšajte model

1. Pomoću IoT uređaja klasifikujte više slika zrelog i nezrelog voća.

1. Na portalu Custom Vision ponovo obučite model pomoću slika na kartici *Predviđanja* .

    > ⚠️ Ako je potrebno, pogledajte [uputstva za ponovno obučavanje klasifikatora iz 1. lekcije](../1-train-fruit-detector/README.md#retrain-your-image-classifier).

1. Ako se vaše slike veoma razlikuju od originalnih slika korišćenih za obuku, možete da izbrišete sve originalne slike tako što ćete ih izabrati na kartici *Slike za obuku* i izabrati dugme **Izbriši** . Da biste izabrali sliku, postavite pokazivač preko nje; pojaviće se kvačica. Izaberite kvačicu da biste označili ili opozvali izbor slike.

1. Obučite novu iteraciju modela i objavite je pomoću prethodno navedenih koraka.

1. Ažurirajte URL krajnje tačke u svom kodu i ponovo pokрените aplikaciju.

1. Ponavljajte ove korake dok ne budete zadovoljni rezultatima predviđanja.

---

## 🚀 Izazov

Koliko rezolucija slike ili osvetljenje utiču na predviđanje?

Pokušajte da promenite rezoluciju slika u kodu uređaja i proverite da li to utiče na njihov kvalitet. Pokušajte i da promenite osvetljenje.

Ako biste pravili uređaj za proizvodnju koji biste prodavali farmama ili fabrikama, kako biste obezbedili da uvek daje dosledne rezultate?

## Kviz posle predavanja

[Kviz posle predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/32)

## Ponavljanje i samostalno učenje

Obučili ste svoj prilagođeni model Custom Vision pomoću portala. Za to su potrebne dostupne slike, a u stvarnom svetu možda nećete moći da dođete do podataka za obuku koji odgovaraju onome što snima kamera vašeg uređaja. To možete da zaobiђете tako što ćete obučavati model direktno sa uređaja pomoću API-ja za obuku, koristeći slike snimljene IoT uređajem.

* Pročitajte više o API-ju za obuku u [kratkom vodiču za korišćenje SDK-a za Custom Vision](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/quickstarts/image-classification?WT.mc_id=academic-17441-jabenn&tabs=visual-studio&pivots=programming-language-python)

## Zadatak

[Odgovorite na rezultate klasifikacije](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Изјава о одрицању одговорности**:
Овај документ је преведен коришћењем услуге за аутоматски превод [Co-op Translator](https://github.com/Azure/co-op-translator). Иако тежимо тачности, имајте у виду да аутоматски преводи могу садржати грешке или нетачности. Оригинални документ на његовом изворном језику треба сматрати ауторитативним извором. За критичне информације препоручује се професионални људски превод. Нисмо одговорни за било каква неспоразума или погрешна тумачења која произилазе из коришћења овог превода.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->