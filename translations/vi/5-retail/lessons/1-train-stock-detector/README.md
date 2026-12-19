# Huấn luyện bộ phát hiện hàng hóa

![Tổng quan bài học bằng hình vẽ ghi chú](../../../../../translated_images/vi/lesson-19.cf6973cecadf080c.webp)

> Hình vẽ ghi chú của [Nitya Narasimhan](https://github.com/nitya). Nhấp vào hình để xem phiên bản lớn hơn.

Video này tổng quan về dịch vụ Object Detection của Azure Custom Vision, một dịch vụ sẽ được đề cập trong bài học này.

[![Custom Vision 2 - Phát hiện đối tượng dễ dàng | The Xamarin Show](https://img.youtube.com/vi/wtTYSyBUpFc/0.jpg)](https://www.youtube.com/watch?v=wtTYSyBUpFc)

> 🎥 Nhấp vào hình phía trên để xem video

## Bài kiểm tra trước bài học

[Bài kiểm tra trước bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/37)

## Giới thiệu

Trong dự án trước, bạn đã sử dụng AI để huấn luyện một bộ phân loại hình ảnh — một mô hình có thể xác định hình ảnh có chứa thứ gì đó hay không, chẳng hạn như trái cây chín hoặc chưa chín. Một loại mô hình AI khác có thể sử dụng với hình ảnh là mô hình phát hiện đối tượng. Các mô hình này không phân loại hình ảnh bằng thẻ; thay vào đó, chúng được huấn luyện để nhận dạng đối tượng và tìm chúng trong hình ảnh. Chúng không chỉ phát hiện hình ảnh có chứa đối tượng mà còn xác định vị trí của đối tượng trong hình ảnh. Nhờ đó, bạn có thể đếm các đối tượng trong hình ảnh.

Trong bài học này, bạn sẽ tìm hiểu về phát hiện đối tượng, bao gồm cách ứng dụng trong lĩnh vực bán lẻ. Bạn cũng sẽ học cách huấn luyện bộ phát hiện đối tượng trên nền tảng đám mây.

Trong bài học này, chúng ta sẽ tìm hiểu:

* [Phát hiện đối tượng](#object-detection)
* [Sử dụng tính năng phát hiện đối tượng trong bán lẻ](#use-object-detection-in-retail)
* [Huấn luyện bộ phát hiện đối tượng](#train-an-object-detector)
* [Kiểm tra bộ phát hiện đối tượng](#test-your-object-detector)
* [Huấn luyện lại bộ phát hiện đối tượng](#retrain-your-object-detector)

## Phát hiện đối tượng

Phát hiện đối tượng là việc sử dụng AI để phát hiện các đối tượng trong hình ảnh. Không giống bộ phân loại hình ảnh mà bạn đã huấn luyện trong dự án trước, phát hiện đối tượng không nhằm dự đoán thẻ phù hợp nhất cho toàn bộ hình ảnh mà nhằm tìm một hoặc nhiều đối tượng trong hình ảnh.

### Phát hiện đối tượng và phân loại hình ảnh

Phân loại hình ảnh là phân loại toàn bộ hình ảnh — xác suất toàn bộ hình ảnh khớp với từng thẻ là bao nhiêu. Bạn sẽ nhận được xác suất cho mọi thẻ được dùng để huấn luyện mô hình.

![Phân loại hình ảnh hạt điều và sốt cà chua](../../../../../translated_images/vi/image-classifier-cashews-tomato.bc2e16ab8f05cf9a.webp)

Trong ví dụ trên, hai hình ảnh được phân loại bằng mô hình đã huấn luyện để phân loại các hộp hạt điều hoặc lon sốt cà chua. Hình ảnh đầu tiên là một hộp hạt điều và bộ phân loại hình ảnh đưa ra hai kết quả:

| Thẻ            | Xác suất |
| -------------- | ----------: |
| `cashew nuts`  | 98.4%       |
| `tomato paste` | 1.6%        |

Hình ảnh thứ hai là một lon sốt cà chua, với các kết quả sau:

| Thẻ            | Xác suất |
| -------------- | ----------: |
| `cashew nuts`  | 0.7%        |
| `tomato paste` | 99.3%       |

Bạn có thể dùng các giá trị này cùng với một ngưỡng phần trăm để dự đoán nội dung trong hình ảnh. Nhưng nếu hình ảnh có nhiều lon sốt cà chua, hoặc có cả hạt điều lẫn sốt cà chua thì sao? Kết quả có thể sẽ không như mong muốn. Đây là lúc phát hiện đối tượng phát huy tác dụng.

Phát hiện đối tượng bao gồm việc huấn luyện mô hình nhận dạng các đối tượng. Thay vì cung cấp hình ảnh có chứa đối tượng và cho biết mỗi hình ảnh thuộc thẻ này hay thẻ khác, bạn đánh dấu vùng hình ảnh có chứa đối tượng cụ thể rồi gắn thẻ cho vùng đó. Bạn có thể gắn thẻ một hoặc nhiều đối tượng trong một hình ảnh. Nhờ vậy, mô hình học được hình dạng của chính đối tượng, chứ không chỉ học hình dạng của những hình ảnh có chứa đối tượng đó.

Khi dùng mô hình để dự đoán hình ảnh, thay vì nhận danh sách thẻ và tỷ lệ phần trăm, bạn sẽ nhận được danh sách các đối tượng được phát hiện, cùng với khung giới hạn và xác suất đối tượng khớp với thẻ được gán.

> 🎓 *Khung giới hạn* là các khung bao quanh một đối tượng.

![Phát hiện đối tượng hạt điều và sốt cà chua](../../../../../translated_images/vi/object-detector-cashews-tomato.1af7c26686b4db0e.webp)

Hình ảnh trên có cả một hộp hạt điều và ba lon sốt cà chua. Bộ phát hiện đối tượng đã phát hiện hạt điều và trả về khung giới hạn bao quanh hạt điều, cùng với xác suất khung đó chứa đối tượng; trong trường hợp này là 97,6%. Bộ phát hiện đối tượng cũng phát hiện ba lon sốt cà chua và cung cấp ba khung giới hạn riêng biệt, mỗi khung cho một lon được phát hiện, cùng với xác suất khung đó chứa một lon sốt cà chua.

✅ Hãy nghĩ về một số tình huống khác nhau mà bạn có thể muốn sử dụng các mô hình AI dựa trên hình ảnh. Trường hợp nào cần phân loại, và trường hợp nào cần phát hiện đối tượng?

### Cách thức hoạt động của tính năng phát hiện đối tượng

Tính năng phát hiện đối tượng sử dụng các mô hình ML phức tạp. Các mô hình này chia hình ảnh thành nhiều ô, rồi kiểm tra xem tâm của khung giới hạn có phải là tâm của hình ảnh khớp với một trong những hình ảnh dùng để huấn luyện mô hình hay không. Bạn có thể hình dung việc này giống như chạy bộ phân loại hình ảnh trên các phần khác nhau của hình ảnh để tìm kết quả khớp.

> 💁 Đây là cách giải thích đơn giản hóa rất nhiều. Có nhiều kỹ thuật phát hiện đối tượng và bạn có thể đọc thêm về chúng trên [trang Object detection trên Wikipedia](https://wikipedia.org/wiki/Object_detection).

Có nhiều mô hình khác nhau có thể thực hiện phát hiện đối tượng. Một mô hình đặc biệt nổi tiếng là [YOLO (You only look once)](https://pjreddie.com/darknet/yolo/), một mô hình cực kỳ nhanh, có thể phát hiện 20 loại đối tượng khác nhau, chẳng hạn như người, chó, chai lọ và ô tô.

✅ Tìm hiểu về mô hình YOLO tại [pjreddie.com/darknet/yolo/](https://pjreddie.com/darknet/yolo/)

Có thể huấn luyện lại các mô hình phát hiện đối tượng bằng phương pháp học chuyển giao để phát hiện các đối tượng tùy chỉnh.

## Sử dụng tính năng phát hiện đối tượng trong bán lẻ

Phát hiện đối tượng có nhiều ứng dụng trong lĩnh vực bán lẻ. Một số ứng dụng gồm:

* **Kiểm tra và đếm hàng tồn kho** - nhận biết khi hàng trên kệ sắp hết. Nếu hàng quá ít, có thể gửi thông báo cho nhân viên hoặc robot để bổ sung hàng lên kệ.
* **Phát hiện khẩu trang** - tại các cửa hàng có quy định đeo khẩu trang trong các sự kiện y tế cộng đồng, tính năng phát hiện đối tượng có thể nhận biết người đeo và không đeo khẩu trang.
* **Tính tiền tự động** - phát hiện các mặt hàng được lấy khỏi kệ trong cửa hàng tự động và tính tiền phù hợp cho khách hàng.
* **Phát hiện nguy cơ** - nhận biết đồ vật bị vỡ trên sàn hoặc chất lỏng bị đổ, rồi cảnh báo đội vệ sinh.

✅ Hãy tìm hiểu thêm: Những trường hợp sử dụng nào khác của tính năng phát hiện đối tượng trong bán lẻ?

## Huấn luyện bộ phát hiện đối tượng

Bạn có thể huấn luyện bộ phát hiện đối tượng bằng Custom Vision, tương tự như cách bạn đã huấn luyện bộ phân loại hình ảnh.

### Bài tập - tạo bộ phát hiện đối tượng

1. Tạo một Nhóm tài nguyên cho dự án này với tên `stock-detector`

1. Tạo một tài nguyên huấn luyện Custom Vision miễn phí và một tài nguyên dự đoán Custom Vision miễn phí trong `stock-detector` nhóm tài nguyên. Đặt tên cho chúng là `stock-detector-training` và `stock-detector-prediction`.

    > 💁 Bạn chỉ có thể có một tài nguyên huấn luyện và một tài nguyên dự đoán miễn phí, vì vậy hãy nhớ dọn dẹp dự án của bạn từ các bài học trước.

    > ⚠️ Bạn có thể tham khảo [hướng dẫn tạo tài nguyên huấn luyện và dự đoán trong dự án 4, bài học 1 nếu cần](../../../4-manufacturing/lessons/1-train-fruit-detector/README.md#task---create-a-cognitive-services-resource).

1. Truy cập cổng thông tin Custom Vision tại [CustomVision.ai](https://customvision.ai), rồi đăng nhập bằng tài khoản Microsoft bạn đã dùng cho tài khoản Azure.

1. Làm theo phần [Tạo dự án mới trong hướng dẫn nhanh Build an object detector trên tài liệu Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#create-a-new-project) để tạo một dự án Custom Vision mới. Giao diện có thể thay đổi và tài liệu này luôn là tài liệu tham khảo mới nhất.

    Đặt tên dự án của bạn là `stock-detector`.

    Khi tạo dự án, hãy nhớ sử dụng tài nguyên `stock-detector-training` mà bạn đã tạo trước đó. Chọn loại dự án *Object Detection* và miền *Products on Shelves* .

    ![Cài đặt dự án custom vision có tên fruit-quality-detector, không có mô tả, tài nguyên được đặt thành fruit-quality-detector-training, loại dự án được đặt thành phân loại, loại phân loại được đặt thành đa lớp và miền được đặt thành thực phẩm](../../../../../translated_images/vi/custom-vision-create-object-detector-project.32d4fb9aa8e7e737.webp)

    ✅ Miền Products on Shelves được thiết kế đặc biệt để phát hiện hàng tồn kho trên kệ cửa hàng. Tìm hiểu thêm về các miền khác trong tài liệu [Chọn miền trên Microsoft Docs](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/select-domain?WT.mc_id=academic-17441-jabenn#object-detection)

✅ Hãy dành thời gian khám phá giao diện người dùng Custom Vision cho bộ phát hiện đối tượng của bạn.

### Bài tập - huấn luyện bộ phát hiện đối tượng

Để huấn luyện mô hình, bạn sẽ cần một tập hợp hình ảnh có chứa các đối tượng muốn phát hiện.

1. Thu thập hình ảnh có chứa đối tượng cần phát hiện. Bạn sẽ cần ít nhất 15 hình ảnh cho mỗi đối tượng cần phát hiện, chụp từ nhiều góc độ và trong điều kiện ánh sáng khác nhau; càng nhiều càng tốt. Bộ phát hiện đối tượng này sử dụng miền *Products on shelves* , vì vậy hãy thử sắp xếp các đối tượng như thể chúng đang ở trên kệ cửa hàng. Bạn cũng sẽ cần một vài hình ảnh để kiểm tra mô hình. Nếu phát hiện nhiều đối tượng, bạn nên có một số hình ảnh kiểm tra chứa tất cả các đối tượng.

    > 💁 Hình ảnh có nhiều đối tượng khác nhau được tính vào mức tối thiểu 15 hình ảnh cho tất cả các đối tượng trong ảnh.

    Hình ảnh phải ở định dạng png hoặc jpeg và có dung lượng dưới 6 MB. Ví dụ: nếu bạn tạo ảnh bằng iPhone, chúng có thể là ảnh HEIC độ phân giải cao, cần được chuyển đổi và có thể phải giảm kích thước. Càng nhiều hình ảnh càng tốt, và số lượng ảnh quả chín và chưa chín nên tương đương nhau.

    Mô hình được thiết kế cho sản phẩm trên kệ, vì vậy hãy thử chụp ảnh các đối tượng trên kệ.

    Bạn có thể tìm thấy một số hình ảnh mẫu để sử dụng trong thư mục [images](../../../../../5-retail/lessons/1-train-stock-detector/images) chứa hạt điều và sốt cà chua mà bạn có thể dùng.

1. Làm theo phần [Tải lên và gắn thẻ hình ảnh trong hướng dẫn nhanh Build an object detector trên tài liệu Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#upload-and-tag-images) để tải hình ảnh huấn luyện lên. Tạo các thẻ phù hợp với loại đối tượng bạn muốn phát hiện.

    ![Các hộp thoại tải lên hiển thị thao tác tải lên hình ảnh chuối chín và chưa chín](../../../../../translated_images/vi/image-upload-object-detector.77c7892c3093cb59.webp)

    Khi vẽ khung giới hạn cho các đối tượng, hãy vẽ sát quanh đối tượng. Có thể mất một lúc để phác thảo tất cả hình ảnh, nhưng công cụ sẽ phát hiện các khung giới hạn mà nó dự đoán, giúp quá trình nhanh hơn.

    ![Gắn thẻ một số lon sốt cà chua](../../../../../translated_images/vi/object-detector-tag-tomato-paste.f47c362fb0f0eb58.webp)

    > 💁 Nếu bạn có hơn 15 hình ảnh cho mỗi đối tượng, bạn có thể huấn luyện sau khi có 15 ảnh rồi dùng tính năng **Thẻ được đề xuất** này. Tính năng sẽ dùng mô hình đã huấn luyện để phát hiện đối tượng trong hình ảnh chưa được gắn thẻ. Sau đó, bạn có thể xác nhận các đối tượng được phát hiện hoặc từ chối và vẽ lại khung giới hạn. Cách này có thể tiết kiệm *rất nhiều* thời gian.

1. Làm theo phần [Huấn luyện bộ phát hiện trong hướng dẫn nhanh Build an object detector trên tài liệu Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#train-the-detector) để huấn luyện bộ phát hiện đối tượng bằng hình ảnh đã gắn thẻ.

    Bạn sẽ được chọn loại hình thức huấn luyện. Chọn **Quick Training**.

Sau đó, bộ phát hiện đối tượng sẽ được huấn luyện. Quá trình huấn luyện sẽ mất vài phút.

## Kiểm tra bộ phát hiện đối tượng

Sau khi bộ phát hiện đối tượng được huấn luyện, bạn có thể kiểm tra bằng cách cung cấp hình ảnh mới để phát hiện đối tượng.

### Bài tập - kiểm tra bộ phát hiện đối tượng

1. Dùng nút **Quick Test** để tải hình ảnh kiểm tra lên và xác minh các đối tượng được phát hiện. Hãy dùng những hình ảnh kiểm tra bạn đã tạo trước đó, không dùng hình ảnh huấn luyện.

    ![Phát hiện 3 lon sốt cà chua với xác suất lần lượt là 38%, 35,5% và 34,6%](../../../../../translated_images/vi/object-detector-detected-tomato-paste.52656fe87af4c37b.webp)

1. Thử tất cả hình ảnh kiểm tra bạn có và quan sát các xác suất.

## Huấn luyện lại bộ phát hiện đối tượng

Khi kiểm tra bộ phát hiện đối tượng, kết quả có thể không như mong đợi, tương tự như bộ phân loại hình ảnh trong dự án trước. Bạn có thể cải thiện bộ phát hiện đối tượng bằng cách huấn luyện lại với những hình ảnh mà mô hình nhận diện sai.

Mỗi khi đưa ra dự đoán bằng tùy chọn kiểm tra nhanh, hình ảnh và kết quả sẽ được lưu lại. Bạn có thể dùng những hình ảnh này để huấn luyện lại mô hình.

1. Dùng thẻ **Predictions** để tìm các hình ảnh bạn đã dùng để kiểm tra

1. Xác nhận mọi kết quả phát hiện chính xác, xóa những kết quả sai và thêm các đối tượng còn thiếu.

1. Huấn luyện lại và kiểm tra lại mô hình.

---

## 🚀 Thử thách

Điều gì sẽ xảy ra nếu bạn dùng bộ phát hiện đối tượng với những mặt hàng trông giống nhau, chẳng hạn như các lon sốt cà chua và cà chua cắt nhỏ cùng thương hiệu?

Nếu có những mặt hàng trông giống nhau, hãy thử nghiệm bằng cách thêm hình ảnh của chúng vào bộ phát hiện đối tượng.

## Bài kiểm tra sau bài học

[Bài kiểm tra sau bài học](https://black-meadow-040d15503.1.azurestaticapps.net/quiz/38)

## Ôn tập và tự học

* Khi huấn luyện bộ phát hiện đối tượng, bạn sẽ thấy các giá trị *Precision*, *Recall*, và *mAP* đánh giá mô hình đã tạo. Hãy tìm hiểu ý nghĩa của các giá trị này trong phần [Đánh giá bộ phát hiện trong hướng dẫn nhanh Build an object detector trên tài liệu Microsoft](https://docs.microsoft.com/azure/cognitive-services/custom-vision-service/get-started-build-detector?WT.mc_id=academic-17441-jabenn#evaluate-the-detector)
* Đọc thêm về tính năng phát hiện đối tượng trên [trang Object detection trên Wikipedia](https://wikipedia.org/wiki/Object_detection)

## Bài tập

[So sánh các miền](assignment.md)

---

<!-- CO-OP TRANSLATOR DISCLAIMER START -->
**Tuyên bố miễn trừ trách nhiệm**:
Tài liệu này đã được dịch bằng dịch vụ dịch thuật AI [Co-op Translator](https://github.com/Azure/co-op-translator). Mặc dù chúng tôi cố gắng đảm bảo độ chính xác, xin lưu ý rằng bản dịch tự động có thể chứa lỗi hoặc sai sót. Tài liệu gốc bằng ngôn ngữ gốc nên được coi là nguồn tin chính thức. Đối với thông tin quan trọng, nên sử dụng dịch vụ dịch thuật chuyên nghiệp bởi con người. Chúng tôi không chịu trách nhiệm về bất kỳ hiểu lầm hoặc giải thích sai nào phát sinh từ việc sử dụng bản dịch này.
<!-- CO-OP TRANSLATOR DISCLAIMER END -->