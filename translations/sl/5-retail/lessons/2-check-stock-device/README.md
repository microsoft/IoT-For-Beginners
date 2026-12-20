# Preverjanje zaloge z napravo IoT

![Pregled te lekcije v obliki sketchnota](../../../../../translated_images/sl/lesson-20.0211df9551a8abb3.webp)

> Sketchnot je ustvarila [Nitya Narasimhan](https://github.com/nitya). Kliknite sliko za večjo različico.

## Preverjanje pred predavanjem

[Preverjanje pred predavanjem](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/39)

## Uvod

V prejšnji lekciji ste spoznali različne načine uporabe zaznavanja predmetov v maloprodaji. Naučili ste se tudi, kako usposobiti zaznavalnik predmetov za prepoznavanje zaloge. V tej lekciji se boste naučili, kako zaznavalnik predmetov uporabiti v napravi IoT za štetje zaloge.

V tej lekciji bomo obravnavali:

* [Štetje zaloge](#stock-counting)
* [Klicanje zaznavalnika predmetov iz naprave IoT](#call-your-object-detector-from-your-iot-device)
* [Omejitveni okvirji](#bounding-boxes)
* [Ponovno usposabljanje modela](#retrain-the-model)
* [Štetje zaloge](#count-stock)

> 🗑 To je zadnja lekcija v tem projektu, zato po končani lekciji in nalogi ne pozabite počistiti svojih storitev v oblaku. Storitve boste potrebovali za dokončanje naloge, zato jo najprej dokončajte.
>
> Po potrebi si oglejte [vodnik za čiščenje projekta](../../../clean-up.md) za navodila, kako to storiti.

## Štetje zaloge

Zaznavalnike predmetov lahko uporabite za preverjanje zaloge, bodisi s štetjem zaloge bodisi s preverjanjem, ali je zaloga na pričakovanem mestu. Naprave IoT s kamerami lahko namestite po vsej trgovini za spremljanje zaloge, najprej na kritičnih mestih, kjer je pomembno, da so izdelki ponovno založeni, na primer tam, kjer so na zalogi manjše količine izdelkov visoke vrednosti.

Če je na primer kamera usmerjena proti policam, na katere lahko postavite 8 pločevink paradižnikove mezge, zaznavalnik predmetov pa zazna samo 7 pločevink, potem ena manjka in jo je treba dodati na zalogo.

![7 pločevink paradižnikove mezge na polici, 4 v zgornji vrsti in 3 na vrhu](../../../../../translated_images/sl/stock-7-cans-tomato-paste.f86059cc573d7bec.webp)

Na zgornji sliki je zaznavalnik predmetov na polici, na katero lahko postavite 8 pločevink, zaznal 7 pločevink paradižnikove mezge. Naprava IoT lahko pošlje obvestilo, da je treba zalogo dopolniti, lahko pa tudi navede lokacijo manjkajočega izdelka. To so pomembni podatki, če za polnjenje polic uporabljate robote.

> 💁 Glede na trgovino in priljubljenost izdelka verjetno ne bi dopolnjevali zaloge, če bi manjkala samo ena pločevinka. Ustvariti bi morali algoritem, ki glede na vaše izdelke, stranke in druga merila določi, kdaj je treba dopolniti zalogo.

✅ V katerih drugih primerih bi lahko združili zaznavanje predmetov in robote?

Včasih so na policah napačni izdelki. Do tega lahko pride zaradi človeške napake pri dopolnjevanju zaloge ali ker si stranke premislijo in izdelek odložijo na prvo prosto mesto. Če gre za nepokvarljiv izdelek, kot je konzervirana hrana, je to le nevšečnost. Če pa gre za pokvarljiv izdelek, kot so zamrznjena ali ohlajena živila, to lahko pomeni, da izdelka ni več mogoče prodati, saj morda ni mogoče ugotoviti, koliko časa je bil zunaj zamrzovalnika.

Zaznavanje predmetov lahko uporabite za zaznavanje nepričakovanih izdelkov in tako opozorite človeka ali robota, naj izdelek vrne na pravo mesto, takoj ko ga zazna.

![Zablodela pločevinka mlade koruze na polici s paradižnikovo mezgo](../../../../../translated_images/sl/stock-rogue-corn.be1f3ada8c457854.webp)

Na zgornji sliki je bila pločevinka mlade koruze odložena na polico poleg paradižnikove mezge. Zaznavalnik predmetov jo je zaznal, zato lahko naprava IoT obvesti človeka ali robota, naj pločevinko vrne na pravo mesto.

## Klicanje zaznavalnika predmetov iz naprave IoT

Zaznavalnik predmetov, ki ste ga usposobili v prejšnji lekciji, lahko pokličete iz naprave IoT.

### Naloga – objavite iteracijo zaznavalnika predmetov

Iteracije objavljate na portalu Custom Vision.

1. Odprite portal Custom Vision na naslovu [CustomVision.ai](https://customvision.ai) in se prijavite, če še niste prijavljeni. Nato odprite svoj `stock-detector` projekt.

1. Med možnostmi na vrhu izberite zavihek **Učinkovitost** .

1. Na seznamu ob strani izberite najnovejšo iteracijo v razdelku *Iteracije* .

1. Za iteracijo kliknite gumb **Objavi** .

    ![Gumb za objavo](../../../../../translated_images/sl/custom-vision-object-detector-publish-button.34ee379fc650ccb9.webp)

1. V pogovornem oknu *Objavi model* nastavite *vir za napovedovanje* na `stock-detector-prediction` vir, ki ste ga ustvarili v prejšnji lekciji. Ime pustite nespremenjeno `Iteration2`, nato izberite gumb **Objavi** .

1. Ko je objava končana, kliknite gumb **URL za napovedovanje** . Prikazale se bodo podrobnosti API-ja za napovedovanje, ki jih boste potrebovali za klic modela iz naprave IoT. Spodnji razdelek je označen z naslovom *Če imate slikovno datoteko*, in to so podrobnosti, ki jih potrebujete. Kopirajte prikazani URL, ki bo podoben temu:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/detect/iterations/Iteration2/image
    ```

    Pri čemer `<location>` označuje lokacijo, ki ste jo uporabili pri ustvarjanju vira Custom Vision, `<id>` pa je dolg ID, sestavljen iz črk in številk.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/sl/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Ko objavite novo iteracijo, bo imela drugačno ime. Kako bi spremenili iteracijo, ki jo uporablja naprava IoT?

### Naloga – uporabite zaznavalnik predmetov iz naprave IoT

Upoštevajte ustrezna navodila spodaj za uporabo zaznavalnika predmetov iz naprave IoT:

* [Arduino – Wio Terminal](wio-terminal-object-detector.md)
* [Enoploščni računalnik – Raspberry Pi/Navidezna naprava](single-board-computer-object-detector.md)

## Omejitveni okvirji

Ko uporabite zaznavalnik predmetov, prejmete zaznane predmete z njihovimi oznakami in verjetnostmi, pa tudi omejitvene okvirje predmetov. Ti določajo, kje je zaznavalnik predmetov zaznal predmet z določeno verjetnostjo.

> 💁 Omejitveni okvir je okvir, ki določa območje, v katerem je zaznani predmet, oziroma meje predmeta.

Rezultati napovedovanja na zavihku **Napovedi** v storitvi Custom Vision prikazujejo omejitvene okvirje, narisane na sliki, poslani v napovedovanje.

![4 pločevinke paradižnikove mezge na polici z napovedmi za 4 zaznave: 35,8 %, 33,5 %, 25,7 % in 16,6 %](../../../../../translated_images/sl/custom-vision-stock-prediction.942266ab1bcca341.webp)

Na zgornji sliki so bile zaznane 4 pločevinke paradižnikove mezge. V rezultatih je okoli vsakega zaznanega predmeta narisan rdeč kvadrat, ki označuje omejitveni okvir predmeta na sliki.

✅ Odprite napovedi v storitvi Custom Vision in si oglejte omejitvene okvirje.

Omejitveni okvirji so določeni s 4 vrednostmi: zgornjim robom, levim robom, višino in širino. Te vrednosti so na lestvici od 0 do 1 in predstavljajo položaje kot delež velikosti slike. Izhodišče (položaj 0,0) je v zgornjem levem kotu slike, zato vrednost za zgornji rob pomeni razdaljo od vrha, spodnji rob omejitvenega okvirja pa je vsota zgornjega roba in višine.

![Omejitveni okvir okoli pločevinke paradižnikove mezge](../../../../../translated_images/sl/bounding-box.1420a7ea0d3d15f7.webp)

Zgornja slika je široka 600 slikovnih pik in visoka 800 slikovnih pik. Omejitveni okvir se začne 320 slikovnih pik od vrha, zato je koordinata zgornjega roba 0,4 (800 × 0,4 = 320). Od levega roba se omejitveni okvir začne 240 slikovnih pik v desno, zato je koordinata levega roba 0,4 (600 × 0,4 = 240). Višina omejitvenega okvirja je 240 slikovnih pik, zato je vrednost višine 0,3 (800 × 0,3 = 240). Širina omejitvenega okvirja je 120 slikovnih pik, zato je vrednost širine 0,2 (600 × 0,2 = 120).

| Koordinata | Vrednost |
| ---------- | ----: |
| Zgornji rob        | 0.4   |
| Levi rob       | 0.4   |
| Višina     | 0.3   |
| Širina      | 0.2   |

Uporaba odstotnih vrednosti od 0 do 1 pomeni, da se ne glede na velikost slike omejitveni okvir začne 0,4 poti od levega in zgornjega roba ter meri 0,3 višine in 0,2 širine slike.

Omejitvene okvirje lahko skupaj z verjetnostmi uporabite za oceno natančnosti zaznave. Zaznavalnik predmetov lahko na primer zazna več predmetov, ki se prekrivajo, denimo pločevinko znotraj druge pločevinke. Vaša koda lahko pregleda omejitvene okvirje, ugotovi, da to ni mogoče, in prezre predmete, ki se znatno prekrivajo z drugimi.

![Dva prekrivajoča se omejitvena okvirja okoli pločevinke paradižnikove mezge](../../../../../translated_images/sl/overlap-object-detection.d431e03cae75072a.webp)

V zgornjem primeru je en omejitveni okvir označeval napovedano pločevinko paradižnikove mezge z verjetnostjo 78,3 %. Drugi omejitveni okvir je nekoliko manjši in je znotraj prvega; njegova verjetnost je 64,3 %. Vaša koda lahko preveri omejitvena okvirja, ugotovi, da se popolnoma prekrivata, in prezre nižjo verjetnost, saj ena pločevinka ne more biti znotraj druge.

✅ Se lahko spomnite primera, v katerem je smiselno zaznati en predmet znotraj drugega?

## Ponovno usposabljanje modela

Tako kot pri klasifikatorju slik lahko model ponovno usposobite s podatki, zajetimi z napravo IoT. Z uporabo podatkov iz resničnega okolja boste zagotovili, da model dobro deluje, ko ga uporabljate v napravi IoT.

V nasprotju s klasifikatorjem slik slike ne morete zgolj označiti. Pregledati morate vsak omejitveni okvir, ki ga zazna model. Če okvir obdaja napačen predmet, ga je treba izbrisati; če je na napačnem mestu, ga je treba prilagoditi.

### Naloga – ponovno usposobite model

1. Z napravo IoT zajemite različne slike.

1. Na zavihku **Napovedi** izberite sliko. Rdeči okvirji označujejo omejitvene okvirje zaznanih predmetov.

1. Preglejte vsak omejitveni okvir. Najprej ga izberite; prikazalo se bo pojavno okno z oznako. Po potrebi z ročicami na vogalih omejitvenega okvirja prilagodite njegovo velikost. Če je oznaka napačna, jo odstranite z gumbom **X** in dodajte pravilno oznako. Če omejitveni okvir ne vsebuje predmeta, ga izbrišite z gumbom koša.

1. Ko končate, zaprite urejevalnik in slika se bo premaknila z zavihka **Napovedi** na zavihek **Učne slike** . Postopek ponovite za vse napovedi.

1. Za ponovno usposabljanje modela uporabite gumb **Uči** . Ko je usposabljanje končano, objavite iteracijo in posodobite napravo IoT, da bo uporabljala URL nove iteracije.

1. Znova namestite kodo in preizkusite napravo IoT.

## Štetje zaloge

S kombinacijo števila zaznanih predmetov in omejitvenih okvirjev lahko preštejete zalogo na polici.

### Naloga – preštejte zalogo

Upoštevajte ustrezna navodila spodaj za štetje zaloge z rezultati zaznavalnika predmetov v napravi IoT:

* [Arduino – Wio Terminal](wio-terminal-count-stock.md)
* [Enoploščni računalnik – Raspberry Pi/Navidezna naprava](single-board-computer-count-stock.md)

---

## 🚀 Izziv

Ali lahko zaznate napačno zalogo? Usposobite model na več predmetih, nato posodobite aplikacijo, da vas opozori, če zazna napačno zalogo.

Lahko greste še korak dlje: zaznavajte zalogo, postavljeno drugo ob drugi na isti polici, in z določanjem meja omejitvenih okvirjev preverite, ali je bil kak izdelek odložen na napačno mesto.

## Preverjanje po predavanju

[Preverjanje po predavanju](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/40)

## Ponovitev in samostojno učenje

* Več o načrtovanju celovitega sistema za zaznavanje zaloge preberite v vodniku z vzorcem [Zaznavanje pomanjkanja zaloge na robu v dokumentaciji Microsoft Docs](https://docs.microsoft.com/hybrid/app-solutions/pattern-out-of-stock-at-edge?WT.mc_id=academic-17441-jabenn)
* Oglejte si še druge načine za izdelavo celovitih maloprodajnih rešitev, ki združujejo različne storitve IoT in oblaka, v tem videoposnetku: [V zakulisju maloprodajne rešitve – praktični prikaz! na YouTubu](https://www.youtube.com/watch?v=m3Pc300x2Mw).

## Naloga

[Uporabite zaznavalnik predmetov na robu](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->