# นับจำนวนสินค้าโดยใช้อุปกรณ์ IoT ของคุณ - Wio Terminal

สามารถใช้การคาดการณ์ร่วมกับกรอบล้อมวัตถุเพื่อนับจำนวนสินค้าในภาพได้

## นับจำนวนสินค้า

![กระป๋องซอสมะเขือเทศ 4 กระป๋อง โดยมีกรอบล้อมรอบแต่ละกระป๋อง](../../../../../translated_images/th/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

ในภาพด้านบน กรอบล้อมวัตถุมีส่วนทับซ้อนกันเล็กน้อย หากส่วนที่ทับซ้อนกันมีขนาดใหญ่กว่านี้ กรอบเหล่านั้นอาจระบุถึงวัตถุชิ้นเดียวกัน หากต้องการนับวัตถุให้ถูกต้อง คุณต้องละเว้นกรอบที่มีส่วนทับซ้อนกันมาก

### งาน - นับจำนวนสินค้าโดยละเว้นส่วนที่ทับซ้อนกัน

1. เปิด `stock-counter` โปรเจ็กต์ของคุณ หากยังไม่ได้เปิด

1. เหนือ `processPredictions` ฟังก์ชัน ให้เพิ่มโค้ดต่อไปนี้:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    ส่วนนี้กำหนดเปอร์เซ็นต์การทับซ้อนที่ยอมรับได้ก่อนจะถือว่ากรอบล้อมวัตถุเป็นวัตถุชิ้นเดียวกัน ค่า 0.20 หมายถึงการทับซ้อน 20%

1. ด้านล่างนี้และเหนือ `processPredictions` ฟังก์ชัน ให้เพิ่มโค้ดต่อไปนี้เพื่อคำนวณส่วนที่ทับซ้อนกันระหว่างสี่เหลี่ยมผืนผ้าสองรูป:

    ```cpp
    struct Point {
        float x, y;
    };

    struct Rect {
        Point topLeft, bottomRight;
    };

    float area(Rect rect)
    {
        return abs(rect.bottomRight.x - rect.topLeft.x) * abs(rect.bottomRight.y - rect.topLeft.y);
    }
     
    float overlappingArea(Rect rect1, Rect rect2)
    {
        float left = max(rect1.topLeft.x, rect2.topLeft.x);
        float right = min(rect1.bottomRight.x, rect2.bottomRight.x);
        float top = max(rect1.topLeft.y, rect2.topLeft.y);
        float bottom = min(rect1.bottomRight.y, rect2.bottomRight.y);
    
    
        if ( right > left && bottom > top )
        {
            return (right-left)*(bottom-top);
        }
        
        return 0.0f;
    }
    ```

    โค้ดนี้กำหนด `Point` struct เพื่อเก็บจุดต่าง ๆ บนภาพ และ `Rect` struct เพื่อกำหนดสี่เหลี่ยมผืนผ้าโดยใช้พิกัดมุมซ้ายบนและมุมขวาล่าง จากนั้นจะกำหนด `area` ฟังก์ชันที่คำนวณพื้นที่ของสี่เหลี่ยมผืนผ้าจากพิกัดมุมซ้ายบนและมุมขวาล่าง

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. ด้านล่าง `overlappingArea` ฟังก์ชัน ให้ประกาศฟังก์ชันสำหรับแปลงกรอบล้อมวัตถุเป็น `Rect`:

    ```cpp
    Rect rectFromBoundingBox(JsonVariant prediction)
    {
        JsonObject bounding_box = prediction["boundingBox"].as<JsonObject>();
    
        float left = bounding_box["left"].as<float>();
        float top = bounding_box["top"].as<float>();
        float width = bounding_box["width"].as<float>();
        float height = bounding_box["height"].as<float>();
    
        Point topLeft = {left, top};
        Point bottomRight = {left + width, top + height};
    
        return {topLeft, bottomRight};
    }
    ```

    ส่วนนี้รับการคาดการณ์จากตัวตรวจจับวัตถุ ดึงกรอบล้อมวัตถุออกมา แล้วใช้ค่าจากกรอบนั้นเพื่อกำหนดสี่เหลี่ยมผืนผ้า ด้านขวาคำนวณจากด้านซ้ายบวกความกว้าง ส่วนด้านล่างคำนวณจากด้านบนบวกความสูง

1. ต้องนำการคาดการณ์มาเปรียบเทียบกัน และหากการคาดการณ์ 2 รายการมีส่วนทับซ้อนกันเกินค่าเกณฑ์ที่กำหนด ก็ต้องลบรายการใดรายการหนึ่งออก ค่าเกณฑ์การทับซ้อนเป็นเปอร์เซ็นต์ จึงต้องคูณด้วยขนาดของกรอบล้อมวัตถุที่เล็กที่สุด เพื่อตรวจสอบว่าส่วนที่ทับซ้อนกันเกินเปอร์เซ็นต์ที่กำหนดของกรอบล้อมวัตถุ ไม่ใช่เปอร์เซ็นต์ของภาพทั้งภาพ เริ่มด้วยการลบเนื้อหาของ `processPredictions` ฟังก์ชัน

1. เพิ่มโค้ดต่อไปนี้ลงใน `processPredictions` ฟังก์ชันว่าง:

    ```cpp
    std::vector<JsonVariant> passed_predictions;

    for (int i = 0; i < predictions.size(); ++i)
    {
        Rect prediction_1_rect = rectFromBoundingBox(predictions[i]);
        float prediction_1_area = area(prediction_1_rect);
        bool passed = true;

        for (int j = i + 1; j < predictions.size(); ++j)
        {
            Rect prediction_2_rect = rectFromBoundingBox(predictions[j]);
            float prediction_2_area = area(prediction_2_rect);

            float overlap = overlappingArea(prediction_1_rect, prediction_2_rect);
            float smallest_area = min(prediction_1_area, prediction_2_area);

            if (overlap > (overlap_threshold * smallest_area))
            {
                passed = false;
                break;
            }
        }

        if (passed)
        {
            passed_predictions.push_back(predictions[i]);
        }
    }
    ```

    โค้ดนี้ประกาศ vector เพื่อเก็บการคาดการณ์ที่ไม่มีส่วนทับซ้อนกัน จากนั้นจะวนลูปผ่านการคาดการณ์ทั้งหมด พร้อมสร้าง `Rect` จากกรอบล้อมวัตถุ

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. จากนั้นเพิ่มโค้ดต่อไปนี้เพื่อส่งรายละเอียดของการคาดการณ์ที่ผ่านการตรวจสอบไปยังมอนิเตอร์อนุกรม:

    ```cpp
    for(JsonVariant prediction : passed_predictions)
    {
        String boundingBox = prediction["boundingBox"].as<String>();
        String tag = prediction["tagName"].as<String>();
        float probability = prediction["probability"].as<float>();

        char buff[32];
        sprintf(buff, "%s:\t%.2f%%\t%s", tag.c_str(), probability * 100.0, boundingBox.c_str());
        Serial.println(buff);
    }
    ```

    โค้ดนี้วนลูปผ่านการคาดการณ์ที่ผ่านการตรวจสอบ แล้วพิมพ์รายละเอียดของแต่ละรายการไปยังมอนิเตอร์อนุกรม

1. ด้านล่างนี้ เพิ่มโค้ดเพื่อพิมพ์จำนวนรายการที่นับได้ไปยังมอนิเตอร์อนุกรม:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    จากนั้นสามารถส่งข้อมูลนี้ไปยังบริการ IoT เพื่อแจ้งเตือนเมื่อระดับสินค้าคงเหลือต่ำได้

1. อัปโหลดและเรียกใช้โค้ด หันกล้องไปยังสิ่งของบนชั้นวาง แล้วกดปุ่ม C ลองปรับค่า `overlap_threshold` เพื่อดูว่ามีการละเว้นการคาดการณ์อย่างไร

    ```output
    Connecting to WiFi..
    Connected!
    Image captured
    Image read to buffer with length 17416
    tomato paste:   35.84%  {"left":0.395631,"top":0.215897,"width":0.180768,"height":0.359364}
    tomato paste:   35.87%  {"left":0.378554,"top":0.583012,"width":0.14824,"height":0.359382}
    tomato paste:   34.11%  {"left":0.699024,"top":0.592617,"width":0.124411,"height":0.350456}
    tomato paste:   35.16%  {"left":0.513006,"top":0.647853,"width":0.187472,"height":0.325817}
    Counted 4 stock items.
    ```

> 💁 คุณดูโค้ดนี้ได้ในโฟลเดอร์ [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) ได้

😀 โปรแกรมนับจำนวนสินค้าของคุณทำงานสำเร็จแล้ว!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->