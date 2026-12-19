# Varude kontrollimine asjade interneti seadmega

![Selle õppetunni ülevaade visandina](../../../../../translated_images/et/lesson-20.0211df9551a8abb3.webp)

> Visandi autor [Nitya Narasimhan](https://github.com/nitya). Suurema versiooni vaatamiseks klõpsake pilti.

## Loengueelne viktoriin

[Loengueelne viktoriin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/39)

## Sissejuhatus

Eelmises õppetunnis õppisite, kuidas objektituvastust jaemüügis kasutada. Samuti õppisite, kuidas treenida objektituvastit varude tuvastamiseks. Selles õppetunnis saate teada, kuidas kasutada objektituvastit asjade interneti seadmes varude loendamiseks.

Selles õppetunnis käsitleme järgmist:

* [Varude loendamine](#stock-counting)
* [Objektituvastile helistamine asjade interneti seadmest](#call-your-object-detector-from-your-iot-device)
* [Piirdekastid](#bounding-boxes)
* [Mudel uuesti treenimine](#retrain-the-model)
* [Varude loendamine](#count-stock)

> 🗑 See on selle projekti viimane õppetund. Seega ärge unustage pärast õppetunni ja ülesande läbimist oma pilveteenuseid koristada. Ülesande täitmiseks läheb neid teenuseid vaja, nii et tehke ülesanne kindlasti kõigepealt ära.
>
> Vajaduse korral järgige juhiseid juhendist [projekti koristamise kohta](../../../clean-up.md) .

## Varude loendamine

Objektituvastit saab kasutada varude kontrollimiseks: loendada kaupa või tagada, et kaup oleks seal, kus see peaks olema. Kaameratega asjade interneti seadmeid saab paigaldada kogu kauplusesse varude jälgimiseks, alustades kriitilistest kohtadest, kus on oluline kaupa juurde panna, näiteks aladest, kus hoitakse väikeses koguses kalleid tooteid.

Näiteks kui kaamera on suunatud riiulile, kuhu mahub 8 tomatipüree purki, ja objektituvasti tuvastab ainult 7 purki, siis üks purk puudub ja riiulile tuleb kaupa juurde panna.

![Riiulil 7 tomatipüree purki, ülemisel riiulitasandil 4 ja nende peal 3](../../../../../translated_images/et/stock-7-cans-tomato-paste.f86059cc573d7bec.webp)

Ülaloleval pildil on objektituvasti tuvastanud riiulil 7 tomatipüree purki, kuigi sinna mahub 8 purki. Asjade interneti seade saab lisaks teavitusele kauba lisamise vajaduse kohta näidata ka puuduva toote asukohta. See on oluline teave, kui kasutate riiulite täitmiseks roboteid.

> 💁 Olenevalt kauplusest ja toote populaarsusest ei pruugita riiulit täita, kui puudu on ainult üks purk. Peate koostama algoritmi, mis määrab täitmise vajaduse toodete, klientide ja muude kriteeriumide põhjal.

✅ Millistes muudes olukordades saaksite ühendada objektituvastuse ja robotid?

Mõnikord võib riiulil olla vale kaup. See võib juhtuda inimliku eksimuse tõttu riiuli täitmisel või siis, kui klient muudab ostu osas meelt ja paneb toote tagasi esimesse ettejuhtuvasse kohta. Kui tegemist on mitterikneva kaubaga, näiteks konservidega, on see lihtsalt tüütu. Kui aga tegu on kiirestirikneva kaubaga, näiteks külmutatud või jahutatud toodetega, võib see tähendada, et toodet ei saa enam müüa, sest võib olla võimatu kindlaks teha, kui kaua see sügavkülmast väljas oli.

Objektituvastuse abil saab tuvastada ootamatuid esemeid ning anda inimesele või robotile märku, et ese tuleb kohe pärast tuvastamist tagasi viia.

![Tomatipüree riiulil ekslikult olev maisipurk](../../../../../translated_images/et/stock-rogue-corn.be1f3ada8c457854.webp)

Ülaloleval pildil on maisipurk pandud tomatipüree kõrvale riiulile. Objektituvasti on selle tuvastanud, võimaldades asjade interneti seadmel anda inimesele või robotile märku, et purk tuleb õigesse kohta tagasi viia.

## Objektituvastile helistamine asjade interneti seadmest

Eelmises õppetunnis treenitud objektituvastit saab kasutada asjade interneti seadmest.

### Ülesanne – avaldage objektituvasti iteratsioon

Iteratsioone avaldatakse Custom Visioni portaalis.

1. Avage Custom Visioni portaal aadressil [CustomVision.ai](https://customvision.ai) ja logige sisse, kui te pole seda juba teinud. Seejärel avage oma `stock-detector` projekt.

1. Valige **Jõudlus** vahekaart ülaosas olevate valikute hulgast

1. Valige külje peal olevast loendist *Iteratsioonid* uusim iteratsioon

1. Valige iteratsiooni juures nupp **Avalda** iteratsiooni jaoks

    ![Avaldamisnupp](../../../../../translated_images/et/custom-vision-object-detector-publish-button.34ee379fc650ccb9.webp)

1. Valige dialoogis *Mudeli avaldamine* seadistage *ennustusressursiks* see `stock-detector-prediction` ressurss, mille lõite eelmises õppetunnis. Jätke nimeks `Iteration2`ja valige nupp **Avalda** .

1. Kui avaldamine on lõppenud, valige nupp **Ennustuse URL** . Kuvatakse ennustuse API üksikasjad, mida vajate mudelile asjade interneti seadmest helistamiseks. Alumise jaotise nimi on *Kui teil on pildifail*, ja need on vajalikud üksikasjad. Kopeerige kuvatav URL, mis näeb välja umbes selline:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/detect/iterations/Iteration2/image
    ```

    Kus `<location>` on asukoht, mida kasutasite kohandatud nägemisressursi loomisel, ja `<id>` on pikk tähtedest ja numbritest koosnev ID.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/et/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Uue iteratsiooni avaldamisel saab see teise nime. Kuidas saaksite muuta iteratsiooni, mida asjade interneti seade kasutab?

### Ülesanne – kasutage objektituvastit asjade interneti seadmest

Järgige allolevat sobivat juhendit, et kasutada objektituvastit asjade interneti seadmest:

* [Arduino – Wio Terminal](wio-terminal-object-detector.md)
* [Üheplaadiarvuti – Raspberry Pi/Virtuaalne seade](single-board-computer-object-detector.md)

## Piirdekastid

Objektituvasti tagastab lisaks tuvastatud objektidele, nende siltidele ja tõenäosustele ka objektide piirdekastid. Need näitavad, kus objektituvasti objekti tuvastas, ning millise tõenäosusega.

> 💁 Piirdekast on kast, mis märgib tuvastatud objekti sisaldava ala ehk objekti piirjooned.

Ennustuse tulemused vahekaardil **Ennustused** on Custom Visionis näidatud ennustamiseks saadetud pildile joonistatud piirdekastidena.

![Riiulil 4 tomatipüree purki, mille nelja tuvastuse ennustused on 35,8%, 33,5%, 25,7% ja 16,6%](../../../../../translated_images/et/custom-vision-stock-prediction.942266ab1bcca341.webp)

Ülaloleval pildil tuvastati 4 tomatipüree purki. Tulemuses on iga tuvastatud objekti ümber joonistatud punane ruut, mis näitab selle objekti piirdekasti.

✅ Avage Custom Visionis ennustused ja vaadake piirdekaste.

Piirdekast määratakse 4 väärtusega: ülemine serv, vasak serv, kõrgus ja laius. Need väärtused on skaalal 0–1 ning näitavad asukohta protsendina pildi suurusest. Alguspunkt ((asukoht 0,0)) asub pildi ülemises vasakus nurgas, seega näitab ülemise serva väärtus kaugust pildi ülaosast ning piirdekasti alumine serv asub ülemisest servast kõrguse võrra allpool.

![Tomatipüree purgi ümber olev piirdekast](../../../../../translated_images/et/bounding-box.1420a7ea0d3d15f7.webp)

Ülaloleva pildi laius on 600 pikslit ja kõrgus 800 pikslit. Piirdekast algab 320 pikslit ülaltpoolt, seega on ülemise serva koordinaat 0,4 (800 × 0,4 = 320). Vasakult alustades algab piirdekast 240 piksli kaugusel, seega on vasaku serva koordinaat 0,4 (600 × 0,4 = 240). Piirdekasti kõrgus on 240 pikslit, seega on kõrguse väärtus 0,3 (800 × 0,3 = 240). Piirdekasti laius on 120 pikslit, seega on laiuse väärtus 0,2 (600 × 0,2 = 120).

| Koordinaat | Väärtus |
| ---------- | ----: |
| Ülemine serv        | 0.4   |
| Vasak serv       | 0.4   |
| Kõrgus     | 0.3   |
| Laius      | 0.2   |

Protsentväärtuste kasutamine skaalal 0–1 tähendab, et olenemata pildi suurusest algab piirdekast 0,4 kaugusel vasakust servast ja ülevalt ning selle kõrgus on 0,3 ja laius 0,2 pildi vastavast mõõtmest.

Tuvastuse täpsuse hindamiseks saate kasutada piirdekaste koos tõenäosustega. Näiteks võib objektituvasti tuvastada mitu kattuvat objekti, näiteks tuvastada ühe purgi teise sees. Teie kood saab piirdekaste uurida, mõista, et see on võimatu, ja eirata objekte, mis teiste objektidega märkimisväärselt kattuvad.

![Kaks kattuvat piirdekasti tomatipüree purgi ümber](../../../../../translated_images/et/overlap-object-detection.d431e03cae75072a.webp)

Ülaltoodud näites tähistas üks piirdekast tomatipüree purki, mille ennustuse tõenäosus oli 78,3%. Teine piirdekast on veidi väiksem ja asub esimese sees, selle tõenäosus on 64,3%. Kood saab piirdekaste kontrollida, näha, et need kattuvad täielikult, ning väiksema tõenäosusega tuvastuse eirata, sest üks purk ei saa olla teise sees.

✅ Kas suudate mõelda olukorrale, kus ühe objekti tuvastamine teise objekti sees on põhjendatud?

## Mudel uuesti treenimine

Nagu pildiklassifikaatori puhul, saate mudelit uuesti treenida asjade interneti seadmega jäädvustatud andmete abil. Nende pärismaailma andmete kasutamine tagab, et mudel töötab asjade interneti seadmes hästi.

Erinevalt pildiklassifikaatorist ei saa te lihtsalt pilti sildistada. Selle asemel peate üle vaatama kõik mudeli tuvastatud piirdekastid. Kui kast on vale objekti ümber, tuleb see kustutada; kui see asub vales kohas, tuleb seda kohandada.

### Ülesanne – treenige mudel uuesti

1. Jäädvustage asjade interneti seadmega kindlasti mitmesuguseid pilte.

1. Valige vahekaardil **Ennustused** pilt. Näete punaseid kaste, mis tähistavad tuvastatud objektide piirdekaste.

1. Vaadake kõik piirdekastid ükshaaval läbi. Valige esmalt kast ning näete hüpikakent sildiga. Vajaduse korral kasutage piirdekasti nurkades olevaid pidemeid suuruse muutmiseks. Kui silt on vale, eemaldage see nupuga **X** ja lisage õige silt. Kui piirdekast ei sisalda objekti, kustutage see prügikasti nupuga.

1. Kui olete lõpetanud, sulgege redaktor. Pilt liigub vahekaardilt **Ennustused** vahekaardile **Treeningpildid** . Korrake seda kõigi ennustuste puhul.

1. Kasutage nuppu **Treenimine** mudeli uuesti treenimiseks. Kui treenimine on lõppenud, avaldage iteratsioon ja uuendage asjade interneti seadet, et see kasutaks uue iteratsiooni URL-i.

1. Juurutage kood uuesti ja katsetage asjade interneti seadet.

## Varude loendamine

Tuvastatud objektide arvu ja piirdekastide abil saate riiulil olevat kaupa loendada.

### Ülesanne – loendage varusid

Järgige allolevat sobivat juhendit, et loendada kaupa asjade interneti seadme objektituvasti tulemuste põhjal:

* [Arduino – Wio Terminal](wio-terminal-count-stock.md)
* [Üheplaadiarvuti – Raspberry Pi/Virtuaalne seade](single-board-computer-count-stock.md)

---

## 🚀 Väljakutse

Kas suudate tuvastada vale kauba? Treenige mudelit mitme objektiga ja muutke seejärel rakendust, et see annaks märku vale kauba tuvastamisel.

Võite minna veelgi kaugemale ning tuvastada samal riiulil kõrvuti paiknevaid kaupu ja piirdekastidele piirangud seades kontrollida, kas midagi on pandud valesse kohta.

## Loengujärgne viktoriin

[Loengujärgne viktoriin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/40)

## Ülevaade ja iseseisev õpe

* Lisateavet otsast lõpuni varude tuvastamise süsteemi arhitektuuri kohta leiate juhendist [Microsoft Docsi lahendusmuster „Laost otsas toodete tuvastamine ääreseadmes“](https://docs.microsoft.com/hybrid/app-solutions/pattern-out-of-stock-at-edge?WT.mc_id=academic-17441-jabenn)
* Vaadake videot, et tutvuda teiste võimalustega luua mitmesuguseid asjade interneti ja pilveteenuseid ühendavaid otsast lõpuni jaemüügilahendusi: [Jaemüügilahenduse telgitagused – praktiline juhend! YouTube'i video](https://www.youtube.com/watch?v=m3Pc300x2Mw).

## Ülesanne

[Kasutage ääreseadmes oma objektituvastit](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->