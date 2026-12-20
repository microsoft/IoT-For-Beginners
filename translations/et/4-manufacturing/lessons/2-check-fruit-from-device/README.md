# Kontrolli puuviljade kvaliteeti asjade interneti seadmega

![Selle õppetunni ülevaade sketšina](../../../../../translated_images/et/lesson-16.215daf18b00631fb.webp)

> Sketši autor [Nitya Narasimhan](https://github.com/nitya). Suurema versiooni nägemiseks klõpsake pilti.

## Loengueelne viktoriin

[Loengueelne viktoriin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/31)

## Sissejuhatus

Eelmises õppetunnis õppisite pildiklassifikaatorite kohta ja selle kohta, kuidas neid treenida head ja riknenud puuvilju tuvastama. Selle pildiklassifikaatori kasutamiseks asjade interneti rakenduses peate saama kaameraga pildi jäädvustada ja saatma selle pilve klassifitseerimiseks.

Selles õppetunnis saate teada kaamerasensoritest ja sellest, kuidas neid asjade interneti seadmega pildi jäädvustamiseks kasutada. Samuti saate teada, kuidas asjade interneti seadmest pildiklassifikaatorit käivitada.

Selles õppetunnis käsitleme järgmist:

* [Kaamerasensorid](#camera-sensors)
* [Pildi jäädvustamine asjade interneti seadmega](#capture-an-image-using-an-iot-device)
* [Pildiklassifikaatori avaldamine](#publish-your-image-classifier)
* [Piltide klassifitseerimine asjade interneti seadmest](#classify-images-from-your-iot-device)
* [Mudeli täiustamine](#Improve-the-model)

## Kaamerasensorid

Nagu nimigi ütleb, on kaamerasensorid kaamerad, mille saab asjade interneti seadmega ühendada. Need saavad teha üksikuid pilte või jäädvustada voogedastatavat videot. Mõned väljastavad töötlemata pildiandmeid, teised tihendavad pildiandmed pildifailiks, näiteks JPEG- või PNG-failiks. Tavaliselt on asjade interneti seadmetega töötavad kaamerad palju väiksemad ja väiksema eraldusvõimega, kui olete harjunud, kuid saadaval on ka suure eraldusvõimega kaameraid, mis konkureerivad tippklassi telefonidega. Saadaval on kõikvõimalikke vahetatavaid objektiive, mitme kaameraga lahendusi, infrapuna-termokaameraid ja ultraviolettkaameraid.

![Stseenist tulev valgus läbib objektiivi ja fokuseeritakse CMOS-andurile](../../../../../translated_images/et/cmos-sensor.75f9cd74decb1371.webp)

Enamik kaamerasensoreid kasutab pildiandureid, milles iga piksel on fotodiood. Objektiiv fokuseerib pildi pildiandurile ning tuhanded või miljonid fotodioodid tuvastavad igaühele langeva valguse ja salvestavad selle piksliandmetena.

> 💁 Objektiivid pööravad pildi ümber ja kaamerasensor pöörab selle seejärel uuesti õigeks. Nii toimib ka teie silm: nähtu tuvastatakse silma tagaosas tagurpidi ning aju pöörab selle õigeks.

> 🎓 Pildiandurit nimetatakse aktiivpikslisensoriks (APS), ning kõige populaarsem APS-i tüüp on komplementaarne metallioksiid-pooljuhtsensor ehk CMOS. Võib-olla olete kuulnud terminit CMOS-sensor, mida kasutatakse kaamerasensorite kohta.

Kaamerasensorid on digitaalsensorid, mis edastavad pildiandmeid digitaalsete andmetena, tavaliselt teeki kasutades; see teek pakub suhtlusvõimalusi. Kaamerad ühendatakse selliste protokollide abil nagu SPI, mis võimaldab neil edastada suuri andmekoguseid – pildid on palju suuremad kui üksikud arvväärtused, mida saadab näiteks temperatuuriandur.

✅ Millised piirangud kehtivad piltide suurusele asjade interneti seadmetes? Mõelge eelkõige mikrokontrolleri riistvara piirangutele.

## Pildi jäädvustamine asjade interneti seadmega

Saate kasutada asjade interneti seadet klassifitseeritava pildi jäädvustamiseks.

### Ülesanne – jäädvusta pilt asjade interneti seadmega

Järgige sobivat juhendit, et jäädvustada pilt asjade interneti seadmega:

* [Arduino – Wio Terminal](wio-terminal-camera.md)
* [Üheplaadiarvuti – Raspberry Pi](pi-camera.md)
* [Üheplaadiarvuti – virtuaalne seade](virtual-device-camera.md)

## Pildiklassifikaatori avaldamine

Treenisite pildiklassifikaatori eelmises õppetunnis. Enne kui saate seda asjade interneti seadmest kasutada, peate mudeli avaldama.

### Mudeli iteratsioonid

Eelmises õppetunnis mudelit treenides võisite märgata, et **Jõudluse** vahekaardil kuvatakse küljel iteratsioone. Mudelit esimest korda treenides oleksite näinud *1. iteratsioon* treenimisel. Kui täiustasite mudelit ennustuspiltide abil, oleksite näinud *2. iteratsioon* treenimisel.

Iga kord, kui mudelit treenite, luuakse uus iteratsioon. Nii saate jälgida mudeli eri versioone, mis on treenitud erinevate andmekogumitega. Kui teete **kiirtesti**, , saate rippmenüüst iteratsiooni valida, et võrrelda mitme iteratsiooni tulemusi.

Kui olete iteratsiooniga rahul, saate selle avaldada, et see oleks välistes rakendustes kasutatav. Nii saate jätta avaldatud versiooni oma seadmetes kasutusele ning samal ajal töötada mitme iteratsiooni jooksul uue versiooniga ja selle avaldada, kui olete tulemusega rahul.

### Ülesanne – iteratsiooni avaldamine

Iteratsioone avaldatakse Custom Visioni portaalis.

1. Avage Custom Visioni portaal aadressil [CustomVision.ai](https://customvision.ai) ja logige sisse, kui te pole seda veel teinud. Seejärel avage oma `fruit-quality-detector` projekt.

1. Valige ülaosas olevate valikute seast vahekaart **Jõudlus** .

1. Valige küljel olevast loendist *Iteratsioonid* uusim iteratsioon

1. Valige iteratsiooni **Avalda** nupp

    ![Avaldamisnupp](../../../../../translated_images/et/custom-vision-publish-button.b7174e1977b0c33b.webp)

1. Avage dialoogis *Mudeli avaldamine* seade *Ennustusressurss* suvandile `fruit-quality-detector-prediction` eelmises õppetunnis loodud ressurss. Jätke nimi väärtuseks `Iteration2`ja klõpsake nuppu **Avalda** .

1. Pärast avaldamist valige nupp **Ennustuse URL** . Kuvatakse ennustus-API üksikasjad, mida vajate mudeli käivitamiseks asjade interneti seadmest. Alumise jaotise pealkiri on *Kui teil on pildifail*, ning just selle jaotise üksikasju vajate. Kopeerige kuvatav URL, mis näeb välja umbes selline:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/classify/iterations/Iteration2/image
    ```

    Kus `<location>` on asukoht, mille valisite kohandatud nägemisressursi loomisel, ja `<id>` on pikk tähtedest ja numbritest koosnev ID.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/et/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Uue iteratsiooni avaldamisel on sellel teistsugune nimi. Kuidas saaksite muuta iteratsiooni, mida asjade interneti seade kasutab?

## Piltide klassifitseerimine asjade interneti seadmest

Nüüd saate nende ühenduseandmete abil käivitada pildiklassifikaatori asjade interneti seadmest.

### Ülesanne – klassifitseeri pilte asjade interneti seadmest

Järgige sobivat juhendit, et klassifitseerida pilte asjade interneti seadmega:

* [Arduino – Wio Terminal](wio-terminal-classify-image.md)
* [Üheplaadiarvuti – Raspberry Pi/Virtuaalne asjade interneti seade](single-board-computer-classify-image.md)

## Mudeli täiustamine

Võite märgata, et asjade interneti seadmega ühendatud kaamerat kasutades saadud tulemused ei vasta ootustele. Ennustused pole alati nii täpsed kui arvutist üles laaditud piltide puhul. Põhjus on selles, et mudelit treeniti teistsuguste andmetega kui need, mida ennustamiseks kasutatakse.

Pildiklassifikaatorist parimate tulemuste saamiseks tuleks mudel treenida piltidega, mis on ennustamiseks kasutatavate piltidega võimalikult sarnased. Kui kasutasite treeningpiltide jäädvustamiseks näiteks telefoni kaamerat, erinevad pildikvaliteet, teravus ja värvid asjade interneti seadmega ühendatud kaamera omadest.

![Kaks banaanipilti: üks asjade interneti seadmega tehtud väikese eraldusvõimega ja halva valgustusega pilt ning teine telefoniga tehtud suure eraldusvõimega ja hea valgustusega pilt](../../../../../translated_images/et/banana-picture-compare.174df164dc326a42.webp)

Ülaltoodud pildil on vasakpoolne banaanifoto tehtud Raspberry Pi kaameraga ja parempoolne foto samast banaanist samas kohas iPhone'iga. Kvaliteedierinevus on märgatav – iPhone'i pilt on teravam, erksamate värvide ja suurema kontrastsusega.

✅ Mis veel võib põhjustada asjade interneti seadmega jäädvustatud piltide valesid ennustusi? Mõelge keskkonnale, kus asjade interneti seadet võidakse kasutada, ja teguritele, mis võivad jäädvustatavat pilti mõjutada.

Mudeli täiustamiseks saate selle uuesti treenida asjade interneti seadmega jäädvustatud piltide abil.

### Ülesanne – täiusta mudelit

1. Klassifitseerige asjade interneti seadmega mitu pilti nii küpsetest kui ka toorestest puuviljadest.

1. Treenige mudelit Custom Visioni portaalis uuesti, kasutades vahekaardil *Ennustused* olevaid pilte.

    > ⚠️ Vajaduse korral vaadake [1. õppetunni juhiseid klassifikaatori uuesti treenimise kohta](../1-train-fruit-detector/README.md#retrain-your-image-classifier).

1. Kui teie pildid erinevad algsetest treeningpiltidest väga palju, saate kõik algsed pildid kustutada, valides need vahekaardil *Treeningpildid* ja klõpsates nuppu **Kustuta** . Pildi valimiseks viige kursor selle kohale; ilmub linnuke. Pildi valimiseks või valiku tühistamiseks klõpsake linnukest.

1. Treenige ülaltoodud juhiste järgi mudelist uus iteratsioon ja avaldage see.

1. Uuendage koodis lõpp-punkti URL-i ja käivitage rakendus uuesti.

1. Korrake neid samme, kuni olete ennustuste tulemustega rahul.

---

## 🚀 Väljakutse

Kui palju mõjutavad ennustust pildi eraldusvõime ja valgustus?

Proovige muuta seadme koodis piltide eraldusvõimet ja vaadake, kas see mõjutab piltide kvaliteeti. Proovige muuta ka valgustust.

Kui looksiksite tootmisseadme, mida müüa taludele või tehastele, kuidas tagaksite, et see annaks alati ühtlaseid tulemusi?

## Loengujärgne viktoriin

[Loengujärgne viktoriin](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/32)

## Kordamine ja iseseisev õppimine

Treenisite kohandatud nägemismudeli portaalis. See eeldab, et pildid on juba olemas – päriselus ei pruugi teil olla võimalik hankida treeningandmeid, mis vastavad seadme kaameraga jäädvustatule. Sellest saab mööda, kui treenite otse seadmest treening-API abil ja kasutate asjade interneti seadmega jäädvustatud pilte.

* Lugege treening-API kohta juhendist [Custom Visioni SDK kiirjuhendi kasutamine](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/quickstarts/image-classification?WT.mc_id=academic-17441-jabenn&tabs=visual-studio&pivots=programming-language-python)

## Kodutöö

[Vasta klassifitseerimistulemustele](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Lahtiütlus**:
See dokument on tõlgitud kasutades AI tõlketeenust [Co-op Translator](https://github.com/Azure/co-op-translator). Kuigi me püüdleme täpsuse poole, palun pange tähele, et automatiseeritud tõlgetes võib esineda vigu või ebatäpsusi. Originaaldokument selle emakeeles tuleks pidada autoriteetseks allikaks. Olulise teabe puhul soovitatakse kasutada professionaalset inimtõlget. Me ei vastuta selle tõlkega seotud eksimustest või valesti mõistmistest.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->