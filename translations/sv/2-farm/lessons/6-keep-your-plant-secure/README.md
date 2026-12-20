# Skydda din anläggning

![En sketchnoteöversikt över den här lektionen](../../../../../translated_images/sv/lesson-10.829c86b80b9403bb.webp)

> Sketchnote av [Nitya Narasimhan](https://github.com/nitya). Klicka på bilden för att se en större version.

## Förberedande quiz

[Förberedande quiz](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/19)

## Introduktion

Under de senaste lektionerna har du skapat en IoT-enhet för jordövervakning och anslutit den till molnet. Men tänk om hackare som arbetar åt en konkurrerande odlare lyckades ta kontroll över dina IoT-enheter? Tänk om de skickade höga avläsningar av jordfuktigheten så att dina växter aldrig blev vattnade, eller slog på bevattningssystemet så att det körde hela tiden, vilket dödade dina växter genom övervattning och kostade dig en liten förmögenhet i vatten?

I den här lektionen får du lära dig hur du skyddar IoT-enheter. Eftersom det här är den sista lektionen i projektet får du också lära dig hur du rensar bort dina molnresurser och därmed minskar eventuella kostnader.

I den här lektionen går vi igenom:

* [Varför behöver du skydda IoT-enheter?](#why-do-you-need-to-secure-iot-devices)
* [Kryptografi](#cryptography)
* [Skydda dina IoT-enheter](#secure-your-iot-devices)
* [Skapa och använd ett X.509-certifikat](#generate-and-use-an-x.509-certificates)

> 🗑 Det här är den sista lektionen i projektet. Glöm därför inte att rensa bort dina molntjänster när du har slutfört lektionen och uppgiften. Du behöver tjänsterna för att slutföra uppgiften, så se till att göra det först.
>
> Se [guiden för att rensa bort projektet](../../../clean-up.md) om du behöver instruktioner för hur du gör det.

## Varför behöver du skydda IoT-enheter?

IoT-säkerhet handlar om att säkerställa att endast förväntade enheter kan ansluta till din IoT-molntjänst och skicka telemetri till den, och att endast din molntjänst kan skicka kommandon till dina enheter. IoT-data kan också vara personlig och omfatta medicinska eller intima uppgifter, så säkerheten måste beaktas i hela programmet för att förhindra att dessa data läcker ut.

Om din IoT-applikation inte är säker finns det flera risker:

* En falsk enhet skulle kunna skicka felaktiga data och få applikationen att reagera fel. Den skulle till exempel kunna skicka konstant höga avläsningar av jordfuktigheten, vilket innebär att bevattningssystemet aldrig startar och att växterna dör av vattenbrist
* Obehöriga användare skulle kunna läsa data från IoT-enheter, inklusive personliga eller verksamhetskritiska data
* Hackare skulle kunna skicka kommandon för att styra en enhet på ett sätt som kan skada enheten eller ansluten utrustning
* Genom att ansluta till en IoT-enhet kan hackare använda den för att komma åt fler nätverk och få tillgång till privata system
* Illasinnade användare skulle kunna komma åt personuppgifter och använda dem för utpressning

Det här är verkliga scenarier som inträffar hela tiden. Några exempel togs upp i tidigare lektioner, men här kommer några till:

* År 2018 använde hackare en öppen Wi-Fi-åtkomstpunkt på en termostat till ett akvarium för att komma åt ett kasinos nätverk och stjäla data. [The Hacker News – Kasino hackat via en internetansluten termometer i ett akvarium](https://thehackernews.com/2018/04/iot-hacking-thermometer.html)
* År 2016 genomförde Mirai-botnätet en överbelastningsattack mot internetleverantören Dyn och slog ut stora delar av internet. Botnätet använde skadlig kod för att ansluta till IoT-enheter som DVR-enheter och kameror med standardanvändarnamn och -lösenord, och inledde sedan attacken därifrån. [The Guardian – DDoS-attacken som störde internet var den största i sitt slag i historien, säger experter](https://www.theguardian.com/technology/2016/oct/26/ddos-attack-dyn-mirai-botnet)
* Spiral Toys hade en databas med användare av sina uppkopplade CloudPets-leksaker som var offentligt tillgänglig på internet. [Troy Hunt – Data från uppkopplade CloudPets-nallar läckte ut och användes för utpressning; barns röstmeddelanden exponerades](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/).
* Strava taggade löpare som du sprang förbi och visade deras rutter, vilket gjorde det möjligt för främlingar att i praktiken se var du bor. [Kim Komando – Träningsappen kan leda en främling ända hem till dig – ändra den här inställningen](https://www.komando.com/security-privacy/strava-fitness-app-privacy/755349/).

✅ Gör lite efterforskningar: Sök efter fler exempel på IoT-hackningar och dataintrång som rör IoT-data, särskilt för personliga föremål som internetanslutna tandborstar eller vågar. Fundera över vilken påverkan dessa attacker kan ha på de drabbade eller kunderna.

> 💁 Säkerhet är ett mycket omfattande ämne, och den här lektionen tar bara upp några av grunderna för att ansluta enheten till molnet. Andra ämnen som inte tas upp är övervakning av dataändringar under överföring, direkt hackning av enheter eller ändringar av enhetskonfigurationer. IoT-hackning är ett så stort hot att verktyg som [Azure Defender for IoT](https://azure.microsoft.com/services/azure-defender-for-iot/?WT.mc_id=academic-17441-jabenn) har utvecklats. Dessa verktyg liknar antivirus- och säkerhetsverktygen som du kanske har på datorn, men är utformade för små IoT-enheter med låg strömförbrukning.

## Kryptografi

När en enhet ansluter till en IoT-tjänst använder den ett ID för att identifiera sig. Problemet är att detta ID kan klonas – en hackare kan konfigurera en skadlig enhet som använder samma ID som en riktig enhet men skickar falska data.

![Både giltiga och skadliga enheter kan använda samma ID för att skicka telemetri](../../../../../translated_images/sv/iot-device-and-hacked-device-connecting.e0671675df74d6d9.webp)

Lösningen är att omvandla data som skickas till ett förvrängt format med hjälp av ett värde som endast enheten och molnet känner till och använder för att förvränga data. Den här processen kallas *kryptering*, och värdet som används för att kryptera data kallas en *krypteringsnyckel*.

![Om kryptering används godkänns endast krypterade meddelanden; andra avvisas](../../../../../translated_images/sv/iot-device-and-hacked-device-connecting-encryption.5941aff601fc978f.webp)

Molntjänsten kan sedan omvandla data tillbaka till ett läsbart format med hjälp av en process som kallas *dekryptering*, med antingen samma krypteringsnyckel eller en *dekrypteringsnyckel*. Om meddelandet inte kan dekrypteras med nyckeln har enheten hackats och meddelandet avvisas.

Tekniken för att kryptera och dekryptera kallas *kryptografi*.

### Tidig kryptografi

De tidigaste formerna av kryptografi var substitutionschiffer, som går 3 500 år tillbaka i tiden. Med substitutionschiffer ersätts en bokstav med en annan. Till exempel innebär [Caesarchiffer](https://wikipedia.org/wiki/Caesar_cipher) att alfabetet förskjuts ett bestämt antal steg, där endast avsändaren av det krypterade meddelandet och den avsedda mottagaren vet hur många steg bokstäverna ska förskjutas.

Det [Vigenèrechiffer](https://wikipedia.org/wiki/Vigenère_cipher) utvecklade detta genom att använda ord för att kryptera text, så att varje bokstav i originaltexten försköts olika mycket i stället för att alltid förskjutas lika många steg.

Kryptografi användes för många olika ändamål, till exempel för att skydda ett recept på krukmakarglasyr i det forntida Mesopotamien, skriva hemliga kärleksbrev i Indien eller hålla magiska forntida egyptiska besvärjelser hemliga.

### Modern kryptografi

Modern kryptografi är mycket mer avancerad, vilket gör den svårare att knäcka än äldre metoder. Modern kryptografi använder komplicerad matematik för att kryptera data med så många möjliga nycklar att brute force-attacker blir omöjliga.

Kryptografi används på många olika sätt för säker kommunikation. Om du läser den här sidan på GitHub kanske du lägger märke till att webbadressen börjar med *HTTPS*, vilket betyder att kommunikationen mellan din webbläsare och GitHubs webbservrar är krypterad. Om någon kunde läsa internett trafiken mellan din webbläsare och GitHub skulle personen inte kunna läsa data eftersom den är krypterad. Datorn kan till och med kryptera all data på hårddisken, så om någon stjäl den kan personen inte läsa några av dina data utan ditt lösenord.

> 🎓 HTTPS står för HyperText Transfer Protocol **Secure**

Tyvärr är inte allt säkert. Vissa enheter har ingen säkerhet, andra skyddas med nycklar som är lätta att knäcka, och ibland använder alla enheter av samma typ till och med samma nyckel. Det har förekommit uppgifter om mycket personliga IoT-enheter som alla har samma lösenord för anslutning via Wi-Fi eller Bluetooth. Om du kan ansluta till din egen enhet kan du ansluta till någon annans. När du väl är ansluten kan du komma åt mycket privata data eller ta kontroll över enheten.

> 💁 Trots den moderna kryptografins komplexitet och påståendena om att det kan ta miljarder år att knäcka kryptering har kvantdatorernas framväxt gjort det möjligt att knäcka all känd kryptering på mycket kort tid!

### Symmetriska och asymmetriska nycklar

Kryptering finns i två typer – symmetrisk och asymmetrisk.

**Symmetrisk** kryptering använder samma nyckel för att kryptera och dekryptera data. Både avsändaren och mottagaren måste känna till samma nyckel. Det här är den minst säkra typen, eftersom nyckeln måste delas på något sätt. För att en avsändare ska kunna skicka ett krypterat meddelande till en mottagare kan avsändaren först behöva skicka nyckeln till mottagaren.

![Symmetrisk nyckelkryptering använder samma nyckel för att kryptera och dekryptera ett meddelande](../../../../../translated_images/sv/send-message-symmetric-key.a2e8ad0d495896ff.webp)

Om nyckeln stjäls under överföringen, eller om avsändaren eller mottagaren hackas och nyckeln hittas, kan krypteringen knäckas.

![Symmetrisk nyckelkryptering är säker endast om en hackare inte får tag på nyckeln – annars kan hackaren fånga upp och dekryptera meddelandet](../../../../../translated_images/sv/send-message-symmetric-key-hacker.e7cb53db1707adfb.webp)

**Asymmetrisk** kryptering använder två nycklar – en krypteringsnyckel och en dekrypteringsnyckel, som kallas en offentlig/och privat nyckel. Den offentliga nyckeln används för att kryptera meddelandet, men kan inte användas för att dekryptera det. Den privata nyckeln används för att dekryptera meddelandet, men kan inte användas för att kryptera det.

![Asymmetrisk kryptering använder olika nycklar för att kryptera och dekryptera. Krypteringsnyckeln skickas till alla som ska skicka meddelanden, så att de kan kryptera ett meddelande innan de skickar det till mottagaren som äger nycklarna](../../../../../translated_images/sv/send-message-asymmetric.7abe327c62615b8c.webp)

Mottagaren delar sin offentliga nyckel, och avsändaren använder den för att kryptera meddelandet. När meddelandet har skickats dekrypterar mottagaren det med sin privata nyckel. Asymmetrisk kryptering är säkrare eftersom mottagaren håller den privata nyckeln hemlig och aldrig delar den. Vem som helst kan ha den offentliga nyckeln eftersom den bara kan användas för att kryptera meddelanden.

Symmetrisk kryptering är snabbare än asymmetrisk kryptering, medan asymmetrisk kryptering är säkrare. Vissa system använder båda: asymmetrisk kryptering används för att kryptera och dela den symmetriska nyckeln, och därefter används den symmetriska nyckeln för att kryptera alla data. Det gör det säkrare att dela den symmetriska nyckeln mellan avsändare och mottagare, och snabbare att kryptera och dekryptera data.

## Skydda dina IoT-enheter

IoT-enheter kan skyddas med symmetrisk eller asymmetrisk kryptering. Symmetrisk kryptering är enklare men mindre säker.

### Symmetriska nycklar

När du konfigurerade din IoT-enhet för att kommunicera med IoT Hub använde du en anslutningssträng. Ett exempel på en anslutningssträng är:

```output
HostName=soil-moisture-sensor.azure-devices.net;DeviceId=soil-moisture-sensor;SharedAccessKey=Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=
```

Den här anslutningssträngen består av tre delar som skiljs åt med semikolon. Varje del består av en nyckel och ett värde:

| Nyckel | Värde | Beskrivning |
| --- | ----- | ----------- |
| HostName | `soil-moisture-sensor.azure-devices.net` | URL:en till IoT Hub |
| DeviceId | `soil-moisture-sensor` | Enhetens unika ID |
| SharedAccessKey | `Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=` | En symmetrisk nyckel som enheten och IoT Hub känner till |

Den sista delen av den här anslutningssträngen utgörs av `SharedAccessKey`, som är den symmetriska nyckel som både enheten och IoT Hub känner till. Den här nyckeln skickas aldrig från enheten till molnet eller från molnet till enheten. I stället används den för att kryptera data som skickas eller tas emot.

✅ Gör ett experiment. Vad tror du händer om du ändrar `SharedAccessKey` delen av anslutningssträngen när du ansluter din IoT-enhet? Testa.

När enheten först försöker ansluta skickar den en signatur för delad åtkomst (SAS) -token som består av IoT Hubs URL, en tidsstämpel för när åtkomstsignaturen upphör att gälla (vanligtvis en dag från den aktuella tiden)och en signatur. Signaturen består av URL:en och sluttiden, krypterade med den delade åtkomstnyckeln från anslutningssträngen.

IoT Hub dekrypterar signaturen med den delade åtkomstnyckeln. Om det dekrypterade värdet stämmer överens med URL:en och sluttiden tillåts enheten att ansluta. Tjänsten kontrollerar också att den aktuella tiden är före sluttiden, så att en skadlig enhet inte kan fånga upp en riktig enhets SAS-token och använda den.

Det här är ett elegant sätt att verifiera att avsändaren är rätt enhet. Genom att skicka vissa kända data både i dekrypterad och krypterad form kan servern verifiera enheten genom att kontrollera att resultatet matchar den dekrypterade versionen som skickades när den krypterade datan dekrypteras. Om de stämmer överens har både avsändaren och mottagaren samma symmetriska krypteringsnyckel.

> 💁 Eftersom token har en sluttid måste IoT-enheten ha rätt tid, som vanligtvis hämtas från en [NTP](https://wikipedia.org/wiki/Network_Time_Protocol) -server. Om tiden inte stämmer misslyckas anslutningen.

Efter anslutningen krypteras alla data som skickas från enheten till IoT Hub eller från IoT Hub till enheten med den delade åtkomstnyckeln.

✅ Vad tror du händer om flera enheter delar samma anslutningssträng?

> 💁 Det är dålig säkerhetspraxis att lagra den här nyckeln i kod. Om en hackare får tag på din källkod kan hen få tag på din nyckel. Det blir också svårare när du släpper kod, eftersom du måste kompilera om med en uppdaterad nyckel för varje enhet. Det är bättre att läsa in nyckeln från en hårdvarusäkerhetsmodul – ett chip i IoT-enheten som lagrar krypterade värden som kan läsas av din kod.
>
> När du lär dig om IoT är det ofta enklare att lägga in nyckeln i koden, som du gjorde i en tidigare lektion, men du måste se till att nyckeln inte checkas in i ett offentligt källkodsarkiv.

Enheter har två nycklar och två motsvarande anslutningssträngar. Det gör att du kan rotera nycklarna – det vill säga växla från den ena nyckeln till den andra om den första komprometteras och återskapa den första nyckeln.

### X.509-certifikat

När du använder asymmetrisk kryptering med ett par offentliga/och privata nycklar måste du ge din offentliga nyckel till alla som vill skicka data till dig. Problemet är: hur kan mottagaren av din nyckel vara säker på att det verkligen är din offentliga nyckel och inte någon annans som utger sig för att vara du? I stället för att ge ut en nyckel kan du ge ut din offentliga nyckel i ett certifikat som har verifierats av en betrodd tredje part, ett så kallat X.509-certifikat.

X.509-certifikat är digitala dokument som innehåller den offentliga delen av ett par offentliga/och privata nycklar. De utfärdas vanligtvis av en av flera betrodda organisationer som kallas [certifikatutfärdare](https://wikipedia.org/wiki/Certificate_authority) (CA:er), och signeras digitalt av certifikatutfärdaren för att visa att nyckeln är giltig och kommer från dig. Du litar på certifikatet och på att den offentliga nyckeln tillhör den som certifikatet anger, eftersom du litar på certifikatutfärdaren, ungefär som du litar på ett pass eller körkort eftersom du litar på landet som utfärdat det. Certifikat kostar pengar, så du kan också självsignera, det vill säga skapa ett certifikat själv som signeras av dig, i testsyfte.

> 💁 Du bör aldrig använda ett självsignerat certifikat i en produktionsversion.

Certifikaten innehåller ett antal fält, bland annat vem den offentliga nyckeln tillhör, uppgifter om certifikatutfärdaren som utfärdade den, hur länge den är giltig och själva den offentliga nyckeln. Innan du använder ett certifikat är det god praxis att verifiera det genom att kontrollera att det signerades av den ursprungliga certifikatutfärdaren.

✅ Du kan läsa en fullständig lista över fälten i certifikatet i handledningen [Microsofts handledning om X.509-certifikat för offentliga nycklar](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-certificates?WT.mc_id=academic-17441-jabenn#certificate-fields)

När X.509-certifikat används har både avsändaren och mottagaren egna offentliga och privata nycklar, och båda har dessutom X.509-certifikat som innehåller den offentliga nyckeln. De utbyter sedan X.509-certifikat på något sätt och använder varandras offentliga nycklar för att kryptera data som de skickar, och sina egna privata nycklar för att dekryptera data som de tar emot.

![I stället för att dela en offentlig nyckel kan du dela ett certifikat. Den som använder certifikatet kan kontrollera att det kommer från dig genom att kontakta certifikatutfärdaren som signerade det.](../../../../../translated_images/sv/send-message-certificate.9cc576ac1e46b76e.webp)

En stor fördel med X.509-certifikat är att de kan delas mellan enheter. Du kan skapa ett certifikat, ladda upp det till IoT Hub och använda det för alla dina enheter. Varje enhet behöver då bara känna till den privata nyckeln för att dekryptera meddelandena den tar emot från IoT Hub.

Certifikatet som enheten använder för att kryptera meddelanden den skickar till IoT Hub publiceras av Microsoft. Det är samma certifikat som många Azure-tjänster använder och det är ibland inbyggt i SDK:erna

> 💁 Kom ihåg att en offentlig nyckel är just det – offentlig. Den offentliga Azure-nyckeln kan bara användas för att kryptera data som skickas till Azure, inte för att dekryptera den, så den kan delas överallt, även i källkod. Du kan till exempel se den i [källkoden för Azure IoT C SDK](https://github.com/Azure/azure-iot-sdk-c/blob/master/certs/certs.c).

✅ Det finns mycket fackspråk kring X.509-certifikat. Du kan läsa definitioner av några termer som du kan stöta på i [En lekguide till X.509-certifikatjargong](https://techcommunity.microsoft.com/t5/internet-of-things/the-layman-s-guide-to-x-509-certificate-jargon/ba-p/2203540?WT.mc_id=academic-17441-jabenn)

## Generera och använda ett X.509-certifikat

Stegen för att generera ett X.509-certifikat är:

1. Skapa ett par offentliga/och privata nycklar. En av de mest använda algoritmerna för att generera ett par offentliga/och privata nycklar kallas [Rivest–Shamir–Adleman](https://wikipedia.org/wiki/RSA_(cryptosystem))(RSA).

1. Skicka in den offentliga nyckeln tillsammans med tillhörande data för signering, antingen av en certifikatutfärdare eller genom självsignering

Azure CLI har kommandon för att skapa en ny enhetsidentitet i IoT Hub och automatiskt generera paret offentliga/och privata nycklar samt skapa ett självsignerat certifikat.

> 💁 Om du vill se stegen i detalj i stället för att använda Azure CLI hittar du dem i handledningen [Använda OpenSSL för att skapa självsignerade certifikat i Microsofts IoT Hub-dokumentation](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-self-sign?WT.mc_id=academic-17441-jabenn)

### Uppgift – skapa en enhetsidentitet med ett X.509-certifikat

1. Kör följande kommando för att registrera den nya enhetsidentiteten och automatiskt generera nycklarna och certifikaten:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor-x509 \
                                      --am x509_thumbprint \
                                      --output-dir . \
                                      --hub-name <hub_name>
    ```

    Ersätt `<hub_name>` med namnet du använde för din IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor-x509` to distinguish from the device identity you created in the last lesson. This command will also create 2 files in the current directory:

    * `soil-moisture-sensor-x509-key.pem` - this file contains the private key for the device.
    * `soil-moisture-sensor-x509-cert.pem` - this is the X.509 certificate file for the device.

    Keep these files safe! The private key file should not be checked into public source code control.

### Uppgift – använd X.509-certifikatet i enhetskoden

Följ den relevanta guiden för att ansluta din IoT-enhet till molnet med X.509-certifikatet:

* [Arduino – Wio Terminal](wio-terminal-x509.md)
* [Enkortsdator – Raspberry Pi/Virtuell IoT-enhet](single-board-computer-x509.md)

---

## 🚀 Utmaning

Det finns flera sätt att skapa, hantera och ta bort Azure-tjänster, till exempel resursgrupper och IoT Hub. Ett sätt är att använda [Azure Portal](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) – ett webbaserat gränssnitt med ett grafiskt användargränssnitt för att hantera dina Azure-tjänster.

Gå till [portal.azure.com](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) och utforska portalen. Se om du kan skapa en IoT Hub med portalen och sedan ta bort den.

**Tips** – när du skapar tjänster via portalen behöver du inte skapa en resursgrupp i förväg; en kan skapas när du skapar tjänsten. Se till att ta bort den när du är klar!

Du hittar gott om dokumentation, handledningar och guider om Azure Portal i [dokumentationen för Azure Portal](https://docs.microsoft.com/azure/azure-portal/?WT.mc_id=academic-17441-jabenn).

## Quiz efter lektionen

[Quiz efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/20)

## Repetition och självstudier

* Läs om kryptografins historia på [Wikipedia-sidan om kryptografins historia](https://wikipedia.org/wiki/History_of_cryptography).
* Läs om X.509-certifikat på [Wikipedia-sidan om X.509](https://wikipedia.org/wiki/X.509).

## Uppgift

[Bygg en ny IoT-enhet](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->