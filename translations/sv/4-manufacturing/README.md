# Tillverkning och bearbetning – användning av IoT för att förbättra livsmedelsbearbetningen

När livsmedel når en central hubb eller en bearbetningsanläggning skickas de inte alltid direkt till stormarknaderna. Ofta genomgår livsmedlen flera bearbetningssteg, till exempel sortering efter kvalitet. Tidigare utfördes detta manuellt – arbetet började ute på fältet, där plockarna bara plockade mogen frukt. Sedan åkte frukten på ett transportband i fabriken, och de anställda tog manuellt bort all frukt som var stötskadd eller rutten. Eftersom jag själv har plockat och sorterat jordgubbar som sommarjobb under skoltiden kan jag intyga att det inte är något roligt jobb.

Modernare lösningar använder IoT för sortering. Några av de tidigaste enheterna, till exempel sorteringsmaskinerna från [Weco](https://wecotek.com) använder optiska sensorer för att upptäcka kvaliteten på skörden och till exempel sortera bort gröna tomater. De kan användas i skördemaskiner på själva gården eller i bearbetningsanläggningar.

I takt med att utvecklingen går framåt inom artificiell intelligens (AI) och maskininlärning (ML)kan dessa maskiner bli mer avancerade och använda ML-modeller som tränats för att skilja mellan frukt och främmande föremål som stenar, jord eller insekter. Modellerna kan också tränas för att upptäcka fruktkvalitet, inte bara stötskador utan även tidiga tecken på sjukdomar eller andra problem med grödorna.

> 🎓 Termen *ML-modell* syftar på resultatet av att träna programvara för maskininlärning med en uppsättning data. Du kan till exempel träna en ML-modell att skilja mellan mogna och omogna tomater och sedan använda modellen på nya bilder för att avgöra om tomaterna är mogna eller inte.

I de här fyra lektionerna får du lära dig att träna AI-modeller som använder bilder för att upptäcka fruktkvalitet, hur du använder dem från en IoT-enhet och hur du kör dem på kanten – det vill säga på en IoT-enhet i stället för i molnet.

> 💁 I de här lektionerna används vissa molnresurser. Om du inte slutför alla lektioner i det här projektet bör du se till att [rensa upp i projektet](../clean-up.md).

## Ämnen

1. [Träna en detektor för fruktkvalitet](./lessons/1-train-fruit-detector/README.md)
1. [Kontrollera fruktkvalitet från en IoT-enhet](./lessons/2-check-fruit-from-device/README.md)
1. [Kör din fruktdetektor på kanten](./lessons/3-run-fruit-detector-edge/README.md)
1. [Utlös detektering av fruktkvalitet från en sensor](./lessons/4-trigger-fruit-detector/README.md)

## Tack

Alla lektionerna skrevs med ♥️ av [Jen Fox](https://github.com/jenfoxbot) och [Jim Bennett](https://GitHub.com/JimBobBennett)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->