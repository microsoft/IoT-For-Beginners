# Check stock with IoT device

![Sketchnote wey show wetin this lesson go cover](../../../../../translated_images/pcm/lesson-20.0211df9551a8abb3.webp)

> Sketchnote na [Nitya Narasimhan](https://github.com/nitya). Click di image make e big pass.

## Quiz before lecture

[Quiz before lecture](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/39)

## Introduction

For di lesson before, you learn about di different ways dem dey use object detection for retail. You still learn how to train object detector to identify stock. For this lesson, you go learn how to use your object detector from your IoT device to count stock.

For this lesson, we go cover:

* [Counting stock](#stock-counting)
* [Call your object detector from your IoT device](#call-your-object-detector-from-your-iot-device)
* [Bounding boxes](#bounding-boxes)
* [Train di model again](#retrain-the-model)
* [Count stock](#count-stock)

> 🗑 Na dis di last lesson for this project, so after you finish this lesson and di assignment, no forget to clean up your cloud services. You go need di services to finish di assignment, so make sure say you finish am first.
>
> Check [di guide to clean up your project](../../../clean-up.md) if you need instructions on how to do am.

## Counting stock

Dem fit use object detectors to check stock, either to count am or make sure say e dey where e suppose dey. Dem fit put IoT devices wey get cameras all around di store to monitor stock, starting from important areas where dem need restock items, like places wey dem keep small number of expensive items.

For example, if camera dey face shelves wey fit hold 8 tins of tomato paste, and object detector only detect 7 tins, one tin dey miss and dem need restock am.

![7 tins of tomato paste for shelf, 4 for top row, 3 for bottom](../../../../../translated_images/pcm/stock-7-cans-tomato-paste.f86059cc573d7bec.webp)

For di image above, object detector don detect 7 tins of tomato paste for shelf wey fit hold 8 tins. Di IoT device no only fit send notification say dem need restock, e fit even show where di missing item dey. This na important information if you dey use robots to restock shelves.

> 💁 Depending on di store and how popular di item be, dem probably no go restock if na only 1 tin dey miss. You go need build algorithm wey go decide when to restock based on your products, customers and other things.

✅ Wetin be other situations wey you fit join object detection and robots together?

Sometimes, dem fit put wrong stock for shelves. This fit happen because person make mistake while restocking, or customers change dem mind about wetin dem wan buy and put item back for di first space wey dem see. If na item wey no dey spoil, like canned food, this one na small wahala. But if na item wey dey spoil, like frozen or chilled food, dem fit no fit sell di product again because e fit hard to know how long di item don stay outside freezer.

Dem fit use object detection to detect items wey no suppose dey there, then alert person or robot to return di item as soon as dem detect am.

![One tin of baby corn wey dey for tomato paste shelf by mistake](../../../../../translated_images/pcm/stock-rogue-corn.be1f3ada8c457854.webp)

For di image above, person don put one tin of baby corn for shelf beside di tomato paste. Di object detector don detect am, so di IoT device fit tell person or robot to return di tin to di correct place.

## Call your object detector from your IoT device

Your IoT device fit call di object detector wey you train for di last lesson.

### Task - publish one iteration of your object detector

Dem dey publish iterations from di Custom Vision portal.

1. Open di Custom Vision portal for [CustomVision.ai](https://customvision.ai) and sign in if e never open already. Then open your `stock-detector` project.

1. Choose di **Performance** tab from di options for di top

1. Choose di latest iteration from di *Iterations* list for di side

1. Choose di **Publish** button for di iteration

    ![Di publish button](../../../../../translated_images/pcm/custom-vision-object-detector-publish-button.34ee379fc650ccb9.webp)

1. For di *Publish Model* dialog box, set di *Prediction resource* to di `stock-detector-prediction` resource wey you create for di last lesson. Leave di name as `Iteration2`, then choose di **Publish** button.

1. After you publish am, choose di **Prediction URL** button. E go show details about di prediction API, and you go need dem to call di model from your IoT device. Di lower section get di label *If you have an image file*, and na dis details you want. Copy di URL wey e show; e go look something like dis:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/detect/iterations/Iteration2/image
    ```

    Di place wey `<location>` na di location wey you use when you create your custom vision resource, and `<id>` na long ID wey get letters and numbers.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/pcm/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ When dem publish new iteration, e go get different name. How you think say you fit change di iteration wey IoT device dey use?

### Task - call your object detector from your IoT device

Follow di guide wey fit your device below to use di object detector from your IoT device:

* [Arduino - Wio Terminal](wio-terminal-object-detector.md)
* [Single-board computer - Raspberry Pi/Virtual device](single-board-computer-object-detector.md)

## Bounding boxes

When you use di object detector, e no only return di objects e detect with their tags and probabilities, e still return di bounding boxes for di objects. Dem show where di object detector detect di object with di probability wey e give.

> 💁 Bounding box na box wey show di area wey get di object wey dem detect; e dey show di boundary of di object.

Di results of prediction for di **Predictions** tab for Custom Vision get bounding boxes wey dem draw on di image wey dem send for prediction.

![4 tins of tomato paste for shelf, with predictions for di 4 objects wey dem detect: 35.8%, 33.5%, 25.7% and 16.6%](../../../../../translated_images/pcm/custom-vision-stock-prediction.942266ab1bcca341.webp)

For di image above, dem detect 4 tins of tomato paste. For di results, dem put red square around each object wey dem detect for di image, to show di bounding box for di image.

✅ Open di predictions for Custom Vision and check di bounding boxes.

Bounding boxes get 4 values - top, left, height and width. Di values dey between 0 and 1, and dem show di positions as percentage of di image size. Di starting point (di 0,0 position) na di top-left corner of di image, so di top value na how far from di top e dey, and di bottom of di bounding box na di top plus di height.

![Bounding box around one tin of tomato paste](../../../../../translated_images/pcm/bounding-box.1420a7ea0d3d15f7.webp)

Di image above get 600 pixels for width and 800 pixels for height. Di bounding box start 320 pixels down, so di top coordinate na 0.4 (800 x 0.4 = 320). From di left, di bounding box start 240 pixels across, so di left coordinate na 0.4 (600 x 0.4 = 240). Di bounding box height na 240 pixels, so di height value na 0.3 (800 x 0.3 = 240). Di bounding box width na 120 pixels, so di width value na 0.2 (600 x 0.2 = 120).

| Coordinate | Value |
| ---------- | ----: |
| Top        | 0.4   |
| Left       | 0.4   |
| Height     | 0.3   |
| Width      | 0.2   |

If you use percentage values from 0-1, e no matter di size wey dem resize di image to, di bounding box go start 0.4 of di way across and down, and e go get 0.3 of di height and 0.2 of di width.

You fit use bounding boxes together with probabilities to check how accurate detection be. For example, object detector fit detect plenty objects wey overlap, like when e detect one tin inside another one. Your code fit check di bounding boxes, understand say this one no possible, then ignore any objects wey overlap plenty with other objects.

![Two bounding boxes wey overlap one tin of tomato paste](../../../../../translated_images/pcm/overlap-object-detection.d431e03cae75072a.webp)

For di example above, one bounding box show say e predict one tin of tomato paste with 78.3%. Another bounding box small pass am, and e dey inside di first box with probability of 64.3%. Your code fit check di bounding boxes, see say dem overlap completely, then ignore di one wey get lower probability because one tin no fit dey inside another one.

✅ You fit think of any situation wey e make sense to detect one object inside another?

## Train di model again

Just like image classifier, you fit train your model again with data wey your IoT device collect. If you use real-world data like this, e go make sure say your model work well when you use am from your IoT device.

Unlike image classifier, you no fit just tag image. Instead, you need check every bounding box wey di model detect. If di box dey around wrong thing, delete am; if e dey wrong place, adjust am.

### Task - train di model again

1. Make sure say you don use your IoT device capture different kinds of images.

1. From di **Predictions** tab, choose one image. You go see red boxes wey show di bounding boxes of di objects wey dem detect.

1. Check each bounding box one by one. Choose am first and you go see pop-up wey show di tag. Use di handles for di corners of di bounding box to adjust di size if you need. If di tag wrong, remove am with di **X** button and add di correct tag. If di bounding box no contain any object, delete am with di trashcan button.

1. Close di editor when you finish and di image go move from di **Predictions** tab go di **Training Images** tab. Do di same thing for all di predictions.

1. Use di **Train** button to train your model again. After e train finish, publish di iteration and update your IoT device to use di URL for di new iteration.

1. Deploy your code again and test your IoT device.

## Count stock

If you combine di number of objects wey dem detect with di bounding boxes, you fit count di stock for shelf.

### Task - count stock

Follow di guide wey fit your device below to count stock with results from di object detector on your IoT device:

* [Arduino - Wio Terminal](wio-terminal-count-stock.md)
* [Single-board computer - Raspberry Pi/Virtual device](single-board-computer-count-stock.md)

---

## 🚀 Challenge

You fit detect stock wey no correct? Train your model with different objects, then update your app to alert you if e detect wrong stock.

You fit even take am further and detect stock wey dey side by side for same shelf, then use limits for di bounding boxes to check if person put something for wrong place.

## Quiz after lecture

[Quiz after lecture](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/40)

## Review and study by yourself

* Learn more about how to design end-to-end stock detection system from di [Out of stock detection at the edge pattern guide on Microsoft Docs](https://docs.microsoft.com/hybrid/app-solutions/pattern-out-of-stock-at-edge?WT.mc_id=academic-17441-jabenn)
* Learn other ways to build end-to-end retail solutions wey join different IoT and cloud services by watching dis [Behind the scenes of a retail solution - Hands On! video for YouTube](https://www.youtube.com/watch?v=m3Pc300x2Mw).

## Assignment

[Use your object detector for di edge](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->