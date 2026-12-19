# ស្វែងយល់អំពីភាសា

![ទិដ្ឋភាពទូទៅនៃមេរៀននេះជាទម្រង់គំនូរចំណាំ](../../../../../translated_images/km/lesson-22.6148ea28500d9e00.webp)

> គំនូរចំណាំដោយ [Nitya Narasimhan](https://github.com/nitya). ចុចលើរូបភាពដើម្បីមើលកំណែធំជាងនេះ។

## សំណួរមុនមេរៀន

[សំណួរមុនមេរៀន](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/43)

## សេចក្ដីផ្ដើម

ក្នុងមេរៀនមុន អ្នកបានបម្លែងសំឡេងទៅជាអត្ថបទ។ ដើម្បីឱ្យអាចប្រើវាសរសេរកម្មវិធីកំណត់ម៉ោងឆ្លាតវៃបាន កូដរបស់អ្នកត្រូវយល់ពីអ្វីដែលបាននិយាយ។ អ្នកអាចសន្មតថា អ្នកប្រើនឹងនិយាយឃ្លាដែលកំណត់ទុកជាមុន ដូចជា "កំណត់ម៉ោង ៣ នាទី" ហើយញែកឃ្លានោះដើម្បីរករយៈពេលកំណត់ម៉ោង ប៉ុន្តែវិធីនេះមិនសូវងាយស្រួលសម្រាប់អ្នកប្រើទេ។ ប្រសិនបើអ្នកប្រើនិយាយថា "កំណត់ម៉ោងរយៈពេល ៣ នាទី" អ្នកឬខ្ញុំនឹងយល់ពីអត្ថន័យរបស់ពួកគេ ប៉ុន្តែកូដរបស់អ្នកមិនយល់ទេ ព្រោះវានឹងរំពឹងថានឹងទទួលបានឃ្លាដែលកំណត់ទុកជាមុន។

នេះជាកន្លែងដែលការយល់ដឹងអំពីភាសាមានប្រយោជន៍ ដោយប្រើម៉ូដែល AI ដើម្បីបកស្រាយអត្ថបទ និងបញ្ជូនព័ត៌មានលម្អិតដែលត្រូវការ ឧទាហរណ៍ អាចទទួលយកទាំង "កំណត់ម៉ោង ៣ នាទី" និង "កំណត់ម៉ោងរយៈពេល ៣ នាទី" ហើយយល់ថាត្រូវកំណត់ម៉ោងរយៈពេល ៣ នាទី។

ក្នុងមេរៀននេះ អ្នកនឹងស្វែងយល់អំពីម៉ូដែលយល់ដឹងអំពីភាសា របៀបបង្កើត និងបង្រៀនម៉ូដែលទាំងនេះ ព្រមទាំងរបៀបប្រើវាពីកូដរបស់អ្នក។

ក្នុងមេរៀននេះ យើងនឹងរៀនអំពី៖

* [ការយល់ដឹងអំពីភាសា](#language-understanding)
* [បង្កើតម៉ូដែលយល់ដឹងអំពីភាសា](#create-a-language-understanding-model)
* [ចេតនា និងអង្គធាតុ](#intents-and-entities)
* [ប្រើម៉ូដែលយល់ដឹងអំពីភាសា](#use-the-language-understanding-model)

## ការយល់ដឹងអំពីភាសា

មនុស្សបានប្រើភាសាដើម្បីទាក់ទងគ្នារាប់រយពាន់ឆ្នាំមកហើយ។ យើងទាក់ទងគ្នាដោយប្រើពាក្យ សំឡេង ឬសកម្មភាព ហើយយល់ពីអ្វីដែលបាននិយាយ ទាំងអត្ថន័យនៃពាក្យ សំឡេង ឬសកម្មភាព និងបរិបទរបស់វា។ យើងយល់ពីភាពស្មោះត្រង់ និងការនិយាយបែបចំអក ដែលធ្វើឱ្យពាក្យដដែលៗអាចមានន័យខុសគ្នា អាស្រ័យលើសំនៀងរបស់យើង។

✅ សូមគិតអំពីការសន្ទនាមួយចំនួនដែលអ្នកបាននិយាយថ្មីៗនេះ។ តើមានផ្នែកប៉ុន្មាននៃការសន្ទនាដែលកុំព្យូទ័រពិបាកយល់ ព្រោះវាត្រូវការបរិបទ?

ការយល់ដឹងអំពីភាសា ដែលគេហៅផងដែរថា ការយល់ដឹងអំពីភាសាធម្មជាតិ គឺជាផ្នែកមួយនៃវិស័យបញ្ញាសិប្បនិម្មិតដែលហៅថា ការដំណើរការភាសាធម្មជាតិ (ឬ NLP)ហើយពាក់ព័ន្ធនឹងការអានយល់ ដោយព្យាយាមយល់ព័ត៌មានលម្អិតនៃពាក្យ ឬប្រយោគ។ ប្រសិនបើអ្នកប្រើជំនួយការសំឡេងដូចជា Alexa ឬ Siri នោះអ្នកធ្លាប់ប្រើសេវាកម្មយល់ដឹងអំពីភាសាហើយ។ ទាំងនេះគឺជាសេវាកម្ម AI ដែលដំណើរការនៅពីក្រោយឆាក ដើម្បីបម្លែង "Alexa ចាក់អាល់ប៊ុមថ្មីបំផុតរបស់ Taylor Swift" ទៅជាកូនស្រីខ្ញុំរាំនៅជុំវិញបន្ទប់ទទួលភ្ញៀវតាមបទចម្រៀងដែលនាងចូលចិត្ត។

> 💁 ទោះបីកុំព្យូទ័រមានការរីកចម្រើនយ៉ាងណាក៏ដោយ ក៏វានៅមានផ្លូវវែងឆ្ងាយទៀត មុននឹងអាចយល់អត្ថបទបានពិតប្រាកដ។ នៅពេលយើងនិយាយអំពីការយល់ដឹងភាសារបស់កុំព្យូទ័រ យើងមិនសំដៅលើអ្វីដែលជឿនលឿនដូចការទាក់ទងរបស់មនុស្សទេ ផ្ទុយទៅវិញ យើងសំដៅលើការទាញយកព័ត៌មានសំខាន់ៗពីពាក្យមួយចំនួន។

ក្នុងនាមជាមនុស្ស យើងយល់ភាសាដោយមិនចាំបាច់គិតច្រើនទេ។ ប្រសិនបើខ្ញុំសុំឱ្យមនុស្សម្នាក់ទៀត "ចាក់អាល់ប៊ុមថ្មីបំផុតរបស់ Taylor Swift" ពួកគេនឹងដឹងដោយស្វ័យប្រវត្តិថាខ្ញុំចង់បានអ្វី។ ចំណែកកុំព្យូទ័រ វាពិបាកជាងនេះ។ វាត្រូវយកពាក្យដែលបានបម្លែងពីសំឡេងទៅជាអត្ថបទ ហើយស្វែងរកព័ត៌មានដូចខាងក្រោម៖

* ត្រូវចាក់តន្ត្រី
* តន្ត្រីនេះជាស្នាដៃរបស់សិល្បករ Taylor Swift
* តន្ត្រីដែលសំដៅដល់គឺជាអាល់ប៊ុមទាំងមូលដែលមានបទចម្រៀងច្រើនតាមលំដាប់
* Taylor Swift មានអាល់ប៊ុមច្រើន ដូច្នេះត្រូវតម្រៀបតាមលំដាប់ពេលវេលា ហើយជ្រើសរើសអាល់ប៊ុមដែលបានចេញផ្សាយថ្មីបំផុត

✅ សូមគិតអំពីប្រយោគផ្សេងៗដែលអ្នកធ្លាប់និយាយនៅពេលស្នើសុំអ្វីមួយ ដូចជាការបញ្ជាទិញកាហ្វេ ឬសុំឱ្យសមាជិកគ្រួសារហុចអ្វីមួយឱ្យអ្នក។ ព្យាយាមបំបែកប្រយោគទាំងនោះជាព័ត៌មានលម្អិតដែលកុំព្យូទ័រត្រូវទាញយក ដើម្បីយល់ប្រយោគនោះ។

ម៉ូដែលយល់ដឹងអំពីភាសា គឺជាម៉ូដែល AI ដែលត្រូវបានបង្រៀនឱ្យទាញយកព័ត៌មានលម្អិតជាក់លាក់ពីភាសា ហើយបន្ទាប់មកត្រូវបានបង្រៀនសម្រាប់កិច្ចការជាក់លាក់ដោយប្រើការរៀនផ្ទេរ ដូចគ្នានឹងរបៀបដែលអ្នកបានបង្រៀនម៉ូដែល Custom Vision ដោយប្រើរូបភាពមួយចំនួនតូច។ អ្នកអាចយកម៉ូដែលមួយ រួចបង្រៀនវាដោយប្រើអត្ថបទដែលអ្នកចង់ឱ្យវាយល់។

## បង្កើតម៉ូដែលយល់ដឹងអំពីភាសា

![និមិត្តសញ្ញា LUIS](../../../../../translated_images/km/luis-logo.5cb4f3e88c020ee6.webp)

អ្នកអាចបង្កើតម៉ូដែលយល់ដឹងអំពីភាសាដោយប្រើ LUIS ដែលជាសេវាកម្មយល់ដឹងអំពីភាសារបស់ Microsoft និងជាផ្នែកមួយនៃ Cognitive Services។

### កិច្ចការ - បង្កើតធនធានសម្រាប់បង្កើតម៉ូដែល

ដើម្បីប្រើ LUIS អ្នកត្រូវបង្កើតធនធានសម្រាប់បង្កើតម៉ូដែល។

1. ប្រើពាក្យបញ្ជាខាងក្រោមដើម្បីបង្កើតធនធានសម្រាប់បង្កើតម៉ូដែលនៅក្នុង `smart-timer` ក្រុមធនធានរបស់អ្នក៖

    ```python
    az cognitiveservices account create --name smart-timer-luis-authoring \
                                        --resource-group smart-timer \
                                        --kind LUIS.Authoring \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    ជំនួស `<location>` ដោយទីតាំងដែលអ្នកបានប្រើនៅពេលបង្កើត Resource Group។

    > ⚠️ LUIS isn't available in all regions, so if you get the following error:
    >
    > ```output
    > InvalidApiSetId: The account type 'LUIS.Authoring' is either invalid or unavailable in given region.
    > ```
    >
    > ជ្រើសរើសតំបន់ផ្សេង។

    This will create a free-tier LUIS authoring resource.

### កិច្ចការ - បង្កើតកម្មវិធីយល់ដឹងអំពីភាសា

1. បើកវិបផតថល LUIS នៅ [luis.ai](https://luis.ai?WT.mc_id=academic-17441-jabenn) ក្នុងកម្មវិធីរុករករបស់អ្នក ហើយចូលដោយប្រើគណនីដដែលដែលអ្នកបានប្រើសម្រាប់ Azure។

1. ធ្វើតាមការណែនាំក្នុងប្រអប់ ដើម្បីជ្រើសរើសការជាវ Azure របស់អ្នក រួចជ្រើសរើស `smart-timer-luis-authoring` ធនធានដែលអ្នកទើបតែបង្កើត។

1. ពីបញ្ជី *កម្មវិធីសន្ទនា* ជ្រើសរើសប៊ូតុង **កម្មវិធីថ្មី** ដើម្បីបង្កើតកម្មវិធីថ្មី។ ដាក់ឈ្មោះកម្មវិធីថ្មី `smart-timer`, ហើយកំណត់ *វប្បធម៌* ជាភាសារបស់អ្នក។

    > 💁 មានវាលសម្រាប់ធនធានព្យាករណ៍។ អ្នកអាចបង្កើតធនធានទីពីរសម្រាប់តែការព្យាករណ៍ ប៉ុន្តែធនធានបង្កើតម៉ូដែលឥតគិតថ្លៃអនុញ្ញាតឱ្យធ្វើការព្យាករណ៍ 1,000 ដងក្នុងមួយខែ ដែលគួរតែគ្រប់គ្រាន់សម្រាប់ការអភិវឌ្ឍ ដូច្នេះអ្នកអាចទុកវាចោលបាន។

1. អានសេចក្ដីណែនាំដែលបង្ហាញឡើងបន្ទាប់ពីអ្នកបង្កើតកម្មវិធី ដើម្បីយល់ពីជំហានដែលអ្នកត្រូវអនុវត្តដើម្បីបង្រៀនម៉ូដែលយល់ដឹងអំពីភាសា។ បិទសេចក្ដីណែនាំនេះនៅពេលអ្នករួចរាល់។

## ចេតនា និងអង្គធាតុ

ការយល់ដឹងអំពីភាសាផ្អែកលើ *ចេតនា* និង *អង្គធាតុ*. ចេតនាគឺជាគោលបំណងរបស់ពាក្យ ឧទាហរណ៍ ចាក់តន្ត្រី កំណត់ម៉ោង ឬបញ្ជាទិញអាហារ។ អង្គធាតុគឺជាអ្វីដែលចេតនាសំដៅទៅលើ ដូចជា អាល់ប៊ុម រយៈពេលកំណត់ម៉ោង ឬប្រភេទអាហារ។ ប្រយោគនីមួយៗដែលម៉ូដែលបកស្រាយ គួរតែមានចេតនាយ៉ាងតិចមួយ ហើយអាចមានអង្គធាតុមួយ ឬច្រើន។

ឧទាហរណ៍មួយចំនួន៖

| ប្រយោគ                                            | ចេតនា           | អង្គធាតុ                                   |
| --------------------------------------------------- | ---------------- | ------------------------------------------ |
| "ចាក់អាល់ប៊ុមថ្មីបំផុតរបស់ Taylor Swift"             | *ចាក់តន្ត្រី*     | *អាល់ប៊ុមថ្មីបំផុតរបស់ Taylor Swift*         |
| "កំណត់ម៉ោង ៣ នាទី"                              | *កំណត់ម៉ោង*    | *៣ នាទី*                                |
| "បោះបង់ម៉ោងរបស់ខ្ញុំ"                                   | *បោះបង់ម៉ោង* | គ្មាន                                       |
| "បញ្ជាទិញភីហ្សាម្នាស់ធំ ៣ ភីហ្សា និងសាឡាត់ Caesar មួយ" | *បញ្ជាទិញអាហារ*     | *ភីហ្សាម្នាស់ធំ ៣ ភីហ្សា*, *សាឡាត់ Caesar* |

✅ ចំពោះប្រយោគដែលអ្នកបានគិតពីមុន តើចេតនា និងអង្គធាតុណាខ្លះមាននៅក្នុងប្រយោគនោះ?

ដើម្បីបង្រៀន LUIS ដំបូងអ្នកកំណត់អង្គធាតុ។ អង្គធាតុទាំងនេះអាចជាបញ្ជីពាក្យថេរ ឬអាចរៀនពីអត្ថបទ។ ឧទាហរណ៍ អ្នកអាចផ្ដល់បញ្ជីអាហារដែលមានក្នុងម៉ឺនុយរបស់អ្នក រួមជាមួយទម្រង់ផ្សេងៗ (ឬពាក្យមានន័យដូច) នៃពាក្យនីមួយៗ ដូចជា *egg plant* និង *aubergine* ជាទម្រង់ផ្សេងៗនៃ *aubergine*. LUIS ក៏មានអង្គធាតុដែលបានបង្កើតជាមុនដែលអាចប្រើបាន ដូចជាលេខ និងទីតាំង។

សម្រាប់ការកំណត់ម៉ោង អ្នកអាចមានអង្គធាតុមួយដែលប្រើអង្គធាតុលេខដែលបានបង្កើតជាមុនសម្រាប់ពេលវេលា និងអង្គធាតុមួយទៀតសម្រាប់ឯកតា ដូចជានាទី និងវិនាទី។ ឯកតានីមួយៗអាចមានទម្រង់ច្រើន ដើម្បីគ្របដណ្ដប់លើទម្រង់ឯកវចនៈ និងពហុវចនៈ ដូចជា minute និង minutes។

នៅពេលកំណត់អង្គធាតុរួចហើយ អ្នកបង្កើតចេតនា។ ម៉ូដែលរៀនចេតនាទាំងនេះដោយផ្អែកលើប្រយោគឧទាហរណ៍ដែលអ្នកផ្ដល់ឱ្យ (ដែលគេហៅថា ឃ្លាបញ្ចេញ). ឧទាហរណ៍ សម្រាប់ចេតនា *កំណត់ម៉ោង* អ្នកអាចផ្ដល់ប្រយោគដូចខាងក្រោម៖

* `set a 1 second timer`
* `set a timer for 1 minute and 12 seconds`
* `set a timer for 3 minutes`
* `set a 9 minute 30 second timer`

បន្ទាប់មកអ្នកប្រាប់ LUIS ថាផ្នែកណាខ្លះនៃប្រយោគទាំងនេះត្រូវផ្គូផ្គងនឹងអង្គធាតុ៖

![ប្រយោគ «កំណត់ម៉ោងរយៈពេល ១ នាទី និង ១២ វិនាទី» ដែលបានបំបែកជាអង្គធាតុ](../../../../../translated_images/km/sentence-as-intent-entities.301401696f992259.webp)

ប្រយោគ `set a timer for 1 minute and 12 seconds` មានចេតនា `set timer`. វាក៏មានអង្គធាតុ ២ ដែលមានតម្លៃ ២ ដែរ៖

|            | ពេលវេលា | ឯកតា   |
| ---------- | ---: | ------ |
| ១ នាទី   | 1    | នាទី |
| ១២ វិនាទី | 12   | វិនាទី |

ដើម្បីបង្រៀនម៉ូដែលឱ្យបានល្អ អ្នកត្រូវមានប្រយោគឧទាហរណ៍ផ្សេងៗជាច្រើន ដើម្បីគ្របដណ្ដប់លើវិធីផ្សេងៗដែលមនុស្សអាចស្នើសុំរឿងដូចគ្នា។

> 💁 ដូចម៉ូដែល AI ផ្សេងទៀតដែរ កាលណាទិន្នន័យដែលអ្នកប្រើសម្រាប់បង្រៀនមានច្រើន និងត្រឹមត្រូវជាង នោះម៉ូដែលកាន់តែល្អ។

✅ សូមគិតអំពីវិធីផ្សេងៗដែលអ្នកអាចប្រើដើម្បីស្នើសុំរឿងដដែល ហើយរំពឹងថាមនុស្សម្នាក់នឹងយល់។

### កិច្ចការ - បន្ថែមអង្គធាតុទៅម៉ូដែលយល់ដឹងអំពីភាសា

សម្រាប់កម្មវិធីកំណត់ម៉ោង អ្នកត្រូវបន្ថែមអង្គធាតុ ២ គឺមួយសម្រាប់ឯកតាពេលវេលា (នាទី ឬវិនាទី)និងមួយទៀតសម្រាប់ចំនួននាទី ឬវិនាទី។

អ្នកអាចស្វែងរកសេចក្ដីណែនាំអំពីការប្រើវិបផតថល LUIS នៅក្នុង [Quickstart៖ បង្កើតកម្មវិធីរបស់អ្នកក្នុងឯកសារវិបផតថល LUIS នៅលើ Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/luis/luis-get-started-create-app?WT.mc_id=academic-17441-jabenn).

1. ពីវិបផតថល LUIS ជ្រើសរើសផ្ទាំង *អង្គធាតុ* ហើយបន្ថែមអង្គធាតុដែលបានបង្កើតជាមុន *លេខ* ដោយជ្រើសរើសប៊ូតុង **បន្ថែមអង្គធាតុដែលបានបង្កើតជាមុន** បន្ទាប់មកជ្រើសរើស *លេខ* ពីបញ្ជី។

1. បង្កើតអង្គធាតុថ្មីសម្រាប់ឯកតាពេលវេលា ដោយប្រើប៊ូតុង **បង្កើត** ។ ដាក់ឈ្មោះឱ្យអង្គធាតុ `time unit` ហើយកំណត់ប្រភេទជា *បញ្ជី*. បន្ថែមតម្លៃសម្រាប់ `minute` និង `second` ទៅក្នុងបញ្ជី *តម្លៃដែលបានធ្វើឱ្យមានស្តង់ដារ* ដោយបន្ថែមទម្រង់ឯកវចនៈ និងពហុវចនៈទៅក្នុងបញ្ជី *ពាក្យមានន័យដូច* ។ ចុច `return` បន្ទាប់ពីបន្ថែមពាក្យមានន័យដូចនីមួយៗ ដើម្បីបន្ថែមវាទៅក្នុងបញ្ជី។

    | តម្លៃដែលបានធ្វើឱ្យមានស្តង់ដារ | ពាក្យមានន័យដូច        |
    | ---------------- | --------------- |
    | នាទី           | minute, minutes |
    | វិនាទី           | second, seconds |

### កិច្ចការ - បន្ថែមចេតនាទៅម៉ូដែលយល់ដឹងអំពីភាសា

1. ពីផ្ទាំង *ចេតនា* ជ្រើសរើសប៊ូតុង **បង្កើត** ដើម្បីបង្កើតចេតនាថ្មី។ ដាក់ឈ្មោះចេតនានេះ `set timer`.

1. នៅក្នុងឧទាហរណ៍ សូមបញ្ចូលវិធីផ្សេងៗក្នុងការកំណត់ម៉ោង ដោយប្រើទាំងនាទី វិនាទី និងការរួមបញ្ចូលនាទីនិងវិនាទី។ ឧទាហរណ៍៖

    * `set a 1 second timer`
    * `set a 4 minute timer`
    * `set a four minute six second timer`
    * `set a 9 minute 30 second timer`
    * `set a timer for 1 minute and 12 seconds`
    * `set a timer for 3 minutes`
    * `set a timer for 3 minutes and 1 second`
    * `set a timer for three minutes and one second`
    * `set a timer for 1 minute and 1 second`
    * `set a timer for 30 seconds`
    * `set a timer for 1 second`

    ប្ដូររវាងលេខសរសេរជាពាក្យ និងលេខជាតួលេខ ដើម្បីឱ្យម៉ូដែលរៀនគ្រប់គ្រងបានទាំងពីរទម្រង់។

1. នៅពេលអ្នកបញ្ចូលឧទាហរណ៍នីមួយៗ LUIS នឹងចាប់ផ្ដើមរកឃើញអង្គធាតុ ហើយគូសបន្ទាត់ក្រោម និងដាក់ស្លាកអង្គធាតុដែលវារកឃើញ។

    ![ឧទាហរណ៍ដែលលេខ និងឯកតាពេលវេលាត្រូវបាន LUIS គូសបន្ទាត់ក្រោម](../../../../../translated_images/km/luis-intent-examples.25716580b2d2723c.webp)

### កិច្ចការ - បង្រៀន និងសាកល្បងម៉ូដែល

1. នៅពេលកំណត់រចនាសម្ព័ន្ធអង្គធាតុ និងចេតនារួចហើយ អ្នកអាចបង្រៀនម៉ូដែលដោយប្រើប៊ូតុង **បង្រៀន** នៅលើម៉ឺនុយខាងលើ។ ជ្រើសរើសប៊ូតុងនេះ ហើយម៉ូដែលគួរតែត្រូវបានបង្រៀនក្នុងរយៈពេលពីរបីវិនាទី។ ប៊ូតុងនឹងប្រែជាពណ៌ប្រផេះនៅពេលកំពុងបង្រៀន ហើយនឹងអាចប្រើបានម្ដងទៀតនៅពេលរួចរាល់។

1. ជ្រើសរើសប៊ូតុង **សាកល្បង** ពីម៉ឺនុយខាងលើ ដើម្បីសាកល្បងម៉ូដែលយល់ដឹងអំពីភាសា។ បញ្ចូលអត្ថបទដូចជា `set a timer for 5 minutes and 4 seconds` រួចចុច Enter។ ប្រយោគនឹងបង្ហាញក្នុងប្រអប់នៅក្រោមប្រអប់អត្ថបទដែលអ្នកបានវាយ ហើយនៅខាងក្រោមនោះនឹងមាន *ចេតនាលេចធ្លោបំផុត*, ឬចេតនាដែលត្រូវបានរកឃើញថាមានប្រូបាប៊ីលីតេខ្ពស់បំផុត។ វាគួរតែជា `set timer`។ បន្ទាប់ពីឈ្មោះចេតនា នឹងមានប្រូបាប៊ីលីតេដែលបង្ហាញថាចេតនាដែលបានរកឃើញនោះត្រឹមត្រូវកម្រិតណា។

1. ជ្រើសរើស **ជម្រើសពិនិត្យ** ដើម្បីមើលការបំបែកលទ្ធផល។ អ្នកនឹងឃើញចេតនាដែលមានពិន្ទុខ្ពស់បំផុត និងភាគរយប្រូបាប៊ីលីតេរបស់វា ព្រមទាំងបញ្ជីអង្គធាតុដែលបានរកឃើញ។

1. បិទផ្ទាំង *សាកល្បង* នៅពេលអ្នកសាកល្បងរួចរាល់។

### កិច្ចការ - បោះផ្សាយម៉ូដែល

ដើម្បីប្រើម៉ូដែលនេះពីកូដ អ្នកត្រូវបោះផ្សាយវា។ នៅពេលបោះផ្សាយពី LUIS អ្នកអាចបោះផ្សាយទៅកាន់បរិស្ថាន staging សម្រាប់សាកល្បង ឬបរិស្ថាន product សម្រាប់ការចេញផ្សាយពេញលេញ។ សម្រាប់មេរៀននេះ បរិស្ថាន staging គឺគ្រប់គ្រាន់ហើយ។

1. ពីវិបផតថល LUIS ជ្រើសរើសប៊ូតុង **បោះផ្សាយ** ពីម៉ឺនុយខាងលើ។

1. ត្រូវប្រាកដថា *រន្ធ Staging* ត្រូវបានជ្រើសរើស រួចជ្រើសរើស **រួចរាល់**. អ្នកនឹងឃើញការជូនដំណឹងនៅពេលកម្មវិធីត្រូវបានបោះផ្សាយ។

1. អ្នកអាចសាកល្បងវាដោយប្រើ curl។ ដើម្បីបង្កើតពាក្យបញ្ជា curl អ្នកត្រូវការតម្លៃបី គឺ endpoint, លេខសម្គាល់កម្មវិធី (លេខសម្គាល់កម្មវិធី) និងសោ API។ អ្នកអាចចូលប្រើវាបានពីផ្ទាំង **គ្រប់គ្រង** ដែលអាចជ្រើសរើសបានពីម៉ឺនុយខាងលើ។

    1. ពីផ្នែក *ការកំណត់* សូមចម្លងលេខសម្គាល់កម្មវិធី

    1. ពីផ្នែក *ធនធាន Azure* ជ្រើសរើស *ធនធានបង្កើតម៉ូដែល*, ហើយចម្លង *សោចម្បង* និង *URL Endpoint*

1. ដំណើរការពាក្យបញ្ជា curl ខាងក្រោមក្នុងប្រអប់បញ្ចូលពាក្យបញ្ជា ឬស្ថានីយរបស់អ្នក៖

    ```sh
    curl "<endpoint url>/luis/prediction/v3.0/apps/<app id>/slots/staging/predict" \
          --request GET \
          --get \
          --data "subscription-key=<primary key>" \
          --data "verbose=false" \
          --data "show-all-intents=true" \
          --data-urlencode "query=<sentence>"
    ```

    ជំនួស `<endpoint url>` ដោយ URL Endpoint ពីផ្នែក *ធនធាន Azure* ។

    Replace `<app id>` with the App ID from the *Settings* section.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section.

    Replace `<sentence>` with the sentence you want to test with.

1. លទ្ធផលនៃការហៅនេះនឹងជាឯកសារ JSON ដែលរៀបរាប់លម្អិតអំពីសំណួរ គោលបំណងកំពូល និងបញ្ជីអង្គភាពដែលបែងចែកតាមប្រភេទ។

    ```JSON
    {
        "query": "set a timer for 45 minutes and 12 seconds",
        "prediction": {
            "topIntent": "set timer",
            "intents": {
                "set timer": {
                    "score": 0.97031575
                },
                "None": {
                    "score": 0.02205793
                }
            },
            "entities": {
                "number": [
                    45,
                    12
                ],
                "time-unit": [
                    [
                        "minute"
                    ],
                    [
                        "second"
                    ]
                ]
            }
        }
    }
    ```

    JSON ខាងលើបានមកពីការសាកសួរដោយប្រើ `set a timer for 45 minutes and 12 seconds`:

    * The `set timer` was the top intent with a probability of 97%.
    * Two *number* entities were detected, `45` and `12`.
    * Two *time-unit* entities were detected, `minute` and `second`.

## ប្រើម៉ូដែលស្វែងយល់ភាសា

បន្ទាប់ពីបោះពុម្ពផ្សាយរួច អាចហៅម៉ូដែល LUIS ពីកូដបាន។ នៅក្នុងមេរៀនមុនៗ អ្នកបានប្រើ IoT Hub ដើម្បីគ្រប់គ្រងការទំនាក់ទំនងជាមួយសេវាកម្ម cloud ដោយផ្ញើទិន្នន័យ telemetry និងរង់ចាំស្តាប់ពាក្យបញ្ជា។ ដំណើរការនេះមានលក្ខណៈអសមកាលខ្លាំងណាស់ ព្រោះបន្ទាប់ពីផ្ញើ telemetry ហើយ កូដរបស់អ្នកមិនរង់ចាំការឆ្លើយតបទេ ហើយប្រសិនបើសេវាកម្ម cloud ដាច់ អ្នកនឹងមិនដឹងឡើយ។

ចំពោះឧបករណ៍កំណត់ម៉ោងឆ្លាតវៃ យើងចង់បានការឆ្លើយតបភ្លាមៗ ដើម្បីឱ្យយើងអាចប្រាប់អ្នកប្រើថាបានកំណត់ម៉ោងរួចហើយ ឬជូនដំណឹងពួកគេថាសេវាកម្ម cloud មិនអាចប្រើបាន។ ដើម្បីធ្វើដូចនេះ ឧបករណ៍ IoT របស់យើងនឹងហៅ web endpoint ដោយផ្ទាល់ ជំនួសឱ្យការពឹងផ្អែកលើ IoT Hub។

ជំនួសឱ្យការហៅ LUIS ពីឧបករណ៍ IoT អ្នកអាចប្រើកូដ serverless ជាមួយប្រភេទ trigger ផ្សេង គឺ HTTP trigger។ វាអនុញ្ញាតឱ្យ function app របស់អ្នកស្តាប់ REST requests និងឆ្លើយតបទៅនឹងវា។ មុខងារនេះនឹងជា REST endpoint ដែលឧបករណ៍របស់អ្នកអាចហៅបាន។

> 💁 ទោះបីអ្នកអាចហៅ LUIS ដោយផ្ទាល់ពីឧបករណ៍ IoT ក៏ដោយ ការប្រើអ្វីមួយដូចជាកូដ serverless គឺប្រសើរជាង។ វិធីនេះ នៅពេលអ្នកចង់ប្តូរ LUIS app ដែលអ្នកហៅ ឧទាហរណ៍ នៅពេលអ្នកបង្វឹកម៉ូដែលឱ្យប្រសើរជាងមុន ឬបង្វឹកម៉ូដែលជាភាសាផ្សេង អ្នកគ្រាន់តែធ្វើបច្ចុប្បន្នភាពកូដ cloud របស់អ្នកប៉ុណ្ណោះ មិនចាំបាច់ដាក់ពង្រាយកូដឡើងវិញទៅកាន់ឧបករណ៍ IoT រាប់ពាន់ ឬរាប់លានគ្រឿងទេ។

### កិច្ចការ - បង្កើតកម្មវិធីមុខងារ serverless

1. បង្កើតកម្មវិធី Azure Functions ឈ្មោះ `smart-timer-trigger`ហើយបើកវាក្នុង VS Code

1. បន្ថែម HTTP trigger ទៅក្នុងកម្មវិធីនេះ ដោយដាក់ឈ្មោះថា `speech-trigger` ដោយប្រើពាក្យបញ្ជាខាងក្រោមនៅក្នុង terminal របស់ VS Code៖

    ```sh
    func new --name text-to-timer --template "HTTP trigger"
    ```

    វានឹងបង្កើត HTTP trigger ឈ្មោះ `text-to-timer`.

1. សាកល្បង HTTP trigger ដោយដំណើរការ functions app។ នៅពេលវាដំណើរការ អ្នកនឹងឃើញ endpoint រាយបញ្ជីនៅក្នុងលទ្ធផល៖

    ```output
    Functions:
    
            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    ```

    សាកល្បងវាដោយបើក [http://localhost:7071/api/text-to-timer](http://localhost:7071/api/text-to-timer) URL ក្នុងកម្មវិធីរុករករបស់អ្នក។

    ```output
    This HTTP triggered function executed successfully. Pass a name in the query string or in the request body for a personalized response.
    ```

### កិច្ចការ - ប្រើម៉ូដែលស្វែងយល់ភាសា

1. SDK សម្រាប់ LUIS មាននៅក្នុងកញ្ចប់ Pip។ បន្ថែមបន្ទាត់ខាងក្រោមទៅក្នុងឯកសារ `requirements.txt` ដើម្បីបន្ថែមការពឹងផ្អែកលើកញ្ចប់នេះ៖

    ```sh
    azure-cognitiveservices-language-luis
    ```

1. ត្រូវប្រាកដថា virtual environment សកម្មនៅក្នុង terminal របស់ VS Code ហើយដំណើរការពាក្យបញ្ជាខាងក្រោម ដើម្បីដំឡើងកញ្ចប់ Pip៖

    ```sh
    pip install -r requirements.txt
    ```

    > 💁 ប្រសិនបើអ្នកមានកំហុស អ្នកប្រហែលជាត្រូវធ្វើបច្ចុប្បន្នភាព pip ដោយប្រើពាក្យបញ្ជាខាងក្រោម៖
    >
    > ```sh
    > pip install --upgrade pip
    > ```

1. បន្ថែមធាតុថ្មីទៅក្នុងឯកសារ `local.settings.json` សម្រាប់ LUIS API Key, Endpoint URL និង App ID របស់អ្នកពីផ្ទាំង **គ្រប់គ្រង** នៃ LUIS portal៖

    ```JSON
    "LUIS_KEY": "<primary key>",
    "LUIS_ENDPOINT_URL": "<endpoint url>",
    "LUIS_APP_ID": "<app id>"
    ```

    ជំនួស `<endpoint url>` ដោយប្រើ Endpoint URL ពី *ធនធាន Azure* ផ្នែកនៃផ្ទាំង **គ្រប់គ្រង** ។ វានឹងជា `https://<location>.api.cognitive.microsoft.com/`.

    Replace `<app id>` with the App ID from the *Settings* section of the **MANAGE** tab.

    Replace `<primary key>` with the Primary Key from the *Azure Resources* section of the **MANAGE** tab.

1. បន្ថែម imports ខាងក្រោមទៅក្នុងឯកសារ `__init__.py` ៖

    ```python
    import json
    import os
    from azure.cognitiveservices.language.luis.runtime import LUISRuntimeClient
    from msrest.authentication import CognitiveServicesCredentials
    ```

    វានាំចូលបណ្ណាល័យប្រព័ន្ធមួយចំនួន ព្រមទាំងបណ្ណាល័យសម្រាប់ធ្វើអន្តរកម្មជាមួយ LUIS។

1. លុបមាតិកានៅក្នុង `main` method ហើយបន្ថែមកូដខាងក្រោម៖

    ```python
    luis_key = os.environ['LUIS_KEY']
    endpoint_url = os.environ['LUIS_ENDPOINT_URL']
    app_id = os.environ['LUIS_APP_ID']
    
    credentials = CognitiveServicesCredentials(luis_key)
    client = LUISRuntimeClient(endpoint=endpoint_url, credentials=credentials)
    ```

    វាផ្ទុកតម្លៃដែលអ្នកបានបន្ថែមទៅក្នុងឯកសារ `local.settings.json` សម្រាប់ LUIS app របស់អ្នក បង្កើតវត្ថុ credentials ដោយប្រើ API key របស់អ្នក បន្ទាប់មកបង្កើតវត្ថុ LUIS client ដើម្បីធ្វើអន្តរកម្មជាមួយ LUIS app របស់អ្នក។

1. HTTP trigger នេះនឹងត្រូវបានហៅដោយបញ្ជូនអត្ថបទដែលត្រូវស្វែងយល់ជា JSON ដែលអត្ថបទស្ថិតនៅក្នុង property ឈ្មោះ `text`។ កូដខាងក្រោមស្រង់តម្លៃចេញពី body នៃ HTTP request ហើយកត់ត្រាវាទៅក្នុង console។ បន្ថែមកូដនេះទៅក្នុង `main` function៖

    ```python
    req_body = req.get_json()
    text = req_body['text']
    logging.info(f'Request - {text}')
    ```

1. ការទស្សន៍ទាយត្រូវបានស្នើសុំពី LUIS ដោយផ្ញើ prediction request ដែលជាឯកសារ JSON មានអត្ថបទសម្រាប់ទស្សន៍ទាយ។ បង្កើតវាដោយប្រើកូដខាងក្រោម៖

    ```python
    prediction_request = { 'query' : text }
    ```

1. បន្ទាប់មក អាចផ្ញើ request នេះទៅ LUIS ដោយប្រើ staging slot ដែល app របស់អ្នកត្រូវបានបោះពុម្ពផ្សាយទៅ៖

    ```python
    prediction_response = client.prediction.get_slot_prediction(app_id, 'Staging', prediction_request)
    ```

1. ការឆ្លើយតបនៃការទស្សន៍ទាយមានគោលបំណងកំពូល ដែលជាគោលបំណងមានពិន្ទុទស្សន៍ទាយខ្ពស់បំផុត រួមជាមួយអង្គភាពនានា។ ប្រសិនបើគោលបំណងកំពូលគឺ `set timer`នោះអាចអានអង្គភាពដើម្បីទទួលបានពេលវេលាដែលត្រូវការសម្រាប់ឧបករណ៍កំណត់ម៉ោង៖

    ```python
    if prediction_response.prediction.top_intent == 'set timer':
        numbers = prediction_response.prediction.entities['number']
        time_units = prediction_response.prediction.entities['time unit']
        total_seconds = 0
    ```

    អង្គភាព `number` នឹងជាអារេនៃចំនួន។ ឧទាហរណ៍ ប្រសិនបើអ្នកនិយាយថា *"កំណត់ម៉ោងរយៈពេលបួននាទី 17 វិនាទី."*, នោះ `number` អារេនឹងមានចំនួនគត់ 2 គឺ 4 និង 17។

    The `time unit` entities will be an array of arrays of strings, with each time unit as an array of strings inside the array. For example, if you said *"Set a four minute 17 second timer."*, then the `time unit` array will contain 2 arrays with single values each - `['minute']` and `['second']`.

    The JSON version of these entities for *"Set a four minute 17 second timer."* is:

    ```json
    {
        "number": [4, 17],
        "time unit": [
            ["minute"],
            ["second"]
        ]
    }
    ```

    កូដនេះក៏កំណត់ចំនួនពេលវេលាសរុបជាវិនាទីសម្រាប់ឧបករណ៍កំណត់ម៉ោងផងដែរ។ តម្លៃនេះនឹងត្រូវបានបំពេញដោយតម្លៃពីអង្គភាព។

1. អង្គភាពមិនត្រូវបានភ្ជាប់គ្នាទេ ប៉ុន្តែយើងអាចសន្មត់អំពីវាបានខ្លះៗ។ វានឹងមានលំដាប់ដូចលំដាប់ដែលបាននិយាយ ដូច្នេះអាចប្រើទីតាំងក្នុងអារេដើម្បីកំណត់ថាចំនួនណាត្រូវនឹងឯកតាពេលវេលាណា។ ឧទាហរណ៍៖

    * *"កំណត់ម៉ោង 30 វិនាទី"* - វានឹងមានចំនួនមួយ `30`និងឯកតាពេលវេលាមួយ `second` ដូច្នេះចំនួនតែមួយនឹងត្រូវនឹងឯកតាពេលវេលាតែមួយ។
    * *"កំណត់ម៉ោង 2 នាទី និង 30 វិនាទី"* - វានឹងមានចំនួនពីរ `2` និង `30`និងឯកតាពេលវេលាពីរ `minute` និង `second` ដូច្នេះចំនួនដំបូងនឹងត្រូវនឹងឯកតាពេលវេលាដំបូង (2 នាទី)ហើយចំនួនទីពីរនឹងត្រូវនឹងឯកតាពេលវេលាទីពីរ (30 វិនាទី).

    កូដខាងក្រោមទទួលបានចំនួនធាតុនៅក្នុងអង្គភាពចំនួន ហើយប្រើវាដើម្បីស្រង់ធាតុដំបូងពីអារេនីមួយៗ បន្ទាប់មកធាតុទីពីរ និងបន្តបន្ទាប់។ បន្ថែមវានៅក្នុងប្លុក `if` ។

    ```python
    for i in range(0, len(numbers)):
        number = numbers[i]
        time_unit = time_units[i][0]
    ```

    ចំពោះ *"កំណត់ម៉ោងរយៈពេលបួននាទី 17 វិនាទី."*, វានឹងធ្វើរង្វិលជុំពីរដង ដោយផ្តល់តម្លៃដូចខាងក្រោម៖

    | loop count | `number` | `time_unit` |
    | ---------: | -------: | ----------- |
    | 0          | 4        | minute      |
    | 1          | 17       | second      |

1. នៅក្នុងរង្វិលជុំនេះ ប្រើចំនួន និងឯកតាពេលវេលាដើម្បីគណនាពេលវេលាសរុបសម្រាប់ឧបករណ៍កំណត់ម៉ោង ដោយបន្ថែម 60 វិនាទីសម្រាប់រាល់នាទី និងបន្ថែមចំនួនវិនាទីសម្រាប់វិនាទីនីមួយៗ។

    ```python
    if time_unit == 'minute':
        total_seconds += number * 60
    else:
        total_seconds += number
    ```

1. នៅខាងក្រៅរង្វិលជុំនេះដែលឆ្លងកាត់អង្គភាព សូមកត់ត្រាពេលវេលាសរុបសម្រាប់ឧបករណ៍កំណត់ម៉ោង៖

    ```python
    logging.info(f'Timer required for {total_seconds} seconds')
    ```

1. ចំនួនវិនាទីត្រូវតែត្រឡប់ពី function ជា HTTP response។ នៅចុងបញ្ចប់នៃប្លុក `if` បន្ថែមអត្ថបទខាងក្រោម៖

    ```python
    payload = {
        'seconds': total_seconds
    }
    return func.HttpResponse(json.dumps(payload), status_code=200)
    ```

    កូដនេះបង្កើត payload ដែលមានចំនួនវិនាទីសរុបសម្រាប់ឧបករណ៍កំណត់ម៉ោង បម្លែងវាទៅជាខ្សែអក្សរ JSON ហើយត្រឡប់វាជាលទ្ធផល HTTP ជាមួយ status code 200 ដែលមានន័យថាការហៅបានជោគជ័យ។

1. ចុងក្រោយ នៅខាងក្រៅប្លុក `if` គ្រប់គ្រងករណីដែលមិនស្គាល់គោលបំណង ដោយត្រឡប់កូដកំហុស៖

    ```python
    return func.HttpResponse(status_code=404)
    ```

    404 គឺជា status code សម្រាប់ *រកមិនឃើញ*.

1. ដំណើរការ function app ហើយសាកល្បងវាដោយប្រើ curl។

    ```sh
    curl --request POST 'http://localhost:7071/api/text-to-timer' \
         --header 'Content-Type: application/json' \
         --include \
         --data '{"text":"<text>"}'
    ```

    ជំនួស `<text>` ដោយអត្ថបទនៃសំណើរបស់អ្នក ឧទាហរណ៍ `set a 2 minutes 27 second timer`.

    You will see the following output from the functions app:

    ```output
    Functions:

            text-to-timer: [GET,POST] http://localhost:7071/api/text-to-timer
    
    For detailed output, run func with --verbose flag.
    [2021-06-26T19:45:14.502Z] Worker process started and initialized.
    [2021-06-26T19:45:19.338Z] Host lock lease acquired by instance ID '000000000000000000000000951CAE4E'.
    [2021-06-26T19:45:52.059Z] Executing 'Functions.text-to-timer' (Reason='This function was programmatically called via the host APIs.', Id=f68bfb90-30e4-47a5-99da-126b66218e81)
    [2021-06-26T19:45:53.577Z] Timer required for 147 seconds
    [2021-06-26T19:45:53.746Z] Executed 'Functions.text-to-timer' (Succeeded, Id=f68bfb90-30e4-47a5-99da-126b66218e81, Duration=1750ms)
    ```

    ការហៅ curl នឹងត្រឡប់លទ្ធផលដូចខាងក្រោម៖

    ```output
    HTTP/1.1 200 OK
    Date: Tue, 29 Jun 2021 01:14:11 GMT
    Content-Type: text/plain; charset=utf-8
    Server: Kestrel
    Transfer-Encoding: chunked
    
    {"seconds": 147}
    ```

    ចំនួនវិនាទីសម្រាប់ឧបករណ៍កំណត់ម៉ោងស្ថិតនៅក្នុងតម្លៃ `"seconds"` ។

> 💁 អ្នកអាចរកឃើញកូដនេះនៅក្នុងថត [code/functions](../../../../../6-consumer/lessons/2-language-understanding/code/functions) ។

### កិច្ចការ - ធ្វើឱ្យឧបករណ៍ IoT របស់អ្នកអាចប្រើ function បាន

1. ដើម្បីឱ្យឧបករណ៍ IoT របស់អ្នកហៅ REST endpoint របស់អ្នកបាន វាត្រូវដឹង URL។ នៅពេលអ្នកចូលប្រើវាមុននេះ អ្នកបានប្រើ `localhost`ដែលជាផ្លូវកាត់សម្រាប់ចូលប្រើ REST endpoints នៅលើម៉ាស៊ីនរបស់អ្នក។ ដើម្បីអនុញ្ញាតឱ្យឧបករណ៍ IoT របស់អ្នកចូលប្រើបាន អ្នកត្រូវបោះពុម្ពផ្សាយទៅកាន់ cloud ឬទទួលបានអាសយដ្ឋាន IP របស់អ្នក ដើម្បីចូលប្រើវាក្នុងមូលដ្ឋាន។

    > ⚠️ ប្រសិនបើអ្នកកំពុងប្រើ Wio Terminal ការដំណើរការ function app ក្នុងមូលដ្ឋានគឺងាយស្រួលជាង ព្រោះវាពឹងផ្អែកលើបណ្ណាល័យមួយចំនួន ដែលមានន័យថាអ្នកមិនអាចដាក់ពង្រាយ function app តាមរបៀបដូចមុនបានទេ។ ដំណើរការ function app ក្នុងមូលដ្ឋាន ហើយចូលប្រើវាតាមរយៈអាសយដ្ឋាន IP របស់កុំព្យូទ័រអ្នក។ ប្រសិនបើអ្នកចង់ដាក់ពង្រាយទៅ cloud ព័ត៌មានអំពីរបៀបធ្វើនេះនឹងមាននៅក្នុងមេរៀនក្រោយ។

    * បោះពុម្ពផ្សាយ Functions app - អនុវត្តតាមការណែនាំក្នុងមេរៀនមុនៗ ដើម្បីបោះពុម្ពផ្សាយ functions app របស់អ្នកទៅ cloud។ បន្ទាប់ពីបោះពុម្ពផ្សាយរួច URL នឹងជា `https://<APP_NAME>.azurewebsites.net/api/text-to-timer`ដែល `<APP_NAME>` នឹងជាឈ្មោះ functions app របស់អ្នក។ ត្រូវប្រាកដថាបោះពុម្ពផ្សាយ local settings ផងដែរ។

      នៅពេលប្រើ HTTP triggers វាត្រូវបានការពារតាមលំនាំដើមដោយ function app key។ ដើម្បីទទួលបាន key នេះ សូមដំណើរការពាក្យបញ្ជាខាងក្រោម៖

      ```sh
      az functionapp keys list --resource-group smart-timer \
                               --name <APP_NAME>                               
      ```

      ចម្លងតម្លៃនៃធាតុ `default` ពីផ្នែក `functionKeys` ។

      ```output
      {
        "functionKeys": {
          "default": "sQO1LQaeK9N1qYD6SXeb/TctCmwQEkToLJU6Dw8TthNeUH8VA45hlA=="
        },
        "masterKey": "RSKOAIlyvvQEQt9dfpabJT018scaLpQu9p1poHIMCxx5LYrIQZyQ/g==",
        "systemKeys": {}
      }
      ```

      ត្រូវបន្ថែម key នេះជាប៉ារ៉ាម៉ែត្រសំណួរទៅក្នុង URL ដូច្នេះ URL ចុងក្រោយនឹងជា `https://<APP_NAME>.azurewebsites.net/api/text-to-timer?code=<FUNCTION_KEY>`ដែល `<APP_NAME>` នឹងជាឈ្មោះ functions app របស់អ្នក ហើយ  `<FUNCTION_KEY>` នឹងជា function key លំនាំដើមរបស់អ្នក។

      > 💁 You can change the type of authorization of the HTTP trigger using `authlevel` setting in the `function.json` file. You can read more about this in the [configuration section of the Azure Functions HTTP trigger documentation on Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python#configuration).

    * Run the functions app locally, and access using the IP address - you can get the IP address of your computer on your local network, and use that to build the URL.

      Find your IP address:

      * On Windows 10, follow the [find your IP address guide](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * On macOS, follow the [how to find you IP address on a Mac guide](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * On linux, follow the section on finding your private IP address in the [how to find your IP address in Linux guide](https://opensource.com/article/18/5/how-find-ip-address-linux)

      Once you have your IP address, you will able to access the function at `http://<IP_ADDRESS>:7071/api/text-to-timer`, where `<IP_ADDRESS>` will be your IP address, for example `http://192.168.1.10:7071/api/text-to-timer`.

      > 💁 Not that this uses port 7071, so after the IP address you will need to have `:7071`.

      > 💁 This will only work if your IoT device is on the same network as your computer.

1. សាកល្បង endpoint ដោយចូលប្រើវាតាមរយៈ curl។

---

## 🚀 បញ្ហាប្រឈម

មានវិធីជាច្រើនដើម្បីស្នើសុំរឿងដូចគ្នា ដូចជាការកំណត់ម៉ោង។ សូមគិតពីវិធីផ្សេងៗដើម្បីធ្វើដូចនេះ ហើយប្រើវិធីទាំងនោះជាឧទាហរណ៍នៅក្នុងកម្មវិធី LUIS របស់អ្នក។ សាកល្បងវិធីទាំងនេះ ដើម្បីមើលថាតើម៉ូដែលរបស់អ្នកអាចដោះស្រាយការស្នើសុំកំណត់ម៉ោងតាមវិធីផ្សេងៗបានល្អកម្រិតណា។

## សំណួរសាកល្បងក្រោយមេរៀន

[សំណួរសាកល្បងក្រោយមេរៀន](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/44)

## ពិនិត្យឡើងវិញ និងសិក្សាដោយខ្លួនឯង

* ស្វែងយល់បន្ថែមអំពី LUIS និងសមត្ថភាពរបស់វានៅលើ [ការយល់ដឹងភាសា (LUIS) ទំព័រឯកសារនៅ Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/luis/?WT.mc_id=academic-17441-jabenn)
* ស្វែងយល់បន្ថែមអំពីការយល់ដឹងភាសានៅលើ [ទំព័រការយល់ដឹងភាសាធម្មជាតិនៅ Wikipedia](https://wikipedia.org/wiki/Natural-language_understanding)
* ស្វែងយល់បន្ថែមអំពី HTTP triggers នៅក្នុង [ឯកសារ HTTP trigger របស់ Azure Functions នៅ Microsoft docs](https://docs.microsoft.com/azure/azure-functions/functions-bindings-http-webhook-trigger?WT.mc_id=academic-17441-jabenn&tabs=python)

## កិច្ចការ

[បោះបង់កម្មវិធីកំណត់ម៉ោង](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->