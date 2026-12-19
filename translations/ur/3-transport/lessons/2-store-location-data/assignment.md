# فنکشن بائنڈنگز کی تحقیق کریں

## ہدایات

فنکشن بائنڈنگز آپ کے کوڈ کو blob storage میں blobs محفوظ کرنے دیتی ہیں، انہیں واپس کر کے `main` function سے۔ Azure Storage اکاؤنٹ، کلیکشن اور دیگر تفصیلات اس میں ترتیب دی جاتی ہیں `function.json` file میں۔

Azure یا دیگر Microsoft ٹیکنالوجیز کے ساتھ کام کرتے وقت، معلومات کا بہترین ذریعہ [docs.com پر Microsoft کی دستاویزات](https://docs.microsoft.com/?WT.mc_id=academic-17441-jabenn)ہیں۔ اس اسائنمنٹ میں آپ کو Azure Functions بائنڈنگز کی دستاویزات پڑھ کر معلوم کرنا ہوگا کہ آؤٹ پٹ بائنڈنگ کیسے ترتیب دی جائے۔

شروع کرنے کے لیے دیکھنے کے قابل کچھ صفحات یہ ہیں:

* [Azure Functions ٹرگرز اور بائنڈنگز کے تصورات](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python)
* [Azure Functions کے لیے Azure Blob storage بائنڈنگز کا جائزہ](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob?WT.mc_id=academic-17441-jabenn)
* [Azure Functions کے لیے Azure Blob storage آؤٹ پٹ بائنڈنگ](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob-output?WT.mc_id=academic-17441-jabenn&tabs=python)

## جانچ کا معیار

| معیار | اعلیٰ | مناسب | بہتری درکار |
| -------- | --------- | -------- | ----------------- |
| blob storage آؤٹ پٹ بائنڈنگ ترتیب دیں | آؤٹ پٹ بائنڈنگ ترتیب دینے، blob واپس کرنے اور اسے کامیابی سے blob storage میں محفوظ کرنے میں کامیاب رہے | آؤٹ پٹ بائنڈنگ ترتیب دینے یا blob واپس کرنے میں کامیاب رہے، لیکن اسے کامیابی سے blob storage میں محفوظ نہیں کر سکے |  آؤٹ پٹ بائنڈنگ ترتیب دینے میں کامیاب نہیں ہو سکے |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ڈس کلیمر**:
یہ دستاویز AI ترجمہ سروس [Co-op Translator](https://github.com/Azure/co-op-translator) کے ذریعے ترجمہ کی گئی ہے۔ جبکہ ہم درستگی کے لیے کوشاں ہیں، براہ کرم اس بات سے آگاہ رہیں کہ خودکار ترجمے میں غلطیاں یا عدم درستیاں ہو سکتی ہیں۔ اصل دستاویز اپنے مادری زبان میں مستند ماخذ سمجھی جائے گی۔ حساس معلومات کے لیے پیشہ ور انسانی ترجمہ کی سفارش کی جاتی ہے۔ اس ترجمے کے استعمال سے پیدا ہونے والی کسی بھی غلط فہمی یا غلط تشریح کی ذمہ داری ہم قبول نہیں کرتے۔
<!-- CO-OP TRANSLATOR DISCLAIMER END -->