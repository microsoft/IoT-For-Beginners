# Build wan fruit quality detector

## Wetin to do

Build di fruit quality detector!

Use everything wey you don learn up till now to build di prototype fruit quality detector. Use proximity to trigger image classification with an AI model wey dey run for di edge, store di classification results for storage, and control an LED based on how ripe di fruit be.

You suppose fit put all dis together with code wey you don write before for all di lessons up till now.

## Marking guide

| Wetin dem go assess | Excellent | Okay | Needs improvement |
| -------- | --------- | -------- | ----------------- |
| Set up all di services | Fit set up an IoT Hub, Azure Functions application and Azure Storage | Fit set up di IoT Hub, but no fit set up either di Azure Functions app or Azure Storage | No fit set up any internet IoT services |
| Check proximity and send di data to IoT Hub if an object dey closer dan a distance wey dem set before, and trigger di camera with a command | Fit measure distance and send a message to an IoT Hub when an object dey close enough, and send a command to trigger di camera | Fit measure proximity and send data to IoT Hub, but no fit send a command to di camera | No fit measure distance and send a message to IoT Hub, or trigger a command  |
| Capture an image, classify am and send di results to IoT Hub | Fit capture an image, classify am with an edge device and send di results to IoT Hub | Fit classify di image but no use an edge device, or no fit send di results to IoT Hub | No fit classify an image |
| Turn di LED on or off based on di classification results with a command wey dem send to a device | Fit turn an LED on with a command if di fruit never ripe | Fit send di command to di device but no fit control di LED | No fit send a command to control di LED |

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->