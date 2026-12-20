# Train fruit quality detector

![Sketchnote wey show wetin dis lesson dey about](../../../../../translated_images/pcm/lesson-15.843d21afdc6fb2bb.webp)

> Sketchnote na by [Nitya Narasimhan](https://github.com/nitya). Click di image to see am bigger.

Dis video dey give overview of Azure Custom Vision service, wey dis lesson go cover.

[![Custom Vision – Machine Learning Made Easy | The Xamarin Show](https://img.youtube.com/vi/TETcDLJlWR4/0.jpg)](https://www.youtube.com/watch?v=TETcDLJlWR4)

> 🎥 Click di image wey dey up to watch di video

## Quiz before lesson

[Quiz before lesson](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/29)

## Introduction

Di recent rise for Artificial Intelligence (AI) and Machine Learning (ML) dey give developers today plenty different abilities. Dem fit train ML models to recognize different tins for images, including unripe fruit, and dem fit use am for IoT devices to help sort produce as dem dey harvest am, or as dem dey process am for factories or warehouses.

For dis lesson, you go learn about image classification—how to use ML models to tell images of different tins apart. You go learn how to train image classifier to tell good fruit apart from bad fruit, wey never ripe well or don ripe pass, get bruise, or don rot.

For dis lesson we go cover:

* [How to use AI and ML to sort food](#using-ai-and-ml-to-sort-food)
* [Image classification wit Machine Learning](#image-classification-via-machine-learning)
* [Train image classifier](#train-an-image-classifier)
* [Test your image classifier](#test-your-image-classifier)
* [Train your image classifier again](#retrain-your-image-classifier)

## How to use AI and ML to sort food

E hard to feed everybody for di world, especially for price wey go make food affordable for everybody. One of di biggest costs na labour, so farmers dey use automation and tools like IoT more and more to reduce wetin dem spend on labour. To harvest by hand need plenty labour (and na hard work wey fit break person back), so machines don dey take over, especially for richer countries. Even though machines fit reduce di cost of harvesting, dem get one downside—the ability to sort food as dem dey harvest am.

No be all crops dey ripe at di same time. For example, some tomatoes fit still dey green for vine when most of dem don ready for harvest. Even though e go waste to harvest dem early, e cheaper and easier for farmer to harvest everything wit machines, then throw away di unripe produce later.

✅ Check different fruits or vegetables wey dey grow near you, for farms or your garden, or for shops. Dem all don ripe to di same level, or you dey see difference?

As automatic harvesting grow, dem move produce sorting from di farm to di factory. Food go move for long conveyor belts, while teams of people dey check am and remove any produce wey no reach di quality standard wey dem need. Machines make harvesting cheaper, but e still cost money to sort food by hand.

![If dem detect red tomato, e go continue im journey without stopping. If dem detect green tomato, lever go flick am enter rubbish bin](../../../../../translated_images/pcm/optical-tomato-sorting.61aa134bdda4e5b1.webp)

Di next development na to use machines to sort produce, either as part of di harvester or for processing plants. Di first generation of these machines use optical sensors to detect colours, and control actuators wey dey push green tomatoes enter rubbish bin wit levers or air puffs, while red tomatoes continue along conveyor belts.

For dis video, as tomatoes dey fall from one conveyor belt go another, dem dey detect green tomatoes and flick dem enter bin wit levers.

✅ Wetin kind conditions you go need for factory or field make these optical sensors work well?

Di latest sorting machines dey use AI and ML. Dem dey use models wey dem train to tell good produce apart from bad one, no be only by clear colour difference like green tomato and red tomato, but by smaller differences for appearance wey fit show say e get disease or bruise.

## Image classification wit Machine Learning

Traditional programming na when you take data, apply algorithm to di data, and get result. For example, for di last project you take GPS coordinates and geofence, apply algorithm wey Azure Maps provide, and get result wey show whether di point dey inside or outside di geofence. You put in more data, you get more result.

![Traditional development dey take input and algorithm, then e dey give output. Machine learning dey use input and output data to train model, and dis model fit take new input data and generate new output](../../../../../translated_images/pcm/traditional-vs-ml.5c20c169621fa539.webp)

Machine learning dey turn dis around—you start wit data and known outputs, and di machine learning algorithm dey learn from di data. You fit then take dat trained algorithm, wey dem call *machine learning model* or *model*, and put in new data to get new output.

> 🎓 Di process wey machine learning algorithm dey learn from di data na wetin dem dey call *training*. Dem dey call di inputs and known outputs *training data*.

For example, you fit give model millions of pictures of unripe bananas as input training data, and set di training output as `unripe`, plus millions of pictures of ripe bananas as training data, and set di output as `ripe`. Di ML algorithm go then create model based on dis data. You go then give dis model new picture of banana, and e go predict whether di new picture show ripe or unripe banana.

> 🎓 Dem dey call di results wey ML models give *predictions*

![2 bananas: one ripe, wey prediction show say e don ripe 99.7% and never ripe 0.3%; and one wey never ripe, wey prediction show say e don ripe 1.4% and never ripe 98.6%](../../../../../translated_images/pcm/bananas-ripe-vs-unripe-predictions.8d0e2034014aa50e.webp)

ML models no dey give answer wey get only two choices; instead, dem dey give probabilities. For example, person fit give model picture of banana, and e fit predict `ripe` wit 99.7% confidence and `unripe` wit 0.3% confidence. Your code go then pick di prediction wey get highest chance and decide say di banana don ripe.

Dem dey call di ML model wey dem use to detect images like dis *image classifier* —dem dey give am images wey get labels, then e dey classify new images based on those labels.

> 💁 Dis na oversimplification, and plenty other ways dey to train models wey no always need labelled outputs, like unsupervised learning. If you wan learn more about ML, check [ML for beginners, 24-lesson course about Machine Learning](https://aka.ms/ML-beginners).

## Train image classifier

To train image classifier well, you need millions of images. E turn out say once you don train image classifier wit millions or billions of different images, you fit use am again and train am again wit small set of images to get good results, using process wey dem call *transfer learning*.

> 🎓 Transfer learning na when you transfer wetin one existing ML model don learn go new model wey dem base on new data.

Once dem don train image classifier wit plenty different images, di inside parts of di model dey very good at recognizing shapes, colours and patterns. Transfer learning dey allow di model to use wetin e don already learn about image parts to recognize new images.

![Once you fit recognize shapes, dem fit arrange dem different ways to make boat or cat](../../../../../translated_images/pcm/shapes-to-images.1a309f0ea88dd66f.webp)

You fit think am like shape books for pikin dem: once you fit recognize semicircle, rectangle and triangle, you fit recognize sailboat or cat depending on how dem arrange di shapes. Di image classifier fit recognize di shapes, and transfer learning dey teach am which combination make boat or cat—or ripe banana.

Plenty different tools fit help you do dis, including cloud-based services wey fit help you train your model, then use am through web APIs.

> 💁 To train these models e dey take plenty computer power, usually through Graphics Processing Units, or GPUs. Na di same special hardware wey dey make games for your Xbox look amazing fit also train machine learning models. If you use cloud, you fit rent powerful computers wey get GPUs to train these models, and get di computing power wey you need only for di time wey you need am.

## Custom Vision

Custom Vision na cloud-based tool to train image classifiers. E dey allow you train classifier wit just small number of images. You fit upload images through web portal, web API or SDK, and give each image *tag* wey show di classification of dat image. You go then train di model and test am to see how well e dey work. Once you dey happy wit di model, you fit publish different versions wey people fit access through web API or SDK.

![Di Azure Custom Vision logo](../../../../../translated_images/pcm/custom-vision-logo.d3d4e7c8a87ec9da.webp)

> 💁 You fit train custom vision model wit just 5 images for each classification, but more images better. You fit get better results wit at least 30 images.

Custom Vision dey among plenty AI tools from Microsoft wey dem dey call Cognitive Services. These na AI tools wey people fit use without any training, or wit small amount of training. Dem include speech recognition and translation, language understanding and image analysis. Dem dey available as services for Azure wit free tier.

> 💁 Di free tier pass enough to create model, train am, then use am for development work. You fit read about di free tier limits for di [Custom Vision Limits and quotas page for Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/limits-and-quotas?WT.mc_id=academic-17441-jabenn).

### Task - create cognitive services resource

To use Custom Vision, you first need to create two cognitive services resources for Azure using Azure CLI: one for Custom Vision training and one for Custom Vision prediction.

1. Create Resource Group for dis project and call am `fruit-quality-detector`

1. Use dis command to create free Custom Vision training resource:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-training \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Training \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Change `<location>` to di location wey you use when you create di Resource Group.

    This will create a Custom Vision training resource in your Resource Group. It will be called `fruit-quality-detector-training` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

> 💁 Use `S0` sku if you already get free account wey dey use any of di Cognitive Services.

1. Use dis command to create free Custom Vision prediction resource:

    ```sh
    az cognitiveservices account create --name fruit-quality-detector-prediction \
                                        --resource-group fruit-quality-detector \
                                        --kind CustomVision.Prediction \
                                        --sku F0 \
                                        --yes \
                                        --location <location>
    ```

    Change `<location>` to di location wey you use when you create di Resource Group.

    This will create a Custom Vision prediction resource in your Resource Group. It will be called `fruit-quality-detector-prediction` and use the `F0` sku, which is the free tier. The `--yes` option means you agree to the terms and conditions of the cognitive services.

### Task - create image classifier project

1. Open di Custom Vision portal for [CustomVision.ai](https://customvision.ai), and sign in wit di Microsoft account wey you use for your Azure account.

1. Follow di [create a new Project part of di build a classifier quickstart for Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#create-a-new-project) to create new Custom Vision project. Di UI fit change, and these docs dey always be di latest reference.

    Call your project `fruit-quality-detector`.

    When you create your project, make sure say you use di `fruit-quality-detector-training` resource wey you create earlier. Use *Classification* project type, *Multiclass* classification type, and di *Food* domain.

    ![Settings for di custom vision project, wey get name fruit-quality-detector, no description, resource fruit-quality-detector-training, project type classification, classification types multi class, and domain food](../../../../../translated_images/pcm/custom-vision-create-project.cf46325b92d8b131.webp)

✅ Take some time to explore di Custom Vision UI for your image classifier.

### Task - train your image classifier project

To train image classifier, you go need plenty pictures of fruit, both good quality and bad quality, so you fit tag dem as good and bad—for example, ripe banana and overripe banana.

> 💁 These classifiers fit classify images of anything, so if you no get fruits of different quality near you, you fit use two different types of fruit, or cats and dogs!

E better if each picture show only di fruit, wit either same kind of background or plenty different backgrounds. Make sure say nothing for di background dey show whether di fruit don ripe or never ripe.

> 💁 E important make you no use particular backgrounds or particular items wey no relate to di thing wey each tag dey classify. If you do am, di classifier fit just classify based on di background. Dem train one classifier to detect skin cancer wit normal and cancerous moles, but all di cancerous ones get rulers beside dem to measure dia size. E turn out say di classifier dey almost 100% accurate at detecting rulers for pictures, no be cancerous moles.

Image classifiers dey work wit very low resolution. For example, Custom Vision fit take training and prediction pictures wey reach 10240x10240, but e dey train and run the model wit pictures wey be 227x227. Dem dey shrink bigger pictures reach dis size, so make sure say the thing wey you dey classify cover big part of di picture; otherwise e fit too small for di smaller picture wey di classifier dey use.

1. Gather pictures for your classifier. You go need at least 5 pictures for each label to train di classifier, but di more, di better. You go still need small number of extra pictures to test di classifier. All di pictures suppose show di same thing, but make dem different pictures. For example:

    * Use 2 ripe bananas take pictures of each one from some different angles, and take at least 7 pictures (5 to train, 2 to test), but if possible make e plenty pass dat.

        ![Pictures of 2 different bananas](../../../../../translated_images/pcm/banana-training-images.530eb203346d73bc.webp)

    * Do di same thing again wit 2 unripe bananas

    You suppose get at least 10 training pictures, at least 5 ripe and 5 unripe, and 4 testing pictures: 2 ripe, 2 unripe. Your pictures suppose be png or jpeg files, and make dem smaller than 6MB. For example, if you create dem wit iPhone, dem fit be high-resolution HEIC pictures, so you go need convert dem and maybe reduce dia size. Di more pictures, di better, and you suppose get almost di same number of ripe and unripe ones.

    If you no get both ripe and unripe fruits, you fit use different fruits, or any two objects wey you get. You fit also find some example pictures for di [images](../../../../../4-manufacturing/lessons/1-train-fruit-detector/images) folder of ripe and unripe bananas wey you fit use.

1. Follow di [upload and tag images section of the build a classifier quickstart on the Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) to upload your training pictures. Tag di ripe fruit as `ripe`, and di unripe fruit as `unripe`.

    ![Di upload dialogs wey dey show how to upload pictures of ripe and unripe bananas](../../../../../translated_images/pcm/image-upload-bananas.0751639f3815e0ec.webp)

1. Follow di [train the classifier section of the build a classifier quickstart on the Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#train-the-classifier) to train di image classifier wit di pictures wey you don upload.

    Dem go give you choice of training type. Choose **Quick Training**.

Di classifier go train after dat. E go take some minutes for di training to finish.

> 🍌 If you decide to chop your fruit while di classifier dey train, make sure say you get enough pictures to test am with first!

## Test your image classifier

After dem don train your classifier, you fit test am by giving am new picture to classify.

### Task - test your image classifier

1. Follow di [test your model documentation on the Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#test-your-model) to test your image classifier. Use di testing pictures wey you make earlier, no be any of di pictures wey you use to train am.

    ![One unripe banana wey e predict say na unripe, wit 98.9% probability; ripe wit 1.1% probability](../../../../../translated_images/pcm/banana-unripe-quick-test-prediction.dae9b5e1c4ef7c64.webp)

1. Try all di testing pictures wey you fit use, and check di probabilities.

## Train your image classifier again

When you test your classifier, e fit no give you di results wey you expect. Image classifiers dey use machine learning to predict wetin dey inside picture, based on probabilities say certain features for di picture mean say e match particular label. E no understand wetin dey inside di picture—it no know wetin banana be, or understand wetin make banana be banana instead of boat. You fit make your classifier better by training am again wit pictures wey e get wrong.

Every time you make prediction wit di quick test option, dem dey save di picture and results. You fit use dese pictures train your model again.

### Task - train your image classifier again

1. Follow di [use the predicted image for training documentation on the Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/test-your-model?WT.mc_id=academic-17441-jabenn#use-the-predicted-image-for-training) to train your model again, and use di correct tag for each picture.

1. After dem don train your model again, test am wit new pictures.

---

## 🚀 Challenge

Wetin you tink go happen if you use picture of strawberry wit model wey dem train on bananas, or picture of inflatable banana, or person wey wear banana costume, or even yellow cartoon character like one person from The Simpsons?

Try am and see wetin di predictions go be. You fit find pictures to try wit by using [Bing Image search](https://www.bing.com/images/trending).

## Quiz after lecture

[Quiz after lecture](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/30)

## Review and self-study

* When you train your classifier, you for don see values for *Precision*, *Recall*, and *AP* wey dey rate di model wey dem create. Read about wetin dese values mean for [the evaluate the classifier section of the build a classifier quickstart on the Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-build-a-classifier?WT.mc_id=academic-17441-jabenn#evaluate-the-classifier)
* Read about how to make your classifier better from di [how to improve your Custom Vision model on the Microsoft docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/getting-started-improving-your-classifier?WT.mc_id=academic-17441-jabenn)

## Assignment

[Train your classifier to recognize different fruits and vegetables](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Disclaimer**:
Dis document don translate wit AI translation service [Co-op Translator](https://github.com/Azure/co-op-translator). Even tho we dey try make am correct, abeg make you know say automated translation fit get errors or mistakes. Di original document for dia own language na im be di correct source. For important info, make person wey sabi human translation do am. We no go responsible for any misunderstanding or wrong understanding wey fit happen because of dis translation.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->