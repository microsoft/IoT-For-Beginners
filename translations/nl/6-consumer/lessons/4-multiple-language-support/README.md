# Ondersteuning voor meerdere talen

![Een overzicht van deze les in de vorm van een sketchnote](../../../../../translated_images/nl/lesson-24.4246968ed058510a.webp)

> Sketchnote van [Nitya Narasimhan](https://github.com/nitya). Klik op de afbeelding voor een grotere versie.

Deze video geeft een overzicht van de Azure-spraakservices. Daarbij komen spraak-naar-tekst en tekst-naar-spraak uit eerdere lessen aan bod, evenals spraakvertaling, een onderwerp dat in deze les wordt behandeld:

[![Spraakherkenning met een paar regels Python van Microsoft Build 2020](https://img.youtube.com/vi/h6xbpMPSGEA/0.jpg)](https://www.youtube.com/watch?v=h6xbpMPSGEA)

> 🎥 Klik op de afbeelding hierboven om de video te bekijken

## Quiz voorafgaand aan de les

[Quiz voorafgaand aan de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/47)

## Inleiding

In de afgelopen drie lessen heb je geleerd hoe je met behulp van AI spraak omzet naar tekst, taal begrijpt en tekst omzet naar spraak. Een ander aspect van menselijke communicatie waarbij AI kan helpen, is taalvertaling: tekst omzetten van de ene taal naar de andere, bijvoorbeeld van Engels naar Frans.

In deze les leer je hoe je AI gebruikt om tekst te vertalen, zodat je slimme timer met gebruikers in meerdere talen kan communiceren.

In deze les behandelen we:

* [Tekst vertalen](#translate-text)
* [Vertaalservices](#translation-services)
* [Een Translator-resource maken](#create-a-translator-resource)
* [Meerdere talen ondersteunen in applicaties met vertalingen](#support-multiple-languages-in-applications-with-translations)
* [Tekst vertalen met een AI-service](#translate-text-using-an-ai-service)

> 🗑 Dit is de laatste les van dit project. Vergeet dus niet om na het voltooien van deze les en de opdracht je cloudservices op te schonen. Je hebt de services nodig om de opdracht te voltooien, dus zorg ervoor dat je dat eerst doet.
>
> Raadpleeg [de handleiding voor het opschonen van je project](../../../clean-up.md) indien nodig voor instructies over hoe je dit doet.

## Tekst vertalen

Tekstvertaling is al meer dan 70 jaar een computerwetenschappelijk probleem waar onderzoek naar wordt gedaan. Dankzij vooruitgang in AI en computerkracht komt de oplossing nu pas in zicht; vertalingen zijn bijna net zo goed als die van menselijke vertalers.

> 💁 De oorsprong ervan gaat nog verder terug, tot [Al-Kindi](https://wikipedia.org/wiki/Al-Kindi), een Arabische cryptograaf uit de 9e eeuw die technieken voor taalvertaling ontwikkelde

### Machinevertalingen

Tekstvertaling begon als een technologie die bekendstaat als machinevertaling (MT), waarmee tussen verschillende taalparen kan worden vertaald. MT werkt door woorden in de ene taal te vervangen door woorden in een andere taal, en voegt technieken toe om de juiste vertalingen van uitdrukkingen of zinsdelen te kiezen wanneer een eenvoudige woord-voor-woordvertaling niet werkt.

> 🎓 Wanneer vertalers vertalingen tussen de ene taal en de andere ondersteunen, worden deze *taalparen*. genoemd. Verschillende hulpmiddelen ondersteunen verschillende taalparen, en die ondersteuning is mogelijk niet volledig. Een vertaler ondersteunt bijvoorbeeld Engels naar Spaans als taalpaar en Spaans naar Italiaans als taalpaar, maar niet Engels naar Italiaans.

Zo kan bijvoorbeeld de Engelse tekst "Hello world" naar het Frans worden vertaald door woorden te vervangen: "Bonjour" voor "Hello" en "le monde" voor "world". Dat levert de juiste vertaling "Bonjour le monde" op.

Vervangingen werken niet wanneer verschillende talen dezelfde dingen op verschillende manieren zeggen. De Engelse zin "My name is Jim" wordt bijvoorbeeld in het Frans vertaald als "Je m'appelle Jim" — letterlijk "Ik noem mezelf Jim". "Je" is Frans voor "ik", "moi" betekent "mij", maar wordt samengevoegd met het werkwoord omdat dat met een klinker begint, waardoor het "m'" wordt. "Appelle" betekent noemen en "Jim" wordt niet vertaald omdat het een naam is, en geen woord dat vertaald kan worden. Ook de woordvolgorde vormt een probleem: een eenvoudige vervanging van "Je m'appelle Jim" wordt "Ik mezelf noem Jim", met een andere woordvolgorde dan in het Engels.

> 💁 Sommige woorden worden nooit vertaald: mijn naam is Jim, ongeacht de taal waarin ik word voorgesteld. Bij vertalingen naar talen met andere alfabetten of met andere letters voor bepaalde klanken, kunnen woorden *worden getranslitereerd*, ; dat wil zeggen dat letters of tekens worden gekozen die de juiste klank weergeven, zodat die overeenkomt met het oorspronkelijke woord.

Uitdrukkingen vormen ook een probleem bij vertalingen. Het zijn zinnen met een ingeburgerde betekenis die afwijkt van een letterlijke interpretatie van de woorden. De Engelse uitdrukking "I've got ants in my pants" verwijst bijvoorbeeld niet letterlijk naar mieren in je kleding, maar betekent dat je rusteloos bent. Als je dit naar het Duits zou vertalen, zou je de luisteraar in verwarring brengen, omdat de Duitse versie betekent: "Ik heb hommels in mijn achterwerk".

> 💁 Verschillende regio's brengen extra complicaties met zich mee. In de uitdrukking "ants in your pants" betekent "pants" in het Amerikaans-Engels een broek, terwijl het in het Brits-Engels ondergoed betekent.

✅ Als je meerdere talen spreekt, bedenk dan enkele uitdrukkingen die niet rechtstreeks te vertalen zijn

Machinevertaalsystemen zijn gebaseerd op grote databases met regels die beschrijven hoe bepaalde uitdrukkingen en zegswijzen moeten worden vertaald, en gebruiken daarnaast statistische methoden om uit mogelijke opties de juiste vertalingen te kiezen. Deze statistische methoden gebruiken enorme databases met door mensen vertaalde werken in meerdere talen om de waarschijnlijkste vertaling te kiezen. Deze techniek wordt *statistische machinevertaling*. genoemd. Bij een aantal van deze systemen wordt een tussenliggende taalrepresentatie gebruikt. Zo wordt de ene taal eerst naar de tussenliggende representatie vertaald en vervolgens naar een andere taal. Op die manier hoeven bij het toevoegen van talen alleen vertalingen van en naar de tussenliggende representatie te worden toegevoegd, in plaats van vertalingen van en naar alle andere talen.

### Neurale vertalingen

Bij neurale vertalingen wordt de kracht van AI gebruikt om te vertalen. Meestal worden hele zinnen met één model vertaald. Deze modellen worden getraind met enorme hoeveelheden door mensen vertaalde gegevens, zoals webpagina's, boeken en documentatie van de Verenigde Naties.

Neurale vertaalmodellen zijn doorgaans kleiner dan machinevertaalmodellen, omdat ze geen enorme databases met uitdrukkingen en zegswijzen nodig hebben. Moderne AI-services voor vertalingen combineren vaak meerdere technieken, zoals statistische machinevertaling en neurale vertaling.

Er bestaat geen één-op-éénvertaling voor een taalpaar. Verschillende vertaalmodellen leveren iets andere resultaten op, afhankelijk van de gegevens waarmee het model is getraind. Vertalingen zijn niet altijd symmetrisch: als je een zin van de ene taal naar de andere vertaalt en vervolgens terug naar de eerste taal, kan de resulterende zin iets anders zijn.

✅ Probeer verschillende online vertalers uit, zoals [Bing Translate](https://www.bing.com/translator), [Google Translate](https://translate.google.com), of de Vertaal-app van Apple. Vergelijk de vertalingen van een paar zinnen. Probeer ook een tekst eerst naar de ene taal en daarna terug naar de andere te vertalen.

## Vertaalservices

Er zijn verschillende AI-services die je vanuit je applicaties kunt gebruiken om spraak en tekst te vertalen.

### Cognitive Services Speech-service

![Het logo van de Speech-service](../../../../../translated_images/nl/azure-speech-logo.a1f08c4befb0159f.webp)

De Speech-service die je de afgelopen lessen hebt gebruikt, kan spraak vertalen tijdens spraakherkenning. Wanneer je spraak herkent, kun je niet alleen de tekst van de spraak in dezelfde taal opvragen, maar ook in andere talen.

> 💁 Dit is alleen beschikbaar via de Speech SDK; de REST API heeft geen ingebouwde vertaalfunctie.

### Cognitive Services Translator-service

![Het logo van de Translator-service](../../../../../translated_images/nl/azure-translator-logo.c6ed3a4a433edfd2.webp)

De Translator-service is een speciale vertaalservice die tekst vanuit één taal naar een of meer doeltalen kan vertalen. Naast vertalen ondersteunt de service allerlei extra functies, waaronder het maskeren van grof taalgebruik. Je kunt er ook een specifieke vertaling voor een bepaald woord of een bepaalde zin mee opgeven, bijvoorbeeld voor termen die je niet wilt laten vertalen of waarvoor een specifieke, algemeen bekende vertaling bestaat.

Wanneer je bijvoorbeeld de zin "I have a Raspberry Pi" vertaalt naar een andere taal, zoals het Frans, en daarmee de computer met één printplaat bedoelt, wil je de naam "Raspberry Pi" ongewijzigd laten. Dat levert "J’ai un Raspberry Pi" op in plaats van "J’ai une pi aux framboises".

## Een Translator-resource maken

Voor deze les heb je een Translator-resource nodig. Je gebruikt de REST API om tekst te vertalen.

### Taak - een Translator-resource maken

1. Voer de volgende opdracht uit in je terminal of opdrachtprompt om een Translator-resource te maken in je `smart-timer` resourcegroep.

    ```sh
    az cognitiveservices account create --name smart-timer-translator \
                                        --resource-group smart-timer \
                                        --kind TextTranslation \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Vervang `<location>` door de locatie die je hebt gebruikt bij het maken van de resourcegroep.

1. Haal de sleutel voor de Translator-service op:

    ```sh
    az cognitiveservices account keys list --name smart-timer-translator \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Maak een kopie van een van de sleutels.

## Meerdere talen ondersteunen in applicaties met vertalingen

In een ideale wereld zou je hele applicatie zo veel mogelijk verschillende talen begrijpen: van spraak herkennen en taal begrijpen tot reageren met spraak. Dat is veel werk, dus met vertaalservices kun je de ontwikkeling van je applicatie versnellen.

![Een architectuur voor een slimme timer die Japans naar Engels vertaalt, in het Engels verwerkt en vervolgens terug naar het Japans vertaalt](../../../../../translated_images/nl/translated-smart-timer.08ac20057fdc5c37.webp)

Stel dat je een slimme timer bouwt die van begin tot eind Engels gebruikt: hij begrijpt gesproken Engels en zet dat om naar tekst, voert de taalverwerking in het Engels uit, stelt reacties in het Engels samen en antwoordt met Engelse spraak. Als je ondersteuning voor Japans wilt toevoegen, kun je beginnen met het vertalen van gesproken Japans naar Engelse tekst. Vervolgens laat je de kern van de applicatie ongewijzigd en vertaal je de antwoordtekst naar het Japans voordat je het antwoord uitspreekt. Zo kun je snel ondersteuning voor Japans toevoegen en die later uitbreiden naar volledige ondersteuning van begin tot eind.

> 💁 Het nadeel van vertrouwen op machinevertaling is dat talen en culturen dezelfde dingen op verschillende manieren uitdrukken. De vertaling sluit dus mogelijk niet aan bij de uitdrukking die je verwacht.

Machinevertalingen bieden ook mogelijkheden voor apps en apparaten die door gebruikers gemaakte inhoud kunnen vertalen terwijl die wordt gemaakt. In sciencefiction komen regelmatig 'universele vertalers' voor: apparaten die buitenaardse talen kunnen vertalen naar (doorgaans) Amerikaans-Engels. Als je het buitenaardse deel buiten beschouwing laat, behoren deze apparaten meer tot de feiten dan tot de sciencefiction. Er bestaan al apps en apparaten die spraak en geschreven tekst in realtime vertalen met behulp van combinaties van spraak- en vertaalservices.

Een voorbeeld is de [Microsoft Translator](https://www.microsoft.com/translator/apps/?WT.mc_id=academic-17441-jabenn) mobiele app, die in deze video wordt gedemonstreerd:

[![De livefunctie van Microsoft Translator in actie](https://img.youtube.com/vi/16yAGeP2FuM/0.jpg)](https://www.youtube.com/watch?v=16yAGeP2FuM)

> 🎥 Klik op de afbeelding hierboven om de video te bekijken

Stel je voor dat je zo'n apparaat tot je beschikking hebt, vooral wanneer je op reis bent of omgaat met mensen wier taal je niet kent. Automatische vertaalapparaten op luchthavens of in ziekenhuizen zouden de toegankelijkheid aanzienlijk verbeteren.

✅ Doe wat onderzoek: zijn er commerciële IoT-apparaten die kunnen vertalen? En hoe zit het met ingebouwde vertaalmogelijkheden in slimme apparaten?

> 👽 Hoewel er geen echte universele vertalers bestaan waarmee we met buitenaardse wezens kunnen praten, ondersteunt [Microsoft Translator wel Klingon](https://www.microsoft.com/translator/blog/2013/05/14/announcing-klingon-for-bing-translator/?WT.mc_id=academic-17441-jabenn). Qapla’!

## Tekst vertalen met een AI-service

Je kunt een AI-service gebruiken om deze vertaalmogelijkheid aan je slimme timer toe te voegen.

### Taak - tekst vertalen met een AI-service

Volg de relevante handleiding om tekst op je IoT-apparaat te vertalen:

* [Arduino - Wio Terminal](wio-terminal-translate-speech.md)
* [Computer met één printplaat - Raspberry Pi](pi-translate-speech.md)
* [Computer met één printplaat - virtueel apparaat](virtual-device-translate-speech.md)

---

## 🚀 Uitdaging

Hoe kunnen machinevertalingen andere IoT-toepassingen dan slimme apparaten ten goede komen? Bedenk verschillende manieren waarop vertalingen kunnen helpen, niet alleen bij gesproken woorden, maar ook bij tekst.

## Quiz na de les

[Quiz na de les](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/48)

## Herhaling en zelfstudie

* Lees meer over machinevertaling op de [Wikipedia-pagina over machinevertaling](https://wikipedia.org/wiki/Machine_translation)
* Lees meer over neurale machinevertaling op de [Wikipedia-pagina over neurale machinevertaling](https://wikipedia.org/wiki/Neural_machine_translation)
* Bekijk de lijst met ondersteunde talen voor de Microsoft-spraakservices in de [documentatie over taal- en spraakondersteuning voor de Speech-service op Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn)

## Opdracht

[Bouw een universele vertaler](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dit document is vertaald met behulp van de AI vertaaldienst [Co-op Translator](https://github.com/Azure/co-op-translator). Hoewel we streven naar nauwkeurigheid, dient u er rekening mee te houden dat geautomatiseerde vertalingen fouten of onnauwkeurigheden kunnen bevatten. Het originele document in de oorspronkelijke taal moet worden beschouwd als de gezaghebbende bron. Voor kritieke informatie wordt professionele menselijke vertaling aanbevolen. Wij zijn niet aansprakelijk voor eventuele misverstanden of verkeerde interpretaties die voortvloeien uit het gebruik van deze vertaling.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->