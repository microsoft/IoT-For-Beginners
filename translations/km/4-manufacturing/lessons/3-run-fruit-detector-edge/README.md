# ដំណើរការឧបករណ៍រកឃើញផ្លែឈើរបស់អ្នកនៅលើឧបករណ៍គែម

![ទិដ្ឋភាពសង្ខេបជាគំនូរដៃនៃមេរៀននេះ](../../../../../translated_images/km/lesson-17.bc333c3c35ba8e42.webp)

> គំនូរដៃដោយ [Nitya Narasimhan](https://github.com/nitya)។ ចុចលើរូបភាពដើម្បីមើលទំហំធំជាងនេះ។

វីដេអូនេះផ្តល់ទិដ្ឋភាពសង្ខេបអំពីការដំណើរការឧបករណ៍ចាត់ថ្នាក់រូបភាពនៅលើឧបករណ៍ IoT ដែលជាប្រធានបទនៃមេរៀននេះ។

[![Custom Vision AI នៅលើ Azure IoT Edge](https://img.youtube.com/vi/_K5fqGLO8us/0.jpg)](https://www.youtube.com/watch?v=_K5fqGLO8us)

## សំណួរមុនមេរៀន

[សំណួរមុនមេរៀន](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/33)

## សេចក្តីណែនាំ

នៅក្នុងមេរៀនមុន អ្នកបានប្រើឧបករណ៍ចាត់ថ្នាក់រូបភាពរបស់អ្នក ដើម្បីចាត់ថ្នាក់ផ្លែឈើទុំ និងមិនទាន់ទុំ ដោយផ្ញើរូបភាពដែលថតបានពីកាមេរ៉ានៅលើឧបករណ៍ IoT របស់អ្នកតាមអ៊ីនធឺណិតទៅកាន់សេវាកម្មលើពពក។ ការហៅសេវាទាំងនេះចំណាយពេល និងប្រាក់ ហើយអាស្រ័យលើប្រភេទទិន្នន័យរូបភាពដែលអ្នកប្រើ វាក៏អាចបង្កផលប៉ះពាល់ដល់ភាពឯកជនផងដែរ។

នៅក្នុងមេរៀននេះ អ្នកនឹងរៀនអំពីរបៀបដំណើរការ (ML) ម៉ូដែលរៀនម៉ាស៊ីននៅលើឧបករណ៍គែម—នៅលើឧបករណ៍ IoT ដែលដំណើរការក្នុងបណ្តាញផ្ទាល់ខ្លួនរបស់អ្នក ជាជាងនៅលើពពក។ អ្នកនឹងរៀនពីអត្ថប្រយោជន៍ និងគុណវិបត្តិនៃការគណនានៅគែម ប្រៀបធៀបនឹងការគណនាលើពពក របៀបដាក់ឱ្យប្រើម៉ូដែល AI របស់អ្នកនៅគែម និងរបៀបចូលប្រើវាពីឧបករណ៍ IoT របស់អ្នក។

នៅក្នុងមេរៀននេះ យើងនឹងរៀបរាប់អំពី៖

* [ការគណនានៅគែម](#edge-computing)
* [Azure IoT Edge](#Azure-IoT-Edge)
* [ចុះបញ្ជីឧបករណ៍ IoT Edge](#register-an-iot-edge-device)
* [ដំឡើងឧបករណ៍ IoT Edge](#set-up-an-iot-edge-device)
* [នាំចេញម៉ូដែលរបស់អ្នក](#export-your-model)
* [រៀបចំកុងតឺន័ររបស់អ្នកសម្រាប់ការដាក់ឱ្យប្រើ](#prepare-your-container-for-deployment)
* [ដាក់ឱ្យប្រើកុងតឺន័ររបស់អ្នក](#deploy-your-container)
* [ប្រើឧបករណ៍ IoT Edge របស់អ្នក](#use-your-iot-edge-device)

## ការគណនានៅគែម

ការគណនានៅគែមគឺជាការដំណើរការទិន្នន័យ IoT នៅជិតកន្លែងដែលទិន្នន័យត្រូវបានបង្កើតតាមដែលអាចធ្វើទៅបាន។ ជំនួសឱ្យការដំណើរការទិន្នន័យនេះនៅលើពពក វាត្រូវបានផ្លាស់ទីទៅគែមនៃពពក ពោលគឺបណ្តាញខាងក្នុងរបស់អ្នក។

![ដ្យាក្រាមស្ថាបត្យកម្មបង្ហាញសេវាអ៊ីនធឺណិតនៅលើពពក និងឧបករណ៍ IoT នៅលើបណ្តាញមូលដ្ឋាន](../../../../../translated_images/km/cloud-without-edge.b4da641f6022c95e.webp)

នៅក្នុងមេរៀនកន្លងមក អ្នកមានឧបករណ៍ប្រមូលទិន្នន័យ ហើយផ្ញើទិន្នន័យទៅកាន់ពពកដើម្បីវិភាគ ដំណើរការមុខងារគ្មានម៉ាស៊ីនមេ ឬម៉ូដែល AI នៅលើពពក។

![ដ្យាក្រាមស្ថាបត្យកម្មបង្ហាញឧបករណ៍ IoT នៅលើបណ្តាញមូលដ្ឋានដែលភ្ជាប់ទៅឧបករណ៍គែម ហើយឧបករណ៍គែមទាំងនោះភ្ជាប់ទៅពពក](../../../../../translated_images/km/cloud-with-edge.1e26462c62c126fe.webp)

ការគណនានៅគែមគឺជាការផ្លាស់ទីសេវាកម្មមួយចំនួនពីពពកទៅកាន់កុំព្យូទ័រដែលដំណើរការនៅលើបណ្តាញតែមួយជាមួយឧបករណ៍ IoT ដោយទាក់ទងជាមួយពពកតែក្នុងករណីចាំបាច់ប៉ុណ្ណោះ។ ឧទាហរណ៍ អ្នកអាចដំណើរការម៉ូដែល AI នៅលើឧបករណ៍គែម ដើម្បីវិភាគភាពទុំនៃផ្លែឈើ ហើយផ្ញើតែទិន្នន័យវិភាគត្រឡប់ទៅពពកប៉ុណ្ណោះ ដូចជាចំនួនផ្លែឈើដែលទុំធៀបនឹងមិនទាន់ទុំ។

✅ សូមគិតអំពីកម្មវិធី IoT ដែលអ្នកបានបង្កើតរហូតមកដល់ពេលនេះ។ តើផ្នែកណាខ្លះនៃកម្មវិធីទាំងនោះអាចផ្លាស់ទីទៅគែមបាន?

### អត្ថប្រយោជន៍

អត្ថប្រយោជន៍នៃការគណនានៅគែមមានដូចជា៖

1. **ល្បឿន** - ការគណនានៅគែមគឺស័ក្តិសមបំផុតសម្រាប់ទិន្នន័យដែលត្រូវការសកម្មភាពឆាប់រហ័ស ព្រោះសកម្មភាពត្រូវបានអនុវត្តនៅលើបណ្តាញតែមួយជាមួយឧបករណ៍ ជាជាងការហៅសេវាឆ្លងកាត់អ៊ីនធឺណិត។ វាអាចបង្កើនល្បឿនបាន ដោយសារបណ្តាញខាងក្នុងអាចដំណើរការលឿនជាងការតភ្ជាប់អ៊ីនធឺណិតយ៉ាងច្រើន ហើយទិន្នន័យធ្វើដំណើរចម្ងាយខ្លីជាង។

    > 💁 ទោះបីជាខ្សែកាបអុបទិកដែលប្រើសម្រាប់ការតភ្ជាប់អ៊ីនធឺណិតអនុញ្ញាតឱ្យទិន្នន័យធ្វើដំណើរក្នុងល្បឿនពន្លឺក៏ដោយ ក៏ទិន្នន័យអាចចំណាយពេលធ្វើដំណើរជុំវិញពិភពលោកទៅកាន់អ្នកផ្តល់សេវាពពក។ ឧទាហរណ៍ ប្រសិនបើអ្នកផ្ញើទិន្នន័យពីអឺរ៉ុបទៅសេវាកម្មពពកនៅសហរដ្ឋអាមេរិក វាត្រូវការពេលយ៉ាងហោចណាស់ 28ms ដើម្បីឱ្យទិន្នន័យឆ្លងកាត់មហាសមុទ្រអាត្លង់ទិកតាមខ្សែកាបអុបទិក ហើយនេះមិនទាន់រាប់បញ្ចូលពេលវេលាដែលត្រូវការដើម្បីបញ្ជូនទិន្នន័យទៅកាន់ខ្សែកាបឆ្លងមហាសមុទ្រអាត្លង់ទិក បម្លែងសញ្ញាអគ្គិសនីទៅជាពន្លឺ ហើយបម្លែងត្រឡប់វិញនៅម្ខាងទៀត រួចបញ្ជូនពីខ្សែកាបអុបទិកទៅកាន់អ្នកផ្តល់សេវាពពកនោះទេ។

    ការគណនានៅគែមក៏ត្រូវការចរាចរណ៍បណ្តាញតិចជាងមុនដែរ ដោយកាត់បន្ថយហានិភ័យដែលទិន្នន័យរបស់អ្នកដំណើរការយឺតដោយសារការកកស្ទះលើកម្រិតបញ្ជូនដែលមានកំណត់សម្រាប់ការតភ្ជាប់អ៊ីនធឺណិត។

1. **អាចប្រើប្រាស់ពីចម្ងាយ** - ការគណនានៅគែមអាចដំណើរការបាននៅពេលការតភ្ជាប់មានកម្រិត ឬគ្មានការតភ្ជាប់ ឬការតភ្ជាប់មានតម្លៃថ្លៃពេកក្នុងការប្រើជាបន្តបន្ទាប់។ ឧទាហរណ៍ ពេលធ្វើការនៅតំបន់រងគ្រោះដោយគ្រោះមហន្តរាយមនុស្សធម៌ដែលមានហេដ្ឋារចនាសម្ព័ន្ធមានកម្រិត ឬនៅប្រទេសកំពុងអភិវឌ្ឍន៍។

1. **ចំណាយទាបជាង** - ការប្រមូល រក្សាទុក និងវិភាគទិន្នន័យ ព្រមទាំងចាប់ផ្តើមសកម្មភាពនៅលើឧបករណ៍គែម កាត់បន្ថយការប្រើប្រាស់សេវាកម្មពពក ដែលអាចកាត់បន្ថយចំណាយសរុបនៃកម្មវិធី IoT របស់អ្នក។ ថ្មីៗនេះ មានការកើនឡើងនៃឧបករណ៍ដែលត្រូវបានរចនាឡើងសម្រាប់ការគណនានៅគែម ដូចជាបន្ទះបង្កើនល្បឿន AI ដូចជា [Jetson Nano ពី NVIDIA](https://developer.nvidia.com/embedded/jetson-nano-developer-kit)ដែលអាចដំណើរការបន្ទុកការងារ AI ដោយប្រើផ្នែករឹងដែលមានមូលដ្ឋានលើ GPU នៅលើឧបករណ៍ដែលមានតម្លៃតិចជាង US$100.

1. **ភាពឯកជន និងសុវត្ថិភាព** - ជាមួយការគណនានៅគែម ទិន្នន័យនៅតែស្ថិតក្នុងបណ្តាញរបស់អ្នក ហើយមិនត្រូវបានផ្ទុកឡើងទៅពពកទេ។ ជារឿយៗ វាជាជម្រើសដែលគេចូលចិត្តសម្រាប់ព័ត៌មានរសើប និងព័ត៌មានដែលអាចកំណត់អត្តសញ្ញាណបុគ្គលបាន ជាពិសេសដោយសារទិន្នន័យមិនចាំបាច់ត្រូវបានរក្សាទុកបន្ទាប់ពីវិភាគរួច ដែលកាត់បន្ថយហានិភ័យនៃការលេចធ្លាយទិន្នន័យយ៉ាងខ្លាំង។ ឧទាហរណ៍រួមមានទិន្នន័យវេជ្ជសាស្ត្រ និងវីដេអូពីកាមេរ៉ាសុវត្ថិភាព។

1. **គ្រប់គ្រងឧបករណ៍ដែលគ្មានសុវត្ថិភាព** - ប្រសិនបើអ្នកមានឧបករណ៍ដែលមានចំណុចខ្សោយផ្នែកសុវត្ថិភាពដែលគេស្គាល់ ហើយអ្នកមិនចង់ភ្ជាប់វាដោយផ្ទាល់ទៅបណ្តាញ ឬអ៊ីនធឺណិតទេ អ្នកអាចភ្ជាប់វាទៅបណ្តាញដាច់ដោយឡែកមួយដែលភ្ជាប់ទៅឧបករណ៍ IoT Edge ជាច្រកចេញចូល។ បន្ទាប់មក ឧបករណ៍គែមនេះក៏អាចភ្ជាប់ទៅបណ្តាញធំជាងរបស់អ្នក ឬអ៊ីនធឺណិត ហើយគ្រប់គ្រងលំហូរទិន្នន័យទៅមកបានផងដែរ។

1. **គាំទ្រឧបករណ៍ដែលមិនឆបគ្នា** - ប្រសិនបើអ្នកមានឧបករណ៍ដែលមិនអាចភ្ជាប់ទៅ IoT Hub បាន ឧទាហរណ៍ ឧបករណ៍ដែលអាចភ្ជាប់បានតែតាមរយៈការតភ្ជាប់ HTTP ឬឧបករណ៍ដែលមាន Bluetooth សម្រាប់ភ្ជាប់តែប៉ុណ្ណោះ អ្នកអាចប្រើឧបករណ៍ IoT Edge ជាឧបករណ៍ច្រកចេញចូល ដើម្បីបញ្ជូនសារបន្តទៅ IoT Hub។

✅ សូមស្រាវជ្រាវ៖ តើការគណនានៅគែមអាចមានអត្ថប្រយោជន៍អ្វីផ្សេងទៀត?

### គុណវិបត្តិ

ការគណនានៅគែមក៏មានគុណវិបត្តិដែរ ហើយក្នុងករណីខ្លះ ពពកអាចជាជម្រើសដែលប្រសើរជាង៖

1. **ទំហំ និងភាពបត់បែន** - ការគណនាលើពពកអាចកែសម្រួលតាមតម្រូវការបណ្តាញ និងទិន្នន័យបានភ្លាមៗ ដោយបន្ថែម ឬកាត់បន្ថយម៉ាស៊ីនមេ និងធនធានផ្សេងៗ។ ដើម្បីបន្ថែមកុំព្យូទ័រគែម ត្រូវបន្ថែមឧបករណ៍ដោយដៃ។

1. **ភាពជឿជាក់ និងភាពធន់** - ការគណនាលើពពកផ្តល់ម៉ាស៊ីនមេច្រើន ដែលជារឿយៗស្ថិតនៅទីតាំងច្រើន ដើម្បីធានាការបម្រុងទុក និងការស្តារឡើងវិញពីគ្រោះមហន្តរាយ។ ដើម្បីទទួលបានកម្រិតបម្រុងទុកដូចគ្នានៅគែម ត្រូវការការវិនិយោគច្រើន និងការងារកំណត់រចនាសម្ព័ន្ធយ៉ាងច្រើន។

1. **ការថែទាំ** - អ្នកផ្តល់សេវាពពកផ្តល់ការថែទាំ និងធ្វើបច្ចុប្បន្នភាពប្រព័ន្ធ។

✅ សូមស្រាវជ្រាវ៖ តើការគណនានៅគែមអាចមានគុណវិបត្តិអ្វីផ្សេងទៀត?

គុណវិបត្តិទាំងនេះគឺផ្ទុយពីអត្ថប្រយោជន៍នៃការប្រើពពក ពោលគឺអ្នកត្រូវបង្កើត និងគ្រប់គ្រងឧបករណ៍ទាំងនេះដោយខ្លួនឯង ជំនួសឱ្យការពឹងផ្អែកលើជំនាញ និងទំហំប្រតិបត្តិការរបស់អ្នកផ្តល់សេវាពពក។

ហានិភ័យមួយចំនួនត្រូវបានកាត់បន្ថយដោយលក្ខណៈធម្មជាតិនៃការគណនានៅគែម។ ឧទាហរណ៍ ប្រសិនបើអ្នកមានឧបករណ៍គែមដែលដំណើរការនៅក្នុងរោងចក្រ ដើម្បីប្រមូលទិន្នន័យពីគ្រឿងម៉ាស៊ីន អ្នកមិនចាំបាច់គិតគូរអំពីសេណារីយ៉ូមួយចំនួននៃការស្តារឡើងវិញពីគ្រោះមហន្តរាយទេ។ ប្រសិនបើដាច់ចរន្តអគ្គិសនីនៅរោងចក្រ អ្នកមិនចាំបាច់មានឧបករណ៍គែមបម្រុងទេ ព្រោះម៉ាស៊ីនដែលបង្កើតទិន្នន័យដែលឧបករណ៍គែមដំណើរការនោះក៏គ្មានចរន្តអគ្គិសនីដែរ។

សម្រាប់ប្រព័ន្ធ IoT ជាញឹកញាប់ អ្នកនឹងចង់ប្រើការរួមបញ្ចូលគ្នារវាងការគណនាលើពពក និងការគណនានៅគែម ដោយប្រើសេវាកម្មនីមួយៗទៅតាមតម្រូវការរបស់ប្រព័ន្ធ អតិថិជន និងអ្នកថែទាំប្រព័ន្ធ។

## Azure IoT Edge

![ឡូហ្គោ Azure IoT Edge](../../../../../translated_images/km/azure-iot-edge-logo.c1c076749b5cba2e.webp)

Azure IoT Edge គឺជាសេវាកម្មដែលអាចជួយអ្នកផ្លាស់ទីបន្ទុកការងារចេញពីពពកទៅកាន់គែម។ អ្នកដំឡើងឧបករណ៍មួយជាឧបករណ៍គែម ហើយពីពពក អ្នកអាចដាក់ឱ្យប្រើកូដនៅលើឧបករណ៍គែមនោះ។ វាអនុញ្ញាតឱ្យអ្នកបញ្ចូលសមត្ថភាពរបស់ពពក និងគែមចូលគ្នា។

> 🎓 *បន្ទុកការងារ* ជាពាក្យដែលសំដៅលើសេវាកម្មណាមួយដែលបំពេញការងារមួយចំនួន ដូចជាម៉ូដែល AI កម្មវិធី ឬមុខងារគ្មានម៉ាស៊ីនមេ។

ឧទាហរណ៍ អ្នកអាចបណ្តុះបណ្តាលឧបករណ៍ចាត់ថ្នាក់រូបភាពនៅលើពពក បន្ទាប់មកដាក់ឱ្យប្រើវានៅលើឧបករណ៍គែមពីពពក។ បន្ទាប់មក ឧបករណ៍ IoT របស់អ្នកផ្ញើរូបភាពទៅឧបករណ៍គែមដើម្បីចាត់ថ្នាក់ ជំនួសឱ្យការផ្ញើរូបភាពតាមអ៊ីនធឺណិត។ ប្រសិនបើអ្នកត្រូវដាក់ឱ្យប្រើកំណែថ្មីនៃម៉ូដែល អ្នកអាចបណ្តុះបណ្តាលវានៅលើពពក ហើយប្រើ IoT Edge ដើម្បីធ្វើបច្ចុប្បន្នភាពម៉ូដែលនៅលើឧបករណ៍គែមទៅជាកំណែថ្មី។

> 🎓 កម្មវិធីដែលត្រូវបានដាក់ឱ្យប្រើនៅលើ IoT Edge ត្រូវបានគេហៅថា *ម៉ូឌុល*. តាមលំនាំដើម IoT Edge ដំណើរការម៉ូឌុលដែលទាក់ទងជាមួយ IoT Hub ដូចជា `edgeAgent` និង `edgeHub` ម៉ូឌុល។ នៅពេលអ្នកដាក់ឱ្យប្រើឧបករណ៍ចាត់ថ្នាក់រូបភាព វានឹងត្រូវបានដាក់ឱ្យប្រើជាម៉ូឌុលបន្ថែម។

IoT Edge ត្រូវបានបង្កើតបញ្ចូលក្នុង IoT Hub ដូច្នេះអ្នកអាចគ្រប់គ្រងឧបករណ៍គែមដោយប្រើសេវាកម្មដូចគ្នាដែលអ្នកប្រើសម្រាប់គ្រប់គ្រងឧបករណ៍ IoT និងទទួលបានកម្រិតសុវត្ថិភាពដូចគ្នា។

IoT Edge ដំណើរការកូដពី *កុងតឺន័រ* - កម្មវិធីឯករាជ្យដែលដំណើរការដាច់ដោយឡែកពីកម្មវិធីផ្សេងទៀតនៅលើកុំព្យូទ័ររបស់អ្នក។ នៅពេលអ្នកដំណើរការកុងតឺន័រ វាដំណើរការដូចជាកុំព្យូទ័រដាច់ដោយឡែកមួយនៅក្នុងកុំព្យូទ័ររបស់អ្នក ដោយមានកម្មវិធី សេវាកម្ម និងកម្មវិធីកុំព្យូទ័រផ្ទាល់ខ្លួនកំពុងដំណើរការ។ ភាគច្រើន កុងតឺន័រមិនអាចចូលប្រើអ្វីៗនៅលើកុំព្យូទ័ររបស់អ្នកបានទេ លុះត្រាតែអ្នកជ្រើសរើសចែករំលែកអ្វីៗដូចជាថតឯកសារមួយជាមួយកុងតឺន័រ។ បន្ទាប់មក កុងតឺន័របង្ហាញសេវាកម្មតាមរយៈច្រកបើកចំហមួយ ដែលអ្នកអាចភ្ជាប់ទៅ ឬបង្ហាញទៅកាន់បណ្តាញរបស់អ្នក។

![សំណើគេហទំព័រមួយដែលត្រូវបានបញ្ជូនបន្តទៅកុងតឺន័រ](../../../../../translated_images/km/container-web-browser.4ee81dd4f0d8838c.webp)

ឧទាហរណ៍ អ្នកអាចមានកុងតឺន័រដែលដំណើរការគេហទំព័រមួយនៅលើច្រក 80 ដែលជាច្រក HTTP លំនាំដើម ហើយបន្ទាប់មកអ្នកអាចបង្ហាញវាចេញពីកុំព្យូទ័ររបស់អ្នកតាមច្រក 80 ដូចគ្នា។

✅ សូមស្រាវជ្រាវ៖ ស្វែងយល់បន្ថែមអំពីកុងតឺន័រ និងសេវាកម្មដូចជា Docker ឬ Moby។

អ្នកអាចប្រើ Custom Vision ដើម្បីទាញយកឧបករណ៍ចាត់ថ្នាក់រូបភាព ហើយដាក់ឱ្យប្រើជាកុងតឺន័រ ដែលដំណើរការដោយផ្ទាល់នៅលើឧបករណ៍ ឬដាក់ឱ្យប្រើតាមរយៈ IoT Edge។ នៅពេលវាដំណើរការក្នុងកុងតឺន័រ អ្នកអាចចូលប្រើវាដោយប្រើ REST API ដូចគ្នានឹងកំណែលើពពក ប៉ុន្តែ endpoint ចង្អុលទៅឧបករណ៍ Edge ដែលដំណើរការកុងតឺន័រ។

## ចុះបញ្ជីឧបករណ៍ IoT Edge

ដើម្បីប្រើឧបករណ៍ IoT Edge ត្រូវចុះបញ្ជីវានៅក្នុង IoT Hub។

### កិច្ចការ - ចុះបញ្ជីឧបករណ៍ IoT Edge

1. បង្កើត IoT Hub នៅក្នុង `fruit-quality-detector` ក្រុមធនធាន។ ដាក់ឈ្មោះតែមួយគត់ដោយផ្អែកលើ `fruit-quality-detector`.

1. ចុះបញ្ជីឧបករណ៍ IoT Edge ដែលមានឈ្មោះ `fruit-quality-detector-edge` នៅក្នុង IoT Hub របស់អ្នក។ ពាក្យបញ្ជាដែលត្រូវប្រើគឺស្រដៀងនឹងពាក្យបញ្ជាសម្រាប់ចុះបញ្ជីឧបករណ៍ដែលមិនមែនជា edge លើកលែងតែអ្នកត្រូវបញ្ចូលទង់ជម្រើស `--edge-enabled` ។

    ```sh
    az iot hub device-identity create --edge-enabled \
                                      --device-id fruit-quality-detector-edge \
                                      --hub-name <hub_name>
    ```

    ជំនួស `<hub_name>` ដោយឈ្មោះ IoT Hub របស់អ្នក។

1. ទទួលខ្សែអក្សរតភ្ជាប់សម្រាប់ឧបករណ៍របស់អ្នកដោយប្រើពាក្យបញ្ជាខាងក្រោម៖

    ```sh
    az iot hub device-identity connection-string show --device-id fruit-quality-detector-edge \
                                                      --output table \
                                                      --hub-name <hub_name>
    ```

    ជំនួស `<hub_name>` ដោយឈ្មោះ IoT Hub របស់អ្នក។

    Take a copy of the connection string that is shown in the output.

## ដំឡើងឧបករណ៍ IoT Edge

បន្ទាប់ពីអ្នកបានបង្កើតការចុះបញ្ជីឧបករណ៍គែមនៅក្នុង IoT Hub របស់អ្នករួច អ្នកអាចដំឡើងឧបករណ៍គែមបាន។

### កិច្ចការ - ដំឡើង និងចាប់ផ្តើម IoT Edge Runtime

**IoT Edge runtime ដំណើរការតែកុងតឺន័រ Linux ប៉ុណ្ណោះ.** វាអាចដំណើរការលើ Linux ឬលើ Windows ដោយប្រើ Linux Virtual Machines។

* ប្រសិនបើអ្នកប្រើ Raspberry Pi ជាឧបករណ៍ IoT របស់អ្នក វាដំណើរការកំណែ Linux ដែលគាំទ្រ និងអាចធ្វើជាម៉ាស៊ីនសម្រាប់ IoT Edge runtime។ អនុវត្តតាមការណែនាំ [ដំឡើង Azure IoT Edge សម្រាប់ Linux នៅលើ Microsoft docs](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) ដើម្បីដំឡើង IoT Edge និងកំណត់ខ្សែអក្សរតភ្ជាប់។

    > 💁 សូមចងចាំថា Raspberry Pi OS គឺជាប្រភេទមួយនៃ Debian Linux។

* ប្រសិនបើអ្នកមិនប្រើ Raspberry Pi ប៉ុន្តែមានកុំព្យូទ័រ Linux អ្នកអាចដំណើរការ IoT Edge runtime បាន។ អនុវត្តតាមការណែនាំ [ដំឡើង Azure IoT Edge សម្រាប់ Linux នៅលើ Microsoft docs](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge?WT.mc_id=academic-17441-jabenn) ដើម្បីដំឡើង IoT Edge និងកំណត់ខ្សែអក្សរតភ្ជាប់។

* ប្រសិនបើអ្នកប្រើ Windows អ្នកអាចដំឡើង IoT Edge runtime នៅក្នុង Linux Virtual Machine ដោយអនុវត្តតាមផ្នែក [ដំឡើង និងចាប់ផ្តើម IoT Edge runtime នៅក្នុងការណែនាំរហ័សដាក់ឱ្យប្រើម៉ូឌុល IoT Edge ដំបូងរបស់អ្នកទៅកាន់ឧបករណ៍ Windows នៅលើ Microsoft docs](https://docs.microsoft.com/azure/iot-edge/quickstart?WT.mc_id=academic-17441-jabenn#install-and-start-the-iot-edge-runtime)។ អ្នកអាចបញ្ឈប់នៅពេលទៅដល់ផ្នែក *ដាក់ឱ្យប្រើម៉ូឌុល* ។

* ប្រសិនបើអ្នកប្រើ macOS អ្នកអាចបង្កើតម៉ាស៊ីននិម្មិត (VM) នៅលើពពក ដើម្បីប្រើជាឧបករណ៍ IoT Edge របស់អ្នក។ ទាំងនេះជាកុំព្យូទ័រដែលអ្នកអាចបង្កើតនៅលើពពក និងចូលប្រើតាមអ៊ីនធឺណិត។ អ្នកអាចបង្កើត Linux VM ដែលបានដំឡើង IoT Edge រួច។ អនុវត្តតាមការណែនាំ [បង្កើតម៉ាស៊ីននិម្មិតដែលដំណើរការ IoT Edge](vm-iotedge.md) សម្រាប់ការណែនាំអំពីរបៀបធ្វើដូចនេះ។

## នាំចេញម៉ូដែលរបស់អ្នក

ដើម្បីដំណើរការឧបករណ៍ចាត់ថ្នាក់នៅគែម ត្រូវនាំចេញវាពី Custom Vision។ Custom Vision អាចបង្កើតម៉ូដែលពីរប្រភេទ គឺម៉ូដែលស្តង់ដារ និងម៉ូដែលតូច។ ម៉ូដែលតូចប្រើបច្ចេកទេសផ្សេងៗដើម្បីកាត់បន្ថយទំហំម៉ូដែល ធ្វើឱ្យវាតូចល្មមអាចទាញយក និងដាក់ឱ្យប្រើនៅលើឧបករណ៍ IoT បាន។

នៅពេលអ្នកបង្កើតឧបករណ៍ចាត់ថ្នាក់រូបភាព អ្នកបានប្រើ *Food* domain ដែលជាកំណែម៉ូដែលដែលត្រូវបានធ្វើឱ្យប្រសើរសម្រាប់ការបណ្តុះបណ្តាលលើរូបភាពអាហារ។ នៅក្នុង Custom Vision អ្នកអាចប្តូរ domain នៃគម្រោងរបស់អ្នក ដោយប្រើទិន្នន័យបណ្តុះបណ្តាលរបស់អ្នក ដើម្បីបណ្តុះបណ្តាលម៉ូដែលថ្មីជាមួយ domain ថ្មី។ domain ទាំងអស់ដែល Custom Vision គាំទ្រ មានទាំងទម្រង់ស្តង់ដារ និងទម្រង់តូច។

### កិច្ចការ - បណ្តុះបណ្តាលម៉ូដែលរបស់អ្នកដោយប្រើ Food (ខ្នាតតូច) domain

1. បើក Custom Vision portal នៅ [CustomVision.ai](https://customvision.ai) ហើយចូលគណនី ប្រសិនបើអ្នកមិនទាន់បើកវាទេ។ បន្ទាប់មកបើក `fruit-quality-detector` គម្រោងរបស់អ្នក។

1. ជ្រើសរើស **Settings** ប៊ូតុង (រូបតំណាង ⚙)

1. នៅក្នុងបញ្ជី *Domains* ជ្រើសរើស *Food (ខ្នាតតូច)*

1. នៅក្រោម *សមត្ថភាពនាំចេញ*, ត្រូវប្រាកដថា *វេទិកាមូលដ្ឋាន (Tensorflow, CoreML, ONNX, ...)* ត្រូវបានជ្រើសរើស។

1. នៅផ្នែកខាងក្រោមនៃទំព័រ Settings សូមជ្រើសរើស **រក្សាទុកការផ្លាស់ប្តូរ**.

1. បណ្តុះបណ្តាលម៉ូដែលឡើងវិញដោយប្រើប៊ូតុង **បណ្តុះបណ្តាល** ដោយជ្រើសរើស *ការបណ្តុះបណ្តាលរហ័ស*.

### កិច្ចការ - នាំចេញម៉ូដែលរបស់អ្នក

បន្ទាប់ពីម៉ូដែលត្រូវបានបណ្តុះបណ្តាលរួច វាត្រូវនាំចេញជាកុងតឺន័រ។

1. ជ្រើសរើសផ្ទាំង **ដំណើរការ** ហើយស្វែងរកការធ្វើឡើងវិញចុងក្រោយបំផុតរបស់អ្នក ដែលបានបណ្តុះបណ្តាលដោយប្រើដែនតូច។

1. ជ្រើសរើសប៊ូតុង **នាំចេញ** នៅផ្នែកខាងលើ។

1. ជ្រើសរើស **DockerFile**, បន្ទាប់មកជ្រើសរើសកំណែដែលត្រូវនឹងឧបករណ៍ edge របស់អ្នក៖

    * ប្រសិនបើអ្នកកំពុងប្រើ IoT Edge លើកុំព្យូទ័រ Linux កុំព្យូទ័រ Windows ឬម៉ាស៊ីននិម្មិត សូមជ្រើសរើសកំណែ *Linux* ។
    * ប្រសិនបើអ្នកកំពុងប្រើ IoT Edge លើ Raspberry Pi សូមជ្រើសរើសកំណែ *ARM (Raspberry Pi 3)* ។

    > 🎓 Docker គឺជាឧបករណ៍ដ៏ពេញនិយមបំផុតមួយសម្រាប់គ្រប់គ្រងកុងតឺន័រ ហើយ DockerFile គឺជាសំណុំការណែនាំអំពីរបៀបរៀបចំកុងតឺន័រ។

1. ជ្រើសរើស **នាំចេញ** ដើម្បីឱ្យ Custom Vision បង្កើតឯកសារដែលពាក់ព័ន្ធ បន្ទាប់មក **ទាញយក** ដើម្បីទាញយកវាជាឯកសារ zip។

1. រក្សាទុកឯកសារទាំងនោះក្នុងកុំព្យូទ័ររបស់អ្នក រួចពន្លាថតឯកសារ។

## រៀបចំកុងតឺន័ររបស់អ្នកសម្រាប់ដាក់ឱ្យប្រើប្រាស់

![កុងតឺន័រត្រូវបានបង្កើត រួចផ្ញើទៅកាន់បញ្ជីឈ្មោះកុងតឺន័រ ហើយបន្ទាប់មកដាក់ឱ្យប្រើប្រាស់ពីបញ្ជីឈ្មោះកុងតឺន័រទៅឧបករណ៍ edge ដោយប្រើ IoT Edge](../../../../../translated_images/km/container-edge-flow.c246050dd60ceefd.webp)

បន្ទាប់ពីអ្នកទាញយកម៉ូដែលរបស់អ្នករួច វាត្រូវបង្កើតជាកុងតឺន័រ ហើយផ្ញើទៅកាន់បញ្ជីឈ្មោះកុងតឺន័រ ដែលជាទីតាំងអនឡាញសម្រាប់រក្សាទុកកុងតឺន័រ។ បន្ទាប់មក IoT Edge អាចទាញយកកុងតឺន័រពីបញ្ជីឈ្មោះ ហើយបញ្ជូនវាទៅឧបករណ៍របស់អ្នក។

![រូបសញ្ញា Azure Container Registry](../../../../../translated_images/km/azure-container-registry-logo.09494206991d4b29.webp)

បញ្ជីឈ្មោះកុងតឺន័រដែលអ្នកនឹងប្រើសម្រាប់មេរៀននេះគឺ Azure Container Registry។ វាមិនមែនជាសេវាកម្មឥតគិតថ្លៃទេ ដូច្នេះដើម្បីសន្សំប្រាក់ សូមប្រាកដថាអ្នក [សម្អាតគម្រោងរបស់អ្នក](../../../clean-up.md) នៅពេលអ្នកបញ្ចប់។

> 💁 អ្នកអាចមើលតម្លៃនៃការប្រើប្រាស់ Azure Container Registry នៅក្នុង [ទំព័រតម្លៃ Azure Container Registry](https://azure.microsoft.com/pricing/details/container-registry/?WT.mc_id=academic-17441-jabenn)

### កិច្ចការ - ដំឡើង Docker

ដើម្បីបង្កើត និងដាក់ឱ្យប្រើប្រាស់ឧបករណ៍ចាត់ថ្នាក់រូបភាព អ្នកប្រហែលជាត្រូវដំឡើង [Docker](https://www.docker.com/).

អ្នកត្រូវធ្វើបែបនេះតែប៉ុណ្ណោះ ប្រសិនបើអ្នកគ្រោងនឹងបង្កើតកុងតឺន័ររបស់អ្នកពីឧបករណ៍ផ្សេងពីឧបករណ៍ដែលអ្នកបានដំឡើង IoT Edge ប៉ុណ្ណោះ ព្រោះ Docker ត្រូវបានដំឡើងឱ្យអ្នករួចហើយ ជាផ្នែកមួយនៃការដំឡើង IoT Edge។

1. ប្រសិនបើអ្នកបង្កើតកុងតឺន័រ Docker លើឧបករណ៍ផ្សេងពីឧបករណ៍ IoT Edge របស់អ្នក សូមធ្វើតាមការណែនាំដំឡើង Docker នៅលើ [ទំព័រដំឡើង Docker](https://www.docker.com/products/docker-desktop) ដើម្បីដំឡើង Docker Desktop ឬម៉ាស៊ីន Docker។ បន្ទាប់ពីដំឡើងរួច សូមប្រាកដថាវាកំពុងដំណើរការ។

### កិច្ចការ - បង្កើតធនធានបញ្ជីឈ្មោះកុងតឺន័រ

1. ដំណើរការពាក្យបញ្ជាខាងក្រោមពី Terminal ឬប្រអប់បញ្ចូលពាក្យបញ្ជារបស់អ្នក ដើម្បីបង្កើតធនធាន Azure Container Registry៖

    ```sh
    az acr create --resource-group fruit-quality-detector \
                  --sku Basic \
                  --name <Container registry name>
    ```

    ជំនួស `<Container registry name>` ដោយឈ្មោះតែមួយគត់សម្រាប់បញ្ជីឈ្មោះកុងតឺន័ររបស់អ្នក ដោយប្រើតែអក្សរ និងលេខប៉ុណ្ណោះ។ បង្កើតឈ្មោះដោយយោងតាម `fruitqualitydetector`. ឈ្មោះនេះនឹងក្លាយជាផ្នែកមួយនៃ URL សម្រាប់ចូលប្រើបញ្ជីឈ្មោះកុងតឺន័រ ដូច្នេះវាត្រូវតែមានលក្ខណៈតែមួយគត់ទូទាំងពិភពលោក។

1. ចូល Azure Container Registry ដោយប្រើពាក្យបញ្ជាខាងក្រោម៖

    ```sh
    az acr login --name <Container registry name>
    ```

    ជំនួស `<Container registry name>` ដោយឈ្មោះដែលអ្នកបានប្រើសម្រាប់បញ្ជីឈ្មោះកុងតឺន័ររបស់អ្នក។

1. កំណត់បញ្ជីឈ្មោះកុងតឺន័រទៅជារបៀប admin ដើម្បីឱ្យអ្នកអាចបង្កើតពាក្យសម្ងាត់ ដោយប្រើពាក្យបញ្ជាខាងក្រោម៖

    ```sh
    az acr update --admin-enabled true \
                 --name <Container registry name>
    ```

    ជំនួស `<Container registry name>` ដោយឈ្មោះដែលអ្នកបានប្រើសម្រាប់បញ្ជីឈ្មោះកុងតឺន័ររបស់អ្នក។

1. បង្កើតពាក្យសម្ងាត់សម្រាប់បញ្ជីឈ្មោះកុងតឺន័ររបស់អ្នក ដោយប្រើពាក្យបញ្ជាខាងក្រោម៖

    ```sh
     az acr credential renew --password-name password \
                             --output table \
                             --name <Container registry name>
    ```

    ជំនួស `<Container registry name>` ដោយឈ្មោះដែលអ្នកបានប្រើសម្រាប់បញ្ជីឈ្មោះកុងតឺន័ររបស់អ្នក។

    Take a copy of the value of `PASSWORD`, as you will need this later.

### កិច្ចការ - បង្កើតកុងតឺន័ររបស់អ្នក

អ្វីដែលអ្នកបានទាញយកពី Custom Vision គឺជា DockerFile ដែលមានការណែនាំអំពីរបៀបបង្កើតកុងតឺន័រ ព្រមទាំងកូដកម្មវិធីដែលនឹងដំណើរការនៅក្នុងកុងតឺន័រ ដើម្បីបង្ហោះម៉ូដែល Custom Vision របស់អ្នក និង REST API សម្រាប់ហៅប្រើវា។ អ្នកអាចប្រើ Docker ដើម្បីបង្កើតកុងតឺន័រដែលមានស្លាកពី DockerFile រួចផ្ញើវាទៅកាន់បញ្ជីឈ្មោះកុងតឺន័ររបស់អ្នក។

> 🎓 កុងតឺន័រត្រូវបានដាក់ស្លាកដែលកំណត់ឈ្មោះ និងកំណែរបស់វា។ នៅពេលអ្នកត្រូវការធ្វើបច្ចុប្បន្នភាពកុងតឺន័រ អ្នកអាចបង្កើតវាដោយប្រើស្លាកដដែល ប៉ុន្តែជាមួយកំណែថ្មីជាង។

1. បើក terminal ឬប្រអប់បញ្ចូលពាក្យបញ្ជារបស់អ្នក ហើយចូលទៅកាន់ម៉ូដែលដែលបានពន្លា ដែលអ្នកបានទាញយកពី Custom Vision។

1. ដំណើរការពាក្យបញ្ជាខាងក្រោម ដើម្បីបង្កើត និងដាក់ស្លាករូបភាព៖

    ```sh
    docker build --platform <platform> -t <Container registry name>.azurecr.io/classifier:v1 .
    ```

    ជំនួស `<platform>` ដោយវេទិកាដែលកុងតឺន័រនេះនឹងដំណើរការលើ។ ប្រសិនបើអ្នកកំពុងប្រើ IoT Edge លើ Raspberry Pi សូមកំណត់វាទៅជា `linux/armhf`បើមិនដូច្នោះទេ កំណត់វាទៅជា `linux/amd64`.

    > 💁 If you are running this command from the device you are running IoT Edge from, such as running this from your Raspberry Pi, you can omit the `--platform <platform>` part as it defaults to the current platform.

    Replace `<Container registry name>` with the name you used for your container registry.

    > 💁 If you are running on Linux or Raspberry Pi OS you nay need to use `sudo` to run this command.

    Docker will build the image, configuring all the software needed. The image will then be tagged as `classifier:v1`.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker build --platform linux/amd64 -t  fruitqualitydetectorjimb.azurecr.io/classifier:v1 .
    [+] Building 102.4s (11/11) FINISHED
     => [internal] load build definition from Dockerfile
     => => transferring dockerfile: 131B
     => [internal] load .dockerignore
     => => transferring context: 2B
     => [internal] load metadata for docker.io/library/python:3.7-slim
     => [internal] load build context
     => => transferring context: 905B
     => [1/6] FROM docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => resolve docker.io/library/python:3.7-slim@sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6
     => => sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda 27.15MB / 27.15MB
     => => sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9 2.77MB / 2.77MB
     => => sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8 10.06MB / 10.06MB
     => => sha256:b21b91c9618e951a8cbca5b696424fa5e820800a88b7e7afd66bba0441a764d6 1.86kB / 1.86kB
     => => sha256:44073386687709c437586676b572ff45128ff1f1570153c2f727140d4a9accad 1.37kB / 1.37kB
     => => sha256:3d94f0f2ca798607808b771a7766f47ae62a26f820e871dd488baeccc69838d1 8.31kB / 8.31kB
     => => sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41 233B / 233B
     => => sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f 2.64MB / 2.64MB
     => => extracting sha256:b4d181a07f8025e00e0cb28f1cc14613da2ce26450b80c54aea537fa93cf3bda
     => => extracting sha256:de8ecf497b753094723ccf9cea8a46076e7cb845f333df99a6f4f397c93c6ea9
     => => extracting sha256:707b80804672b7c5d8f21e37c8396f319151e1298d976186b4f3b76ead9f10c8
     => => extracting sha256:283715715396fd56d0e90355125fd4ec57b4f0773f306fcd5fa353b998beeb41
     => => extracting sha256:8353afd48f6b84c3603ea49d204bdcf2a1daada15f5d6cad9cc916e186610a9f
     => [2/6] RUN pip install -U pip
     => [3/6] RUN pip install --no-cache-dir numpy~=1.17.5 tensorflow~=2.0.2 flask~=1.1.2 pillow~=7.2.0
     => [4/6] RUN pip install --no-cache-dir mscviplib==2.200731.16
     => [5/6] COPY app /app
     => [6/6] WORKDIR /app
     => exporting to image
     => => exporting layers
     => => writing image sha256:1846b6f134431f78507ba7c079358ed66d944c0e185ab53428276bd822400386
     => => naming to fruitqualitydetectorjimb.azurecr.io/classifier:v1
    ```

### កិច្ចការ - ផ្ញើកុងតឺន័ររបស់អ្នកទៅបញ្ជីឈ្មោះកុងតឺន័រ

1. ប្រើពាក្យបញ្ជាខាងក្រោម ដើម្បីផ្ញើកុងតឺន័ររបស់អ្នកទៅបញ្ជីឈ្មោះកុងតឺន័រ៖

    ```sh
    docker push <Container registry name>.azurecr.io/classifier:v1
    ```

    ជំនួស `<Container registry name>` ដោយឈ្មោះដែលអ្នកបានប្រើសម្រាប់បញ្ជីឈ្មោះកុងតឺន័ររបស់អ្នក។

    > 💁 If you are running Linux you nay need to use `sudo` to run this command.

    The container will be pushed to the container registry.

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux docker push fruitqualitydetectorjimb.azurecr.io/classifier:v1
    The push refers to repository [fruitqualitydetectorjimb.azurecr.io/classifier]
    5f70bf18a086: Pushed 
    8a1ba9294a22: Pushed 
    56cf27184a76: Pushed 
    b32154f3f5dd: Pushed 
    36103e9a3104: Pushed 
    e2abb3cacca0: Pushed 
    4213fd357bbe: Pushed 
    7ea163ba4dce: Pushed 
    537313a13d90: Pushed 
    764055ebc9a7: Pushed 
    v1: digest: sha256:ea7894652e610de83a5a9e429618e763b8904284253f4fa0c9f65f0df3a5ded8 size: 2423
    ```

1. ដើម្បីផ្ទៀងផ្ទាត់ការផ្ញើ អ្នកអាចរាយបញ្ជីកុងតឺន័រនៅក្នុងបញ្ជីឈ្មោះរបស់អ្នក ដោយប្រើពាក្យបញ្ជាខាងក្រោម៖

    ```sh
    az acr repository list --output table \
                           --name <Container registry name> 
    ```

    ជំនួស `<Container registry name>` ដោយឈ្មោះដែលអ្នកបានប្រើសម្រាប់បញ្ជីឈ្មោះកុងតឺន័ររបស់អ្នក។

    ```output
    ➜  d4ccc45da0bb478bad287128e1274c3c.DockerFile.Linux az acr repository list --name fruitqualitydetectorjimb --output table
    Result
    ----------
    classifier
    ```

    អ្នកនឹងឃើញឧបករណ៍ចាត់ថ្នាក់រូបភាពរបស់អ្នកក្នុងលទ្ធផល។

## ដាក់កុងតឺន័ររបស់អ្នកឱ្យប្រើប្រាស់

ឥឡូវនេះ អ្នកអាចដាក់កុងតឺន័ររបស់អ្នកឱ្យប្រើប្រាស់នៅលើឧបករណ៍ IoT Edge របស់អ្នកបានហើយ។ ដើម្បីដាក់ឱ្យប្រើប្រាស់ អ្នកត្រូវកំណត់ deployment manifest ដែលជាឯកសារ JSON រាយបញ្ជីម៉ូឌុលដែលនឹងត្រូវដាក់ឱ្យប្រើប្រាស់នៅលើឧបករណ៍ edge។

### កិច្ចការ - បង្កើត deployment manifest

1. បង្កើតឯកសារថ្មីមួយដែលមានឈ្មោះ `deployment.json` នៅកន្លែងណាមួយក្នុងកុំព្យូទ័ររបស់អ្នក។

1. បន្ថែមខាងក្រោមទៅក្នុងឯកសារនេះ៖

    ```json
    {
        "content": {
            "modulesContent": {
                "$edgeAgent": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "runtime": {
                            "type": "docker",
                            "settings": {
                                "minDockerVersion": "v1.25",
                                "loggingOptions": "",
                                "registryCredentials": {
                                    "ClassifierRegistry": {
                                        "username": "<Container registry name>",
                                        "password": "<Container registry password>",
                                        "address": "<Container registry name>.azurecr.io"
                                      }
                                }
                            }
                        },
                        "systemModules": {
                            "edgeAgent": {
                                "type": "docker",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-agent:1.1",
                                    "createOptions": "{}"
                                }
                            },
                            "edgeHub": {
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "mcr.microsoft.com/azureiotedge-hub:1.1",
                                    "createOptions": "{\"HostConfig\":{\"PortBindings\":{\"5671/tcp\":[{\"HostPort\":\"5671\"}],\"8883/tcp\":[{\"HostPort\":\"8883\"}],\"443/tcp\":[{\"HostPort\":\"443\"}]}}}"
                                }
                            }
                        },
                        "modules": {
                            "ImageClassifier": {
                                "version": "1.0",
                                "type": "docker",
                                "status": "running",
                                "restartPolicy": "always",
                                "settings": {
                                    "image": "<Container registry name>.azurecr.io/classifier:v1",
                                    "createOptions": "{\"ExposedPorts\": {\"80/tcp\": {}},\"HostConfig\": {\"PortBindings\": {\"80/tcp\": [{\"HostPort\": \"80\"}]}}}"
                                }
                            }
                        }
                    }
                },
                "$edgeHub": {
                    "properties.desired": {
                        "schemaVersion": "1.1",
                        "routes": {
                            "upstream": "FROM /messages/* INTO $upstream"
                        },
                        "storeAndForwardConfiguration": {
                            "timeToLiveSecs": 7200
                        }
                    }
                }
            }
        }
    }
    ```

    > 💁 អ្នកអាចរកឯកសារនេះនៅក្នុងថត [code-deployment/deployment](../../../../../4-manufacturing/lessons/3-run-fruit-detector-edge/code-deployment/deployment) ។

    Replace the three instances of`<Container registry name>` with the name you used for your container registry. One is in the `ImageClassifier` module section, the other two are in the `registryCredentials` section.

    Replace `<Container registry password>` in the `registryCredentials` section with your container registry password.

1. ពីថតដែលមាន deployment manifest របស់អ្នក សូមដំណើរការពាក្យបញ្ជាខាងក្រោម៖

    ```sh
    az iot edge set-modules --device-id fruit-quality-detector-edge \
                            --content deployment.json \
                            --hub-name <hub_name>
    ```

    ជំនួស `<hub_name>` ដោយឈ្មោះ IoT Hub របស់អ្នក។

    The image classifier module will be deployed to your edge device.

### កិច្ចការ - ផ្ទៀងផ្ទាត់ថាឧបករណ៍ចាត់ថ្នាក់រូបភាពកំពុងដំណើរការ

1. ភ្ជាប់ទៅឧបករណ៍ IoT edge៖

    * ប្រសិនបើអ្នកកំពុងប្រើ Raspberry Pi ដើម្បីដំណើរការ IoT Edge សូមភ្ជាប់ដោយប្រើ ssh តាមរយៈ terminal របស់អ្នក ឬតាមរយៈសម័យ SSH ពីចម្ងាយនៅក្នុង VS Code
    * ប្រសិនបើអ្នកកំពុងដំណើរការ IoT Edge នៅក្នុងកុងតឺន័រ Linux លើ Windows សូមធ្វើតាមជំហាននៅក្នុង [មគ្គុទ្ទេសក៍ផ្ទៀងផ្ទាត់ការកំណត់រចនាសម្ព័ន្ធដោយជោគជ័យ](https://docs.microsoft.com/azure/iot-edge/how-to-install-iot-edge-on-windows?WT.mc_id=academic-17441-jabenn&view=iotedge-2018-06&tabs=powershell#verify-successful-configuration) ដើម្បីភ្ជាប់ទៅឧបករណ៍ IoT Edge។
    * ប្រសិនបើអ្នកកំពុងដំណើរការ IoT Edge លើម៉ាស៊ីននិម្មិត អ្នកអាចប្រើ SSH ដើម្បីភ្ជាប់ទៅម៉ាស៊ីន ដោយប្រើ `adminUsername` និង `password` ដែលអ្នកបានកំណត់ពេលបង្កើត VM ហើយប្រើអាសយដ្ឋាន IP ឬឈ្មោះ DNS៖

        ```sh
        ssh <adminUsername>@<IP address>
        ```

        ឬ៖

        ```sh
        ssh <adminUsername>@<DNS Name>
        ```

        បញ្ចូលពាក្យសម្ងាត់របស់អ្នក នៅពេលមានការស្នើសុំ

1. នៅពេលអ្នកបានភ្ជាប់រួច សូមដំណើរការពាក្យបញ្ជាខាងក្រោម ដើម្បីទទួលបានបញ្ជីម៉ូឌុល IoT Edge៖

    ```sh
    iotedge list
    ```

    > 💁 អ្នកប្រហែលជាត្រូវដំណើរការពាក្យបញ្ជានេះដោយប្រើ `sudo`.

    You will see the running modules:

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge list
    NAME             STATUS           DESCRIPTION      CONFIG
    ImageClassifier  running          Up 42 minutes    fruitqualitydetectorjimb.azurecr.io/classifier:v1
    edgeAgent        running          Up 42 minutes    mcr.microsoft.com/azureiotedge-agent:1.1
    edgeHub          running          Up 42 minutes    mcr.microsoft.com/azureiotedge-hub:1.1
    ```

1. ពិនិត្យកំណត់ហេតុរបស់ម៉ូឌុល Image classifier ដោយប្រើពាក្យបញ្ជាខាងក្រោម៖

    ```sh
    iotedge logs ImageClassifier
    ```

    > 💁 អ្នកប្រហែលជាត្រូវដំណើរការពាក្យបញ្ជានេះដោយប្រើ `sudo`.

    ```output
    jim@fruit-quality-detector-jimb:~$ iotedge logs ImageClassifier
    2021-07-05 20:30:15.387144: I tensorflow/core/platform/cpu_feature_guard.cc:142] Your CPU supports instructions that this TensorFlow binary was not compiled to use: AVX2 FMA
    2021-07-05 20:30:15.392185: I tensorflow/core/platform/profile_utils/cpu_utils.cc:94] CPU Frequency: 2394450000 Hz
    2021-07-05 20:30:15.392712: I tensorflow/compiler/xla/service/service.cc:168] XLA service 0x55ed9ac83470 executing computations on platform Host. Devices:
    2021-07-05 20:30:15.392806: I tensorflow/compiler/xla/service/service.cc:175]   StreamExecutor device (0): Host, Default Version
    Loading model...Success!
    Loading labels...2 found. Success!
     * Serving Flask app "app" (lazy loading)
     * Environment: production
       WARNING: This is a development server. Do not use it in a production deployment.
       Use a production WSGI server instead.
     * Debug mode: off
     * Running on http://0.0.0.0:80/ (Press CTRL+C to quit)
    ```

### កិច្ចការ - សាកល្បងឧបករណ៍ចាត់ថ្នាក់រូបភាព

1. អ្នកអាចប្រើ CURL ដើម្បីសាកល្បងឧបករណ៍ចាត់ថ្នាក់រូបភាព ដោយប្រើអាសយដ្ឋាន IP ឬឈ្មោះម៉ាស៊ីនរបស់កុំព្យូទ័រដែលកំពុងដំណើរការ IoT Edge agent។ ស្វែងរកអាសយដ្ឋាន IP៖

    * ប្រសិនបើអ្នកកំពុងប្រើម៉ាស៊ីនតែមួយដែល IoT Edge កំពុងដំណើរការ អ្នកអាចប្រើ `localhost` ជាឈ្មោះម៉ាស៊ីន។
    * ប្រសិនបើអ្នកកំពុងប្រើ VM អ្នកអាចប្រើអាសយដ្ឋាន IP ឬឈ្មោះ DNS របស់ VM
    * បើមិនដូច្នោះទេ អ្នកអាចរកអាសយដ្ឋាន IP របស់ម៉ាស៊ីនដែលកំពុងដំណើរការ IoT Edge៖
      * នៅលើ Windows 10 សូមធ្វើតាមមគ្គុទ្ទេសក៍ [ស្វែងរកអាសយដ្ឋាន IP របស់អ្នក](https://support.microsoft.com/windows/find-your-ip-address-f21a9bbc-c582-55cd-35e0-73431160a1b9?WT.mc_id=academic-17441-jabenn)
      * នៅលើ macOS សូមធ្វើតាមមគ្គុទ្ទេសក៍ [របៀបស្វែងរកអាសយដ្ឋាន IP របស់អ្នកនៅលើ Mac](https://www.hellotech.com/guide/for/how-to-find-ip-address-on-mac)
      * នៅលើ Linux សូមអានផ្នែកអំពីការស្វែងរកអាសយដ្ឋាន IP ឯកជនរបស់អ្នកនៅក្នុងមគ្គុទ្ទេសក៍ [របៀបស្វែងរកអាសយដ្ឋាន IP របស់អ្នកនៅក្នុង Linux](https://opensource.com/article/18/5/how-find-ip-address-linux)

1. អ្នកអាចសាកល្បងកុងតឺន័រដោយប្រើឯកសារមូលដ្ឋាន តាមរយៈការដំណើរការពាក្យបញ្ជា curl ខាងក្រោម៖

    ```sh
    curl --location \
         --request POST 'http://<IP address or name>/image' \
         --header 'Content-Type: image/png' \
         --data-binary '@<file_Name>' 
    ```

    ជំនួស `<IP address or name>` ដោយអាសយដ្ឋាន IP ឬឈ្មោះម៉ាស៊ីនរបស់កុំព្យូទ័រដែលកំពុងដំណើរការ IoT Edge។ ជំនួស `<file_Name>` ដោយឈ្មោះឯកសារដែលត្រូវសាកល្បង។

    You will see the prediction results in the output:

    ```output
    {
        "created": "2021-07-05T21:44:39.573181",
        "id": "",
        "iteration": "",
        "predictions": [
            {
                "boundingBox": null,
                "probability": 0.9995615482330322,
                "tagId": "",
                "tagName": "ripe"
            },
            {
                "boundingBox": null,
                "probability": 0.0004384400090202689,
                "tagId": "",
                "tagName": "unripe"
            }
        ],
        "project": ""
    }
    ```

    > 💁 នៅទីនេះមិនចាំបាច់ផ្តល់ prediction key ទេ ព្រោះនេះមិនប្រើធនធាន Azure។ ផ្ទុយទៅវិញ ការកំណត់សុវត្ថិភាពនឹងត្រូវធ្វើឡើងនៅលើបណ្តាញខាងក្នុង ដោយផ្អែកលើតម្រូវការសុវត្ថិភាពខាងក្នុង មិនមែនពឹងផ្អែកលើ endpoint សាធារណៈ និង API key នោះទេ។

## ប្រើឧបករណ៍ IoT Edge របស់អ្នក

ឥឡូវនេះ Image Classifier របស់អ្នកត្រូវបានដាក់ឱ្យប្រើប្រាស់នៅលើឧបករណ៍ IoT Edge ហើយ អ្នកអាចប្រើវាពីឧបករណ៍ IoT របស់អ្នកបាន។

### កិច្ចការ - ប្រើឧបករណ៍ IoT Edge របស់អ្នក

អនុវត្តតាមមគ្គុទ្ទេសក៍ដែលពាក់ព័ន្ធ ដើម្បីចាត់ថ្នាក់រូបភាពដោយប្រើឧបករណ៍ចាត់ថ្នាក់ IoT Edge៖

* [Arduino - Wio Terminal](wio-terminal.md)
* [កុំព្យូទ័របន្ទះតែមួយ - Raspberry Pi/ឧបករណ៍ IoT និម្មិត](single-board-computer.md)

### ការបណ្តុះបណ្តាលម៉ូដែលឡើងវិញ

គុណវិបត្តិមួយនៃការដំណើរការឧបករណ៍ចាត់ថ្នាក់រូបភាពលើ IoT Edge គឺវាមិនបានភ្ជាប់ទៅគម្រោង Custom Vision របស់អ្នកទេ។ ប្រសិនបើអ្នកមើលផ្ទាំង **ការទស្សន៍ទាយ** នៅក្នុង Custom Vision អ្នកនឹងមិនឃើញរូបភាពដែលបានចាត់ថ្នាក់ដោយប្រើឧបករណ៍ចាត់ថ្នាក់ផ្អែកលើ Edge ទេ។

នេះគឺជាឥរិយាបថដែលរំពឹងទុក ព្រោះរូបភាពមិនត្រូវបានផ្ញើទៅ cloud ដើម្បីចាត់ថ្នាក់ទេ ដូច្នេះវានឹងមិនមាននៅក្នុង cloud ឡើយ។ អត្ថប្រយោជន៍មួយនៃការប្រើ IoT Edge គឺភាពឯកជន ដោយធានាថារូបភាពមិនចាកចេញពីបណ្តាញរបស់អ្នក ហើយអត្ថប្រយោជន៍មួយទៀតគឺអាចធ្វើការក្រៅបណ្តាញ ដោយមិនចាំបាច់ផ្ទុករូបភាពឡើង នៅពេលឧបករណ៍គ្មានការតភ្ជាប់អ៊ីនធឺណិត។ គុណវិបត្តិគឺការកែលម្អម៉ូដែលរបស់អ្នក ព្រោះអ្នកត្រូវអនុវត្តវិធីផ្សេងទៀតសម្រាប់រក្សាទុករូបភាព ដែលអាចចាត់ថ្នាក់ឡើងវិញដោយដៃ ដើម្បីកែលម្អ និងបណ្តុះបណ្តាលឧបករណ៍ចាត់ថ្នាក់រូបភាពឡើងវិញ។

✅ សូមគិតអំពីវិធីផ្ទុករូបភាពឡើង ដើម្បីបណ្តុះបណ្តាលឧបករណ៍ចាត់ថ្នាក់ឡើងវិញ។

---

## 🚀 បញ្ហាប្រឈម

ការដំណើរការម៉ូដែល AI លើឧបករណ៍ edge អាចលឿនជាងនៅលើ cloud ព្រោះចម្ងាយឆ្លងកាត់បណ្តាញខ្លីជាង។ វាក៏អាចយឺតជាងដែរ ព្រោះផ្នែករឹងដែលដំណើរការម៉ូដែលប្រហែលជាមិនមានសមត្ថភាពខ្លាំងដូច cloud ទេ។

វាស់ពេលវេលា ហើយប្រៀបធៀបថាការហៅទៅឧបករណ៍ edge របស់អ្នកលឿន ឬយឺតជាងការហៅទៅ cloud ដែរឬទេ។ គិតអំពីមូលហេតុដែលអាចពន្យល់ពីភាពខុសគ្នា ឬការមិនមានភាពខុសគ្នា។ ស្រាវជ្រាវវិធីដំណើរការម៉ូដែល AI លើ edge ឱ្យលឿនជាងមុន ដោយប្រើផ្នែករឹងឯកទេស។

## សំណួរបន្ទាប់ពីមេរៀន

[សំណួរបន្ទាប់ពីមេរៀន](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/34)

## ពិនិត្យឡើងវិញ និងសិក្សាដោយខ្លួនឯង

* អានបន្ថែមអំពីកុងតឺន័រនៅលើ [ទំព័រនិម្មិតកម្មកម្រិតប្រព័ន្ធប្រតិបត្តិការនៅ Wikipedia](https://wikipedia.org/wiki/OS-level_virtualization)
* អានបន្ថែមអំពី edge computing ដោយផ្តោតលើរបៀបដែល 5G អាចជួយពង្រីក edge computing នៅក្នុង [អត្ថបទ «តើ edge computing ជាអ្វី ហើយហេតុអ្វីបានជាវាសំខាន់?» នៅ NetworkWorld](https://www.networkworld.com/article/3224893/what-is-edge-computing-and-how-it-s-changing-the-network.html)
* ស្វែងយល់បន្ថែមអំពីការដំណើរការសេវាកម្ម AI នៅក្នុង IoT Edge ដោយមើល [វគ្គ Learn Live នៅ Microsoft Channel9 ស្តីពីរបៀបប្រើ Azure IoT Edge លើសេវាកម្ម AI ដែលបានបង្កើតជាស្រេចនៅ Edge ដើម្បីរកភាសា](https://channel9.msdn.com/Shows/Learn-Live/Sharpen-Your-AI-Edge-Skills-Episode-4-Learn-How-to-Use-Azure-IoT-Edge-on-a-Pre-Built-AI-Service-on-t?WT.mc_id=academic-17441-jabenn)

## កិច្ចការដាក់ជូន

[ដំណើរការសេវាកម្មផ្សេងទៀតនៅលើ edge](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->