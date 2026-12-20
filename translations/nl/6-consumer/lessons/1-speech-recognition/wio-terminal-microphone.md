# Configureer je microfoon en speakers - Wio Terminal

In dit deel van de les voeg je speakers toe aan je Wio Terminal. De Wio Terminal heeft al een ingebouwde microfoon, die je kunt gebruiken om spraak op te nemen.

## Hardware

De Wio Terminal heeft al een ingebouwde microfoon, die je kunt gebruiken om audio op te nemen voor spraakherkenning.

![De microfoon op de Wio Terminal](../../../../../translated_images/nl/wio-mic.3f8c843dbe8ad917.webp)

Om een speaker toe te voegen, kun je de [ReSpeaker 2-Mics Pi Hat](https://www.seeedstudio.com/ReSpeaker-2-Mics-Pi-HAT.html)gebruiken. Dit is een externe printplaat met 2 MEMS-microfoons, een speakerconnector en een koptelefoonaansluiting.

![De ReSpeaker 2-Mics Pi Hat](../../../../../translated_images/nl/respeaker.f5d19d1c6b14ab16.webp)

Je hebt een koptelefoon, een speaker met een 3,5mm-aansluiting of een speaker met een JST-aansluiting nodig, zoals de [Mono Enclosed Speaker - 2W 6 Ohm](https://www.seeedstudio.com/Mono-Enclosed-Speaker-2W-6-Ohm-p-2832.html).

Om de ReSpeaker 2-Mics Pi Hat aan te sluiten, heb je 40 pin-naar-pin (ook wel male-to-male genoemd) jumperkabels nodig.

> 💁 Als je comfortabel kunt solderen, kun je de [40 Pin Raspberry Pi Hat Adapter Board For Wio Terminal](https://www.seeedstudio.com/40-Pin-Raspberry-Pi-Hat-Adapter-Board-For-Wio-Terminal-p-4730.html) gebruiken om de ReSpeaker aan te sluiten.

Je hebt ook een SD-kaart nodig om audio te downloaden en af te spelen. De Wio Terminal ondersteunt alleen SD-kaarten van maximaal 16 GB. Deze moeten zijn geformatteerd als FAT32 of exFAT.

### Taak - de ReSpeaker Pi Hat aansluiten

1. Schakel de Wio Terminal uit en sluit de ReSpeaker 2-Mics Pi Hat met behulp van jumperkabels aan op de GPIO-aansluitingen aan de achterkant van de Wio Terminal:

    De pinnen moeten als volgt worden aangesloten:

    ![Een pindia­gram](../../../../../translated_images/nl/wio-respeaker-wiring-0.767f80aa65081038.webp)

1. Plaats de ReSpeaker en de Wio Terminal met de GPIO-aansluitingen naar boven en aan de linkerkant.

1. Begin bij de aansluiting linksboven op de GPIO-aansluiting van de ReSpeaker. Verbind de aansluiting linksboven op de ReSpeaker met de aansluiting linksboven op de Wio Terminal met een pin-naar-pin-jumperkabel.

1. Herhaal dit helemaal naar beneden langs de GPIO-aansluitingen aan de linkerkant. Zorg ervoor dat de pinnen stevig vastzitten.

    ![Een ReSpeaker waarvan de pinnen aan de linkerkant met de pinnen aan de linkerkant van de Wio Terminal zijn verbonden](../../../../../translated_images/nl/wio-respeaker-wiring-1.8d894727f2ba2400.webp)

    ![Een ReSpeaker waarvan de pinnen aan de linkerkant met de pinnen aan de linkerkant van de Wio Terminal zijn verbonden](../../../../../translated_images/nl/wio-respeaker-wiring-2.329e1cbd306e754f.webp)

    > 💁 Als je jumperkabels met elkaar verbonden zijn in linten, houd ze dan bij elkaar. Zo kun je makkelijker controleren of je alle kabels in de juiste volgorde hebt aangesloten.

1. Herhaal het proces met de GPIO-aansluitingen aan de rechterkant van de ReSpeaker en de Wio Terminal. Deze kabels moeten om de kabels heen lopen die al op hun plaats zitten.

    ![Een ReSpeaker waarvan de pinnen aan de rechterkant met de pinnen aan de rechterkant van de Wio Terminal zijn verbonden](../../../../../translated_images/nl/wio-respeaker-wiring-3.75b0be447e2fa930.webp)

    ![Een ReSpeaker waarvan de pinnen aan de rechterkant met de pinnen aan de rechterkant van de Wio Terminal zijn verbonden](../../../../../translated_images/nl/wio-respeaker-wiring-4.aa9cd434d8779437.webp)

    > 💁 Als je jumperkabels met elkaar verbonden zijn in linten, splits ze dan in twee linten. Leid er één langs elke kant van de bestaande kabels.

    > 💁 Je kunt plakband gebruiken om de pinnen bij elkaar te houden en te voorkomen dat ze losraken terwijl je ze allemaal aansluit.
    >
    > ![De pinnen vastgezet met plakband](../../../../../translated_images/nl/wio-respeaker-wiring-5.af117c20acf622f3.webp)

1. Je moet een speaker aansluiten.

    * Als je een speaker met een JST-kabel gebruikt, sluit je deze aan op de JST-poort van de ReSpeaker.

      ![Een speaker met een JST-kabel aangesloten op de ReSpeaker](../../../../../translated_images/nl/respeaker-jst-speaker.a441d177809df945.webp)

    * Als je een speaker met een 3,5mm-aansluiting of een koptelefoon gebruikt, steek je deze in de 3,5mm-aansluiting.

      ![Een speaker aangesloten op de ReSpeaker via de 3,5mm-aansluiting](../../../../../translated_images/nl/respeaker-35mm-speaker.ad79ef4f128c7751.webp)

### Taak - de SD-kaart instellen

1. Sluit de SD-kaart aan op je computer. Gebruik een externe kaartlezer als je computer geen SD-kaartsleuf heeft.

1. Formatteer de SD-kaart met het geschikte hulpprogramma op je computer en zorg ervoor dat je het bestandssysteem FAT32 of exFAT gebruikt.

1. Plaats de SD-kaart in de SD-kaartsleuf aan de linkerkant van de Wio Terminal, net onder de aan-uitknop. Zorg ervoor dat je de kaart helemaal naar binnen duwt tot deze vastklikt. Mogelijk heb je een dun hulpmiddel of een andere SD-kaart nodig om de kaart helemaal naar binnen te duwen.

    ![De SD-kaart in de SD-kaartsleuf onder de aan-uitknop steken](../../../../../translated_images/nl/wio-sd-card.acdcbe322fa4ee7f.webp)

    > 💁 Om de SD-kaart uit te werpen, duw je deze een klein stukje naar binnen; daarna komt hij naar buiten. Hiervoor heb je een dun hulpmiddel nodig, zoals een platte schroevendraaier of een andere SD-kaart.

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->