# Zavarujte svojo rastlino

![Pregled lekcije v obliki sketchnota](../../../../../translated_images/sl/lesson-10.829c86b80b9403bb.webp)

> Sketchnote je ustvarila [Nitya Narasimhan](https://github.com/nitya). Kliknite sliko za večjo različico.

## Kviz pred lekcijo

[Kviz pred lekcijo](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/19)

## Uvod

V zadnjih nekaj lekcijah ste ustvarili napravo IoT za spremljanje tal in jo povezali z oblakom. Toda kaj, če bi hekerji, ki delajo za konkurenčnega kmeta, prevzeli nadzor nad vašimi napravami IoT? Kaj, če bi pošiljali visoke odčitke vlažnosti tal, zaradi česar vaše rastline ne bi bile nikoli zalite, ali pa bi vklopili namakalni sistem, da bi deloval ves čas, ubil vaše rastline zaradi prekomernega zalivanja in vas stal celo premoženje za vodo?

V tej lekciji boste izvedeli, kako zavarovati naprave IoT. Ker je to zadnja lekcija v tem projektu, boste izvedeli tudi, kako počistiti vire v oblaku in tako zmanjšati morebitne stroške.

V tej lekciji bomo obravnavali:

* [Zakaj morate zavarovati naprave IoT?](#why-do-you-need-to-secure-iot-devices)
* [Kriptografija](#cryptography)
* [Zavarujte svoje naprave IoT](#secure-your-iot-devices)
* [Ustvarite in uporabite potrdilo X.509](#generate-and-use-an-x.509-certificates)

> 🗑 To je zadnja lekcija v tem projektu, zato po končani lekciji in nalogi ne pozabite počistiti svojih storitev v oblaku. Storitve boste potrebovali za dokončanje naloge, zato jo najprej dokončajte.
>
> Po potrebi si oglejte [navodila za čiščenje projekta](../../../clean-up.md) z navodili, kako to storiti.

## Zakaj morate zavarovati naprave IoT?

Varnost IoT zagotavlja, da se lahko z vašo storitvijo IoT v oblaku povežejo in ji pošiljajo telemetrijo samo pričakovane naprave, ukaze vašim napravam pa lahko pošilja samo vaša storitev v oblaku. Podatki IoT so lahko tudi osebni, vključno z zdravstvenimi ali intimnimi podatki, zato je treba v celotni aplikaciji poskrbeti za varnost, da preprečite uhajanje teh podatkov.

Če vaša aplikacija IoT ni varna, obstaja več tveganj:

* Lažna naprava bi lahko pošiljala napačne podatke, zaradi česar bi se vaša aplikacija odzvala nepravilno. Lahko bi na primer pošiljala stalne visoke odčitke vlažnosti tal, zato se namakalni sistem ne bi nikoli vklopil in bi vaše rastline odmrle zaradi pomanjkanja vode
* Nepooblaščeni uporabniki bi lahko brali podatke iz naprav IoT, vključno z osebnimi ali poslovno kritičnimi podatki
* Hekerji bi lahko pošiljali ukaze za upravljanje naprave na način, ki bi lahko poškodoval napravo ali povezano strojno opremo
* Hekerji lahko povezavo z napravo IoT izkoristijo za dostop do dodatnih omrežij in zasebnih sistemov
* Zlonamerni uporabniki bi lahko dostopali do osebnih podatkov in jih uporabili za izsiljevanje

To so resnični primeri, ki se dogajajo ves čas. Nekaj primerov smo navedli v prejšnjih lekcijah, tukaj pa je še nekaj drugih:

* Leta 2018 so hekerji prek odprte dostopne točke WiFi na termostatu akvarija pridobili dostop do omrežja igralnice in ukradli podatke. [The Hacker News – Igralnico vdreli prek termometra za akvarij, povezanega z internetom](https://thehackernews.com/2018/04/iot-hacking-thermometer.html)
* Leta 2016 je botnet Mirai izvedel napad z onemogočanjem storitve na ponudnika internetnih storitev Dyn in tako izklopil velik del interneta. Ta botnet je z zlonamerno programsko opremo vzpostavljal povezave z napravami IoT, kot so DVR-ji in kamere, ki so uporabljale privzeta uporabniška imena in gesla, nato pa prek njih izvedel napad. [The Guardian – Strokovnjaki pravijo, da je bil napad DDoS, ki je motil internet, največji tovrstni napad v zgodovini](https://www.theguardian.com/technology/2016/oct/26/ddos-attack-dyn-mirai-botnet)
* Podjetje Spiral Toys je imelo bazo podatkov o uporabnikih svojih povezanih igrač CloudPets, ki je bila javno dostopna prek interneta. [Troy Hunt – Podatki iz povezanih plišastih medvedkov CloudPets so ušli v javnost in bili predmet izsiljevanja, razkrita pa so bila tudi glasovna sporočila otrok](https://www.troyhunt.com/data-from-connected-cloudpets-teddy-bears-leaked-and-ransomed-exposing-kids-voice-messages/).
* Strava je označila tekače, mimo katerih ste tekli, in prikazala njihove poti, tako da so neznanci lahko učinkovito ugotovili, kje živite. [Kim Komndo – Aplikacija za fitnes lahko neznanca pripelje naravnost do vašega doma — spremenite to nastavitev](https://www.komando.com/security-privacy/strava-fitness-app-privacy/755349/).

✅ Malo raziščite: poiščite več primerov vdorov v naprave IoT in kršitev varnosti podatkov IoT, zlasti pri osebnih predmetih, kot so internetno povezane zobne ščetke ali tehtnice. Razmislite, kako bi ti vdori lahko vplivali na žrtve oziroma stranke.

> 💁 Varnost je obsežna tema, zato se bo ta lekcija dotaknila le nekaterih osnov povezovanja naprave z oblakom. Druge teme, ki jih ne bomo obravnavali, so spremljanje sprememb podatkov med prenosom, neposredno vdiranje v naprave in spreminjanje konfiguracij naprav. Vdiranje v naprave IoT je tako velika grožnja, da so bila razvita orodja, kot je [Azure Defender for IoT](https://azure.microsoft.com/services/azure-defender-for-iot/?WT.mc_id=academic-17441-jabenn) . Ta orodja so podobna protivirusnim in varnostnim orodjem, ki jih morda imate v računalniku, le da so zasnovana za majhne naprave IoT z nizko porabo energije.

## Kriptografija

Ko se naprava poveže s storitvijo IoT, se za identifikacijo uporabi ID. Težava je v tem, da je ta ID mogoče klonirati – heker lahko nastavi zlonamerno napravo, ki uporablja isti ID kot prava naprava, vendar pošilja lažne podatke.

![Tako veljavne kot zlonamerne naprave bi lahko za pošiljanje telemetrije uporabljale isti ID](../../../../../translated_images/sl/iot-device-and-hacked-device-connecting.e0671675df74d6d9.webp)

Rešitev je, da se poslani podatki pretvorijo v šifrirano obliko, pri čemer se za šifriranje uporabi neka vrednost, ki jo poznata samo naprava in oblak. Ta postopek se imenuje *šifriranje*, vrednost, uporabljena za šifriranje podatkov, pa se imenuje *šifrirni ključ*.

![Če se uporablja šifriranje, bodo sprejeta samo šifrirana sporočila, druga pa bodo zavrnjena](../../../../../translated_images/sl/iot-device-and-hacked-device-connecting-encryption.5941aff601fc978f.webp)

Storitev v oblaku lahko nato podatke pretvori nazaj v berljivo obliko s postopkom, imenovanim *dešifriranje*, pri katerem se uporabi isti šifrirni ključ ali *ključ za dešifriranje*. Če sporočila s ključem ni mogoče dešifrirati, je bila naprava vdrta in sporočilo je zavrnjeno.

Tehnika šifriranja in dešifriranja se imenuje *kriptografija*.

### Zgodnja kriptografija

Najzgodnejše vrste kriptografije so bile nadomestne šifre, ki segajo 3.500 let v preteklost. Pri nadomestnih šifrah se ena črka zamenja z drugo. Na primer, pri [Cezarjevi šifri](https://wikipedia.org/wiki/Caesar_cipher) se abeceda premakne za določeno število mest, pri čemer samo pošiljatelj šifriranega sporočila in predvideni prejemnik vesta, za koliko črk jo je treba premakniti.

Šifra [Vigenèrejeva šifra](https://wikipedia.org/wiki/Vigenère_cipher) je to nadgradila z uporabo besed za šifriranje besedila, tako da je bila vsaka črka izvirnega besedila premaknjena za različno število mest, namesto da bi se vedno premaknila za enako število črk.

Kriptografija se je uporabljala za različne namene, na primer za zaščito recepta za lončarsko glazuro v starodavni Mezopotamiji, pisanje skrivnih ljubezenskih sporočil v Indiji ali ohranjanje skrivnosti staroegipčanskih čarobnih urokov.

### Sodobna kriptografija

Sodobna kriptografija je veliko naprednejša, zato jo je težje razbiti kot zgodnje metode. Za šifriranje podatkov uporablja zapleteno matematiko in toliko možnih ključev, da napadi z grobo silo niso izvedljivi.

Kriptografija se uporablja na veliko različnih načinov za varno komunikacijo. Če to stran berete na GitHubu, ste morda opazili, da se naslov spletnega mesta začne z *HTTPS*, kar pomeni, da je komunikacija med vašim brskalnikom in spletnimi strežniki GitHuba šifrirana. Če bi nekdo lahko prebral internetni promet med vašim brskalnikom in GitHubom, podatkov ne bi mogel prebrati, ker so šifrirani. Računalnik lahko celo šifrira vse podatke na trdem disku, tako da jih nekdo, ki vam ga ukrade, ne more prebrati brez vašega gesla.

> 🎓 HTTPS je kratica za HyperText Transfer Protocol **Secure**

Žal ni vse varno. Nekatere naprave nimajo nobene zaščite, druge so zaščitene s ključi, ki jih je lahko razbiti, včasih pa vse naprave iste vrste uporabljajo isti ključ. Obstajajo poročila o zelo osebnih napravah IoT, ki imajo vse isto geslo za povezavo prek omrežja WiFi ali Bluetooth. Če se lahko povežete s svojo napravo, se lahko povežete tudi z napravo nekoga drugega. Ko se povežete, lahko dostopate do zelo zasebnih podatkov ali prevzamete nadzor nad njegovo napravo.

> 💁 Kljub zapletenosti sodobne kriptografije in trditvam, da lahko razbijanje šifriranja traja milijarde let, je razvoj kvantnega računalništva prinesel možnost, da se vse znane šifre razbijejo v zelo kratkem času!

### Simetrični in asimetrični ključi

Poznamo dve vrsti šifriranja – simetrično in asimetrično.

**Simetrično** šifriranje za šifriranje in dešifriranje podatkov uporablja isti ključ. Tako pošiljatelj kot prejemnik morata poznati isti ključ. To je najmanj varna vrsta šifriranja, saj je treba ključ nekako deliti. Da bi pošiljatelj prejemniku poslal šifrirano sporočilo, mu bo morda moral najprej poslati ključ.

![Pri simetričnem šifriranju se za šifriranje in dešifriranje sporočila uporablja isti ključ](../../../../../translated_images/sl/send-message-symmetric-key.a2e8ad0d495896ff.webp)

Če je ključ ukraden med prenosom ali če vdrejo v pošiljatelja oziroma prejemnika in najdejo ključ, je šifriranje mogoče razbiti.

![Simetrično šifriranje je varno le, če heker ne pridobi ključa – sicer lahko prestreže in dešifrira sporočilo](../../../../../translated_images/sl/send-message-symmetric-key-hacker.e7cb53db1707adfb.webp)

**Asimetrično** šifriranje uporablja 2 ključa – šifrirni in dešifrirni ključ, ki ju imenujemo javni/in zasebni par ključev. Javni ključ se uporablja za šifriranje sporočila, vendar ga ni mogoče uporabiti za dešifriranje; zasebni ključ se uporablja za dešifriranje sporočila, vendar ga ni mogoče uporabiti za šifriranje.

![Pri asimetričnem šifriranju se za šifriranje in dešifriranje uporabljata različna ključa. Šifrirni ključ se pošlje vsem pošiljateljem sporočil, da lahko sporočilo šifrirajo, preden ga pošljejo prejemniku, ki ima ključa](../../../../../translated_images/sl/send-message-asymmetric.7abe327c62615b8c.webp)

Prejemnik deli svoj javni ključ, pošiljatelj pa z njim šifrira sporočilo. Ko je sporočilo poslano, ga prejemnik dešifrira s svojim zasebnim ključem. Asimetrično šifriranje je varnejše, saj prejemnik zasebni ključ obdrži zase in ga nikoli ne deli. Javni ključ lahko ima kdor koli, saj ga je mogoče uporabiti samo za šifriranje sporočil.

Simetrično šifriranje je hitrejše od asimetričnega, asimetrično pa je varnejše. Nekateri sistemi uporabljajo oboje – z asimetričnim šifriranjem šifrirajo in delijo simetrični ključ, nato pa z njim šifrirajo vse podatke. Tako je deljenje simetričnega ključa med pošiljateljem in prejemnikom varnejše, šifriranje in dešifriranje podatkov pa hitrejše.

## Zavarujte svoje naprave IoT

Naprave IoT je mogoče zavarovati s simetričnim ali asimetričnim šifriranjem. Simetrično šifriranje je preprostejše, vendar manj varno.

### Simetrični ključi

Ko ste nastavili napravo IoT za interakcijo s storitvijo IoT Hub, ste uporabili povezovalni niz. Primer povezovalnega niza:

```output
HostName=soil-moisture-sensor.azure-devices.net;DeviceId=soil-moisture-sensor;SharedAccessKey=Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=
```

Ta povezovalni niz je sestavljen iz treh delov, ločenih s podpičji; vsak del vsebuje ključ in vrednost:

| Ključ | Vrednost | Opis |
| --- | ----- | ----------- |
| HostName | `soil-moisture-sensor.azure-devices.net` | URL storitve IoT Hub |
| DeviceId | `soil-moisture-sensor` | Enolični ID naprave |
| SharedAccessKey | `Bhry+ind7kKEIDxubK61RiEHHRTrPl7HUow8cEm/mU0=` | Simetrični ključ, ki ga poznata naprava in IoT Hub |

Zadnji del tega povezovalnega niza, `SharedAccessKey`, je simetrični ključ, ki ga poznata tako naprava kot IoT Hub. Ta ključ se nikoli ne pošlje iz naprave v oblak ali iz oblaka v napravo. Namesto tega se uporablja za šifriranje poslanih ali prejetih podatkov.

✅ Izvedite poskus. Kaj mislite, da se bo zgodilo, če spremenite del `SharedAccessKey` povezovalnega niza, ko povežete napravo IoT? Preizkusite.

Ko se naprava prvič poskuša povezati, pošlje podpis za skupni dostop (SAS) žeton, ki je sestavljen iz URL-ja storitve IoT Hub, časovnega žiga, ki označuje, kdaj podpis za dostop poteče (običajno 1 dan po trenutnem času), in podpisa. Ta podpis sestavljata URL in čas poteka, šifrirana s ključem za skupni dostop iz povezovalnega niza.

IoT Hub ta podpis dešifrira s ključem za skupni dostop. Če se dešifrirana vrednost ujema z URL-jem in časom poteka, se naprava lahko poveže. Preveri tudi, ali je trenutni čas pred časom poteka, da zlonamerna naprava ne bi mogla zajeti žetona SAS prave naprave in ga uporabiti.

To je eleganten način za preverjanje, ali je pošiljatelj prava naprava. Če pošljemo znane podatke v dešifrirani in šifrirani obliki, lahko strežnik preveri napravo tako, da dešifrira šifrirane podatke in preveri, ali se rezultat ujema s poslano dešifrirano različico. Če se ujemata, imata tako pošiljatelj kot prejemnik isti simetrični šifrirni ključ.

> 💁 Zaradi časa poteka mora vaša naprava IoT poznati točen čas, ki ga običajno pridobi od [strežnika NTP](https://wikipedia.org/wiki/Network_Time_Protocol) . Če čas ni točen, povezava ne bo uspela.

Po vzpostavitvi povezave bodo vsi podatki, poslani iz naprave v IoT Hub ali iz IoT Huba v napravo, šifrirani s ključem za skupni dostop.

✅ Kaj mislite, da se bo zgodilo, če več naprav uporablja isti povezovalni niz?

> 💁 Shranjevanje tega ključa v kodi je slaba varnostna praksa. Če heker pridobi vašo izvorno kodo, lahko pridobi tudi vaš ključ. Težave povzroča tudi ob izdaji kode, saj bi jo morali za vsako napravo znova prevesti z aktualnim ključem. Bolje je, da ključ naložite iz strojnega varnostnega modula – čipa v napravi IoT, ki shranjuje šifrirane vrednosti, do katerih lahko dostopa vaša koda.
>
> Pri učenju o IoT je pogosto lažje ključ zapisati v kodo, kot ste to storili v prejšnji lekciji, vendar morate poskrbeti, da ta ključ ne bo dodan v javni sistem za upravljanje izvorne kode.

Naprave imajo 2 ključa in 2 ustrezna povezovalna niza. Tako lahko ključe zamenjujete – to pomeni, da preklopite z enega ključa na drugega, če je prvi ogrožen, in znova ustvarite prvi ključ.

### Certifikati X.509

Pri uporabi asimetričnega šifriranja s parom javnih/in zasebnih ključev morate svoj javni ključ posredovati vsem, ki vam želijo poslati podatke. Težava je v tem, kako lahko prejemnik vašega ključa ve, da je to res vaš javni ključ in ne ključ nekoga drugega, ki se izdaja za vas? Namesto da posredujete ključ, lahko svoj javni ključ posredujete v certifikatu, ki ga je preverila zaupanja vredna tretja oseba. Tak certifikat se imenuje certifikat X.509.

Certifikati X.509 so digitalni dokumenti, ki vsebujejo javni ključ iz para javnih/in zasebnih ključev. Običajno jih izda ena od številnih zaupanja vrednih organizacij, imenovanih [overiteljev potrdil](https://wikipedia.org/wiki/Certificate_authority) ((CA)), ki certifikat digitalno podpišejo in s tem potrdijo, da je ključ veljaven in pripada vam. Certifikatu zaupate in verjamete, da javni ključ pripada osebi, navedeni v certifikatu, ker zaupate overitelju potrdil; podobno zaupate potnemu listu ali vozniškemu dovoljenju, ker zaupate državi, ki ju je izdala. Certifikati so plačljivi, zato lahko za namene preizkušanja ustvarite tudi »samopodpisani« certifikat, ki ga podpišete sami.

> 💁 Za izdajo v produkcijsko okolje nikoli ne uporabite samopodpisanega certifikata.

Ti certifikati vsebujejo več polj, med drugim podatek o tem, komu pripada javni ključ, podatke o overitelju potrdil, ki ga je izdal, obdobje njegove veljavnosti in sam javni ključ. Pred uporabo certifikata je dobro preveriti, ali ga je podpisal izvirni overitelj potrdil.

✅ Celoten seznam polj v certifikatu si lahko ogledate v vadnici [Microsoft Understanding X.509 Public Key Certificates](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-certificates?WT.mc_id=academic-17441-jabenn#certificate-fields)

Pri uporabi certifikatov X.509 imata pošiljatelj in prejemnik vsak svoj javni in zasebni ključ, oba pa imata tudi certifikat X.509, ki vsebuje javni ključ. Nato si na nek način izmenjata certifikata X.509 ter uporabita javna ključa drug drugega za šifriranje poslanih podatkov, za dešifriranje prejetih podatkov pa vsak uporabi svoj zasebni ključ.

![Namesto da delite javni ključ, lahko delite certifikat. Uporabnik certifikata lahko pri overitelju potrdil, ki ga je podpisal, preveri, ali izvira od vas.](../../../../../translated_images/sl/send-message-certificate.9cc576ac1e46b76e.webp)

Velika prednost uporabe certifikatov X.509 je, da jih je mogoče deliti med napravami. Ustvarite lahko en certifikat, ga naložite v IoT Hub in ga uporabite za vse svoje naprave. Vsaka naprava mora poznati le zasebni ključ za dešifriranje sporočil, ki jih prejme iz storitve IoT Hub.

Certifikat, ki ga vaša naprava uporablja za šifriranje sporočil, poslanih v IoT Hub, objavlja Microsoft. Gre za isti certifikat, ki ga uporabljajo številne storitve Azure in je včasih vgrajen v SDK-je

> 💁 Ne pozabite, da je javni ključ javno dostopen. Javni ključ Azure je mogoče uporabiti samo za šifriranje podatkov, poslanih v Azure, ne pa tudi za njihovo dešifriranje, zato ga lahko delite kjer koli, tudi v izvorni kodi. Ogledate si ga lahko na primer v [izvorni kodi Azure IoT C SDK](https://github.com/Azure/azure-iot-sdk-c/blob/master/certs/certs.c).

✅ V povezavi s certifikati X.509 se uporablja veliko strokovnih izrazov. Definicije nekaterih izrazov, na katere lahko naletite, najdete v [poljudnem vodniku po izrazih, povezanih s certifikati X.509](https://techcommunity.microsoft.com/t5/internet-of-things/the-layman-s-guide-to-x-509-certificate-jargon/ba-p/2203540?WT.mc_id=academic-17441-jabenn)

## Ustvarjanje in uporaba certifikata X.509

Koraki za ustvarjanje certifikata X.509:

1. Ustvarite par javnih/in zasebnih ključev. Eden najpogosteje uporabljenih algoritmov za ustvarjanje para javnih/in zasebnih ključev se imenuje [Rivest–Shamir–Adleman](https://wikipedia.org/wiki/RSA_(cryptosystem))(RSA).

1. Pošljite javni ključ s povezanimi podatki v podpis, ki ga opravi overitelj potrdil ali pa ga podpišete sami

Azure CLI vključuje ukaze za ustvarjanje nove identitete naprave v storitvi IoT Hub ter samodejno ustvarjanje para javnih/in zasebnih ključev in samopodpisanega certifikata.

> 💁 Če si želite podrobno ogledati posamezne korake, namesto da uporabite Azure CLI, jih najdete v [vadnici Using OpenSSL to create self-signed certificates v dokumentaciji Microsoft IoT Hub](https://docs.microsoft.com/azure/iot-hub/tutorial-x509-self-sign?WT.mc_id=academic-17441-jabenn)

### Naloga – ustvarite identiteto naprave s certifikatom X.509

1. Za registracijo nove identitete naprave in samodejno ustvarjanje ključev ter certifikatov zaženite naslednji ukaz:

    ```sh
    az iot hub device-identity create --device-id soil-moisture-sensor-x509 \
                                      --am x509_thumbprint \
                                      --output-dir . \
                                      --hub-name <hub_name>
    ```

    Zamenjajte `<hub_name>` z imenom, ki ste ga uporabili za svoj IoT Hub.

    This will create a device with an ID of `soil-moisture-sensor-x509` to distinguish from the device identity you created in the last lesson. This command will also create 2 files in the current directory:

    * `soil-moisture-sensor-x509-key.pem` - this file contains the private key for the device.
    * `soil-moisture-sensor-x509-cert.pem` - this is the X.509 certificate file for the device.

    Keep these files safe! The private key file should not be checked into public source code control.

### Naloga – uporabite certifikat X.509 v kodi naprave

Upoštevajte ustrezna navodila za povezavo naprave IoT z oblakom s certifikatom X.509:

* [Arduino – Wio Terminal](wio-terminal-x509.md)
* [Enoploščni računalnik – Raspberry Pi/Navidezna naprava IoT](single-board-computer-x509.md)

---

## 🚀 Izziv

Storitve Azure, kot so skupine virov in IoT Hub, lahko ustvarjate, upravljate in brišete na več načinov. Eden od njih je [portal Azure](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) – spletni vmesnik z grafičnim uporabniškim vmesnikom za upravljanje storitev Azure.

Obiščite [portal.azure.com](https://portal.azure.com?WT.mc_id=academic-17441-jabenn) in raziščite portal. Poskusite z njim ustvariti IoT Hub in ga nato izbrisati.

**Namig** – pri ustvarjanju storitev prek portala vam skupine virov ni treba ustvariti vnaprej; ustvarite jo lahko med ustvarjanjem storitve. Ko končate, jo ne pozabite izbrisati.!

Veliko dokumentacije, vadnic in vodnikov za portal Azure najdete v [dokumentaciji za portal Azure](https://docs.microsoft.com/azure/azure-portal/?WT.mc_id=academic-17441-jabenn).

## Preverjanje znanja po predavanju

[Preverjanje znanja po predavanju](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/20)

## Ponovitev in samostojno učenje

* Preberite več o zgodovini kriptografije na strani [Zgodovina kriptografije na Wikipediji](https://wikipedia.org/wiki/History_of_cryptography).
* Preberite več o certifikatih X.509 na strani [X.509 na Wikipediji](https://wikipedia.org/wiki/X.509).

## Naloga

[Izdelajte novo napravo IoT](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Omejitev odgovornosti**:
Ta dokument je bil preveden z uporabo AI prevajalske storitve [Co-op Translator](https://github.com/Azure/co-op-translator). Čeprav si prizadevamo za natančnost, vas prosimo, da upoštevate, da avtomatizirani prevodi lahko vsebujejo napake ali netočnosti. Izvirni dokument v njegovem izvirnem jeziku je treba obravnavati kot avtoritativni vir. Za kritične informacije je priporočljiv strokovni človeški prevod. Ne odgovarjamo za morebitna nesporazume ali napačne interpretacije, ki izhajajo iz uporabe tega prevoda.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->