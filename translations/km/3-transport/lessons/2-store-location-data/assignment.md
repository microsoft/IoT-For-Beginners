# ស្វែងយល់អំពីការភ្ជាប់មុខងារ

## សេចក្ដីណែនាំ

ការភ្ជាប់មុខងារអនុញ្ញាតឱ្យកូដរបស់អ្នករក្សាទុក blobs ទៅក្នុង Blob Storage ដោយបញ្ជូនពួកវាត្រឡប់ពី `main` មុខងារ។ គណនី Azure Storage សំណុំ និងព័ត៌មានលម្អិតផ្សេងទៀតត្រូវបានកំណត់រចនាសម្ព័ន្ធនៅក្នុង `function.json` ឯកសារ។

នៅពេលធ្វើការជាមួយ Azure ឬបច្ចេកវិទ្យា Microsoft ផ្សេងទៀត ប្រភពព័ត៌មានដ៏ល្អបំផុតគឺ [ឯកសាររបស់ Microsoft នៅ docs.com](https://docs.microsoft.com/?WT.mc_id=academic-17441-jabenn). ក្នុងកិច្ចការនេះ អ្នកត្រូវអានឯកសារអំពីការភ្ជាប់របស់ Azure Functions ដើម្បីស្វែងយល់ពីរបៀបដំឡើងការភ្ជាប់លទ្ធផល។

ទំព័រមួយចំនួនដែលអាចមើលដើម្បីចាប់ផ្ដើមមានដូចជា៖

* [គោលគំនិតអំពី triggers និង bindings របស់ Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python)
* [ទិដ្ឋភាពទូទៅអំពី bindings របស់ Azure Blob Storage សម្រាប់ Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob?WT.mc_id=academic-17441-jabenn)
* [ការភ្ជាប់លទ្ធផល Azure Blob Storage សម្រាប់ Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob-output?WT.mc_id=academic-17441-jabenn&tabs=python)

## តារាងវាយតម្លៃ

| លក្ខណៈវិនិច្ឆ័យ | ល្អប្រសើរ | គ្រប់គ្រាន់ | ត្រូវការកែលម្អ |
| -------- | --------- | -------- | ----------------- |
| កំណត់រចនាសម្ព័ន្ធការភ្ជាប់លទ្ធផលរបស់ Blob Storage | អាចកំណត់រចនាសម្ព័ន្ធការភ្ជាប់លទ្ធផល បញ្ជូន blob ត្រឡប់ និងរក្សាទុកវាក្នុង Blob Storage បានដោយជោគជ័យ | អាចកំណត់រចនាសម្ព័ន្ធការភ្ជាប់លទ្ធផល ឬបញ្ជូន blob ត្រឡប់បាន ប៉ុន្តែមិនអាចរក្សាទុកវាក្នុង Blob Storage បានដោយជោគជ័យ |  មិនអាចកំណត់រចនាសម្ព័ន្ធការភ្ជាប់លទ្ធផលបានទេ |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ការបដិសេធ**:
ឯកសារនេះត្រូវបានបម្លែងភាសា ដោយប្រើសេវាបម្លែងភាសា AI [Co-op Translator](https://github.com/Azure/co-op-translator)។ ទោះយើងខ្ញុំមានក្តីប្រាថ្នាឱ្យបានច្បាស់លាស់ តែសូមយល់ដឹងថាការបម្លែងដោយស្វ័យប្រវត្តិក៏អាចមានកំហុសឬភាពមិនត្រឹមត្រូវ។ ឯកសារដើមជាភាសាទីតាំងគួរត្រូវបានគេប្រើជាប្រភពច្បាស់លាស់។ សម្រាប់ព័ត៌មានសំខាន់ៗ សូមណែនាំឱ្យប្រើប្រាស់ការប្រែដោយមនុស្សជំនាញ។ យើងខ្ញុំមិនទទួលខុសត្រូវចំពោះការយល់ច្រឡំ ឬការបកស្រាយខុសបន្ទាប់ពីការប្រើប្រាស់ការបម្លែងនេះនោះទេ។
<!-- CO-OP TRANSLATOR DISCLAIMER END -->