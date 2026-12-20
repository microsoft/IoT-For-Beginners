# GPS ဒေတာကို ကုဒ်ဖော်ခြင်း - Virtual IoT Hardware နှင့် Raspberry Pi

ဤသင်ခန်းစာအပိုင်းတွင် Raspberry Pi သို့မဟုတ် Virtual IoT Device က GPS အာရုံခံကိရိယာမှ ဖတ်ယူထားသော NMEA မက်ဆေ့ချ်များကို ကုဒ်ဖော်ပြီး လတ္တီတွဒ်နှင့် လောင်ဂျီတွဒ်ကို ထုတ်ယူပါမည်။

## GPS ဒေတာကို ကုဒ်ဖော်ခြင်း

အကြမ်းထည် NMEA ဒေတာကို serial port မှ ဖတ်ယူပြီးသည်နှင့် open source NMEA စာကြည့်တိုက်ကို အသုံးပြု၍ ကုဒ်ဖော်နိုင်သည်။

### လုပ်ငန်းတာဝန် - GPS ဒေတာကို ကုဒ်ဖော်ခြင်း

GPS ဒေတာကို ကုဒ်ဖော်ရန် စက်ကို ပရိုဂရမ်ရေးပါ။

1. ဖွင့်ပါ `gps-sensor` မဖွင့်ရသေးပါက app ပရောဂျက်ကို

1. ထည့်သွင်းပါ `pynmea2` Pip ပက်ကေ့ချ်ကို။ ဤပက်ကေ့ချ်တွင် NMEA မက်ဆေ့ချ်များကို ကုဒ်ဖော်ရန် ကုဒ်ပါရှိသည်။

    ```sh
    pip3 install pynmea2
    ```

1. အောက်ပါကုဒ်ကို `app.py` ရှိ imports ထဲသို့ ထည့်၍ `pynmea2` မော်ဂျူးကို တင်သွင်းပါ-

    ```python
    import pynmea2
    ```

1. ရှိ အကြောင်းအရာများကို အစားထိုးပါ `print_gps_data` လုပ်ဆောင်ချက်တွင် အောက်ပါအတိုင်း ထည့်ပါ-

    ```python
    msg = pynmea2.parse(line)
    if msg.sentence_type == 'GGA':
        lat = pynmea2.dm_to_sd(msg.lat)
        lon = pynmea2.dm_to_sd(msg.lon)

        if msg.lat_dir == 'S':
            lat = lat * -1

        if msg.lon_dir == 'W':
            lon = lon * -1

        print(f'{lat},{lon} - from {msg.num_sats} satellites')
    ```

    ဤကုဒ်သည် `pynmea2` စာကြည့်တိုက်ကို အသုံးပြု၍ UART serial port မှ ဖတ်ယူထားသော စာကြောင်းကို ခွဲခြမ်းစိတ်ဖြာမည်။

    If the sentence type of the message is `GGA`, then this is a position fix message, and is processed. The latitude and longitude values are read from the message and converted to decimal degrees from the NMEA `(d)ddmm.mmmm` format.  The `dm_to_sd` function does this conversion.

    The direction of the latitude is then checked, and if the latitude is south, then the value is converted to a negative number. Same with the longitude, if it is west then it is converted to a negative number.

    Finally the coordinates are printed to the console, along with the number of satellites used to get the location.

1. ကုဒ်ကို လုပ်ဆောင်ပါ။ Virtual IoT device ကို အသုံးပြုနေပါက CounterFit app အလုပ်လုပ်နေပြီး GPS ဒေတာကို ပို့နေကြောင်း သေချာပါစေ။

    ```output
    pi@raspberrypi:~/gps-sensor $ python3 app.py 
    47.6423109,-122.1390293 - from 3 satellites
    ```

> 💁 ဤကုဒ်ကို အောက်ပါနေရာတွင် ရှာနိုင်သည်- [code-gps-decode/virtual-device](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/virtual-device) ဖိုလ်ဒါ၊ သို့မဟုတ် [code-gps-decode/pi](../../../../../3-transport/lessons/1-location-tracking/code-gps-decode/pi) ဖိုလ်ဒါတွင်။

😀 ဒေတာကုဒ်ဖော်ခြင်းပါဝင်သော သင်၏ GPS အာရုံခံကိရိယာ ပရိုဂရမ် အောင်မြင်သွားပါပြီ။!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ပြောကြားချက်**
ဤစာတမ်းကို AI ဘာသာပြန်ဝန်ဆောင်မှု [Co-op Translator](https://github.com/Azure/co-op-translator) အသုံးပြု၍ ဘာသာပြန်ထားပါသည်။ ကျွန်ုပ်တို့သည် တိကျမှန်ကန်မှုအတွက် ကြိုးပမ်းနေသော်လည်း၊ စက်ကိရိယာဘာသာပြန်ခြင်းများတွင် အမှားများ သို့မဟုတ် မှားယွင်းချက်များ ပါဝင်နိုင်ကြောင်း သတိပြုပါရန် လိုအပ်ပါသည်။ မူလစာတမ်းကို မူရင်းဘာသာဖြင့်သာ ယုံကြည်စိတ်ချရသော အချက်အလက်အဖြစ် သတ်မှတ်သင့်သည်။ အရေးကြီးသည့် သတင်းအချက်အလက်များအတွက် ပရော်ဖက်ရှင်နယ် လူသားဘာသာပြန်သူဝန်ဆောင်မှုကို အကြံပြုပါသည်။ ဤဘာသာပြန်ချက်ကို အသုံးပြုခြင်းမှ ဖြစ်ပေါ်လာသော နားလည်မှုကွာခြားမှုများ သို့မဟုတ် မမှန်ကန်သော အသုံးပြုမှုများအတွက် ကျွန်ုပ်တို့ တာဝန်မခံပါ။
<!-- CO-OP TRANSLATOR DISCLAIMER END -->