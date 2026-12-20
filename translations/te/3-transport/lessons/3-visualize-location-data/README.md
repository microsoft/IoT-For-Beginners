# స్థాన డేటాను దృశ్యరూపంలో చూపించండి

![ఈ పాఠం యొక్క స్కెచ్‌నోట్ అవలోకనం](../../../../../translated_images/te/lesson-13.a259db1485021be7.webp)

> స్కెచ్‌నోట్ రూపొందించినవారు [నిత్య నరసింహన్](https://github.com/nitya). పెద్ద రూపంలో చూడటానికి చిత్రంపై క్లిక్ చేయండి.

ఈ వీడియోలో Azure Maps with IoT గురించి అవలోకనం ఉంది. ఈ పాఠంలో ఈ సేవ గురించి తెలుసుకుంటారు.

[![Azure Maps - Microsoft Azure ఎంటర్‌ప్రైజ్ స్థాన ప్లాట్‌ఫారమ్](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 వీడియోను చూడటానికి పై చిత్రంపై క్లిక్ చేయండి

## పాఠానికి ముందు క్విజ్

[పాఠానికి ముందు క్విజ్](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## పరిచయం

గత పాఠంలో, మీ సెన్సర్‌ల నుంచి GPS డేటాను సర్వర్‌లెస్ కోడ్‌ను ఉపయోగించి క్లౌడ్‌లోని స్టోరేజ్ కంటెయినర్‌లో ఎలా భద్రపరచాలో నేర్చుకున్నారు. ఇప్పుడు Azure మ్యాప్‌లో ఆ పాయింట్లను దృశ్యరూపంలో ఎలా చూపించాలో తెలుసుకుంటారు. వెబ్ పేజీలో మ్యాప్‌ను ఎలా సృష్టించాలో, GeoJSON డేటా ఫార్మాట్ గురించి, అలాగే క్యాప్చర్ చేసిన అన్ని GPS పాయింట్లను మీ మ్యాప్‌లో చూపించడానికి దాన్ని ఎలా ఉపయోగించాలో నేర్చుకుంటారు.

ఈ పాఠంలో మనం వీటిని కవర్ చేస్తాం:

* [డేటా విజువలైజేషన్ అంటే ఏమిటి](#what-is-data-visualization)
* [మ్యాప్ సేవలు](#map-services)
* [Azure Maps వనరును సృష్టించడం](#create-an-azure-maps-resource)
* [వెబ్ పేజీలో మ్యాప్‌ను చూపించడం](#show-a-map-on-a-web-page)
* [GeoJSON ఫార్మాట్](#the-geojson-format)
* [GeoJSON ఉపయోగించి మ్యాప్‌లో GPS డేటాను చూపించడం](#plot-gps-data-on-a-map-using-geojson)

> 💁 ఈ పాఠంలో కొద్దిపాటి HTML మరియు JavaScript ఉంటాయి. HTML మరియు JavaScript ఉపయోగించి వెబ్ అభివృద్ధి గురించి మరింత తెలుసుకోవాలనుకుంటే, దీన్ని చూడండి [ప్రారంభకుల కోసం వెబ్ అభివృద్ధి](https://github.com/microsoft/Web-Dev-For-Beginners).

## డేటా విజువలైజేషన్ అంటే ఏమిటి

పేరులోనే ఉన్నట్లుగా, డేటా విజువలైజేషన్ అంటే మనుషులు సులభంగా అర్థం చేసుకునే విధంగా డేటాను దృశ్యరూపంలో చూపించడం. ఇది సాధారణంగా చార్ట్‌లు, గ్రాఫ్‌లతో ముడిపడి ఉంటుంది. అయితే డేటాను మెరుగ్గా అర్థం చేసుకోవడమే కాకుండా, నిర్ణయాలు తీసుకోవడంలోనూ మనుషులకు సహాయపడేలా దాన్ని చిత్రరూపంలో చూపించే ఏ విధానమైనా డేటా విజువలైజేషనే.

ఒక సరళమైన ఉదాహరణ తీసుకుందాం — వ్యవసాయ ప్రాజెక్టులో, నేల తేమ వివరాలను మీరు సేకరించారు. 2021 జూన్ 1న ప్రతి గంటకు సేకరించిన నేల తేమ డేటా పట్టిక ఇలా ఉండవచ్చు:

| తేదీ             | రీడింగ్ |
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

మనిషిగా, ఈ డేటాను అర్థం చేసుకోవడం కష్టంగా ఉండవచ్చు. దానికి అర్థం లేకుండా సంఖ్యలతో నిండిన గోడలా ఉంటుంది. ఈ డేటాను దృశ్యరూపంలో చూపించడానికి మొదటి దశగా, దీన్ని లైన్ చార్ట్‌లో చూపించవచ్చు:

![పై డేటాకు సంబంధించిన లైన్ చార్ట్](../../../../../translated_images/te/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

450 నేల తేమ రీడింగ్ వద్ద ఆటోమేటెడ్ నీటిపారుదల వ్యవస్థ ఎప్పుడు ప్రారంభమైందో సూచించే రేఖను జోడించడం ద్వారా దీన్ని మరింత మెరుగుపరచవచ్చు:

![450 వద్ద రేఖతో కూడిన నేల తేమ లైన్ చార్ట్](../../../../../translated_images/te/chart-soil-moisture-relay.fbb391236d34a64d.webp)

ఈ చార్ట్ నేల తేమ స్థాయిలు ఏమిటో, అలాగే నీటిపారుదల వ్యవస్థ ప్రారంభమైన పాయింట్లేవో వెంటనే చూపిస్తుంది.

డేటాను దృశ్యరూపంలో చూపించడానికి చార్ట్‌లు మాత్రమే సాధనం కాదు. వాతావరణాన్ని ట్రాక్ చేసే IoT పరికరాలకు, వాతావరణ పరిస్థితులను చిహ్నాల ద్వారా చూపించే వెబ్ యాప్‌లు లేదా మొబైల్ యాప్‌లు ఉండవచ్చు. ఉదాహరణకు, మేఘావృతమైన రోజులకు మేఘం చిహ్నం, వర్షం పడే రోజులకు వర్షమేఘం చిహ్నం వంటివి. డేటాను దృశ్యరూపంలో చూపించడానికి అనేక మార్గాలు ఉన్నాయి; వాటిలో కొన్ని గంభీరమైనవి, మరికొన్ని వినోదాత్మకమైనవి.

✅ మీరు డేటాను దృశ్యరూపంలో చూపించిన విధానాల గురించి ఆలోచించండి. ఏ పద్ధతులు అత్యంత స్పష్టంగా ఉన్నాయి, అలాగే వేగంగా నిర్ణయాలు తీసుకోవడానికి మీకు సహాయపడ్డాయి?

ఉత్తమ విజువలైజేషన్‌లు మనుషులు త్వరగా నిర్ణయాలు తీసుకోవడానికి సహాయపడతాయి. ఉదాహరణకు, పారిశ్రామిక యంత్రాల నుంచి వచ్చే అన్ని రకాల రీడింగ్‌లను చూపించే గేజ్‌లతో నిండిన గోడను అర్థం చేసుకోవడం కష్టం. కానీ ఏదైనా తప్పు జరిగినప్పుడు ఎరుపు లైటు మెరుస్తుంటే, మనిషి నిర్ణయం తీసుకోగలడు. కొన్నిసార్లు ఉత్తమ విజువలైజేషన్ మెరుస్తున్న లైటే!

GPS డేటాతో పనిచేసేటప్పుడు, దాన్ని మ్యాప్‌లో చూపించడం అత్యంత స్పష్టమైన విజువలైజేషన్ కావచ్చు. ఉదాహరణకు, డెలివరీ ట్రక్కులను చూపించే మ్యాప్, ట్రక్కులు ఎప్పుడు వస్తాయో ప్రాసెసింగ్ ప్లాంట్‌లోని కార్మికులకు తెలియజేయగలదు. ఈ మ్యాప్‌లో ట్రక్కుల ప్రస్తుత స్థానాల చిత్రాలే కాకుండా, ట్రక్కులో ఉన్న వస్తువుల వివరాలూ ఉంటే, ప్లాంట్‌లోని కార్మికులు తగిన ప్రణాళిక వేసుకోవచ్చు — దగ్గరలో రిఫ్రిజిరేటెడ్ ట్రక్కు ఉందని వారు చూస్తే, ఫ్రిజ్‌లో స్థలం సిద్ధం చేసుకోవాలని వారికి తెలుస్తుంది.

## మ్యాప్ సేవలు

మ్యాప్‌లతో పనిచేయడం ఆసక్తికరమైన అనుభవం. Bing Maps, Leaflet, Open Street Maps, Google Maps వంటి అనేక ఎంపికలు ఉన్నాయి. ఈ పాఠంలో, మీరు వీటి గురించి నేర్చుకుంటారు [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) మరియు అవి మీ GPS డేటాను ఎలా చూపించగలవో తెలుసుకుంటారు.

![Azure Maps లోగో](../../../../../translated_images/te/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps అనేది “వెబ్, మొబైల్ అప్లికేషన్‌లకు భౌగోళిక సందర్భాన్ని అందించేందుకు తాజా మ్యాపింగ్ డేటాను ఉపయోగించే భౌగోళిక-స్థాన సేవలు, SDKల సమాహారం.” సిఫార్సు చేసిన ట్రాఫిక్ మార్గాలను అందించడం, ట్రాఫిక్ సంఘటనల గురించి సమాచారం ఇవ్వడం, భవనాల లోపలి మార్గనిర్దేశం, శోధన సదుపాయాలు, ఎత్తు సమాచారం, వాతావరణ సేవలు ఇంకా మరిన్ని పనులు చేయగల అందమైన, ఇంటరాక్టివ్ మ్యాప్‌లను రూపొందించడానికి డెవలపర్‌లకు సాధనాలు అందించబడతాయి.

✅ కొన్ని [మ్యాపింగ్ కోడ్ నమూనాలతో](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

మీరు మ్యాప్‌లను ఖాళీ కాన్వాస్‌లుగా, టైల్స్‌గా, ఉపగ్రహ చిత్రాలుగా, రహదారులను వాటిపై చూపించే ఉపగ్రహ చిత్రాలుగా, వివిధ రకాల గ్రేస్కేల్ మ్యాప్‌లుగా, ఎత్తును చూపించే షేడెడ్ రిలీఫ్ మ్యాప్‌లుగా, రాత్రి వీక్షణ మ్యాప్‌లుగా, అధిక కాంట్రాస్ట్ మ్యాప్‌లుగా చూపించవచ్చు. వాటిని [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn)తో అనుసంధానించడం ద్వారా మీ మ్యాప్‌లలో నిజ-సమయ నవీకరణలను పొందవచ్చు. పించ్, డ్రాగ్, క్లిక్ వంటి ఈవెంట్‌లకు మ్యాప్ స్పందించేలా వివిధ నియంత్రణలను ప్రారంభించి, దాని ప్రవర్తనను, రూపాన్ని నియంత్రించవచ్చు. మ్యాప్ రూపాన్ని నియంత్రించడానికి, బుడగలు, రేఖలు, బహుభుజాలు, హీట్ మ్యాప్‌లు ఇంకా మరిన్ని అంశాలను కలిగిన లేయర్‌లను జోడించవచ్చు. మీరు అమలు చేసే మ్యాప్ శైలి, మీరు ఎంచుకున్న SDKపై ఆధారపడి ఉంటుంది.

మీరు Azure Maps APIలను దీని [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest)ను ఉపయోగించి, దీని [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)ను ఉపయోగించి, లేదా మొబైల్ యాప్‌ను రూపొందిస్తుంటే దీని [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

ఈ పాఠంలో, మ్యాప్‌ను గీయడానికి, మీ సెన్సర్ GPS స్థానాల మార్గాన్ని చూపించడానికి వెబ్ SDKను ఉపయోగిస్తారు.

## Azure Maps వనరును సృష్టించడం

మీ మొదటి దశ Azure Maps ఖాతాను సృష్టించడం.

### పని - Azure Maps వనరును సృష్టించండి

1. మీ టెర్మినల్ లేదా కమాండ్ ప్రాంప్ట్ నుంచి కింది కమాండ్‌ను అమలు చేసి, మీ `gps-sensor` రిసోర్స్ గ్రూప్‌లో Azure Maps వనరును సృష్టించండి:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    ఇది ఈ పేరుతో Azure Maps వనరును సృష్టిస్తుంది `gps-sensor`. ఉపయోగిస్తున్న టైర్ `S1`, ఇది అనేక ఫీచర్‌లను కలిగి ఉండే చెల్లింపు టైర్. అయితే, ఉచితంగా ఉపయోగించుకోవడానికి ఉదారమైన సంఖ్యలో కాల్‌లు ఇందులో ఉన్నాయి.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. మ్యాప్స్ వనరు కోసం మీకు API కీ అవసరం. ఈ కీని పొందడానికి కింది కమాండ్‌ను ఉపయోగించండి:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    దీని `PrimaryKey` విలువను కాపీ చేసుకోండి.

## వెబ్ పేజీలో మ్యాప్‌ను చూపించడం

ఇప్పుడు మీరు తదుపరి దశకు వెళ్లి, మీ మ్యాప్‌ను వెబ్ పేజీలో చూపించవచ్చు. మనం ఒకే `html` ఫైల్‌ను మీ చిన్న వెబ్ యాప్ కోసం ఉపయోగిస్తాం; అయితే, ప్రొడక్షన్ లేదా బృంద వాతావరణంలో మీ వెబ్ యాప్‌లో సాధారణంగా మరిన్ని భాగాలు ఉంటాయని గుర్తుంచుకోండి!

### పని - వెబ్ పేజీలో మ్యాప్‌ను చూపించండి

1. మీ స్థానిక కంప్యూటర్‌లో ఎక్కడైనా ఒక ఫోల్డర్‌లో index.html అనే ఫైల్‌ను సృష్టించండి. మ్యాప్‌ను ఉంచడానికి HTML మార్కప్‌ను జోడించండి:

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

    మ్యాప్ ఇది `myMap` `div`లో లోడ్ అవుతుంది. కొన్ని స్టైల్‌లు దాన్ని పేజీ వెడల్పు, ఎత్తు అంతటా విస్తరించేలా చేస్తాయి.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. ప్రారంభ `<head>` ట్యాగ్ కింద, మ్యాప్ ప్రదర్శనను నియంత్రించడానికి బాహ్య స్టైల్ షీట్‌ను, అలాగే దాని ప్రవర్తనను నిర్వహించడానికి Web SDK నుంచి బాహ్య స్క్రిప్ట్‌ను జోడించండి:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    ఈ స్టైల్ షీట్‌లో మ్యాప్ ఎలా కనిపించాలో తెలిపే సెట్టింగ్‌లు ఉంటాయి; స్క్రిప్ట్ ఫైల్‌లో మ్యాప్‌ను లోడ్ చేసే కోడ్ ఉంటుంది. ఈ కోడ్‌ను జోడించడం, C++ హెడర్ ఫైళ్లను చేర్చడం లేదా Python మాడ్యూళ్లను దిగుమతి చేసుకోవడం లాంటిదే.

1. ఆ స్క్రిప్ట్ కింద, మ్యాప్‌ను ప్రారంభించడానికి స్క్రిప్ట్ బ్లాక్‌ను జోడించండి.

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

    దీనిని భర్తీ చేయండి `<subscription_key>` మీ Azure Maps ఖాతా API కీతో.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/te/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 వెబ్ యాప్‌లతో స్థానికంగా పనిచేయడానికి మెరుగైన మార్గం [http-server](https://www.npmjs.com/package/http-server)ను ఇన్‌స్టాల్ చేయడం. ఈ సాధనాన్ని ఉపయోగించడానికి ముందు మీకు [node.js](https://nodejs.org/) మరియు [npm](https://www.npmjs.com/) ఇన్‌స్టాల్ చేసి ఉండాలి. ఆ సాధనాలు ఇన్‌స్టాల్ అయిన తర్వాత, మీ `index.html` ఫైల్ ఉన్న స్థానానికి వెళ్లి, `http-server`అని టైప్ చేయవచ్చు. వెబ్ యాప్ స్థానిక వెబ్‌సర్వర్‌లో తెరుచుకుంటుంది [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## GeoJSON ఫార్మాట్

ఇప్పుడు మీ వెబ్ యాప్ సిద్ధంగా ఉండి, అందులో మ్యాప్ కనిపిస్తోంది. తర్వాత, మీ స్టోరేజ్ ఖాతా నుంచి GPS డేటాను తీసి, మ్యాప్‌పై మార్కర్ల లేయర్‌లో చూపించాలి. అది చేయడానికి ముందు, Azure Mapsకు అవసరమైన [GeoJSON](https://wikipedia.org/wiki/GeoJSON) ఫార్మాట్‌ను చూద్దాం.

[GeoJSON](https://geojson.org/) అనేది భౌగోళిక-నిర్దిష్ట డేటాను నిర్వహించడానికి ప్రత్యేక ఫార్మాటింగ్‌తో రూపొందించిన ఓపెన్ స్టాండర్డ్ JSON స్పెసిఫికేషన్. నమూనా డేటాను ఉపయోగించి పరీక్షించడం ద్వారా దీని గురించి తెలుసుకోవచ్చు; ఇందుకు [geojson.io](https://geojson.io)ను ఉపయోగించండి. GeoJSON ఫైళ్లలో లోపాలను గుర్తించడానికి కూడా ఇది ఉపయోగకరమైన సాధనం.

నమూనా GeoJSON డేటా ఇలా ఉంటుంది:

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

డేటా అమరికలో ప్రత్యేకంగా గమనించాల్సింది, అది ఒక `Feature` లోపల `FeatureCollection`ఆ ఆబ్జెక్ట్‌లో `geometry` తో కూడిన `coordinates` అక్షాంశం, రేఖాంశాలను సూచిస్తుంది.

✅ మీ geoJSONను రూపొందించేటప్పుడు, క్రమంపై శ్రద్ధ వహించండి `latitude` మరియు `longitude` ఆబ్జెక్ట్‌లో; లేదంటే మీ పాయింట్లు ఉండాల్సిన చోట కనిపించవు! GeoJSON పాయింట్ల కోసం డేటాను ఈ క్రమంలో ఆశిస్తుంది `lon,lat` పాయింట్ల కోసం, దీనికి బదులుగా `lat,lon`.

`Geometry` వివిధ రకాలుగా ఉండవచ్చు. ఉదాహరణకు, ఒకే పాయింట్ లేదా బహుభుజం కావచ్చు. ఈ ఉదాహరణలో, రేఖాంశం, అక్షాంశం అనే రెండు కోఆర్డినేట్‌లు పేర్కొన్న ఒక పాయింట్ ఉంది.

✅ Azure Maps ప్రామాణిక GeoJSONతో పాటు కొన్ని [మెరుగుపరచిన ఫీచర్‌లకు](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) మద్దతు ఇస్తుంది. వీటిలో వృత్తాలు, ఇతర జ్యామితీయ ఆకృతులను గీయగల సామర్థ్యం కూడా ఉంది.

## GeoJSON ఉపయోగించి మ్యాప్‌లో GPS డేటాను చూపించడం

మునుపటి పాఠంలో మీరు రూపొందించిన స్టోరేజ్ నుంచి డేటాను పొందడానికి ఇప్పుడు సిద్ధంగా ఉన్నారు. గుర్తుంచుకోవడానికి, ఆ డేటా బ్లాబ్ స్టోరేజ్‌లో అనేక ఫైళ్లుగా నిల్వ ఉంది. కాబట్టి మీరు ఆ ఫైళ్లను తిరిగి పొంది, Azure Maps డేటాను ఉపయోగించగలిగేలా వాటిని పార్స్ చేయాలి.

### పని - వెబ్ పేజీ నుంచి యాక్సెస్ చేయడానికి స్టోరేజ్‌ను కాన్ఫిగర్ చేయండి

మీ నిల్వ నుంచి డేటాను పొందడానికి అభ్యర్థన చేసినప్పుడు, మీ బ్రౌజర్ కన్సోల్‌లో లోపాలు కనిపించడం చూసి మీరు ఆశ్చర్యపోవచ్చు. ఎందుకంటే మీరు అనుమతులు సెట్ చేయాలి [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) ఈ నిల్వపై, బాహ్య వెబ్ యాప్‌లు దాని డేటాను చదవడానికి వీలుగా.

> 🎓 CORS అంటే "Cross-Origin Resource Sharing". భద్రతా కారణాల వల్ల సాధారణంగా దీన్ని Azureలో స్పష్టంగా సెట్ చేయాలి. మీరు ఊహించని సైట్‌లు మీ డేటాను యాక్సెస్ చేయకుండా ఇది నిరోధిస్తుంది.

1. CORSను ప్రారంభించడానికి కింది ఆదేశాన్ని అమలు చేయండి:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    దీన్ని `<storage_name>` మీ నిల్వ ఖాతా పేరుతో భర్తీ చేయండి. దీన్ని `<key1>` మీ నిల్వ ఖాతా కీతో భర్తీ చేయండి.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### పని - నిల్వ నుంచి GPS డేటాను లోడ్ చేయండి

1. మొత్తం విషయాన్ని భర్తీ చేయండి `init` ఫంక్షన్‌ను కింది కోడ్‌తో:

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

    దీన్ని `<storage_name>` మీ నిల్వ ఖాతా పేరుతో భర్తీ చేయండి. దీన్ని `<subscription_key>` మీ Azure Maps ఖాతా API కీతో భర్తీ చేయండి.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. జోడించండి `loadJSON` ఫంక్షన్‌ను మీ స్క్రిప్ట్ బ్లాక్‌లో, కింది దాని తర్వాత `init` ఫంక్షన్:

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

    ఈ ఫంక్షన్‌ను fetch రొటీన్ పిలిచి, JSON డేటాను పరిశీలించి, దాన్ని GeoJSONలో రేఖాంశం మరియు అక్షాంశ నిర్దేశాంకాలుగా చదవగలిగేలా మారుస్తుంది.
    పార్స్ చేసిన తర్వాత, డేటాను GeoJSONలో భాగంగా సెట్ చేస్తారు `Feature`. మ్యాప్ ప్రారంభమై, మీ డేటా సూచిస్తున్న మార్గం చుట్టూ చిన్న బుడగలు కనిపిస్తాయి:

1. మీ బ్రౌజర్‌లో HTML పేజీని లోడ్ చేయండి. అది మ్యాప్‌ను లోడ్ చేసి, ఆపై నిల్వ నుంచి మొత్తం GPS డేటాను లోడ్ చేసి మ్యాప్‌పై చూపిస్తుంది.

    ![సియాటిల్ సమీపంలోని సెయింట్ ఎడ్వర్డ్ స్టేట్ పార్క్ మ్యాప్; పార్క్ అంచుల చుట్టూ మార్గాన్ని చూపించే వృత్తాలు](../../../../../translated_images/te/map-path.896832e72dc696ff.webp)

> 💁 మీరు ఈ కోడ్‌ను ఈ [కోడ్](../../../../../3-transport/lessons/3-visualize-location-data/code) ఫోల్డర్‌లో కనుగొనవచ్చు.

---

## 🚀 సవాలు

మ్యాప్‌లో స్థిరమైన డేటాను మార్కర్‌లుగా చూపించడం బాగుంటుంది. టైమ్‌స్టాంప్ ఉన్న JSON ఫైళ్లను ఉపయోగించి, యానిమేషన్ జోడించి, కాలక్రమేణా మార్కర్‌ల మార్గాన్ని చూపేలా ఈ వెబ్ యాప్‌ను మెరుగుపరచగలరా? మ్యాప్‌లలో యానిమేషన్ ఉపయోగించే [కొన్ని ఉదాహరణలు](https://azuremapscodesamples.azurewebsites.net/) ఇక్కడ ఉన్నాయి.

## పాఠం అనంతర క్విజ్

[పాఠం అనంతర క్విజ్](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## పునశ్చరణ మరియు స్వీయ అధ్యయనం

IoT పరికరాలతో పనిచేయడానికి Azure Maps ప్రత్యేకంగా ఉపయోగకరంగా ఉంటుంది.

* వీటిలో కొన్ని వినియోగాల గురించి [Microsoft డాక్స్‌లోని Azure Maps డాక్యుమెంటేషన్](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* దీనితో మ్యాప్‌ల తయారీ మరియు మార్గసూచికలపై మీ జ్ఞానాన్ని పెంపొందించుకోండి [Microsoft Learnలో Azure Mapsతో మీ మొదటి మార్గాన్వేషణ యాప్‌ను రూపొందించండి అనే స్వీయ-మార్గదర్శక అభ్యాస మాడ్యూల్](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## అసైన్‌మెంట్

[మీ యాప్‌ను డిప్లాయ్ చేయండి](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**అస్వీకరణ**:
ఈ పత్రం AI అనువాద సేవ [Co-op Translator](https://github.com/Azure/co-op-translator) ఉపయోగించి అనువదించబడింది. మేము ఖచ్చితత్వానికి ప్రయత్నిస్తున్నప్పటికీ, ఆటోమేటెడ్ అనువాదాలు తప్పులు లేదా అసమగ్రతలను కలిగి ఉండవచ్చు. దాని స్వదేశ భాషలో ఉన్న అసలు పత్రాన్ని అధికారం కలిగిన మూలంగా పరిగణించాలి. కీలకమైన సమాచారం కోసం, ప్రొఫెషనల్ మానవ అనువాదాన్ని సిఫారసు చేస్తాము. ఈ అనువాదం ఉపయోగం వల్ల కలిగే ఏవైనా అపార్థాలు లేదా తప్పుదారులు కోసం మేము బాధ్యత వహించము.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->