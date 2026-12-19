# Kontrollér lagerbeholdningen fra en IoT-enhed

![En sketchnote-oversigt over denne lektion](../../../../../translated_images/da/lesson-20.0211df9551a8abb3.webp)

> Sketchnote af [Nitya Narasimhan](https://github.com/nitya). Klik på billedet for at se en større version.

## Quiz før lektionen

[Quiz før lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/39)

## Introduktion

I den foregående lektion lærte du om de forskellige anvendelser af objektdetektion i detailhandlen. Du lærte også at træne en objektdetektor til at identificere lagerbeholdning. I denne lektion lærer du, hvordan du bruger din objektdetektor fra din IoT-enhed til at tælle varer på lager.

I denne lektion gennemgår vi:

* [Optælling af lagerbeholdning](#stock-counting)
* [Kald din objektdetektor fra din IoT-enhed](#call-your-object-detector-from-your-iot-device)
* [Afgrænsningsrammer](#bounding-boxes)
* [Træn modellen igen](#retrain-the-model)
* [Tæl varer på lager](#count-stock)

> 🗑 Dette er den sidste lektion i dette projekt, så husk at rydde op i dine cloudtjenester, når du har gennemført lektionen og opgaven. Du skal bruge tjenesterne for at gennemføre opgaven, så sørg for at gøre det først.
>
> Se [vejledningen til oprydning i dit projekt](../../../clean-up.md) for at få instruktioner om, hvordan du gør det, hvis det er nødvendigt.

## Optælling af lagerbeholdning

Objektdetektorer kan bruges til at kontrollere lagerbeholdningen, enten ved at tælle varer eller ved at sikre, at varerne står, hvor de skal. IoT-enheder med kameraer kan placeres rundt omkring i butikken for at overvåge lagerbeholdningen, begyndende med særligt udsatte områder, hvor det er vigtigt at fylde varer op, f.eks. områder med små mængder varer af høj værdi.

Hvis et kamera f.eks. peger mod et sæt hylder, der kan rumme 8 dåser tomatpuré, og en objektdetektor kun registrerer 7 dåser, mangler der én, som skal fyldes op.

![7 dåser tomatpuré på en hylde, 4 på øverste række, 3 på rækken under](../../../../../translated_images/da/stock-7-cans-tomato-paste.f86059cc573d7bec.webp)

På billedet ovenfor har en objektdetektor registreret 7 dåser tomatpuré på en hylde, der kan rumme 8 dåser. IoT-enheden kan ikke blot sende en meddelelse om, at der skal fyldes op, men også angive, hvor den manglende vare befinder sig. Det er vigtige data, hvis du bruger robotter til at fylde hylder op.

> 💁 Afhængigt af butikken og varens popularitet vil man sandsynligvis ikke fylde op, hvis der kun mangler 1 dåse. Du skal udvikle en algoritme, der afgør, hvornår der skal fyldes op, baseret på dine varer, kunder og andre kriterier.

✅ I hvilke andre scenarier kunne du kombinere objektdetektion og robotter?

Nogle gange står der forkerte varer på hylderne. Det kan skyldes menneskelige fejl ved opfyldning, eller at kunder ombestemmer sig og stiller en vare tilbage på den første ledige plads. Når det drejer sig om en vare, der ikke er letfordærvelig, f.eks. konserves, er det blot irriterende. Hvis det er en letfordærvelig vare, f.eks. frostvarer eller kølevarer, kan varen ikke længere sælges, fordi det måske er umuligt at vide, hvor længe den har været ude af fryseren.

Objektdetektion kan bruges til at registrere uventede varer og igen advare et menneske eller en robot om at lægge varen tilbage på den rette plads, så snart den registreres.

![En dåse babymajs på afveje på hylden med tomatpuré](../../../../../translated_images/da/stock-rogue-corn.be1f3ada8c457854.webp)

På billedet ovenfor er en dåse babymajs blevet placeret på hylden ved siden af tomatpuréen. Objektdetektoren har registreret den, så IoT-enheden kan give et menneske eller en robot besked om at sætte dåsen tilbage på den rette plads.

## Kald din objektdetektor fra din IoT-enhed

Den objektdetektor, du trænede i den forrige lektion, kan kaldes fra din IoT-enhed.

### Opgave – publicér en iteration af din objektdetektor

Iterationer publiceres fra Custom Vision-portalen.

1. Åbn Custom Vision-portalen på [CustomVision.ai](https://customvision.ai) og log på, hvis den ikke allerede er åben. Åbn derefter dit `stock-detector` projekt.

1. Vælg fanen **Ydeevne** blandt indstillingerne øverst

1. Vælg den seneste iteration på listen *Iterationer* i siden

1. Vælg knappen **Publicér** for iterationen

    ![Knappen Publicér](../../../../../translated_images/da/custom-vision-object-detector-publish-button.34ee379fc650ccb9.webp)

1. I dialogboksen *Publicér model* skal du indstille *Forudsigelsesressource* til den `stock-detector-prediction` ressource, du oprettede i den forrige lektion. Behold navnet som `Iteration2`, og vælg knappen **Publicér** .

1. Når den er publiceret, skal du vælge knappen **Forudsigelses-URL** . Her vises oplysninger om forudsigelses-API'et, som du skal bruge for at kalde modellen fra din IoT-enhed. Det nederste afsnit har overskriften *Hvis du har en billedfil*, og det er de oplysninger, du skal bruge. Kopiér den viste URL, som vil ligne dette:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/detect/iterations/Iteration2/image
    ```

    Hvor `<location>` er den placering, du brugte, da du oprettede din Custom Vision-ressource, og `<id>` er et langt id, der består af bogstaver og tal.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/da/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Når en ny iteration publiceres, får den et andet navn. Hvordan tror du, at du kan ændre den iteration, som en IoT-enhed bruger?

### Opgave – kald din objektdetektor fra din IoT-enhed

Følg den relevante vejledning nedenfor for at bruge objektdetektoren fra din IoT-enhed:

* [Arduino – Wio Terminal](wio-terminal-object-detector.md)
* [Enkeltkortcomputer – Raspberry Pi/Virtuel enhed](single-board-computer-object-detector.md)

## Afgrænsningsrammer

Når du bruger objektdetektoren, får du ikke kun de registrerede objekter med deres mærkater og sandsynligheder, men også objekternes afgrænsningsrammer. De angiver, hvor objektdetektoren registrerede objektet med den angivne sandsynlighed.

> 💁 En afgrænsningsramme er en boks, der definerer det område, som indeholder det registrerede objekt – altså objektets grænser.

Resultaterne af en forudsigelse under fanen **Forudsigelser** i Custom Vision viser afgrænsningsrammerne tegnet på det billede, der blev sendt til forudsigelse.

![4 dåser tomatpuré på en hylde med forudsigelser for de 4 registreringer på 35,8 %, 33,5 %, 25,7 % og 16,6 %](../../../../../translated_images/da/custom-vision-stock-prediction.942266ab1bcca341.webp)

På billedet ovenfor blev 4 dåser tomatpuré registreret. I resultaterne er der lagt en rød firkant oven på hvert objekt, der blev registreret på billedet. Den angiver billedets afgrænsningsramme.

✅ Åbn forudsigelserne i Custom Vision, og se nærmere på afgrænsningsrammerne.

Afgrænsningsrammer defineres med 4 værdier – top, venstre, højde og bredde. Værdierne går fra 0 til 1 og angiver positionerne som en procentdel af billedets størrelse. Origo (positionen 0,0) er øverst til venstre på billedet. Værdien for top er derfor afstanden fra toppen, og afgrænsningsrammens nederste kant er toppen plus højden.

![En afgrænsningsramme omkring en dåse tomatpuré](../../../../../translated_images/da/bounding-box.1420a7ea0d3d15f7.webp)

Billedet ovenfor er 600 pixels bredt og 800 pixels højt. Afgrænsningsrammen starter 320 pixels nede, hvilket giver en topkoordinat på 0,4 (800 x 0,4 = 320). Fra venstre starter afgrænsningsrammen 240 pixels inde, hvilket giver en venstrekoordinat på 0,4 (600 x 0,4 = 240). Afgrænsningsrammen er 240 pixels høj, hvilket giver en højdeværdi på 0,3 (800 x 0,3 = 240). Afgrænsningsrammen er 120 pixels bred, hvilket giver en breddeværdi på 0,2 (600 x 0,2 = 120).

| Koordinat | Værdi |
| ---------- | ----: |
| Top        | 0.4   |
| Venstre       | 0.4   |
| Højde     | 0.3   |
| Bredde      | 0.2   |

Når der bruges procentværdier fra 0 til 1, starter afgrænsningsrammen 0,4 af vejen hen ad og ned på billedet, uanset hvilken størrelse billedet skaleres til, og den er 0,3 af billedets højde og 0,2 af dets bredde.

Du kan bruge afgrænsningsrammer sammen med sandsynligheder til at vurdere, hvor nøjagtig en registrering er. En objektdetektor kan f.eks. registrere flere objekter, der overlapper, som når den registrerer en dåse inde i en anden. Din kode kan undersøge afgrænsningsrammerne, forstå, at det er umuligt, og ignorere objekter, der overlapper betydeligt med andre objekter.

![To afgrænsningsrammer, der overlapper en dåse tomatpuré](../../../../../translated_images/da/overlap-object-detection.d431e03cae75072a.webp)

I eksemplet ovenfor angav den ene afgrænsningsramme en forudsagt dåse tomatpuré med en sandsynlighed på 78,3 %. En anden afgrænsningsramme er lidt mindre og ligger inden i den første med en sandsynlighed på 64,3 %. Din kode kan kontrollere afgrænsningsrammerne, se, at de overlapper fuldstændigt, og ignorere den lavere sandsynlighed, da en dåse ikke kan være inde i en anden.

✅ Kan du komme i tanke om en situation, hvor det er gyldigt at registrere ét objekt inde i et andet?

## Træn modellen igen

Ligesom med billedklassifikatoren kan du træne modellen igen ved hjælp af data, som din IoT-enhed har indsamlet. Hvis du bruger data fra den virkelige verden, sikrer du, at modellen fungerer godt, når den bruges fra din IoT-enhed.

I modsætning til billedklassifikatoren kan du ikke bare mærke et billede. I stedet skal du gennemgå hver afgrænsningsramme, som modellen registrerer. Hvis rammen er omkring det forkerte objekt, skal den slettes. Hvis den er placeret forkert, skal den justeres.

### Opgave – træn modellen igen

1. Sørg for, at du har taget en række billeder med din IoT-enhed.

1. På fanen **Forudsigelser** skal du vælge et billede. Du får vist røde rammer, som angiver afgrænsningsrammerne for de registrerede objekter.

1. Gennemgå hver afgrænsningsramme. Vælg den først, så vises et pop op-vindue med mærkaten. Brug håndtagene i hjørnerne af afgrænsningsrammen til at justere størrelsen, hvis det er nødvendigt. Hvis mærkaten er forkert, skal du fjerne den med knappen **X** og tilføje den korrekte mærkat. Hvis afgrænsningsrammen ikke indeholder et objekt, skal du slette den med papirkurvsknappen.

1. Luk editoren, når du er færdig, så flyttes billedet fra fanen **Forudsigelser** til fanen **Træningsbilleder** . Gentag processen for alle forudsigelserne.

1. Brug knappen **Træn** til at træne modellen igen. Når den er trænet, skal du publicere iterationen og opdatere din IoT-enhed, så den bruger URL'en til den nye iteration.

1. Implementér koden igen, og test din IoT-enhed.

## Tæl varer på lager

Ved at kombinere antallet af registrerede objekter med afgrænsningsrammerne kan du tælle varerne på en hylde.

### Opgave – tæl varer på lager

Følg den relevante vejledning nedenfor for at tælle varer på lager ved hjælp af resultaterne fra objektdetektoren på din IoT-enhed:

* [Arduino – Wio Terminal](wio-terminal-count-stock.md)
* [Enkeltkortcomputer – Raspberry Pi/Virtuel enhed](single-board-computer-count-stock.md)

---

## 🚀 Udfordring

Kan du registrere forkerte varer? Træn modellen på flere objekter, og opdatér derefter din app, så den giver dig besked, hvis der registreres forkerte varer.

Du kan måske gå endnu videre og registrere varer, der står side om side på samme hylde, og se, om noget er blevet placeret forkert, ved at definere grænser for afgrænsningsrammerne.

## Quiz efter lektionen

[Quiz efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/40)

## Gennemgang og selvstudium

* Læs mere om, hvordan man designer en komplet løsning til lagerregistrering, i [vejledningen til mønsteret Registrering af udsolgte varer ved kanten på Microsoft Docs](https://docs.microsoft.com/hybrid/app-solutions/pattern-out-of-stock-at-edge?WT.mc_id=academic-17441-jabenn)
* Se, hvordan man på andre måder kan udvikle komplette detailhandelsløsninger ved at kombinere en række IoT- og cloudtjenester, i denne [Bag kulisserne i en detailhandelsløsning – Hands On! video på YouTube](https://www.youtube.com/watch?v=m3Pc300x2Mw).

## Opgave

[Brug din objektdetektor ved kanten](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->