# Preverjanje kakovosti sadja z napravo IoT

![Pregled te lekcije v obliki sketchnota](../../../../../translated_images/sl/lesson-16.215daf18b00631fb.webp)

> Sketchnote je ustvarila [Nitya Narasimhan](https://github.com/nitya). Kliknite sliko za večjo različico.

## Kv iz predavanja

[Kv iz predavanja](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/31)

## Uvod

V zadnji lekciji ste spoznali klasifikatorje slik in kako jih naučiti zaznavati dobro in slabo sadje. Če želite ta klasifikator slik uporabiti v aplikaciji IoT, morate znati zajeti sliko z neko vrsto kamere in jo poslati v oblak, kjer jo bodo klasificirali.

V tej lekciji boste spoznali senzorje kamer in se naučili, kako jih uporabljati z napravo IoT za zajem slike. Naučili se boste tudi, kako iz naprave IoT poklicati klasifikator slik.

V tej lekciji bomo obravnavali:

* [Senzorji kamer](#camera-sensors)
* [Zajem slike z napravo IoT](#capture-an-image-using-an-iot-device)
* [Objava klasifikatorja slik](#publish-your-image-classifier)
* [Klasifikacija slik iz naprave IoT](#classify-images-from-your-iot-device)
* [Izboljšanje modela](#Improve-the-model)

## Senzorji kamer

Senzorji kamer so, kot pove že ime, kamere, ki jih lahko povežete z napravo IoT. Z njimi lahko posnamete fotografije ali zajemate pretočni video. Nekatere vrnejo neobdelane slikovne podatke, druge pa jih stisnejo v slikovno datoteko, na primer JPEG ali PNG. Kamere, ki delujejo z napravami IoT, so običajno veliko manjše in imajo nižjo ločljivost od kamer, ki ste jih morda vajeni, vendar lahko dobite tudi kamere z visoko ločljivostjo, ki se lahko kosajo z najboljšimi telefoni. Na voljo so različni zamenljivi objektivi, večkamerne postavitve, infrardeče termalne kamere in UV-kamere.

![Svetloba s prizora gre skozi objektiv in se izostri na senzorju CMOS](../../../../../translated_images/sl/cmos-sensor.75f9cd74decb1371.webp)

Večina senzorjev kamer uporablja slikovna tipala, pri katerih je vsaka slikovna pika fotodioda. Objektiv usmeri sliko na slikovno tipalo, tisoči ali milijoni fotodiod pa zaznajo svetlobo, ki pade nanje, in jo zabeležijo kot podatke slikovnih pik.

> 💁 Objektivi obrnejo sliko, nato pa senzor kamere sliko obrne nazaj v pravilno smer. Enako je pri vaših očeh – to, kar vidite, se zazna obrnjeno na zadnji strani očesa, možgani pa to popravijo.

> 🎓 Slikovno tipalo je znano kot aktivno slikovno tipalo (APS), najbolj priljubljena vrsta APS pa je senzor CMOS oziroma senzor na osnovi komplementarnega kovinsko-oksidnega polprevodnika. Morda ste že slišali izraz senzor CMOS za senzorje kamer.

Senzorji kamer so digitalni senzorji, ki pošiljajo slikovne podatke v digitalni obliki, običajno s pomočjo knjižnice za komunikacijo. Kamere se povezujejo s protokoli, kot je SPI, ki jim omogočajo pošiljanje velikih količin podatkov – slike so bistveno večje od posameznih vrednosti s senzorja, kot je temperaturni senzor.

✅ Katere omejitve glede velikosti slik veljajo pri napravah IoT? Razmislite zlasti o omejitvah strojne opreme mikrokrmilnikov.

## Zajem slike z napravo IoT

Napravo IoT lahko uporabite za zajem slike, ki jo boste klasificirali.

### Naloga – zajem slike z napravo IoT

Sledite ustreznim navodilom za zajem slike z napravo IoT:

* [Arduino – Wio Terminal](wio-terminal-camera.md)
* [Enoploščni računalnik – Raspberry Pi](pi-camera.md)
* [Enoploščni računalnik – navidezna naprava](virtual-device-camera.md)

## Objava klasifikatorja slik

V prejšnji lekciji ste naučili klasifikator slik. Preden ga lahko uporabite iz naprave IoT, morate objaviti model.

### Različice modela

Ko ste v prejšnji lekciji učili model, ste morda opazili, da so na zavihku **Performance** ob strani prikazane različice. Ko ste model prvič naučili, ste videli *Iteration 1* med učenjem. Ko ste model izboljšali s slikami za napovedovanje, ste videli *Iteration 2* med učenjem.

Vsakič, ko učite model, ustvarite novo različico. Tako lahko spremljate različne različice modela, naučene z različnimi nabori podatkov. Ko uporabite možnost **Quick Test**, , lahko na spustnem seznamu izberete različico in primerjate rezultate več različic.

Ko ste z različico zadovoljni, jo lahko objavite, da jo bodo lahko uporabljale zunanje aplikacije. Tako lahko objavite različico, ki jo uporabljajo vaše naprave, nato pa delate na novi različici skozi več iteracij in jo objavite, ko ste z njo zadovoljni.

### Naloga – objava različice

Različice objavite na portalu Custom Vision.

1. Odprite portal Custom Vision na spletnem mestu [CustomVision.ai](https://customvision.ai) in se prijavite, če še niste prijavljeni. Nato odprite svoj `fruit-quality-detector` projekt.

1. Med možnostmi na vrhu izberite zavihek **Performance** na vrhu

1. Na seznamu *Iterations* ob strani izberite najnovejšo različico

1. Za to različico izberite gumb **Publish** za različico

    ![Gumb Publish](../../../../../translated_images/sl/custom-vision-publish-button.b7174e1977b0c33b.webp)

1. V pogovornem oknu *Publish Model* nastavite možnost *Prediction resource* na `fruit-quality-detector-prediction` vir, ki ste ga ustvarili v prejšnji lekciji. Ime pustite nespremenjeno `Iteration2`in izberite gumb **Publish** .

1. Po objavi izberite gumb **Prediction URL** . Prikazale se bodo podrobnosti API-ja za napovedovanje, ki jih boste potrebovali za klic modela iz naprave IoT. Spodnji razdelek je označen z *If you have an image file*, , to pa so podrobnosti, ki jih potrebujete. Kopirajte prikazani URL, ki bo podoben temu:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/classify/iterations/Iteration2/image
    ```

    Kjer `<location>` je lokacija, ki ste jo uporabili pri ustvarjanju vira Custom Vision, in `<id>` je dolg ID iz črk in številk.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/sl/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Ko objavite novo različico, bo imela drugo ime. Kako bi po vašem mnenju spremenili različico, ki jo uporablja naprava IoT?

## Klasifikacija slik iz naprave IoT

Zdaj lahko s temi podatki za povezavo iz naprave IoT pokličete klasifikator slik.

### Naloga – klasifikacija slik iz naprave IoT

Sledite ustreznim navodilom za klasifikacijo slik z napravo IoT:

* [Arduino – Wio Terminal](wio-terminal-classify-image.md)
* [Enoploščni računalnik – Raspberry Pi/Navidezna naprava IoT](single-board-computer-classify-image.md)

## Izboljšanje modela

Morda boste ugotovili, da se rezultati pri uporabi kamere, povezane z napravo IoT, ne ujemajo s pričakovanji. Napovedi niso vedno tako natančne kot pri slikah, naloženih iz računalnika. Razlog je v tem, da je bil model naučen na drugačnih podatkih, kot se uporabljajo za napovedovanje.

Za najboljše rezultate klasifikatorja slik morate model naučiti s slikami, ki so čim bolj podobne slikam, uporabljenim za napovedovanje. Če ste na primer za učenje zajeli slike s kamero telefona, se bodo kakovost slike, ostrina in barve razlikovale od tistih pri kameri, povezani z napravo IoT.

![Dve sliki banane: slika nizke ločljivosti in slabe osvetlitve iz naprave IoT ter slika visoke ločljivosti in dobre osvetlitve s telefona](../../../../../translated_images/sl/banana-picture-compare.174df164dc326a42.webp)

Na zgornji sliki je bila banana na levi posneta s kamero Raspberry Pi, banana na desni pa je bila posneta z napravo iPhone na isti lokaciji. Razlika v kakovosti je opazna – slika z naprave iPhone je ostrejša, barve so svetlejše, kontrast pa večji.

✅ Kaj bi še lahko povzročilo napačne napovedi pri slikah, ki jih zajame vaša naprava IoT? Razmislite o okolju, v katerem bi se naprava IoT lahko uporabljala, in dejavnikih, ki lahko vplivajo na zajeto sliko.

Model lahko izboljšate tako, da ga znova naučite s slikami, zajetimi z napravo IoT.

### Naloga – izboljšanje modela

1. Z napravo IoT klasificirajte več slik zrelega in nezrelega sadja.

1. Na portalu Custom Vision znova naučite model s slikami na zavihku *Predictions* .

    > ⚠️ Po potrebi si oglejte [navodila za ponovno učenje klasifikatorja v 1. lekciji](../1-train-fruit-detector/README.md#retrain-your-image-classifier).

1. Če se vaše slike zelo razlikujejo od izvirnih slik, uporabljenih za učenje, lahko vse izvirne slike izbrišete tako, da jih izberete na zavihku *Training Images* in nato izberete gumb **Delete** . Če želite izbrati sliko, premaknite kazalec nanjo, da se prikaže kljukica, nato pa kliknite kljukico, da sliko izberete ali prekličete njen izbor.

1. Naučite novo različico modela in jo objavite po zgornjih korakih.

1. Posodobite URL končne točke v kodi in znova zaženite aplikacijo.

1. Te korake ponavljajte, dokler ne boste zadovoljni z rezultati napovedovanja.

---

## 🚀 Izziv

Kako ločljivost slike ali osvetlitev vplivata na napovedovanje?

Poskusite spremeniti ločljivost slik v kodi naprave in preverite, ali to vpliva na kakovost slik. Poskusite spremeniti tudi osvetlitev.

Če bi izdelali napravo za prodajo kmetijam ali tovarnam, kako bi zagotovili, da bi vedno dajala dosledne rezultate?

## Kv po predavanju

[Kv po predavanju](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/32)

## Ponovitev in samostojno učenje

Model Custom Vision ste naučili prek portala. To zahteva, da imate na voljo slike – v resničnem svetu pa morda ne boste mogli dobiti učnih podatkov, ki bi ustrezali slikam, ki jih zajema kamera vaše naprave. Tej težavi se lahko izognete tako, da model učite neposredno iz naprave z API-jem za učenje in uporabite slike, zajete z napravo IoT.

* Preberite več o API-ju za učenje v [hitrem začetku uporabe SDK-ja Custom Vision](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/quickstarts/image-classification?WT.mc_id=academic-17441-jabenn&tabs=visual-studio&pivots=programming-language-python)

## Naloga

[Odzivanje na rezultate klasifikacije](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->