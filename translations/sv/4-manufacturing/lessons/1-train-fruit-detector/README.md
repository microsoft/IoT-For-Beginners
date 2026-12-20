# Träna en detektor för fruktkvalitet

![En översikt över lektionen i form av en sketchnote](../../../../../translated_images/sv/lesson-15.843d21afdc6fb2bb.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klicka på bilden för att se en större version.

Den här videon ger en översikt över Azure Custom Vision-tjänsten, en tjänst som tas upp i den här lektionen.

[![Custom Vision – maskininlärning på ett enkelt sätt | The Xamarin Show](https://img.youtube.com/vi/TETcDLJlWR4/0.jpg)](https://www.youtube.com/watch?v=TETcDLJlWR4)

> 🎥 Klicka på bilden ovan för att se videon

## Förkunskapsquiz

[Förkunskapsquiz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/29)

## Introduktion

Den senaste tidens framsteg inom artificiell intelligens (AI) och maskininlärning (ML) ger dagens utvecklare en mängd olika möjligheter. ML-modeller kan tränas att känna igen olika saker i bilder, däribland omogen frukt, och detta kan användas i IoT-enheter för att sortera skördarna, antingen när de skördas eller under bearbetning i fabriker eller lager.

I den här lektionen får du lära dig om bildklassificering – att använda ML-modeller för att skilja mellan bilder av olika saker. Du får lära dig att träna en bildklassificerare som kan skilja mellan frukt av god kvalitet och frukt av dålig kvalitet, som är omogen eller övermogen, stötskadad eller rutten.

I den här lektionen går vi igenom:

* [Använda AI och ML för att sortera livsmedel](#using-ai-and-ml-to-sort-food)
* [Bildklassificering med maskininlärning](#image-classification-via-machine-learning)
* [Träna en bildklassificerare](#train-an-image-classifier)
* [Testa din bildklassificerare](#test-your-image-classifier)
* [Träna om din bildklassificerare](#retrain-your-image-classifier)

## Använda AI och ML för att sortera livsmedel

Det är svårt att försörja världens befolkning, särskilt till ett pris som gör mat överkomlig för alla. En av de största kostnaderna är arbetskraft, så jordbrukare satsar allt oftare på automatisering och verktyg som IoT för att minska sina arbetskraftskostnader. Att skörda för hand är arbetsintensivt (och ofta ett tungt arbete), och ersätts av maskiner, särskilt i rikare länder. Maskinskördning sparar pengar, men har en nackdel – det blir svårare att sortera maten medan den skördas.

Alla grödor mognar inte jämnt. Tomater kan till exempel fortfarande vara gröna på vissa delar av plantan när merparten är redo att skördas. Även om det är slöseri att skörda dem tidigt är det billigare och enklare för jordbrukaren att skörda allt med maskiner och sortera bort den omogna skörden senare.

✅ Titta på olika frukter eller grönsaker som växer på gårdar eller i trädgårdar i närheten, eller i butiker. Har de alla samma mognadsgrad, eller ser du variationer?

När skördandet automatiserades flyttades sorteringen av skörden från fältet till fabriken. Maten transporterades på långa transportband, där grupper av människor gick igenom skörden och plockade bort allt som inte uppfyllde kvalitetskraven. Maskiner gjorde skörden billigare, men det kostade fortfarande att sortera maten för hand.

![Om en röd tomat upptäcks fortsätter den obehindrat vidare. Om en grön tomat upptäcks knuffas den ner i en avfallsbehållare av en spak](../../../../../translated_images/sv/optical-tomato-sorting.61aa134bdda4e5b1.webp)

Nästa utveckling var att använda maskiner för sorteringen, antingen inbyggda i skördemaskinen eller i bearbetningsanläggningarna. Den första generationen av dessa maskiner använde optiska sensorer för att upptäcka färger och styra mekanismer som knuffade ner gröna tomater i en avfallsbehållare med hjälp av spakar eller luftstötar. Röda tomater fick fortsätta på ett nätverk av transportband.

I den här videon faller tomater från ett transportband till ett annat, medan gröna tomater upptäcks och knuffas ner i en behållare med hjälp av spakar.

✅ Vilka förhållanden skulle behövas i en fabrik eller på ett fält för att de här optiska sensorerna skulle fungera korrekt?

De senaste versionerna av dessa sorteringsmaskiner drar nytta av AI och ML och använder modeller som tränats för att skilja bra skörd från dålig – inte bara utifrån tydliga färgskillnader, som gröna och röda tomater, utan även utifrån mer subtila skillnader i utseendet som kan tyda på sjukdom eller stötskador.

## Bildklassificering med maskininlärning

Traditionell programmering innebär att du tar data, tillämpar en algoritm på dem och får ett resultat. I det senaste projektet tog du till exempel GPS-koordinater och en geofence, tillämpade en algoritm från Azure Maps och fick veta om punkten låg innanför eller utanför geofence-området. Du matar in mer data och får mer resultat.

![Traditionell utveckling tar indata och en algoritm och ger utdata. Maskininlärning använder indata och utdata för att träna en modell, och modellen kan ta emot nya indata och generera nya utdata](../../../../../translated_images/sv/traditional-vs-ml.5c20c169621fa539.webp)

Maskininlärning vänder på detta – du börjar med data och kända resultat, och maskininlärningsalgoritmen lär sig av data. Därefter kan du använda den tränade algoritmen, som kallas en *maskininlärningsmodell* eller *modell*, och mata in nya data för att få nya resultat.

> 🎓 Processen där en maskininlärningsalgoritm lär sig av data kallas *träning*. Indata och kända resultat kallas *träningsdata*.

Du kan till exempel ge en modell miljontals bilder av omogna bananer som indata för träningen och ange träningsresultatet som `unripe`, och miljontals bilder av mogna bananer som träningsdata med resultatet inställt på `ripe`. ML-algoritmen skapar sedan en modell baserad på dessa data. Därefter ger du modellen en ny bild av en banan, så förutsäger den om bananen på bilden är mogen eller omogen.

> 🎓 Resultaten från ML-modeller kallas *förutsägelser*

![Två bananer: en mogen med en förutsägelse på 99,7 % mogen och 0,3 % omogen, och en omogen med en förutsägelse på 1,4 % mogen och 98,6 % omogen](../../../../../translated_images/sv/bananas-ripe-vs-unripe-predictions.8d0e2034014aa50e.webp)

ML-modeller ger inte ett binärt svar, utan sannolikheter. En modell kan till exempel få en bild av en banan och förutsäga att den är `ripe` till 99,7 % och `unripe` till 0,3 %. Koden väljer sedan den mest sannolika förutsägelsen och avgör att bananen är mogen.

ML-modellen som används för att upptäcka bilder som den här kallas en *bildklassificerare* – den får bilder med etiketter och klassificerar sedan nya bilder utifrån dessa etiketter.

> 💁 Detta är en förenkling, och det finns många andra sätt att träna modeller som inte alltid behöver etiketterade resultat, till exempel oövervakad inlärning. Om du vill lära dig mer om ML kan du ta en titt på [ML för nybörjare, en kursplan i maskininlärning med 24 lektioner](https://aka.ms/ML-beginners).

## Träna en bildklassificerare

För att träna en bildklassificerare framgångsrikt behöver du miljontals bilder. Men när du väl har tränat en bildklassificerare på miljontals eller miljarder blandade bilder kan du återanvända den och träna om den med en liten uppsättning bilder för att få bra resultat. Den här processen kallas *överföringsinlärning*.

> 🎓 Överföringsinlärning innebär att du överför inlärningen från en befintlig ML-modell till en ny modell som bygger på nya data.

När en bildklassificerare har tränats på många olika bilder är den bra på att känna igen former, färger och mönster. Med överföringsinlärning kan modellen använda det den redan har lärt sig om att känna igen bilddelar för att känna igen nya bilder.

![När du kan känna igen former kan de kombineras på olika sätt för att bilda en båt eller en katt](../../../../../translated_images/sv/shapes-to-images.1a309f0ea88dd66f.webp)

Du kan jämföra detta med formböcker för barn: när du väl kan känna igen en halvcirkel, en rektangel och en triangel kan du, beroende på hur formerna kombineras, känna igen en segelbåt eller en katt. Bildklassificeraren kan känna igen formerna, och överföringsinlärningen lär den vilka kombinationer som bildar en båt eller en katt – eller en mogen banan.

Det finns många olika verktyg som kan hjälpa dig med detta, däribland molnbaserade tjänster som kan hjälpa dig att träna modellen och sedan använda den via webb-API:er.

> 💁 Det krävs mycket datorkraft för att träna de här modellerna, vanligtvis från grafikprocessorer, eller GPU:er. Samma specialiserade maskinvara som får spelen på din Xbox att se fantastiska ut kan också användas för att träna maskininlärningsmodeller. Med molnet kan du hyra tid på kraftfulla datorer med GPU:er för att träna modellerna och få tillgång till den datorkraft du behöver, precis så länge du behöver den.

## Custom Vision

Custom Vision är ett molnbaserat verktyg för att träna bildklassificerare. Det gör att du kan träna en klassificerare med bara ett litet antal bilder. Du kan ladda upp bilder via en webbportal, ett webb-API eller ett SDK och ge varje bild en *etikett* som anger bildens klassificering. Därefter tränar du modellen och testar hur bra den fungerar. När du är nöjd med modellen kan du publicera versioner av den som kan nås via ett webb-API eller ett SDK.

![Logotypen för Azure Custom Vision](../../../../../translated_images/sv/custom-vision-logo.d3d4e7c8a87ec9da.webp)

> 💁 Du kan träna en anpassad visionmodell med så få som fem bilder per klassificering, men fler är bättre. Du kan få bättre resultat med minst 30 bilder.

Custom Vision ingår i en rad AI-verktyg från Microsoft som kallas Cognitive Services. Dessa AI-verktyg kan användas antingen utan någon träning alls eller med en liten mängd träning. De omfattar taligenkänning och översättning, språkförståelse och bildanalys. De finns som tjänster i Azure, med en kostnadsfri nivå.

> 💁 Den kostnadsfria nivån räcker mer än väl för att skapa en modell, träna den och sedan använda den i utvecklingsarbete. Du kan läsa om begränsningarna för den kostnadsfria nivån på sidan [Custom Vision – begränsningar och kvoter i Microsofts dokumentation](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/limits-and-quotas?WT.mc_id=academic-17441-jabenn).

### Uppgift – skapa en Cognitive Services-resurs

För att använda Custom Vision måste du först skapa två Cognitive Services-resurser i Azure med Azure CLI: en för Custom Vision-träning och en för Custom Vision-förutsägelser.

1. Skapa en resursgrupp för det här projektet med namnet `fruit-quality-detector`

1. Använd följande kommando för att skapa en kostnadsfri Custom Vision-träningsresurs:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-training \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Training \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Ersätt `<location>` med den plats som du använde när du skapade resursgruppen.

    This will create a Custom Vision training resource in your Resource Group. It will be called `fruit-quality-detector-training` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

> 💁 Använd `S0` sku om du redan har ett kostnadsfritt konto för någon av Cognitive Services-tjänsterna.

1. Använd följande kommando för att skapa en kostnadsfri Custom Vision-förutsägelse resurs:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-prediction \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Prediction \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Ersätt `<location>` med den plats som du använde när du skapade resursgruppen.

    This will create a Custom Vision prediction resource in your Resource Group. It will be called `fruit-quality-detector-prediction` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

### Uppgift – skapa ett bildklassificeringsprojekt

1. Öppna Custom Vision-portalen på [CustomVision.ai](https://customvision.ai), och logga in med det Microsoft-konto som du använde för ditt Azure-konto.

1. Följ avsnittet [Skapa ett nytt projekt i snabbstarten Skapa en klassificerare i Microsofts dokumentation](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#create-a-new-project) för att skapa ett nytt Custom Vision-projekt. Gränssnittet kan ändras, och dokumentationen är alltid den mest aktuella referensen.

    Ge projektet namnet `fruit-quality-detector`.

    När du skapar projektet ska du se till att använda den `fruit-quality-detector-training` resurs som du skapade tidigare. Välj en *klassificerings-* projekttyp, en *flermärkt* klassificeringstyp och domänen *Mat* .

    ![Inställningarna för Custom Vision-projektet: namnet är fruit-quality-detector, ingen beskrivning, resursen är fruit-quality-detector-training, projekttypen är klassificering, klassificeringstyperna är flermärkta och domänen är mat](../../../../../translated_images/sv/custom-vision-create-project.cf46325b92d8b131.webp)

✅ Ta dig tid att utforska Custom Vision-gränssnittet för bildklassificeraren.

### Uppgift – träna bildklassificeringsprojektet

För att träna en bildklassificerare behöver du flera bilder av frukt av både god och dålig kvalitet att märka upp som bra respektive dåliga, till exempel en mogen och en övermogen banan.

> 💁 De här klassificerarna kan klassificera bilder av vad som helst. Om du inte har frukt av olika kvalitet till hands kan du använda två olika fruktsorter, eller katter och hundar!

Helst bör varje bild bara visa frukten och ha antingen en enhetlig bakgrund eller många olika bakgrunder. Se till att det inte finns något i bakgrunden som är specifikt för mogen respektive omogen frukt.

> 💁 Det är viktigt att inte använda specifika bakgrunder eller specifika föremål som inte har med det som klassificeras för varje etikett att göra. Annars kanske klassificeraren bara klassificerar utifrån bakgrunden. En klassificerare för hudcancer tränades på både normala och cancerösa födelsemärken, men alla bilder på de cancerösa märkena hade linjaler bredvid sig för att mäta storleken. Det visade sig att klassificeraren hade nästan 100 % träffsäkerhet när det gällde att identifiera linjaler på bilder, inte cancerösa födelsemärken.

Bildklassificerare arbetar med mycket låg upplösning. Custom Vision kan till exempel ta emot tränings- och prediktionsbilder på upp till 10240x10240, men tränar och kör modellen på bilder i storleken 227x227. Större bilder förminskas till den storleken, så se till att det du klassificerar utgör en stor del av bilden. Annars kan det vara för litet i den mindre bild som klassificeraren använder.

1. Samla in bilder till klassificeraren. Du behöver minst 5 bilder för varje etikett för att träna klassificeraren, men ju fler desto bättre. Du behöver också några extra bilder för att testa klassificeraren. Alla bilder ska föreställa samma sak, men vara olika bilder. Till exempel:

    * Ta några bilder av var och en av 2 mogna bananer från olika vinklar, minst 7 bilder (5 för träning, 2 för testning), men helst fler.

        ![Bilder på 2 olika bananer](../../../../../translated_images/sv/banana-training-images.530eb203346d73bc.webp)

    * Upprepa samma process med 2 omogna bananer

    Du bör ha minst 10 träningsbilder, med minst 5 mogna och 5 omogna bananer, samt 4 testbilder: 2 mogna och 2 omogna. Bilderna ska vara png- eller jpeg-filer och mindre än 6 MB. Om du till exempel tar bilderna med en iPhone kan de vara högupplösta HEIC-bilder, så du kan behöva konvertera dem och eventuellt förminska dem. Ju fler bilder desto bättre, och du bör ha ungefär lika många mogna som omogna.

    Om du inte har både mogen och omogen frukt kan du använda olika frukter eller två valfria föremål som du har tillgång till. Du kan också hitta några exempelbilder i [mappen](../../../../../4-manufacturing/lessons/1-train-fruit-detector/images) med mogna och omogna bananer som du kan använda.

1. Följ [avsnittet om att ladda upp och tagga bilder i snabbstartsguiden för att skapa en klassificerare i Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) för att ladda upp träningsbilderna. Tagga den mogna frukten som `ripe`, och den omogna frukten som `unripe`.

    ![Dialogrutorna för uppladdning av bilder på mogna och omogna bananer](../../../../../translated_images/sv/image-upload-bananas.0751639f3815e0ec.webp)

1. Följ [avsnittet om att träna klassificeraren i snabbstartsguiden för att skapa en klassificerare i Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#train-the-classifier) för att träna bildklassificeraren med bilderna du har laddat upp.

    Du får välja träningstyp. Välj **Snabbträning**.

Klassificeraren tränas sedan. Det tar några minuter innan träningen är klar.

> 🍌 Om du bestämmer dig för att äta frukten medan klassificeraren tränas, se till att du först har tillräckligt många bilder att testa med!

## Testa bildklassificeraren

När klassificeraren har tränats kan du testa den genom att ge den en ny bild att klassificera.

### Uppgift – testa bildklassificeraren

1. Följ [dokumentationen om hur du testar modellen i Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#test-your-model) för att testa bildklassificeraren. Använd testbilderna som du skapade tidigare, inte någon av bilderna som du använde för träningen.

    ![En omogen banan klassificeras som omogen med 98,9 % sannolikhet och som mogen med 1,1 % sannolikhet](../../../../../translated_images/sv/banana-unripe-quick-test-prediction.dae9b5e1c4ef7c64.webp)

1. Prova alla testbilder som du har tillgång till och observera sannolikheterna.

## Träna om bildklassificeraren

När du testar klassificeraren kanske den inte ger de resultat du förväntar dig. Bildklassificerare använder maskininlärning för att förutsäga vad som finns i en bild, utifrån sannolikheten att vissa egenskaper i bilden innebär att den motsvarar en viss etikett. Klassificeraren förstår inte vad som finns i bilden – den vet inte vad en banan är eller förstår vad som gör en banan till en banan i stället för en båt. Du kan förbättra klassificeraren genom att träna om den med bilder som den klassificerar fel.

Varje gång du gör en förutsägelse med snabbtestalternativet sparas bilden och resultatet. Du kan använda dessa bilder för att träna om modellen.

### Uppgift – träna om bildklassificeraren

1. Följ [dokumentationen om hur du använder den förutsagda bilden för träning i Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#use-the-predicted-image-for-training) för att träna om modellen med rätt etikett för varje bild.

1. När modellen har tränats om testar du den med nya bilder.

---

## 🚀 Utmaning

Vad tror du skulle hända om du använde en bild på en jordgubbe med en modell som tränats på bananer, eller en bild på en uppblåsbar banan, en person i banandräkt eller till och med en gul seriefigur, som någon från Simpsons?

Prova och se vilka förutsägelser den ger. Du kan hitta bilder att prova med via [Bing Bildsökning](https://www.bing.com/images/trending).

## Kunskapstest efter lektionen

[Kunskapstest efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/30)

## Repetition och självstudier

* När du tränade klassificeraren såg du värden för *Precision*, *Återkallning*, och *AP* som mäter den skapade modellens prestanda. Läs mer om vad dessa värden innebär i [avsnittet om att utvärdera klassificeraren i snabbstartsguiden för att skapa en klassificerare i Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#evaluate-the-classifier)
* Läs om hur du kan förbättra klassificeraren i [artikeln om hur du förbättrar Custom Vision-modellen i Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-improving-your-classifier?WT.mc_id=academic-17441-jabenn)

## Uppgift

[Träna klassificeraren för flera frukter och grönsaker](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->