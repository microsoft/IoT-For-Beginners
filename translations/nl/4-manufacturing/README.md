# Productie en verwerking - IoT gebruiken om de verwerking van voedsel te verbeteren

Zodra voedsel een centraal distributiepunt of een verwerkingsfabriek bereikt, wordt het niet altijd meteen naar supermarkten vervoerd. Vaak doorloopt het voedsel een aantal verwerkingsstappen, zoals sorteren op kwaliteit. Vroeger gebeurde dit handmatig: het begon op het veld, waar plukkers alleen rijp fruit plukten. Vervolgens ging het fruit in de fabriek over een lopende band en haalden medewerkers handmatig al het gekneusde of rotte fruit eruit. Omdat ik tijdens mijn schooltijd in de zomer zelf aardbeien heb geplukt en gesorteerd, kan ik bevestigen dat dit geen leuk werk is.

Modernere opstellingen maken gebruik van IoT voor het sorteren. Enkele van de eerste apparaten, zoals de sorteermachines van [Weco](https://wecotek.com) gebruiken optische sensoren om de kwaliteit van producten te detecteren en bijvoorbeeld groene tomaten af te keuren. Deze machines kunnen worden ingezet in oogstmachines op de boerderij zelf of in verwerkingsfabrieken.

Naarmate de ontwikkelingen op het gebied van kunstmatige intelligentie (AI) en machine learning (ML), kunnen deze machines geavanceerder worden en ML-modellen gebruiken die zijn getraind om onderscheid te maken tussen fruit en vreemde voorwerpen zoals stenen, vuil of insecten. Deze modellen kunnen ook worden getraind om de kwaliteit van fruit te detecteren: niet alleen gekneusd fruit, maar ook vroege tekenen van ziekte of andere problemen met gewassen.

> 🎓 De term *ML-model* verwijst naar het resultaat van het trainen van machinelearningsoftware met een gegevensverzameling. Je kunt bijvoorbeeld een ML-model trainen om onderscheid te maken tussen rijpe en onrijpe tomaten en het model vervolgens op nieuwe afbeeldingen gebruiken om te bepalen of de tomaten rijp zijn.

In deze 4 lessen leer je hoe je beeldgebaseerde AI-modellen traint om de kwaliteit van fruit te detecteren, hoe je deze vanaf een IoT-apparaat gebruikt en hoe je ze aan de edge uitvoert, dus op een IoT-apparaat in plaats van in de cloud.

> 💁 Voor deze lessen worden enkele cloudbronnen gebruikt. Als je niet alle lessen in dit project afrondt, zorg er dan voor dat je [je project opruimt](../clean-up.md).

## Onderwerpen

1. [Een detector voor fruitkwaliteit trainen](./lessons/1-train-fruit-detector/README.md)
1. [De kwaliteit van fruit controleren vanaf een IoT-apparaat](./lessons/2-check-fruit-from-device/README.md)
1. [Je fruitdetector aan de edge uitvoeren](./lessons/3-run-fruit-detector-edge/README.md)
1. [Detectie van fruitkwaliteit activeren met een sensor](./lessons/4-trigger-fruit-detector/README.md)

## Dankbetuigingen

Alle lessen zijn met ♥️ geschreven door [Jen Fox](https://github.com/jenfoxbot) en [Jim Bennett](https://GitHub.com/JimBobBennett)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->