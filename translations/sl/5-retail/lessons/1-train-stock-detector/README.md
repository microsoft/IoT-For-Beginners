# Usposobite zaznavalnik zaloge

![Pregledna sketchnote ilustracija te lekcije](../../../../../translated_images/sl/lesson-19.cf6973cecadf080c.webp)

> Sketchnote je ustvarila [Nitya Narasimhan](https://github.com/nitya). Kliknite sliko za večjo različico.

Ta videoposnetek podaja pregled zaznavanja predmetov s storitvijo Azure Custom Vision, ki jo bomo obravnavali v tej lekciji.

[![Custom Vision 2 – preprosto zaznavanje predmetov | Oddaja Xamarin Show](https://img.youtube.com/vi/wtTYSyBUpFc/0.jpg)](https://www.youtube.com/watch?v=wtTYSyBUpFc)

> 🎥 Kliknite zgornjo sliko za ogled videoposnetka

## Kviz pred predavanjem

[Kviz pred predavanjem](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/37)

## Uvod

V prejšnjem projektu ste z umetno inteligenco usposobili klasifikator slik – model, ki lahko ugotovi, ali slika vsebuje nekaj, na primer zrelo ali nezrelo sadje. Druga vrsta modela umetne inteligence, ki se lahko uporablja s slikami, je zaznavalnik predmetov. Ti modeli slik ne razvrščajo po oznakah, temveč so usposobljeni za prepoznavanje predmetov in njihovo iskanje na slikah. Ne zaznajo le prisotnosti predmeta na sliki, temveč tudi, kje na sliki je. Tako lahko preštejete predmete na slikah.

V tej lekciji boste spoznali zaznavanje predmetov in njegovo uporabo v maloprodaji. Naučili se boste tudi, kako v oblaku usposobiti zaznavalnik predmetov.

V tej lekciji bomo obravnavali:

* [Zaznavanje predmetov](#object-detection)
* [Uporaba zaznavanja predmetov v maloprodaji](#use-object-detection-in-retail)
* [Usposabljanje zaznavalnika predmetov](#train-an-object-detector)
* [Preizkušanje zaznavalnika predmetov](#test-your-object-detector)
* [Ponovno usposabljanje zaznavalnika predmetov](#retrain-your-object-detector)

## Zaznavanje predmetov

Pri zaznavanju predmetov umetna inteligenca zaznava predmete na slikah. Za razliko od klasifikatorja slik, ki ste ga usposobili v prejšnjem projektu, pri zaznavanju predmetov ne napovedujemo najprimernejše oznake za celotno sliko, temveč iščemo enega ali več predmetov na sliki.

### Zaznavanje predmetov v primerjavi s klasifikacijo slik

Pri klasifikaciji slik se razvrsti celotna slika – določijo se verjetnosti, da se celotna slika ujema z vsako oznako. Dobite verjetnosti za vsako oznako, uporabljeno pri usposabljanju modela.

![Klasifikacija slike indijskih oreščkov in paradižnikove mezge](../../../../../translated_images/sl/image-classifier-cashews-tomato.bc2e16ab8f05cf9a.webp)

V zgornjem primeru sta dve sliki razvrščeni z modelom, usposobljenim za razvrščanje posod z indijskimi oreščki in pločevink paradižnikove mezge. Na prvi sliki je posoda z indijskimi oreščki, klasifikator slik pa je vrnil dva rezultata:

| Oznaka            | Verjetnost |
| -------------- | ----------: |
| `cashew nuts`  | 98.4%       |
| `tomato paste` | 1.6%        |

Na drugi sliki je pločevinka paradižnikove mezge, rezultati pa so:

| Oznaka            | Verjetnost |
| -------------- | ----------: |
| `cashew nuts`  | 0.7%        |
| `tomato paste` | 99.3%       |

Te vrednosti bi lahko uporabili z mejno vrednostjo v odstotkih za napoved, kaj je na sliki. Kaj pa, če bi slika vsebovala več pločevink paradižnikove mezge ali tako indijske oreščke kot paradižnikovo mezgo? Rezultati vam verjetno ne bi dali želenih informacij. Tu pride prav zaznavanje predmetov.

Pri zaznavanju predmetov model usposobimo za prepoznavanje predmetov. Namesto da mu posredujete slike, ki vsebujejo predmet, in ga učite, da vsaka slika pripada eni ali drugi oznaki, označite del slike, ki vsebuje določen predmet, in mu dodelite oznako. Na sliki lahko označite en predmet ali več njih. Tako se model nauči, kako je videti sam predmet, ne le, kako so videti slike, ki ga vsebujejo.

Ko ga nato uporabite za napovedovanje na slikah, namesto seznama oznak in odstotkov dobite seznam zaznanih predmetov, njihove omejitvene okvirje in verjetnost, da se predmet ujema z dodeljeno oznako.

> 🎓 *Omejitveni okvirji* so okvirji okoli predmeta.

![Zaznavanje indijskih oreščkov in paradižnikove mezge](../../../../../translated_images/sl/object-detector-cashews-tomato.1af7c26686b4db0e.webp)

Zgornja slika vsebuje tako posodo z indijskimi oreščki kot tri pločevinke paradižnikove mezge. Zaznavalnik predmetov je zaznal indijske oreščke in vrnil omejitveni okvir, ki jih obdaja, skupaj z odstotno verjetnostjo, da okvir vsebuje predmet – v tem primeru 97,6 %. Zaznal je tudi tri pločevinke paradižnikove mezge in vrnil tri ločene omejitvene okvirje, po enega za vsako zaznano pločevinko, vsak pa ima odstotno verjetnost, da vsebuje pločevinko paradižnikove mezge.

✅ Razmislite o različnih primerih uporabe modelov umetne inteligence, ki delujejo na podlagi slik. Kateri bi zahtevali klasifikacijo in kateri zaznavanje predmetov?

### Kako deluje zaznavanje predmetov

Zaznavanje predmetov uporablja kompleksne modele strojnega učenja. Ti modeli sliko razdelijo na več celic, nato pa preverijo, ali je središče omejitvenega okvirja središče slike, ki se ujema z eno od slik, uporabljenih za usposabljanje modela. Lahko si predstavljate, da klasifikator slik deluje na različnih delih slike in išče ujemanja.

> 💁 To je zelo poenostavljena razlaga. Obstaja veliko tehnik za zaznavanje predmetov; več o njih si lahko preberete na strani [Zaznavanje predmetov na Wikipediji](https://wikipedia.org/wiki/Object_detection).

Obstaja več različnih modelov, ki lahko zaznavajo predmete. Posebej znan model je [YOLO (Pogledaš samo enkrat)](https://pjreddie.com/darknet/yolo/), ki je izjemno hiter in lahko zazna 20 različnih razredov predmetov, kot so ljudje, psi, steklenice in avtomobili.

✅ Več o modelu YOLO si preberite na [pjreddie.com/darknet/yolo/](https://pjreddie.com/darknet/yolo/)

Modele za zaznavanje predmetov je mogoče ponovno usposobiti s prenosnim učenjem, da zaznavajo predmete po meri.

## Uporaba zaznavanja predmetov v maloprodaji

Zaznavanje predmetov ima v maloprodaji veliko uporab. Nekaj primerov:

* **Preverjanje in štetje zaloge** – prepoznavanje, kdaj je zaloge na policah malo. Če je zaloge premalo, lahko osebje ali roboti prejmejo obvestilo, naj police znova založijo.
* **zaznavanje mask** – v trgovinah, kjer je med dogodki, povezanimi z javnim zdravjem, obvezno nošenje mask, lahko zaznavanje predmetov prepozna ljudi z maskami in brez njih.
* **Samodejno obračunavanje** – zaznavanje izdelkov, ki jih kupci vzamejo s polic v samopostrežnih trgovinah, in ustrezno zaračunavanje.
* **Zaznavanje nevarnosti** – prepoznavanje razbitih predmetov na tleh ali razlitih tekočin ter obveščanje čistilnega osebja.

✅ Raziščite: Katere druge možnosti uporabe zaznavanja predmetov v maloprodaji obstajajo?

## Usposabljanje zaznavalnika predmetov

Zaznavalnik predmetov lahko usposobite s storitvijo Custom Vision, podobno kot ste usposobili klasifikator slik.

### Naloga – ustvarite zaznavalnik predmetov

1. Za ta projekt ustvarite skupino virov z imenom `stock-detector`

1. Ustvarite brezplačen vir za usposabljanje Custom Vision in brezplačen vir za napovedovanje Custom Vision v `stock-detector` skupini virov. Poimenujte ju `stock-detector-training` in `stock-detector-prediction`.

    > 💁 Ustvarite lahko le en brezplačen vir za usposabljanje in en brezplačen vir za napovedovanje, zato počistite vire iz prejšnjih lekcij.

    > ⚠️ Po potrebi si oglejte [navodila za ustvarjanje virov za usposabljanje in napovedovanje iz projekta 4, lekcije 1](../../../4-manufacturing/lessons/1-train-fruit-detector/README.md#task---create-a-cognitive-services-resource).

1. Odprite portal Custom Vision na naslovu [CustomVision.ai](https://customvision.ai)in se prijavite z Microsoftovim računom, ki ste ga uporabili za svoj račun Azure.

1. Upoštevajte razdelek [Ustvarjanje novega projekta v hitrem začetku za izdelavo zaznavalnika predmetov v dokumentaciji Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#create-a-new-project) in ustvarite nov projekt Custom Vision. Uporabniški vmesnik se lahko spremeni, zato je ta dokumentacija vedno najnovejši vir informacij.

    Projekt poimenujte `stock-detector`.

    Ko ustvarjate projekt, uporabite `stock-detector-training` vir, ki ste ga ustvarili prej. Izberite *Zaznavanje predmetov* kot vrsto projekta in *Izdelki na policah* kot domeno.

    ![Nastavitve projekta Custom Vision z imenom fruit-quality-detector, brez opisa, z virom fruit-quality-detector-training, vrsto projekta »classification«, vrsto klasifikacije »multi class« in domeno »food«](../../../../../translated_images/sl/custom-vision-create-object-detector-project.32d4fb9aa8e7e737.webp)

    ✅ Domena izdelkov na policah je posebej namenjena zaznavanju zaloge na trgovskih policah. Več o različnih domenah preberite v dokumentaciji [Izbira domene v dokumentaciji Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/select-domain?WT.mc_id=academic-17441-jabenn#object-detection)

✅ Vzemite si nekaj časa za raziskovanje uporabniškega vmesnika Custom Vision za zaznavalnik predmetov.

### Naloga – usposobite zaznavalnik predmetov

Za usposabljanje modela potrebujete nabor slik s predmeti, ki jih želite zaznavati.

1. Zberite slike, ki vsebujejo predmet, ki ga želite zaznavati. Za vsak predmet potrebujete vsaj 15 slik iz različnih kotov in pri različnih svetlobnih pogojih, vendar jih je več bolje. Ta zaznavalnik predmetov uporablja domeno *Izdelki na policah* zato poskusite predmete postaviti, kot da bi bili na trgovski polici. Potrebovali boste tudi nekaj slik za preizkus modela. Če zaznavate več predmetov, naj nekatere testne slike vsebujejo vse predmete.

    > 💁 Slike z več različnimi predmeti se štejejo v najmanjše število 15 slik za vsak predmet na sliki.

    Slike naj bodo v formatu PNG ali JPEG in manjše od 6 MB. Če jih na primer ustvarite z iPhonom, so lahko v visoki ločljivosti in formatu HEIC, zato jih boste morali pretvoriti in morda zmanjšati. Več slik je bolje, število slik z zrelim in nezrelim sadjem pa naj bo podobno.

    Model je namenjen izdelkom na policah, zato poskusite predmete fotografirati na policah.

    Nekaj vzorčnih slik, ki jih lahko uporabite, najdete v mapi [slik](../../../../../5-retail/lessons/1-train-stock-detector/images) z indijskimi oreščki in paradižnikovo mezgo.

1. Upoštevajte razdelek [Nalaganje in označevanje slik v hitrem začetku za izdelavo zaznavalnika predmetov v dokumentaciji Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) za nalaganje učnih slik. Ustvarite ustrezne oznake glede na vrste predmetov, ki jih želite zaznavati.

    ![Pogovorna okna za nalaganje slik zrelih in nezrelih banan](../../../../../translated_images/sl/image-upload-object-detector.77c7892c3093cb59.webp)

    Ko okoli predmetov rišete omejitvene okvirje, naj bodo tesno ob predmetih. Označevanje vseh slik lahko traja nekaj časa, vendar orodje predlaga omejitvene okvirje, kar postopek pospeši.

    ![Označevanje paradižnikove mezge](../../../../../translated_images/sl/object-detector-tag-tomato-paste.f47c362fb0f0eb58.webp)

    > 💁 Če imate za vsak predmet več kot 15 slik, lahko model usposobite po 15 slikah in nato uporabite funkcijo **Predlagane oznake** Ta funkcija bo z usposobljenim modelom zaznala predmete na neoznačeni sliki. Nato lahko zaznane predmete potrdite ali jih zavrnete in znova narišete omejitvene okvirje. Tako lahko prihranite *veliko* časa.

1. Upoštevajte razdelek [Usposabljanje zaznavalnika v hitrem začetku za izdelavo zaznavalnika predmetov v dokumentaciji Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#train-the-detector) in usposobite zaznavalnik predmetov na označenih slikah.

    Izbirali boste lahko med vrstami usposabljanja. Izberite **Hitro usposabljanje**.

Zaznavalnik predmetov se bo nato usposobil. Usposabljanje bo trajalo nekaj minut.

## Preizkusite zaznavalnik predmetov

Ko je zaznavalnik predmetov usposobljen, ga lahko preizkusite tako, da mu posredujete nove slike, na katerih naj zazna predmete.

### Naloga – preizkusite zaznavalnik predmetov

1. Uporabite gumb **Hitri preizkus** za nalaganje testnih slik in preverjanje, ali so predmeti zaznani. Uporabite testne slike, ki ste jih ustvarili prej, ne pa slik, uporabljenih za usposabljanje.

    ![Zaznane 3 pločevinke paradižnikove mezge z verjetnostmi 38 %, 35,5 % in 34,6 %](../../../../../translated_images/sl/object-detector-detected-tomato-paste.52656fe87af4c37b.webp)

1. Preizkusite vse testne slike, ki so vam na voljo, in opazujte verjetnosti.

## Ponovno usposobite zaznavalnik predmetov

Ko preizkusite zaznavalnik predmetov, rezultati morda ne bodo takšni, kot jih pričakujete, podobno kot pri klasifikatorjih slik v prejšnjem projektu. Zaznavalnik predmetov lahko izboljšate tako, da ga znova usposobite s slikami, pri katerih se je zmotil.

Vsakič, ko uporabite možnost hitrega preizkusa za napoved, se shranita slika in rezultati. Te slike lahko uporabite za ponovno usposabljanje modela.

1. Uporabite zavihek **Napovedi** za iskanje slik, uporabljenih pri preizkušanju

1. Potrdite vse pravilne zaznave, izbrišite nepravilne in dodajte morebitne manjkajoče predmete.

1. Znova usposobite model in ga ponovno preizkusite.

---

## 🚀 Izziv

Kaj bi se zgodilo, če bi zaznavalnik predmetov uporabili za podobne izdelke, na primer pločevinke paradižnikove mezge in sesekljanega paradižnika iste znamke?

Če imate podobne izdelke, to preizkusite tako, da zaznavalniku predmetov dodate njihove slike.

## Kviz po predavanju

[Kviz po predavanju](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/38)

## Ponovitev in samostojno učenje

* Pri usposabljanju zaznavalnika predmetov ste verjetno videli vrednosti za *natančnost*, *priklic*, in *mAP* ki ocenjujejo ustvarjeni model. Več o teh vrednostih preberite v [razdelku Ocenjevanje zaznavalnika v hitrem začetku za izdelavo zaznavalnika predmetov v dokumentaciji Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#evaluate-the-detector)
* Več o zaznavanju predmetov preberite na strani [Zaznavanje predmetov na Wikipediji](https://wikipedia.org/wiki/Object_detection)

## Naloga

[Primerjava domen](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->