# Vizualizácia údajov o polohe

![Prehľad tejto lekcie vo forme sketchnote](../../../../../translated_images/sk/lesson-13.a259db1485021be7.webp)

> Sketchnote vytvorila [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázok zobrazíte jeho väčšiu verziu.

Toto video poskytuje prehľad služby Azure Maps s IoT, ktorej sa budeme venovať v tejto lekcii.

[![Azure Maps – podniková platforma Microsoft Azure na určovanie polohy](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 Kliknutím na obrázok vyššie si pozriete video

## Kvíz pred lekciou

[Kvíz pred lekciou](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## Úvod

V predchádzajúcej lekcii ste sa naučili získavať údaje GPS zo senzorov a ukladať ich do cloudu v kontajneri úložiska pomocou bezserverového kódu. Teraz zistíte, ako tieto body zobraziť na mape Azure. Naučíte sa vytvoriť mapu na webovej stránke, oboznámite sa s formátom údajov GeoJSON a zistíte, ako ho použiť na vykreslenie všetkých zaznamenaných bodov GPS na mape.

V tejto lekcii sa budeme venovať týmto témam:

* [Čo je vizualizácia údajov](#what-is-data-visualization)
* [Mapové služby](#map-services)
* [Vytvorenie prostriedku Azure Maps](#create-an-azure-maps-resource)
* [Zobrazenie mapy na webovej stránke](#show-a-map-on-a-web-page)
* [Formát GeoJSON](#the-geojson-format)
* [Vykreslenie údajov GPS na mape pomocou GeoJSON](#plot-gps-data-on-a-map-using-geojson)

> 💁 V tejto lekcii použijeme malé množstvo HTML a JavaScriptu. Ak sa chcete dozvedieť viac o vývoji webových aplikácií pomocou HTML a JavaScriptu, pozrite si kurz [Vývoj webových aplikácií pre začiatočníkov](https://github.com/microsoft/Web-Dev-For-Beginners).

## Čo je vizualizácia údajov

Ako už názov napovedá, vizualizácia údajov znamená znázorňovanie údajov tak, aby im ľudia ľahšie porozumeli. Zvyčajne sa spája s diagramami a grafmi, no zahŕňa akýkoľvek spôsob obrazového znázornenia údajov, ktorý ľuďom pomáha nielen lepšie im porozumieť, ale aj rozhodovať sa.

Jednoduchý príklad: v projekte o farme ste zaznamenávali údaje o vlhkosti pôdy. Tabuľka údajov o vlhkosti pôdy zaznamenávaných každú hodinu 1. júna 2021 by mohla vyzerať takto:

| Dátum             | Nameraná hodnota |
| ---------------- | ------: |
| 01/06/2021 00:00 |     257 |
| 01/06/2021 01:00 |     268 |
| 01/06/2021 02:00 |     295 |
| 01/06/2021 03:00 |     305 |
| 01/06/2021 04:00 |     325 |
| 01/06/2021 05:00 |     359 |
| 01/06/2021 06:00 |     398 |
| 01/06/2021 07:00 |     410 |
| 01/06/2021 08:00 |     429 |
| 01/06/2021 09:00 |     451 |
| 01/06/2021 10:00 |     460 |
| 01/06/2021 11:00 |     452 |
| 01/06/2021 12:00 |     420 |
| 01/06/2021 13:00 |     408 |
| 01/06/2021 14:00 |     431 |
| 01/06/2021 15:00 |     462 |
| 01/06/2021 16:00 |     432 |
| 01/06/2021 17:00 |     402 |
| 01/06/2021 18:00 |     387 |
| 01/06/2021 19:00 |     360 |
| 01/06/2021 20:00 |     358 |
| 01/06/2021 21:00 |     354 |
| 01/06/2021 22:00 |     356 |
| 01/06/2021 23:00 |     362 |

Pre človeka môže byť ťažké porozumieť týmto údajom. Je to množstvo čísel bez zjavného významu. Prvým krokom k ich vizualizácii môže byť zobrazenie v čiarovom grafe:

![Čiarový graf s vyššie uvedenými údajmi](../../../../../translated_images/sk/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

Graf možno ešte vylepšiť pridaním čiary, ktorá označuje, kedy sa zapol automatický zavlažovací systém pri nameranej vlhkosti pôdy 450:

![Čiarový graf vlhkosti pôdy s čiarou pri hodnote 450](../../../../../translated_images/sk/chart-soil-moisture-relay.fbb391236d34a64d.webp)

Tento graf rýchlo ukazuje nielen úroveň vlhkosti pôdy, ale aj body, v ktorých sa zapol zavlažovací systém.

Grafy nie sú jediným nástrojom na vizualizáciu údajov. Zariadenia IoT, ktoré sledujú počasie, môžu mať webové alebo mobilné aplikácie znázorňujúce poveternostné podmienky pomocou symbolov, napríklad obláčika pre zamračené dni či dažďového oblaku pre daždivé dni. Existuje nespočetné množstvo spôsobov vizualizácie údajov – niektoré sú vážne, iné zábavné.

✅ Zamyslite sa nad tým, akými spôsobmi ste už videli vizualizované údaje. Ktoré metódy boli najzrozumiteľnejšie a umožnili vám najrýchlejšie sa rozhodnúť?

Najlepšie vizualizácie umožňujú ľuďom rýchlo sa rozhodovať. Napríklad rad ukazovateľov zobrazujúcich najrôznejšie údaje z priemyselných strojov sa ťažko vyhodnocuje, zatiaľ čo blikajúce červené svetlo pri poruche umožní človeku rozhodnúť sa. Niekedy je najlepšou vizualizáciou blikajúce svetlo!

Pri práci s údajmi GPS môže byť najzrozumiteľnejším spôsobom vizualizácie ich vykreslenie na mape. Mapa zobrazujúca napríklad dodávkové vozidlá môže pracovníkom v spracovateľskom závode pomôcť zistiť, kedy vozidlá dorazia. Ak mapa zobrazuje viac než len obrázky vozidiel na ich aktuálnych miestach a poskytuje aj informácie o ich náklade, pracovníci v závode sa môžu podľa toho pripraviť. Ak vidia, že sa blíži chladiarenské vozidlo, vedia pripraviť miesto v chladničke.

## Mapové služby

Práca s mapami je zaujímavá a na výber je ich veľa, napríklad Bing Maps, Leaflet, Open Street Maps a Google Maps. V tejto lekcii sa dozviete viac o službe [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) a o tom, ako dokáže zobrazovať vaše údaje GPS.

![Logo Azure Maps](../../../../../translated_images/sk/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps je „súbor geopriestorových služieb a súprav SDK, ktoré využívajú aktuálne mapové údaje na poskytovanie geografického kontextu webovým a mobilným aplikáciám“. Vývojári majú k dispozícii nástroje na tvorbu pôsobivých interaktívnych máp, ktoré dokážu napríklad navrhovať dopravné trasy, poskytovať informácie o dopravných nehodách, navigáciu v interiéri, možnosti vyhľadávania, údaje o nadmorskej výške, predpoveď počasia a mnoho ďalšieho.

✅ Vyskúšajte niekoľko [ukážok mapového kódu](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

Mapy môžete zobrazovať ako prázdne plátno, dlaždice, satelitné snímky, satelitné snímky s prekrytými cestami, rôzne typy map v odtieňoch sivej, mapy s tieňovaným reliéfom znázorňujúcim nadmorskú výšku, mapy s nočným zobrazením či mapy s vysokým kontrastom. Mapy môžete aktualizovať v reálnom čase integráciou so službou [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn). Správanie a vzhľad máp môžete ovládať zapnutím rôznych ovládacích prvkov, ktoré umožnia mape reagovať na gestá, ako sú približovanie a odďaľovanie dvoma prstami, ťahanie či kliknutie. Vzhľad mapy môžete upraviť pridaním vrstiev s bublinami, čiarami, mnohouholníkmi, teplotnými mapami a ďalšími prvkami. Výber štýlu mapy závisí od toho, ktorú súpravu SDK použijete.

K rozhraniam API služby Azure Maps môžete pristupovať pomocou [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest), [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)alebo, ak vytvárate mobilnú aplikáciu, pomocou [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

V tejto lekcii použijete webovú súpravu SDK na vykreslenie mapy a zobrazenie trasy prejdenej podľa polohy GPS vášho senzora.

## Vytvorenie prostriedku Azure Maps

Najprv si vytvorte účet Azure Maps.

### Úloha – vytvorenie prostriedku Azure Maps

1. Ak chcete vytvoriť prostriedok Azure Maps vo svojej `gps-sensor` , spustite v termináli alebo príkazovom riadku nasledujúci príkaz:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    Týmto sa vytvorí prostriedok Azure Maps s názvom `gps-sensor`. Používa sa úroveň `S1`, ktorá je platená, zahŕňa množstvo funkcií a zároveň ponúka štedrý počet bezplatných volaní.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. Pre prostriedok máp budete potrebovať kľúč API. Získate ho spustením nasledujúceho príkazu:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    Skopírujte si `PrimaryKey` hodnotu.

## Zobrazenie mapy na webovej stránke

Teraz môžete prejsť k ďalšiemu kroku, ktorým je zobrazenie mapy na webovej stránke. Použijeme iba jeden `html` súbor pre vašu malú webovú aplikáciu; majte však na pamäti, že v produkčnom alebo tímovom prostredí bude vaša webová aplikácia pravdepodobne pozostávať z viacerých častí!

### Úloha – zobrazenie mapy na webovej stránke

1. Vytvorte súbor s názvom index.html v niektorom priečinku v lokálnom počítači. Pridajte HTML značky, v ktorých bude umiestnená mapa:

    ```html
    <html>
    <head>
        <style>
            #myMap {
                width:100%;
                height:100%;
            }
        </style>
    </head>
    
    <body onload="init()">
        <div id="myMap"></div>
    </body>
    </html>
    ```

    Mapa sa načíta do `myMap` `div`. Niekoľko štýlov jej umožní vyplniť šírku aj výšku stránky.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. Pod úvodnú značku `<head>` pridajte externú šablónu štýlov na úpravu zobrazenia mapy a externý skript zo súpravy Web SDK na riadenie jej správania:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    Táto šablóna štýlov obsahuje nastavenia vzhľadu mapy a súbor skriptu obsahuje kód na jej načítanie. Pridanie tohto kódu je podobné ako zahrnutie hlavičkových súborov C++ alebo importovanie modulov Pythonu.

1. Pod tento skript pridajte blok skriptu, ktorý spustí mapu.

    ```javascript
    <script type='text/javascript'>
        function init() {
            var map = new atlas.Map('myMap', {
                center: [-122.26473, 47.73444],
                zoom: 12,
                authOptions: {
                    authType: "subscriptionKey",
                    subscriptionKey: "<subscription_key>",

                }
            });
        }
    </script>
    ```

    Nahraďte `<subscription_key>` kľúčom API vášho účtu Azure Maps.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/sk/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 Jednoduchší spôsob lokálnej práce s webovými aplikáciami je nainštalovať [http-server](https://www.npmjs.com/package/http-server). Budete potrebovať [node.js](https://nodejs.org/) a [npm](https://www.npmjs.com/) nainštalované ešte pred použitím tohto nástroja. Po nainštalovaní týchto nástrojov prejdite do umiestnenia svojho `index.html` súboru a zadajte `http-server`. Webová aplikácia sa otvorí na lokálnom webovom serveri [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## Formát GeoJSON

Teraz, keď máte pripravenú webovú aplikáciu so zobrazenou mapou, potrebujete získať údaje GPS zo svojho účtu úložiska a zobraziť ich ako vrstvu značiek nad mapou. Predtým sa pozrime na formát [GeoJSON](https://wikipedia.org/wiki/GeoJSON) , ktorý vyžaduje Azure Maps.

[GeoJSON](https://geojson.org/) je otvorená štandardná špecifikácia JSON so špeciálnym formátovaním určeným na prácu s geografickými údajmi. Môžete sa s ním oboznámiť otestovaním ukážkových údajov na stránke [geojson.io](https://geojson.io), ktorá je užitočným nástrojom aj na ladenie súborov GeoJSON.

Ukážkové údaje GeoJSON vyzerajú takto:

```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          -2.10237979888916,
          57.164918677004714
        ]
      }
    }
  ]
}
```

Zvlášť zaujímavé je vnorenie údajov: `Feature` v rámci objektu `FeatureCollection`. V tomto objekte nájdete `geometry` s položkou `coordinates` , ktorá označuje zemepisnú šírku a dĺžku.

✅ Pri vytváraní súboru GeoJSON dávajte pozor na poradie položiek `latitude` a `longitude` v objekte, inak sa vaše body nezobrazia na správnych miestach! GeoJSON očakáva pri bodoch poradie údajov `lon,lat` a nie `lat,lon`.

`Geometry` môžu mať rôzne typy, napríklad jeden bod alebo mnohouholník. V tomto príklade ide o bod s dvoma určenými súradnicami: zemepisnou dĺžkou a zemepisnou šírkou.

✅ Azure Maps podporuje štandardný GeoJSON aj niektoré [rozšírené funkcie](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) vrátane možnosti vykresľovať kružnice a ďalšie geometrické útvary.

## Vykreslenie údajov GPS na mape pomocou GeoJSON

Teraz môžete načítať údaje z úložiska, ktoré ste vytvorili v predchádzajúcej lekcii. Pripomíname, že sú uložené ako viacero súborov v úložisku objektov blob, preto ich budete musieť načítať a spracovať, aby ich mohla použiť služba Azure Maps.

### Úloha – konfigurácia prístupu webovej stránky k úložisku

Ak zavoláte úložisko a načítate z neho údaje, možno vás prekvapia chyby, ktoré sa zobrazia v konzole prehliadača. Je to preto, že musíte nastaviť povolenia pre [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) v tomto úložisku, aby externé webové aplikácie mohli čítať jeho údaje.

> 🎓 CORS je skratka pre „Cross-Origin Resource Sharing“ (zdieľanie prostriedkov medzi rôznymi doménami) a z bezpečnostných dôvodov ho zvyčajne treba v Azure nastaviť výslovne. Zabraňuje stránkam, od ktorých to neočakávate, v prístupe k vašim údajom.

1. Spustením nasledujúceho príkazu povoľte CORS:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    Nahraďte `<storage_name>` názvom svojho účtu úložiska. Nahraďte `<key1>` kľúčom svojho účtu úložiska.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### Úloha – načítanie údajov GPS z úložiska

1. Nahraďte celý obsah `init` funkcie nasledujúcim kódom:

    ```javascript
    fetch("https://<storage_name>.blob.core.windows.net/gps-data/?restype=container&comp=list")
        .then(response => response.text())
        .then(str => new window.DOMParser().parseFromString(str, "text/xml"))
        .then(xml => {
            let blobList = Array.from(xml.querySelectorAll("Url"));
                blobList.forEach(async blobUrl => {
                    loadJSON(blobUrl.innerHTML)                
        });
    })
    .then( response => {
        map = new atlas.Map('myMap', {
            center: [-122.26473, 47.73444],
            zoom: 14,
            authOptions: {
                authType: "subscriptionKey",
                subscriptionKey: "<subscription_key>",
    
            }
        });
        map.events.add('ready', function () {
            var source = new atlas.source.DataSource();
            map.sources.add(source);
            map.layers.add(new atlas.layer.BubbleLayer(source));
            source.add(features);
        })
    })
    ```

    Nahraďte `<storage_name>` názvom svojho účtu úložiska. Nahraďte `<subscription_key>` kľúčom API svojho účtu Azure Maps.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. Pridajte funkciu `loadJSON` do bloku skriptu pod funkciu `init` :

    ```javascript
    var map, features;

    function loadJSON(file) {
        var xhr = new XMLHttpRequest();
        features = [];
        xhr.onreadystatechange = function () {
            if (xhr.readyState === XMLHttpRequest.DONE) {
                if (xhr.status === 200) {
                    gps = JSON.parse(xhr.responseText)
                    features.push(
                        new atlas.data.Feature(new atlas.data.Point([parseFloat(gps.gps.lon), parseFloat(gps.gps.lat)]))
                    )
                }
            }
        };
        xhr.open("GET", file, true);
        xhr.send();
    }    
    ```

    Túto funkciu volá rutina načítania, aby spracovala údaje JSON a previedla ich na súradnice zemepisnej dĺžky a šírky vo formáte geoJSON.
    Po spracovaní sa údaje nastavia ako súčasť objektu geoJSON `Feature`. Mapa sa inicializuje a pozdĺž trasy vykreslenej vašimi údajmi sa objavia malé bubliny:

1. Načítajte stránku HTML v prehliadači. Načíta sa mapa, potom sa z úložiska načítajú všetky údaje GPS a vykreslia sa na mape.

    ![Mapa parku Saint Edward State Park neďaleko Seattlu s kruhmi znázorňujúcimi trasu pozdĺž okraja parku](../../../../../translated_images/sk/map-path.896832e72dc696ff.webp)

> 💁 Tento kód nájdete v priečinku [kódu](../../../../../3-transport/lessons/3-visualize-location-data/code) .

---

## 🚀 Výzva

Je praktické zobrazovať statické údaje na mape ako značky. Dokážete túto webovú aplikáciu vylepšiť tak, aby pridala animáciu a zobrazovala trasu značiek v čase pomocou súborov JSON s časovými značkami? Tu je [niekoľko príkladov](https://azuremapscodesamples.azurewebsites.net/) použitia animácie v mapách.

## Kvíz po lekcii

[Kvíz po lekcii](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## Opakovanie a samoštúdium

Azure Maps je obzvlášť užitočný pri práci so zariadeniami IoT.

* Preskúmajte niektoré možnosti použitia v [dokumentácii Azure Maps na lokalite Microsoft Docs](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* Rozšírte si vedomosti o tvorbe máp a trasových bodoch pomocou modulu [vytvorte svoju prvú aplikáciu na vyhľadávanie trás pomocou Azure Maps – samoštudijného modulu na Microsoft Learn](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## Zadanie

[Nasaďte svoju aplikáciu](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Vyhlásenie o zodpovednosti**:
Tento dokument bol preložený pomocou AI prekladateľskej služby [Co-op Translator](https://github.com/Azure/co-op-translator). Hoci sa snažíme o presnosť, vezmite prosím na vedomie, že automatické preklady môžu obsahovať chyby alebo nepresnosti. Pôvodný dokument v jeho natívnom jazyku by mal byť považovaný za autoritatívny zdroj. Pre kritické informácie sa odporúča profesionálny ľudský preklad. Nie sme zodpovední za žiadne nedorozumenia alebo nesprávne interpretácie vyplývajúce z použitia tohto prekladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->