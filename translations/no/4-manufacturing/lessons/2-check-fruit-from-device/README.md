# Kontroller fruktkvaliteten fra en IoT-enhet

![En sketchnote-oversikt over denne leksjonen](../../../../../translated_images/no/lesson-16.215daf18b00631fb.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klikk på bildet for en større versjon.

## Quiz før leksjonen

[Quiz før leksjonen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/31)

## Introduksjon

I forrige leksjon lærte du om bildeforsterkere, og hvordan du trener dem til å oppdage god og dårlig frukt. For å bruke denne bildeforsterkeren i en IoT-applikasjon må du kunne ta et bilde med en eller annen type kamera og sende bildet til skyen for klassifisering.

I denne leksjonen lærer du om kamerasensorer og hvordan du bruker dem sammen med en IoT-enhet til å ta et bilde. Du lærer også hvordan du kaller bildeforsterkeren fra IoT-enheten din.

I denne leksjonen skal vi gå gjennom:

* [Kamerasensorer](#camera-sensors)
* [Ta et bilde med en IoT-enhet](#capture-an-image-using-an-iot-device)
* [Publiser bildeforsterkeren](#publish-your-image-classifier)
* [Klassifiser bilder fra IoT-enheten din](#classify-images-from-your-iot-device)
* [Forbedre modellen](#Improve-the-model)

## Kamerasensorer

Kamerasensorer er, som navnet antyder, kameraer som du kan koble til IoT-enheten din. De kan ta stillbilder eller ta opp strømmende video. Noen sender ut rå bildedata, mens andre komprimerer bildedataene til en bildefil, for eksempel JPEG eller PNG. Kameraene som fungerer med IoT-enheter, er vanligvis mye mindre og har lavere oppløsning enn det du kanskje er vant til, men du kan få kameraer med høy oppløsning som kan måle seg med de beste telefonene. Du kan få alle slags utskiftbare objektiver, oppsett med flere kameraer, infrarøde varmekameraer eller UV-kameraer.

![Lyset fra en scene passerer gjennom et objektiv og fokuseres på en CMOS-sensor](../../../../../translated_images/no/cmos-sensor.75f9cd74decb1371.webp)

De fleste kamerasensorer bruker bildesensorer der hver piksel er en fotodiode. Et objektiv fokuserer bildet på bildesensoren, og tusenvis eller millioner av fotodioder registrerer lyset som treffer hver enkelt, og lagrer det som pikseldata.

> 💁 Objektiver snur bilder opp ned. Kamerasensoren snur deretter bildet tilbake riktig vei. Det samme skjer i øynene dine – det du ser, registreres opp ned bakerst i øyet, og hjernen korrigerer det.

> 🎓 Bildesensoren kalles en Active-Pixel Sensor (APS), og den mest populære typen APS er en CMOS-sensor (complementary metal-oxide semiconductor). Du har kanskje hørt uttrykket CMOS-sensor brukt om kamerasensorer.

Kamerasensorer er digitale sensorer som sender bildedata som digitale data, vanligvis ved hjelp av et bibliotek som sørger for kommunikasjonen. Kameraer kobles til med protokoller som SPI, slik at de kan sende store mengder data – bilder er betydelig større enn enkeltverdier fra en sensor, for eksempel en temperatursensor.

✅ Hvilke begrensninger finnes det for bildestørrelse med IoT-enheter? Tenk særlig på begrensningene til mikrokontroller-maskinvare.

## Ta et bilde med en IoT-enhet

Du kan bruke IoT-enheten din til å ta et bilde som skal klassifiseres.

### Oppgave – ta et bilde med en IoT-enhet

Følg den relevante veiledningen for å ta et bilde med IoT-enheten din:

* [Arduino – Wio Terminal](wio-terminal-camera.md)
* [Enkortsdatamaskin – Raspberry Pi](pi-camera.md)
* [Enkortsdatamaskin – virtuell enhet](virtual-device-camera.md)

## Publiser bildeforsterkeren

Du trente bildeforsterkeren i forrige leksjon. Før du kan bruke den fra IoT-enheten din, må du publisere modellen.

### Modelliterasjoner

Da modellen ble trent i forrige leksjon, la du kanskje merke til at fanen **Ytelse** viser iterasjoner på siden. Da du trente modellen for første gang, så du *Iterasjon 1* under opplæring. Da du forbedret modellen ved hjelp av prediksjonsbildene, så du *Iterasjon 2* under opplæring.

Hver gang du trener modellen, får du en ny iterasjon. Dette er en måte å holde oversikt over de ulike versjonene av modellen som er trent på forskjellige datasett. Når du utfører en **Hurtigtest**, finnes det en rullegardinmeny du kan bruke til å velge iterasjon, slik at du kan sammenligne resultatene på tvers av flere iterasjoner.

Når du er fornøyd med en iterasjon, kan du publisere den slik at den blir tilgjengelig for bruk i eksterne applikasjoner. På denne måten kan du ha en publisert versjon som brukes av enhetene dine, samtidig som du arbeider med en ny versjon gjennom flere iterasjoner. Deretter kan du publisere den nye versjonen når du er fornøyd med den.

### Oppgave – publiser en iterasjon

Iterasjoner publiseres fra Custom Vision-portalen.

1. Åpne Custom Vision-portalen på [CustomVision.ai](https://customvision.ai) og logg på hvis du ikke allerede har den åpen. Åpne deretter `fruit-quality-detector` prosjektet ditt.

1. Velg fanen **Ytelse** blant alternativene øverst

1. Velg den nyeste iterasjonen fra listen *Iterasjoner* på siden

1. Velg knappen **Publiser** for iterasjonen

    ![Publiser-knappen](../../../../../translated_images/no/custom-vision-publish-button.b7174e1977b0c33b.webp)

1. I dialogboksen *Publiser modell* angir du *Prediksjonsressurs* til `fruit-quality-detector-prediction` ressursen du opprettet i forrige leksjon. La navnet stå som `Iteration2`, og velg knappen **Publiser** .

1. Når den er publisert, velger du knappen **Prediksjons-URL** . Dette viser informasjon om prediksjons-API-et, som du trenger for å kalle modellen fra IoT-enheten din. Den nederste delen er merket *Hvis du har en bildefil*, og det er denne informasjonen du trenger. Kopier URL-adressen som vises; den vil ligne på:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/classify/iterations/Iteration2/image
    ```

    Der `<location>` er plasseringen du brukte da du opprettet Custom Vision-ressursen, og `<id>` er en lang ID som består av bokstaver og tall.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/no/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Når en ny iterasjon publiseres, får den et annet navn. Hvordan tror du at du kan endre hvilken iterasjon en IoT-enhet bruker?

## Klassifiser bilder fra IoT-enheten din

Nå kan du bruke disse tilkoblingsopplysningene til å kalle bildeforsterkeren fra IoT-enheten din.

### Oppgave – klassifiser bilder fra IoT-enheten din

Følg den relevante veiledningen for å klassifisere bilder med IoT-enheten din:

* [Arduino – Wio Terminal](wio-terminal-classify-image.md)
* [Enkortsdatamaskin – Raspberry Pi/Virtuell IoT-enhet](single-board-computer-classify-image.md)

## Forbedre modellen

Du kan oppleve at resultatene fra kameraet som er koblet til IoT-enheten din, ikke stemmer med det du forventer. Prediksjonene er ikke alltid like nøyaktige som når du bruker bilder som er lastet opp fra datamaskinen. Det skyldes at modellen ble trent på andre data enn dem som brukes til prediksjonene.

For å få best mulig resultater med en bildeforsterker bør du trene modellen med bilder som ligner mest mulig på bildene som brukes til prediksjoner. Hvis du for eksempel brukte mobilkameraet ditt til å ta bilder for treningen, vil bildekvalitet, skarphet og farger være annerledes enn på bilder fra et kamera som er koblet til en IoT-enhet.

![To bananbilder: ett med lav oppløsning og dårlig belysning fra en IoT-enhet, og ett med høy oppløsning og god belysning fra en telefon](../../../../../translated_images/no/banana-picture-compare.174df164dc326a42.webp)

På bildet ovenfor ble bananen til venstre fotografert med et Raspberry Pi-kamera, mens bananen til høyre ble fotografert på samme sted med en iPhone. Kvalitetsforskjellen er tydelig – iPhone-bildet er skarpere, med klarere farger og større kontrast.

✅ Hva annet kan føre til at bildene som IoT-enheten tar, får feil prediksjoner? Tenk på miljøene en IoT-enhet kan brukes i. Hvilke faktorer kan påvirke bildet som tas?

Du kan forbedre modellen ved å trene den på nytt med bildene som er tatt med IoT-enheten.

### Oppgave – forbedre modellen

1. Klassifiser flere bilder av både moden og umoden frukt med IoT-enheten din.

1. I Custom Vision-portalen trener du modellen på nytt ved hjelp av bildene i fanen *Prediksjoner* .

    > ⚠️ Du kan se [instruksjonene for å trene klassifikatoren på nytt i leksjon 1 hvis du trenger det](../1-train-fruit-detector/README.md#retrain-your-image-classifier).

1. Hvis bildene dine ser svært annerledes ut enn de opprinnelige bildene som ble brukt til trening, kan du slette alle originalbildene ved å velge dem i fanen *Treningsbilder* og velge knappen **Slett** . Hvis du vil velge et bilde, holder du markøren over det. Da vises et hakemerke. Velg hakemerket for å velge eller oppheve valget av bildet.

1. Tren en ny iterasjon av modellen og publiser den ved å følge trinnene ovenfor.

1. Oppdater endepunkt-URL-en i koden, og kjør appen på nytt.

1. Gjenta disse trinnene til du er fornøyd med prediksjonsresultatene.

---

## 🚀 Utfordring

Hvor mye påvirker bildeoppløsning eller belysning prediksjonen?

Prøv å endre oppløsningen på bildene i enhetskoden din, og se om det påvirker bildekvaliteten. Prøv også å endre belysningen.

Hvis du skulle lage en produksjonsenhet for salg til gårder eller fabrikker, hvordan ville du sørget for at den gir konsistente resultater hver gang?

## Quiz etter leksjonen

[Quiz etter leksjonen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/32)

## Repetisjon og selvstudium

Du trente Custom Vision-modellen din ved hjelp av portalen. Dette forutsetter at du har tilgang til bilder – og i den virkelige verden har du kanskje ikke treningsdata som samsvarer med det kameraet på enheten din fanger opp. Du kan løse dette ved å trene direkte fra enheten ved hjelp av trenings-API-et, slik at du trener en modell på bilder tatt med IoT-enheten din.

* Les mer om trenings-API-et i [hurtigstartveiledningen for bruk av Custom Vision SDK](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/quickstarts/image-classification?WT.mc_id=academic-17441-jabenn&tabs=visual-studio&pivots=programming-language-python)

## Oppgave

[Svar på klassifiseringsresultatene](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfraskrivelse**:
Dette dokumentet er oversatt ved hjelp av AI-oversettelsestjenesten [Co-op Translator](https://github.com/Azure/co-op-translator). Selv om vi streber etter nøyaktighet, vær oppmerksom på at automatiske oversettelser kan inneholde feil eller unøyaktigheter. Det opprinnelige dokumentet på originalspråket skal betraktes som den autoritative kilden. For kritisk informasjon anbefales profesjonell menneskelig oversettelse. Vi er ikke ansvarlige for eventuelle misforståelser eller feiltolkninger som oppstår ved bruk av denne oversettelsen.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->