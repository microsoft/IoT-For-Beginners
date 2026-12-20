# Träna en lagerdetektor

![En översikt över lektionen i sketchnote-format](../../../../../translated_images/sv/lesson-19.cf6973cecadf080c.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klicka på bilden för en större version.

Den här videon ger en översikt över objektdetektering med tjänsten Azure Custom Vision, en tjänst som tas upp i den här lektionen.

[![Custom Vision 2 – objektdetektering på ett enkelt sätt | The Xamarin Show](https://img.youtube.com/vi/wtTYSyBUpFc/0.jpg)](https://www.youtube.com/watch?v=wtTYSyBUpFc)

> 🎥 Klicka på bilden ovan för att titta på videon

## Quiz före lektionen

[Quiz före lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/37)

## Introduktion

I det föregående projektet använde du AI för att träna en bildklassificerare – en modell som kan avgöra om en bild innehåller något, till exempel mogen eller omogen frukt. En annan typ av AI-modell som kan användas med bilder är objektdetektering. Dessa modeller klassificerar inte en bild med taggar. I stället tränas de för att känna igen objekt och hitta dem i bilder. De upptäcker alltså inte bara att objektet finns i bilden, utan även var i bilden det finns. På så sätt kan du räkna objekt i bilder.

I den här lektionen får du lära dig om objektdetektering, bland annat hur den kan användas inom detaljhandeln. Du får också lära dig att träna en objektdetektor i molnet.

I den här lektionen går vi igenom:

* [Objektdetektering](#object-detection)
* [Använda objektdetektering inom detaljhandeln](#use-object-detection-in-retail)
* [Träna en objektdetektor](#train-an-object-detector)
* [Testa objektdetektorn](#test-your-object-detector)
* [Träna om objektdetektorn](#retrain-your-object-detector)

## Objektdetektering

Objektdetektering innebär att AI används för att upptäcka objekt i bilder. Till skillnad från bildklassificeraren som du tränade i det förra projektet handlar objektdetektering inte om att förutsäga den bästa taggen för en bild som helhet, utan om att hitta ett eller flera objekt i bilden.

### Objektdetektering jämfört med bildklassificering

Bildklassificering handlar om att klassificera en bild som helhet – hur sannolikt är det att hela bilden motsvarar varje tagg? Du får tillbaka sannolikheter för alla taggar som användes för att träna modellen.

![Bildklassificering av cashewnötter och tomatpuré](../../../../../translated_images/sv/image-classifier-cashews-tomato.bc2e16ab8f05cf9a.webp)

I exemplet ovan klassificeras två bilder med hjälp av en modell som tränats för att klassificera burkar med cashewnötter eller konserver med tomatpuré. Den första bilden visar en burk cashewnötter och bildklassificeraren ger två resultat:

| Tagg            | Sannolikhet |
| -------------- | ----------: |
| `cashew nuts`  | 98.4%       |
| `tomato paste` | 1.6%        |

Den andra bilden visar en konserv med tomatpuré, och resultaten är:

| Tagg            | Sannolikhet |
| -------------- | ----------: |
| `cashew nuts`  | 0.7%        |
| `tomato paste` | 99.3%       |

Du skulle kunna använda dessa värden tillsammans med en tröskelprocent för att förutsäga vad som finns i bilden. Men tänk om bilden innehöll flera konserver med tomatpuré, eller både cashewnötter och tomatpuré? Resultaten skulle förmodligen inte ge dig det du vill ha. Det är här objektdetektering kommer in.

Objektdetektering innebär att en modell tränas för att känna igen objekt. I stället för att ge den bilder som innehåller objektet och tala om att varje bild tillhör den ena eller andra taggen markerar du den del av bilden som innehåller det specifika objektet och taggar den. Du kan tagga ett eller flera objekt i en bild. På så sätt lär sig modellen hur själva objektet ser ut, inte bara hur bilder som innehåller objektet ser ut.

När du sedan använder modellen för att förutsäga objekt i bilder får du inte tillbaka en lista med taggar och procentsatser, utan en lista över upptäckta objekt med deras begränsningsrutor och sannolikheten för att objektet motsvarar den tilldelade taggen.

> 🎓 *Begränsningsrutor* är rutorna runt ett objekt.

![Objektdetektering av cashewnötter och tomatpuré](../../../../../translated_images/sv/object-detector-cashews-tomato.1af7c26686b4db0e.webp)

Bilden ovan innehåller både en burk cashewnötter och tre konserver med tomatpuré. Objektdetektorn upptäckte cashewnötterna och returnerade begränsningsrutan som omsluter dem, tillsammans med sannolikheten i procent för att rutan innehåller objektet – i det här fallet 97,6 %. Objektdetektorn upptäckte också tre konserver med tomatpuré och angav tre separata begränsningsrutor, en för varje upptäckt konserv. För varje ruta anges sannolikheten i procent för att den innehåller en konserv med tomatpuré.

✅ Fundera på några olika situationer där du skulle vilja använda AI-modeller baserade på bilder. Vilka skulle kräva klassificering, och vilka skulle kräva objektdetektering?

### Så fungerar objektdetektering

Objektdetektering använder komplexa ML-modeller. Dessa modeller delar upp bilden i flera celler och kontrollerar sedan om mitten av begränsningsrutan är mitten av en bild som motsvarar någon av bilderna som användes för att träna modellen. Du kan tänka på det som att köra en bildklassificerare över olika delar av bilden för att hitta matchningar.

> 💁 Det här är en kraftig förenkling. Det finns många tekniker för objektdetektering. Du kan läsa mer om dem på [Wikipedia-sidan om objektdetektering](https://wikipedia.org/wiki/Object_detection).

Det finns ett antal olika modeller som kan utföra objektdetektering. En särskilt välkänd modell är [YOLO (You Only Look Once)](https://pjreddie.com/darknet/yolo/), som är otroligt snabb och kan upptäcka 20 olika objektklasser, till exempel människor, hundar, flaskor och bilar.

✅ Läs mer om YOLO-modellen på [pjreddie.com/darknet/yolo/](https://pjreddie.com/darknet/yolo/)

Objektdetekteringsmodeller kan tränas om med transfer learning för att upptäcka anpassade objekt.

## Använda objektdetektering inom detaljhandeln

Objektdetektering har många användningsområden inom detaljhandeln. Några exempel:

* **Lagerkontroll och räkning** – känna igen när lagernivån på hyllorna är låg. Om lagret är för litet kan personalen eller robotar få aviseringar om att fylla på hyllorna.
* **Maskdetektering** – i butiker med krav på munskydd under folkhälsokriser kan objektdetektering känna igen personer med och utan munskydd.
* **Automatisk debitering** – upptäcka varor som plockas från hyllorna i obemannade butiker och debitera kunderna på rätt sätt.
* **Riskdetektering** – känna igen trasiga föremål på golvet eller utspillda vätskor och larma städpersonalen.

✅ Gör lite efterforskningar: Vilka fler användningsområden finns för objektdetektering inom detaljhandeln?

## Träna en objektdetektor

Du kan träna en objektdetektor med Custom Vision, på ungefär samma sätt som du tränade en bildklassificerare.

### Uppgift – skapa en objektdetektor

1. Skapa en resursgrupp för det här projektet med namnet `stock-detector`

1. Skapa en kostnadsfri Custom Vision-träningsresurs och en kostnadsfri Custom Vision-förutsägelse resurs i `stock-detector` resursgruppen. Ge dem namnen `stock-detector-training` och `stock-detector-prediction`.

    > 💁 Du kan bara ha en kostnadsfri träningsresurs och förutsägelseresurs, så se till att du har rensat bort resurserna från de tidigare lektionerna.

    > ⚠️ Du kan vid behov läsa [instruktionerna för att skapa tränings- och förutsägelseresurser i projekt 4, lektion 1](../../../4-manufacturing/lessons/1-train-fruit-detector/README.md#task---create-a-cognitive-services-resource).

1. Öppna Custom Vision-portalen på [CustomVision.ai](https://customvision.ai), och logga in med det Microsoft-konto som du använde för ditt Azure-konto.

1. Följ avsnittet [Create a new Project i snabbstarten Build an object detector i Microsoft-dokumentationen](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#create-a-new-project) för att skapa ett nytt Custom Vision-projekt. Användargränssnittet kan ändras, och den här dokumentationen är alltid den mest aktuella referensen.

    Kalla projektet `stock-detector`.

    När du skapar projektet ska du se till att använda den `stock-detector-training` resurs som du skapade tidigare. Använd *Objektdetektering* som projekttyp och *Produkter på hyllor* som domän.

    ![Inställningarna för Custom Vision-projektet med namnet fruit-quality-detector, ingen beskrivning, resursen fruit-quality-detector-training, projekttypen klassificering, klassificeringstyperna flera klasser och domänen mat](../../../../../translated_images/sv/custom-vision-create-object-detector-project.32d4fb9aa8e7e737.webp)

    ✅ Domänen för produkter på hyllor är särskilt utformad för att upptäcka varor på butikshyllor. Läs mer om de olika domänerna i dokumentationen [Välja en domän i Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/select-domain?WT.mc_id=academic-17441-jabenn#object-detection)

✅ Ta dig tid att utforska Custom Vision-gränssnittet för objektdetektorn.

### Uppgift – träna objektdetektorn

För att träna modellen behöver du en uppsättning bilder som innehåller objekten du vill upptäcka.

1. Samla in bilder som innehåller objektet som ska upptäckas. Du behöver minst 15 bilder av varje objekt från olika vinklar och i olika ljusförhållanden, men ju fler desto bättre. Den här objektdetektorn använder domänen *Produkter på hyllor* , så försök att placera objekten som om de stod på en butikshylla. Du behöver också några bilder för att testa modellen. Om du upptäcker mer än ett objekt bör några testbilder innehålla alla objekten.

    > 💁 Bilder med flera olika objekt räknas in i minimikravet på 15 bilder för varje objekt i bilden.

    Bilderna ska vara PNG- eller JPEG-filer och mindre än 6 MB. Om du till exempel skapar dem med en iPhone kan de vara HEIC-bilder med hög upplösning. Då måste de konverteras och eventuellt förminskas. Ju fler bilder desto bättre, och du bör ha ungefär lika många bilder på mogna som omogna objekt.

    Modellen är utformad för produkter på hyllor, så försök att fotografera objekten på hyllor.

    Du hittar exempelbilder som du kan använda i mappen [images](../../../../../5-retail/lessons/1-train-stock-detector/images) med cashewnötter och tomatpuré.

1. Följ avsnittet [Ladda upp och tagga bilder i snabbstarten Build an object detector i Microsoft-dokumentationen](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) för att ladda upp träningsbilderna. Skapa lämpliga taggar för de typer av objekt du vill upptäcka.

    ![Dialogrutorna för uppladdning av bilder på mogna och omogna bananer](../../../../../translated_images/sv/image-upload-object-detector.77c7892c3093cb59.webp)

    När du ritar begränsningsrutor runt objekt ska de ligga tätt intill objektet. Det kan ta ett tag att rita rutor runt alla bilder, men verktyget kan identifiera vad det tror är begränsningsrutor och på så sätt göra arbetet snabbare.

    ![Tagga tomatpuré](../../../../../translated_images/sv/object-detector-tag-tomato-paste.f47c362fb0f0eb58.webp)

    > 💁 Om du har fler än 15 bilder för varje objekt kan du träna modellen efter 15 bilder och sedan använda funktionen **Föreslagna taggar** . Den använder den tränade modellen för att upptäcka objekt i otaggade bilder. Du kan sedan bekräfta de upptäckta objekten eller avvisa dem och rita om begränsningsrutorna. Det kan spara *mycket* tid.

1. Följ avsnittet [Träna detektorn i snabbstarten Build an object detector i Microsoft-dokumentationen](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#train-the-detector) för att träna objektdetektorn med de taggade bilderna.

    Du får välja träningstyp. Välj **Snabbträning**.

Objektdetektorn tränas sedan. Det tar några minuter innan träningen är klar.

## Testa objektdetektorn

När objektdetektorn har tränats kan du testa den genom att ge den nya bilder att upptäcka objekt i.

### Uppgift – testa objektdetektorn

1. Använd knappen **Snabbtest** för att ladda upp testbilder och kontrollera att objekten upptäcks. Använd testbilderna som du skapade tidigare, inte några av bilderna som du använde för träningen.

    ![3 konserver med tomatpuré upptäcktes med sannolikheterna 38 %, 35,5 % och 34,6 %](../../../../../translated_images/sv/object-detector-detected-tomato-paste.52656fe87af4c37b.webp)

1. Prova alla testbilder du har tillgång till och observera sannolikheterna.

## Träna om objektdetektorn

När du testar objektdetektorn kanske du inte får de resultat du förväntar dig, precis som med bildklassificerare i det föregående projektet. Du kan förbättra objektdetektorn genom att träna om den med bilder som den klassificerar fel.

Varje gång du gör en förutsägelse med snabbtestsalternativet sparas bilden och resultaten. Du kan använda dessa bilder för att träna om modellen.

1. Använd fliken **Förutsägelser** för att hitta bilderna du använde för testningen

1. Bekräfta alla korrekta detekteringar, ta bort de felaktiga och lägg till eventuella objekt som saknas.

1. Träna om och testa modellen på nytt.

---

## 🚀 Utmaning

Vad skulle hända om du använde objektdetektorn med föremål som liknar varandra, till exempel konserver med tomatpuré och hackade tomater av samma märke?

Om du har föremål som liknar varandra kan du testa det genom att lägga till bilder av dem i objektdetektorn.

## Quiz efter lektionen

[Quiz efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/38)

## Repetition och självstudier

* När du tränade objektdetektorn såg du värden för *Precision*, *Återkallning*, och *mAP* som mäter modellens prestanda. Läs om vad dessa värden innebär i avsnittet [Utvärdera detektorn i snabbstarten Build an object detector i Microsoft-dokumentationen](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#evaluate-the-detector)
* Läs mer om objektdetektering på [Wikipedia-sidan om objektdetektering](https://wikipedia.org/wiki/Object_detection)

## Uppgift

[Jämför domäner](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->