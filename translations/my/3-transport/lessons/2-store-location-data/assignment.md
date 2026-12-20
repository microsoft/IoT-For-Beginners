# Function bindings များကို လေ့လာစူးစမ်းရန်

## ညွှန်ကြားချက်များ

သင့်ကုဒ်က blob များကို blob storage တွင် သိမ်းဆည်းနိုင်ရန် ၎င်းတို့ကို ပြန်ပေးခြင်းဖြင့် `main` မှ။ Azure Storage အကောင့်၊ collection နှင့် အခြားအသေးစိတ်အချက်များကို `function.json` ဖိုင်တွင် သတ်မှတ်ထားသည်။

Azure သို့မဟုတ် အခြား Microsoft နည်းပညာများနှင့် လုပ်ဆောင်ရာတွင် အချက်အလက်အတွက် အကောင်းဆုံးရင်းမြစ်မှာ [docs.com ရှိ Microsoft စာရွက်စာတမ်းများ](https://docs.microsoft.com/?WT.mc_id=academic-17441-jabenn)ဖြစ်သည်။ ဤတာဝန်တွင် output binding ကို မည်သို့သတ်မှတ်ရမည်ကို သိရှိရန် Azure Functions binding စာရွက်စာတမ်းများကို ဖတ်ရှုရန် လိုအပ်ပါမည်။

စတင်လေ့လာရန် ကြည့်ရှုနိုင်သော စာမျက်နှာအချို့မှာ-

* [Azure Functions triggers နှင့် bindings ဆိုင်ရာ အယူအဆများ](https://docs.microsoft.com/azure/azure-functions/functions-triggers-bindings?WT.mc_id=academic-17441-jabenn&tabs=python)
* [Azure Functions အတွက် Azure Blob storage bindings အကျဉ်းချုပ်](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob?WT.mc_id=academic-17441-jabenn)
* [Azure Functions အတွက် Azure Blob storage output binding](https://docs.microsoft.com/azure/azure-functions/functions-bindings-storage-blob-output?WT.mc_id=academic-17441-jabenn&tabs=python)

## အကဲဖြတ်စံနှုန်း

| စံနှုန်းများ | ထူးချွန် | လုံလောက် | တိုးတက်ရန် လိုအပ်သည် |
| -------- | --------- | -------- | ----------------- |
| blob storage output binding ကို သတ်မှတ်ခြင်း | output binding ကို သတ်မှတ်နိုင်ခဲ့ပြီး၊ blob ကို ပြန်ပေးကာ blob storage တွင် အောင်မြင်စွာ သိမ်းဆည်းနိုင်ခဲ့သည် | output binding ကို သတ်မှတ်နိုင်ခဲ့သည်၊ သို့မဟုတ် blob ကို ပြန်ပေးနိုင်ခဲ့သော်လည်း blob storage တွင် အောင်မြင်စွာ သိမ်းဆည်းနိုင်ခြင်း မရှိခဲ့ပါ |  output binding ကို သတ်မှတ်နိုင်ခြင်း မရှိခဲ့ပါ |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->