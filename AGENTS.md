# Spaceflight Atlas

## Nội dung và nhiệm vụ

- Cập nhật cả tiếng Anh và tiếng Việt trong `src/content.ts` khi đổi nội dung hiển thị. Khi thêm hoặc sửa mốc, khớp ID của cả hai bản dịch với `src/catalog.mjs`.
- Khi sửa chuyển ngôn ngữ, giữ nguyên nhiệm vụ, mốc, góc nhìn và thời điểm đang xem.

## Dữ liệu và biểu đồ

- Khi thêm nhiệm vụ hoặc đổi nguồn, phạm vi hay bước lấy mẫu, cấu hình trong `src/catalog.mjs` và chạy `npm run data -- <slug>`. Với thay đổi giao diện, dùng dữ liệu JPL đã xuất trong `public/data/`. Trình duyệt đọc các tệp tĩnh này.
- Dùng cùng mẫu JPL và phép chiếu cho đường quỹ đạo và chấm hành tinh. Đồng bộ tàu và hành tinh theo UTC. Dữ liệu vị trí dùng hệ hoàng đạo J2000 và km, tốc độ dùng km/s.
- Ghi rõ hệ quy chiếu trên nhãn tốc độ. Toàn cảnh hiển thị tốc độ so với Mặt Trời. Cảnh bay sượt hiển thị tốc độ so với hành tinh và Mặt Trời tại cùng thời điểm. Vẽ hành tinh và đường bay cận cảnh theo cùng tỷ lệ.
- Ghi nhãn quỹ đạo dự báo hoặc xấp xỉ theo nguồn. Xác định trạng thái sự kiện riêng với trạng thái dữ liệu quỹ đạo.

## Thiết kế Bay sượt

- Chừa khe hở giữa mép đĩa hành tinh và mép nét đường bay tại chỗ gần nhất trên biểu đồ chính. Dùng khoảng 4 px làm mốc kiểm tra ở độ rộng 320 px.
- Nếu khe hở khó thấy, dịch nhẹ hình minh họa và nhãn hành tinh ra xa đường bay. Giữ tọa độ JPL của đường bay, tàu và tâm lưới, cùng tỷ lệ của đĩa hành tinh. Ghi chú cạnh biểu đồ khi hình minh họa được dịch.
- Khi sửa bố cục Bay sượt, kiểm tra khe hở khi phát và tua qua mốc tiếp cận gần nhất ở cả độ rộng 320 px và khung desktop.

## Thiết kế Góc nghiêng

- Chỉ hiển thị tab **Góc nghiêng** cho nhiệm vụ có đoạn quỹ đạo tàu lệch rõ khỏi mặt phẳng hoàng đạo trong khoảng thời gian đang hiển thị. Dựa vào độ cao của tàu trong dữ liệu JPL đã xuất để quyết định.
- Chiếu ngang qua mặt phẳng hoàng đạo. Dùng chung trục ngang và tỷ lệ khoảng cách với Toàn cảnh. Trục dọc thể hiện độ cao so với mặt phẳng hoàng đạo, với phía bắc ở trên đường đứt.
- Chọn hướng nhìn theo dữ liệu quỹ đạo của từng nhiệm vụ để trải các mốc theo chiều ngang. Giữ dấu mốc ở tọa độ chiếu của nó. Khi các mốc sát nhau, đặt nhãn trên các hàng riêng và nối từng nhãn về đúng dấu mốc.
- Ưu tiên nhãn mốc. Khi tên thiên thể làm biểu đồ chật, dùng chấm màu. Chừa chỗ cho hộp tốc độ để nó không che nhãn mốc hoặc chú giải khi phát và tua.
- Khi sửa phép chiếu hoặc bố cục dùng chung, kiểm tra cả Voyager 1 và Voyager 2 trên trình duyệt ở độ rộng 320 px và khung desktop, bằng cả tiếng Việt và tiếng Anh. Phát và tua qua cụm mốc sát nhau nhất để xác nhận các nhãn không chồng, không bị cắt và vẫn bấm được.

## Kiểm tra và triển khai

- Dùng `npm ci` khi thiếu phụ thuộc và `npm run dev` để chạy cục bộ. Khi đổi mã hoặc dữ liệu, chạy `npm test` và `npm run build`.
- Khi đổi hoạt ảnh, kiểm tra các nhiệm vụ và góc nhìn bị ảnh hưởng trên trình duyệt. Phát và tua để xác nhận vị trí và nhãn cập nhật theo thời gian.
- Xác minh cục bộ khi yêu cầu chỉ sửa repo.
