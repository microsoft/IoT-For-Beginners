# သင့် IoT စက်မှ စတော့ပစ္စည်းအရေအတွက်ကို ရေတွက်ခြင်း - Virtual IoT Hardware နှင့် Raspberry Pi

ခန့်မှန်းချက်များနှင့် ၎င်းတို့၏ bounding box များကို ပေါင်းစပ်အသုံးပြုပြီး ပုံတစ်ပုံအတွင်းရှိ စတော့ပစ္စည်းများကို ရေတွက်နိုင်သည်

## bounding box များကို ပြသခြင်း

အမှားရှာဖွေရာတွင် အထောက်အကူဖြစ်စေမည့် အဆင့်တစ်ခုအနေဖြင့် bounding box များကို ပရင့်ထုတ်ရုံသာမက ပုံရိုက်ကူးချိန်တွင် disk ပေါ်သို့ သိမ်းဆည်းထားသော ပုံပေါ်၌လည်း ၎င်းတို့ကို ရေးဆွဲနိုင်သည်။

### လုပ်ဆောင်ရန် - bounding box များကို ပရင့်ထုတ်ခြင်း

1. အောက်ပါ `stock-counter` ပရောဂျက်ကို VS Code တွင် ဖွင့်ထားပြီး virtual IoT device ကို အသုံးပြုနေပါက virtual environment ကို အသက်သွင်းထားကြောင်း သေချာပါစေ။

1. အောက်ပါအတိုင်း `print` ဖော်ပြချက်ကို `for` loop အတွင်း ပြောင်းလဲပြီး bounding box များကို console တွင် ပရင့်ထုတ်ပါ။

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. ကင်မရာကို စင်ပေါ်ရှိ စတော့ပစ္စည်းအချို့ဘက်သို့ ဦးတည်ထားပြီး app ကို run ပါ။ bounding box များကို ဘယ်ဘက်၊ အပေါ်ဘက်၊ အကျယ်နှင့် အမြင့်တန်ဖိုးများ 0-1 အတွင်းဖြင့် console တွင် ပရင့်ထုတ်မည်။

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### လုပ်ဆောင်ရန် - ပုံပေါ်တွင် bounding box များ ရေးဆွဲခြင်း

