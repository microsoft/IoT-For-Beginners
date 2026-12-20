# Đếm hàng tồn kho bằng thiết bị IoT của bạn - Wio Terminal

Có thể dùng kết hợp các dự đoán và hộp giới hạn của chúng để đếm hàng tồn kho trong ảnh.

## Đếm hàng tồn kho

![4 lon tương cà với các hộp giới hạn bao quanh từng lon](../../../../../translated_images/vi/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

Trong ảnh ở trên, các hộp giới hạn chồng lấn một chút. Nếu phần chồng lấn này lớn hơn nhiều, các hộp giới hạn có thể biểu thị cùng một đối tượng. Để đếm chính xác các đối tượng, bạn cần bỏ qua những hộp chồng lấn đáng kể.

### Tác vụ - đếm hàng tồn kho và bỏ qua phần chồng lấn

1. Mở `stock-counter` dự án nếu dự án chưa được mở.

1. Phía trên `processPredictions` hàm, hãy thêm đoạn mã sau:

    ```cpp
    const float overlap_threshold = 0.20f;
    ```

    Đoạn này xác định tỷ lệ chồng lấn tối đa trước khi các hộp giới hạn được xem là cùng một đối tượng. 0.20 tương ứng với tỷ lệ chồng lấn 20%.

1. Bên dưới đoạn này và phía trên `processPredictions` hàm, hãy thêm đoạn mã sau để tính phần chồng lấn giữa hai hình chữ nhật:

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

    Đoạn mã này định nghĩa một `Point` struct để lưu các điểm trên ảnh và một `Rect` struct để xác định hình chữ nhật bằng tọa độ góc trên bên trái và góc dưới bên phải. Sau đó, đoạn mã định nghĩa một `area` hàm tính diện tích hình chữ nhật từ tọa độ góc trên bên trái và góc dưới bên phải.

    Next it defines a `overlappingArea` function that calculates the overlapping area of 2 rectangles. If they don't overlap, it returns 0.

1. Bên dưới `overlappingArea` hàm, hãy khai báo một hàm để chuyển đổi hộp giới hạn thành một `Rect`:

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

    Hàm này nhận một dự đoán từ bộ phát hiện đối tượng, trích xuất hộp giới hạn và dùng các giá trị trong hộp giới hạn để xác định một hình chữ nhật. Cạnh phải được tính bằng cạnh trái cộng với chiều rộng. Cạnh dưới được tính bằng cạnh trên cộng với chiều cao.

1. Cần so sánh các dự đoán với nhau; nếu hai dự đoán chồng lấn vượt quá ngưỡng thì cần xóa một trong số chúng. Ngưỡng chồng lấn là một tỷ lệ, vì vậy cần nhân ngưỡng này với kích thước của hộp giới hạn nhỏ nhất để kiểm tra xem phần chồng lấn có vượt quá tỷ lệ đã cho của hộp giới hạn hay không, thay vì tỷ lệ đã cho của toàn bộ ảnh. Trước tiên, hãy xóa nội dung của hàm `processPredictions` .

1. Thêm đoạn mã sau vào hàm `processPredictions` đang để trống:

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

    Đoạn mã này khai báo một vector để lưu các dự đoán không chồng lấn. Sau đó, đoạn mã lặp qua tất cả dự đoán và tạo một `Rect` từ hộp giới hạn.

    Next this code loops through the remaining predictions, starting at the one after the current prediction. This stops predictions being compared more than once - once 1 and 2 have been compared, there's no need to compare 2 with 1, only with 3, 4, etc.

    For each pair of predictions the overlapping area is calculated. This is then compared to the area of the smallest bounding box - if the overlap exceeds the threshold percentage of the smallest bounding box, the prediction is marked as not passed. If after comparing all the overlap, the prediction passes the checks it is added to the `passed_predictions` collection.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Sau đó, thêm đoạn mã sau để gửi thông tin chi tiết về các dự đoán đạt yêu cầu đến màn hình nối tiếp:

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

    Đoạn mã này lặp qua các dự đoán đạt yêu cầu và in thông tin chi tiết của chúng ra màn hình nối tiếp.

1. Bên dưới đoạn này, hãy thêm mã để in số lượng vật phẩm đã đếm ra màn hình nối tiếp:

    ```cpp
    Serial.print("Counted ");
    Serial.print(passed_predictions.size());
    Serial.println(" stock items.");
    ```

    Sau đó, bạn có thể gửi thông tin này đến một dịch vụ IoT để cảnh báo khi mức tồn kho thấp.

1. Tải lên và chạy mã của bạn. Hướng camera vào các vật thể trên kệ rồi nhấn nút C. Hãy thử điều chỉnh `overlap_threshold` giá trị để xem các dự đoán nào bị bỏ qua.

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

> 💁 Bạn có thể tìm thấy mã này trong thư mục [code-count/wio-terminal](../../../../../5-retail/lessons/2-check-stock-device/code-count/wio-terminal) .

😀 Chương trình đếm hàng tồn kho của bạn đã thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->