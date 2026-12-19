# Understøt flere sprog

![En sketchnoteoversigt over denne lektion](../../../../../translated_images/da/lesson-24.4246968ed058510a.webp)

> Sketchnote af [Nitya Narasimhan](https://github.com/nitya). Klik på billedet for at se en større version.

Denne video giver et overblik over Azure-tale-tjenesterne og gennemgår tale til tekst og tekst til tale fra tidligere lektioner samt taleoversættelse, som er emnet i denne lektion:

[![Genkend tale med et par linjer Python fra Microsoft Build 2020](https://img.youtube.com/vi/h6xbpMPSGEA/0.jpg)](https://www.youtube.com/watch?v=h6xbpMPSGEA)

> 🎥 Klik på billedet ovenfor for at se videoen

## Quiz før lektionen

[Quiz før lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/47)

## Introduktion

I de seneste 3 lektioner har du lært om at konvertere tale til tekst, sprogforståelse og at konvertere tekst til tale – alt sammen drevet af AI. Et andet område inden for menneskelig kommunikation, som AI kan hjælpe med, er sprogoversættelse – at konvertere fra ét sprog til et andet, f.eks. fra engelsk til fransk.

I denne lektion lærer du, hvordan du bruger AI til at oversætte tekst, så din smarte timer kan kommunikere med brugere på flere sprog.

I denne lektion gennemgår vi:

* [Oversæt tekst](#translate-text)
* [Oversættelsestjenester](#translation-services)
* [Opret en oversætterressource](#create-a-translator-resource)
* [Understøt flere sprog i applikationer med oversættelser](#support-multiple-languages-in-applications-with-translations)
* [Oversæt tekst ved hjælp af en AI-tjeneste](#translate-text-using-an-ai-service)

> 🗑 Dette er den sidste lektion i dette projekt, så når du har gennemført lektionen og opgaven, skal du huske at rydde op i dine cloudtjenester. Du skal bruge tjenesterne for at gennemføre opgaven, så sørg for at gøre det først.
>
> Se [vejledningen til oprydning i dit projekt](../../../clean-up.md) for at få instruktioner om, hvordan du gør dette, hvis det er nødvendigt.

## Oversæt tekst

Tekstoversættelse har været et problem inden for datalogi, som er blevet forsket i i over 70 år. Først nu, takket være fremskridt inden for AI og computerkraft, er det tæt på at være løst i en sådan grad, at oversættelserne næsten er lige så gode som menneskelige oversættere.

> 💁 Oprindelsen kan spores endnu længere tilbage til [Al-Kindi](https://wikipedia.org/wiki/Al-Kindi), en arabisk kryptograf fra det 9. århundrede, som udviklede teknikker til sprogoversættelse

### Maskinoversættelse

Tekstoversættelse begyndte som en teknologi kendt som maskinoversættelse (MT), der kan oversætte mellem forskellige sprogpar. MT fungerer ved at erstatte ord på ét sprog med ord på et andet og tilføje teknikker til at vælge de rigtige måder at oversætte vendinger eller dele af sætninger på, når en simpel ord-for-ord-oversættelse ikke giver mening.

> 🎓 Når oversættere understøtter oversættelse mellem ét sprog og et andet, kaldes disse *sprogpar*. Forskellige værktøjer understøtter forskellige sprogpar, og understøttelsen er muligvis ikke fuldstændig. En oversætter kan f.eks. understøtte engelsk til spansk som et sprogpar og spansk til italiensk som et sprogpar, men ikke engelsk til italiensk.

Eksempelvis kan "Hello world" oversættes fra engelsk til fransk ved hjælp af ordsubstitution: "Bonjour" for "Hello" og "le monde" for "world", hvilket giver den korrekte oversættelse "Bonjour le monde".

Ordsubstitutioner fungerer ikke, når forskellige sprog bruger forskellige måder at sige det samme på. For eksempel oversættes den engelske sætning "My name is Jim" til "Je m'appelle Jim" på fransk – bogstaveligt talt "Jeg kalder mig selv Jim". "Je" er fransk for "jeg", og "moi" betyder mig, men det sættes sammen med verbet, fordi det begynder med en vokal, så det bliver til "m'". "Appelle" betyder at kalde, og "Jim" oversættes ikke, fordi det er et navn og ikke et ord, der kan oversættes. Ordstillingen bliver også et problem – en simpel substitution af "Je m'appelle Jim" bliver til "Jeg mig selv kalder Jim", med en anden ordstilling end på engelsk.

> 💁 Nogle ord oversættes aldrig – jeg hedder Jim, uanset hvilket sprog der bruges til at præsentere mig. Når man oversætter til sprog, der bruger andre alfabeter eller andre bogstaver for forskellige lyde, kan ord *translittereres*, Det vil sige, at man vælger bogstaver eller tegn, der giver den passende lyd, så ordet lyder som det oprindelige.

Idiomer er også et problem ved oversættelse. Det er vendinger med en forstået betydning, der adskiller sig fra en direkte fortolkning af ordene. På engelsk betyder idiomet "I've got ants in my pants" for eksempel ikke bogstaveligt, at man har myrer i tøjet, men at man er rastløs. Hvis man oversatte dette til tysk, ville man forvirre lytteren, fordi den tyske version betyder "Jeg har humlebier bagi".

> 💁 Forskellige dialekter gør det endnu mere kompliceret. I idiomet "ants in your pants" betyder "pants" overtøj på amerikansk engelsk, men undertøj på britisk engelsk.

✅ Hvis du taler flere sprog, så tænk på nogle vendinger, der ikke kan oversættes direkte

Maskinoversættelsessystemer er afhængige af store databaser med regler, der beskriver, hvordan bestemte vendinger og idiomer skal oversættes, sammen med statistiske metoder til at vælge de passende oversættelser blandt flere muligheder. Disse statistiske metoder bruger enorme databaser med værker, som mennesker har oversat til flere sprog, til at vælge den mest sandsynlige oversættelse. Denne teknik kaldes *statistisk maskinoversættelse*. Nogle af disse systemer bruger mellemliggende sprogrepræsentationer, så ét sprog kan oversættes til det mellemliggende sprog og derefter videre til et andet sprog. På den måde kræver det kun oversættelser til og fra det mellemliggende sprog at tilføje flere sprog, ikke oversættelser mellem alle de andre sprog.

### Neurale oversættelser

Neurale oversættelser bruger AI til at oversætte, typisk hele sætninger med én model. Modellerne trænes på store datasæt, der er oversat af mennesker, såsom websider, bøger og dokumentation fra FN.

Neurale oversættelsesmodeller er normalt mindre end maskinoversættelsesmodeller, fordi de ikke behøver enorme databaser med vendinger og idiomer. Moderne AI-tjenester til oversættelse kombinerer ofte flere teknikker, herunder statistisk maskinoversættelse og neural oversættelse

Der findes ikke en 1:1-oversættelse for noget sprogpar. Forskellige oversættelsesmodeller giver lidt forskellige resultater, afhængigt af de data, modellen er trænet på. Oversættelser er ikke altid symmetriske – hvis du oversætter en sætning fra ét sprog til et andet og derefter tilbage til det første sprog, kan resultatet være en lidt anderledes sætning.

✅ Prøv forskellige onlineoversættere, f.eks. [Bing Translate](https://www.bing.com/translator), [Google Translate](https://translate.google.com), eller Apples oversættelsesapp. Sammenlign oversættelserne af nogle sætninger. Prøv også at oversætte til ét sprog og derefter tilbage igen med en anden tjeneste.

## Oversættelsestjenester

Der findes en række AI-tjenester, som dine applikationer kan bruge til at oversætte tale og tekst.

### Cognitive Services-tjenesten Speech

![Logoet for Speech-tjenesten](../../../../../translated_images/da/azure-speech-logo.a1f08c4befb0159f.webp)

Den Speech-tjeneste, du har brugt i de seneste lektioner, har funktioner til oversættelse af talegenkendelse. Når du genkender tale, kan du ikke kun få talens tekst på samme sprog, men også på andre sprog.

> 💁 Dette er kun tilgængeligt via Speech SDK'et; REST API'et har ikke indbyggede oversættelsesfunktioner.

### Cognitive Services-tjenesten Translator

![Logoet for Translator-tjenesten](../../../../../translated_images/da/azure-translator-logo.c6ed3a4a433edfd2.webp)

Translator-tjenesten er en dedikeret oversættelsestjeneste, der kan oversætte tekst fra ét sprog til et eller flere målsprog. Ud over oversættelse understøtter den en lang række ekstra funktioner, herunder maskering af bandeord. Du kan også angive en specifik oversættelse af et bestemt ord eller en sætning, håndtere termer, du ikke ønsker oversat, eller angive en bestemt, velkendt oversættelse.

Når du f.eks. oversætter sætningen "I have a Raspberry Pi" til et andet sprog, f.eks. fransk, og henviser til computeren med ét printkort, vil du gerne beholde navnet "Raspberry Pi" uændret og ikke oversætte det. Resultatet skal derfor være "J’ai un Raspberry Pi" i stedet for "J’ai une pi aux framboises".

## Opret en oversætterressource

Til denne lektion skal du bruge en Translator-ressource. Du skal bruge REST API'et til at oversætte tekst.

### Opgave – opret en oversætterressource

1. Kør følgende kommando fra din terminal eller kommandoprompt for at oprette en oversætterressource i din `smart-timer` ressourcegruppe.

    ```sh
    az cognitiveservices account create --name smart-timer-translator \
                                        --resource-group smart-timer \
                                        --kind TextTranslation \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Erstat `<location>` med den placering, du brugte, da du oprettede ressourcegruppen.

1. Hent nøglen til oversætter-tjenesten:

    ```sh
    az cognitiveservices account keys list --name smart-timer-translator \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Kopiér en af nøglerne.

## Understøt flere sprog i applikationer med oversættelser

I en ideel verden burde hele din applikation forstå så mange forskellige sprog som muligt – lige fra at lytte efter tale og forstå sprog til at svare med tale. Det kræver meget arbejde, så oversættelsestjenester kan forkorte tiden, det tager at levere din applikation.

![En arkitektur for en smart timer, der oversætter fra japansk til engelsk, behandler på engelsk og derefter oversætter tilbage til japansk](../../../../../translated_images/da/translated-smart-timer.08ac20057fdc5c37.webp)

Forestil dig, at du bygger en smart timer, der bruger engelsk hele vejen igennem: Den forstår talt engelsk og konverterer det til tekst, udfører sprogforståelsen på engelsk, udarbejder svar på engelsk og svarer med engelsk tale. Hvis du ville tilføje understøttelse af japansk, kunne du begynde med at oversætte talt japansk til engelsk tekst, beholde resten af applikationen uændret og derefter oversætte svarteksten til japansk, inden svaret bliver sagt højt. Det ville gøre det muligt hurtigt at tilføje understøttelse af japansk, og senere kan du udvide til fuld understøttelse af japansk hele vejen igennem.

> 💁 Ulempen ved at være afhængig af maskinoversættelse er, at forskellige sprog og kulturer udtrykker det samme på forskellige måder, så oversættelsen stemmer måske ikke overens med det udtryk, du forventer.

Maskinoversættelse åbner også muligheder for apps og enheder, der kan oversætte brugeroprettet indhold, efterhånden som det bliver oprettet. Science fiction indeholder ofte "universelle oversættere" – enheder, der kan oversætte fra fremmede sprog til (typisk) amerikansk engelsk. Hvis man ser bort fra de fremmede væsner, er disse enheder mindre science fiction og mere virkelighed. Der findes allerede apps og enheder, der oversætter tale og skreven tekst i realtid ved hjælp af en kombination af tale- og oversættelsestjenester.

Et eksempel er [Microsoft Translator](https://www.microsoft.com/translator/apps/?WT.mc_id=academic-17441-jabenn) mobilappen, som vises i denne video:

[![Microsoft Translators livefunktion i brug](https://img.youtube.com/vi/16yAGeP2FuM/0.jpg)](https://www.youtube.com/watch?v=16yAGeP2FuM)

> 🎥 Klik på billedet ovenfor for at se videoen

Forestil dig, at du havde sådan en enhed til rådighed, især når du rejser eller taler med folk, hvis sprog du ikke kender. Automatiske oversættelsesenheder i lufthavne eller på hospitaler ville gøre dem langt mere tilgængelige for flere.

✅ Undersøg det: Findes der oversættelsesenheder til IoT, som kan købes? Hvad med oversættelsesfunktioner, der er indbygget i smarte enheder?

> 👽 Selvom der ikke findes ægte universelle oversættere, der gør det muligt for os at tale med rumvæsner, understøtter [Microsoft Translator klingonsk](https://www.microsoft.com/translator/blog/2013/05/14/announcing-klingon-for-bing-translator/?WT.mc_id=academic-17441-jabenn). Qapla’!

## Oversæt tekst ved hjælp af en AI-tjeneste

Du kan bruge en AI-tjeneste til at tilføje denne oversættelsesfunktion til din smarte timer.

### Opgave – oversæt tekst ved hjælp af en AI-tjeneste

Følg den relevante vejledning for at oversætte tekst på din IoT-enhed:

* [Arduino – Wio Terminal](wio-terminal-translate-speech.md)
* [Computer med ét printkort – Raspberry Pi](pi-translate-speech.md)
* [Computer med ét printkort – virtuel enhed](virtual-device-translate-speech.md)

---

## 🚀 Udfordring

Hvordan kan maskinoversættelse gavne andre IoT-applikationer end smarte enheder? Tænk på forskellige måder, oversættelse kan hjælpe på – ikke kun med talte ord, men også med tekst.

## Quiz efter lektionen

[Quiz efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/48)

## Gennemgang og selvstudium

* Læs mere om maskinoversættelse på [Wikipedia-siden om maskinoversættelse](https://wikipedia.org/wiki/Machine_translation)
* Læs mere om neural maskinoversættelse på [Wikipedia-siden om neural maskinoversættelse](https://wikipedia.org/wiki/Neural_machine_translation)
* Se listen over understøttede sprog for Microsofts tale-tjenester i [dokumentationen om sprog- og stemmeunderstøttelse for Speech-tjenesten på Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn)

## Opgave

[Byg en universel oversætter](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokument er blevet oversat ved hjælp af AI-oversættelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selvom vi bestræber os på nøjagtighed, skal du være opmærksom på, at automatiserede oversættelser kan indeholde fejl eller unøjagtigheder. Det originale dokument på dets oprindelige sprog bør betragtes som den autoritative kilde. For kritisk information anbefales professionel menneskelig oversættelse. Vi påtager os intet ansvar for misforståelser eller fejltolkninger, der opstår som følge af brugen af denne oversættelse.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->