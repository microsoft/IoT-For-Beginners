# Vizualizuokite vietos duomenis

![Šios pamokos apžvalga, pateikta eskizų forma](../../../../../translated_images/lt/lesson-13.a259db1485021be7.webp)

> Eskizą sukūrė [Nitya Narasimhan](https://github.com/nitya). Spustelėkite vaizdą, kad pamatytumėte didesnį jo variantą.

Šiame vaizdo įraše apžvelgiama „Azure Maps“ paslauga, skirta daiktų internetui, kurią nagrinėsime šioje pamokoje.

[![„Azure Maps“ – „Microsoft Azure“ įmonėms skirta vietos nustatymo platforma](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 Spustelėkite aukščiau esantį vaizdą, kad peržiūrėtumėte vaizdo įrašą

## Žinių patikrinimas prieš pamoką

[Žinių patikrinimas prieš pamoką](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## Įvadas

Praeitoje pamokoje sužinojote, kaip naudojant serverless kodą gauti jutiklių GPS duomenis ir išsaugoti juos debesyje esančiame saugyklos konteineryje. Dabar sužinosite, kaip vizualizuoti šiuos taškus „Azure“ žemėlapyje. Išmoksite sukurti žemėlapį tinklalapyje, susipažinsite su GeoJSON duomenų formatu ir sužinosite, kaip jį naudoti visiems surinktiems GPS taškams žemėlapyje pavaizduoti.

Šioje pamokoje aptarsime:

* [Kas yra duomenų vizualizavimas](#what-is-data-visualization)
* [Žemėlapių paslaugos](#map-services)
* [„Azure Maps“ ištekliaus kūrimas](#create-an-azure-maps-resource)
* [Žemėlapio rodymas tinklalapyje](#show-a-map-on-a-web-page)
* [GeoJSON formatas](#the-geojson-format)
* [GPS duomenų vaizdavimas žemėlapyje naudojant GeoJSON](#plot-gps-data-on-a-map-using-geojson)

> 💁 Šioje pamokoje reikės šiek tiek HTML ir JavaScript. Jei norėtumėte daugiau sužinoti apie žiniatinklio kūrimą naudojant HTML ir JavaScript, peržiūrėkite [Žiniatinklio kūrimas pradedantiesiems](https://github.com/microsoft/Web-Dev-For-Beginners).

## Kas yra duomenų vizualizavimas

Kaip galima suprasti iš pavadinimo, duomenų vizualizavimas – tai duomenų pateikimas vaizdais taip, kad žmonėms būtų lengviau juos suprasti. Paprastai jis siejamas su diagramomis ir grafikais, tačiau tai gali būti bet koks vaizdinis duomenų pateikimo būdas, padedantis žmonėms ne tik geriau suprasti duomenis, bet ir priimti sprendimus.

Paprastas pavyzdys – vykdydami ūkio projektą fiksavote dirvožemio drėgmės rodmenis. 2021 m. birželio 1 d. kas valandą užfiksuotų dirvožemio drėgmės duomenų lentelė galėtų atrodyti taip:

| Data             | Rodmuo |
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

Žmogui gali būti sunku suprasti šiuos duomenis. Tai skaičių siena, neturinti jokios aiškios prasmės. Pirmiausia šiuos duomenis galima pavaizduoti linijine diagrama:

![Aukščiau pateiktų duomenų linijinė diagrama](../../../../../translated_images/lt/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

Diagramą galima patobulinti pridėjus liniją, žyminčią, kada buvo įjungta automatinė laistymo sistema, dirvožemio drėgmės rodmeniui pasiekus 450:

![Dirvožemio drėgmės linijinė diagrama su 450 žyminčia linija](../../../../../translated_images/lt/chart-soil-moisture-relay.fbb391236d34a64d.webp)

Šioje diagramoje aiškiai matyti ne tik dirvožemio drėgmės lygis, bet ir momentai, kai buvo įjungta laistymo sistema.

Diagramos nėra vienintelė duomenų vizualizavimo priemonė. Orai stebintys daiktų interneto įrenginiai gali naudoti žiniatinklio ar mobiliąsias programėles, kuriose oro sąlygos vaizduojamos simboliais, pavyzdžiui, debesiu, kai debesuota, ar lietaus debesimi, kai lyja. Duomenis galima vizualizuoti daugybe būdų – rimtų ir smagių.

✅ Pagalvokite, kokiais būdais matėte vizualizuojamus duomenis. Kurie būdai buvo aiškiausi ir padėjo greičiausiai priimti sprendimus?

Geriausios vizualizacijos padeda žmonėms greitai priimti sprendimus. Pavyzdžiui, pramoninių įrenginių rodmenis pateikiančių matuoklių siena sunkiai aprėpiama, tačiau mirksinti raudona lemputė, pranešanti apie gedimą, padeda žmogui apsispręsti. Kartais geriausia vizualizacija yra mirksinti lemputė!

Dirbant su GPS duomenimis, aiškiausia juos pavaizduoti žemėlapyje. Pavyzdžiui, žemėlapyje parodyti pristatymo sunkvežimiai gali padėti perdirbimo įmonės darbuotojams sužinoti, kada jie atvyks. Jei žemėlapyje rodomos ne tik sunkvežimių piktogramos su jų dabartinėmis vietomis, bet ir informacija apie jų krovinius, darbuotojai gali atitinkamai pasiruošti. Pavyzdžiui, pamatę netoliese esantį šaldytuvą turintį sunkvežimį, jie žinos, kad reikia paruošti vietos šaldytuve.

## Žemėlapių paslaugos

Darbas su žemėlapiais – įdomi užduotis, o pasirinkti yra iš ko: „Bing Maps“, „Leaflet“, „Open Street Maps“, „Google Maps“ ir kitos paslaugos. Šioje pamokoje susipažinsite su [„Azure Maps“](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) ir sužinosite, kaip joje pateikti GPS duomenis.

![„Azure Maps“ logotipas](../../../../../translated_images/lt/azure-maps-logo.35d01dcfbd81fe61.webp)

„Azure Maps“ – tai „erdvinių duomenų paslaugų ir SDK rinkinys, kuriame naudojami naujausi žemėlapių duomenys, suteikiantys žiniatinklio ir mobiliosioms programoms geografinį kontekstą“. Kūrėjai gali naudotis įrankiais gražiems interaktyviems žemėlapiams kurti. Juose galima pateikti rekomenduojamus eismo maršrutus, informaciją apie eismo įvykius, patalpų navigaciją, paieškos funkcijas, aukščio duomenis, orų paslaugas ir dar daugiau.

✅ Išbandykite kelis [žemėlapių kodo pavyzdžius](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

Žemėlapius galima pateikti kaip tuščią drobę, plyteles, palydovinius vaizdus, palydovinius vaizdus su ant viršaus uždėtais keliais, įvairių tipų pilkų atspalvių žemėlapius, reljefo atvaizdus, padedančius matyti aukščio skirtumus, naktinius žemėlapius ir didelio kontrasto žemėlapius. Integravę žemėlapius su [„Azure Event Grid“](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn), galite gauti jų atnaujinimus realiuoju laiku. Įjungę įvairius valdiklius galite nustatyti žemėlapių veikimą ir išvaizdą, kad jie reaguotų į suspaudimo, vilkimo ir spustelėjimo veiksmus. Norėdami pakeisti žemėlapio išvaizdą, galite pridėti sluoksnių su burbulais, linijomis, daugiakampiais, šilumos žemėlapiais ir kitais elementais. Pasirinktas žemėlapio stilius priklauso nuo jūsų naudojamo SDK.

„Azure Maps“ API galite pasiekti naudodami [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest), [žiniatinklio SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)arba, jei kuriate mobiliąją programą, [„Android“ SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

Šioje pamokoje naudosite žiniatinklio SDK žemėlapiui nupiešti ir jutiklio GPS vietų keliui parodyti.

## „Azure Maps“ ištekliaus kūrimas

Pirmiausia reikia sukurti „Azure Maps“ paskyrą.

### Užduotis – sukurti „Azure Maps“ išteklių

1. Vykdykite šią komandą terminale arba komandų eilutėje, kad sukurtumėte „Azure Maps“ išteklių išteklių `gps-sensor` grupėje:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    Taip bus sukurtas „Azure Maps“ išteklius, pavadintas `gps-sensor`Naudojamas planas yra `S1`, tai mokamas planas, kuriame yra įvairių funkcijų, tačiau suteikiama ir nemažai nemokamų iškvietimų.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. Šiam žemėlapių ištekliui reikės API rakto. Naudokite šią komandą jam gauti:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    Nukopijuokite `PrimaryKey` reikšmę.

## Žemėlapio rodymas tinklalapyje

Dabar galite žengti kitą žingsnį – parodyti žemėlapį tinklalapyje. Naudosime tik vieną `html` failą mažai žiniatinklio programėlei; atminkite, kad gamybinėje ar komandinėje aplinkoje žiniatinklio programėlė greičiausiai turės daugiau sudedamųjų dalių!

### Užduotis – rodyti žemėlapį tinklalapyje

1. Sukurkite failą pavadinimu index.html kokiame nors aplanke savo kompiuteryje. Į jį įtraukite HTML žymėjimą, kuriame bus rodomas žemėlapis:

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

    Žemėlapis bus įkeltas į `myMap` `div`. Keli stiliai leidžia jam užimti visą puslapio plotį ir aukštį.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. Po atidaromąja `<head>` žyma pridėkite išorinį stilių lapą, skirtą žemėlapio išvaizdai valdyti, ir išorinį „Web SDK“ scenarijų, skirtą jo veikimui valdyti:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    Šiame stilių lape nustatyta žemėlapio išvaizda, o scenarijaus faile yra žemėlapio įkėlimo kodas. Šis kodas įtraukiamas panašiai kaip C++ antraštės failai arba Python moduliai.

1. Po šiuo scenarijumi pridėkite scenarijaus bloką, kuris paleis žemėlapį.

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

    Pakeiskite `<subscription_key>` savo „Azure Maps“ paskyros API raktu.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/lt/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 Patogesnis būdas dirbti su žiniatinklio programėlėmis vietoje – įdiegti [http-server](https://www.npmjs.com/package/http-server). Jums reikės [node.js](https://nodejs.org/) ir [npm](https://www.npmjs.com/) įdiegtų prieš naudojant šį įrankį. Įdiegę šiuos įrankius, galite pereiti į savo `index.html` failo vietą ir įvesti `http-server`. Žiniatinklio programėlė bus atidaryta vietiniame žiniatinklio serveryje [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## GeoJSON formatas

Dabar, kai jau turite žiniatinklio programėlę su rodomu žemėlapiu, turite išgauti GPS duomenis iš savo saugyklos paskyros ir parodyti juos žemėlapio viršuje esančiame žymeklių sluoksnyje. Prieš tai aptarkime [GeoJSON](https://wikipedia.org/wiki/GeoJSON) formatą, kurio reikia „Azure Maps“.

[GeoJSON](https://geojson.org/) yra atvira standartinė JSON specifikacija su specialiu formatu, skirtu geografinio pobūdžio duomenims apdoroti. Su ja galite susipažinti išbandydami pavyzdinius duomenis svetainėje [geojson.io](https://geojson.io), kuri taip pat yra naudinga priemonė GeoJSON failams derinti.

Pavyzdiniai GeoJSON duomenys atrodo taip:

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

Ypač atkreipkite dėmesį į duomenų įdėjimo struktūrą: jie įdėti kaip `Feature` objekte `FeatureCollection`. Šiame objekte galima rasti `geometry` su `coordinates` nurodančiomis platumą ir ilgumą.

✅ Kurdami geoJSON, atkreipkite dėmesį į tokią tvarką: `latitude` ir `longitude` objekte, kitaip taškai bus rodomi ne ten, kur reikia! GeoJSON tikisi, kad taškų duomenys bus pateikti tokia tvarka: `lon,lat` taškams, o ne `lat,lon`.

`Geometry` gali būti įvairių tipų, pavyzdžiui, pavienis taškas arba daugiakampis. Šiame pavyzdyje tai taškas, kurio koordinatės nurodytos kaip ilguma ir platuma.

✅ „Azure Maps“ palaiko standartinį GeoJSON ir kai kurias [išplėstines funkcijas](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) , įskaitant galimybę braižyti apskritimus ir kitas geometrines figūras.

## GPS duomenų vaizdavimas žemėlapyje naudojant GeoJSON

Dabar esate pasirengę naudoti duomenis iš praėjusioje pamokoje sukurtos saugyklos. Primename, kad jie saugomi kaip keli failai objektų saugykloje, todėl turėsite juos nuskaityti ir išanalizuoti, kad „Azure Maps“ galėtų panaudoti duomenis.

### Užduotis – sukonfigūruoti saugyklą, kad ją būtų galima pasiekti iš tinklalapio

Taip yra todėl, kad reikia nustatyti [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) leidimus šioje saugykloje, kad išorinės žiniatinklio programos galėtų skaityti jos duomenis.

> 🎓 CORS reiškia „Cross-Origin Resource Sharing“ (bendrinimas tarp skirtingų šaltinių) ir saugumo sumetimais paprastai turi būti aiškiai nustatytas „Azure“. Taip neleidžiama netikėtoms svetainėms pasiekti jūsų duomenų.

1. Vykdykite šią komandą, kad įgalintumėte CORS:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    Pakeiskite `<storage_name>` savo saugyklos paskyros pavadinimu. Pakeiskite `<key1>` savo saugyklos paskyros raktu.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### Užduotis – įkelti GPS duomenis iš saugyklos

1. Pakeiskite visą `init` funkcijos turinį šiuo kodu:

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

    Pakeiskite `<storage_name>` savo saugyklos paskyros pavadinimu. Pakeiskite `<subscription_key>` savo „Azure Maps“ paskyros API raktu.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. Pridėkite `loadJSON` funkciją į savo scenarijaus bloką, po `init` funkcijos:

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

    Šią funkciją iškviečia gavimo procedūra, kad išanalizuotų JSON duomenis ir konvertuotų juos į GeoJSON formatu nuskaitomas ilgumos ir platumos koordinates.
    Išanalizavus duomenis, jie nustatomi kaip GeoJSON `Feature`. Bus inicijuotas žemėlapis ir aplink duomenimis pažymėtą maršrutą pasirodys maži burbuliukai:

1. Įkelkite HTML puslapį naršyklėje. Jame bus įkeltas žemėlapis, tada visi GPS duomenys iš saugyklos ir jie bus pažymėti žemėlapyje.

    ![Sent Edvardo valstijos parko netoli Sietlo žemėlapis, kuriame apskritimai žymi maršrutą palei parko pakraštį](../../../../../translated_images/lt/map-path.896832e72dc696ff.webp)

> 💁 Šį kodą galite rasti [kodo](../../../../../3-transport/lessons/3-visualize-location-data/code) aplanke.

---

## 🚀 Iššūkis

Puiku, kai žemėlapyje galima rodyti statinius duomenis kaip žymeklius. Ar galite patobulinti šią žiniatinklio programą, pridėti animaciją ir parodyti žymeklių kelią laikui bėgant, naudodami JSON failus su laiko žymomis? Štai [keletas pavyzdžių](https://azuremapscodesamples.azurewebsites.net/) kaip naudoti animaciją žemėlapiuose.

## Paskaitos pabaigos testas

[Paskaitos pabaigos testas](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## Apžvalga ir savarankiškas mokymasis

„Azure Maps“ ypač naudinga dirbant su daiktų interneto įrenginiais.

* Susipažinkite su kai kuriais naudojimo būdais, aprašytais [„Azure Maps“ dokumentacijoje „Microsoft“ dokumentuose](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* Pagilinkite žinias apie žemėlapių kūrimą ir tarpinius maršruto taškus naudodami [savarankiško mokymosi modulį „Sukurkite pirmąją maršrutų paieškos programą su Azure Maps“ platformoje „Microsoft Learn“](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## Užduotis

[Įdiekite savo programą](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Atsakomybės apribojimas**:
Šis dokumentas buvo išverstas naudojant dirbtinio intelekto vertimo paslaugą [Co-op Translator](https://github.com/Azure/co-op-translator). Nors siekiame tikslumo, prašome atkreipti dėmesį, kad automatiniai vertimai gali turėti klaidų ar netikslumų. Originalus dokumentas jo gimtąja kalba laikomas autoritetingu šaltiniu. Svarbiai informacijai rekomenduojama naudoti profesionalų žmogiškąjį vertimą. Mes neatsakome už jokius nesusipratimus ar neteisingą interpretaciją, kilusią naudojantis šiuo vertimu.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->