# သင်၏ IoT စက်ကို cloud နှင့် ချိတ်ဆက်ခြင်း - Virtual IoT Hardware နှင့် Raspberry Pi

ဤသင်ခန်းစာ၏ အပိုင်းတွင်၊ သင်၏ virtual IoT စက် သို့မဟုတ် Raspberry Pi ကို IoT Hub နှင့် ချိတ်ဆက်ပြီး telemetry ပေးပို့ခြင်းနှင့် command များ လက်ခံခြင်းကို လုပ်ဆောင်မည်။

## သင့်စက်ကို IoT Hub နှင့် ချိတ်ဆက်ပါ

နောက်တစ်ဆင့်မှာ သင့်စက်ကို IoT Hub နှင့် ချိတ်ဆက်ရန် ဖြစ်သည်။

### လုပ်ငန်းတာဝန် - IoT Hub နှင့် ချိတ်ဆက်ပါ

1. သင့် `soil-moisture-sensor` ဖိုလ်ဒါကို VS Code တွင် ဖွင့်ပါ။ virtual IoT စက်ကို အသုံးပြုနေပါက terminal ထဲတွင် virtual environment လည်ပတ်နေကြောင်း သေချာစေပါ။

1. နောက်ထပ် Pip package အချို့ကို ထည့်သွင်းပါ။

    ```sh
    pip3 install azure-iot-device
    ```

    `azure-iot-device` သည် သင့် IoT Hub နှင့် ဆက်သွယ်ရန် အသုံးပြုသော library ဖြစ်သည်။

1. အောက်ပါ import များကို `app.py` ဖိုင်၏ အပေါ်ဆုံးတွင်၊ ရှိပြီးသား import များအောက်၌ ထည့်ပါ။

    ```python
    from azure.iot.device import IoTHubDeviceClient, Message, MethodResponse
    ```

    ဤကုဒ်သည် သင့် IoT Hub နှင့် ဆက်သွယ်ရန် SDK ကို import လုပ်သည်။

1. ကို ဖယ်ရှားပါ။ `import paho.mqtt.client as mqtt` လိုင်းကို ဖယ်ရှားပါ၊ အကြောင်းမှာ ဤ library ကို မလိုအပ်တော့သောကြောင့် ဖြစ်သည်။ MQTT ကုဒ်အားလုံးကို ဖယ်ရှားပါ။ ၎င်းတွင် topic အမည်များ၊ `mqtt_client` ကို အသုံးပြုသော ကုဒ်အားလုံးနှင့် `handle_command`တို့လည်း ပါဝင်သည်။ `while True:` loop ကို ဆက်ထားပြီး `mqtt_client.publish` လိုင်းကိုသာ ထို loop မှ ဖျက်ပါ။

