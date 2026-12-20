# Train stock detector

![Sketchnote wey show wetin dis lesson teach](../../../../../translated_images/pcm/lesson-19.cf6973cecadf080c.webp)

> Sketchnote na by [Nitya Narasimhan](https://github.com/nitya). Click di image make e big pass.

Dis video dey give overview of Object Detection wit Azure Custom Vision service, wey na service wey we go cover for dis lesson.

[![Custom Vision 2 - Object Detection Made Easy | The Xamarin Show](https://img.youtube.com/vi/wtTYSyBUpFc/0.jpg)](https://www.youtube.com/watch?v=wtTYSyBUpFc)

> 🎥 Click di image wey dey top to watch di video

## Quiz before lesson

[Quiz before lesson](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/37)

## Introduction

For di project wey pass, you use AI train image classifier - model wey fit tell if image get something inside, like ripe fruit or unripe fruit. Another kind AI model wey person fit use wit images na object detection. Dis models no dey classify image by tags; instead, dem train dem to recognize objects and find dem inside images. Dem no just detect say di image dey there; dem fit detect where e dey inside di image too. Dis one make you fit count objects for images.

For dis lesson, you go learn about object detection, including how person fit use am for retail. You go also learn how to train object detector for cloud.

For dis lesson, we go cover:

* [Object detection](#object-detection)
* [Use object detection for retail](#use-object-detection-in-retail)
* [Train object detector](#train-an-object-detector)
* [Test your object detector](#test-your-object-detector)
* [Train your object detector again](#retrain-your-object-detector)

## Object detection

Object detection na to use AI detect objects inside images. E no be like di image classifier wey you train for di last project. Object detection no dey try predict di best tag for di whole image; e dey find one or more objects inside di image.

### Object detection and image classification

Image classification na to classify di whole image - wetin be di chance say di whole image match each tag. E go return chances for every tag wey dem use train di model.

![Image classification for cashew nuts and tomato paste](../../../../../translated_images/pcm/image-classifier-cashews-tomato.bc2e16ab8f05cf9a.webp)

For di example wey dey above, dem classify two images wit model wey dem train to classify tubs of cashew nuts or cans of tomato paste. Di first image na tub of cashew nuts, and e get two results from di image classifier:

| Tag            | Chance |
| -------------- | ----------: |
| `cashew nuts`  | 98.4%       |
| `tomato paste` | 1.6%        |

Di second image na can of tomato paste, and di results na:

| Tag            | Chance |
| -------------- | ----------: |
| `cashew nuts`  | 0.7%        |
| `tomato paste` | 99.3%       |

You fit use dis values wit threshold percentage to predict wetin dey inside di image. But wetin go happen if image get plenty cans of tomato paste, or both cashew nuts and tomato paste? Di results probably no go give you wetin you want. Na here object detection come in.

Object detection na to train model make e recognize objects. Instead of giving am images wey get di object inside and telling am say each image na one tag or another, you go mark di part of image wey get di particular object, then tag am. You fit tag one object for image or plenty objects. Dis way, di model go learn wetin di object itself look like, no be only wetin images wey get di object look like.

When you come use am predict images, e no go return list of tags and percentages. E go return list of objects wey e detect, wit dia bounding boxes and di chance say di object match di tag wey dem assign am.

> 🎓 *Bounding boxes* na di boxes wey dey round an object.

![Object detection for cashew nuts and tomato paste](../../../../../translated_images/pcm/object-detector-cashews-tomato.1af7c26686b4db0e.webp)

Di image wey dey above get one tub of cashew nuts and three cans of tomato paste. Di object detector detect di cashew nuts, and e return di bounding box wey get di cashew nuts wit di percentage chance say di box get di object inside, wey be 97.6% for dis case. Di object detector don also detect three cans of tomato paste, and e provide three separate bounding boxes, one for each can wey e detect. Each box get percentage chance say e contain can of tomato paste.

✅ Think of some different situations wey you fit want use image-based AI models for. Which ones go need classification, and which ones go need object detection?

### How object detection dey work

Object detection dey use complex ML models. Dis models dey divide di image into plenty cells, then dem check whether di center of di bounding box na di center of an image wey match one of di images dem use train di model. You fit think am like say dem dey run image classifier over different parts of di image to find matches.

> 💁 Dis explanation don oversimplify am well well. Plenty techniques dey for object detection, and you fit read more about dem for di [Object detection page for Wikipedia](https://wikipedia.org/wiki/Object_detection).

Different models fit do object detection. One model wey plenty people know na [YOLO (You only look once)](https://pjreddie.com/darknet/yolo/), wey dey very fast and fit detect 20 different object classes, like people, dogs, bottles and cars.

✅ Read about di YOLO model for [pjreddie.com/darknet/yolo/](https://pjreddie.com/darknet/yolo/)

Dem fit train object detection models again wit transfer learning to detect custom objects.

## Use object detection for retail

Object detection get plenty uses for retail. Some of dem include:

* **Check and count stock** - to recognize when stock no plenty for shelves. If stock no plenty reach, dem fit send notifications to staff or robots to restock di shelves.
* **Detect masks** - for stores wey get mask rules during public health events, object detection fit recognize people wey wear masks and people wey no wear dem.
* **Automatic billing** - to detect items wey customers pick from shelves for automated stores and charge dem correctly.
* **Detect hazards** - to recognize broken items for floor, or liquid wey don spill, and alert cleaning teams.

✅ Do some research: Wetin be some other ways wey person fit use object detection for retail?

## Train object detector

You fit train object detector wit Custom Vision, similar to di way wey you train image classifier.

### Task - create object detector

1. Create Resource Group for dis project and call am `stock-detector`

1. Create one free Custom Vision training resource and one free Custom Vision prediction resource inside di `stock-detector` resource group. Name dem `stock-detector-training` and `stock-detector-prediction`.

    > 💁 You fit get only one free training resource and one free prediction resource, so make sure say you don clean up your project from di earlier lessons.

    > ⚠️ If you need am, you fit follow [di instructions for creating training and prediction resources from project 4, lesson 1](../../../4-manufacturing/lessons/1-train-fruit-detector/README.md#task---create-a-cognitive-services-resource).

1. Open di Custom Vision portal for [CustomVision.ai](https://customvision.ai), then sign in wit di Microsoft account wey you use for your Azure account.

1. Follow di [Create a new Project section for di Build an object detector quickstart on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#create-a-new-project) to create new Custom Vision project. Di UI fit change, and dis docs na di newest reference wey dey available.

    Call your project `stock-detector`.

    When you dey create your project, make sure say you use di `stock-detector-training` resource wey you create earlier. Use di *Object Detection* project type, and di *Products on Shelves* domain.

    ![Settings for di custom vision project: name na fruit-quality-detector, no description, resource na fruit-quality-detector-training, project type na classification, classification types na multi class, and domains na food](../../../../../translated_images/pcm/custom-vision-create-object-detector-project.32d4fb9aa8e7e737.webp)

    ✅ Di products on shelves domain na for detecting stock for store shelves. Read more about di different domains for di [Select a domain documentation for Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/select-domain?WT.mc_id=academic-17441-jabenn#object-detection)

✅ Take small time explore di Custom Vision UI for your object detector.

### Task - train your object detector

To train your model, you go need set of images wey get di objects wey you want detect.

1. Gather images wey get di object wey you want detect. You go need at least 15 images for each object wey you want detect, from plenty different angles and under different lighting conditions, but di more images di better. Dis object detector dey use di *Products on shelves* domain, so try arrange di objects like say dem dey for store shelf. You go also need some images to test di model. If you dey detect more than one object, you go need some test images wey get all di objects.

    > 💁 Images wey get plenty different objects dey count toward di minimum of 15 images for all di objects wey dey inside di image.

    Your images suppose be png or jpegs, and dem suppose small pass 6MB. If you create dem wit iPhone, for example, dem fit be high-resolution HEIC images, so you go need convert dem and maybe reduce dia size. Di more images di better, and you suppose get similar number of ripe and unripe ones.

    Dem design di model for products wey dey shelves, so try take photos of di objects as dem dey on shelves.

    You fit find some example images wey you fit use inside di [images](../../../../../5-retail/lessons/1-train-stock-detector/images) folder of cashew nuts and tomato paste wey you fit use.

1. Follow di [Upload and tag images section for di Build an object detector quickstart on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) to upload your training images. Create tags wey match di kinds of objects wey you want detect.

    ![Di upload windows wey dey show how dem upload pictures of ripe and unripe bananas](../../../../../translated_images/pcm/image-upload-object-detector.77c7892c3093cb59.webp)

    When you dey draw bounding boxes around objects, make dem fit tight round di object. E fit take small time to mark all di images, but di tool go detect di boxes wey e think say dem be bounding boxes, so e go make di work faster.

    ![Tagging some tomato paste](../../../../../translated_images/pcm/object-detector-tag-tomato-paste.f47c362fb0f0eb58.webp)

    > 💁 If you get more than 15 images for each object, you fit train am after 15, then use di **Suggested tags** feature. Dis one go use di model wey dem train to detect objects for di image wey no get tag. You fit confirm di objects wey e detect, or reject dem and draw di bounding boxes again. Dis one fit save *plenty* time.

1. Follow di [Train the detector section for di Build an object detector quickstart on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#train-the-detector) to train di object detector wit di images wey you don tag.

    Dem go give you option to choose training type. Select **Quick Training**.

Di object detector go train after dat. E go take some minutes make di training complete.

## Test your object detector

After dem don train your object detector, you fit test am by giving am new images to detect objects inside dem.

### Task - test your object detector

1. Use di **Quick Test** button to upload test images and check whether e detect di objects. Use di test images wey you create earlier, no be any of di images wey you use for training.

    ![Dem detect 3 cans of tomato paste wit chances of 38%, 35.5% and 34.6%](../../../../../translated_images/pcm/object-detector-detected-tomato-paste.52656fe87af4c37b.webp)

1. Try all di test images wey you fit access and check di chances wey e show.

## Train your object detector again

When you test your object detector, e fit no give you di results wey you expect, just like image classifiers for di previous project. You fit improve your object detector by training am again wit images wey e get wrong.

Every time you make prediction wit di quick test option, dem dey save di image and results. You fit use dis images train your model again.

1. Use di **Predictions** tab to find di images wey you use for testing

1. Confirm any correct detections, delete any incorrect one and add any objects wey e miss.

1. Train and test di model again.

---

## 🚀 Challenge

Wetin go happen if you use di object detector wit items wey look alike, like cans of tomato paste and chopped tomatoes from di same brand?

If you get any items wey look alike, test am by adding dia images to your object detector.

## Quiz after lesson

[Quiz after lesson](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/38)

## Review & Study by Yourself

* When you train your object detector, you for don see values for *Precision*, *Recall*, and *mAP* wey dey rate di model wey dem create. Read about wetin dis values mean by using [di Evaluate the detector section for di Build an object detector quickstart on Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#evaluate-the-detector)
* Read more about object detection for di [Object detection page for Wikipedia](https://wikipedia.org/wiki/Object_detection)

## Assignment

[Compare domains](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->