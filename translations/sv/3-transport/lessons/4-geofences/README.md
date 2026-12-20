# Geostängsel

![En skissöversikt över den här lektionen](../../../../../translated_images/sv/lesson-14.63980c5150ae3c15.webp)

> Skiss av [Nitya Narasimhan](https://github.com/nitya). Klicka på bilden för en större version.

Den här videon ger en översikt över geostängsel och hur du använder dem i Azure Maps, ämnen som tas upp i den här lektionen:

[![Geostängsel med Azure Maps från Microsoft Developer IoT-showen](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 Klicka på bilden ovan för att titta på en video

## Kunskapstest före lektionen

[Kunskapstest före lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## Introduktion

Under de tre senaste lektionerna har du använt IoT för att hitta lastbilarna som transporterar dina produkter från gården till en bearbetningsanläggning. Du har samlat in GPS-data, skickat dem till molnet för lagring och visualiserat dem på en karta. Nästa steg för att effektivisera din leveranskedja är att få en avisering när en lastbil är på väg att anlända till bearbetningsanläggningen, så att personalen som ska lasta av kan förbereda gaffeltruckar och annan utrustning innan fordonet kommer. På så sätt kan de lasta av snabbt, och du slipper betala för att en lastbil och förare ska vänta.

I den här lektionen får du lära dig om geostängsel – definierade geografiska områden, till exempel ett område som ligger inom två minuters bilresa från en bearbetningsanläggning – och hur du testar om GPS-koordinater befinner sig innanför eller utanför ett geostängsel, så att du kan se om din GPS-sensor har anlänt till eller lämnat ett område.

I den här lektionen går vi igenom:

* [Vad geostängsel är](#what-are-geofences)
* [Definiera ett geostängsel](#defining-a-geofence)
* [Testa punkter mot ett geostängsel](#testing-points-against-a-geofence)
* [Använda geostängsel från serverlös kod](#use-geofences-from-serverless-code)

> 🗑 Det här är den sista lektionen i projektet. Glöm därför inte att rensa bort dina molntjänster när du har slutfört lektionen och uppgiften. Du behöver tjänsterna för att slutföra uppgiften, så se till att göra det först.
>
> Se [guiden för att rensa upp i projektet](../../../clean-up.md) om du behöver instruktioner om hur du gör.

## Vad är geostängsel?

Ett geostängsel är en virtuell gräns runt ett geografiskt område i den verkliga världen. Geostängsel kan vara cirklar som definieras av en punkt och en radie (till exempel en cirkel med 100 meters diameter runt en byggnad), eller en polygon som täcker ett område, till exempel en skolzon, en stadsgräns eller ett universitets- eller kontorsområde.

![Några exempel på geostängsel: ett cirkelformat geostängsel runt Microsofts företagsbutik och ett polygonformat geostängsel runt Microsofts västra campus](../../../../../translated_images/sv/geofence-examples.172fbc534665769f.webp)

> 💁 Du kanske redan har använt geostängsel utan att veta om det. Om du har ställt in en platsbaserad påminnelse i appen Påminnelser i iOS eller Google Keep har du använt ett geostängsel. De här apparna skapar ett geostängsel utifrån den angivna platsen och skickar en avisering när telefonen kommer in i området.

Det finns många anledningar till att vilja veta om ett fordon befinner sig innanför eller utanför ett geostängsel:

* Förberedelser inför avlastning – en avisering om att ett fordon har anlänt gör att personalen kan vara redo att lasta av det, vilket minskar fordonets väntetid. Det kan göra det möjligt för en förare att göra fler leveranser på en dag med mindre väntetid.
* Skatteefterlevnad – vissa länder, till exempel Nya Zeeland, tar ut vägskatt för dieselfordon baserat på fordonets vikt, men endast när det körs på allmänna vägar. Med geostängsel kan du hålla reda på körsträckan på allmänna vägar, till skillnad från privata vägar på exempelvis gårdar eller avverkningsområden.
* Stöldövervakning – om ett fordon bara ska befinna sig inom ett visst område, till exempel på en gård, och lämnar geostängslet kan det ha blivit stulet.
* Efterlevnad av platsregler – vissa delar av en arbetsplats, gård eller fabrik kan vara förbjudna för vissa fordon, till exempel för att hålla fordon som transporterar konstgödsel och bekämpningsmedel borta från fält där ekologiska produkter odlas. Om ett fordon kör in i ett sådant område följer det inte reglerna, och föraren kan få en avisering.

✅ Kan du komma på andra användningsområden för geostängsel?

Azure Maps, tjänsten som du använde i förra lektionen för att visualisera GPS-data, gör det möjligt att definiera geostängsel och sedan testa om en punkt befinner sig innanför eller utanför geostängslet.

## Definiera ett geostängsel

Geostängsel definieras med GeoJSON, precis som punkterna som lades till på kartan i förra lektionen. I det här fallet är det, i stället för att vara en `FeatureCollection` med `Point` värden, en `FeatureCollection` som innehåller en `Polygon`.

```json
{
   "type": "FeatureCollection",
   "features": [
     {
       "type": "Feature",
       "geometry": {
         "type": "Polygon",
         "coordinates": [
           [
             [
               -122.13393688201903,
               47.63829579223815
             ],
             [
               -122.13389128446579,
               47.63782047131512
             ],
             [
               -122.13240802288054,
               47.63783312249837
             ],
             [
               -122.13238388299942,
               47.63829037035086
             ],
             [
               -122.13393688201903,
               47.63829579223815
             ]
           ]
         ]
       },
       "properties": {
         "geometryId": "1"
       }
     }
   ]
}
```

Varje punkt i polygonen definieras som ett par med longitud och latitud i en array, och punkterna ligger i en array som anges som `coordinates`I en `Point` från förra lektionen var `coordinates` en array med två värden, latitud och longitud, för en `Polygon` är det en array med arrayer som innehåller två värden: longitud och latitud.

> 💁 Kom ihåg att GeoJSON använder `longitude, latitude` för punkter, inte `latitude, longitude`

Arrayen med polygonens koordinater har alltid ett element mer än antalet punkter i polygonen. Det sista elementet är detsamma som det första och sluter polygonen. En rektangel har till exempel fem punkter.

![En rektangel med koordinater](../../../../../translated_images/sv/polygon-points.302193da381cb415.webp)

I bilden ovan finns en rektangel. Polygonens koordinater börjar uppe till vänster vid 47,-122, går sedan åt höger till 47,-121, därefter nedåt till 46,-121, sedan åt höger till 46,-122 och till sist upp till startpunkten 47,-122. Polygonen har därmed fem punkter: uppe till vänster, uppe till höger, nere till höger, nere till vänster och sedan uppe till vänster igen för att sluta polygonen.

✅ Testa att skapa en GeoJSON-polygon runt ditt hem eller din skola. Använd ett verktyg som [GeoJSON.io](https://geojson.io/).

### Uppgift – definiera ett geostängsel

Om du vill använda ett geostängsel i Azure Maps måste det först laddas upp till ditt Azure Maps-konto. När det har laddats upp får du ett unikt ID som du kan använda för att testa en punkt mot geostängslet. Om du vill ladda upp geostängsel till Azure Maps måste du använda Maps webb-API. Du kan anropa Azure Maps webb-API med ett verktyg som heter [curl](https://curl.se).

> 🎓 Curl är ett kommandoradsverktyg för att göra anrop till webbadresser

1. Om du använder Linux, macOS eller en nyare version av Windows 10 har du troligen redan curl installerat. Kör följande kommando i terminalen eller kommandotolken för att kontrollera:

    ```sh
    curl --version
    ```

    Om du inte ser versionsinformation för curl måste du installera det från [nedladdningssidan för curl](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. Skapa en GeoJSON-fil som innehåller en polygon. Du ska testa den med GPS-sensorn, så skapa en polygon runt din aktuella plats. Du kan antingen skapa en manuellt genom att redigera GeoJSON-exemplet ovan eller använda ett verktyg som [GeoJSON.io](https://geojson.io/).

    GeoJSON-filen måste innehålla en `FeatureCollection`, som innehåller en `Feature` med en `geometry` av typen `Polygon`.

    Du **MÅSTE** också lägga till ett `properties` element på samma nivå som `geometry` elementet, och det måste innehålla en `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    Om du använder [GeoJSON.io](https://geojson.io/)måste du manuellt lägga till det här objektet i det tomma `properties` elementet, antingen efter att du har laddat ned JSON-filen eller i JSON-redigeraren i appen.

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. Spara filen som `geofence.json`och gå till platsen där den har sparats i terminalen eller konsolen.

1. Kör följande curl-kommando för att skapa geostängslet:

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    Ersätt `<subscription_key>` i URL:en med API-nyckeln för ditt Azure Maps-konto.

    The URL is used to upload map data via the `https://atlas.microsoft.com/mapData/upload` API. The call includes an `api-version` parameter to specify which Azure Maps API to use, this is to allow the API to change over time but maintain backwards compatibility. The data format that is uploaded is set to `geojson`.

    This will run the POST request to the upload API and return a list of response headers which includes a header called `location`

    ```output
    content-type: application/json
    location: https://us.atlas.microsoft.com/mapData/operations/1560ced6-3a80-46f2-84b2-5b1531820eab?api-version=1.0
    x-ms-azuremaps-region: West US 2
    x-content-type-options: nosniff
    strict-transport-security: max-age=31536000; includeSubDomains
    x-cache: CONFIG_NOCACHE
    date: Sat, 22 May 2021 21:34:57 GMT
    content-length: 0
    ```

    > 🎓 När du anropar en webbadress kan du skicka parametrar med anropet genom att lägga till en `?` följd av nyckel-värde-par som `key=value`, och separera nyckel-värde-paren med ett `&`.

1. Azure Maps behandlar inte detta omedelbart, så du måste kontrollera om uppladdningsbegäran har slutförts genom att använda URL:en som anges i `location` -huvudet. Gör en GET-begäran till den här adressen för att se statusen. Du måste lägga till din prenumerationsnyckel i slutet av `location` URL:en genom att lägga till `&subscription-key=<subscription_key>` i slutet och ersätta `<subscription_key>` med API-nyckeln för ditt Azure Maps-konto. Kör följande kommando:

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    Ersätt `<location>` med värdet från `location` -huvudet och `<subscription_key>` med API-nyckeln för ditt Azure Maps-konto.

1. Kontrollera värdet för `status` i svaret. Om det inte är `Succeeded`väntar du en minut och försöker igen.

1. När statusen är `Succeeded`tittar du på `resourceLocation` i svaret. Det innehåller information om det unika ID:t (som kallas UDID) för GeoJSON-objektet. UDID:t är värdet efter `metadata/`och inkluderar inte `api-version`. Om till exempel `resourceLocation` var:

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    skulle UDID:t vara `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## Testa punkter mot ett geostängsel

När polygonen har laddats upp till Azure Maps kan du testa en punkt för att se om den befinner sig innanför eller utanför geostängslet. Det gör du genom att göra en begäran till webb-API:t och skicka med geostängslets UDID samt latitud och longitud för punkten som ska testas.

När du gör den här begäran kan du också skicka med ett värde som kallas `searchBuffer`. Det talar om för Maps API hur noggrant resultatet ska vara. GPS är inte helt exakt, och ibland kan positioner avvika med flera meter eller mer. Standardsökradien är 50 m, men du kan ange värden mellan 0 och 500 m.

När API-anropet returnerar resultat är en del av resultatet ett `distance` som mäts till den närmaste punkten på geostängslets kant. Värdet är positivt om punkten befinner sig utanför geostängslet och negativt om den befinner sig innanför. Om avståndet är mindre än sökradien returneras det faktiska avståndet i meter. Annars är värdet 999 eller -999. 999 betyder att punkten är utanför geostängslet med mer än sökradien, och -999 betyder att den är innanför geostängslet med mer än sökradien.

![Ett geostängsel med en sökradie på 50 m runt omkring](../../../../../translated_images/sv/search-buffer-and-distance.e6a79af3898183c7.webp)

I bilden ovan har geostängslet en sökradie på 50 m.

* En punkt i mitten av geostängslet, långt innanför sökradien, har avståndet **-999**
* En punkt långt utanför sökradien har avståndet **999**
* En punkt innanför geostängslet och inom sökradien, 6 m från geostängslet, har avståndet **6 m**
* En punkt utanför geostängslet men inom sökradien, 39 m från geostängslet, har avståndet **39 m**

Det är viktigt att känna till avståndet till geostängslets kant och väga in annan information, till exempel andra GPS-avläsningar, hastighet och vägdata, när du fattar beslut utifrån ett fordons position.

Tänk dig till exempel att GPS-avläsningar visar att ett fordon körde längs en väg som går intill ett geostängsel. Om ett enstaka GPS-värde är felaktigt och placerar fordonet innanför geostängslet, trots att det inte finns någon väg för fordon att ta sig dit, kan värdet ignoreras.

![En GPS-spårning som visar ett fordon som passerar Microsofts campus på väg 520, med GPS-avläsningar längs vägen förutom en på campusområdet, innanför ett geostaket](../../../../../translated_images/sv/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

På bilden ovan finns ett geostaket över en del av Microsofts campus. Den röda linjen visar en lastbil som kör längs väg 520, och cirklarna visar GPS-avläsningarna. De flesta är korrekta och ligger längs väg 520, men en felaktig avläsning ligger innanför geostaketet. Den avläsningen kan inte stämma – det finns inga vägar som lastbilen plötsligt skulle kunna svänga av från väg 520 in på campusområdet och sedan tillbaka till väg 520. Koden som kontrollerar geostaketet måste ta hänsyn till de föregående avläsningarna innan den agerar på resultatet av geostaketstestet.

✅ Vilka ytterligare data skulle du behöva kontrollera för att avgöra om en GPS-avläsning kan anses vara korrekt?

### Uppgift – testa punkter mot ett geostaket

1. Börja med att skapa URL:en för web API-förfrågan. Formatet är:

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    Ersätt `<subscription_key>` med API-nyckeln för ditt Azure Maps-konto.

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. Använd curl för att skicka en GET-förfrågan till den här URL:en:

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 Om du får svarskoden `BadRequest`, med felet:
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > saknar din GeoJSON `properties` avsnittet med `geometryId`. Du måste korrigera din GeoJSON och sedan upprepa stegen ovan för att ladda upp den igen och få ett nytt UDID.

1. Svaret innehåller en lista över `geometries`, en för varje polygon som definierats i GeoJSON-filen som användes för att skapa geostaketet. Varje geometri har tre fält av intresse, `distance`, `nearestLat` och `nearestLon`.

    ```output
    {
        "geometries": [
            {
                "deviceId": "gps-sensor",
                "udId": "7c3776eb-da87-4c52-ae83-caadf980323a",
                "geometryId": "1",
                "distance": 999.0,
                "nearestLat": 47.645875,
                "nearestLon": -122.142713
            }
        ],
        "expiredGeofenceGeometryId": [],
        "invalidPeriodGeofenceGeometryId": []
    }
    ```

    * `nearestLat` och `nearestLon` är latituden och longituden för en punkt på kanten av geostaketet som ligger närmast platsen som testas.

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. Upprepa detta flera gånger med platser både innanför och utanför geostaketet.

## Använd geostaket från serverlös kod

Nu kan du lägga till en ny utlösare i din Functions-app för att testa IoT Hub GPS-händelsedata mot geostaketet.

### Konsumentgrupper

Som du kanske minns från tidigare lektioner kan IoT Hub spela upp händelser som har tagits emot av hubben men inte bearbetats. Men vad händer om flera utlösare ansluter? Hur vet den vilken utlösare som har bearbetat vilka händelser?

Svaret är att den inte kan det! I stället kan du definiera flera separata anslutningar för att läsa händelser, och var och en kan hantera återuppspelningen av olästa meddelanden. Dessa kallas *konsumentgrupper*. När du ansluter till slutpunkten kan du ange vilken konsumentgrupp du vill ansluta till. Varje komponent i programmet ansluter till en annan konsumentgrupp

![En IoT Hub med tre konsumentgrupper som distribuerar samma meddelanden till tre olika Functions-appar](../../../../../translated_images/sv/consumer-groups.a3262e26fc27ba20.webp)

I teorin kan upp till fem program ansluta till varje konsumentgrupp, och de får alla meddelanden när de anländer. Det är en rekommenderad metod att låta endast ett program komma åt varje konsumentgrupp för att undvika att meddelanden bearbetas flera gånger och för att säkerställa att alla köade meddelanden bearbetas korrekt vid omstart. Om du till exempel startade din Functions-app lokalt samtidigt som den kördes i molnet skulle båda bearbeta meddelanden, vilket skulle leda till dubbletter av blobar i lagringskontot.

Om du granskar `function.json` -filen för IoT Hub-utlösaren som du skapade i en tidigare lektion ser du konsumentgruppen i avsnittet för event hub-utlösarens bindning:

```json
"consumerGroup": "$Default"
```

När du skapar en IoT Hub får du `$Default` konsumentgrupp skapad som standard. Om du vill lägga till ytterligare en utlösare kan du göra det med en ny konsumentgrupp.

> 💁 I den här lektionen använder du en annan funktion för att testa geostaketet än den som används för att lagra GPS-data. Syftet är att visa hur du använder konsumentgrupper och separerar koden för att göra den enklare att läsa och förstå. I ett produktionsprogram finns det många sätt att utforma detta på – du kan placera båda i en funktion, använda en utlösare på lagringskontot för att köra en funktion som kontrollerar geostaketet eller använda flera funktioner. Det finns inget ”rätt sätt”; det beror på resten av programmet och dina behov.

### Uppgift – skapa en ny konsumentgrupp

1. Kör följande kommando för att skapa en ny konsumentgrupp med namnet `geofence` för din IoT Hub:

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    Ersätt `<hub_name>` med namnet du använde för din IoT Hub.

1. Om du vill se alla konsumentgrupper för en IoT Hub kör du följande kommando:

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    Ersätt `<hub_name>` med namnet du använde för din IoT Hub. Detta listar alla konsumentgrupper.

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 När du körde IoT Hub-händelseövervakaren i en tidigare lektion anslöt den till `$Default` konsumentgruppen. Därför kan du inte köra händelseövervakaren och en händelseutlösare samtidigt. Om du vill köra båda kan du använda andra konsumentgrupper för alla dina funktionsappar och behålla `$Default` för händelseövervakaren.

### Uppgift – skapa en ny IoT Hub-utlösare

1. Lägg till en ny IoT Hub-händelseutlösare i din `gps-trigger` Functions-app som du skapade i en tidigare lektion. Ge den här funktionen namnet `geofence-trigger`.

    > ⚠️ Du kan läsa [instruktionerna för att skapa en IoT Hub-händelseutlösare från projekt 2, lektion 5 om du behöver hjälp](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. Konfigurera IoT Hub-anslutningssträngen i `function.json` -filen. Värdet för `local.settings.json` delas av alla utlösare i Function-appen.

1. Uppdatera värdet för `consumerGroup` i `function.json` -filen så att den refererar till den nya `geofence` konsumentgruppen:

    ```json
    "consumerGroup": "geofence"
    ```

1. Du måste använda prenumerationsnyckeln för ditt Azure Maps-konto i den här utlösaren, så lägg till en ny post i `local.settings.json` -filen med namnet `MAPS_KEY`.

1. Kör Functions-appen för att säkerställa att den ansluter och bearbetar meddelanden. Även `iot-hub-trigger` från den tidigare lektionen körs och laddar upp blobar till lagringen.

    > För att undvika dubbletter av GPS-avläsningar i bloblagringen kan du stoppa Functions-appen som körs i molnet. Gör det med följande kommando:
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Ersätt `<functions_app_name>` med namnet du använde för din Functions-app.
    >
    > Du kan starta den igen senare med följande kommando:
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Ersätt `<functions_app_name>` med namnet du använde för din Functions-app.

### Uppgift – testa geostaketet från utlösaren

Tidigare i den här lektionen använde du curl för att fråga ett geostaket och se om en punkt låg innanför eller utanför det. Du kan göra en liknande webbförfrågan inifrån utlösaren.

1. Om du vill fråga geostaketet behöver du dess UDID. Lägg till en ny post i `local.settings.json` -filen med namnet `GEOFENCE_UDID` och ange det här värdet.

1. Öppna `__init__.py` -filen från den nya `geofence-trigger` utlösaren.

1. Lägg till följande import överst i filen:

    ```python
    import json
    import os
    import requests
    ```

    Paketet `requests` gör det möjligt att anropa web API:er. Azure Maps har inget Python SDK, så du måste anropa web API:er för att använda tjänsten från Python-kod.

1. Lägg till följande två rader i början av metoden `main` för att hämta Maps-prenumerationsnyckeln:

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. Lägg till följande kod i `for event in events` -loopen för att hämta latituden och longituden från varje händelse:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    Den här koden omvandlar JSON-data från händelseinnehållet till en ordbok och hämtar sedan `lat` och `lon` från fältet `gps` .

1. När du använder `requests`kan du, i stället för att bygga upp en lång URL som du gjorde med curl, använda endast URL-delen och skicka parametrarna som en ordbok. Lägg till följande kod för att definiera URL:en som ska anropas och konfigurera parametrarna:

    ```python
    url = 'https://atlas.microsoft.com/spatial/geofence/json'

    params = {
        'api-version': 1.0,
        'deviceId': 'gps-sensor',
        'subscription-key': maps_key,
        'udid' : geofence_udid,
        'lat' : lat,
        'lon' : lon
    }
    ```

    Objekten i `params` -ordboken motsvarar nyckel-värde-paren som du använde när du anropade web API:et via curl.

1. Lägg till följande kodrader för att anropa web API:et:

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    Detta anropar URL:en med parametrarna och hämtar ett svarsobjekt.

1. Lägg till följande kod nedanför:

    ```python
    distance = response_body['geometries'][0]['distance']

    if distance == 999:
        logging.info('Point is outside geofence')
    elif distance > 0:
        logging.info(f'Point is just outside geofence by a distance of {distance}m')
    elif distance == -999:
        logging.info(f'Point is inside geofence')
    else:
        logging.info(f'Point is just inside geofence by a distance of {distance}m')
    ```

    Den här koden förutsätter att det finns en geometri och hämtar avståndet från den geometrin. Sedan loggar den olika meddelanden beroende på avståndet.

1. Kör den här koden. I loggutdata ser du om GPS-koordinaterna ligger innanför eller utanför geostaketet, samt ett avstånd om punkten ligger inom 50 m. Prova koden med olika geostaket utifrån platsen för din GPS-sensor och testa att flytta sensorn (till exempel genom att koppla den till en mobiltelefons Wi-Fi-nätverk, eller genom att använda andra koordinater på den virtuella IoT-enheten) för att se hur resultatet ändras.

1. När du är redo distribuerar du den här koden till din Functions-app i molnet. Glöm inte att distribuera de nya programinställningarna.

    > ⚠️ Du kan läsa [instruktionerna för att ladda upp programinställningar från projekt 2, lektion 5 om du behöver hjälp](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ Du kan läsa [instruktionerna för att distribuera din Functions-app från projekt 2, lektion 5 om du behöver hjälp](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 Du hittar den här koden i mappen [code/functions](../../../../../3-transport/lessons/4-geofences/code/functions) .

---

## 🚀 Utmaning

I den här lektionen lade du till ett geostaket med en GeoJSON-fil som innehöll en enda polygon. Du kan ladda upp flera polygoner samtidigt, så länge de har olika `geometryId` värden i avsnittet `properties` .

Prova att ladda upp en GeoJSON-fil med flera polygoner och ändra koden så att den hittar vilken polygon GPS-koordinaterna ligger närmast eller innanför.

## Kunskapstest efter lektionen

[Kunskapstest efter lektionen](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## Repetition och självstudier

* Läs mer om geostaket och några av användningsområdena på [Wikipedias sida om geostaket](https://en.wikipedia.org/wiki/Geo-fence).
* Läs mer om Azure Maps API för geostaket i [dokumentationen om Get Geofence i Azure Maps Spatial på Microsoft](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* Läs mer om konsumentgrupper i [dokumentationen om funktioner och terminologi för händelsekonsumenter i Azure Event Hubs på Microsoft Learn](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## Uppgift

[Skicka aviseringar med Twilio](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Ansvarsfriskrivning**:
Detta dokument har översatts med hjälp av AI-översättningstjänsten [Co-op Translator](https://github.com/Azure/co-op-translator). Även om vi strävar efter noggrannhet, var vänlig notera att automatiska översättningar kan innehålla fel eller brister. Det ursprungliga dokumentet på dess modersmål bör betraktas som den auktoritativa källan. För kritisk information rekommenderas professionell mänsklig översättning. Vi ansvarar inte för några missförstånd eller feltolkningar som uppstår till följd av användningen av denna översättning.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->