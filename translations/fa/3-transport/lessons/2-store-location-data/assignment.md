# بررسی اتصال‌های تابع

## دستورالعمل‌ها

اتصال‌های تابع به کد شما امکان می‌دهند blobها را با بازگرداندن آن‌ها از `main` تابع در فضای ذخیره‌سازی blob ذخیره کند. حساب Azure Storage، مجموعه و جزئیات دیگر در فایل `function.json` پیکربندی می‌شوند.

هنگام کار با Azure یا دیگر فناوری‌های Microsoft، بهترین منبع اطلاعات [مستندات Microsoft در docs.com](https://docs.microsoft.com/?WT.mc_id=academic-17441-jabenn)است. در این تکلیف باید مستندات اتصال‌های Azure Functions را بخوانید تا بفهمید چگونه اتصال خروجی را راه‌اندازی کنید.

برای شروع، این صفحه‌ها را بررسی کنید:

* [مفاهیم تریگرها و اتصال‌های Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python)
* [مروری بر اتصال‌های ذخیره‌سازی Azure Blob برای Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob?WT.mc_id=academic-17441-jabenn)
* [اتصال خروجی ذخیره‌سازی Azure Blob برای Azure Functions](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob-output?WT.mc_id=academic-17441-jabenn&tabs=python)

## معیار ارزیابی

| معیارها | عالی | قابل‌قبول | نیازمند بهبود |
| -------- | --------- | -------- | ----------------- |
| پیکربندی اتصال خروجی ذخیره‌سازی blob | توانست اتصال خروجی را پیکربندی کند، blob را بازگرداند و آن را با موفقیت در فضای ذخیره‌سازی blob ذخیره کند | توانست اتصال خروجی را پیکربندی کند یا blob را بازگرداند، اما نتوانست آن را با موفقیت در فضای ذخیره‌سازی blob ذخیره کند |  نتوانست اتصال خروجی را پیکربندی کند |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**سلب مسئولیت**:
این سند با استفاده از سرویس ترجمه هوش مصنوعی [Co-op Translator](https://github.com/Azure/co-op-translator) ترجمه شده است. در حالی که ما در تلاش برای دقت هستیم، لطفاً توجه داشته باشید که ترجمه‌های خودکار ممکن است شامل خطاها یا نادرستی‌هایی باشند. سند اصلی به زبان مادری خود باید به عنوان منبع معتبر در نظر گرفته شود. برای اطلاعات حیاتی، ترجمه حرفه‌ای انسانی توصیه می‌شود. ما در قبال هرگونه سوء تفاهم یا برداشت نادرست ناشی از استفاده از این ترجمه مسئولیتی نداریم.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->