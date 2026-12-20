# Trực quan hóa dữ liệu vị trí

![Tổng quan bài học bằng hình phác thảo](../../../../../translated_images/vi/lesson-13.a259db1485021be7.webp)

> Hình phác thảo của [Nitya Narasimhan](https://github.com/nitya). Nhấp vào hình để xem phiên bản lớn hơn.

Video này giới thiệu tổng quan về Azure Maps với IoT, một dịch vụ sẽ được đề cập trong bài học này.

[![Azure Maps - Nền tảng vị trí dành cho doanh nghiệp của Microsoft Azure](https://img.youtube.com/vi/P5i2GFTtb2s/0.jpg)](https://www.youtube.com/watch?v=P5i2GFTtb2s)

> 🎥 Nhấp vào hình bên trên để xem video

## Bài kiểm tra trước bài học

[Bài kiểm tra trước bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/25)

## Giới thiệu

Trong bài học trước, bạn đã tìm hiểu cách lấy dữ liệu GPS từ cảm biến và lưu dữ liệu lên đám mây trong vùng chứa lưu trữ bằng mã không máy chủ. Bây giờ, bạn sẽ khám phá cách trực quan hóa những điểm đó trên bản đồ Azure. Bạn sẽ tìm hiểu cách tạo bản đồ trên trang web, tìm hiểu về định dạng dữ liệu GeoJSON và cách dùng định dạng này để vẽ tất cả các điểm GPS đã thu thập lên bản đồ.

Trong bài học này, chúng ta sẽ tìm hiểu:

* [Trực quan hóa dữ liệu là gì](#what-is-data-visualization)
* [Dịch vụ bản đồ](#map-services)
* [Tạo tài nguyên Azure Maps](#create-an-azure-maps-resource)
* [Hiển thị bản đồ trên trang web](#show-a-map-on-a-web-page)
* [Định dạng GeoJSON](#the-geojson-format)
* [Vẽ dữ liệu GPS trên bản đồ bằng GeoJSON](#plot-gps-data-on-a-map-using-geojson)

> 💁 Bài học này sẽ có một lượng nhỏ HTML và JavaScript. Nếu bạn muốn tìm hiểu thêm về phát triển web bằng HTML và JavaScript, hãy xem [Phát triển web cho người mới bắt đầu](https://github.com/microsoft/Web-Dev-For-Beginners).

## Trực quan hóa dữ liệu là gì

Đúng như tên gọi, trực quan hóa dữ liệu là việc biểu diễn dữ liệu theo những cách giúp con người dễ hiểu hơn. Việc này thường gắn liền với biểu đồ và đồ thị, nhưng thực chất là bất kỳ cách biểu diễn dữ liệu bằng hình ảnh nào giúp con người không chỉ hiểu dữ liệu tốt hơn mà còn đưa ra quyết định.

Lấy một ví dụ đơn giản: trong dự án trang trại trước đây, bạn đã thu thập các chỉ số độ ẩm đất. Bảng dữ liệu độ ẩm đất được thu thập mỗi giờ vào ngày 1 tháng 6 năm 2021 có thể trông như sau:

| Ngày             | Chỉ số |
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

Đối với con người, việc hiểu dữ liệu đó có thể khó khăn. Đó chỉ là một dãy số dài không có ý nghĩa. Bước đầu tiên để trực quan hóa dữ liệu này là biểu diễn nó trên biểu đồ đường:

![Biểu đồ đường của dữ liệu trên](../../../../../translated_images/vi/chart-soil-moisture.fd6d9d0cdc0b5f75.webp)

Có thể cải thiện biểu đồ này hơn nữa bằng cách thêm một đường biểu thị thời điểm hệ thống tưới nước tự động được bật khi chỉ số độ ẩm đất đạt 450:

![Biểu đồ đường về độ ẩm đất với đường tại mức 450](../../../../../translated_images/vi/chart-soil-moisture-relay.fbb391236d34a64d.webp)

Biểu đồ này nhanh chóng cho thấy không chỉ mức độ ẩm của đất mà còn cả những thời điểm hệ thống tưới nước được bật.

Biểu đồ không phải là công cụ duy nhất để trực quan hóa dữ liệu. Các thiết bị IoT theo dõi thời tiết có thể có ứng dụng web hoặc ứng dụng di động để trực quan hóa điều kiện thời tiết bằng các biểu tượng, chẳng hạn như biểu tượng đám mây cho ngày nhiều mây, mây mưa cho ngày mưa, v.v. Có vô số cách để trực quan hóa dữ liệu, một số nghiêm túc, một số thú vị.

✅ Hãy nghĩ về những cách bạn từng thấy dữ liệu được trực quan hóa. Phương pháp nào rõ ràng nhất và giúp bạn đưa ra quyết định nhanh nhất?

Những hình thức trực quan hóa tốt nhất giúp con người đưa ra quyết định nhanh chóng. Ví dụ, một dãy đồng hồ hiển thị đủ loại chỉ số của máy móc công nghiệp rất khó theo dõi, nhưng đèn đỏ nhấp nháy khi có sự cố sẽ giúp con người đưa ra quyết định. Đôi khi, hình thức trực quan hóa tốt nhất chỉ là một đèn nhấp nháy!

Khi làm việc với dữ liệu GPS, cách trực quan hóa rõ ràng nhất có thể là vẽ dữ liệu lên bản đồ. Chẳng hạn, bản đồ hiển thị xe tải giao hàng có thể giúp nhân viên tại nhà máy chế biến biết khi nào xe tải sẽ đến. Nếu bản đồ không chỉ hiển thị hình ảnh xe tải tại vị trí hiện tại mà còn cho biết hàng hóa trên xe, nhân viên tại nhà máy có thể lên kế hoạch phù hợp — nếu thấy một xe tải đông lạnh đang ở gần, họ sẽ biết cần chuẩn bị chỗ trong kho lạnh.

## Dịch vụ bản đồ

Làm việc với bản đồ là một trải nghiệm thú vị và có nhiều lựa chọn như Bing Maps, Leaflet, Open Street Maps và Google Maps. Trong bài học này, bạn sẽ tìm hiểu về [Azure Maps](https://azure.microsoft.com/services/azure-maps/?WT.mc_id=academic-17441-jabenn) và cách dịch vụ này có thể hiển thị dữ liệu GPS của bạn.

![Logo Azure Maps](../../../../../translated_images/vi/azure-maps-logo.35d01dcfbd81fe61.webp)

Azure Maps là “tập hợp các dịch vụ không gian địa lý và SDK sử dụng dữ liệu bản đồ mới nhất để cung cấp ngữ cảnh địa lý cho các ứng dụng web và di động”. Các nhà phát triển được cung cấp công cụ để tạo bản đồ đẹp mắt, có tính tương tác, với các chức năng như đề xuất lộ trình tránh ùn tắc, cung cấp thông tin về sự cố giao thông, chỉ đường trong nhà, khả năng tìm kiếm, thông tin độ cao, dịch vụ thời tiết và hơn thế nữa.

✅ Hãy thử một số [mẫu mã bản đồ](https://docs.microsoft.com/samples/browse?WT.mc_id=academic-17441-jabenn&products=azure-maps)

Bạn có thể hiển thị bản đồ dưới dạng nền trống, ô bản đồ, ảnh vệ tinh, ảnh vệ tinh có chồng đường giao thông, nhiều kiểu bản đồ thang độ xám, bản đồ tô bóng địa hình để thể hiện độ cao, bản đồ chế độ ban đêm và bản đồ có độ tương phản cao. Bạn có thể nhận thông tin cập nhật theo thời gian thực trên bản đồ bằng cách tích hợp bản đồ với [Azure Event Grid](https://azure.microsoft.com/services/event-grid/?WT.mc_id=academic-17441-jabenn). Bạn có thể kiểm soát hành vi và diện mạo của bản đồ bằng cách bật các điều khiển khác nhau để bản đồ phản hồi những thao tác như chụm, kéo và nhấp. Để kiểm soát diện mạo bản đồ, bạn có thể thêm các lớp gồm bong bóng, đường, đa giác, bản đồ nhiệt và nhiều thành phần khác. Kiểu bản đồ bạn triển khai tùy thuộc vào SDK bạn chọn.

Bạn có thể truy cập API Azure Maps thông qua [REST API](https://docs.microsoft.com/javascript/api/azure-maps-rest/?WT.mc_id=academic-17441-jabenn&view=azure-maps-typescript-latest), [Web SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-map-control?WT.mc_id=academic-17441-jabenn)hoặc, nếu đang xây dựng ứng dụng di động, thông qua [Android SDK](https://docs.microsoft.com/azure/azure-maps/how-to-use-android-map-control-library?WT.mc_id=academic-17441-jabenn&pivots=programming-language-java-android).

Trong bài học này, bạn sẽ dùng Web SDK để vẽ bản đồ và hiển thị lộ trình vị trí GPS của cảm biến.

## Tạo tài nguyên Azure Maps

Bước đầu tiên là tạo tài khoản Azure Maps.

### Bài tập - tạo tài nguyên Azure Maps

1. Chạy lệnh sau trong Terminal hoặc Command Prompt để tạo tài nguyên Azure Maps trong `gps-sensor` nhóm tài nguyên của bạn:

    ```sh
    az maps account create --name gps-sensor \
                           --resource-group gps-sensor \
                           --accept-tos \
                           --sku S1
    ```

    Lệnh này sẽ tạo một tài nguyên Azure Maps có tên `gps-sensor`. Cấp dịch vụ được sử dụng là `S1`, đây là cấp trả phí bao gồm nhiều tính năng nhưng vẫn có một lượng lớn lượt gọi miễn phí.

    > 💁 To see the cost of using Azure Maps, check out the [Azure Maps pricing page](https://azure.microsoft.com/pricing/details/azure-maps/?WT.mc_id=academic-17441-jabenn).

1. Bạn sẽ cần khóa API cho tài nguyên bản đồ. Dùng lệnh sau để lấy khóa này:

    ```sh
    az maps account keys list --name gps-sensor \
                              --resource-group gps-sensor \
                              --output table
    ```

    Sao chép `PrimaryKey` giá trị.

## Hiển thị bản đồ trên trang web

Bây giờ bạn có thể thực hiện bước tiếp theo là hiển thị bản đồ trên trang web. Chúng ta sẽ chỉ sử dụng một `html` tệp cho ứng dụng web nhỏ của bạn; hãy nhớ rằng trong môi trường sản xuất hoặc làm việc theo nhóm, ứng dụng web của bạn nhiều khả năng sẽ có nhiều thành phần hơn!

### Bài tập - hiển thị bản đồ trên trang web

1. Tạo một tệp có tên index.html trong một thư mục bất kỳ trên máy tính của bạn. Thêm mã đánh dấu HTML để chứa bản đồ:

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

    Bản đồ sẽ được tải vào `myMap` `div`. Một vài kiểu cho phép bản đồ chiếm toàn bộ chiều rộng và chiều cao của trang.

    > 🎓 a `div` is a section of a web page that can be named and styled.

1. Bên dưới thẻ mở `<head>` , hãy thêm một bảng định kiểu bên ngoài để kiểm soát cách hiển thị bản đồ và một tập lệnh bên ngoài từ Web SDK để quản lý hành vi của bản đồ:

    ```html
    <link rel="stylesheet" href="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.css" type="text/css" />
    <script src="https://atlas.microsoft.com/sdk/javascript/mapcontrol/2/atlas.min.js"></script>
    ```

    Bảng định kiểu này chứa các thiết lập về giao diện bản đồ, còn tệp tập lệnh chứa mã để tải bản đồ. Việc thêm mã này tương tự như đưa các tệp tiêu đề C++ vào hoặc nhập mô-đun Python.

1. Bên dưới tập lệnh đó, hãy thêm một khối tập lệnh để khởi chạy bản đồ.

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

    Thay thế `<subscription_key>` bằng khóa API của tài khoản Azure Maps của bạn.

    If you open your `index.html` page in a web browser, you should see a map loaded, and focused on the Seattle area.

    ![A map showing Seattle, a city in Washington State, USA](../../../../../translated_images/vi/map-image.8fb2c53eb23ef39c.webp)

    ✅ Experiment with the zoom and center parameters to change your map display. You can add different coordinates corresponding to your data's latitude and longitude to re-center the map.

> 💁 Một cách tốt hơn để làm việc với ứng dụng web trên máy cục bộ là cài đặt [http-server](https://www.npmjs.com/package/http-server). Bạn cần có [node.js](https://nodejs.org/) và [npm](https://www.npmjs.com/) được cài đặt trước khi sử dụng công cụ này. Sau khi cài đặt các công cụ đó, bạn có thể điều hướng đến vị trí của `index.html` tệp và nhập `http-server`. Ứng dụng web sẽ mở trên máy chủ web cục bộ [http://127.0.0.1:8080/](http://127.0.0.1:8080/).

## Định dạng GeoJSON

Giờ đây, khi ứng dụng web đã sẵn sàng và bản đồ đang hiển thị, bạn cần trích xuất dữ liệu GPS từ tài khoản lưu trữ và hiển thị dữ liệu đó dưới dạng một lớp điểm đánh dấu trên bản đồ. Trước khi làm vậy, hãy cùng tìm hiểu [GeoJSON](https://wikipedia.org/wiki/GeoJSON) định dạng mà Azure Maps yêu cầu.

[GeoJSON](https://geojson.org/) là một đặc tả JSON tiêu chuẩn mở có định dạng đặc biệt được thiết kế để xử lý dữ liệu địa lý. Bạn có thể tìm hiểu về định dạng này bằng cách thử nghiệm dữ liệu mẫu qua [geojson.io](https://geojson.io), đây cũng là một công cụ hữu ích để gỡ lỗi các tệp GeoJSON.

Dữ liệu GeoJSON mẫu trông như sau:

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

Điều đặc biệt đáng chú ý là cách dữ liệu được lồng bên trong một đối tượng `Feature` trong `FeatureCollection`. Bên trong đối tượng đó có thể tìm thấy `geometry` với `coordinates` biểu thị vĩ độ và kinh độ.

✅ Khi tạo GeoJSON, hãy chú ý đến thứ tự của `latitude` và `longitude` trong đối tượng, nếu không các điểm sẽ không xuất hiện ở đúng vị trí! GeoJSON yêu cầu dữ liệu theo thứ tự `lon,lat` đối với các điểm, chứ không phải `lat,lon`.

`Geometry` có thể có nhiều loại khác nhau, chẳng hạn như một điểm đơn lẻ hoặc một đa giác. Trong ví dụ này, đó là một điểm có hai tọa độ được chỉ định: kinh độ và vĩ độ.

✅ Azure Maps hỗ trợ GeoJSON tiêu chuẩn cùng với một số [tính năng nâng cao](https://docs.microsoft.com/azure/azure-maps/extend-geojson?WT.mc_id=academic-17441-jabenn) bao gồm khả năng vẽ hình tròn và các hình dạng khác.

## Vẽ dữ liệu GPS trên bản đồ bằng GeoJSON

Bây giờ bạn đã sẵn sàng sử dụng dữ liệu từ kho lưu trữ mà bạn đã xây dựng trong bài học trước. Xin nhắc lại, dữ liệu được lưu dưới dạng nhiều tệp trong bộ lưu trữ blob, vì vậy bạn cần truy xuất các tệp và phân tích cú pháp để Azure Maps có thể sử dụng dữ liệu.

### Bài tập - cấu hình để trang web có thể truy cập bộ lưu trữ

Nếu bạn gọi đến bộ nhớ để tải dữ liệu, có thể bạn sẽ ngạc nhiên khi thấy lỗi xuất hiện trong bảng điều khiển của trình duyệt. Đó là vì bạn cần thiết lập quyền [CORS](https://developer.mozilla.org/docs/Web/HTTP/CORS) cho bộ nhớ này để các ứng dụng web bên ngoài có thể đọc dữ liệu của nó.

> 🎓 CORS là viết tắt của "Chia sẻ tài nguyên giữa các nguồn gốc" và thường cần được thiết lập rõ ràng trong Azure vì lý do bảo mật. CORS ngăn các trang web mà bạn không mong muốn truy cập dữ liệu của mình.

1. Chạy lệnh sau để bật CORS:

    ```sh
    az storage cors add --methods GET \
                        --origins "*" \
                        --services b \
                        --account-name <storage_name> \
                        --account-key <key1>
    ```

    Thay `<storage_name>` bằng tên tài khoản lưu trữ của bạn. Thay `<key1>` bằng khóa tài khoản lưu trữ của bạn.

    This command allows any website (the wildcard `*` means any) to make a *GET* request, that is get data, from your storage account. The `--services b` means only apply this setting for blobs.

### Bài tập - tải dữ liệu GPS từ bộ nhớ

1. Thay toàn bộ nội dung của hàm `init` bằng đoạn mã sau:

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

    Thay `<storage_name>` bằng tên tài khoản lưu trữ của bạn. Thay `<subscription_key>` bằng khóa API cho tài khoản Azure Maps của bạn.

    There are several things happening here. First, the code fetches your GPS data from your blob container using a URL endpoint built using your storage account name. This URL retrieves from `gps-data`, indicating the resource type is a container (`restype=container`), and lists information about all the blobs. This list won't return the blobs themselves, but will return a URL for each blob that can be used to load the blob data.

    > 💁 You can put this URL into your browser to see details of all the blobs in your container. Each item will have a `Url` property that you can also load in your browser to see the contents of the blob.

    This code then loads each blob, calling a `loadJSON` function, which will be created next. It then creates the map control, and adds code to the `ready` event. This event is called when the map is displayed on the web page.

    The ready event creates an Azure Maps data source - a container that contains GeoJSON data that will be populated later. This data source is then used to create a bubble layer - that is a set of circles on the map centered over each point in the GeoJSON.

1. Thêm hàm `loadJSON` vào khối script, bên dưới hàm `init` :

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

    Hàm này được quy trình fetch gọi để phân tích dữ liệu JSON và chuyển đổi dữ liệu thành tọa độ kinh độ và vĩ độ có thể đọc được dưới dạng geoJSON.
    Sau khi phân tích cú pháp, dữ liệu được đặt làm một phần của geoJSON `Feature`. Bản đồ sẽ được khởi tạo và các bong bóng nhỏ sẽ xuất hiện dọc theo đường đi mà dữ liệu của bạn vẽ ra:

1. Mở trang HTML trong trình duyệt. Trang sẽ tải bản đồ, sau đó tải toàn bộ dữ liệu GPS từ bộ nhớ và vẽ dữ liệu lên bản đồ.

    ![Bản đồ Công viên Tiểu bang Saint Edward gần Seattle, với các vòng tròn thể hiện đường đi quanh rìa công viên](../../../../../translated_images/vi/map-path.896832e72dc696ff.webp)

> 💁 Bạn có thể tìm thấy đoạn mã này trong thư mục [mã](../../../../../3-transport/lessons/3-visualize-location-data/code) .

---

## 🚀 Thử thách

Thật hữu ích khi có thể hiển thị dữ liệu tĩnh trên bản đồ dưới dạng điểm đánh dấu. Bạn có thể cải tiến ứng dụng web này để thêm hiệu ứng hoạt ảnh và hiển thị đường đi của các điểm đánh dấu theo thời gian, bằng cách sử dụng các tệp json có dấu thời gian không? Dưới đây là [một vài ví dụ](https://azuremapscodesamples.azurewebsites.net/) về cách sử dụng hoạt ảnh trong bản đồ.

## Câu hỏi ôn tập sau bài học

[Câu hỏi ôn tập sau bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/26)

## Ôn tập và tự học

Azure Maps đặc biệt hữu ích khi làm việc với các thiết bị IoT.

* Tìm hiểu một số ứng dụng trong [tài liệu Azure Maps trên Microsoft Docs](https://docs.microsoft.com/azure/azure-maps/tutorial-iot-hub-maps?WT.mc_id=academic-17441-jabenn).
* Mở rộng kiến thức về tạo bản đồ và điểm tham chiếu với [mô-đun học tập có hướng dẫn trên Microsoft Learn: tạo ứng dụng tìm đường đầu tiên với Azure Maps](https://docs.microsoft.com/learn/modules/create-your-first-app-with-azure-maps/?WT.mc_id=academic-17441-jabenn).

## Bài tập

[Triển khai ứng dụng của bạn](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->