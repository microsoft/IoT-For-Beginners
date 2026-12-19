# មើលឃើញទិន្នន័យទីតាំង

![ទិដ្ឋភាពសង្ខេបនៃមេរៀននេះជារូបគំនូរកត់ចំណាំ](../../../../../translated_images/km/lesson-13.a259db1485021be7.webp)

> រូបគំនូរកត់ចំណាំដោយ [Nitya Narasimhan](https://github.com/nitya)។ ចុចលើរូបភាពដើម្បីមើលទំហំធំជាងនេះ។

វីដេអូនេះផ្ដល់ទិដ្ឋភាពទូទៅអំពី Azure Maps ជាមួយ IoT ដែលជាសេវាកម្មមួយដែលនឹងត្រូវបានសិក្សាក្នុងមេរៀននេះ។

[![Azure Maps - វេទិកាទីតាំងសហគ្រាសរបស់ Microsoft Azure](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 ចុចលើរូបភាពខាងលើដើម្បីមើលវីដេអូ

## កម្រងសំណួរមុនចាប់ផ្ដើមមេរៀន

[កម្រងសំណួរមុនចាប់ផ្ដើមមេរៀន](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## សេចក្ដីផ្ដើម

ក្នុងមេរៀនមុន អ្នកបានរៀនពីរបៀបយកទិន្នន័យ GPS ពីឧបករណ៍ចាប់សញ្ញារបស់អ្នក ហើយរក្សាទុកវាទៅក្នុងកុងតឺន័រផ្ទុកទិន្នន័យលើ cloud ដោយប្រើកូដ serverless។ ឥឡូវនេះ អ្នកនឹងស្វែងយល់ពីរបៀបបង្ហាញចំណុចទាំងនោះនៅលើផែនទី Azure។ អ្នកនឹងរៀនបង្កើតផែនទីនៅលើទំព័របណ្ដាញ ស្វែងយល់អំពីទម្រង់ទិន្នន័យ GeoJSON និងរបៀបប្រើវាដើម្បីដាក់ចំណុច GPS ទាំងអស់ដែលបានប្រមូលនៅលើផែនទីរបស់អ្នក។

ក្នុងមេរៀននេះ យើងនឹងរៀនអំពី៖

* [តើការមើលឃើញទិន្នន័យជាអ្វី](#what-is-data-visualization)
* [សេវាកម្មផែនទី](#map-services)
* [បង្កើតធនធាន Azure Maps](#create-an-azure-maps-resource)
* [បង្ហាញផែនទីនៅលើទំព័របណ្ដាញ](#show-a-map-on-a-web-page)
* [ទម្រង់ GeoJSON](#the-geojson-format)
* [ដាក់ទីតាំងទិន្នន័យ GPS នៅលើផែនទីដោយប្រើ GeoJSON](#plot-gps-data-on-a-map-using-geojson)

> 💁 មេរៀននេះនឹងប្រើ HTML និង JavaScript បន្តិចបន្តួច។ ប្រសិនបើអ្នកចង់ស្វែងយល់បន្ថែមអំពីការអភិវឌ្ឍបណ្ដាញដោយប្រើ HTML និង JavaScript សូមមើល [ការអភិវឌ្ឍបណ្ដាញសម្រាប់អ្នកចាប់ផ្ដើមដំបូង](https://github.com/microsoft/Web-Dev-For-Beginners).

## តើការមើលឃើញទិន្នន័យជាអ្វី

ដូចដែលឈ្មោះបានបង្ហាញ ការមើលឃើញទិន្នន័យគឺជាការបង្ហាញទិន្នន័យតាមរបៀបដែលធ្វើឱ្យមនុស្សងាយយល់។ ជាទូទៅ វាត្រូវបានភ្ជាប់ជាមួយតារាង និងក្រាប ប៉ុន្តែវាអាចជាវិធីណាមួយនៃការតំណាងទិន្នន័យជារូបភាព ដើម្បីជួយមនុស្សមិនត្រឹមតែយល់ទិន្នន័យបានកាន់តែច្បាស់ប៉ុណ្ណោះទេ ថែមទាំងជួយពួកគេធ្វើការសម្រេចចិត្តផងដែរ។

ឧទាហរណ៍សាមញ្ញមួយ៖ នៅក្នុងគម្រោងកសិដ្ឋាន អ្នកបានប្រមូលការវាស់កម្រិតសំណើមដី។ តារាងទិន្នន័យសំណើមដីដែលប្រមូលរៀងរាល់ម៉ោង នៅថ្ងៃទី 1 ខែមិថុនា ឆ្នាំ 2021 អាចមានរូបរាងដូចខាងក្រោម៖

| កាលបរិច្ឆេទ             | តម្លៃវាស់ |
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

ក្នុងនាមជាមនុស្ស ការយល់ដឹងអំពីទិន្នន័យនោះអាចជាការលំបាក។ វាជាជួរលេខជាច្រើនដែលគ្មានអត្ថន័យ។ ជំហានដំបូងក្នុងការមើលឃើញទិន្នន័យនេះ គឺបង្ហាញវាជាក្រាបបន្ទាត់៖

![ក្រាបបន្ទាត់នៃទិន្នន័យខាងលើ](../../../../../translated_images/km/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

អាចធ្វើឱ្យវាកាន់តែប្រសើរឡើងដោយបន្ថែមបន្ទាត់បង្ហាញថាពេលណាប្រព័ន្ធស្រោចទឹកស្វ័យប្រវត្តិត្រូវបានបើក នៅពេលតម្លៃសំណើមដីឡើងដល់ 450៖

![ក្រាបបន្ទាត់នៃសំណើមដីដែលមានបន្ទាត់នៅតម្លៃ 450](../../../../../translated_images/km/chart-soil-moisture-relay.fbb391236d34a64d.webp)

ក្រាបនេះបង្ហាញយ៉ាងឆាប់រហ័ស មិនត្រឹមតែកម្រិតសំណើមដីប៉ុណ្ណោះទេ ថែមទាំងចំណុចដែលប្រព័ន្ធស្រោចទឹកត្រូវបានបើកផងដែរ។

ក្រាបមិនមែនជាឧបករណ៍តែមួយគត់សម្រាប់មើលឃើញទិន្នន័យទេ។ ឧបករណ៍ IoT ដែលតាមដានអាកាសធាតុអាចមានកម្មវិធីបណ្ដាញ ឬកម្មវិធីទូរសព្ទដែលបង្ហាញស្ថានភាពអាកាសធាតុដោយប្រើនិមិត្តសញ្ញា ដូចជារូបពពកសម្រាប់ថ្ងៃមានពពក រូបពពកភ្លៀងសម្រាប់ថ្ងៃមានភ្លៀង និងផ្សេងៗទៀត។ មានវិធីជាច្រើនណាស់សម្រាប់មើលឃើញទិន្នន័យ ដោយខ្លះមានលក្ខណៈផ្លូវការ ហើយខ្លះទៀតសប្បាយៗ។

✅ គិតអំពីវិធីដែលអ្នកធ្លាប់ឃើញការបង្ហាញទិន្នន័យ។ តើវិធីណាខ្លះច្បាស់បំផុត និងអនុញ្ញាតឱ្យអ្នកធ្វើការសម្រេចចិត្តបានលឿនបំផុត?

ការបង្ហាញទិន្នន័យដ៏ល្អបំផុតជួយឱ្យមនុស្សធ្វើការសម្រេចចិត្តបានយ៉ាងរហ័ស។ ឧទាហរណ៍ ការមានផ្ទាំងរង្វាស់ជាច្រើនបង្ហាញតម្លៃគ្រប់ប្រភេទពីម៉ាស៊ីនឧស្សាហកម្ម គឺពិបាកក្នុងការពិនិត្យមើល ប៉ុន្តែភ្លើងក្រហមភ្លឹបភ្លែតនៅពេលមានបញ្ហា អាចជួយឱ្យមនុស្សធ្វើការសម្រេចចិត្តបាន។ ពេលខ្លះ ការបង្ហាញទិន្នន័យដ៏ល្អបំផុតគឺភ្លើងភ្លឹបភ្លែត!

នៅពេលធ្វើការជាមួយទិន្នន័យ GPS ការដាក់វានៅលើផែនទីអាចជាវិធីបង្ហាញដែលច្បាស់បំផុត។ ឧទាហរណ៍ ផែនទីបង្ហាញរថយន្តដឹកជញ្ជូនអាចជួយបុគ្គលិកនៅរោងចក្រកែច្នៃឱ្យដឹងថារថយន្តនឹងមកដល់ពេលណា។ ប្រសិនបើផែនទីនេះមិនត្រឹមតែបង្ហាញរូបរថយន្តនៅទីតាំងបច្ចុប្បន្នប៉ុណ្ណោះទេ ប៉ុន្តែថែមទាំងបង្ហាញព័ត៌មានអំពីទំនិញនៅក្នុងរថយន្តផង នោះបុគ្គលិកនៅរោងចក្រអាចរៀបចំផែនការបានសមស្រប។ ប្រសិនបើពួកគេឃើញរថយន្តដឹកទំនិញត្រជាក់នៅក្បែរនោះ ពួកគេនឹងដឹងថាត្រូវរៀបចំកន្លែងក្នុងទូទឹកកក។

## សេវាកម្មផែនទី

ការធ្វើការជាមួយផែនទីគឺជាកិច្ចការគួរឱ្យចាប់អារម្មណ៍ ហើយមានផែនទីជាច្រើនឱ្យជ្រើសរើស ដូចជា Bing Maps, Leaflet, Open Street Maps និង Google Maps។ ក្នុងមេរៀននេះ អ្នកនឹងសិក្សាអំពី [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) និងរបៀបដែលវាអាចបង្ហាញទិន្នន័យ GPS របស់អ្នក។

![និមិត្តសញ្ញា Azure Maps](../../../../../translated_images/km/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps គឺជា «បណ្ដុំសេវាកម្ម និង SDKs ភូមិសាស្ត្រដែលប្រើទិន្នន័យផែនទីថ្មីៗ ដើម្បីផ្ដល់បរិបទភូមិសាស្ត្រដល់កម្មវិធីបណ្ដាញ និងទូរសព្ទ»។ អ្នកអភិវឌ្ឍន៍ទទួលបានឧបករណ៍សម្រាប់បង្កើតផែនទីអន្តរកម្មដ៏ស្រស់ស្អាត ដែលអាចធ្វើកិច្ចការដូចជា ផ្ដល់ផ្លូវចរាចរណ៍ដែលបានណែនាំ ផ្ដល់ព័ត៌មានអំពីឧប្បត្តិហេតុចរាចរណ៍ ការរុករកក្នុងអគារ សមត្ថភាពស្វែងរក ព័ត៌មានកម្ពស់ សេវាកម្មអាកាសធាតុ និងច្រើនទៀត។

✅ សាកល្បងប្រើ [ឧទាហរណ៍កូដផែនទី](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

អ្នកអាចបង្ហាញផែនទីជាផ្ទៃទទេ ជាផ្ទាំងរូបភាព ផ្ទាំងរូបភាពផ្កាយរណប រូបភាពផ្កាយរណបដែលមានផ្លូវបង្ហាញពីលើ ផែនទីស្រមោលប្រផេះប្រភេទផ្សេងៗ ផែនទីដែលមានស្រមោលបង្ហាញកម្ពស់ ផែនទីទិដ្ឋភាពពេលយប់ និងផែនទីដែលមានកម្រិតពណ៌ផ្ទុយគ្នាខ្លាំង។ អ្នកអាចទទួលបានបច្ចុប្បន្នភាពពេលវេលាជាក់ស្ដែងនៅលើផែនទីរបស់អ្នក ដោយរួមបញ្ចូលវាជាមួយ [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn)។ អ្នកអាចគ្រប់គ្រងឥរិយាបថ និងរូបរាងរបស់ផែនទី ដោយបើកការគ្រប់គ្រងផ្សេងៗ ដើម្បីឱ្យផែនទីឆ្លើយតបទៅនឹងព្រឹត្តិការណ៍ ដូចជាការបង្រួមម្រាមដៃ ការអូស និងការចុច។ ដើម្បីគ្រប់គ្រងរូបរាងផែនទី អ្នកអាចបន្ថែមស្រទាប់ដែលមានរង្វង់ប៉ោង បន្ទាត់ ពហុកោណ ផែនទីកម្ដៅ និងច្រើនទៀត។ រចនាប័ទ្មផែនទីដែលអ្នកអនុវត្ត អាស្រ័យលើ SDK ដែលអ្នកជ្រើសរើស។

អ្នកអាចចូលប្រើ Azure Maps APIs ដោយប្រើ [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest)របស់វា [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)របស់វា ឬប្រសិនបើអ្នកកំពុងបង្កើតកម្មវិធីទូរសព្ទ អ្នកអាចប្រើ [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

ក្នុងមេរៀននេះ អ្នកនឹងប្រើ web SDK ដើម្បីគូរផែនទី និងបង្ហាញផ្លូវទីតាំង GPS របស់ឧបករណ៍ចាប់សញ្ញារបស់អ្នក។

## បង្កើតធនធាន Azure Maps

ជំហានដំបូងរបស់អ្នកគឺបង្កើតគណនី Azure Maps។

### កិច្ចការ - បង្កើតធនធាន Azure Maps

1. ដំណើរការពាក្យបញ្ជាខាងក្រោមពី Terminal ឬ Command Prompt របស់អ្នក ដើម្បីបង្កើតធនធាន Azure Maps នៅក្នុង `gps-sensor` ក្រុមធនធានរបស់អ្នក៖

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    វានឹងបង្កើតធនធាន Azure Maps មួយដែលមានឈ្មោះ `gps-sensor`។ កម្រិតដែលកំពុងប្រើគឺ `S1`ដែលជាកម្រិតមានថ្លៃសេវា និងរួមបញ្ចូលមុខងារជាច្រើន ប៉ុន្តែផ្ដល់ចំនួនការហៅប្រើប្រាស់ឥតគិតថ្លៃយ៉ាងច្រើន។

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. អ្នកត្រូវការសោ API សម្រាប់ធនធានផែនទី។ ប្រើពាក្យបញ្ជាខាងក្រោមដើម្បីយកសោនេះ៖

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    ចម្លង `PrimaryKey` តម្លៃ។

## បង្ហាញផែនទីនៅលើទំព័របណ្ដាញ

ឥឡូវនេះ អ្នកអាចបន្តទៅជំហានបន្ទាប់ គឺបង្ហាញផែនទីរបស់អ្នកនៅលើទំព័របណ្ដាញ។ យើងនឹងប្រើតែមួយ `html` ឯកសារសម្រាប់កម្មវិធីបណ្ដាញតូចរបស់អ្នក។ សូមចងចាំថា នៅក្នុងបរិយាកាសផលិតកម្ម ឬការងារជាក្រុម កម្មវិធីបណ្ដាញរបស់អ្នកទំនងជាមានសមាសធាតុជាច្រើនទៀត!

### កិច្ចការ - បង្ហាញផែនទីនៅលើទំព័របណ្ដាញ

1. បង្កើតឯកសារមួយឈ្មោះ index.html នៅក្នុងថតណាមួយលើកុំព្យូទ័ររបស់អ្នក។ បន្ថែម HTML markup ដើម្បីផ្ទុកផែនទី៖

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

    ផែនទីនឹងផ្ទុកនៅក្នុង `myMap` `div`។ រចនាប័ទ្មមួយចំនួនអនុញ្ញាតឱ្យវាលាតសន្ធឹងពេញទទឹង និងកម្ពស់ទំព័រ។

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. នៅក្រោមស្លាកបើក `<head>` បន្ថែមសន្លឹករចនាប័ទ្មខាងក្រៅដើម្បីគ្រប់គ្រងការបង្ហាញផែនទី និងស្គ្រីបខាងក្រៅពី Web SDK ដើម្បីគ្រប់គ្រងឥរិយាបថរបស់វា៖

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    សន្លឹករចនាប័ទ្មនេះមានការកំណត់អំពីរូបរាងផែនទី ហើយឯកសារស្គ្រីបមានកូដសម្រាប់ផ្ទុកផែនទី។ ការបន្ថែមកូដនេះស្រដៀងនឹងការបញ្ចូលឯកសារបឋមកថា C++ ឬការនាំចូលម៉ូឌុល Python។

1. នៅក្រោមស្គ្រីបនោះ បន្ថែមប្លុកស្គ្រីបមួយដើម្បីបើកដំណើរការផែនទី។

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

    ជំនួស `<subscription_key>` ដោយសោ API សម្រាប់គណនី Azure Maps របស់អ្នក។

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/km/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 វិធីប្រសើរជាងសម្រាប់ធ្វើការជាមួយកម្មវិធីបណ្ដាញនៅលើម៉ាស៊ីនផ្ទាល់ខ្លួន គឺដំឡើង [http-server](https://www.npmjs.com/package/http-server)។ អ្នកត្រូវការ [node.js](https://nodejs.org/) និង [npm](https://www.npmjs.com/) ដែលបានដំឡើងមុនពេលប្រើឧបករណ៍នេះ។ បន្ទាប់ពីដំឡើងឧបករណ៍ទាំងនោះរួច អ្នកអាចចូលទៅទីតាំងរបស់ `index.html` ឯកសារ ហើយវាយ `http-server`។ កម្មវិធីបណ្ដាញនឹងបើកនៅលើ webserver ក្នុងម៉ាស៊ីនផ្ទាល់ខ្លួនរបស់អ្នក [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## ទម្រង់ GeoJSON

ឥឡូវនេះ អ្នកបានរៀបចំកម្មវិធីបណ្ដាញរបស់អ្នករួចរាល់ ហើយផែនទីកំពុងបង្ហាញ។ អ្នកត្រូវស្រង់ទិន្នន័យ GPS ពីគណនីផ្ទុកទិន្នន័យរបស់អ្នក ហើយបង្ហាញវាក្នុងស្រទាប់សញ្ញាសម្គាល់នៅលើផែនទី។ មុននឹងធ្វើដូច្នោះ សូមមើលទម្រង់ [GeoJSON](https://wikipedia.org/wiki/GeoJSON) ដែល Azure Maps តម្រូវឱ្យប្រើ។

[GeoJSON](https://geojson.org/) គឺជាការកំណត់បច្ចេកទេស JSON ស្តង់ដារបើកចំហ ដែលមានទម្រង់ពិសេសសម្រាប់ដោះស្រាយទិន្នន័យជាក់លាក់ខាងភូមិសាស្ត្រ។ អ្នកអាចស្វែងយល់អំពីវា ដោយសាកល្បងទិន្នន័យគំរូតាមរយៈ [geojson.io](https://geojson.io)ដែលក៏ជាឧបករណ៍មានប្រយោជន៍សម្រាប់បំបាត់កំហុសឯកសារ GeoJSON ផងដែរ។

ទិន្នន័យ GeoJSON គំរូមានរូបរាងដូចខាងក្រោម៖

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

ចំណុចដែលគួរយកចិត្តទុកដាក់ជាពិសេស គឺរបៀបដាក់ទិន្នន័យជាស្រទាប់ៗជា `Feature` នៅក្នុង `FeatureCollection`។ នៅក្នុងវត្ថុនោះ អ្នកអាចរកឃើញ `geometry` ជាមួយនឹង `coordinates` ដែលបញ្ជាក់រយៈទទឹង និងរយៈបណ្ដោយ។

✅ នៅពេលបង្កើត geoJSON របស់អ្នក សូមយកចិត្តទុកដាក់លើលំដាប់របស់ `latitude` និង `longitude` នៅក្នុងវត្ថុ បើមិនដូច្នោះទេ ចំណុចរបស់អ្នកនឹងមិនបង្ហាញនៅទីតាំងត្រឹមត្រូវទេ! GeoJSON តម្រូវឱ្យទិន្នន័យមានលំដាប់ `lon,lat` សម្រាប់ចំណុច មិនមែន `lat,lon`.

`Geometry` អាចមានប្រភេទផ្សេងៗ ដូចជាចំណុចតែមួយ ឬពហុកោណ។ ក្នុងឧទាហរណ៍នេះ វាជាចំណុចដែលបានបញ្ជាក់កូអរដោនេពីរ គឺរយៈបណ្ដោយ និងរយៈទទឹង។

✅ Azure Maps គាំទ្រ GeoJSON ស្តង់ដារ ព្រមទាំងមុខងារ [បន្ថែម](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) មួយចំនួន ដូចជាសមត្ថភាពគូររង្វង់ និងរាងធរណីមាត្រផ្សេងទៀត។

## ដាក់ទីតាំងទិន្នន័យ GPS នៅលើផែនទីដោយប្រើ GeoJSON

ឥឡូវនេះ អ្នកត្រៀមខ្លួនរួចរាល់ដើម្បីប្រើប្រាស់ទិន្នន័យពីឃ្លាំងផ្ទុកទិន្នន័យដែលអ្នកបានបង្កើតក្នុងមេរៀនមុន។ សូមរំលឹកថា ទិន្នន័យនេះត្រូវបានរក្សាទុកជាឯកសារជាច្រើនក្នុង blob storage ដូច្នេះអ្នកត្រូវទាញយកឯកសារទាំងនោះ ហើយញែកទិន្នន័យចេញ ដើម្បីឱ្យ Azure Maps អាចប្រើប្រាស់វាបាន។

### កិច្ចការ - កំណត់រចនាសម្ព័ន្ធការចូលប្រើឃ្លាំងផ្ទុកទិន្នន័យពីទំព័របណ្ដាញ

ប្រសិនបើអ្នកហៅទៅកាន់ឃ្លាំងផ្ទុករបស់អ្នកដើម្បីទាញយកទិន្នន័យ អ្នកប្រហែលជាភ្ញាក់ផ្អើលពេលឃើញមានកំហុសកើតឡើងនៅក្នុងកុងសូលកម្មវិធីរុករករបស់អ្នក។ នោះដោយសារតែអ្នកត្រូវកំណត់សិទ្ធិសម្រាប់ [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) នៅលើឃ្លាំងផ្ទុកនេះ ដើម្បីអនុញ្ញាតឱ្យកម្មវិធីគេហទំព័រខាងក្រៅអាចអានទិន្នន័យរបស់វាបាន។

> 🎓 CORS ជាអក្សរកាត់សម្រាប់ «ការចែករំលែកធនធានឆ្លងប្រភព» ហើយជាធម្មតាត្រូវកំណត់ឱ្យបានច្បាស់លាស់នៅក្នុង Azure ដោយសារហេតុផលសុវត្ថិភាព។ វារារាំងគេហទំព័រដែលអ្នកមិនរំពឹងទុក មិនឱ្យចូលប្រើទិន្នន័យរបស់អ្នកបាន។

1. ដំណើរការពាក្យបញ្ជាខាងក្រោម ដើម្បីបើក CORS៖

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    ជំនួស `<storage_name>` ដោយឈ្មោះគណនីឃ្លាំងផ្ទុករបស់អ្នក។ ជំនួស `<key1>` ដោយសោគណនីសម្រាប់គណនីឃ្លាំងផ្ទុករបស់អ្នក។

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### កិច្ចការ - ផ្ទុកទិន្នន័យ GPS ពីឃ្លាំងផ្ទុក

1. ជំនួសមាតិកាទាំងមូលនៃ `init` អនុគមន៍ដោយប្រើកូដខាងក្រោម៖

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

    ជំនួស `<storage_name>` ដោយឈ្មោះគណនីឃ្លាំងផ្ទុករបស់អ្នក។ ជំនួស `<subscription_key>` ដោយសោ API សម្រាប់គណនី Azure Maps របស់អ្នក។

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. បន្ថែមអនុគមន៍ `loadJSON` ទៅក្នុងប្លុកស្គ្រីបរបស់អ្នក នៅខាងក្រោមអនុគមន៍ `init` ៖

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

    អនុគមន៍នេះត្រូវបានហៅដោយដំណើរការ fetch ដើម្បីញែកទិន្នន័យ JSON និងបម្លែងវាទៅជាកូអរដោនេរយៈបណ្ដោយ និងរយៈទទឹងក្នុងទម្រង់ geoJSON ដែលអាចអានបាន។
    បន្ទាប់ពីញែករួច ទិន្នន័យត្រូវបានកំណត់ជាផ្នែកមួយនៃ geoJSON `Feature`. បន្ទាប់មក ផែនទីនឹងត្រូវបានចាប់ផ្ដើម ហើយរង្វង់តូចៗនឹងបង្ហាញនៅជុំវិញផ្លូវដែលទិន្នន័យរបស់អ្នកគូសបង្ហាញ៖

1. បើកទំព័រ HTML នៅក្នុងកម្មវិធីរុករករបស់អ្នក។ វានឹងផ្ទុកផែនទី បន្ទាប់មកផ្ទុកទិន្នន័យ GPS ទាំងអស់ពីឃ្លាំងផ្ទុក ហើយគូសវាបង្ហាញលើផែនទី។

    ![ផែនទីឧទ្យាន Saint Edward State Park នៅជិតទីក្រុង Seattle ដែលមានរង្វង់បង្ហាញផ្លូវជុំវិញគែមឧទ្យាន](../../../../../translated_images/km/map-path.896832e72dc696ff.webp)

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុងថត [កូដ](../../../../../3-transport/lessons/3-visualize-location-data/code) .

---

## 🚀 បញ្ហាប្រកួតប្រជែង

ការបង្ហាញទិន្នន័យឋិតិវន្តជាសញ្ញាសម្គាល់នៅលើផែនទីគឺល្អមែនទែន។ តើអ្នកអាចបង្កើនសមត្ថភាពកម្មវិធីគេហទំព័រនេះ ដោយបន្ថែមចលនា និងបង្ហាញផ្លូវរបស់សញ្ញាសម្គាល់តាមពេលវេលា ដោយប្រើឯកសារ json ដែលមានត្រាពេលវេលាបានទេ? ខាងក្រោមនេះជា [ឧទាហរណ៍ខ្លះៗ](https://azuremapscodesamples.azurewebsites.net/) អំពីការប្រើចលនានៅក្នុងផែនទី។

## កម្រងសំណួរក្រោយមេរៀន

[កម្រងសំណួរក្រោយមេរៀន](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## ពិនិត្យឡើងវិញ និងសិក្សាដោយខ្លួនឯង

Azure Maps មានប្រយោជន៍ជាពិសេសសម្រាប់ការធ្វើការជាមួយឧបករណ៍ IoT។

* ស្រាវជ្រាវអំពីការប្រើប្រាស់មួយចំនួននៅក្នុង [ឯកសារ Azure Maps នៅលើ Microsoft docs](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* ពង្រឹងចំណេះដឹងរបស់អ្នកអំពីការបង្កើតផែនទី និងចំណុចផ្លូវ ដោយប្រើ [ម៉ូឌុលសិក្សាដោយខ្លួនឯង «បង្កើតកម្មវិធីស្វែងរកផ្លូវដំបូងរបស់អ្នកជាមួយ Azure Maps» នៅលើ Microsoft Learn](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## កិច្ចការដាក់ជូន

[ដាក់ឱ្យប្រើប្រាស់កម្មវិធីរបស់អ្នក](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->