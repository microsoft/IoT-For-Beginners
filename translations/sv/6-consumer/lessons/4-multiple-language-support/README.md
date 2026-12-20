# Stöd för flera språk

![En sketchnoteöversikt över den här lektionen](../../../../../translated_images/sv/lesson-24.4246968ed058510a.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klicka på bilden för en större version.

Den här videon ger en översikt över Azure Speech-tjänsterna och tar upp tal till text och text till tal från tidigare lektioner, samt talöversättning, som behandlas i den här lektionen:

[![Taligenkänning med några få rader Python från Microsoft Build 2020](https://img.youtube.com/vi/h6xbpMPSGEA/0.jpg)](https://www.youtube.com/watch?v=h6xbpMPSGEA)

> 🎥 Klicka på bilden ovan för att se videon

## Kunskapstest före lektionen

[Kunskapstest före lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/47)

## Introduktion

Under de tre senaste lektionerna har du lärt dig hur man omvandlar tal till text, använder språkförståelse och omvandlar text till tal – allt med hjälp av AI. Ett annat område inom mänsklig kommunikation där AI kan hjälpa till är språköversättning – att översätta från ett språk till ett annat, till exempel från engelska till franska.

I den här lektionen får du lära dig hur du använder AI för att översätta text, så att din smarta timer kan interagera med användare på flera språk.

I den här lektionen går vi igenom:

* [Översätta text](#translate-text)
* [Översättningstjänster](#translation-services)
* [Skapa en Translator-resurs](#create-a-translator-resource)
* [Stöd för flera språk i program med hjälp av översättningar](#support-multiple-languages-in-applications-with-translations)
* [Översätta text med en AI-tjänst](#translate-text-using-an-ai-service)

> 🗑 Det här är den sista lektionen i projektet. Glöm därför inte att rensa bort dina molntjänster när du har slutfört lektionen och uppgiften. Du behöver tjänsterna för att slutföra uppgiften, så se till att göra det först.
>
> Se [guiden för att rensa upp projektet](../../../clean-up.md) om du behöver anvisningar för hur du gör det.

## Översätta text

Textöversättning har varit ett datavetenskapligt problem som forskats på i över 70 år. Först nu, tack vare framsteg inom AI och datorkraft, är det nära att lösas så pass väl att översättningarna nästan är lika bra som mänskliga översättningar.

> 💁 Ursprunget kan spåras ännu längre tillbaka, till [Al-Kindi](https://wikipedia.org/wiki/Al-Kindi), en arabisk kryptograf från 800-talet som utvecklade tekniker för språköversättning

### Maskinöversättning

Textöversättning började som en teknik som kallas maskinöversättning (MT), som kan översätta mellan olika språkpar. MT fungerar genom att ersätta ord på ett språk med ord på ett annat och använda tekniker för att välja rätt sätt att översätta fraser eller delar av meningar när en enkel ordagrann översättning inte fungerar.

> 🎓 När översättare kan översätta mellan två språk kallas dessa *språkpar*. Olika verktyg stöder olika språkpar, och stödet behöver inte vara komplett. En översättare kan till exempel stödja engelska till spanska och spanska till italienska, men inte engelska till italienska.

Om du till exempel översätter ”Hello world” från engelska till franska kan det göras genom att ersätta ”Hello” med ”Bonjour” och ”world” med ”le monde”, vilket ger den korrekta översättningen ”Bonjour le monde”.

Ersättningar fungerar inte när olika språk uttrycker samma sak på olika sätt. Den engelska meningen ”My name is Jim” översätts till exempel till ”Je m'appelle Jim” på franska – ordagrant ”Jag kallar mig Jim”. ”Je” betyder ”jag” på franska och ”moi” betyder ”mig”, men det slås ihop med verbet eftersom det börjar på en vokal och blir därför ”m'”. ”Appelle” betyder ”kalla”, och ”Jim” översätts inte eftersom det är ett namn och inte ett ord som kan översättas. Ordföljden blir också ett problem – en enkel ordagrann översättning av ”Je m'appelle Jim” blir ”Jag mig kallar Jim”, med en annan ordföljd än på engelska.

> 💁 Vissa ord översätts aldrig – jag heter Jim oavsett vilket språk som används för att presentera mig. När man översätter till språk som använder andra alfabet eller andra bokstäver för olika ljud kan ord *translittereras*, det vill säga att man väljer bokstäver eller tecken som ger ett motsvarande uttal till det angivna ordet.

Idiom är också ett problem vid översättning. Det är fraser vars vedertagna betydelse skiljer sig från en direkt tolkning av orden. Det engelska idiomet ”I've got ants in my pants” syftar till exempel inte bokstavligen på att ha myror i kläderna, utan på att vara rastlös. Om du översatte det till tyska skulle du förvirra den som lyssnar, eftersom den tyska versionen betyder ”Jag har humlor i rumpan”.

> 💁 Olika regioner innebär ytterligare komplikationer. I idiomet ”ants in your pants” syftar ”pants” på ytterkläder på amerikansk engelska, men på underkläder på brittisk engelska.

✅ Om du talar flera språk kan du fundera på några uttryck som inte går att översätta ordagrant

Maskinöversättningssystem bygger på stora databaser med regler som beskriver hur vissa fraser och idiom ska översättas, tillsammans med statistiska metoder för att välja lämpliga översättningar bland flera möjliga alternativ. De statistiska metoderna använder enorma databaser med texter som människor har översatt till flera språk, för att välja den mest sannolika översättningen. Den här tekniken kallas *statistisk maskinöversättning*. Vissa av dessa system använder mellanliggande representationer av språket. Då översätts ett språk först till det mellanliggande språket och sedan vidare till ett annat språk. På så sätt behöver nya språk bara översättas till och från det mellanliggande språket, inte till och från alla andra språk.

### Neural maskinöversättning

Neural maskinöversättning använder AI för att översätta, vanligtvis hela meningar med en enda modell. Modellerna tränas på enorma mängder människöversatta data, till exempel webbsidor, böcker och dokumentation från Förenta nationerna.

Neurala översättningsmodeller är vanligtvis mindre än maskinöversättningsmodeller eftersom de inte behöver enorma databaser med fraser och idiom. Moderna AI-tjänster för översättning kombinerar ofta flera tekniker, till exempel statistisk maskinöversättning och neural maskinöversättning

Det finns ingen exakt översättning för något språkpar. Olika översättningsmodeller ger något olika resultat beroende på vilka data som användes för att träna modellen. Översättningar är inte alltid symmetriska – om du översätter en mening från ett språk till ett annat och sedan tillbaka till det första språket kan resultatet bli en något annorlunda mening.

✅ Testa olika översättningstjänster online, till exempel [Bing Translate](https://www.bing.com/translator), [Google Translate](https://translate.google.com), eller Apples översättningsapp. Jämför översättningarna av några meningar. Prova också att översätta en mening till ett språk och sedan tillbaka med en annan tjänst.

## Översättningstjänster

Det finns flera AI-tjänster som du kan använda i dina program för att översätta tal och text.

### Cognitive Services Speech-tjänsten

![Speech-tjänstens logotyp](../../../../../translated_images/sv/azure-speech-logo.a1f08c4befb0159f.webp)

Speech-tjänsten som du har använt under de senaste lektionerna har funktioner för att översätta tal vid taligenkänning. När du känner igen tal kan du begära inte bara talets text på samma språk, utan även på andra språk.

> 💁 Det här är bara tillgängligt i Speech SDK. REST API har inte inbyggda översättningsfunktioner.

### Cognitive Services Translator-tjänsten

![Translator-tjänstens logotyp](../../../../../translated_images/sv/azure-translator-logo.c6ed3a4a433edfd2.webp)

Translator-tjänsten är en dedikerad översättningstjänst som kan översätta text från ett språk till ett eller flera målspråk. Förutom översättning har den många andra funktioner, bland annat censurering av svordomar. Du kan också ange en specifik översättning för ett visst ord eller en viss mening, hantera termer som du inte vill ska översättas eller ange en särskild, vedertagen översättning.

Om du till exempel översätter meningen ”I have a Raspberry Pi” till ett annat språk, exempelvis franska, och menar enkortsdatorn, vill du behålla namnet ”Raspberry Pi” som det är i stället för att översätta det. Resultatet blir då ”J’ai un Raspberry Pi” i stället för ”J’ai une pi aux framboises”.

## Skapa en Translator-resurs

I den här lektionen behöver du en Translator-resurs. Du använder REST API för att översätta text.

### Uppgift – skapa en Translator-resurs

1. Kör följande kommando från terminalen eller kommandotolken för att skapa en Translator-resurs i din `smart-timer` resursgrupp.

    ```sh
    az cognitiveservices account create --name smart-timer-translator \
                                        --resource-group smart-timer \
                                        --kind TextTranslation \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Ersätt `<location>` med den plats du använde när du skapade resursgruppen.

1. Hämta nyckeln till Translator-tjänsten:

    ```sh
    az cognitiveservices account keys list --name smart-timer-translator \
                                           --resource-group smart-timer \
                                           --output table
    ```

    Kopiera en av nycklarna.

## Stöd för flera språk i program med hjälp av översättningar

I en ideal värld skulle hela programmet förstå så många olika språk som möjligt – från att lyssna på tal till att förstå språk och svara med tal. Det är mycket arbete, så översättningstjänster kan förkorta tiden det tar att leverera programmet.

![En arkitektur för en smart timer som översätter japanska till engelska, bearbetar på engelska och sedan översätter tillbaka till japanska](../../../../../translated_images/sv/translated-smart-timer.08ac20057fdc5c37.webp)

Föreställ dig att du bygger en smart timer som använder engelska genom hela flödet: den förstår talad engelska och omvandlar det till text, utför språkförståelsen på engelska, formulerar svar på engelska och svarar med engelskt tal. Om du ville lägga till stöd för japanska kunde du börja med att översätta talad japanska till engelsk text och sedan låta programmets kärna vara oförändrad. Därefter kunde du översätta svarstexten till japanska innan svaret läses upp. På så sätt kan du snabbt lägga till stöd för japanska och senare utöka till fullt stöd för japanska genom hela flödet.

> 💁 Nackdelen med att förlita sig på maskinöversättning är att olika språk och kulturer uttrycker samma saker på olika sätt. Översättningen kanske därför inte motsvarar det uttryck du förväntar dig.

Maskinöversättning öppnar också möjligheter för appar och enheter som kan översätta användarskapat innehåll medan det skapas. I science fiction förekommer ofta ”universella översättare” – enheter som kan översätta från utomjordiska språk till (vanligtvis) amerikansk engelska. Om man bortser från den utomjordiska delen är sådana enheter numera mer fakta än science fiction. Det finns redan appar och enheter som översätter tal och skriven text i realtid genom att kombinera tal- och översättningstjänster.

Ett exempel är [Microsoft Translator](https://www.microsoft.com/translator/apps/?WT.mc_id=academic-17441-jabenn) mobilappen, som visas i den här videon:

[![Microsoft Translators livefunktion i praktiken](https://img.youtube.com/vi/16yAGeP2FuM/0.jpg)](https://www.youtube.com/watch?v=16yAGeP2FuM)

> 🎥 Klicka på bilden ovan för att se videon

Föreställ dig att ha en sådan enhet tillgänglig, särskilt när du reser eller umgås med personer vars språk du inte kan. Automatiska översättningsenheter på flygplatser eller sjukhus skulle göra dem betydligt mer tillgängliga.

✅ Ta reda på mer: Finns det översättningsenheter för IoT att köpa? Vilka översättningsfunktioner finns inbyggda i smarta enheter?

> 👽 Även om det inte finns några verkliga universella översättare som låter oss prata med utomjordingar, har [Microsoft Translator stöd för klingonska](https://www.microsoft.com/translator/blog/2013/05/14/announcing-klingon-for-bing-translator/?WT.mc_id=academic-17441-jabenn). Qapla’!

## Översätta text med en AI-tjänst

Du kan använda en AI-tjänst för att lägga till den här översättningsfunktionen i din smarta timer.

### Uppgift – översätt text med en AI-tjänst

Följ den relevanta guiden för att översätta text på din IoT-enhet:

* [Arduino – Wio Terminal](wio-terminal-translate-speech.md)
* [Enkortsdator – Raspberry Pi](pi-translate-speech.md)
* [Enkortsdator – virtuell enhet](virtual-device-translate-speech.md)

---

## 🚀 Utmaning

Hur kan maskinöversättning vara till nytta för andra IoT-program än smarta enheter? Fundera på olika sätt som översättning kan hjälpa till, inte bara med tal utan även med text.

## Kunskapstest efter lektionen

[Kunskapstest efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/48)

## Repetition och självstudier

* Läs mer om maskinöversättning på [Wikipedia-sidan om maskinöversättning](https://wikipedia.org/wiki/Machine_translation)
* Läs mer om neural maskinöversättning på [Wikipedia-sidan om neural maskinöversättning](https://wikipedia.org/wiki/Neural_machine_translation)
* Se listan över språk som stöds av Microsofts Speech-tjänster i dokumentationen [om språk- och röststöd för Speech-tjänsten på Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/speech-service/language-support?WT.mc_id=academic-17441-jabenn)

## Uppgift

[Bygg en universell översättare](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->