1. Pip package [Pillow](https://pypi.org/project/Pillow/) ကို ပုံများပေါ်တွင် ရေးဆွဲရန် အသုံးပြုနိုင်သည်။ အောက်ပါ command ဖြင့် ၎င်းကို install လုပ်ပါ။

    ```sh
    pip3 install pillow
    ```

    virtual IoT device ကို အသုံးပြုနေပါက အသက်သွင်းထားသော virtual environment အတွင်းမှ ဤ command ကို run လုပ်ပါ။

1. အောက်ပါ import statement ကို `app.py` ဖိုင်၏ အပေါ်ဆုံးတွင် ထည့်ပါ။

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    ဤနည်းဖြင့် ပုံကို ပြင်ဆင်ရန် လိုအပ်သော code ကို import လုပ်သည်။

1. အောက်ပါ code ကို `app.py` ဖိုင်၏ အဆုံးတွင် ထည့်ပါ။

    ```python
    with Image.open('image.jpg') as im:
        draw = ImageDraw.Draw(im)
    
        for prediction in predictions:
            scale_left = prediction.bounding_box.left
            scale_top = prediction.bounding_box.top
            scale_right = prediction.bounding_box.left + prediction.bounding_box.width
            scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
            
            left = scale_left * im.width
            top = scale_top * im.height
            right = scale_right * im.width
            bottom = scale_bottom * im.height
    
            draw.rectangle([left, top, right, bottom], outline=ImageColor.getrgb('red'), width=2)
    
        im.save('image.jpg')
    ```

    ဤ code သည် အစောပိုင်းက သိမ်းဆည်းထားသော ပုံကို ဖွင့်ပြီး ပြင်ဆင်သည်။ ထို့နောက် ခန့်မှန်းချက်များကို လှည့်ပတ်စစ်ဆေးကာ bounding box များကို ရယူပြီး 0-1 တန်ဖိုးများမှ bounding box ကို အသုံးပြု၍ ညာဘက်အောက်ထောင့် ကိုဩဒိနိတ်ကို တွက်ချက်သည်။ ထို့နောက် ပုံ၏ သက်ဆိုင်ရာ အတိုင်းအတာနှင့် မြှောက်ခြင်းဖြင့် ၎င်းတို့ကို ပုံ၏ ကိုဩဒိနိတ်များအဖြစ် ပြောင်းလဲသည်။ ဥပမာ၊ အကျယ် 600 pixel ရှိသော ပုံတစ်ပုံတွင် ဘယ်ဘက်တန်ဖိုးသည် 0.5 ဖြစ်ပါက ၎င်းကို 300 အဖြစ် ပြောင်းလဲမည် (0.5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. ကင်မရာကို စင်ပေါ်ရှိ စတော့ပစ္စည်းအချို့ဘက်သို့ ဦးတည်ထားပြီး app ကို run ပါ။ `image.jpg` ဖိုင်ကို VS Code explorer တွင် တွေ့ရမည်ဖြစ်ပြီး ၎င်းကို ရွေးချယ်ကာ bounding box များကို ကြည့်ရှုနိုင်သည်။

    ![ဘူးတစ်ဘူးစီပတ်လည်တွင် bounding box များ ရှိသော ခရမ်းချဉ်သီး paste ၄ ဘူး](../../../../../translated_images/my/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## စတော့ပစ္စည်းများကို ရေတွက်ခြင်း

အပေါ်တွင် ပြထားသော ပုံ၌ bounding box များ အနည်းငယ် ထပ်နေသည်။ ဤထပ်နေမှုသည် ပိုမိုများပြားပါက bounding box များသည် တူညီသော အရာဝတ္ထုကို ညွှန်ပြနေနိုင်သည်။ အရာဝတ္ထုများကို မှန်ကန်စွာ ရေတွက်ရန် သိသာထင်ရှားစွာ ထပ်နေသော box များကို လျစ်လျူရှုရန် လိုအပ်သည်။

### လုပ်ဆောင်ရန် - ထပ်နေမှုကို လျစ်လျူရှုပြီး စတော့ပစ္စည်းများကို ရေတွက်ခြင်း

1. Pip package [Shapely](https://pypi.org/project/Shapely/) ကို ဖြတ်တောက်ထပ်နေသော ဧရိယာကို တွက်ချက်ရန် အသုံးပြုနိုင်သည်။ Raspberry Pi ကို အသုံးပြုနေပါက ပထမဦးစွာ library dependency တစ်ခုကို install လုပ်ရန် လိုအပ်မည်။

    ```sh
    sudo apt install libgeos-dev
    ```

1. Shapely Pip package ကို install လုပ်ပါ။

    ```sh
    pip3 install shapely
    ```

    virtual IoT device ကို အသုံးပြုနေပါက အသက်သွင်းထားသော virtual environment အတွင်းမှ ဤ command ကို run လုပ်ပါ။

1. အောက်ပါ import statement ကို `app.py` ဖိုင်၏ အပေါ်ဆုံးတွင် ထည့်ပါ။

    ```python
    from shapely.geometry import Polygon
    ```

    ဤနည်းဖြင့် ထပ်နေမှုကို တွက်ချက်ရန် polygon များ ဖန်တီးရာတွင် လိုအပ်သော code ကို import လုပ်သည်။

1. bounding box များကို ရေးဆွဲသည့် code အပေါ်တွင် အောက်ပါ code ကို ထည့်ပါ။

    ```python
    overlap_threshold = 0.20
    ```

    bounding box များကို တူညီသော အရာဝတ္ထုဟု သတ်မှတ်မည့် ထပ်နေမှု ရာခိုင်နှုန်းကို ဤနေရာတွင် သတ်မှတ်သည်။ 0.20 သည် 20% ထပ်နေမှုကို သတ်မှတ်ခြင်းဖြစ်သည်။

1. Shapely ကို အသုံးပြု၍ ထပ်နေမှုကို တွက်ချက်ရန် bounding box များကို Shapely polygon များအဖြစ် ပြောင်းလဲရန် လိုအပ်သည်။ ဤသို့ပြုလုပ်ရန် အောက်ပါ function ကို ထည့်ပါ။

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    ဤနည်းဖြင့် ခန့်မှန်းချက်တစ်ခု၏ bounding box ကို အသုံးပြု၍ polygon တစ်ခု ဖန်တီးသည်။

1. ထပ်နေသော အရာဝတ္ထုများကို ဖယ်ရှားရန် logic သည် bounding box အားလုံးကို နှိုင်းယှဉ်ပြီး ခန့်မှန်းချက်တစ်စုံစီ၏ bounding box များသည် သတ်မှတ်ကန့်သတ်ချက်ထက် ပိုမိုထပ်နေပါက ခန့်မှန်းချက်တစ်ခုကို ဖျက်ပစ်ခြင်းဖြစ်သည်။ ခန့်မှန်းချက်အားလုံးကို နှိုင်းယှဉ်ရန် ခန့်မှန်းချက် 1 ကို 2၊ 3၊ 4 စသည်တို့နှင့် နှိုင်းယှဉ်ပြီးနောက် 2 ကို 3၊ 4 စသည်တို့နှင့် နှိုင်းယှဉ်သည်။ အောက်ပါ code သည် ဤသို့ လုပ်ဆောင်သည်။

    ```python
    to_delete = []

    for i in range(0, len(predictions)):
        polygon_1 = create_polygon(predictions[i])
    
        for j in range(i+1, len(predictions)):
            polygon_2 = create_polygon(predictions[j])
            overlap = polygon_1.intersection(polygon_2).area

            smallest_area = min(polygon_1.area, polygon_2.area)
    
            if overlap > (overlap_threshold * smallest_area):
                to_delete.append(predictions[i])
                break
    
    for d in to_delete:
        predictions.remove(d)

    print(f'Counted {len(predictions)} stock items')
    ```

    ထပ်နေမှုကို Shapely ၏ `Polygon.intersection` method ကို အသုံးပြု၍ တွက်ချက်ပြီး ထပ်နေသော ဧရိယာပါဝင်သည့် polygon တစ်ခုကို ပြန်ပေးသည်။ ထို့နောက် ဤ polygon မှ ဧရိယာကို တွက်ချက်သည်။ ဤထပ်နေမှုကန့်သတ်ချက်သည် အတိအကျတန်ဖိုး မဟုတ်ဘဲ bounding box ၏ ရာခိုင်နှုန်းတစ်ခု ဖြစ်ရန် လိုအပ်သည်။ ထို့ကြောင့် အငယ်ဆုံး bounding box ကို ရှာပြီး ထပ်နေမှုကန့်သတ်ချက်ကို အသုံးပြုကာ အငယ်ဆုံး bounding box ၏ ရာခိုင်နှုန်းကန့်သတ်ချက်ကို မကျော်လွန်စေရန် ထပ်နေသောဧရိယာ မည်မျှရှိနိုင်သည်ကို တွက်ချက်သည်။ ၎င်းထက် ကျော်လွန်ပါက ခန့်မှန်းချက်ကို ဖျက်ရန် သတ်မှတ်သည်။

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. ကင်မရာကို စင်ပေါ်ရှိ စတော့ပစ္စည်းအချို့ဘက်သို့ ဦးတည်ထားပြီး app ကို run ပါ။ သတ်မှတ်ကန့်သတ်ချက်ထက် မကျော်လွန်သော ထပ်နေမှုများပါဝင်သည့် bounding box အရေအတွက်ကို output တွင် ဖော်ပြမည်။ `overlap_threshold` တန်ဖိုးကို ပြောင်းလဲစမ်းကြည့်ပြီး လျစ်လျူရှုခံရသော ခန့်မှန်းချက်များကို ကြည့်ပါ။

> ဤ code ကို [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) သို့မဟုတ် [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) ဖိုလ်ဒါတွင် တွေ့နိုင်သည်။

😀 သင့်စတော့ပစ္စည်းရေတွက်သည့် ပရိုဂရမ် အောင်မြင်သွားပြီ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->