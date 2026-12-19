# Đếm hàng tồn kho từ thiết bị IoT của bạn - Phần cứng IoT ảo và Raspberry Pi

Có thể kết hợp các dự đoán với hộp giới hạn để đếm hàng tồn kho trong ảnh

## Hiển thị hộp giới hạn

Để hỗ trợ gỡ lỗi, bạn không chỉ có thể in các hộp giới hạn mà còn có thể vẽ chúng lên ảnh đã được ghi vào đĩa khi ảnh được chụp.

### Tác vụ - in các hộp giới hạn

1. Đảm bảo `stock-counter` dự án đang mở trong VS Code và môi trường ảo đã được kích hoạt nếu bạn đang sử dụng thiết bị IoT ảo.

1. Thay đổi câu lệnh `print` trong vòng lặp `for` thành nội dung sau để in các hộp giới hạn ra bảng điều khiển:

    ```python
    print(f'{prediction.tag_name}:\t{prediction.probability * 100:.2f}%\t{prediction.bounding_box}')
    ```

1. Chạy ứng dụng với camera hướng vào một số mặt hàng trên kệ. Các hộp giới hạn sẽ được in ra bảng điều khiển, với các giá trị left, top, width và height nằm trong khoảng từ 0 đến 1.

    ```output
    pi@raspberrypi:~/stock-counter $ python3 app.py 
    tomato paste:   33.42%  {'additional_properties': {}, 'left': 0.3455171, 'top': 0.09916268, 'width': 0.14175442, 'height': 0.29405564}
    tomato paste:   34.41%  {'additional_properties': {}, 'left': 0.48283678, 'top': 0.10242918, 'width': 0.11782813, 'height': 0.27467814}
    tomato paste:   31.25%  {'additional_properties': {}, 'left': 0.4923783, 'top': 0.35007596, 'width': 0.13668466, 'height': 0.28304994}
    tomato paste:   31.05%  {'additional_properties': {}, 'left': 0.36416405, 'top': 0.37494493, 'width': 0.14024884, 'height': 0.26880276}
    ```

### Tác vụ - vẽ hộp giới hạn lên ảnh

