# Vizualizace údajů o poloze

![Přehled této lekce ve formě sketchnotu](../../../../../translated_images/cs/lesson-13.a259db1485021be7.webp)

> Sketchnot od [Nitya Narasimhan](https://github.com/nitya). Kliknutím na obrázek zobrazíte větší verzi.

Toto video poskytuje přehled služby Azure Maps s IoT, které se budeme věnovat v této lekci.

[![Azure Maps – podniková lokalizační platforma Microsoft Azure](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 Kliknutím na obrázek výše přehrajete video

## Kvíz před lekcí

[Kvíz před lekcí](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## Úvod

V minulé lekci jste se naučili, jak pomocí bezserverového kódu získávat data GPS ze senzorů a ukládat je do cloudového kontejneru úložiště. Nyní zjistíte, jak tyto body vizualizovat na mapě Azure. Naučíte se vytvořit mapu na webové stránce, seznámíte se s formátem dat GeoJSON a zjistíte, jak jej použít k vykreslení všech zaznamenaných bodů GPS na mapě.

V této lekci se budeme věnovat těmto tématům:

* [Co je vizualizace dat](#what-is-data-visualization)
* [Mapové služby](#map-services)
* [Vytvoření prostředku Azure Maps](#create-an-azure-maps-resource)
* [Zobrazení mapy na webové stránce](#show-a-map-on-a-web-page)
* [Formát GeoJSON](#the-geojson-format)
* [Vykreslení dat GPS na mapě pomocí GeoJSON](#plot-gps-data-on-a-map-using-geojson)

> 💁 Tato lekce bude zahrnovat malé množství HTML a JavaScriptu. Pokud se chcete o vývoji webových stránek pomocí HTML a JavaScriptu dozvědět více, podívejte se na kurz [Vývoj webových aplikací pro začátečníky](https://github.com/microsoft/Web-Dev-For-Beginners).

## Co je vizualizace dat

Jak už název napovídá, vizualizace dat spočívá v jejich znázornění tak, aby jim lidé snáze porozuměli. Obvykle se spojuje s grafy a diagramy, jde však o jakýkoli způsob obrazového znázornění dat, který lidem pomáhá nejen lépe jim porozumět, ale také se na jejich základě rozhodovat.

Jednoduchým příkladem je projekt farmy z předchozí lekce, ve kterém jste zaznamenávali hodnoty vlhkosti půdy. Tabulka údajů o vlhkosti půdy zaznamenávaných každou hodinu 1. června 2021 by mohla vypadat takto:

| Datum             | Naměřená hodnota |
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

Pro člověka může být obtížné těmto údajům porozumět. Je to jen spousta čísel bez jakéhokoli významu. Jako první krok k vizualizaci lze tato data vykreslit do spojnicového grafu:

![Spojnicový graf výše uvedených dat](../../../../../translated_images/cs/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

Graf lze dále vylepšit přidáním čáry, která označuje, kdy se při naměřené vlhkosti půdy 450 zapnul automatický zavlažovací systém:

![Spojnicový graf vlhkosti půdy s čárou na hodnotě 450](../../../../../translated_images/cs/chart-soil-moisture-relay.fbb391236d34a64d.webp)

Tento graf rychle ukazuje nejen úroveň vlhkosti půdy, ale také okamžiky, kdy se zapnul zavlažovací systém.

Grafy nejsou jediným nástrojem pro vizualizaci dat. Zařízení IoT, která sledují počasí, mohou mít webové nebo mobilní aplikace zobrazující povětrnostní podmínky pomocí symbolů, například mraku pro zatažené dny, dešťového mraku pro deštivé dny a podobně. Existuje mnoho způsobů vizualizace dat – některé jsou vážné, jiné zábavné.

✅ Zamyslete se nad způsoby, jakými jste se setkali s vizualizací dat. Které metody byly nejpřehlednější a umožnily vám nejrychleji se rozhodnout?

Nejlepší vizualizace umožňují lidem rychle se rozhodovat. Například řada ukazatelů zobrazujících nejrůznější hodnoty z průmyslových strojů se obtížně vyhodnocuje, ale blikající červená kontrolka při poruše člověku umožní rozhodnout se. Někdy je nejlepší vizualizací blikající kontrolka!

Při práci s daty GPS může být nejpřehlednějším způsobem vizualizace jejich vykreslení na mapě. Mapa zobrazující například dodávkové vozy může pracovníkům v distribučním centru pomoci zjistit, kdy vozy dorazí. Pokud mapa nezobrazuje jen obrázky vozů na jejich aktuálních místech, ale také naznačuje, co vůz převáží, mohou si pracovníci v centru vše náležitě naplánovat – když uvidí, že je poblíž chladicí vůz, vědí, že mají připravit místo v chladicím boxu.

## Mapové služby

Práce s mapami je zajímavá a můžete si vybrat z mnoha možností, například Bing Maps, Leaflet, Open Street Maps nebo Google Maps. V této lekci se seznámíte se službou [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) a zjistíte, jak pomocí ní zobrazovat data GPS.

![Logo Azure Maps](../../../../../translated_images/cs/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps je „soubor geoprostorových služeb a sad SDK, které využívají aktuální mapová data a poskytují webovým a mobilním aplikacím geografický kontext“. Vývojáři mají k dispozici nástroje pro vytváření krásných interaktivních map, které umí například navrhovat dopravní trasy, zobrazovat informace o dopravních nehodách, umožňovat vnitřní navigaci, vyhledávání, zobrazovat informace o nadmořské výšce, poskytovat meteorologické služby a mnoho dalšího.

✅ Vyzkoušejte některé [ukázky kódu pro mapování](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

Mapy můžete zobrazit jako prázdné plátno, dlaždice, satelitní snímky, satelitní snímky s překrytými silnicemi, různé typy map ve stupních šedi, mapy se stínovaným reliéfem znázorňujícím nadmořskou výšku, noční mapy i mapy s vysokým kontrastem. Mapy můžete aktualizovat v reálném čase jejich propojením se službou [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn). Chování a vzhled map můžete ovládat povolením různých ovládacích prvků, které umožní mapě reagovat na události, jako je přiblížení gestem, tažení nebo kliknutí. Vzhled mapy můžete ovlivnit přidáním vrstev obsahujících bubliny, čáry, mnohoúhelníky, teplotní mapy a další prvky. Výběr stylu mapy závisí na zvolené sadě SDK.

K rozhraním API Azure Maps můžete přistupovat prostřednictvím [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest), [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)nebo, pokud vytváříte mobilní aplikaci, prostřednictvím [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

V této lekci pomocí webové sady SDK vykreslíte mapu a zobrazíte na ní trasu GPS polohy svého senzoru.

## Vytvoření prostředku Azure Maps

Nejprve je třeba vytvořit účet Azure Maps.

### Úkol – vytvoření prostředku Azure Maps

1. V terminálu nebo příkazovém řádku spusťte následující příkaz a vytvořte prostředek Azure Maps ve své `gps-sensor` skupině prostředků:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    Tím se vytvoří prostředek Azure Maps s názvem `gps-sensor`. Používá se cenová úroveň `S1`, což je placená úroveň zahrnující řadu funkcí, ale také velkorysý počet bezplatných volání.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. Pro prostředek map budete potřebovat klíč rozhraní API. Získejte jej následujícím příkazem:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    Zkopírujte si `PrimaryKey` hodnotu.

## Zobrazení mapy na webové stránce

Nyní můžete přejít k dalšímu kroku, kterým je zobrazení mapy na webové stránce. Použijeme pouze jeden `html` soubor pro vaši malou webovou aplikaci; mějte na paměti, že v produkčním prostředí nebo při týmové práci bude mít vaše webová aplikace nejspíš více součástí!

### Úkol – zobrazení mapy na webové stránce

1. Vytvořte v nějaké složce v počítači soubor s názvem index.html. Přidejte do něj značky HTML, které vytvoří prostor pro mapu:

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

    Mapa se načte do `myMap` `div`. Několik stylů jí umožní vyplnit šířku a výšku stránky.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. Pod otevírací `<head>` značku přidejte externí šablonu stylů pro nastavení zobrazení mapy a externí skript ze sady Web SDK, který bude řídit její chování:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    Tato šablona stylů obsahuje nastavení vzhledu mapy a soubor skriptu obsahuje kód pro její načtení. Přidání tohoto kódu je podobné jako zahrnutí hlavičkových souborů jazyka C++ nebo importování modulů Pythonu.

1. Pod tento skript přidejte blok skriptu, který mapu spustí.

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

    Nahraďte `<subscription_key>` klíčem rozhraní API svého účtu Azure Maps.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/cs/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 Lepším způsobem práce s webovými aplikacemi lokálně je nainstalovat [http-server](https://www.npmjs.com/package/http-server). Budete potřebovat [node.js](https://nodejs.org/) a [npm](https://www.npmjs.com/) nainstalované ještě před použitím tohoto nástroje. Po instalaci těchto nástrojů můžete přejít do umístění svého `index.html` souboru a zadat `http-server`. Webová aplikace se otevře na místním webovém serveru [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## Formát GeoJSON

Teď, když máte webovou aplikaci s mapou, je třeba získat data GPS z účtu úložiště a zobrazit je ve vrstvě značek nad mapou. Než to uděláme, podívejme se na formát [GeoJSON](https://wikipedia.org/wiki/GeoJSON) , který Azure Maps vyžaduje.

[GeoJSON](https://geojson.org/) je otevřená standardní specifikace JSON se zvláštním formátováním určeným pro práci s geografickými daty. Můžete se s ní seznámit testováním ukázkových dat na webu [geojson.io](https://geojson.io), což je také užitečný nástroj pro ladění souborů GeoJSON.

Ukázková data GeoJSON vypadají takto:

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

Zvláštní pozornost věnujte tomu, jak jsou data vnořena jako `Feature` uvnitř objektu `FeatureCollection`. V tomto objektu najdete `geometry` s `coordinates` označujícími zeměpisnou šířku a délku.

✅ Při vytváření GeoJSON dbejte na pořadí hodnot `latitude` a `longitude` v objektu, jinak se body nezobrazí na správném místě! GeoJSON očekává, že data bodů budou uvedena v pořadí `lon,lat` a ne `lat,lon`.

`Geometry` může mít různé typy, například jeden bod nebo mnohoúhelník. V tomto příkladu jde o bod se dvěma zadanými souřadnicemi: zeměpisnou délkou a zeměpisnou šířkou.

✅ Azure Maps podporuje standardní GeoJSON a také některé [rozšířené funkce](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) včetně možnosti vykreslovat kružnice a další geometrické tvary.

## Vykreslení dat GPS na mapě pomocí GeoJSON

Nyní můžete načíst data z úložiště, které jste vytvořili v předchozí lekci. Připomeňme, že jsou uložena v několika souborech v úložišti objektů blob, takže tyto soubory bude třeba načíst a analyzovat, aby Azure Maps mohla data použít.

### Úkol – nastavení přístupu k úložišti z webové stránky

Pokud zavoláte úložiště a načtete data, možná vás překvapí chyby v konzoli prohlížeče. Je to proto, že musíte nastavit oprávnění pro [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) v tomto úložišti, aby externí webové aplikace mohly číst jeho data.

> 🎓 CORS je zkratka pro „Cross-Origin Resource Sharing“ a v Azure je obvykle nutné toto nastavení výslovně nakonfigurovat z bezpečnostních důvodů. Zabraňuje webům, u kterých to neočekáváte, v přístupu k vašim datům.

1. Spuštěním následujícího příkazu povolíte CORS:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    Nahraďte `<storage_name>` názvem svého účtu úložiště. Nahraďte `<key1>` klíčem účtu úložiště.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### Úkol – načtení dat GPS z úložiště

1. Nahraďte celý obsah `init` funkce následujícím kódem:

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

    Nahraďte `<storage_name>` názvem svého účtu úložiště. Nahraďte `<subscription_key>` klíčem API svého účtu Azure Maps.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. Přidejte funkci `loadJSON` do bloku skriptu pod funkci `init` :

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

    Tuto funkci volá rutina načítání, která prochází data JSON a převádí je na souřadnice zeměpisné délky a šířky ve formátu geoJSON.
    Po zpracování se data nastaví jako součást geoJSON `Feature`. Mapa se inicializuje a kolem trasy zakreslené vašimi daty se objeví malé bubliny:

1. Otevřete stránku HTML v prohlížeči. Načte se mapa a poté se z úložiště načtou všechna data GPS a zakreslí se do mapy.

    ![Mapa státního parku Saint Edward nedaleko Seattlu s kruhy znázorňujícími trasu podél okraje parku](../../../../../translated_images/cs/map-path.896832e72dc696ff.webp)

> 💁 Tento kód najdete v [kódové](../../../../../3-transport/lessons/3-visualize-location-data/code) složce.

---

## 🚀 Výzva

Je užitečné zobrazovat statická data na mapě jako značky. Dokážete tuto webovou aplikaci vylepšit tak, aby přidala animaci a zobrazovala trasu značek v čase pomocí souborů JSON s časovými razítky? Zde najdete [několik ukázek](https://azuremapscodesamples.azurewebsites.net/) použití animací v mapách.

## Kvíz po lekci

[Kvíz po lekci](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## Opakování a samostudium

Azure Maps se hodí zejména pro práci se zařízeními IoT.

* Prozkoumejte některá využití v [dokumentaci Azure Maps na webu Microsoft Learn](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* Prohlubte své znalosti tvorby map a trasových bodů pomocí kurzu [Vytvořte svou první aplikaci pro hledání tras s Azure Maps – samostatný výukový modul na Microsoft Learn](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## Zadání

[Nasaďte svou aplikaci](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Prohlášení o omezení odpovědnosti**:
Tento dokument byl přeložen pomocí AI překladatelské služby [Co-op Translator](https://github.com/Azure/co-op-translator). Přestože usilujeme o co největší přesnost, mějte prosím na paměti, že automatizované překlady mohou obsahovat chyby nebo nepřesnosti. Originální dokument v jeho mateřském jazyce by měl být považován za autoritativní zdroj. Pro kritické informace se doporučuje profesionální lidský překlad. Nejsme odpovědní za jakékoli nedorozumění nebo nesprávné interpretace vzniklé použitím tohoto překladu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->