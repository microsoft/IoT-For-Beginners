# Hàng rào địa lý

![Tổng quan bài học bằng hình minh họa ghi chú](../../../../../translated_images/vi/lesson-14.63980c5150ae3c15.webp)

> Hình minh họa ghi chú của [Nitya Narasimhan](https://github.com/nitya). Nhấp vào hình ảnh để xem phiên bản lớn hơn.

Video này tổng quan về hàng rào địa lý và cách sử dụng chúng trong Azure Maps, các chủ đề sẽ được đề cập trong bài học này:

[![Tạo hàng rào địa lý bằng Azure Maps — chương trình Microsoft Developer IoT](https://img.youtube.com/vi/nsrgYhaYNVY/0.jpg)](https://www.youtube.com/watch?v=nsrgYhaYNVY)

> 🎥 Nhấp vào hình ảnh phía trên để xem video

## Bài kiểm tra trước bài học

[Bài kiểm tra trước bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/27)

## Giới thiệu

Trong 3 bài học vừa qua, bạn đã dùng IoT để xác định vị trí các xe tải chở nông sản từ trang trại đến cơ sở chế biến. Bạn đã thu thập dữ liệu GPS, gửi lên đám mây để lưu trữ và hiển thị dữ liệu trên bản đồ. Bước tiếp theo để nâng cao hiệu quả chuỗi cung ứng là nhận cảnh báo khi xe tải sắp đến cơ sở chế biến, để đội ngũ phụ trách dỡ hàng có thể chuẩn bị xe nâng và các thiết bị khác sẵn sàng ngay khi xe đến. Nhờ vậy, họ có thể dỡ hàng nhanh chóng và bạn không phải trả tiền cho xe tải và tài xế trong lúc chờ đợi.

Trong bài học này, bạn sẽ tìm hiểu về hàng rào địa lý — các khu vực địa lý được xác định rõ, chẳng hạn như khu vực cách cơ sở chế biến một quãng lái xe 2 phút — và cách kiểm tra xem tọa độ GPS nằm bên trong hay bên ngoài hàng rào địa lý, để xác định cảm biến GPS của bạn đã đến hay rời khỏi khu vực hay chưa.

Trong bài học này, chúng ta sẽ tìm hiểu:

* [Hàng rào địa lý là gì](#what-are-geofences)
* [Xác định hàng rào địa lý](#defining-a-geofence)
* [Kiểm tra các điểm so với hàng rào địa lý](#testing-points-against-a-geofence)
* [Sử dụng hàng rào địa lý trong mã không máy chủ](#use-geofences-from-serverless-code)

> 🗑 Đây là bài học cuối cùng trong dự án này. Vì vậy, sau khi hoàn thành bài học và bài tập, đừng quên dọn dẹp các dịch vụ đám mây. Bạn sẽ cần các dịch vụ này để hoàn thành bài tập, nên hãy nhớ hoàn thành bài tập trước.
>
> Nếu cần hướng dẫn cách thực hiện, hãy tham khảo [hướng dẫn dọn dẹp dự án](../../../clean-up.md) .

## Hàng rào địa lý là gì

Hàng rào địa lý là ranh giới ảo bao quanh một khu vực địa lý trong thế giới thực. Hàng rào địa lý có thể là hình tròn được xác định bằng một điểm và bán kính (chẳng hạn như hình tròn rộng 100 m bao quanh một tòa nhà), hoặc là đa giác bao phủ một khu vực như vùng trường học, ranh giới thành phố, khuôn viên trường đại học hoặc văn phòng.

![Một số ví dụ về hàng rào địa lý: hàng rào hình tròn bao quanh cửa hàng của Microsoft và hàng rào đa giác bao quanh khuôn viên phía tây của Microsoft](../../../../../translated_images/vi/geofence-examples.172fbc534665769f.webp)

> 💁 Có thể bạn đã sử dụng hàng rào địa lý mà không biết. Nếu bạn đặt lời nhắc dựa trên vị trí bằng ứng dụng Lời nhắc trên iOS hoặc Google Keep, thì bạn đã sử dụng hàng rào địa lý. Các ứng dụng này sẽ tạo hàng rào địa lý dựa trên vị trí được cung cấp và cảnh báo bạn khi điện thoại đi vào bên trong hàng rào địa lý.

Có nhiều lý do khiến bạn muốn biết một phương tiện đang ở bên trong hay bên ngoài hàng rào địa lý:

* Chuẩn bị dỡ hàng — nhận thông báo khi xe đến địa điểm giúp đội ngũ chuẩn bị dỡ hàng, giảm thời gian xe phải chờ. Nhờ đó, tài xế có thể giao nhiều chuyến hơn trong ngày và ít phải chờ hơn.
* Tuân thủ quy định về thuế — một số quốc gia, chẳng hạn như New Zealand, tính thuế đường bộ cho xe chạy diesel dựa trên trọng lượng xe, chỉ khi xe chạy trên đường công cộng. Sử dụng hàng rào địa lý giúp bạn theo dõi quãng đường đã đi trên đường công cộng thay vì đường tư nhân trong các khu vực như trang trại hoặc vùng khai thác gỗ.
* Giám sát trộm cắp — nếu xe chỉ được phép ở trong một khu vực nhất định, chẳng hạn như trang trại, nhưng rời khỏi hàng rào địa lý, có thể xe đã bị đánh cắp.
* Tuân thủ quy định về vị trí — một số khu vực trong công trường, trang trại hoặc nhà máy có thể không cho phép một số phương tiện đi vào, chẳng hạn như yêu cầu xe chở phân bón nhân tạo và thuốc trừ sâu tránh xa các cánh đồng trồng nông sản hữu cơ. Nếu xe đi vào khu vực có hàng rào địa lý, tức là xe không tuân thủ quy định và có thể thông báo cho tài xế.

✅ Bạn có nghĩ ra cách sử dụng hàng rào địa lý nào khác không?

Azure Maps, dịch vụ bạn đã sử dụng trong bài học trước để trực quan hóa dữ liệu GPS, cho phép bạn xác định hàng rào địa lý rồi kiểm tra xem một điểm nằm bên trong hay bên ngoài hàng rào.

## Xác định hàng rào địa lý

Hàng rào địa lý được xác định bằng GeoJSON, giống như các điểm đã được thêm vào bản đồ trong bài học trước. Trong trường hợp này, thay vì là một `FeatureCollection` gồm `Point` giá trị, nó là một `FeatureCollection` chứa một `Polygon`.

```json
{
   "type": "FeatureCollection",
   "features": [
     {
       "type": "Feature",
       "geometry": {
         "type": "Polygon",
         "coordinates": [
           [
             [
               -122.13393688201903,
               47.63829579223815
             ],
             [
               -122.13389128446579,
               47.63782047131512
             ],
             [
               -122.13240802288054,
               47.63783312249837
             ],
             [
               -122.13238388299942,
               47.63829037035086
             ],
             [
               -122.13393688201903,
               47.63829579223815
             ]
           ]
         ]
       },
       "properties": {
         "geometryId": "1"
       }
     }
   ]
}
```

Mỗi điểm trên đa giác được xác định bằng một cặp kinh độ, vĩ độ trong một mảng, và các điểm này nằm trong một mảng được đặt làm `coordinates`Trong một `Point` ở bài học trước, `coordinates` là một mảng chứa 2 giá trị, vĩ độ và kinh độ, đối với một `Polygon` thì đó là một mảng gồm các mảng, mỗi mảng chứa 2 giá trị: kinh độ, vĩ độ.

> 💁 Hãy nhớ rằng, GeoJSON dùng `longitude, latitude` cho các điểm, chứ không dùng `latitude, longitude`

Mảng tọa độ của đa giác luôn có nhiều hơn số điểm trên đa giác 1 phần tử; phần tử cuối cùng giống phần tử đầu tiên để khép kín đa giác. Ví dụ, hình chữ nhật sẽ có 5 điểm.

![Một hình chữ nhật với các tọa độ](../../../../../translated_images/vi/polygon-points.302193da381cb415.webp)

Trong hình phía trên, có một hình chữ nhật. Tọa độ đa giác bắt đầu ở góc trên bên trái tại 47,-122, sau đó đi sang phải đến 47,-121, rồi đi xuống 46,-121, tiếp tục sang phải đến 46, -122, rồi quay lên điểm bắt đầu tại 47, -122. Như vậy đa giác có 5 điểm — trên-trái, trên-phải, dưới-phải, dưới-trái, rồi trên-trái để khép kín.

✅ Hãy thử tạo một đa giác GeoJSON bao quanh nhà hoặc trường học của bạn. Dùng một công cụ như [GeoJSON.io](https://geojson.io/).

### Bài tập — xác định hàng rào địa lý

Để sử dụng hàng rào địa lý trong Azure Maps, trước tiên bạn phải tải nó lên tài khoản Azure Maps của mình. Sau khi tải lên, bạn sẽ nhận được một ID duy nhất để dùng kiểm tra một điểm so với hàng rào địa lý. Để tải hàng rào địa lý lên Azure Maps, bạn cần sử dụng API web của Maps. Bạn có thể gọi API web Azure Maps bằng một công cụ có tên là [curl](https://curl.se).

> 🎓 Curl là công cụ dòng lệnh dùng để gửi yêu cầu đến các điểm cuối web

1. Nếu bạn dùng Linux, macOS hoặc phiên bản Windows 10 gần đây, có thể curl đã được cài đặt. Chạy lệnh sau trong thiết bị đầu cuối hoặc dòng lệnh để kiểm tra:

    ```sh
    curl --version
    ```

    Nếu không thấy thông tin phiên bản của curl, bạn cần cài đặt công cụ này từ [trang tải xuống curl](https://curl.se/download.html).

    > 💁 If you are experienced with Postman, then you can use that instead if you prefer.

1. Tạo một tệp GeoJSON chứa đa giác. Bạn sẽ kiểm tra tệp này bằng cảm biến GPS, vì vậy hãy tạo đa giác bao quanh vị trí hiện tại của bạn. Bạn có thể tự tạo bằng cách chỉnh sửa ví dụ GeoJSON ở trên hoặc dùng một công cụ như [GeoJSON.io](https://geojson.io/).

    GeoJSON cần chứa một `FeatureCollection`, trong đó có một `Feature` có `geometry` kiểu là `Polygon`.

    Bạn **PHẢI** thêm một phần tử `properties` ở cùng cấp với phần tử `geometry` , và phần tử này phải chứa một `geometryId`:

    ```json
    "properties": {
        "geometryId": "1"
    }
    ```

    Nếu bạn dùng [GeoJSON.io](https://geojson.io/), bạn sẽ phải thêm mục này vào phần tử `properties` đang trống theo cách thủ công, sau khi tải tệp JSON xuống hoặc trong trình chỉnh sửa JSON của ứng dụng.

    This `geometryId` must be unique in this file. You can upload multiple geofences as multiple `Features` in the `FeatureCollection` in the same GeoJSON file, as long as each one has a different `geometryId`. Polygons can have the same `geometryId` if they are uploaded from a different file at a different time.

1. Lưu tệp này với tên `geofence.json`, rồi dùng thiết bị đầu cuối hoặc bảng điều khiển để chuyển đến nơi lưu tệp.

1. Chạy lệnh curl sau để tạo GeoFence:

    ```sh
    curl --request POST 'https://atlas.microsoft.com/mapData/upload?api-version=1.0&dataFormat=geojson&subscription-key=<subscription_key>' \
         --header 'Content-Type: application/json' \
         --include \
         --data @geofence.json
    ```

    Thay `<subscription_key>` trong URL bằng khóa API của tài khoản Azure Maps.

    The URL is used to upload map data via the `https://atlas.microsoft.com/mapData/upload` API. The call includes an `api-version` parameter to specify which Azure Maps API to use, this is to allow the API to change over time but maintain backwards compatibility. The data format that is uploaded is set to `geojson`.

    This will run the POST request to the upload API and return a list of response headers which includes a header called `location`

    ```output
    content-type: application/json
    location: https://us.atlas.microsoft.com/mapData/operations/1560ced6-3a80-46f2-84b2-5b1531820eab?api-version=1.0
    x-ms-azuremaps-region: West US 2
    x-content-type-options: nosniff
    strict-transport-security: max-age=31536000; includeSubDomains
    x-cache: CONFIG_NOCACHE
    date: Sat, 22 May 2021 21:34:57 GMT
    content-length: 0
    ```

    > 🎓 Khi gọi một điểm cuối web, bạn có thể truyền tham số vào lời gọi bằng cách thêm `?` theo sau là các cặp khóa-giá trị, được phân tách bằng `key=value`; hãy ngăn cách các cặp khóa-giá trị bằng `&`.

1. Azure Maps không xử lý yêu cầu này ngay lập tức, vì vậy bạn cần kiểm tra xem yêu cầu tải lên đã hoàn tất chưa bằng URL được cung cấp trong tiêu đề `location` . Gửi yêu cầu GET đến vị trí này để xem trạng thái. Bạn cần thêm khóa đăng ký vào cuối `location` URL bằng cách thêm `&subscription-key=<subscription_key>` vào cuối, thay `<subscription_key>` bằng khóa API của tài khoản Azure Maps. Chạy lệnh sau:

    ```sh
    curl --request GET '<location>&subscription-key=<subscription_key>'
    ```

    Thay `<location>` bằng giá trị của tiêu đề `location` , và `<subscription_key>` bằng khóa API của tài khoản Azure Maps.

1. Kiểm tra giá trị của `status` trong phản hồi. Nếu không phải là `Succeeded`, hãy đợi một phút rồi thử lại.

1. Khi trạng thái trả về là `Succeeded`, hãy xem `resourceLocation` trong phản hồi. Giá trị này chứa thông tin chi tiết về ID duy nhất (được gọi là UDID) của đối tượng GeoJSON. UDID là giá trị nằm sau `metadata/`, không bao gồm `api-version`. Ví dụ, nếu `resourceLocation` là:

    ```json
    {
      "resourceLocation": "https://us.atlas.microsoft.com/mapData/metadata/7c3776eb-da87-4c52-ae83-caadf980323a?api-version=1.0"
    }
    ```

    thì UDID sẽ là `7c3776eb-da87-4c52-ae83-caadf980323a`.

    Keep a copy of this UDID as you will need it to test the geofence.

## Kiểm tra các điểm so với hàng rào địa lý

Sau khi đa giác được tải lên Azure Maps, bạn có thể kiểm tra một điểm để xem nó nằm bên trong hay bên ngoài hàng rào địa lý. Bạn thực hiện việc này bằng cách gửi yêu cầu đến API web, truyền UDID của hàng rào địa lý cùng với vĩ độ và kinh độ của điểm cần kiểm tra.

Khi gửi yêu cầu này, bạn cũng có thể truyền một giá trị gọi là `searchBuffer`. Giá trị này cho API Maps biết cần trả về kết quả với độ chính xác như thế nào. Lý do là GPS không hoàn toàn chính xác, và đôi khi vị trí có thể bị sai lệch vài mét, thậm chí nhiều hơn. Giá trị mặc định của vùng đệm tìm kiếm là 50 m, nhưng bạn có thể đặt giá trị từ 0 m đến 500 m.

Khi kết quả được trả về từ lệnh gọi API, một trong các phần của kết quả là `distance` khoảng cách được đo đến điểm gần nhất trên rìa hàng rào địa lý; giá trị dương nếu điểm nằm bên ngoài hàng rào địa lý và giá trị âm nếu điểm nằm bên trong. Nếu khoảng cách này nhỏ hơn vùng đệm tìm kiếm, khoảng cách thực tế sẽ được trả về theo mét; nếu không, giá trị sẽ là 999 hoặc -999. 999 có nghĩa là điểm nằm bên ngoài hàng rào địa lý, cách xa hơn vùng đệm tìm kiếm; -999 có nghĩa là điểm nằm bên trong hàng rào địa lý, cách xa hơn vùng đệm tìm kiếm.

![Hàng rào địa lý có vùng đệm tìm kiếm 50 m xung quanh](../../../../../translated_images/vi/search-buffer-and-distance.e6a79af3898183c7.webp)

Trong hình phía trên, hàng rào địa lý có vùng đệm tìm kiếm 50 m.

* Một điểm ở chính giữa hàng rào địa lý, nằm sâu bên trong vùng đệm tìm kiếm, có khoảng cách là **-999**
* Một điểm nằm xa bên ngoài vùng đệm tìm kiếm có khoảng cách là **999**
* Một điểm nằm bên trong hàng rào địa lý và trong vùng đệm tìm kiếm, cách hàng rào địa lý 6 m, có khoảng cách là **6 m**
* Một điểm nằm bên ngoài hàng rào địa lý nhưng trong vùng đệm tìm kiếm, cách hàng rào địa lý 39 m, có khoảng cách là **39 m**

Điều quan trọng là phải biết khoảng cách đến rìa hàng rào địa lý và kết hợp thông tin này với các dữ liệu khác, chẳng hạn như các kết quả đọc GPS khác, tốc độ và dữ liệu đường sá, khi đưa ra quyết định dựa trên vị trí của phương tiện.

Ví dụ, hãy tưởng tượng các kết quả đọc GPS cho thấy một chiếc xe đang chạy trên con đường đi sát cạnh hàng rào địa lý. Nếu một giá trị GPS đơn lẻ không chính xác và đặt chiếc xe bên trong hàng rào địa lý, dù không có lối xe cộ đi vào, thì có thể bỏ qua giá trị đó.

![Dấu vết GPS cho thấy một phương tiện đi qua khuôn viên Microsoft trên đường 520, với các số liệu GPS dọc theo đường ngoại trừ một điểm nằm trong khuôn viên, bên trong hàng rào địa lý](../../../../../translated_images/vi/geofence-crossing-inaccurate-gps.6a3ed911202ad9ca.webp)

Trong hình trên, có một hàng rào địa lý bao phủ một phần khuôn viên Microsoft. Đường màu đỏ cho thấy một xe tải đang chạy trên đường 520, các vòng tròn biểu thị số liệu GPS. Hầu hết các số liệu đều chính xác và nằm trên đường 520, nhưng có một số liệu không chính xác nằm bên trong hàng rào địa lý. Không thể nào số liệu đó đúng được — không có con đường nào để xe tải đột ngột rẽ khỏi đường 520 vào khuôn viên rồi quay lại đường 520. Đoạn mã kiểm tra hàng rào địa lý này cần xem xét các số liệu trước đó trước khi xử lý kết quả kiểm tra.

✅ Bạn cần kiểm tra thêm dữ liệu nào để xác định một số liệu GPS có thể được xem là chính xác hay không?

### Tác vụ - kiểm tra các điểm so với hàng rào địa lý

1. Bắt đầu bằng cách tạo URL cho truy vấn API web. Định dạng như sau:

    ```output
    https://atlas.microsoft.com/spatial/geofence/json?api-version=1.0&deviceId=gps-sensor&subscription-key=<subscription-key>&udid=<UDID>&lat=<lat>&lon=<lon>
    ```

    Thay thế `<subscription_key>` bằng khóa API cho tài khoản Azure Maps của bạn.

    Replace `<UDID>` with the UDID of the geofence from the previous task.

    Replace `<lat>` and `<lon>` with the latitude and longitude that you want to test.

    This URL uses the `https://atlas.microsoft.com/spatial/geofence/json` API to query a geofence defined using GeoJSON. It targets the `1.0` api version. The `deviceId` parameter is required and should be the name of the device the latitude and longitude comes from.

    The default search buffer is 50m, and you can change this by passing an additional parameter of `searchBuffer=<distance>`, setting `<distance>` to the search buffer distance in meters, form 0 to 500.

1. Dùng curl để gửi yêu cầu GET đến URL này:

    ```sh
    curl --request GET '<URL>'
    ```

    > 💁 Nếu bạn nhận được mã phản hồi `BadRequest`với lỗi:
    >
    > ```output
    > Invalid GeoJSON: All feature properties should contain a geometryId, which is used for identifying the geofence.
    > ```
    >
    > thì GeoJSON của bạn đang thiếu phần `properties` có chứa `geometryId`. Bạn cần sửa GeoJSON, sau đó lặp lại các bước trên để tải lên lại và nhận UDID mới.

1. Phản hồi sẽ chứa danh sách `geometries`, mỗi mục tương ứng với một đa giác được xác định trong GeoJSON dùng để tạo hàng rào địa lý. Mỗi hình học có 3 trường đáng chú ý là `distance`, `nearestLat` và `nearestLon`.

    ```output
    {
        "geometries": [
            {
                "deviceId": "gps-sensor",
                "udId": "7c3776eb-da87-4c52-ae83-caadf980323a",
                "geometryId": "1",
                "distance": 999.0,
                "nearestLat": 47.645875,
                "nearestLon": -122.142713
            }
        ],
        "expiredGeofenceGeometryId": [],
        "invalidPeriodGeofenceGeometryId": []
    }
    ```

    * `nearestLat` và `nearestLon` là vĩ độ và kinh độ của một điểm trên cạnh hàng rào địa lý, gần vị trí đang được kiểm tra nhất.

    * `distance` is the distance from the location being tested to the closest point on the edge of the geofence. Negative numbers mean inside the geofence, positive outside. This value will be less than 50 (the default search buffer), or 999.

1. Lặp lại thao tác này nhiều lần với các vị trí bên trong và bên ngoài hàng rào địa lý.

## Sử dụng hàng rào địa lý từ mã serverless

Giờ đây, bạn có thể thêm một trình kích hoạt mới vào ứng dụng Functions để kiểm tra dữ liệu sự kiện GPS từ IoT Hub so với hàng rào địa lý.

### Nhóm người tiêu dùng

Như bạn còn nhớ từ các bài học trước, IoT Hub cho phép phát lại những sự kiện đã được hub nhận nhưng chưa được xử lý. Nhưng điều gì sẽ xảy ra nếu có nhiều trình kích hoạt kết nối? Làm sao hệ thống biết trình kích hoạt nào đã xử lý sự kiện nào?

Câu trả lời là hệ thống không thể biết! Thay vào đó, bạn có thể xác định nhiều kết nối riêng biệt để đọc sự kiện, mỗi kết nối có thể quản lý việc phát lại các thông báo chưa đọc. Chúng được gọi là *nhóm người tiêu dùng*. Khi kết nối với điểm cuối, bạn có thể chỉ định nhóm người tiêu dùng muốn kết nối. Mỗi thành phần trong ứng dụng sẽ kết nối với một nhóm người tiêu dùng khác nhau

![Một IoT Hub có 3 nhóm người tiêu dùng phân phối cùng một thông điệp đến 3 ứng dụng Functions khác nhau](../../../../../translated_images/vi/consumer-groups.a3262e26fc27ba20.webp)

Về lý thuyết, tối đa 5 ứng dụng có thể kết nối với mỗi nhóm người tiêu dùng và tất cả đều sẽ nhận được thông điệp khi thông điệp đến. Thực tiễn tốt nhất là chỉ để một ứng dụng truy cập mỗi nhóm người tiêu dùng nhằm tránh xử lý thông điệp trùng lặp và bảo đảm tất cả thông điệp được xếp hàng đều được xử lý đúng cách khi khởi động lại. Ví dụ: nếu bạn chạy ứng dụng Functions cục bộ đồng thời với phiên bản trên đám mây, cả hai sẽ xử lý thông điệp, dẫn đến các blob bị lưu trùng lặp trong tài khoản lưu trữ.

Nếu xem lại tệp `function.json` cho trình kích hoạt IoT Hub mà bạn đã tạo trong bài học trước, bạn sẽ thấy nhóm người tiêu dùng trong phần liên kết trình kích hoạt event hub:

```json
"consumerGroup": "$Default"
```

Khi tạo IoT Hub, bạn sẽ có `$Default` nhóm người tiêu dùng được tạo theo mặc định. Nếu muốn thêm một trình kích hoạt khác, bạn có thể thêm bằng một nhóm người tiêu dùng mới.

> 💁 Trong bài học này, bạn sẽ dùng một hàm khác với hàm lưu dữ liệu GPS để kiểm tra hàng rào địa lý. Mục đích là minh họa cách dùng nhóm người tiêu dùng và tách riêng mã để dễ đọc, dễ hiểu hơn. Trong ứng dụng thực tế, có nhiều cách để thiết kế kiến trúc — đặt cả hai trong cùng một hàm, dùng trình kích hoạt trên tài khoản lưu trữ để chạy hàm kiểm tra hàng rào địa lý hoặc dùng nhiều hàm. Không có cách nào là “đúng” tuyệt đối; điều đó phụ thuộc vào phần còn lại của ứng dụng và nhu cầu của bạn.

### Tác vụ - tạo nhóm người tiêu dùng mới

1. Chạy lệnh sau để tạo một nhóm người tiêu dùng mới có tên `geofence` cho IoT Hub của bạn:

    ```sh
    az iot hub consumer-group create --name geofence \
                                     --hub-name <hub_name>
    ```

    Thay thế `<hub_name>` bằng tên bạn đã dùng cho IoT Hub.

1. Nếu muốn xem tất cả nhóm người tiêu dùng của một IoT Hub, hãy chạy lệnh sau:

    ```sh
    az iot hub consumer-group list --output table \
                                   --hub-name <hub_name>
    ```

    Thay thế `<hub_name>` bằng tên bạn đã dùng cho IoT Hub. Lệnh này sẽ liệt kê tất cả nhóm người tiêu dùng.

    ```output
    Name      ResourceGroup
    --------  ---------------
    $Default  gps-sensor
    geofence  gps-sensor
    ```

> 💁 Khi chạy trình giám sát sự kiện IoT Hub trong bài học trước, trình giám sát đã kết nối với nhóm người tiêu dùng `$Default` . Vì vậy, bạn không thể chạy đồng thời trình giám sát sự kiện và trình kích hoạt sự kiện. Nếu muốn chạy cả hai, bạn có thể dùng các nhóm người tiêu dùng khác cho tất cả ứng dụng function của mình và giữ `$Default` cho trình giám sát sự kiện.

### Tác vụ - tạo trình kích hoạt IoT Hub mới

1. Thêm một trình kích hoạt sự kiện IoT Hub mới vào ứng dụng `gps-trigger` function mà bạn đã tạo trong bài học trước. Đặt tên cho hàm này là `geofence-trigger`.

    > ⚠️ Bạn có thể tham khảo [hướng dẫn tạo trình kích hoạt sự kiện IoT Hub trong dự án 2, bài học 5 nếu cần](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#create-an-iot-hub-event-trigger).

1. Cấu hình chuỗi kết nối IoT Hub trong tệp `function.json` . Giá trị `local.settings.json` được dùng chung cho tất cả trình kích hoạt trong Function App.

1. Cập nhật giá trị của `consumerGroup` trong tệp `function.json` để tham chiếu đến nhóm người tiêu dùng `geofence` mới:

    ```json
    "consumerGroup": "geofence"
    ```

1. Bạn cần dùng khóa đăng ký cho tài khoản Azure Maps trong trình kích hoạt này, vì vậy hãy thêm một mục mới vào tệp `local.settings.json` có tên `MAPS_KEY`.

1. Chạy ứng dụng Functions để đảm bảo ứng dụng kết nối và xử lý thông điệp. Hàm `iot-hub-trigger` từ bài học trước cũng sẽ chạy và tải blob lên bộ lưu trữ.

    > Để tránh các số liệu GPS bị trùng trong bộ lưu trữ blob, bạn có thể dừng ứng dụng Functions đang chạy trên đám mây. Hãy dùng lệnh sau:
    >
    > ```sh
    > az functionapp stop --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Thay thế `<functions_app_name>` bằng tên bạn đã dùng cho ứng dụng Functions.
    >
    > Sau này, bạn có thể khởi động lại ứng dụng bằng lệnh sau:
    >
    > ```sh
    > az functionapp start --resource-group gps-sensor \
    >                     --name <functions_app_name>
    > ```
    >
    > Thay thế `<functions_app_name>` bằng tên bạn đã dùng cho ứng dụng Functions.

### Tác vụ - kiểm tra hàng rào địa lý từ trình kích hoạt

Trước đó trong bài học này, bạn đã dùng curl để truy vấn hàng rào địa lý nhằm kiểm tra xem một điểm nằm bên trong hay bên ngoài. Bạn có thể gửi yêu cầu web tương tự từ bên trong trình kích hoạt.

1. Để truy vấn hàng rào địa lý, bạn cần UDID của nó. Thêm một mục mới vào tệp `local.settings.json` có tên `GEOFENCE_UDID` và đặt giá trị này.

1. Mở tệp `__init__.py` từ trình kích hoạt `geofence-trigger` mới.

1. Thêm lệnh import sau vào đầu tệp:

    ```python
    import json
    import os
    import requests
    ```

    Gói `requests` cho phép bạn thực hiện các lệnh gọi API web. Azure Maps không có SDK cho Python, vì vậy bạn cần gọi API web để sử dụng dịch vụ này trong mã Python.

1. Thêm 2 dòng sau vào đầu phương thức `main` để lấy khóa đăng ký Maps:

    ```python
    maps_key = os.environ['MAPS_KEY']
    geofence_udid = os.environ['GEOFENCE_UDID']    
    ```

1. Bên trong vòng lặp `for event in events` , thêm đoạn sau để lấy vĩ độ và kinh độ từ từng sự kiện:

    ```python
    event_body = json.loads(event.get_body().decode('utf-8'))
    lat = event_body['gps']['lat']
    lon = event_body['gps']['lon']
    ```

    Đoạn mã này chuyển JSON từ nội dung sự kiện thành một từ điển, sau đó trích xuất `lat` và `lon` từ trường `gps` .

1. Khi dùng `requests`, thay vì tạo một URL dài như khi dùng curl, bạn chỉ cần dùng phần URL và truyền các tham số dưới dạng từ điển. Thêm đoạn mã sau để xác định URL cần gọi và cấu hình các tham số:

    ```python
    url = 'https://atlas.microsoft.com/spatial/geofence/json'

    params = {
        'api-version': 1.0,
        'deviceId': 'gps-sensor',
        'subscription-key': maps_key,
        'udid' : geofence_udid,
        'lat' : lat,
        'lon' : lon
    }
    ```

    Các mục trong từ điển `params` sẽ khớp với các cặp khóa-giá trị bạn đã dùng khi gọi API web qua curl.

1. Thêm các dòng mã sau để gọi API web:

    ```python
    response = requests.get(url, params=params)
    response_body = json.loads(response.text)
    ```

    Đoạn mã này gọi URL kèm các tham số và nhận về một đối tượng phản hồi.

1. Thêm đoạn mã sau bên dưới:

    ```python
    distance = response_body['geometries'][0]['distance']

    if distance == 999:
        logging.info('Point is outside geofence')
    elif distance > 0:
        logging.info(f'Point is just outside geofence by a distance of {distance}m')
    elif distance == -999:
        logging.info(f'Point is inside geofence')
    else:
        logging.info(f'Point is just inside geofence by a distance of {distance}m')
    ```

    Đoạn mã này giả định chỉ có 1 hình học và trích xuất khoảng cách từ hình học đó. Sau đó, đoạn mã ghi nhật ký các thông báo khác nhau tùy theo khoảng cách.

1. Chạy đoạn mã này. Trong đầu ra nhật ký, bạn sẽ thấy tọa độ GPS nằm bên trong hay bên ngoài hàng rào địa lý, cùng với khoảng cách nếu điểm nằm trong phạm vi 50 m. Hãy thử đoạn mã này với các hàng rào địa lý khác nhau dựa trên vị trí cảm biến GPS của bạn, thử di chuyển cảm biến (ví dụ như nối mạng Wi-Fi qua điện thoại di động, hoặc dùng các tọa độ khác nhau trên thiết bị IoT ảo) để xem sự thay đổi.

1. Khi đã sẵn sàng, hãy triển khai mã này lên ứng dụng Functions trên đám mây. Đừng quên triển khai các Application Settings mới.

    > ⚠️ Bạn có thể tham khảo [hướng dẫn tải Application Settings lên trong dự án 2, bài học 5 nếu cần](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---upload-your-application-settings).

    > ⚠️ Bạn có thể tham khảo [hướng dẫn triển khai ứng dụng Functions trong dự án 2, bài học 5 nếu cần](../../../2-farm/lessons/5-migrate-application-to-the-cloud/README.md#task---deploy-your-functions-app-to-the-cloud).

> 💁 Bạn có thể tìm đoạn mã này trong thư mục [code/functions](../../../../../3-transport/lessons/4-geofences/code/functions) .

---

## 🚀 Thử thách

Trong bài học này, bạn đã thêm một hàng rào địa lý bằng tệp GeoJSON chứa một đa giác. Bạn có thể tải lên nhiều đa giác cùng lúc, miễn là chúng có các giá trị `geometryId` khác nhau trong phần `properties` .

Hãy thử tải lên một tệp GeoJSON có nhiều đa giác và điều chỉnh mã để tìm đa giác gần tọa độ GPS nhất hoặc chứa tọa độ đó.

## Bài kiểm tra sau bài giảng

[Bài kiểm tra sau bài giảng](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/28)

## Ôn tập & Tự học

* Đọc thêm về hàng rào địa lý và một số trường hợp sử dụng trên trang [Geofencing trên Wikipedia](https://en.wikipedia.org/wiki/Geo-fence).
* Đọc thêm về API hàng rào địa lý Azure Maps trong tài liệu [Microsoft Azure Maps Spatial - Get Geofence](https://docs.microsoft.com/rest/api/maps/spatial/getgeofence?WT.mc_id=academic-17441-jabenn).
* Đọc thêm về nhóm người tiêu dùng trong tài liệu [Tính năng và thuật ngữ trong Azure Event Hubs - Event consumers trên Microsoft Docs](https://docs.microsoft.com/azure/event-hubs/event-hubs-features?WT.mc_id=academic-17441-jabenn#event-consumers)

## Bài tập

[Gửi thông báo bằng Twilio](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->