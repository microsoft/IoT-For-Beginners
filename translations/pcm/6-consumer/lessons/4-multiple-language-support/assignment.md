# Make one universal translator

## Wetin to do

Universal translator na device wey fit translate between plenty languages, so people wey dey speak different languages fit communicate. Use wetin you don learn for the last few lessons to build one universal translator with 2 IoT devices.

> If you no get 2 devices, follow the steps for the last few lessons to set up one virtual IoT device as one of the IoT devices.

You suppose configure one device for one language, and the other one for another language. Each device suppose accept speech, change am to text, send am to the other device through IoT Hub and one Functions app, then translate am and play the translated speech.

> 💁 Tip: When you dey send speech from one device to another, send the language wey e dey too, so e go easy to translate. You fit even make each device register first with IoT Hub and one Functions app, and pass the language wey dem support so dem fit store am for Azure Storage. You fit then use one Functions app to do the translations, and send the translated text to the IoT device.

## Marking guide

| Criteria | Excellent | Okay | Needs improvement |
| -------- | --------- | -------- | ----------------- |
| Make one universal translator | Fit build one universal translator, change speech wey one device detect to speech wey another device play for another language | Fit make some parts work, like capturing speech or translating, but no fit build the complete solution from start reach finish | No fit build any part of one working universal translator |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->