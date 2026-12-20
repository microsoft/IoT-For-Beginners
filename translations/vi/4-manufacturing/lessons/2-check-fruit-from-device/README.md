# Kiểm tra chất lượng trái cây bằng thiết bị IoT

![Tổng quan bài học bằng sketchnote](../../../../../translated_images/vi/lesson-16.215daf18b00631fb.webp)

> Sketchnote của [Nitya Narasimhan](https://github.com/nitya). Nhấp vào hình ảnh để xem phiên bản lớn hơn.

## Bài kiểm tra trước bài học

[Bài kiểm tra trước bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/31)

## Giới thiệu

Trong bài học trước, bạn đã tìm hiểu về bộ phân loại hình ảnh và cách huấn luyện chúng để phát hiện trái cây tốt và xấu. Để sử dụng bộ phân loại hình ảnh này trong ứng dụng IoT, bạn cần có khả năng chụp ảnh bằng một loại camera nào đó và gửi ảnh này lên đám mây để phân loại.

Trong bài học này, bạn sẽ tìm hiểu về cảm biến camera và cách sử dụng chúng với thiết bị IoT để chụp ảnh. Bạn cũng sẽ tìm hiểu cách gọi bộ phân loại hình ảnh từ thiết bị IoT của mình.

Trong bài học này, chúng ta sẽ tìm hiểu:

* [Cảm biến camera](#camera-sensors)
* [Chụp ảnh bằng thiết bị IoT](#capture-an-image-using-an-iot-device)
* [Phát hành bộ phân loại hình ảnh](#publish-your-image-classifier)
* [Phân loại hình ảnh từ thiết bị IoT](#classify-images-from-your-iot-device)
* [Cải thiện mô hình](#Improve-the-model)

## Cảm biến camera

Đúng như tên gọi, cảm biến camera là những camera mà bạn có thể kết nối với thiết bị IoT. Chúng có thể chụp ảnh tĩnh hoặc ghi lại video liên tục. Một số camera trả về dữ liệu hình ảnh thô, một số khác nén dữ liệu hình ảnh thành tệp ảnh như JPEG hoặc PNG. Thông thường, camera hoạt động với thiết bị IoT nhỏ hơn nhiều và có độ phân giải thấp hơn so với loại bạn có thể đã quen dùng, nhưng bạn cũng có thể mua camera độ phân giải cao với chất lượng sánh ngang các điện thoại cao cấp. Có đủ loại ống kính có thể thay thế, cấu hình nhiều camera, camera nhiệt hồng ngoại hoặc camera UV.

![Ánh sáng từ khung cảnh đi qua ống kính và được hội tụ lên cảm biến CMOS](../../../../../translated_images/vi/cmos-sensor.75f9cd74decb1371.webp)

Hầu hết cảm biến camera sử dụng cảm biến hình ảnh, trong đó mỗi điểm ảnh là một điốt quang. Một ống kính hội tụ hình ảnh lên cảm biến hình ảnh, và hàng nghìn hoặc hàng triệu điốt quang phát hiện ánh sáng chiếu vào từng điốt, rồi ghi lại ánh sáng đó dưới dạng dữ liệu điểm ảnh.

> 💁 Ống kính đảo ngược hình ảnh, sau đó cảm biến camera lật hình ảnh lại đúng chiều. Mắt bạn cũng hoạt động tương tự: những gì bạn nhìn thấy được ghi nhận theo chiều ngược trên võng mạc, và não sẽ chỉnh lại.

> 🎓 Cảm biến hình ảnh còn được gọi là cảm biến điểm ảnh chủ động (APS), và loại APS phổ biến nhất là cảm biến bán dẫn oxit kim loại bổ sung, hay CMOS. Có thể bạn đã nghe thuật ngữ cảm biến CMOS được dùng để chỉ cảm biến camera.

Cảm biến camera là cảm biến kỹ thuật số, gửi dữ liệu hình ảnh dưới dạng dữ liệu số, thường nhờ một thư viện cung cấp khả năng giao tiếp. Camera kết nối bằng các giao thức như SPI để gửi lượng lớn dữ liệu — hình ảnh có kích thước lớn hơn đáng kể so với các giá trị đơn lẻ từ cảm biến như cảm biến nhiệt độ.

✅ Kích thước hình ảnh bị giới hạn như thế nào trên thiết bị IoT? Hãy đặc biệt nghĩ đến các giới hạn của phần cứng vi điều khiển.

## Chụp ảnh bằng thiết bị IoT

Bạn có thể sử dụng thiết bị IoT để chụp ảnh cần phân loại.

### Bài tập - chụp ảnh bằng thiết bị IoT

Thực hiện theo hướng dẫn phù hợp để chụp ảnh bằng thiết bị IoT của bạn:

* [Arduino - Wio Terminal](wio-terminal-camera.md)
* [Máy tính bo mạch đơn - Raspberry Pi](pi-camera.md)
* [Máy tính bo mạch đơn - thiết bị ảo](virtual-device-camera.md)

## Phát hành bộ phân loại hình ảnh

Bạn đã huấn luyện bộ phân loại hình ảnh trong bài học trước. Trước khi có thể sử dụng bộ phân loại này từ thiết bị IoT, bạn cần phát hành mô hình.

### Các phiên bản lặp của mô hình

Khi huấn luyện mô hình trong bài học trước, bạn có thể nhận thấy thẻ **Hiệu suất** hiển thị các phiên bản lặp ở bên cạnh. Khi mới huấn luyện mô hình, bạn sẽ thấy *Lần lặp 1* trong quá trình huấn luyện. Khi cải thiện mô hình bằng hình ảnh dự đoán, bạn sẽ thấy *Lần lặp 2* trong quá trình huấn luyện.

Mỗi lần huấn luyện mô hình, bạn sẽ nhận được một phiên bản lặp mới. Đây là cách theo dõi các phiên bản khác nhau của mô hình được huấn luyện bằng những tập dữ liệu khác nhau. Khi thực hiện **Kiểm tra nhanh**, sẽ có một danh sách thả xuống để bạn chọn phiên bản lặp, nhờ đó bạn có thể so sánh kết quả giữa nhiều phiên bản.

Khi hài lòng với một phiên bản lặp, bạn có thể phát hành phiên bản đó để các ứng dụng bên ngoài sử dụng. Như vậy, bạn có thể có một phiên bản đã phát hành để thiết bị sử dụng, đồng thời tiếp tục làm việc trên phiên bản mới qua nhiều lần lặp, rồi phát hành phiên bản đó khi đã hài lòng.

### Bài tập - phát hành một phiên bản lặp

Các phiên bản lặp được phát hành từ cổng thông tin Custom Vision.

1. Mở cổng thông tin Custom Vision tại [CustomVision.ai](https://customvision.ai) và đăng nhập nếu bạn chưa mở cổng thông tin. Sau đó mở `fruit-quality-detector` dự án.

1. Chọn thẻ **Hiệu suất** trong các tùy chọn ở phía trên

1. Chọn phiên bản lặp mới nhất từ danh sách *Phiên bản lặp* ở bên cạnh

1. Chọn nút **Phát hành** cho phiên bản lặp đó

    ![Nút phát hành](../../../../../translated_images/vi/custom-vision-publish-button.b7174e1977b0c33b.webp)

1. Trong hộp thoại *Phát hành mô hình* , đặt *Tài nguyên dự đoán* thành `fruit-quality-detector-prediction` tài nguyên bạn đã tạo trong bài học trước. Giữ nguyên tên `Iteration2`, rồi chọn nút **Phát hành** .

1. Sau khi phát hành, hãy chọn nút **URL dự đoán** . Thao tác này sẽ hiển thị thông tin chi tiết về API dự đoán, bạn sẽ cần những thông tin này để gọi mô hình từ thiết bị IoT. Phần bên dưới có nhãn *Nếu bạn có tệp hình ảnh*, và đây là thông tin chi tiết bạn cần. Hãy sao chép URL được hiển thị; URL này sẽ có dạng như sau:

    ```output
    https://<location>.api.cognitive.microsoft.com/customvision/v3.0/Prediction/<id>/classify/iterations/Iteration2/image
    ```

    Trong đó `<location>` là vị trí bạn đã sử dụng khi tạo tài nguyên Custom Vision của mình, còn `<id>` là một ID dài gồm các chữ cái và chữ số.

    Also take a copy of the *Prediction-Key* value. This is a secure key that you have to pass when you call the model. Only applications that pass this key are allowed to use the model, any other applications are rejected.

    ![The prediction API dialog showing the URL and key](../../../../../translated_images/vi/custom-vision-prediction-key-endpoint.30c569ffd0338864.webp)

✅ Khi phát hành một phiên bản lặp mới, phiên bản đó sẽ có tên khác. Bạn nghĩ mình sẽ thay đổi phiên bản lặp mà thiết bị IoT đang sử dụng như thế nào?

## Phân loại hình ảnh từ thiết bị IoT

Giờ đây, bạn có thể sử dụng thông tin kết nối này để gọi bộ phân loại hình ảnh từ thiết bị IoT của mình.

### Bài tập - phân loại hình ảnh từ thiết bị IoT

Thực hiện theo hướng dẫn phù hợp để phân loại hình ảnh bằng thiết bị IoT của bạn:

* [Arduino - Wio Terminal](wio-terminal-classify-image.md)
* [Máy tính bo mạch đơn - Raspberry Pi/Thiết bị IoT ảo](single-board-computer-classify-image.md)

## Cải thiện mô hình

Bạn có thể thấy kết quả nhận được khi sử dụng camera kết nối với thiết bị IoT không như mong đợi. Các dự đoán không phải lúc nào cũng chính xác bằng khi sử dụng hình ảnh tải lên từ máy tính. Đó là vì mô hình được huấn luyện bằng dữ liệu khác với dữ liệu dùng để dự đoán.

Để bộ phân loại hình ảnh cho kết quả tốt nhất, bạn nên huấn luyện mô hình bằng những hình ảnh càng giống với hình ảnh dùng để dự đoán càng tốt. Ví dụ, nếu bạn dùng camera điện thoại để chụp ảnh huấn luyện, chất lượng hình ảnh, độ sắc nét và màu sắc sẽ khác với ảnh chụp bằng camera kết nối với thiết bị IoT.

![Hai ảnh chuối: ảnh độ phân giải thấp, thiếu sáng chụp bằng thiết bị IoT và ảnh độ phân giải cao, đủ sáng chụp bằng điện thoại](../../../../../translated_images/vi/banana-picture-compare.174df164dc326a42.webp)

Trong hình trên, ảnh chuối bên trái được chụp bằng Raspberry Pi Camera, còn ảnh bên phải chụp cùng quả chuối, tại cùng địa điểm, bằng iPhone. Có thể thấy rõ sự khác biệt về chất lượng — ảnh iPhone sắc nét hơn, màu sáng hơn và có độ tương phản cao hơn.

✅ Điều gì khác có thể khiến thiết bị IoT đưa ra dự đoán không chính xác từ những hình ảnh đã chụp? Hãy nghĩ đến môi trường mà thiết bị IoT có thể được sử dụng và những yếu tố ảnh hưởng đến hình ảnh được chụp.

Để cải thiện mô hình, bạn có thể huấn luyện lại bằng những hình ảnh được chụp từ thiết bị IoT.

### Bài tập - cải thiện mô hình

1. Dùng thiết bị IoT để phân loại nhiều hình ảnh trái cây chín và chưa chín.

1. Trong cổng thông tin Custom Vision, huấn luyện lại mô hình bằng những hình ảnh trong thẻ *Dự đoán* .

    > ⚠️ Nếu cần, bạn có thể tham khảo [hướng dẫn huấn luyện lại bộ phân loại trong bài học 1](../1-train-fruit-detector/README.md#retrain-your-image-classifier).

1. Nếu hình ảnh của bạn trông rất khác với những hình ảnh ban đầu được dùng để huấn luyện, bạn có thể xóa toàn bộ hình ảnh ban đầu bằng cách chọn chúng trong thẻ *Hình ảnh huấn luyện* và chọn nút **Xóa** . Để chọn một hình ảnh, di chuyển con trỏ lên hình ảnh đó; dấu kiểm sẽ xuất hiện. Chọn dấu kiểm để chọn hoặc bỏ chọn hình ảnh.

1. Huấn luyện một phiên bản lặp mới của mô hình và phát hành phiên bản đó bằng các bước ở trên.

1. Cập nhật URL điểm cuối trong mã của bạn rồi chạy lại ứng dụng.

1. Lặp lại các bước này cho đến khi bạn hài lòng với kết quả dự đoán.

---

## 🚀 Thử thách

Độ phân giải hình ảnh hoặc điều kiện ánh sáng ảnh hưởng đến kết quả dự đoán như thế nào?

Thử thay đổi độ phân giải hình ảnh trong mã thiết bị và xem chất lượng hình ảnh có khác biệt không. Đồng thời, hãy thử thay đổi điều kiện ánh sáng.

Nếu tạo một thiết bị thương mại để bán cho các trang trại hoặc nhà máy, bạn sẽ làm thế nào để đảm bảo thiết bị luôn cho kết quả nhất quán?

## Bài kiểm tra sau bài học

[Bài kiểm tra sau bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/32)

## Ôn tập và tự học

Bạn đã huấn luyện mô hình Custom Vision bằng cổng thông tin. Cách này phụ thuộc vào việc có sẵn hình ảnh — nhưng trong thực tế, có thể bạn không lấy được dữ liệu huấn luyện phù hợp với những gì camera trên thiết bị chụp. Bạn có thể khắc phục bằng cách huấn luyện trực tiếp từ thiết bị thông qua API huấn luyện, để huấn luyện mô hình bằng hình ảnh chụp từ thiết bị IoT của mình.

* Tìm hiểu về API huấn luyện trong [bài hướng dẫn bắt đầu nhanh sử dụng Custom Vision SDK](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/quickstarts/image-classification?WT.mc_id=academic-17441-jabenn&tabs=visual-studio&pivots=programming-language-python)

## Bài tập

[Phản hồi về kết quả phân loại](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->