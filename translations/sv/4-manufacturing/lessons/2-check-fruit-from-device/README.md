# Kontrollera fruktkvaliteten från en IoT-enhet

![En översikt av lektionen i sketchnote-format](../../../../../translated_images/sv/lesson-16.215daf18b00631fb.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klicka på bilden för att se en större version.

## Förberedande quiz

[Förberedande quiz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/31)

## Introduktion

I förra lektionen lärde du dig om bildklassificerare och hur du tränar dem att identifiera bra och dålig frukt. Om du vill använda den här bildklassificeraren i ett IoT-program måste du kunna ta en bild med någon sorts kamera och skicka bilden till molnet för klassificering.

I den här lektionen får du lära dig om kamerasensorer och hur du använder dem med en IoT-enhet för att ta en bild. Du får också lära dig hur du anropar bildklassificeraren från din IoT-enhet.

I den här lektionen går vi igenom:

* [Kamerasensorer](#camera-sensors)
* [Ta en bild med en IoT-enhet](#capture-an-image-using-an-iot-device)
* [Publicera bildklassificeraren](#publish-your-image-classifier)
* [Klassificera bilder från din IoT-enhet](#classify-images-from-your-iot-device)
* [Förbättra modellen](#Improve-the-model)

## Kamerasensorer

Kamerasensorer är, som namnet antyder, kameror som du kan ansluta till din IoT-enhet. De kan ta stillbilder eller spela in strömmande video. Vissa ger obearbetade bilddata, medan andra komprimerar bilddata till en bildfil, till exempel JPEG eller PNG. Kameror som fungerar med IoT-enheter är vanligtvis mycket mindre och har lägre upplösning än vad du kanske är van vid, men det finns högupplösta kameror som kan mäta sig med de bästa telefonerna. Du kan få alla möjliga utbytbara objektiv, flera kameror i samma uppsättning, infraröda värmekameror eller UV-kameror.

![Ljuset från en scen passerar genom ett objektiv och fokuseras på en CMOS-sensor](../../../../../translated_images/sv/cmos-sensor.75f9cd74decb1371.webp)

De flesta kamerasensorer använder bildsensorer där varje pixel är en fotodiod. Ett objektiv fokuserar bilden på bildsensorn, och tusentals eller miljontals fotodioder känner av ljuset som faller på var och en av dem och registrerar det som pixeldata.

> 💁 Objektiv vänder bilden upp och ned. Kamerasensorn vänder sedan tillbaka bilden åt rätt håll. Det fungerar likadant i dina ögon – det du ser registreras upp och ned på baksidan av ögat, och hjärnan korrigerar det.

> 🎓 Bildsensorn kallas en Active-Pixel Sensor (APS), och den vanligaste typen av APS är en sensor med komplementär metalloxidhalvledare, eller CMOS. Du kanske har hört termen CMOS-sensor användas om kamerasensorer.

Kamerasensorer är digitala sensorer som skickar bilddata som digitala data, vanligtvis med hjälp av ett bibliotek som hanterar kommunikationen. Kameror ansluts med protokoll som SPI för att kunna skicka stora mängder data – bilder är betydligt större än enskilda värden från en sensor, till exempel en temperatursensor.

✅ Vilka begränsningar finns det för bildstorlek på IoT-enheter? Tänk särskilt på begränsningarna hos mikrokontrollerhårdvara.

## Ta en bild med en IoT-enhet

Du kan använda din IoT-enhet för att ta en bild som ska klassificeras.

### Uppgift – ta en bild med en IoT-enhet

Följ den relevanta guiden för att ta en bild med din IoT-enhet:

* [Arduino – Wio Terminal](wio-terminal-camera.md)
* [Enkortsdator – Raspberry Pi](pi-camera.md)
* [Enkortsdator – virtuell enhet](virtual-device-camera.md)

## Publicera bildklassificeraren

Du tränade bildklassificeraren i förra lektionen. Innan du kan använda den från din IoT-enhet måste du publicera modellen.

### Modelliterationer

När din modell tränades i förra lektionen kanske du lade märke till att fliken **Prestanda** visar iterationer vid sidan. När du tränade modellen första gången såg du *Iteration 1* under träningen. När du förbättrade modellen med hjälp av förutsägelsebilder såg du *Iteration 2* under träningen.

Varje gång du tränar modellen får du en ny iteration. Det här är ett sätt att hålla reda på de olika versionerna av modellen som tränats med olika datauppsättningar. När du gör ett **Snabbtest**, kan du välja iteration i en listruta och jämföra resultaten mellan flera iterationer.

När du är nöjd med en iteration kan du publicera den så att den blir tillgänglig för externa program. På så sätt kan du ha en publicerad version som används av dina enheter och sedan arbeta med en ny version genom flera iterationer. När du är nöjd med den kan du publicera den.

### Uppgift – publicera en iteration

Iterationer publiceras från Custom Vision-portalen.

1. Öppna Custom Vision-portalen på [CustomVision.ai](https://customvision.ai) och logga in om du inte redan har den öppen. Öppna sedan ditt `fruit-quality-detector` projekt.

1. Välj fliken **Prestanda** bland alternativen högst upp

1. Välj den senaste iterationen i listan *Iterationer* vid sidan

1. Välj knappen **Publicera** för iterationen

    ![Knappen Publicera](../../../../../translated_images/sv/custom-vision-publish-button.b7174e1977b0c33b.webp)

1. I dialogrutan *Publicera modell* ställer du in *Förutsägelse resurs* på den `fruit-quality-detector-prediction` resurs som du skapade i förra lektionen. Låt namnet vara `Iteration2`, och välj knappen **Publicera** .

1. När den har publicerats väljer du knappen **Förutsägelse-URL** . Då visas information om förutsägelse-API:et, som du behöver för att anropa modellen från din IoT-enhet. Det nedre avsnittet heter *Om du har en bildfil*, och det är den här informationen du behöver. Kopiera den visade URL:en, som ser ut ungefär så här:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/classify/iterations/Iteration2/image
    ```

    Där `<location>` är den plats du använde när du skapade din Custom Vision-resurs, och `<id>` är ett långt ID som består av bokstäver och siffror.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/sv/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ När en ny iteration publiceras får den ett annat namn. Hur tror du att du skulle ändra vilken iteration en IoT-enhet använder?

## Klassificera bilder från din IoT-enhet

Nu kan du använda dessa anslutningsuppgifter för att anropa bildklassificeraren från din IoT-enhet.

### Uppgift – klassificera bilder från din IoT-enhet

Följ den relevanta guiden för att klassificera bilder med din IoT-enhet:

* [Arduino – Wio Terminal](wio-terminal-classify-image.md)
* [Enkortsdator – Raspberry Pi/Virtuell IoT-enhet](single-board-computer-classify-image.md)

## Förbättra modellen

Du kanske upptäcker att resultaten från kameran som är ansluten till din IoT-enhet inte motsvarar dina förväntningar. Förutsägelserna är inte alltid lika träffsäkra som när du använder bilder som laddats upp från datorn. Det beror på att modellen tränades med andra data än de som används för förutsägelserna.

För att få bästa möjliga resultat med en bildklassificerare bör du träna modellen med bilder som liknar bilderna som används för förutsägelser så mycket som möjligt. Om du till exempel använde telefonens kamera för att ta träningsbilder skiljer sig bildkvaliteten, skärpan och färgerna från bilder tagna med en kamera som är ansluten till en IoT-enhet.

![Två bilder av bananer: en lågupplöst bild med dålig belysning från en IoT-enhet och en högupplöst bild med bra belysning från en telefon](../../../../../translated_images/sv/banana-picture-compare.174df164dc326a42.webp)

På bilden ovan togs bananen till vänster med en Raspberry Pi-kamera. Den till höger visar samma banan på samma plats, men togs med en iPhone. Kvalitetsskillnaden är tydlig – iPhone-bilden är skarpare, har klarare färger och högre kontrast.

✅ Vad mer kan göra att bilder som tas med din IoT-enhet ger felaktiga förutsägelser? Tänk på miljön där en IoT-enhet kan användas. Vilka faktorer kan påverka bilden som tas?

Du kan förbättra modellen genom att träna om den med bilder som tagits med IoT-enheten.

### Uppgift – förbättra modellen

1. Klassificera flera bilder av både mogen och omogen frukt med din IoT-enhet.

1. Träna om modellen i Custom Vision-portalen med bilderna på fliken *Förutsägelser* .

    > ⚠️ Du kan vid behov läsa [anvisningarna för att träna om klassificeraren i lektion 1](../1-train-fruit-detector/README.md#retrain-your-image-classifier).

1. Om dina bilder ser mycket annorlunda ut jämfört med de ursprungliga träningsbilderna kan du ta bort alla originalbilder genom att markera dem på fliken *Träningsbilder* och välja knappen **Ta bort** . Om du vill markera en bild för du markören över den så visas en bock. Välj bocken för att markera eller avmarkera bilden.

1. Träna en ny iteration av modellen och publicera den med stegen ovan.

1. Uppdatera slutpunkts-URL:en i koden och kör appen igen.

1. Upprepa stegen tills du är nöjd med förutsägelseresultaten.

---

## 🚀 Utmaning

Hur mycket påverkar bildernas upplösning eller belysning förutsägelsen?

Prova att ändra bildernas upplösning i enhetskoden och se om det påverkar bildkvaliteten. Prova också att ändra belysningen.

Om du skulle skapa en produktionsenhet för försäljning till gårdar eller fabriker, hur skulle du se till att den ger konsekventa resultat hela tiden?

## Avslutande quiz

[Avslutande quiz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/32)

## Repetition och självstudier

Du tränade din anpassade visionmodell med portalen. Det kräver att bilder finns tillgängliga – och i verkligheten kanske du inte kan få tag på träningsdata som motsvarar det som kameran på din enhet fångar. Du kan lösa det genom att träna direkt från enheten med tränings-API:et och använda bilder som tagits med din IoT-enhet för att träna en modell.

* Läs mer om tränings-API:et i [snabbstartsguiden för Custom Vision SDK](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/quickstarts/image-classification?WT.mc_id=academic-17441-jabenn&tabs=visual-studio&pivots=programming-language-python)

## Uppgift

[Svara på klassificeringsresultaten](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->