1. Gói Pip [Pillow](https://pypi.org/project/Pillow/) có thể được dùng để vẽ lên ảnh. Cài đặt gói này bằng lệnh sau:

    ```sh
    pip3 install pillow
    ```

    Nếu bạn đang sử dụng thiết bị IoT ảo, hãy nhớ chạy lệnh này bên trong môi trường ảo đã kích hoạt.

1. Thêm câu lệnh import sau vào đầu `app.py` tệp:

    ```python
    from PIL import Image, ImageDraw, ImageColor
    ```

    Lệnh này nhập mã cần thiết để chỉnh sửa ảnh.

1. Thêm đoạn mã sau vào cuối `app.py` tệp:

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

    Đoạn mã này mở ảnh đã lưu trước đó để chỉnh sửa. Sau đó, mã lặp qua các dự đoán, lấy các hộp giới hạn và tính tọa độ góc dưới bên phải bằng các giá trị hộp giới hạn trong khoảng từ 0 đến 1. Tiếp theo, các giá trị này được chuyển thành tọa độ ảnh bằng cách nhân với kích thước tương ứng của ảnh. Ví dụ: nếu giá trị left là 0.5 trên ảnh rộng 600 pixel, thì giá trị này sẽ được chuyển thành 300 (0.5 x 600 = 300).

    Each bounding box is drawn on the image using a red line. Finally the edited image is saved, overwriting the original image.

1. Chạy ứng dụng với camera hướng vào một số mặt hàng trên kệ. Bạn sẽ thấy tệp `image.jpg` trong trình khám phá của VS Code và có thể chọn tệp đó để xem các hộp giới hạn.

    ![4 hộp cà chua nghiền đóng lon, mỗi lon có một hộp giới hạn bao quanh](../../../../../translated_images/vi/rpi-stock-with-bounding-boxes.b5540e2ecb7cd49f.webp)

## Đếm hàng tồn kho

Trong ảnh ở trên, các hộp giới hạn chồng lấn một chút. Nếu mức chồng lấn này lớn hơn nhiều, các hộp giới hạn có thể đang biểu thị cùng một đối tượng. Để đếm chính xác các đối tượng, bạn cần bỏ qua những hộp chồng lấn đáng kể.

### Tác vụ - đếm hàng tồn kho, bỏ qua phần chồng lấn

1. Gói Pip [Shapely](https://pypi.org/project/Shapely/) có thể được dùng để tính phần giao nhau. Nếu đang sử dụng Raspberry Pi, trước tiên bạn cần cài đặt một thư viện phụ thuộc:

    ```sh
    sudo apt install libgeos-dev
    ```

1. Cài đặt gói Pip Shapely:

    ```sh
    pip3 install shapely
    ```

    Nếu bạn đang sử dụng thiết bị IoT ảo, hãy nhớ chạy lệnh này bên trong môi trường ảo đã kích hoạt.

1. Thêm câu lệnh import sau vào đầu `app.py` tệp:

    ```python
    from shapely.geometry import Polygon
    ```

    Lệnh này nhập mã cần thiết để tạo các đa giác dùng tính phần chồng lấn.

1. Thêm đoạn mã sau phía trên phần mã vẽ các hộp giới hạn:

    ```python
    overlap_threshold = 0.20
    ```

    Lệnh này xác định tỷ lệ chồng lấn tối đa trước khi các hộp giới hạn được xem là cùng một đối tượng. 0.20 tương ứng với mức chồng lấn 20%.

1. Để tính phần chồng lấn bằng Shapely, cần chuyển đổi các hộp giới hạn thành đa giác Shapely. Thêm hàm sau để thực hiện việc này:

    ```python
    def create_polygon(prediction):
        scale_left = prediction.bounding_box.left
        scale_top = prediction.bounding_box.top
        scale_right = prediction.bounding_box.left + prediction.bounding_box.width
        scale_bottom = prediction.bounding_box.top + prediction.bounding_box.height
    
        return Polygon([(scale_left, scale_top), (scale_right, scale_top), (scale_right, scale_bottom), (scale_left, scale_bottom)])
    ```

    Lệnh này tạo một đa giác bằng hộp giới hạn của một dự đoán.

1. Logic loại bỏ các đối tượng chồng lấn bao gồm việc so sánh tất cả các hộp giới hạn; nếu bất kỳ cặp dự đoán nào có hộp giới hạn chồng lấn vượt quá ngưỡng, hãy xóa một trong hai dự đoán. Để so sánh tất cả dự đoán, bạn so sánh dự đoán thứ nhất với dự đoán thứ 2, 3, 4, v.v., sau đó so sánh dự đoán thứ 2 với dự đoán thứ 3, 4, v.v. Đoạn mã sau thực hiện việc này:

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

    Phần chồng lấn được tính bằng phương thức `Polygon.intersection` của Shapely, phương thức này trả về một đa giác thể hiện phần chồng lấn. Sau đó, diện tích được tính từ đa giác này. Ngưỡng chồng lấn không phải là một giá trị tuyệt đối mà cần được tính theo tỷ lệ phần trăm của hộp giới hạn, vì vậy hộp giới hạn nhỏ nhất được xác định và ngưỡng chồng lấn được dùng để tính diện tích chồng lấn tối đa sao cho không vượt quá tỷ lệ phần trăm ngưỡng của hộp giới hạn nhỏ nhất. Nếu phần chồng lấn vượt quá mức này, dự đoán sẽ được đánh dấu để xóa.

    Once a prediction has been marked for deletion it doesn't need to be checked again, so the inner loop breaks out to check the next prediction. You can't delete items from a list whilst iterating through it, so the bounding boxes that overlap more than the threshold are added to the `to_delete` list, then deleted at the end.

    Finally the stock count is printed to the console. This could then be sent to an IoT service to alert if the stock levels are low. All of this code is before the bounding boxes are drawn, so you will see the stock predictions without overlaps on the generated images.

    > 💁 This is very simplistic way to remove overlaps, just removing the first one in an overlapping pair. For production code, you would want to put more logic in here, such as considering the overlaps between multiple objects, or if one bounding box is contained by another.

1. Chạy ứng dụng với camera hướng vào một số mặt hàng trên kệ. Kết quả sẽ cho biết số hộp giới hạn không chồng lấn vượt quá ngưỡng. Hãy thử điều chỉnh giá trị `overlap_threshold` để xem các dự đoán bị bỏ qua.

> 💁 Bạn có thể tìm thấy đoạn mã này trong thư mục [code-count/pi](../../../../../5-retail/lessons/2-check-stock-device/code-count/pi) hoặc [code-count/virtual-iot-device](../../../../../5-retail/lessons/2-check-stock-device/code-count/virtual-iot-device) .

😀 Chương trình đếm hàng tồn kho của bạn đã hoạt động thành công!

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->