1. import ကြေညာချက်များအောက်တွင် အောက်ပါကုဒ်ကို ထည့်ပါ။

    ```python
    connection_string = "<connection string>"
    ```

    ကို အစားထိုးပြီး `<connection string>` ဤသင်ခန်းစာအစောပိုင်းတွင် စက်အတွက် ရယူထားသော connection string ကို ထည့်ပါ။

    > 💁 This is not best practice. Connection strings should never be stored in source code, as this can be checked into source code control and found by anyone. We are doing this here for the sake of simplicity. Ideally you should use something like an environment variable and a tool like [`python-dotenv`](https://pypi.org/project/python-dotenv/). You will learn more about this in an upcoming lesson.

1. ဤကုဒ်အောက်တွင်၊ IoT Hub နှင့် ဆက်သွယ်နိုင်ပြီး ၎င်းသို့ ချိတ်ဆက်နိုင်မည့် device client object တစ်ခု ဖန်တီးရန် အောက်ပါအချက်များကို ထည့်ပါ။

    ```python
    device_client = IoTHubDeviceClient.create_from_connection_string(connection_string)

    print('Connecting')
    device_client.connect()
    print('Connected')
    ```

1. ဤကုဒ်ကို လည်ပတ်ပါ။ သင့်စက် ချိတ်ဆက်နေသည်ကို မြင်ရမည်။

    ```output
    pi@raspberrypi:~/soil-moisture-sensor $ python3 app.py 
    Connecting
    Connected
    Soil moisture: 379
    ```

## Telemetry ပေးပို့ပါ

သင့်စက်ကို ချိတ်ဆက်ပြီးဖြစ်သောကြောင့် MQTT broker သို့ ပေးပို့မည့်အစား IoT Hub သို့ telemetry ပေးပို့နိုင်ပါပြီ။

### လုပ်ငန်းတာဝန် - telemetry ပေးပို့ပါ

1. အောက်ပါကုဒ်ကို `while True` loop အတွင်း၊ sleep မလုပ်မီ ထည့်ပါ။

    ```python
    message = Message(json.dumps({ 'soil_moisture': soil_moisture }))
    device_client.send_message(message)
    ```

    ဤကုဒ်သည် မြေဆီလွှာစိုထိုင်းဆ ဖတ်ရှုချက်ကို JSON string အဖြစ် ထည့်သွင်းထားသော IoT Hub `Message` တစ်ခုကို ဖန်တီးပြီး၊ ၎င်းကို device မှ cloud သို့ ပေးပို့သော message အဖြစ် IoT Hub သို့ ပို့ပေးသည်။

## Command များကို ကိုင်တွယ်ပါ

relay ကို ထိန်းချုပ်ရန်၊ သင့်စက်သည် server ကုဒ်မှ ပေးပို့သော command တစ်ခုကို ကိုင်တွယ်ရန် လိုအပ်သည်။ ၎င်းကို direct method request အဖြစ် ပေးပို့သည်။

## လုပ်ငန်းတာဝန် - direct method request ကို ကိုင်တွယ်ပါ

1. အောက်ပါကုဒ်ကို `while True` loop မတိုင်မီ ထည့်ပါ။

    ```python
    def handle_method_request(request):
        print("Direct method received - ", request.name)
    
        if request.name == "relay_on":
            relay.on()
        elif request.name == "relay_off":
            relay.off()    
    ```

    ဤသည်မှာ method တစ်ခုကို သတ်မှတ်သည်၊ `handle_method_request`ဖြစ်ပြီး IoT Hub က direct method တစ်ခုကို ခေါ်ဆိုသည့်အခါ ၎င်းကို ခေါ်ယူမည်ဖြစ်သည်။ direct method တစ်ခုစီတွင် အမည်တစ်ခုစီ ရှိသည်။ ဤကုဒ်သည် relay ကို ဖွင့်ရန် `relay_on` ဟု အမည်ပေးထားသော method တစ်ခုနှင့် relay ကို ပိတ်ရန် `relay_off` ဟု အမည်ပေးထားသော method တစ်ခုကို မျှော်လင့်ထားသည်။

    > 💁 This could also be implemented in a single direct method request, passing the desired state of the relay in a payload that can be passed with the method request and available from the `request` object.

1. Direct method များအတွက်၊ ၎င်းတို့ကို ကိုင်တွယ်ပြီးကြောင်း ခေါ်ဆိုသောကုဒ်ကို အသိပေးရန် တုံ့ပြန်ချက်တစ်ခု လိုအပ်သည်။ request အတွက် တုံ့ပြန်ချက်တစ်ခု ဖန်တီးရန် `handle_method_request` function ၏ အဆုံးတွင် အောက်ပါကုဒ်ကို ထည့်ပါ။

    ```python
    method_response = MethodResponse.create_from_method_request(request, 200)
    device_client.send_method_response(method_response)
    ```

    ဤကုဒ်သည် HTTP status code 200 ပါသော တုံ့ပြန်ချက်ကို direct method request သို့ ပေးပို့ပြီး၊ ၎င်းကို IoT Hub သို့ ပြန်ပို့သည်။

1. ဤ function သတ်မှတ်ချက်အောက်တွင် အောက်ပါကုဒ်ကို ထည့်ပါ။

    ```python
    device_client.on_method_request_received = handle_method_request
    ```

    ဤကုဒ်သည် direct method တစ်ခုကို ခေါ်ဆိုသည့်အခါ IoT Hub client က `handle_method_request` function ကို ခေါ်ယူရန် သတ်မှတ်ပေးသည်။

> ဤကုဒ်ကို [code/pi](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/pi) သို့မဟုတ် [code/virtual-device](../../../../../2-farm/lessons/4-migrate-your-plant-to-the-cloud/code/virtual-device) ဖိုလ်ဒါတွင် တွေ့နိုင်သည်။

😀 သင့်မြေဆီလွှာစိုထိုင်းဆ အာရုံခံကိရိယာ ပရိုဂရမ်ကို IoT Hub နှင့် ချိတ်ဆက်ပြီးပါပြီ!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->