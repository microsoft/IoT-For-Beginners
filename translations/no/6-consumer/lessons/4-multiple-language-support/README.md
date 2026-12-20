# Støtt flere språk

![En sketchnote-oversikt over denne leksjonen](../../../../../translated_images/no/lesson-24.4246968ed058510a.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klikk på bildet for en større versjon.

Denne videoen gir en oversikt over Azure-taletjenestene. Den dekker tale til tekst og tekst til tale fra tidligere leksjoner, samt oversettelse av tale, et tema som tas opp i denne leksjonen:

[![Gjenkjenne tale med noen få linjer Python fra Microsoft Build 2020](https://img.youtube.com/vi/h6xbpMPSGEA/0.jpg)](https://www.youtube.com/watch?v=h6xbpMPSGEA)

> 🎥 Klikk på bildet ovenfor for å se videoen

## Quiz før leksjonen

[Quiz før leksjonen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/47)

## Innledning

I de siste tre leksjonene lærte du om å konvertere tale til tekst, språkforståelse og å konvertere tekst til tale, alt drevet av KI. Et annet område innen menneskelig kommunikasjon som KI kan hjelpe med, er språkoversettelse – å oversette fra ett språk til et annet, for eksempel fra engelsk til fransk.

I denne leksjonen lærer du hvordan du bruker KI til å oversette tekst, slik at den smarte timeren din kan samhandle med brukere på flere språk.

I denne leksjonen skal vi gå gjennom:

* [Oversette tekst](#translate-text)
* [Oversettelsestjenester](#translation-services)
* [Opprette en Translator-ressurs](#create-a-translator-resource)
* [Støtte flere språk i apper med oversettelser](#support-multiple-languages-in-applications-with-translations)
* [Oversette tekst ved hjelp av en KI-tjeneste](#translate-text-using-an-ai-service)

> 🗑 Dette er den siste leksjonen i dette prosjektet. Når du har fullført denne leksjonen og oppgaven, må du ikke glemme å rydde opp i skytjenestene dine. Du trenger tjenestene for å fullføre oppgaven, så sørg for å gjøre det først.
>
> Se [veiledningen for å rydde opp i prosjektet](../../../clean-up.md) hvis du trenger instruksjoner om hvordan du gjør dette.

## Oversette tekst

Tekstoversettelse har vært et problem innen informatikk som har vært forsket på i over 70 år. Først nå, takket være fremskritt innen KI og datakraft, er vi nær ved å løse det på et nivå som nesten er like godt som menneskelige oversettere.

> 💁 Opprinnelsen kan spores enda lenger tilbake, til [Al-Kindi](https://wikipedia.org/wiki/Al-Kindi), en arabisk kryptograf fra 800-tallet som utviklet teknikker for språkoversettelse

### Maskinoversettelse

Tekstoversettelse startet som en teknologi kjent som maskinoversettelse (MT), som kan oversette mellom ulike språkpar. MT fungerer ved å erstatte ord på ett språk med ord på et annet og legge til teknikker for å velge riktige måter å oversette uttrykk eller deler av setninger på når en enkel ord-for-ord-oversettelse ikke gir mening.

> 🎓 Når oversettere støtter oversettelse mellom ett språk og et annet, kalles disse *språkpar*. Ulike verktøy støtter ulike språkpar, og støtten er ikke nødvendigvis fullstendig. En oversetter kan for eksempel støtte engelsk til spansk som et språkpar og spansk til italiensk som et språkpar, men ikke engelsk til italiensk.

For eksempel kan «Hello world» oversettes fra engelsk til fransk ved å erstatte «Hello» med «Bonjour» og «world» med «le monde», slik at man får den riktige oversettelsen «Bonjour le monde».

Erstatninger fungerer ikke når ulike språk bruker forskjellige måter å si det samme på. For eksempel oversettes den engelske setningen «My name is Jim» til «Je m'appelle Jim» på fransk – bokstavelig talt «Jeg kaller meg Jim». «Je» er fransk for «jeg», «moi» betyr «meg», men slås sammen med verbet fordi det begynner med en vokal, og blir derfor «m'». «Appelle» betyr «å kalle», og «Jim» oversettes ikke, siden det er et navn og ikke et ord som kan oversettes. Ordstillingen blir også et problem – en enkel erstatning av «Je m'appelle Jim» blir «Jeg meg kaller Jim», med en annen ordstilling enn på engelsk.

> 💁 Noen ord oversettes aldri – jeg heter Jim uansett hvilket språk som brukes til å presentere meg. Når man oversetter til språk som bruker andre alfabeter eller ulike bokstaver for ulike lyder, kan ord *translittereres*, det vil si at man velger bokstaver eller tegn som gir den passende lyden, slik at den høres ut som det opprinnelige ordet.

Idiomer er også et problem ved oversettelse. Dette er uttrykk med en etablert betydning som skiller seg fra en direkte tolkning av ordene. Det engelske idiomet «I've got ants in my pants» betyr for eksempel ikke bokstavelig at man har maur i klærne, men at man er rastløs. Hvis du oversatte dette til tysk, ville du forvirre lytteren, siden den tyske versjonen betyr «Jeg har humler i rumpa».

> 💁 Ulike steder gir flere komplikasjoner. I det engelske idiomet «ants in your pants» viser «pants» til yttertøy på amerikansk engelsk, men til undertøy på britisk engelsk.

✅ Hvis du snakker flere språk, kan du prøve å komme på noen uttrykk som ikke lar seg oversette direkte

Maskinoversettelsessystemer baserer seg på store databaser med regler som beskriver hvordan bestemte uttrykk og idiomer skal oversettes, samt statistiske metoder som velger passende oversettelser blant flere muligheter. Disse statistiske metodene bruker enorme databaser med tekster som mennesker har oversatt til flere språk, for å velge den mest sannsynlige oversettelsen. Denne teknikken kalles *statistisk maskinoversettelse*. Noen av disse bruker mellomliggende språkrepresentasjoner, slik at ett språk først oversettes til mellomrepresentasjonen, og deretter fra mellomrepresentasjonen til et annet språk. På denne måten innebærer det å legge til flere språk at man oversetter til og fra mellomrepresentasjonen, i stedet for til og fra alle de andre språkene.

### Nevrale oversettelser

Nevrale oversettelser bruker KI-kraft til å oversette, vanligvis hele setninger med én modell. Disse modellene trenes på enorme datasett med menneskelige oversettelser, for eksempel nettsider, bøker og dokumentasjon fra FN.

Nevrale oversettelsesmodeller er vanligvis mindre enn maskinoversettelsesmodeller, fordi de ikke trenger enorme databaser med uttrykk og idiomer. Moderne KI-tjenester som tilbyr oversettelser, kombinerer ofte flere teknikker, som statistisk maskinoversettelse og nevral oversettelse

Det finnes ingen én-til-én-oversettelse for noe språkpar. Ulike oversettelsesmodeller gir litt forskjellige resultater, avhengig av dataene som ble brukt til å trene modellen. Oversettelser er ikke alltid symmetriske – hvis du oversetter en setning fra ett språk til et annet og deretter tilbake til det første språket, kan resultatet være en litt annerledes setning.

✅ Prøv ulike oversettelsesverktøy på nettet, for eksempel [Bing Translate](https://www.bing.com/translator), [Google Translate](https://translate.google.com), eller Apples Oversett-app. Sammenlign oversettelsene av noen setninger. Prøv også å oversette med ett verktøy og deretter oversette tilbake med et annet.

## Oversettelsestjenester

Det finnes en rekke KI-tjenester som kan brukes i appene dine til å oversette tale og tekst.

### Cognitive Services Speech-tjenesten

![Logoen til Speech-tjenesten](../../../../../translated_images/no/azure-speech-logo.a1f08c4befb0159f.webp)

Speech-tjenesten du har brukt de siste leksjonene, har funksjoner for oversettelse av talegjenkjenning. Når du gjenkjenner tale, kan du be om ikke bare teksten på det samme språket, men også på andre språk.

> 💁 Dette er bare tilgjengelig via Speech SDK. REST API-et har ikke innebygde oversettelsesfunksjoner.

### Cognitive Services Translator-tjenesten

![Logoen til Translator-tjenesten](../../../../../translated_images/no/azure-translator-logo.c6ed3a4a433edfd2.webp)

Translator-tjenesten er en dedikert oversettelsestjeneste som kan oversette tekst fra ett språk til ett eller flere målspråk. I tillegg til oversettelse støtter den en rekke ekstrafunksjoner, blant annet maskering av støtende språkbruk. Den lar deg også angi en bestemt oversettelse for et bestemt ord eller en setning, håndtere termer du ikke vil ha oversatt, eller angi en bestemt, velkjent oversettelse.

Når du for eksempel oversetter setningen «I have a Raspberry Pi» til et annet språk, for eksempel fransk, og Raspberry Pi viser til enkortsdatamaskinen, vil du beholde navnet «Raspberry Pi» uendret og ikke oversette det. Da blir oversettelsen «J’ai un Raspberry Pi» i stedet for «J’ai une pi aux framboises».

## Opprette en Translator-ressurs

Til denne leksjonen trenger du en Translator-ressurs. Du skal bruke REST API-et til å oversette tekst.

### Oppgave – opprett en Translator-ressurs

1. Kjør følgende kommando fra terminalen eller ledeteksten for å opprette en Translator-ressurs i `smart-timer` ressursgruppen din.

    ```sh
    az cognitiveservices account create --name smart-timer-translator \
                                        --resource-group smart-timer \
                                        --kind TextTranslation \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Erstatt `<location>` med plasseringen du brukte da du opprettet ressursgruppen.

1. Hent nøkkelen for Translator-tjenesten:

    ```sh
    az cognitiveservices account keys list --name smart-timer-translator \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Ta en kopi av en av nøklene.

## Støtte flere språk i apper med oversettelser

I en ideell verden bør hele appen din forstå så mange ulike språk som mulig – fra talegjenkjenning til språkforståelse og talesvar. Dette krever mye arbeid, så oversettelsestjenester kan korte ned tiden det tar å levere appen.

![En arkitektur for en smart timer som oversetter japansk til engelsk, behandler på engelsk og deretter oversetter tilbake til japansk](../../../../../translated_images/no/translated-smart-timer.08ac20057fdc5c37.webp)

Tenk deg at du bygger en smart timer som bruker engelsk hele veien: Den forstår muntlig engelsk og gjør det om til tekst, utfører språkforståelsen på engelsk, utformer svar på engelsk og svarer med engelsk tale. Hvis du ville legge til støtte for japansk, kunne du begynne med å oversette muntlig japansk til engelsk tekst, la kjernen i appen være uendret og deretter oversette svarteksten til japansk før svaret leses opp. Dette ville gjort det mulig å legge til støtte for japansk raskt, og senere kan du utvide løsningen til å støtte japansk fra ende til ende.

> 💁 Ulempen med å basere seg på maskinoversettelse er at ulike språk og kulturer har forskjellige måter å si det samme på, så oversettelsen passer kanskje ikke med uttrykksmåten du forventer.

Maskinoversettelse åpner også for muligheter for apper og enheter som kan oversette brukerinnhold mens det blir laget. I science fiction dukker det ofte opp «universelle oversettere», enheter som kan oversette fra romvesenspråk til (vanligvis) amerikansk engelsk. Hvis man ser bort fra romvesendelen, er disse enhetene mer vitenskap enn science fiction. Det finnes allerede apper og enheter som tilbyr sanntidsoversettelse av tale og skrevet tekst ved hjelp av ulike kombinasjoner av tale- og oversettelsestjenester.

Et eksempel er [Microsoft Translator](https://www.microsoft.com/translator/apps/?WT.mc_id=academic-17441-jabenn) mobilappen, som vises i denne videoen:

[![Microsoft Translator-funksjonen for direktesamtaler i bruk](https://img.youtube.com/vi/16yAGeP2FuM/0.jpg)](https://www.youtube.com/watch?v=16yAGeP2FuM)

> 🎥 Klikk på bildet ovenfor for å se videoen

Tenk deg å ha en slik enhet tilgjengelig, særlig når du er på reise eller samhandler med folk som snakker et språk du ikke kan. Automatiske oversettelsesenheter på flyplasser eller sykehus ville gjort dem mye mer tilgjengelige.

✅ Undersøk saken: Finnes det oversettelsesenheter for IoT som er tilgjengelige kommersielt? Hva med oversettelsesfunksjoner som er innebygd i smarte enheter?

> 👽 Selv om det ikke finnes noen ekte universelle oversettere som lar oss snakke med romvesener, støtter [Microsoft Translator Klingon](https://www.microsoft.com/translator/blog/2013/05/14/announcing-klingon-for-bing-translator/?WT.mc_id=academic-17441-jabenn). Qapla’!

## Oversette tekst ved hjelp av en KI-tjeneste

Du kan bruke en KI-tjeneste til å legge til denne oversettelsesfunksjonen i den smarte timeren din.

### Oppgave – oversett tekst ved hjelp av en KI-tjeneste

Følg den relevante veiledningen for å oversette tekst på IoT-enheten din:

* [Arduino – Wio Terminal](wio-terminal-translate-speech.md)
* [Enkortsdatamaskin – Raspberry Pi](pi-translate-speech.md)
* [Enkortsdatamaskin – virtuell enhet](virtual-device-translate-speech.md)

---

## 🚀 Utfordring

Hvordan kan maskinoversettelse være til nytte for andre IoT-apper enn smarte enheter? Tenk på ulike måter oversettelse kan hjelpe på, ikke bare med talte ord, men også med tekst.

## Quiz etter leksjonen

[Quiz etter leksjonen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/48)

## Gjennomgang og selvstudium

* Les mer om maskinoversettelse på [Wikipedia-siden om maskinoversettelse](https://wikipedia.org/wiki/Machine_translation)
* Les mer om nevral maskinoversettelse på [Wikipedia-siden om nevral maskinoversettelse](https://wikipedia.org/wiki/Neural_machine_translation)
* Se listen over språk som støttes av Microsofts taletjenester, i [dokumentasjonen om språk- og stemmestøtte for Speech-tjenesten på Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn)

## Oppgave

[Bygg en universell oversetter](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->