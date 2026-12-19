# استقصاء روابط الدوال

## التعليمات

تتيح روابط الدوال لشيفرتك حفظ كائنات blob في تخزين الكائنات الثنائية الكبيرة عن طريق إرجاعها من `main` الدالة. يتم إعداد حساب Azure Storage ومجموعة التخزين والتفاصيل الأخرى في `function.json` الملف.

عند العمل مع Azure أو غيرها من تقنيات Microsoft، فإن أفضل مصدر للمعلومات هو [وثائق Microsoft على docs.com](https://docs.microsoft.com/?WT.mc_id=academic-17441-jabenn). في هذا التكليف، ستحتاج إلى قراءة وثائق روابط Azure Functions لمعرفة كيفية إعداد رابط الإخراج.

إليك بعض الصفحات التي يمكنك الاطلاع عليها للبدء:

* [مفاهيم المشغّلات والروابط في Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python)
* [نظرة عامة على روابط تخزين Azure Blob في Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob?WT.mc_id=academic-17441-jabenn)
* [رابط إخراج تخزين Azure Blob في Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob-output?WT.mc_id=academic-17441-jabenn&tabs=python)

## معايير التقييم

| المعايير | متميز | مقبول | بحاجة إلى تحسين |
| -------- | --------- | -------- | ----------------- |
| إعداد رابط إخراج تخزين الكائنات الثنائية الكبيرة | تمكن من إعداد رابط الإخراج وإرجاع الكائن الثنائي الكبير وتخزينه بنجاح في تخزين الكائنات الثنائية الكبيرة | تمكن من إعداد رابط الإخراج أو إرجاع الكائن الثنائي الكبير، لكنه لم يتمكن من تخزينه بنجاح في تخزين الكائنات الثنائية الكبيرة |  لم يتمكن من إعداد رابط الإخراج |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**تنويه**:
تمت ترجمة هذا المستند باستخدام خدمة الترجمة بالذكاء الاصطناعي [Co-op Translator](https://github.com/Azure/co-op-translator). بينما نسعى للدقة، يرجى العلم أن الترجمات الآلية قد تحتوي على أخطاء أو عدم دقة. يجب اعتبار المستند الأصلي بلغته الأصلية المصدر الرسمي والمعتمد. للمعلومات الهامة، يُنصح بالاستعانة بترجمة بشرية محترفة. نحن غير مسؤولين عن أي سوء فهم أو تفسير ناتج عن استخدام هذه الترجمة.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->