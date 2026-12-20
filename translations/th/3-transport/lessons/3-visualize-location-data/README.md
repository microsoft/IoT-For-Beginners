# แสดงภาพข้อมูลตำแหน่ง

![ภาพสเก็ตช์สรุปบทเรียนนี้](../../../../../translated_images/th/lesson-13.a259db1485021be7.webp)

> ภาพสเก็ตช์โดย [Nitya Narasimhan](https://github.com/nitya)คลิกที่ภาพเพื่อดูภาพขนาดใหญ่

วิดีโอนี้ให้ภาพรวมของ Azure Maps กับ IoT ซึ่งเป็นบริการที่จะกล่าวถึงในบทเรียนนี้

[![Azure Maps - แพลตฟอร์มตำแหน่งที่ตั้งระดับองค์กรของ Microsoft Azure](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 คลิกภาพด้านบนเพื่อดูวิดีโอ

## แบบทดสอบก่อนเรียน

[แบบทดสอบก่อนเรียน](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## บทนำ

ในบทเรียนที่แล้ว คุณได้เรียนรู้วิธีรับข้อมูล GPS จากเซ็นเซอร์เพื่อบันทึกลงในที่เก็บข้อมูลบนคลาวด์ โดยใช้โค้ดแบบไร้เซิร์ฟเวอร์ ตอนนี้คุณจะได้เรียนรู้วิธีแสดงจุดเหล่านั้นบนแผนที่ Azure คุณจะได้เรียนรู้วิธีสร้างแผนที่บนเว็บเพจ รู้จักรูปแบบข้อมูล GeoJSON และวิธีใช้รูปแบบนี้เพื่อพล็อตจุด GPS ทั้งหมดที่บันทึกไว้ลงบนแผนที่

ในบทเรียนนี้เราจะกล่าวถึง:

* [การแสดงภาพข้อมูลคืออะไร](#what-is-data-visualization)
* [บริการแผนที่](#map-services)
* [สร้างทรัพยากร Azure Maps](#create-an-azure-maps-resource)
* [แสดงแผนที่บนเว็บเพจ](#show-a-map-on-a-web-page)
* [รูปแบบ GeoJSON](#the-geojson-format)
* [พล็อตข้อมูล GPS บนแผนที่โดยใช้ GeoJSON](#plot-gps-data-on-a-map-using-geojson)

> 💁 บทเรียนนี้จะเกี่ยวข้องกับ HTML และ JavaScript เพียงเล็กน้อย หากคุณต้องการเรียนรู้เพิ่มเติมเกี่ยวกับการพัฒนาเว็บด้วย HTML และ JavaScript โปรดดู [การพัฒนาเว็บสำหรับผู้เริ่มต้น](https://github.com/microsoft/Web-Dev-For-Beginners).

## การแสดงภาพข้อมูลคืออะไร

การแสดงภาพข้อมูล ตามชื่อที่บอกไว้ คือการนำเสนอข้อมูลในรูปแบบที่ช่วยให้มนุษย์เข้าใจได้ง่ายขึ้น โดยปกติจะเกี่ยวข้องกับแผนภูมิและกราฟ แต่หมายถึงวิธีการใดๆ ที่ใช้แสดงข้อมูลเป็นภาพเพื่อช่วยให้มนุษย์ไม่เพียงเข้าใจข้อมูลได้ดีขึ้น แต่ยังช่วยในการตัดสินใจด้วย

ตัวอย่างง่ายๆ คือ ในโครงการฟาร์มก่อนหน้านี้ คุณได้บันทึกค่าความชื้นในดิน ตารางข้อมูลความชื้นในดินที่บันทึกทุกชั่วโมงในวันที่ 1 มิถุนายน 2021 อาจมีลักษณะดังนี้:

| วันที่             | ค่าที่อ่านได้ |
| ---------------- | ------: |
| 01/06/2021 00:00 |     257 |
| 01/06/2021 01:00 |     268 |
| 01/06/2021 02:00 |     295 |
| 01/06/2021 03:00 |     305 |
| 01/06/2021 04:00 |     325 |
| 01/06/2021 05:00 |     359 |
| 01/06/2021 06:00 |     398 |
| 01/06/2021 07:00 |     410 |
| 01/06/2021 08:00 |     429 |
| 01/06/2021 09:00 |     451 |
| 01/06/2021 10:00 |     460 |
| 01/06/2021 11:00 |     452 |
| 01/06/2021 12:00 |     420 |
| 01/06/2021 13:00 |     408 |
| 01/06/2021 14:00 |     431 |
| 01/06/2021 15:00 |     462 |
| 01/06/2021 16:00 |     432 |
| 01/06/2021 17:00 |     402 |
| 01/06/2021 18:00 |     387 |
| 01/06/2021 19:00 |     360 |
| 01/06/2021 20:00 |     358 |
| 01/06/2021 21:00 |     354 |
| 01/06/2021 22:00 |     356 |
| 01/06/2021 23:00 |     362 |

ในฐานะมนุษย์ การทำความเข้าใจข้อมูลเหล่านี้อาจเป็นเรื่องยาก เพราะเป็นตัวเลขมากมายที่ไม่มีความหมายชัดเจน ขั้นแรกในการแสดงภาพข้อมูลนี้คือการนำไปพล็อตเป็นกราฟเส้น:

![กราฟเส้นของข้อมูลข้างต้น](../../../../../translated_images/th/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

สามารถปรับปรุงเพิ่มเติมได้ด้วยการเพิ่มเส้นเพื่อระบุเวลาที่ระบบรดน้ำอัตโนมัติเปิดทำงาน เมื่อค่าความชื้นในดินอยู่ที่ 450:

![กราฟเส้นแสดงความชื้นในดิน พร้อมเส้นที่ค่า 450](../../../../../translated_images/th/chart-soil-moisture-relay.fbb391236d34a64d.webp)

กราฟนี้แสดงให้เห็นได้อย่างรวดเร็วไม่เพียงระดับความชื้นในดิน แต่ยังแสดงจุดที่ระบบรดน้ำเริ่มทำงานด้วย

แผนภูมิไม่ใช่เครื่องมือเดียวสำหรับแสดงภาพข้อมูล อุปกรณ์ IoT ที่ติดตามสภาพอากาศอาจมีเว็บแอปหรือแอปมือถือที่แสดงสภาพอากาศด้วยสัญลักษณ์ เช่น สัญลักษณ์เมฆสำหรับวันที่มีเมฆมาก เมฆฝนสำหรับวันที่ฝนตก และอื่นๆ มีวิธีแสดงภาพข้อมูลได้มากมาย ทั้งแบบจริงจังและแบบสนุกสนาน

✅ ลองนึกถึงวิธีต่างๆ ที่คุณเคยเห็นในการแสดงภาพข้อมูล วิธีใดชัดเจนที่สุดและช่วยให้คุณตัดสินใจได้รวดเร็วที่สุด

การแสดงภาพข้อมูลที่ดีที่สุดช่วยให้มนุษย์ตัดสินใจได้อย่างรวดเร็ว ตัวอย่างเช่น แผงมาตรวัดที่แสดงค่าต่างๆ จากเครื่องจักรอุตสาหกรรมเป็นจำนวนมากนั้นทำความเข้าใจได้ยาก แต่ไฟสีแดงที่กะพริบเมื่อเกิดปัญหาจะช่วยให้มนุษย์ตัดสินใจได้ บางครั้งการแสดงภาพข้อมูลที่ดีที่สุดก็คือไฟกะพริบ!

เมื่อทำงานกับข้อมูล GPS วิธีแสดงภาพที่ชัดเจนที่สุดอาจเป็นการพล็อตข้อมูลลงบนแผนที่ ตัวอย่างเช่น แผนที่ที่แสดงรถบรรทุกส่งของสามารถช่วยให้พนักงานในโรงงานแปรรูปทราบว่ารถบรรทุกจะมาถึงเมื่อใด หากแผนที่นี้แสดงมากกว่าแค่ภาพรถบรรทุก ณ ตำแหน่งปัจจุบัน แต่ยังบอกข้อมูลเกี่ยวกับสิ่งของในรถบรรทุกด้วย พนักงานในโรงงานก็จะวางแผนได้เหมาะสม เช่น หากเห็นรถบรรทุกห้องเย็นอยู่ใกล้ๆ ก็จะรู้ว่าควรเตรียมพื้นที่ในตู้เย็นไว้

## บริการแผนที่

การทำงานกับแผนที่เป็นเรื่องน่าสนใจ และมีแผนที่ให้เลือกใช้มากมาย เช่น Bing Maps, Leaflet, Open Street Maps และ Google Maps ในบทเรียนนี้ คุณจะได้เรียนรู้เกี่ยวกับ [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) และวิธีใช้แสดงข้อมูล GPS ของคุณ

![โลโก้ Azure Maps](../../../../../translated_images/th/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps คือ “ชุดบริการเชิงพื้นที่และ SDK ที่ใช้ข้อมูลแผนที่ล่าสุดเพื่อให้บริบททางภูมิศาสตร์แก่แอปพลิเคชันเว็บและมือถือ” นักพัฒนาจะได้รับเครื่องมือสำหรับสร้างแผนที่สวยงามและโต้ตอบได้ ซึ่งทำสิ่งต่างๆ ได้ เช่น แนะนำเส้นทางจราจร ให้ข้อมูลเกี่ยวกับเหตุการณ์จราจร รองรับการนำทางภายในอาคาร ความสามารถในการค้นหา ข้อมูลระดับความสูง บริการสภาพอากาศ และอื่นๆ

✅ ทดลองใช้ตัวอย่างโค้ดสำหรับ [การทำแผนที่](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

คุณสามารถแสดงแผนที่เป็นผืนว่าง แผ่นแผนที่ ภาพถ่ายดาวเทียม ภาพถ่ายดาวเทียมที่ซ้อนถนนไว้ แผนที่ระดับสีเทาหลายประเภท แผนที่ที่แสดงระดับความสูงด้วยเงาบรรเทาภูมิประเทศ แผนที่มุมมองกลางคืน และแผนที่ความเปรียบต่างสูง คุณสามารถรับการอัปเดตแบบเรียลไทม์บนแผนที่ได้โดยผสานรวมกับ [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn)คุณสามารถควบคุมลักษณะการทำงานและรูปลักษณ์ของแผนที่ได้ด้วยการเปิดใช้ตัวควบคุมต่างๆ เพื่อให้แผนที่ตอบสนองต่อเหตุการณ์ต่างๆ เช่น การบีบนิ้ว การลาก และการคลิก หากต้องการควบคุมรูปลักษณ์ของแผนที่ คุณสามารถเพิ่มเลเยอร์ที่ประกอบด้วยฟอง วงกลม เส้น รูปหลายเหลี่ยม แผนที่ความร้อน และอื่นๆ รูปแบบแผนที่ที่คุณนำไปใช้ขึ้นอยู่กับ SDK ที่คุณเลือก

คุณสามารถเข้าถึง API ของ Azure Maps ได้โดยใช้ [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest)รวมถึง [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)หรือหากคุณกำลังสร้างแอปมือถือ ก็ใช้ [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

ในบทเรียนนี้ คุณจะใช้ Web SDK เพื่อวาดแผนที่และแสดงเส้นทางตำแหน่ง GPS ของเซ็นเซอร์

## สร้างทรัพยากร Azure Maps

ขั้นตอนแรกคือการสร้างบัญชี Azure Maps

### งาน - สร้างทรัพยากร Azure Maps

1. เรียกใช้คำสั่งต่อไปนี้จาก Terminal หรือ Command Prompt เพื่อสร้างทรัพยากร Azure Maps ใน `gps-sensor` กลุ่มทรัพยากรของคุณ:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    คำสั่งนี้จะสร้างทรัพยากร Azure Maps ชื่อ `gps-sensor`โดยใช้ระดับ `S1`ซึ่งเป็นระดับแบบชำระเงินที่มีฟีเจอร์หลากหลาย แต่มีจำนวนการเรียกใช้ให้ใช้ฟรีอย่างเพียงพอ

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. คุณจะต้องใช้คีย์ API สำหรับทรัพยากรแผนที่ ใช้คำสั่งต่อไปนี้เพื่อรับคีย์นี้:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    คัดลอกค่า `PrimaryKey` ไว้

## แสดงแผนที่บนเว็บเพจ

ตอนนี้คุณสามารถดำเนินขั้นตอนถัดไป ซึ่งก็คือการแสดงแผนที่บนเว็บเพจ เราจะใช้เพียง `html` ไฟล์เดียวสำหรับเว็บแอปขนาดเล็กของคุณ โปรดทราบว่าในสภาพแวดล้อมการใช้งานจริงหรือการทำงานเป็นทีม เว็บแอปของคุณน่าจะมีส่วนประกอบมากกว่านี้!

### งาน - แสดงแผนที่บนเว็บเพจ

1. สร้างไฟล์ชื่อ index.html ไว้ในโฟลเดอร์ใดโฟลเดอร์หนึ่งบนคอมพิวเตอร์ของคุณ แล้วเพิ่มมาร์กอัป HTML เพื่อใช้แสดงแผนที่:

    ```html
    <html>
    <head>
        <style>
            #myMap {
                width:100%;
                height:100%;
            }
        </style>
    </head>
    
    <body onload="init()">
        <div id="myMap"></div>
    </body>
    </html>
    ```

    แผนที่จะโหลดใน `myMap` `div`สไตล์บางส่วนจะช่วยให้แผนที่ขยายเต็มความกว้างและความสูงของเพจ

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. ใต้แท็กเปิด `<head>` ให้เพิ่มสไตล์ชีตภายนอกเพื่อควบคุมการแสดงผลแผนที่ และเพิ่มสคริปต์ภายนอกจาก Web SDK เพื่อจัดการลักษณะการทำงาน:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    สไตล์ชีตนี้มีการตั้งค่ารูปลักษณ์ของแผนที่ ส่วนไฟล์สคริปต์มีโค้ดสำหรับโหลดแผนที่ การเพิ่มโค้ดนี้คล้ายกับการรวมไฟล์ส่วนหัวของ C++ หรือการนำเข้าโมดูล Python

1. ใต้สคริปต์นั้น ให้เพิ่มบล็อกสคริปต์เพื่อเริ่มต้นแผนที่

    ```javascript
    <script type='text/javascript'>
        function init() {
            var map = new atlas.Map('myMap', {
                center: [-122.26473, 47.73444],
                zoom: 12,
                authOptions: {
                    authType: "subscriptionKey",
                    subscriptionKey: "<subscription_key>",

                }
            });
        }
    </script>
    ```

    แทนที่ `<subscription_key>` ด้วยคีย์ API สำหรับบัญชี Azure Maps ของคุณ

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/th/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 วิธีที่ดีกว่าในการทำงานกับเว็บแอปในเครื่องคือการติดตั้ง [http-server](https://www.npmjs.com/package/http-server)คุณจะต้องมี [node.js](https://nodejs.org/) และ [npm](https://www.npmjs.com/) ติดตั้งก่อนใช้เครื่องมือนี้ เมื่อติดตั้งเครื่องมือเหล่านั้นแล้ว คุณสามารถไปยังตำแหน่งของ `index.html` ไฟล์แล้วพิมพ์ `http-server`เว็บแอปจะเปิดบนเว็บเซิร์ฟเวอร์ในเครื่อง [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## รูปแบบ GeoJSON

ตอนนี้คุณมีเว็บแอปพร้อมแผนที่แสดงอยู่แล้ว คุณต้องดึงข้อมูล GPS จากบัญชีที่เก็บข้อมูลและแสดงข้อมูลนั้นเป็นชั้นของหมุดบนแผนที่ ก่อนทำเช่นนั้น มาดูรูปแบบ [GeoJSON](https://wikipedia.org/wiki/GeoJSON) ซึ่ง Azure Maps กำหนดให้ใช้

[GeoJSON](https://geojson.org/) เป็นข้อกำหนด JSON แบบเปิดที่มีการจัดรูปแบบพิเศษเพื่อรองรับข้อมูลเฉพาะทางภูมิศาสตร์ คุณสามารถเรียนรู้เกี่ยวกับรูปแบบนี้ได้โดยทดสอบข้อมูลตัวอย่างด้วย [geojson.io](https://geojson.io)ซึ่งเป็นเครื่องมือที่มีประโยชน์สำหรับตรวจแก้ไฟล์ GeoJSON ด้วย

ข้อมูล GeoJSON ตัวอย่างมีลักษณะดังนี้:

```json
{
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "geometry": {
        "type": "Point",
        "coordinates": [
          -2.10237979888916,
          57.164918677004714
        ]
      }
    }
  ]
}
```

สิ่งที่น่าสนใจเป็นพิเศษคือวิธีจัดโครงสร้างข้อมูลซ้อนกันเป็น `Feature` ภายใน `FeatureCollection`ภายในออบเจ็กต์นั้นจะพบ `geometry` ที่มี `coordinates` ซึ่งระบุละติจูดและลองจิจูด

✅ เมื่อสร้าง geoJSON โปรดใส่ใจกับลำดับของ `latitude` และ `longitude` ในออบเจ็กต์ มิฉะนั้นจุดต่างๆ จะไม่ปรากฏในตำแหน่งที่ควรอยู่! GeoJSON กำหนดให้ข้อมูลของจุดเรียงตามลำดับ `lon,lat` ไม่ใช่ `lat,lon`.

`Geometry` สามารถมีได้หลายประเภท เช่น จุดเดียวหรือรูปหลายเหลี่ยม ในตัวอย่างนี้เป็นจุดที่ระบุพิกัดสองค่า ได้แก่ ลองจิจูดและละติจูด

✅ Azure Maps รองรับ GeoJSON มาตรฐาน รวมถึง [ฟีเจอร์เพิ่มเติม](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) ซึ่งรวมถึงความสามารถในการวาดวงกลมและรูปทรงเรขาคณิตอื่นๆ

## พล็อตข้อมูล GPS บนแผนที่โดยใช้ GeoJSON

ตอนนี้คุณพร้อมใช้ข้อมูลจากที่เก็บข้อมูลที่สร้างไว้ในบทเรียนก่อนหน้าแล้ว เพื่อเป็นการทบทวน ข้อมูลนี้จัดเก็บเป็นไฟล์หลายไฟล์ใน Blob Storage ดังนั้นคุณจะต้องดึงไฟล์และแยกวิเคราะห์ข้อมูล เพื่อให้ Azure Maps ใช้ข้อมูลได้

### งาน - กำหนดค่าที่เก็บข้อมูลให้เข้าถึงได้จากเว็บเพจ

หากเรียกใช้พื้นที่จัดเก็บเพื่อดึงข้อมูล คุณอาจแปลกใจที่เห็นข้อผิดพลาดปรากฏในคอนโซลของเบราว์เซอร์ นั่นเป็นเพราะคุณต้องตั้งค่าสิทธิ์สำหรับ [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) บนพื้นที่จัดเก็บนี้ เพื่ออนุญาตให้เว็บแอปภายนอกอ่านข้อมูลได้

> 🎓 CORS ย่อมาจาก "Cross-Origin Resource Sharing" และโดยปกติจำเป็นต้องตั้งค่าไว้อย่างชัดเจนใน Azure ด้วยเหตุผลด้านความปลอดภัย ซึ่งจะช่วยป้องกันไม่ให้เว็บไซต์ที่คุณไม่ได้คาดหมายเข้าถึงข้อมูลของคุณได้

1. เรียกใช้คำสั่งต่อไปนี้เพื่อเปิดใช้งาน CORS:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    แทนที่ `<storage_name>` ด้วยชื่อบัญชีพื้นที่จัดเก็บของคุณ แทนที่ `<key1>` ด้วยคีย์บัญชีสำหรับบัญชีพื้นที่จัดเก็บของคุณ

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### งาน - โหลดข้อมูล GPS จากพื้นที่จัดเก็บ

1. แทนที่เนื้อหาทั้งหมดของ `init` ฟังก์ชันด้วยโค้ดต่อไปนี้:

    ```javascript
    fetch("https://<storage_name>.blob.core.windows.net/gps-data/?restype=container&comp=list")
        .then(response => response.text())
        .then(str => new window.DOMParser().parseFromString(str, "text/xml"))
        .then(xml => {
            let blobList = Array.from(xml.querySelectorAll("Url"));
                blobList.forEach(async blobUrl => {
                    loadJSON(blobUrl.innerHTML)                
        });
    })
    .then( response => {
        map = new atlas.Map('myMap', {
            center: [-122.26473, 47.73444],
            zoom: 14,
            authOptions: {
                authType: "subscriptionKey",
                subscriptionKey: "<subscription_key>",
    
            }
        });
        map.events.add('ready', function () {
            var source = new atlas.source.DataSource();
            map.sources.add(source);
            map.layers.add(new atlas.layer.BubbleLayer(source));
            source.add(features);
        })
    })
    ```

    แทนที่ `<storage_name>` ด้วยชื่อบัญชีพื้นที่จัดเก็บของคุณ แทนที่ `<subscription_key>` ด้วยคีย์ API สำหรับบัญชี Azure Maps ของคุณ

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. เพิ่มฟังก์ชัน `loadJSON` ลงในบล็อกสคริปต์ของคุณ โดยวางไว้ใต้ฟังก์ชัน `init` :

    ```javascript
    var map, features;

    function loadJSON(file) {
        var xhr = new XMLHttpRequest();
        features = [];
        xhr.onreadystatechange = function () {
            if (xhr.readyState === XMLHttpRequest.DONE) {
                if (xhr.status === 200) {
                    gps = JSON.parse(xhr.responseText)
                    features.push(
                        new atlas.data.Feature(new atlas.data.Point([parseFloat(gps.gps.lon), parseFloat(gps.gps.lat)]))
                    )
                }
            }
        };
        xhr.open("GET", file, true);
        xhr.send();
    }    
    ```

    ฟังก์ชันนี้ถูกเรียกใช้โดยรูทีน fetch เพื่อแยกวิเคราะห์ข้อมูล JSON และแปลงข้อมูลให้อ่านเป็นพิกัดลองจิจูดและละติจูดในรูปแบบ geoJSON ได้
    เมื่อแยกวิเคราะห์แล้ว ข้อมูลจะถูกกำหนดให้เป็นส่วนหนึ่งของ geoJSON `Feature`. จากนั้นแผนที่จะเริ่มต้นทำงาน และจะมีวงกลมเล็ก ๆ ปรากฏตามเส้นทางที่ข้อมูลของคุณแสดง:

1. โหลดหน้า HTML ในเบราว์เซอร์ของคุณ โดยจะโหลดแผนที่ จากนั้นโหลดข้อมูล GPS ทั้งหมดจากพื้นที่จัดเก็บและแสดงตำแหน่งลงบนแผนที่

    ![แผนที่ของอุทยานแห่งรัฐเซนต์เอ็ดเวิร์ดใกล้ซีแอตเทิล พร้อมวงกลมแสดงเส้นทางรอบขอบอุทยาน](../../../../../translated_images/th/map-path.896832e72dc696ff.webp)

> 💁 คุณสามารถค้นหาโค้ดนี้ได้ในโฟลเดอร์ [โค้ด](../../../../../3-transport/lessons/3-visualize-location-data/code) .

---

## 🚀 โจทย์ท้าทาย

การแสดงข้อมูลแบบคงที่บนแผนที่เป็นเครื่องหมายก็ดีอยู่แล้ว คุณจะปรับปรุงเว็บแอปนี้ให้เพิ่มภาพเคลื่อนไหวและแสดงเส้นทางของเครื่องหมายตามช่วงเวลา โดยใช้ไฟล์ json ที่มีการประทับเวลาได้หรือไม่ ต่อไปนี้คือตัวอย่าง [บางส่วน](https://azuremapscodesamples.azurewebsites.net/) ของการใช้ภาพเคลื่อนไหวภายในแผนที่

## แบบทดสอบหลังเรียน

[แบบทดสอบหลังเรียน](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## ทบทวนและศึกษาด้วยตนเอง

Azure Maps มีประโยชน์อย่างยิ่งสำหรับการทำงานกับอุปกรณ์ IoT

* ค้นคว้าการใช้งานบางส่วนใน [เอกสารประกอบ Azure Maps บน Microsoft Docs](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* เพิ่มพูนความรู้เกี่ยวกับการสร้างแผนที่และจุดอ้างอิงเส้นทางด้วย [โมดูลการเรียนรู้ด้วยตนเองเรื่องการสร้างแอปค้นหาเส้นทางแอปแรกด้วย Azure Maps บน Microsoft Learn](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## งานที่มอบหมาย

[นำแอปของคุณไปใช้งาน](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**ปฏิเสธความรับผิดชอบ**:
เอกสารนี้ได้รับการแปลโดยใช้บริการแปลภาษา AI [Co-op Translator](https://github.com/Azure/co-op-translator) ขณะที่เราพยายามให้ความถูกต้อง โปรดทราบว่าการแปลโดยอัตโนมัติอาจมีข้อผิดพลาดหรือความไม่ถูกต้อง เอกสารต้นฉบับในภาษาต้นทางควรถูกพิจารณาเป็นแหล่งข้อมูลที่เชื่อถือได้ สำหรับข้อมูลที่สำคัญ แนะนำให้ใช้การแปลโดยมนุษย์มืออาชีพ เราไม่รับผิดชอบต่อความเข้าใจผิดหรือการตีความที่ผิดพลาดที่เกิดขึ้นจากการใช้การแปลนี้
<!-- CO-OP TRANSLATOR DISCLAIMER END -->