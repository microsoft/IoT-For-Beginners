# Kontrollera lagersaldot från en IoT-enhet

![En sketchnoteöversikt över den här lektionen](../../../../../translated_images/sv/lesson-20.0211df9551a8abb3.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klicka på bilden för att se en större version.

## Quiz före lektionen

[Quiz före lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/39)

## Introduktion

I föregående lektion lärde du dig om olika sätt att använda objektdetektering inom detaljhandeln. Du lärde dig också hur du tränar en objektdetektor för att identifiera varor i lager. I den här lektionen får du lära dig hur du använder objektdetektorn från din IoT-enhet för att räkna lagervaror.

I den här lektionen går vi igenom:

* [Lagerinventering](#stock-counting)
* [Anropa objektdetektorn från din IoT-enhet](#call-your-object-detector-from-your-iot-device)
* [Begränsningsrutor](#bounding-boxes)
* [Träna om modellen](#retrain-the-model)
* [Räkna lagervaror](#count-stock)

> 🗑 Det här är den sista lektionen i projektet. Glöm därför inte att rensa bort dina molntjänster när du har slutfört lektionen och uppgiften. Du behöver tjänsterna för att slutföra uppgiften, så se till att göra det först.
>
> Se [guiden för att rensa upp projektet](../../../clean-up.md) om du behöver instruktioner om hur du gör det.

## Lagerinventering

Objektdetektorer kan användas för lagerkontroller, antingen för att räkna varor eller för att säkerställa att varorna finns där de ska. IoT-enheter med kameror kan placeras ut i hela butiken för att övervaka lagret. Börja med särskilt viktiga områden där det är viktigt att fylla på varor, till exempel områden där ett litet antal dyra varor finns.

Om en kamera till exempel riktas mot en uppsättning hyllor med plats för 8 burkar tomatpuré och en objektdetektor bara upptäcker 7 burkar, saknas en burk och hyllan behöver fyllas på.

![7 burkar tomatpuré på en hylla, 4 på den översta raden och 3 på den nedanför](../../../../../translated_images/sv/stock-7-cans-tomato-paste.f86059cc573d7bec.webp)

På bilden ovan har en objektdetektor upptäckt 7 burkar tomatpuré på en hylla med plats för 8 burkar. IoT-enheten kan inte bara skicka en avisering om att hyllan behöver fyllas på, utan även ange var den saknade varan finns. Det är viktig information om du använder robotar för att fylla på hyllor.

> 💁 Beroende på butiken och hur populär varan är skulle man förmodligen inte fylla på hyllan om bara en burk saknades. Du behöver skapa en algoritm som avgör när lagret ska fyllas på utifrån dina produkter, kunder och andra kriterier.

✅ I vilka andra scenarier skulle du kunna kombinera objektdetektering och robotar?

Ibland kan fel vara finnas på hyllorna. Det kan bero på ett mänskligt misstag när hyllan fylls på, eller på att en kund ändrar sig om ett köp och ställer tillbaka en vara på den första lediga platsen. Om det gäller en vara som inte är färsk, till exempel konserver, är det bara irriterande. Om det gäller en färskvara, till exempel en fryst eller kyld vara, kan produkten inte längre säljas eftersom det kanske är omöjligt att veta hur länge den har varit utanför frysen.

Objektdetektering kan användas för att upptäcka oväntade varor och återigen larma en människa eller robot så att varan ställs tillbaka så snart den upptäcks.

![En burk minimajs som hamnat bland burkarna med tomatpuré](../../../../../translated_images/sv/stock-rogue-corn.be1f3ada8c457854.webp)

På bilden ovan har en burk minimajs placerats på hyllan bredvid tomatpurén. Objektdetektorn har upptäckt den, vilket gör att IoT-enheten kan meddela en människa eller robot så att burken ställs tillbaka på rätt plats.

## Anropa objektdetektorn från din IoT-enhet

Du kan anropa objektdetektorn som du tränade i föregående lektion från din IoT-enhet.

### Uppgift – publicera en iteration av objektdetektorn

Iterationer publiceras från Custom Vision-portalen.

1. Öppna Custom Vision-portalen på [CustomVision.ai](https://customvision.ai) och logga in om du inte redan har den öppen. Öppna sedan ditt `stock-detector` projekt.

1. Välj fliken **Performance** bland alternativen högst upp

1. Välj den senaste iterationen i listan *Iterations* på sidan

1. Välj knappen **Publish** för iterationen

    ![Publiceringsknappen](../../../../../translated_images/sv/custom-vision-object-detector-publish-button.34ee379fc650ccb9.webp)

1. I dialogrutan *Publish Model* anger du *Prediction resource* som den `stock-detector-prediction` resurs du skapade i föregående lektion. Låt namnet vara `Iteration2`, och välj knappen **Publish** .

1. När den har publicerats väljer du knappen **Prediction URL** . Då visas information om förutsägelse-API:et som du behöver för att anropa modellen från IoT-enheten. Det nedre avsnittet heter *If you have an image file*, och det är den här informationen du vill ha. Kopiera den URL som visas. Den ser ut ungefär så här:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/detect/iterations/Iteration2/image
    ```

    Där `<location>` är den plats du angav när du skapade din Custom Vision-resurs, och `<id>` är ett långt ID som består av bokstäver och siffror.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/sv/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ När en ny iteration publiceras får den ett annat namn. Hur tror du att du skulle kunna ändra vilken iteration en IoT-enhet använder?

### Uppgift – anropa objektdetektorn från din IoT-enhet

Följ den relevanta guiden nedan för att använda objektdetektorn från din IoT-enhet:

* [Arduino – Wio Terminal](wio-terminal-object-detector.md)
* [Enkortsdator – Raspberry Pi/Virtuell enhet](single-board-computer-object-detector.md)

## Begränsningsrutor

När du använder objektdetektorn får du inte bara tillbaka de upptäckta objekten med deras taggar och sannolikheter, utan även objektens begränsningsrutor. De anger var objektdetektorn upptäckte objektet med den angivna sannolikheten.

> 💁 En begränsningsruta är en ruta som anger området där det upptäckta objektet finns, det vill säga en ruta som anger objektets gränser.

Resultaten av en förutsägelse på fliken **Predictions** i Custom Vision visar begränsningsrutorna ritade på bilden som skickades in för förutsägelse.

![4 burkar tomatpuré på en hylla med förutsägelser för de 4 upptäckterna: 35,8 %, 33,5 %, 25,7 % och 16,6 %](../../../../../translated_images/sv/custom-vision-stock-prediction.942266ab1bcca341.webp)

På bilden ovan upptäcktes 4 burkar tomatpuré. I resultatet visas en röd ruta runt varje objekt som upptäcktes i bilden. Den anger objektets begränsningsruta.

✅ Öppna förutsägelserna i Custom Vision och granska begränsningsrutorna.

Begränsningsrutor definieras med fyra värden – topp, vänster, höjd och bredd. Värdena anges på en skala från 0 till 1 och representerar positionerna som en andel av bildens storlek. Origo (positionen 0,0) är bildens övre vänstra hörn. Värdet för toppen är alltså avståndet från bildens överkant, och begränsningsrutans nederkant är toppen plus höjden.

![En begränsningsruta runt en burk tomatpuré](../../../../../translated_images/sv/bounding-box.1420a7ea0d3d15f7.webp)

Bilden ovan är 600 pixlar bred och 800 pixlar hög. Begränsningsrutan börjar 320 pixlar ner, vilket ger toppkoordinaten 0,4 (800 x 0,4 = 320). Från vänster börjar begränsningsrutan 240 pixlar in, vilket ger vänsterkoordinaten 0,4 (600 x 0,4 = 240). Begränsningsrutan är 240 pixlar hög, vilket ger höjdvärdet 0,3 (800 x 0,3 = 240). Begränsningsrutan är 120 pixlar bred, vilket ger breddvärdet 0,2 (600 x 0,2 = 120).

| Koordinat | Värde |
| ---------- | ----: |
| Topp        | 0.4   |
| Vänster       | 0.4   |
| Höjd     | 0.3   |
| Bredd      | 0.2   |

När du använder procentvärden från 0 till 1 spelar det ingen roll vilken storlek bilden skalas till: begränsningsrutan börjar 0,4 av vägen från vänster och uppifrån och har en höjd på 0,3 och en bredd på 0,2 av bildens storlek.

Du kan använda begränsningsrutor tillsammans med sannolikheter för att bedöma hur korrekt en upptäckt är. En objektdetektor kan till exempel upptäcka flera objekt som överlappar varandra, till exempel en burk inuti en annan. Koden kan granska begränsningsrutorna, inse att det är omöjligt och ignorera objekt som överlappar andra objekt betydligt.

![Två överlappande begränsningsrutor runt en burk tomatpuré](../../../../../translated_images/sv/overlap-object-detection.d431e03cae75072a.webp)

I exemplet ovan visade en begränsningsruta en förutsagd burk tomatpuré med sannolikheten 78,3 %. En andra begränsningsruta är något mindre och ligger inuti den första, med sannolikheten 64,3 %. Koden kan kontrollera begränsningsrutorna, se att de överlappar helt och ignorera den lägre sannolikheten, eftersom en burk inte kan ligga inuti en annan.

✅ Kan du komma på en situation där det är rimligt att upptäcka ett objekt inuti ett annat?

## Träna om modellen

Precis som med bildklassificeraren kan du träna om modellen med data som samlats in av IoT-enheten. Om du använder data från verkligheten säkerställer du att modellen fungerar bra när den används från IoT-enheten.

Till skillnad från med bildklassificeraren räcker det inte att bara tagga en bild. Du måste i stället granska alla begränsningsrutor som modellen har upptäckt. Om rutan omger fel objekt måste den tas bort. Om den ligger på fel plats måste den justeras.

### Uppgift – träna om modellen

1. Se till att du har tagit en mängd olika bilder med IoT-enheten.

1. På fliken **Predictions** väljer du en bild. Du ser röda rutor som visar begränsningsrutorna för de upptäckta objekten.

1. Gå igenom alla begränsningsrutor. Markera först en ruta så visas en popup med taggen. Använd handtagen i begränsningsrutans hörn för att justera storleken vid behov. Om taggen är fel tar du bort den med knappen **X** och lägger till rätt tagg. Om begränsningsrutan inte innehåller något objekt tar du bort den med papperskorgsknappen.

1. Stäng redigeraren när du är klar. Bilden flyttas då från fliken **Predictions** till fliken **Training Images** . Upprepa processen för alla förutsägelser.

1. Använd knappen **Train** för att träna om modellen. När den har tränats publicerar du iterationen och uppdaterar IoT-enheten så att den använder URL:en för den nya iterationen.

1. Distribuera koden igen och testa IoT-enheten.

## Räkna lagervaror

Genom att kombinera antalet upptäckta objekt med begränsningsrutorna kan du räkna varorna på en hylla.

### Uppgift – räkna lagervaror

Följ den relevanta guiden nedan för att räkna lagervaror med hjälp av resultaten från objektdetektorn på din IoT-enhet:

* [Arduino – Wio Terminal](wio-terminal-count-stock.md)
* [Enkortsdator – Raspberry Pi/Virtuell enhet](single-board-computer-count-stock.md)

---

## 🚀 Utmaning

Kan du upptäcka felaktiga varor? Träna modellen med flera objekt och uppdatera sedan appen så att den varnar dig om fel vara upptäcks.

Du kan kanske gå ännu längre och upptäcka varor som står bredvid varandra på samma hylla. Se om något har placerats på fel ställe genom att definiera gränser för begränsningsrutorna.

## Quiz efter lektionen

[Quiz efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/40)

## Repetition och självstudier

* Läs mer om hur du utformar ett heltäckande system för lagerdetektering i [mönsterguiden för detektering av varor som saknas i lager på Microsoft Docs](https://docs.microsoft.com/hybrid/app-solutions/pattern-out-of-stock-at-edge?WT.mc_id=academic-17441-jabenn)
* Lär dig fler sätt att skapa heltäckande detaljhandelslösningar som kombinerar olika IoT- och molntjänster genom att titta på den här [Bakom kulisserna i en detaljhandelslösning – praktisk genomgång! videon på YouTube](https://www.youtube.com/watch?v=m3Pc300x2Mw).

## Uppgift

[Använd objektdetektorn på gränsen](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->