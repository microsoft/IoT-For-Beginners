# ផ្ទេរតក្កវិជ្ជាកម្មវិធីរបស់អ្នកទៅកាន់ពពក

![ទិដ្ឋភាពសង្ខេបនៃមេរៀននេះជារូបគំនូរកំណត់ចំណាំ](../../../../../translated_images/km/lesson-9.dfe99c8e891f48e1.webp)

> គំនូរកំណត់ចំណាំដោយ [Nitya Narasimhan](https://github.com/nitya). ចុចលើរូបភាពដើម្បីមើលទំហំធំជាងនេះ។


មេរៀននេះត្រូវបានបង្រៀនជាផ្នែកមួយនៃ [ស៊េរីគម្រោង IoT for Beginners គម្រោងទី 2 - កសិកម្មឌីជីថល](https://youtube.com/playlist?list=PLmsFUfdnGr3yCutmcVg6eAUEfsGiFXgcx) ពី [Microsoft Reactor](https://developer.microsoft.com/reactor/?WT.mc_id=academic-17441-jabenn).

[![គ្រប់គ្រងឧបករណ៍ IoT របស់អ្នកដោយប្រើកូដ serverless](https://img.youtube.com/vi/VVZDcs5u1_I/0.jpg)](https://youtu.be/VVZDcs5u1_I)

## សំណួរមុនមេរៀន

[សំណួរមុនមេរៀន](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/17)

## សេចក្តីផ្តើម

ក្នុងមេរៀនមុន អ្នកបានរៀនពីរបៀបភ្ជាប់ការតាមដានសំណើមដីរបស់រុក្ខជាតិ និងការគ្រប់គ្រងរ៉េឡេទៅកាន់សេវា IoT ដែលផ្អែកលើពពក។ ជំហានបន្ទាប់គឺផ្លាស់ទីកូដម៉ាស៊ីនមេដែលគ្រប់គ្រងពេលវេលារបស់រ៉េឡេទៅកាន់ពពក។ ក្នុងមេរៀននេះ អ្នកនឹងរៀនពីរបៀបធ្វើដូចនេះដោយប្រើមុខងារ serverless។

ក្នុងមេរៀននេះ យើងនឹងសិក្សាអំពី៖

* [តើ serverless ជាអ្វី?](#what-is-serverless)
* [បង្កើតកម្មវិធី serverless](#create-a-serverless-application)
* [បង្កើតកេះព្រឹត្តិការណ៍ IoT Hub](#create-an-iot-hub-event-trigger)
* [ផ្ញើសំណើ direct method ពីកូដ serverless](#send-direct-method-requests-from-serverless-code)
* [ដាក់ពង្រាយកូដ serverless របស់អ្នកទៅកាន់ពពក](#deploy-your-serverless-code-to-the-cloud)

## តើ serverless ជាអ្វី?

Serverless ឬការគណនា serverless គឺជាការបង្កើតប្លុកកូដតូចៗដែលដំណើរការនៅក្នុងពពក ដើម្បីឆ្លើយតបទៅនឹងព្រឹត្តិការណ៍ផ្សេងៗ។ នៅពេលព្រឹត្តិការណ៍កើតឡើង កូដរបស់អ្នកនឹងដំណើរការ ហើយទទួលបានទិន្នន័យអំពីព្រឹត្តិការណ៍នោះ។ ព្រឹត្តិការណ៍ទាំងនេះអាចមកពីអ្វីៗជាច្រើន រួមមានសំណើគេហទំព័រ សារដែលបានដាក់ក្នុងជួរ ការផ្លាស់ប្តូរទិន្នន័យក្នុងមូលដ្ឋានទិន្នន័យ ឬសារដែលឧបករណ៍ IoT ផ្ញើទៅកាន់សេវា IoT។

![ព្រឹត្តិការណ៍ត្រូវបានផ្ញើពីសេវា IoT ទៅកាន់សេវា serverless ហើយត្រូវបានដំណើរការទាំងអស់ក្នុងពេលតែមួយដោយមុខងារច្រើនដែលកំពុងដំណើរការ](../../../../../translated_images/km/iot-messages-to-serverless.0194da1cc0732bb7.webp)

> 💁 ប្រសិនបើអ្នកធ្លាប់ប្រើ database triggers អ្នកអាចគិតថាវាដូចគ្នា គឺកូដត្រូវបានកេះដោយព្រឹត្តិការណ៍ ដូចជាការបញ្ចូលជួរដេកមួយ។

![នៅពេលមានព្រឹត្តិការណ៍ជាច្រើនត្រូវបានផ្ញើក្នុងពេលតែមួយ សេវា serverless នឹងពង្រីកសមត្ថភាព ដើម្បីដំណើរការព្រឹត្តិការណ៍ទាំងអស់ក្នុងពេលតែមួយ](../../../../../translated_images/km/serverless-scaling.f8c769adf0413fd1.webp)

កូដរបស់អ្នកដំណើរការតែនៅពេលព្រឹត្តិការណ៍កើតឡើងប៉ុណ្ណោះ ហើយគ្មានអ្វីរក្សាកូដរបស់អ្នកឱ្យដំណើរការនៅពេលផ្សេងទៀតទេ។ ព្រឹត្តិការណ៍កើតឡើង កូដរបស់អ្នកត្រូវបានផ្ទុក និងដំណើរការ។ ដូច្នេះ serverless អាចពង្រីកសមត្ថភាពបានយ៉ាងងាយស្រួល៖ ប្រសិនបើមានព្រឹត្តិការណ៍ជាច្រើនកើតឡើងក្នុងពេលតែមួយ អ្នកផ្តល់សេវាពពកអាចដំណើរការមុខងាររបស់អ្នកចំនួនប៉ុន្មានដងក៏បានតាមតម្រូវការ ក្នុងពេលតែមួយ ដោយប្រើម៉ាស៊ីនមេណាមួយដែលមាន។ គុណវិបត្តិគឺ ប្រសិនបើអ្នកត្រូវការចែករំលែកព័ត៌មានរវាងព្រឹត្តិការណ៍ អ្នកត្រូវរក្សាទុកវានៅកន្លែងណាមួយ ដូចជាមូលដ្ឋានទិន្នន័យ ជាជាងរក្សាទុកវាក្នុងអង្គចងចាំ។

កូដរបស់អ្នកត្រូវបានសរសេរជាមុខងារដែលទទួលព័ត៌មានលម្អិតអំពីព្រឹត្តិការណ៍ជាប៉ារ៉ាម៉ែត្រ។ អ្នកអាចប្រើភាសាសរសេរកម្មវិធីជាច្រើនប្រភេទ ដើម្បីសរសេរមុខងារ serverless ទាំងនេះ។

> 🎓 Serverless ក៏ត្រូវបានហៅថា Functions as a service (FaaS) ដែរ ព្រោះកេះព្រឹត្តិការណ៍នីមួយៗត្រូវបានអនុវត្តជាមុខងារក្នុងកូដ។

ទោះបីជាឈ្មោះបញ្ជាក់យ៉ាងណាក៏ដោយ serverless ពិតជាប្រើម៉ាស៊ីនមេ។ ឈ្មោះនេះកើតឡើងដោយសារអ្នកជាអ្នកអភិវឌ្ឍន៍មិនចាំបាច់ខ្វល់អំពីម៉ាស៊ីនមេដែលត្រូវការដើម្បីដំណើរការកូដរបស់អ្នកទេ អ្វីដែលអ្នកខ្វល់គឺកូដរបស់អ្នកដំណើរការដើម្បីឆ្លើយតបទៅនឹងព្រឹត្តិការណ៍។ អ្នកផ្តល់សេវាពពកមាន *បរិស្ថានពេលដំណើរការ* serverless ដែលគ្រប់គ្រងការបែងចែកម៉ាស៊ីនមេ បណ្តាញ កន្លែងផ្ទុក CPU អង្គចងចាំ និងអ្វីៗផ្សេងទៀតដែលត្រូវការដើម្បីដំណើរការកូដរបស់អ្នក។ ម៉ូដែលនេះមានន័យថា អ្នកមិនអាចបង់ថ្លៃសេវាតាមចំនួនម៉ាស៊ីនមេបានទេ ព្រោះមិនមានម៉ាស៊ីនមេជាក់លាក់ណាមួយឡើយ។ ផ្ទុយទៅវិញ អ្នកបង់តាមរយៈពេលដែលកូដរបស់អ្នកដំណើរការ និងទំហំអង្គចងចាំដែលបានប្រើ។

> 💰 Serverless គឺជាវិធីមួយក្នុងចំណោមវិធីដែលមានតម្លៃទាបបំផុតសម្រាប់ដំណើរការកូដនៅលើពពក។ ឧទាហរណ៍ នៅពេលសរសេរនេះ អ្នកផ្តល់សេវាពពកមួយអនុញ្ញាតឱ្យមុខងារ serverless របស់អ្នកដំណើរការរួមគ្នាបាន 1,000,000 ដងក្នុងមួយខែ មុនពេលចាប់ផ្តើមគិតថ្លៃ ហើយបន្ទាប់ពីនោះពួកគេគិតថ្លៃ US$0.20 សម្រាប់ការដំណើរការរាល់ 1,000,000 ដង។ នៅពេលកូដរបស់អ្នកមិនដំណើរការ អ្នកមិនចាំបាច់បង់ប្រាក់ទេ។

ក្នុងនាមជាអ្នកអភិវឌ្ឍន៍ IoT ម៉ូដែល serverless គឺស័ក្តិសមបំផុត។ អ្នកអាចសរសេរមុខងារមួយដែលត្រូវបានហៅឱ្យដំណើរការដើម្បីឆ្លើយតបទៅនឹងសារដែលផ្ញើពីឧបករណ៍ IoT ណាមួយដែលបានភ្ជាប់ទៅសេវា IoT ដែលបង្ហោះនៅលើពពករបស់អ្នក។ កូដរបស់អ្នកនឹងគ្រប់គ្រងសារទាំងអស់ដែលបានផ្ញើ ប៉ុន្តែដំណើរការតែនៅពេលចាំបាច់ប៉ុណ្ណោះ។

✅ សូមពិនិត្យមើលកូដដែលអ្នកបានសរសេរជាកូដម៉ាស៊ីនមេ ដើម្បីស្តាប់សារតាមរយៈ MQTT។ តើវាអាចដំណើរការនៅលើពពកដោយប្រើ serverless យ៉ាងដូចម្តេច? តើអ្នកគិតថាកូដនេះត្រូវកែប្រែយ៉ាងដូចម្តេច ដើម្បីគាំទ្រការគណនា serverless?

> 💁 ម៉ូដែល serverless កំពុងត្រូវបានប្រើក្នុងសេវាពពកផ្សេងទៀត បន្ថែមពីលើការដំណើរការកូដ។ ឧទាហរណ៍ មូលដ្ឋានទិន្នន័យ serverless មាននៅលើពពក ដោយប្រើម៉ូដែលកំណត់តម្លៃ serverless ដែលអ្នកបង់តាមសំណើនីមួយៗដែលធ្វើទៅកាន់មូលដ្ឋានទិន្នន័យ ដូចជាការសួរទិន្នន័យ ឬការបញ្ចូលទិន្នន័យ។ ជាទូទៅ តម្លៃត្រូវបានគិតផ្អែកលើបរិមាណការងារដែលបានធ្វើ ដើម្បីបំពេញសំណើ។ ឧទាហរណ៍ ការជ្រើសរើសជួរដេកមួយដោយប្រើសោចម្បងនឹងមានតម្លៃទាបជាងប្រតិបត្តិការស្មុគស្មាញដែលភ្ជាប់តារាងជាច្រើន ហើយបង្ហាញលទ្ធផលរាប់ពាន់ជួរដេក។

## បង្កើតកម្មវិធី serverless

សេវាគណនា serverless របស់ Microsoft មានឈ្មោះថា Azure Functions។

![ឡូហ្គោ Azure Functions](../../../../../translated_images/km/azure-functions-logo.1cfc8e3204c9c44a.webp)

វីដេអូខ្លីខាងក្រោមផ្តល់ទិដ្ឋភាពសង្ខេបអំពី Azure Functions

[![វីដេអូទិដ្ឋភាពសង្ខេបអំពី Azure Functions](https://img.youtube.com/vi/8-jz5f_JyEQ/0.jpg)](https://www.youtube.com/watch?v=8-jz5f_JyEQ)

> 🎥 ចុចលើរូបភាពខាងលើ ដើម្បីមើលវីដេអូ

✅ សូមចំណាយពេលស្រាវជ្រាវ និងអានទិដ្ឋភាពសង្ខេបអំពី Azure Functions នៅក្នុង [ឯកសារ Microsoft Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-overview?WT.mc_id=academic-17441-jabenn).

ដើម្បីសរសេរ Azure Functions អ្នកត្រូវចាប់ផ្តើមដោយបង្កើតកម្មវិធី Azure Functions ជាភាសាដែលអ្នកជ្រើសរើស។ តាមលំនាំដើម Azure Functions គាំទ្រ Python, JavaScript, TypeScript, C#, F#, Java និង Powershell។ ក្នុងមេរៀននេះ អ្នកនឹងរៀនពីរបៀបសរសេរកម្មវិធី Azure Functions ជា Python។

> 💁 Azure Functions ក៏គាំទ្រ custom handlers ដែរ ដូច្នេះអ្នកអាចសរសេរមុខងាររបស់អ្នកជាភាសាណាមួយដែលគាំទ្រសំណើ HTTP រួមទាំងភាសាចាស់ៗដូចជា COBOL។

កម្មវិធី Functions មានមួយ ឬច្រើន *កេះ* - មុខងារដែលឆ្លើយតបទៅនឹងព្រឹត្តិការណ៍។ អ្នកអាចមានកេះច្រើននៅក្នុងកម្មវិធីមុខងារមួយ ដោយប្រើការកំណត់រចនាសម្ព័ន្ធរួមគ្នា។ ឧទាហរណ៍ នៅក្នុងឯកសារកំណត់រចនាសម្ព័ន្ធសម្រាប់កម្មវិធី Functions អ្នកអាចដាក់ព័ត៌មានលម្អិតអំពីការតភ្ជាប់ទៅ IoT Hub របស់អ្នក ហើយមុខងារទាំងអស់ក្នុងកម្មវិធីអាចប្រើវាដើម្បីភ្ជាប់ និងស្តាប់ព្រឹត្តិការណ៍។

### កិច្ចការ - ដំឡើងឧបករណ៍ Azure Functions

> នៅពេលសរសេរនេះ ឧបករណ៍កូដ Azure Functions មិនទាន់ដំណើរការពេញលេញលើ Apple Silicon ជាមួយគម្រោង Python នៅឡើយទេ។ អ្នកនឹងត្រូវប្រើ Mac ដែលមានប្រព័ន្ធដំណើរការ Intel កុំព្យូទ័រ Windows ឬកុំព្យូទ័រ Linux ជំនួសវិញ។

ចំណុចពិសេសមួយរបស់ Azure Functions គឺអ្នកអាចដំណើរការវានៅក្នុងម៉ាស៊ីនផ្ទាល់ខ្លួន។ បរិស្ថានពេលដំណើរការដូចគ្នានឹងអ្វីដែលប្រើនៅលើពពក អាចដំណើរការលើកុំព្យូទ័ររបស់អ្នក ដែលអនុញ្ញាតឱ្យអ្នកសរសេរកូដឆ្លើយតបទៅនឹងសារ IoT និងដំណើរការវានៅក្នុងម៉ាស៊ីនផ្ទាល់ខ្លួន។ អ្នកថែមទាំងអាចបំបាត់កំហុសកូដរបស់អ្នក នៅពេលគ្រប់គ្រងព្រឹត្តិការណ៍ទៀតផង។ នៅពេលអ្នកពេញចិត្តនឹងកូដរបស់អ្នកហើយ អាចដាក់ពង្រាយវាទៅកាន់ពពកបាន។

ឧបករណ៍ Azure Functions មានជាទម្រង់ CLI ដែលគេហៅថា Azure Functions Core Tools។

1. ដំឡើងឧបករណ៍ Azure Functions Core Tools ដោយធ្វើតាមការណែនាំនៅក្នុង [ឯកសារ Azure Functions Core Tools](https://docs.microsoft.com/azure/azure-functions/functions-run-local?WT.mc_id=academic-17441-jabenn)

1. ដំឡើងផ្នែកបន្ថែម Azure Functions សម្រាប់ VS Code។ ផ្នែកបន្ថែមនេះផ្តល់ការគាំទ្រសម្រាប់ការបង្កើត ការបំបាត់កំហុស និងការដាក់ពង្រាយ Azure Functions។ សូមមើល [ឯកសារផ្នែកបន្ថែម Azure Functions](https://marketplace.visualstudio.com/items?WT.mc_id=academic-17441-jabenn&itemName=ms-azuretools.vscode-azurefunctions) សម្រាប់ការណែនាំអំពីការដំឡើងផ្នែកបន្ថែមនេះក្នុង VS Code។

នៅពេលអ្នកដាក់ពង្រាយកម្មវិធី Azure Functions របស់អ្នកទៅកាន់ពពក វាត្រូវការប្រើទំហំផ្ទុកពពកបន្តិចបន្តួច ដើម្បីរក្សាទុកអ្វីៗដូចជាឯកសារកម្មវិធី និងឯកសារកំណត់ហេតុ។ នៅពេលអ្នកដំណើរការកម្មវិធី Functions នៅក្នុងម៉ាស៊ីនផ្ទាល់ខ្លួន អ្នកនៅតែត្រូវភ្ជាប់ទៅកាន់កន្លែងផ្ទុកលើពពក ប៉ុន្តែជំនួសឱ្យការប្រើកន្លែងផ្ទុកពពកពិតប្រាកដ អ្នកអាចប្រើកម្មវិធីត្រាប់តាមកន្លែងផ្ទុកដែលមានឈ្មោះថា [Azurite](https://github.com/Azure/Azurite)។ វាដំណើរការនៅក្នុងម៉ាស៊ីនផ្ទាល់ខ្លួន ប៉ុន្តែមានមុខងារដូចកន្លែងផ្ទុកលើពពក។

> 🎓 នៅក្នុង Azure កន្លែងផ្ទុកដែល Azure Functions ប្រើគឺជា Azure Storage Account។ គណនីទាំងនេះអាចរក្សាទុកឯកសារ blob ទិន្នន័យក្នុងតារាង ឬទិន្នន័យក្នុងជួរ។ អ្នកអាចចែករំលែកគណនីផ្ទុកមួយរវាងកម្មវិធីជាច្រើន ដូចជាកម្មវិធី Functions និងកម្មវិធីគេហទំព័រ។

1. Azurite គឺជាកម្មវិធី Node.js ដូច្នេះអ្នកត្រូវដំឡើង Node.js។ អ្នកអាចស្វែងរកការណែនាំអំពីការទាញយក និងដំឡើងនៅលើ [គេហទំព័រ Node.js](https://nodejs.org/)។ ប្រសិនបើអ្នកប្រើ Mac អ្នកក៏អាចដំឡើងវាពី [Homebrew](https://formulae.brew.sh/formula/node).

1. ដំឡើង Azurite ដោយប្រើពាក្យបញ្ជាខាងក្រោម (`npm` គឺជាឧបករណ៍ដែលត្រូវបានដំឡើងនៅពេលអ្នកដំឡើង Node.js):

    ```sh
    npm install -g azurite
    ```

1. បង្កើតថតមួយដែលមានឈ្មោះថា `azurite` សម្រាប់ឱ្យ Azurite ប្រើដើម្បីរក្សាទុកទិន្នន័យ៖

    ```sh
    mkdir azurite
    ```

1. ដំណើរការ Azurite ដោយបញ្ជូនថតថ្មីនេះទៅឱ្យវា៖

    ```sh
    azurite --location azurite
    ```

    កម្មវិធីត្រាប់តាមកន្លែងផ្ទុក Azurite នឹងចាប់ផ្តើម ហើយរួចរាល់សម្រាប់បរិស្ថានពេលដំណើរការ Functions នៅក្នុងម៉ាស៊ីនផ្ទាល់ខ្លួនភ្ជាប់ទៅ។

    ```output
    ➜  ~ azurite --location azurite  
    Azurite Blob service is starting at http://127.0.0.1:10000
    Azurite Blob service is successfully listening at http://127.0.0.1:10000
    Azurite Queue service is starting at http://127.0.0.1:10001
    Azurite Queue service is successfully listening at http://127.0.0.1:10001
    Azurite Table service is starting at http://127.0.0.1:10002
    Azurite Table service is successfully listening at http://127.0.0.1:10002
    ```

### កិច្ចការ - បង្កើតគម្រោង Azure Functions

Azure Functions CLI អាចប្រើដើម្បីបង្កើតកម្មវិធី Functions ថ្មី។

1. បង្កើតថតសម្រាប់កម្មវិធី Functions របស់អ្នក រួចចូលទៅក្នុងថតនោះ។ ដាក់ឈ្មោះវាថា `soil-moisture-trigger`

    ```sh
    mkdir soil-moisture-trigger
    cd soil-moisture-trigger
    ```

1. បង្កើតបរិស្ថាននិម្មិត Python នៅក្នុងថតនេះ៖

    ```sh
    python3 -m venv .venv
    ```

1. បើកដំណើរការបរិស្ថាននិម្មិត៖

    * នៅលើ Windows៖
        * ប្រសិនបើអ្នកប្រើ Command Prompt ឬ Command Prompt តាមរយៈ Windows Terminal សូមដំណើរការ៖

            ```cmd
            .venv\Scripts\activate.bat
            ```

        * ប្រសិនបើអ្នកប្រើ PowerShell សូមដំណើរការ៖

            ```powershell
            .\.venv\Scripts\Activate.ps1
            ```

    * នៅលើ macOS ឬ Linux សូមដំណើរការ៖

        ```cmd
        source ./.venv/bin/activate
        ```

    > 💁 ពាក្យបញ្ជាទាំងនេះគួរតែដំណើរការពីទីតាំងដូចគ្នាដែលអ្នកបានដំណើរការពាក្យបញ្ជាដើម្បីបង្កើតបរិស្ថាននិម្មិត។ អ្នកមិនចាំបាច់ចូលទៅក្នុងថត `.venv` ទេ។ អ្នកគួរតែដំណើរការពាក្យបញ្ជា activate និងពាក្យបញ្ជាដើម្បីដំឡើងកញ្ចប់ ឬដំណើរការកូដ ពីថតដែលអ្នកស្ថិតនៅពេលបង្កើតបរិស្ថាននិម្មិត។

1. ដំណើរការពាក្យបញ្ជាខាងក្រោម ដើម្បីបង្កើតកម្មវិធី Functions នៅក្នុងថតនេះ៖

    ```sh
    func init --worker-runtime python soil-moisture-trigger
    ```

    វានឹងបង្កើតឯកសារចំនួនបីនៅក្នុងថតបច្ចុប្បន្ន៖

    * `host.json` - this JSON document contains settings for your Functions app. You won't need to modify these settings.
    * `local.settings.json` - this JSON document contains settings your app would use when running locally, such as connection strings for your IoT Hub. These settings are local only, and should not be added to source code control. When you deploy the app to the cloud, these settings are not deployed, instead your settings are loaded from application settings. This will be covered later in this lesson.
    * `requirements.txt` - this is a [Pip requirements file](https://pip.pypa.io/en/stable/user_guide/#requirements-files) that contains the Pip packages needed to run your Functions app.

1. ឯកសារ `local.settings.json` នេះមានការកំណត់សម្រាប់គណនីផ្ទុកដែលកម្មវិធី Functions នឹងប្រើ។ តាមលំនាំដើម ការកំណត់នេះទទេ ដូច្នេះចាំបាច់ត្រូវកំណត់តម្លៃ។ ដើម្បីភ្ជាប់ទៅកម្មវិធីត្រាប់តាមកន្លែងផ្ទុកក្នុងម៉ាស៊ីន Azurite សូមកំណត់តម្លៃនេះដូចខាងក្រោម៖

    ```json
    "AzureWebJobsStorage": "UseDevelopmentStorage=true",
    ```

1. ដំឡើងកញ្ចប់ Pip ដែលចាំបាច់ដោយប្រើឯកសារ requirements៖

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 កញ្ចប់ Pip ដែលត្រូវការត្រូវតែមាននៅក្នុងឯកសារនេះ ដើម្បីឱ្យនៅពេលដាក់ពង្រាយកម្មវិធី Functions ទៅកាន់ពពក បរិស្ថានពេលដំណើរការអាចធានាថាបានដំឡើងកញ្ចប់ត្រឹមត្រូវ។

1. ដើម្បីសាកល្បងថាអ្វីៗដំណើរការត្រឹមត្រូវ អ្នកអាចចាប់ផ្តើមបរិស្ថានពេលដំណើរការ Functions។ ដំណើរការពាក្យបញ្ជាខាងក្រោម៖

    ```sh
    func start
    ```

    អ្នកនឹងឃើញបរិស្ថានពេលដំណើរការចាប់ផ្តើម ហើយរាយការណ៍ថាវាមិនបានរកឃើញកេះមុខងារណាមួយឡើយ (ទេ).

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    [2021-05-05T01:24:46.795Z] No job functions found.
    ```

    > ⚠️ ប្រសិនបើអ្នកទទួលបានការជូនដំណឹងអំពីជញ្ជាំងភ្លើង សូមអនុញ្ញាតឱ្យ `func` កម្មវិធីអាចអាន និងសរសេរទៅកាន់បណ្តាញរបស់អ្នកបាន។

    > ⚠️ If you are using macOS, there may be warnings in the output:
    >
    > ```output
    > (.venv) ➜  soil-moisture-trigger func start
    > Found Python version 3.9.1 (python3).
    >
    > Azure Functions Core Tools
    > Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    > Function Runtime Version: 3.0.15417.0
    >
    > [2021-06-16T08:18:28.315Z] Cannot create directory for shared memory usage: /dev/shm/AzureFunctions
    > [2021-06-16T08:18:28.316Z] System.IO.FileSystem: Access to the path '/dev/shm/AzureFunctions' is denied. Operation not permitted.
    > [2021-06-16T08:18:30.361Z] No job functions found.
    > ```
    >
    > អ្នកអាចមិនអើពើនឹងសារទាំងនេះបាន ប្រសិនបើកម្មវិធី Functions ចាប់ផ្តើមបានត្រឹមត្រូវ និងរាយបញ្ជីមុខងារដែលកំពុងដំណើរការ។ ដូចដែលបានលើកឡើងក្នុង [សំណួរនេះនៅលើ Microsoft Docs Q&A](https://docs.microsoft.com/answers/questions/396617/azure-functions-core-tools-error-osx-devshmazurefu.html?WT.mc_id=academic-17441-jabenn) អ្នកអាចមិនអើពើនឹងវាបាន។

1. បញ្ឈប់កម្មវិធី Functions ដោយចុច `ctrl+c`.

1. បើកថតបច្ចុប្បន្ននៅក្នុង VS Code ដោយបើក VS Code រួចបើកថតនេះ ឬដំណើរការពាក្យបញ្ជាខាងក្រោម៖

    ```sh
    code .
    ```

    VS Code នឹងរកឃើញគម្រោង Functions របស់អ្នក ហើយបង្ហាញការជូនដំណឹងដែលនិយាយថា៖

    ```output
    Detected an Azure Functions Project in folder "soil-moisture-trigger" that may have been created outside of
    VS Code. Initialize for optimal use with VS Code?
    ```

    ![ការជូនដំណឹង](../../../../../translated_images/km/vscode-azure-functions-init-notification.bd19b49229963edb.webp)

    Select **Yes** from this notification.

1. ត្រូវប្រាកដថាបរិស្ថាននិម្មិត Python កំពុងដំណើរការនៅក្នុង terminal របស់ VS Code។ បញ្ឈប់វា ហើយចាប់ផ្តើមវាឡើងវិញប្រសិនបើចាំបាច់។

## បង្កើត trigger ព្រឹត្តិការណ៍ IoT Hub

កម្មវិធី Functions គឺជាគ្រោងសម្រាប់កូដ serverless របស់អ្នក។ ដើម្បីឆ្លើយតបទៅនឹងព្រឹត្តិការណ៍ IoT Hub អ្នកអាចបន្ថែម trigger IoT Hub ទៅកម្មវិធីនេះ។ trigger នេះត្រូវភ្ជាប់ទៅស្ទ្រីមសារដែលបានផ្ញើទៅ IoT Hub ហើយឆ្លើយតបទៅនឹងសារទាំងនោះ។ ដើម្បីទទួលបានស្ទ្រីមសារនេះ trigger របស់អ្នកត្រូវភ្ជាប់ទៅ *endpoint ដែលត្រូវគ្នាជាមួយ Event Hub របស់ IoT Hub*.

IoT Hub ផ្អែកលើសេវា Azure មួយទៀតដែលហៅថា Azure Event Hubs។ Event Hubs ជាសេវាដែលអនុញ្ញាតឱ្យអ្នកផ្ញើ និងទទួលសារ ហើយ IoT Hub ពង្រីកសេវានេះដោយបន្ថែមមុខងារសម្រាប់ឧបករណ៍ IoT។ វិធីភ្ជាប់ដើម្បីអានសារពី IoT Hub គឺដូចគ្នានឹងវិធីដែលអ្នកប្រើ Event Hubs ដែរ។

✅ ស្រាវជ្រាវបន្ថែម៖ អានទិដ្ឋភាពទូទៅនៃ Event Hubs ក្នុង [ឯកសារ Azure Event Hubs](https://docs.microsoft.com/azure/event-hubs/event-hubs-about?WT.mc_id=academic-17441-jabenn)។ តើមុខងារមូលដ្ឋានរបស់វាប្រៀបធៀបនឹង IoT Hub យ៉ាងដូចម្តេច?

ដើម្បីឱ្យឧបករណ៍ IoT ភ្ជាប់ទៅ IoT Hub បាន វាត្រូវប្រើសោសម្ងាត់ដែលធានាថាមានតែឧបករណ៍ដែលត្រូវបានអនុញ្ញាតប៉ុណ្ណោះអាចភ្ជាប់បាន។ គោលការណ៍ដូចគ្នានេះក៏អនុវត្តនៅពេលភ្ជាប់ដើម្បីអានសារដែរ៖ កូដរបស់អ្នកត្រូវការ connection string ដែលមានសោសម្ងាត់ រួមជាមួយព័ត៌មានលម្អិតរបស់ IoT Hub។

> 💁 connection string លំនាំដើមដែលអ្នកទទួលបានមាន **iothubowner** ជាសិទ្ធិ ដែលផ្តល់សិទ្ធិពេញលេញលើ IoT Hub ដល់កូដណាក៏ដោយដែលប្រើវា។ តាមឧត្ដមគតិ អ្នកគួរភ្ជាប់ដោយប្រើកម្រិតសិទ្ធិទាបបំផុតដែលត្រូវការ។ ចំណុចនេះនឹងត្រូវលើកឡើងក្នុងមេរៀនបន្ទាប់។

នៅពេល trigger របស់អ្នកបានភ្ជាប់រួច កូដនៅក្នុង function នឹងត្រូវបានហៅសម្រាប់គ្រប់សារដែលផ្ញើទៅ IoT Hub ដោយមិនគិតថាឧបករណ៍ណាជាអ្នកផ្ញើឡើយ។ សារនឹងត្រូវបានបញ្ជូនទៅ trigger ជាប៉ារ៉ាម៉ែត្រ។

### កិច្ចការ - ទទួលបាន connection string របស់ endpoint ដែលត្រូវគ្នាជាមួយ Event Hub

1. ពី terminal របស់ VS Code ដំណើរការពាក្យបញ្ជាខាងក្រោម ដើម្បីទទួលបាន connection string សម្រាប់ endpoint របស់ IoT Hub ដែលត្រូវគ្នាជាមួយ Event Hub៖

    ```sh
    az iot hub connection-string show --default-eventhub \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    ជំនួស `<hub_name>` ដោយឈ្មោះដែលអ្នកបានប្រើសម្រាប់ IoT Hub របស់អ្នក។

1. ក្នុង VS Code បើកឯកសារ `local.settings.json` ។ បន្ថែមតម្លៃខាងក្រោមនៅក្នុងផ្នែក `Values` ៖

    ```json
    "IOT_HUB_CONNECTION_STRING": "<connection string>"
    ```

    ជំនួស `<connection string>` ដោយតម្លៃពីជំហានមុន។ អ្នកត្រូវបន្ថែមសញ្ញាក្បៀសបន្ទាប់ពីបន្ទាត់ខាងលើ ដើម្បីឱ្យវាជា JSON ត្រឹមត្រូវ។

### កិច្ចការ - បង្កើត trigger ព្រឹត្តិការណ៍

ឥឡូវនេះ អ្នកត្រៀមរួចរាល់ដើម្បីបង្កើត trigger ព្រឹត្តិការណ៍។

1. ពី terminal របស់ VS Code ដំណើរការពាក្យបញ្ជាខាងក្រោមពីក្នុងថត `soil-moisture-trigger` ៖

    ```sh
    func new --name iot-hub-trigger --template "Azure Event Hub trigger"
    ```

    វានឹងបង្កើត Function ថ្មីមួយឈ្មោះ `iot-hub-trigger`។ trigger នឹងភ្ជាប់ទៅ endpoint នៅលើ IoT Hub ដែលត្រូវគ្នាជាមួយ Event Hub ដូច្នេះអ្នកអាចប្រើ trigger របស់ Event Hub បាន។ មិនមាន trigger ជាក់លាក់សម្រាប់ IoT Hub ទេ។

វានឹងបង្កើតថតមួយនៅក្នុងថត `soil-moisture-trigger` ដែលមានឈ្មោះថា `iot-hub-trigger` និងមាន function នេះនៅខាងក្នុង។ ថតនេះនឹងមានឯកសារដូចខាងក្រោម៖

* `__init__.py` - នេះជាឯកសារកូដ Python ដែលមាន trigger ដោយប្រើទម្លាប់ដាក់ឈ្មោះឯកសារស្តង់ដាររបស់ Python ដើម្បីបម្លែងថតនេះទៅជាម៉ូឌុល Python។

    ឯកសារនេះនឹងមានកូដដូចខាងក្រោម៖

    ```python
    import logging

    import azure.functions as func


    def main(event: func.EventHubEvent):
        logging.info('Python EventHub trigger processed an event: %s',
                    event.get_body().decode('utf-8'))
    ```

    ចំណុចស្នូលនៃ trigger គឺ function `main` ។ function នេះត្រូវបានហៅជាមួយព្រឹត្តិការណ៍ពី IoT Hub។ function នេះមានប៉ារ៉ាម៉ែត្រឈ្មោះ `event` ដែលផ្ទុក `EventHubEvent`។ រាល់ពេលមានសារផ្ញើទៅ IoT Hub function នេះត្រូវបានហៅដោយបញ្ជូនសារនោះជា `event`រួមជាមួយ properties ដែលដូចនឹង annotations ដែលអ្នកបានឃើញក្នុងមេរៀនមុន។

    The core of this function logs the event.

* `function.json` - វាមានការកំណត់សម្រាប់ trigger។ ការកំណត់សំខាន់ស្ថិតនៅក្នុងផ្នែកមួយឈ្មោះ `bindings`។ binding គឺជាពាក្យសម្រាប់ការតភ្ជាប់រវាង Azure Functions និងសេវា Azure ផ្សេងទៀត។ function នេះមាន input binding ទៅ event hub ដោយវាភ្ជាប់ទៅ event hub ហើយទទួលទិន្នន័យ។

    > 💁 អ្នកក៏អាចមាន output bindings ដើម្បីផ្ញើលទ្ធផលរបស់ function ទៅសេវាផ្សេងទៀតបានដែរ។ ឧទាហរណ៍ អ្នកអាចបន្ថែម output binding ទៅមូលដ្ឋានទិន្នន័យ ហើយបញ្ជូនព្រឹត្តិការណ៍ IoT Hub ត្រឡប់ពី function នោះ វានឹងត្រូវបានបញ្ចូលក្នុងមូលដ្ឋានទិន្នន័យដោយស្វ័យប្រវត្តិ។

    ✅ ស្រាវជ្រាវបន្ថែម៖ អានអំពី bindings ក្នុង [ឯកសារអំពីគោលគំនិត triggers និង bindings របស់ Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python).

    ផ្នែក `bindings` រួមបញ្ចូលការកំណត់សម្រាប់ binding។ តម្លៃដែលគួរចាប់អារម្មណ៍មាន៖

  * `"type": "eventHubTrigger"` - វាប្រាប់ function ថាត្រូវស្តាប់ព្រឹត្តិការណ៍ពី Event Hub
  * `"name": "events"` - នេះជាឈ្មោះប៉ារ៉ាម៉ែត្រដែលត្រូវប្រើសម្រាប់ព្រឹត្តិការណ៍ Event Hub។ វាត្រូវគ្នានឹងឈ្មោះប៉ារ៉ាម៉ែត្រក្នុង function `main` នៃកូដ Python។
  * `"direction": "in"` - នេះជា input binding ដែលទិន្នន័យពី event hub ចូលទៅក្នុង function
  * `"connection": ""` - វាកំណត់ឈ្មោះការកំណត់ដែលត្រូវអាន connection string ពីនោះ។ នៅពេលដំណើរការលើម៉ាស៊ីនមូលដ្ឋាន វានឹងអានការកំណត់នេះពីឯកសារ `local.settings.json` ។

    > 💁 មិនអាចរក្សាទុក connection string ក្នុងឯកសារ `function.json` បានទេ វាត្រូវតែអានពីការកំណត់។ នេះគឺដើម្បីការពារអ្នកពីការបង្ហាញ connection string ដោយចៃដន្យ។

1. ដោយសារតែ [កំហុសមួយក្នុង template របស់ Azure Functions](https://github.com/Azure/azure-functions-templates/issues/1250)នោះ `function.json` មានតម្លៃមិនត្រឹមត្រូវសម្រាប់ field `cardinality` ។ កែតម្លៃ field នេះពី `many` ទៅជា `one`:

    ```json
    "cardinality": "one",
    ```

1. កែតម្លៃរបស់ `"connection"` ក្នុងឯកសារ `function.json` ឱ្យចង្អុលទៅតម្លៃថ្មីដែលអ្នកបានបន្ថែមក្នុងឯកសារ `local.settings.json` ៖

    ```json
    "connection": "IOT_HUB_CONNECTION_STRING",
    ```

    > 💁 សូមចងចាំថា វាត្រូវចង្អុលទៅការកំណត់ មិនមែនផ្ទុក connection string ពិតប្រាកដទេ។

1. connection string មានតម្លៃ `eventHubName` រួចហើយ ដូច្នេះតម្លៃសម្រាប់វាក្នុងឯកសារ `function.json` ត្រូវលុបចេញ។ កែតម្លៃនេះទៅជា string ទទេ៖

    ```json
    "eventHubName": "",
    ```

### កិច្ចការ - ដំណើរការ trigger ព្រឹត្តិការណ៍

1. ត្រូវប្រាកដថាអ្នកមិនកំពុងដំណើរការ IoT Hub event monitor ទេ។ ប្រសិនបើវាដំណើរការស្របពេលជាមួយកម្មវិធី Functions កម្មវិធី Functions នឹងមិនអាចភ្ជាប់ និងទទួលយកព្រឹត្តិការណ៍បានទេ។

    > 💁 កម្មវិធីជាច្រើនអាចភ្ជាប់ទៅ endpoints របស់ IoT Hub ដោយប្រើ *consumer groups*. ផ្សេងៗគ្នា។ ចំណុចទាំងនេះនឹងត្រូវលើកឡើងក្នុងមេរៀនក្រោយ។

1. ដើម្បីដំណើរការកម្មវិធី Functions សូមដំណើរការពាក្យបញ្ជាខាងក្រោមពី terminal របស់ VS Code

    ```sh
    func start
    ```

    កម្មវិធី Functions នឹងចាប់ផ្តើម ហើយរកឃើញ function `iot-hub-trigger` ។ បន្ទាប់មកវានឹងដំណើរការព្រឹត្តិការណ៍ទាំងឡាយដែលបានផ្ញើទៅ IoT Hub ក្នុងរយៈពេលមួយថ្ងៃកន្លងមក។

    ```output
    (.venv) ➜  soil-moisture-trigger func start
    Found Python version 3.9.1 (python3).
    
    Azure Functions Core Tools
    Core Tools Version:       3.0.3442 Commit hash: 6bfab24b2743f8421475d996402c398d2fe4a9e0  (64-bit)
    Function Runtime Version: 3.0.15417.0
    
    Functions:
    
            iot-hub-trigger: eventHubTrigger
    
    For detailed output, run func with --verbose flag.
    [2021-05-05T02:44:07.517Z] Worker process started and initialized.
    [2021-05-05T02:44:09.202Z] Executing 'Functions.iot-hub-trigger' (Reason='(null)', Id=802803a5-eae9-4401-a1f4-176631456ce4)
    [2021-05-05T02:44:09.205Z] Trigger Details: PartitionId: 0, Offset: 1011240-1011632, EnqueueTimeUtc: 2021-05-04T19:04:04.2030000Z-2021-05-04T19:04:04.3900000Z, SequenceNumber: 2546-2547, Count: 2
    [2021-05-05T02:44:09.352Z] Python EventHub trigger processed an event: {"soil_moisture":628}
    [2021-05-05T02:44:09.354Z] Python EventHub trigger processed an event: {"soil_moisture":624}
    [2021-05-05T02:44:09.395Z] Executed 'Functions.iot-hub-trigger' (Succeeded, Id=802803a5-eae9-4401-a1f4-176631456ce4, Duration=245ms)
    ```

    ការហៅ function នីមួយៗនឹងត្រូវបានរុំព័ទ្ធដោយប្លុក `Executing 'Functions.iot-hub-trigger'`/`Executed 'Functions.iot-hub-trigger'` ក្នុងលទ្ធផល ដូច្នេះអ្នកអាចមើលឃើញចំនួនសារដែលបានដំណើរការក្នុងការហៅ function នីមួយៗ។

1. ត្រូវប្រាកដថាឧបករណ៍ IoT របស់អ្នកកំពុងដំណើរការ។ អ្នកនឹងឃើញសារសំណើមដីថ្មីៗលេចឡើងក្នុងកម្មវិធី Functions។

1. បញ្ឈប់ និងចាប់ផ្តើមកម្មវិធី Functions ឡើងវិញ។ អ្នកនឹងឃើញថាវាមិនដំណើរការសារមុនៗម្តងទៀតទេ គឺដំណើរការតែសារថ្មីប៉ុណ្ណោះ។

> 💁 VS Code ក៏គាំទ្រការបំបាត់កំហុស Functions របស់អ្នកដែរ។ អ្នកអាចកំណត់ breakpoint ដោយចុចលើគែមនៅដើមបន្ទាត់កូដនីមួយៗ ឬដាក់ទស្សន៍ទ្រនិចលើបន្ទាត់កូដ ហើយជ្រើស *Run -> Toggle breakpoint*, ឬចុច `F9`។ អ្នកអាចចាប់ផ្តើម debugger ដោយជ្រើស *Run -> Start debugging*, ចុច `F5`ឬជ្រើសផ្ទាំង *Run and debug* ហើយជ្រើសប៊ូតុង **Start debugging** ។ តាមរបៀបនេះ អ្នកអាចមើលព័ត៌មានលម្អិតនៃព្រឹត្តិការណ៍ដែលកំពុងដំណើរការ។

#### ការដោះស្រាយបញ្ហា

* ប្រសិនបើអ្នកទទួលបានកំហុសខាងក្រោម៖

    ```output
    The listener for function 'Functions.iot-hub-trigger' was unable to start. Microsoft.WindowsAzure.Storage: Connection refused. System.Net.Http: Connection refused. System.Private.CoreLib: Connection refused.
    ```

    ពិនិត្យថា Azurite កំពុងដំណើរការ ហើយអ្នកបានកំណត់ `AzureWebJobsStorage` ក្នុងឯកសារ `local.settings.json` ទៅជា `UseDevelopmentStorage=true`.

* ប្រសិនបើអ្នកទទួលបានកំហុសខាងក្រោម៖

    ```output
    System.Private.CoreLib: Exception while executing function: Functions.iot-hub-trigger. System.Private.CoreLib: Result: Failure Exception: AttributeError: 'list' object has no attribute 'get_body'
    ```

    ពិនិត្យថាអ្នកបានកំណត់ `cardinality` ក្នុងឯកសារ `function.json` ទៅជា `one`.

* ប្រសិនបើអ្នកទទួលបានកំហុសខាងក្រោម៖

    ```output
    Azure.Messaging.EventHubs: The path to an Event Hub may be specified as part of the connection string or as a separate value, but not both.  Please verify that your connection string does not have the `EntityPath` token if you are passing an explicit Event Hub name. (Parameter 'connectionString').
    ```

    ពិនិត្យថាអ្នកបានកំណត់ `eventHubName` ក្នុងឯកសារ `function.json` ទៅជា string ទទេ។

## ផ្ញើសំណើ direct method ពីកូដ serverless

រហូតមកដល់ពេលនេះ កម្មវិធី Functions របស់អ្នកកំពុងស្តាប់សារពី IoT Hub ដោយប្រើ endpoint ដែលត្រូវគ្នាជាមួយ Event Hub។ ឥឡូវនេះ អ្នកត្រូវផ្ញើពាក្យបញ្ជាទៅឧបករណ៍ IoT។ នេះធ្វើឡើងដោយប្រើការតភ្ជាប់ផ្សេងទៅ IoT Hub តាមរយៈ *Registry Manager*. Registry Manager គឺជាឧបករណ៍ដែលអនុញ្ញាតឱ្យអ្នកមើលឧបករណ៍ដែលបានចុះបញ្ជីជាមួយ IoT Hub និងទំនាក់ទំនងជាមួយឧបករណ៍ទាំងនោះដោយផ្ញើសារពី cloud ទៅឧបករណ៍ សំណើ direct method ឬកែប្រែ device twin។ អ្នកក៏អាចប្រើវាដើម្បីចុះបញ្ជី កែប្រែ ឬលុបឧបករណ៍ IoT ពី IoT Hub បានដែរ។

ដើម្បីភ្ជាប់ទៅ Registry Manager អ្នកត្រូវការ connection string។

### កិច្ចការ - ទទួលបាន connection string របស់ Registry Manager

1. ដើម្បីទទួលបាន connection string សូមដំណើរការពាក្យបញ្ជាខាងក្រោម៖

    ```sh
    az iot hub connection-string show --policy-name service \
                                      --output table \
                                      --hub-name <hub_name>
    ```

    ជំនួស `<hub_name>` ដោយឈ្មោះដែលអ្នកបានប្រើសម្រាប់ IoT Hub របស់អ្នក។

    The connection string is requested for the *ServiceConnect* policy using the `--policy-name service` parameter. When you request a connection string, you can specify what permissions that connection string will allow. The ServiceConnect policy allows your code to connect and send messages to IoT devices.

    ✅ Do some research: Read up on the different policies in the [IoT Hub permissions documentation](https://docs.microsoft.com/azure/iot-hub/iot-hub-devguide-security#iot-hub-permissions?WT.mc_id=academic-17441-jabenn)

1. ក្នុង VS Code បើកឯកសារ `local.settings.json` ។ បន្ថែមតម្លៃខាងក្រោមនៅក្នុងផ្នែក `Values` ៖

    ```json
    "REGISTRY_MANAGER_CONNECTION_STRING": "<connection string>"
    ```

    ជំនួស `<connection string>` ដោយតម្លៃពីជំហានមុន។ អ្នកត្រូវបន្ថែមសញ្ញាក្បៀសបន្ទាប់ពីបន្ទាត់ខាងលើ ដើម្បីឱ្យវាជា JSON ត្រឹមត្រូវ។

### កិច្ចការ - ផ្ញើសំណើ direct method ទៅឧបករណ៍

1. SDK សម្រាប់ Registry Manager អាចរកបានតាមរយៈកញ្ចប់ Pip។ បន្ថែមបន្ទាត់ខាងក្រោមទៅឯកសារ `requirements.txt` ដើម្បីបន្ថែម dependency លើកញ្ចប់នេះ៖

    ```sh
    azure-iot-hub
    ```

1. ត្រូវប្រាកដថា terminal របស់ VS Code បានបើកប្រើបរិស្ថាននិម្មិត ហើយដំណើរការពាក្យបញ្ជាខាងក្រោមដើម្បីដំឡើងកញ្ចប់ Pip៖

    ```sh
    pip install -r requirements.txt
    ```

1. បន្ថែម imports ខាងក្រោមទៅឯកសារ `__init__.py` ៖

    ```python
    import json
    import os
    from azure.iot.hub import IoTHubRegistryManager
    from azure.iot.hub.models import CloudToDeviceMethod
    ```

    វានាំចូល libraries ប្រព័ន្ធមួយចំនួន ព្រមទាំង libraries សម្រាប់ធ្វើអន្តរកម្មជាមួយ Registry Manager និងផ្ញើសំណើ direct method។

1. លុបកូដចេញពីក្នុង method `main` ប៉ុន្តែរក្សាទុក method នោះ។

1. ក្នុង method `main` បន្ថែមកូដខាងក្រោម៖

    ```python
    body = json.loads(event.get_body().decode('utf-8'))
    device_id = event.iothub_metadata['connection-device-id']

    logging.info(f'Received message: {body} from {device_id}')
    ```

    កូដនេះស្រង់យក body របស់ព្រឹត្តិការណ៍ដែលមានសារ JSON ដែលបានផ្ញើដោយឧបករណ៍ IoT។

    It then gets the device ID from the annotations passed with the message. The body of the event contains the message sent as telemetry, the `iothub_metadata` dictionary contains properties set by the IoT Hub such as the device ID of the sender, and the time that the message was sent.

    This information is then logged. You will see this logging in the terminal when you run the Function app locally.

1. នៅខាងក្រោមនេះ បន្ថែមកូដខាងក្រោម៖

    ```python
    soil_moisture = body['soil_moisture']

    if soil_moisture > 450:
        direct_method = CloudToDeviceMethod(method_name='relay_on', payload='{}')
    else:
        direct_method = CloudToDeviceMethod(method_name='relay_off', payload='{}')
    ```

    កូដនេះទាញយកសំណើមដីពីសារ។ បន្ទាប់មកវាពិនិត្យសំណើមដី ហើយអាស្រ័យលើតម្លៃ វាបង្កើត helper class សម្រាប់សំណើ direct method របស់ `relay_on` ឬ `relay_off` ។ សំណើ method នេះមិនត្រូវការ payload ទេ ដូច្នេះឯកសារ JSON ទទេមួយត្រូវបានផ្ញើ។

1. នៅខាងក្រោមនេះ បន្ថែមកូដខាងក្រោម៖

    ```python
    logging.info(f'Sending direct method request for {direct_method.method_name} for device {device_id}')

    registry_manager_connection_string = os.environ['REGISTRY_MANAGER_CONNECTION_STRING']
    registry_manager = IoTHubRegistryManager(registry_manager_connection_string)
    ```

    កូដនេះផ្ទុក `REGISTRY_MANAGER_CONNECTION_STRING` ពីឯកសារ `local.settings.json` ។ តម្លៃក្នុងឯកសារនេះអាចប្រើបានជា environment variables ហើយអាចអានវាបានដោយប្រើ function `os.environ` ដែលបញ្ជូន dictionary នៃ environment variables ទាំងអស់ត្រឡប់មកវិញ។

    > 💁 When this code is deployed to the cloud, the values in the `local.settings.json` file will be set as *Application Settings*, and these can be read from environment variables.

    The code then creates an instance of the Registry Manager helper class using the connection string.

1. បន្ថែមកូដខាងក្រោមនេះនៅពីក្រោម៖

    ```python
    registry_manager.invoke_device_method(device_id, direct_method)

    logging.info('Direct method request sent!')
    ```

    កូដនេះប្រាប់កម្មវិធីគ្រប់គ្រង registry ឱ្យផ្ញើសំណើ direct method ទៅកាន់ឧបករណ៍ដែលបានផ្ញើទិន្នន័យ telemetry។

    > 💁 In the versions of the app you created in earlier lessons using MQTT, the relay control commands were sent to all devices. The code assumed you would only have one device. This version of the code sends the method request to a single device, so would work if you had multiple setups of moisture sensors and relays, sending the right direct method request to the right device.

1. ដំណើរការ Functions app ហើយត្រូវប្រាកដថាឧបករណ៍ IoT របស់អ្នកកំពុងផ្ញើទិន្នន័យ។ អ្នកនឹងឃើញសារកំពុងត្រូវបានដំណើរការ និងសំណើ direct method កំពុងត្រូវបានផ្ញើ។ ដាក់ឧបករណ៍ចាប់សំណើមដីចូល និងដកចេញពីដី ដើម្បីមើលតម្លៃផ្លាស់ប្តូរ និង relay បើក និងបិទ

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុងថត [code/functions](../../../../../2-farm/lessons/5-migrate-application-to-the-cloud/code/functions) ។

## ដាក់ពង្រាយកូដ serverless របស់អ្នកទៅកាន់ cloud

កូដរបស់អ្នកដំណើរការនៅមូលដ្ឋានបានហើយ ដូច្នេះជំហានបន្ទាប់គឺដាក់ពង្រាយ Functions App ទៅកាន់ cloud។

### កិច្ចការ - បង្កើតធនធាន cloud

Functions app របស់អ្នកត្រូវដាក់ពង្រាយទៅកាន់ធនធាន Functions App នៅក្នុង Azure ដែលស្ថិតនៅក្នុង Resource Group ដែលអ្នកបានបង្កើតសម្រាប់ IoT Hub របស់អ្នក។ អ្នកក៏ត្រូវបង្កើត Storage Account នៅក្នុង Azure ដើម្បីជំនួសគណនីដែលបានត្រាប់តាម និងកំពុងដំណើរការនៅមូលដ្ឋានរបស់អ្នកផងដែរ។

1. ដំណើរការពាក្យបញ្ជាខាងក្រោមដើម្បីបង្កើត storage account៖

    ```sh
    az storage account create --resource-group soil-moisture-sensor \
                              --sku Standard_LRS \
                              --name <storage_name> 
    ```

    ជំនួស `<storage_name>` ដោយឈ្មោះសម្រាប់ storage account របស់អ្នក។ ឈ្មោះនេះត្រូវតែមានតែមួយគត់ទូទាំងសកលលោក ព្រោះវាជាផ្នែកមួយនៃ URL ដែលប្រើដើម្បីចូលប្រើ storage account។ អ្នកអាចប្រើតែអក្សរតូច និងលេខសម្រាប់ឈ្មោះនេះប៉ុណ្ណោះ ដោយមិនអាចប្រើតួអក្សរផ្សេងទៀតបានទេ ហើយវាមានកំណត់ត្រឹម 24 តួអក្សរ។ ប្រើអ្វីមួយដូចជា `sms` ហើយបន្ថែមសញ្ញាសម្គាល់តែមួយគត់នៅខាងចុង ដូចជាពាក្យចៃដន្យមួយចំនួន ឬឈ្មោះរបស់អ្នក។

    The `--sku Standard_LRS` selects the pricing tier, selecting the lowest cost general-purpose account. There isn't a free tier of storage, and you pay for what you use. The costs are relatively low, with the most expensive storage at less than US$0.05 per month per gigabyte stored.

    ✅ Read up on pricing on the [Azure Storage Account pricing page](https://azure.microsoft.com/pricing/details/storage/?WT.mc_id=academic-17441-jabenn)

1. ដំណើរការពាក្យបញ្ជាខាងក្រោមដើម្បីបង្កើត Function App៖

    ```sh
    az functionapp create --resource-group soil-moisture-sensor \
                          --runtime python \
                          --functions-version 3 \
                          --os-type Linux \
                          --consumption-plan-location <location> \
                          --storage-account <storage_name> \
                          --name <functions_app_name>
    ```

    ជំនួស `<location>` ដោយទីតាំងដែលអ្នកបានប្រើពេលបង្កើត Resource Group ក្នុងមេរៀនមុន។

    Replace `<storage_name>` with the name of the storage account you created in the previous step.

    Replace `<functions_app_name>` with a unique name for your Functions App. This will need to be globally unique as it forms part of a URL that can be used to access the Functions App. Use something like `soil-moisture-sensor-` and add a unique identifier on the end, like some random words or your name.

    The `--functions-version 3` option sets the version of Azure Functions to use. Version 3 is the latest version.

    The `--os-type Linux` tells the Functions runtime to use Linux as the OS to host these functions. Functions can be hosted on Linux or Windows, depending on the programming language used. Python apps are only supported on Linux.

### កិច្ចការ - ផ្ទុកការកំណត់កម្មវិធីរបស់អ្នក

នៅពេលអ្នកបង្កើត Functions App អ្នកបានរក្សាទុកការកំណត់មួយចំនួននៅក្នុង `local.settings.json` ឯកសារ សម្រាប់ connection strings របស់ IoT Hub របស់អ្នក។ ការកំណត់ទាំងនេះត្រូវសរសេរទៅក្នុង Application Settings នៅក្នុង Function App របស់អ្នកនៅលើ Azure ដើម្បីឱ្យកូដរបស់អ្នកអាចប្រើប្រាស់បាន។

> 🎓 ឯកសារ `local.settings.json` គឺសម្រាប់តែការកំណត់អភិវឌ្ឍន៍ក្នុងមូលដ្ឋានប៉ុណ្ណោះ ហើយមិនគួរដាក់បញ្ចូលក្នុងការគ្រប់គ្រងកូដប្រភព ដូចជា GitHub ទេ។ នៅពេលដាក់ពង្រាយទៅកាន់ cloud គេប្រើ Application Settings។ Application Settings គឺជាគូតម្លៃ/គ្រាប់ចុច ដែលបង្ហោះនៅលើ cloud ហើយត្រូវបានអានពីអថេរបរិស្ថាន ទាំងនៅក្នុងកូដរបស់អ្នក ឬដោយ runtime នៅពេលភ្ជាប់កូដរបស់អ្នកទៅ IoT Hub។

1. ដំណើរការពាក្យបញ្ជាខាងក្រោមដើម្បីកំណត់ការកំណត់ `IOT_HUB_CONNECTION_STRING` នៅក្នុង Application Settings របស់ Functions App៖

    ```sh
    az functionapp config appsettings set --resource-group soil-moisture-sensor \
                                          --name <functions_app_name> \
                                          --settings "IOT_HUB_CONNECTION_STRING=<connection string>"
    ```

    ជំនួស `<functions_app_name>` ដោយឈ្មោះដែលអ្នកបានប្រើសម្រាប់ Functions App របស់អ្នក។

    Replace `<connection string>` with the value of `IOT_HUB_CONNECTION_STRING` from your `local.settings.json` file.

1. ធ្វើជំហានខាងលើម្តងទៀត ប៉ុន្តែកំណត់តម្លៃរបស់ `REGISTRY_MANAGER_CONNECTION_STRING` ទៅជាតម្លៃដែលត្រូវគ្នាពីឯកសារ `local.settings.json` របស់អ្នក។

នៅពេលអ្នកដំណើរការពាក្យបញ្ជាទាំងនេះ វាក៏នឹងបង្ហាញបញ្ជី Application Settings ទាំងអស់របស់ function app ផងដែរ។ អ្នកអាចប្រើបញ្ជីនេះដើម្បីពិនិត្យថាតម្លៃរបស់អ្នកត្រូវបានកំណត់ត្រឹមត្រូវឬអត់។

> 💁 អ្នកនឹងឃើញថាមានតម្លៃមួយត្រូវបានកំណត់រួចហើយសម្រាប់ `AzureWebJobsStorage`។ នៅក្នុងឯកសារ `local.settings.json` របស់អ្នក វាត្រូវបានកំណត់ទៅជាតម្លៃដែលប្រើ local storage emulator។ នៅពេលអ្នកបង្កើត Functions App អ្នកបានបញ្ជូន storage account ជាប៉ារ៉ាម៉ែត្រ ហើយវាត្រូវបានកំណត់ដោយស្វ័យប្រវត្តិនៅក្នុងការកំណត់នេះ។

### កិច្ចការ - ដាក់ពង្រាយ Functions App របស់អ្នកទៅកាន់ cloud

ឥឡូវនេះ Functions App រួចរាល់ហើយ អ្នកអាចដាក់ពង្រាយកូដរបស់អ្នកបាន។

1. ដំណើរការពាក្យបញ្ជាខាងក្រោមពី VS Code terminal ដើម្បីបោះពុម្ពផ្សាយ Functions App របស់អ្នក៖

    ```sh
    func azure functionapp publish <functions_app_name>
    ```

    ជំនួស `<functions_app_name>` ដោយឈ្មោះដែលអ្នកបានប្រើសម្រាប់ Functions App របស់អ្នក។

កូដនឹងត្រូវបានបញ្ចូលជាកញ្ចប់ ហើយផ្ញើទៅកាន់ Functions App ដែលវានឹងត្រូវបានដាក់ពង្រាយ និងចាប់ផ្តើមដំណើរការ។ នឹងមានលទ្ធផល console ជាច្រើន ហើយបញ្ចប់ដោយការបញ្ជាក់ពីការដាក់ពង្រាយ និងបញ្ជី functions ដែលបានដាក់ពង្រាយ។ ក្នុងករណីនេះ បញ្ជីនឹងមានតែ trigger ប៉ុណ្ណោះ។

```output
Deployment successful.
Remote build succeeded!
Syncing triggers...
Functions in soil-moisture-sensor:
    iot-hub-trigger - [eventHubTrigger]
```

ត្រូវប្រាកដថាឧបករណ៍ IoT របស់អ្នកកំពុងដំណើរការ។ ផ្លាស់ប្តូរកម្រិតសំណើមដោយកែសម្រួលសំណើមដី ឬដាក់ឧបករណ៍ចាប់សញ្ញាចូល និងដកចេញពីដី។ អ្នកនឹងឃើញ relay បើក និងបិទ នៅពេលសំណើមដីផ្លាស់ប្តូរ។

---

## 🚀 បញ្ហាប្រឈម

ក្នុងមេរៀនមុន អ្នកបានគ្រប់គ្រងពេលវេលាសម្រាប់ relay ដោយឈប់ជាវពីសាររបស់ MQTT ខណៈពេល relay បើក និងមួយរយៈខ្លីបន្ទាប់ពីវាបិទ។ អ្នកមិនអាចប្រើវិធីនេះនៅទីនេះបានទេ - អ្នកមិនអាចឈប់ជាវពី IoT Hub trigger បានទេ។

សូមគិតអំពីវិធីផ្សេងៗដែលអ្នកអាចដោះស្រាយបញ្ហានេះនៅក្នុង Functions App របស់អ្នក។

## កម្រងសំណួរក្រោយមេរៀន

[កម្រងសំណួរក្រោយមេរៀន](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/18)

## ពិនិត្យមើល និងសិក្សាដោយខ្លួនឯង

* អានបន្ថែមអំពីការគណនា serverless នៅលើទំព័រ [Serverless Computing នៅ Wikipedia](https://wikipedia.org/wiki/Serverless_computing)
* អានអំពីការប្រើ serverless នៅក្នុង Azure រួមទាំងឧទាហរណ៍បន្ថែមមួយចំនួននៅលើ [អត្ថបទប្លុក Go serverless for your IoT needs របស់ Azure](https://azure.microsoft.com/blog/go-serverless-for-your-iot-needs/?WT.mc_id=academic-17441-jabenn)
* ស្វែងយល់បន្ថែមអំពី Azure Functions នៅលើ [ប៉ុស្តិ៍ YouTube របស់ Azure Functions](https://www.youtube.com/c/AzureFunctions)

## កិច្ចការដែលត្រូវប្រគល់

[បន្ថែមការគ្រប់គ្រង relay ដោយដៃ](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->